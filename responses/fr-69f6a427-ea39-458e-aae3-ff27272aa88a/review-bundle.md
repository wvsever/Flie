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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at 7296a53ad6c21026990126b5a96b15aec78d6e05"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 7296a53ad6c21026990126b5a96b15aec78d6e05"
 }
]
```

## lk-07faa13f-d975-4d69-8ddb-e170c6e878f4

- inputSha256: `d140bdd3d9936f4f68a52227225a567683976b57ff0ba40c9f7514b511bea4db`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-f20204544745e16c3484fbf0 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-09c54faa235e00f8704646bc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-99d3cf778c90849a909b091c (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e778c38b2a904a9897916ce4 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ec7249aec97e19f7e38d8404 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7064d8d68c5cadf4162bd44f (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7e2d08947078792eb5449932 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d35f2fce6f441104bb384bc9 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-07faa13f-d975-4d69-8ddb-e170c6e878f4","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 22; expired): wage supplements of 10 to 100 percent of the regulation wage for dangerous or height work, only for the hours actually spent on it","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"is de werkgever verantwoordelijk voor de arbeidsveiligheid."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot compenseren van het gevaar dat eventueel bestaat bij de uitvoering van de betrokken prestaties."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd waarin de arbeiders bezig zijn met de hierna nader omschreven werken :"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven met een diepte van tenminste 1,70 meter . . . . . 10"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"Slopingswerken aan gebouwen die in wankele toestand verkeren . . . . . 25"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"Bouwen van fabrieksschoorstenen . . . . . 40"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"Plaatsen, wegnemen en onderhouden van torenhanen . . . . . 100"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"- werken op een hoogte van 25 tot 40 meter . . . . . 10"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"- werken op een hoogte van 80 m en hoger . . . . . 40"},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e778c38b2a904a9897916ce4","quote":"- meer dan 15 meter in de ruimte . . . . . 25"},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e778c38b2a904a9897916ce4","quote":"De aangeduide percentages moeten berekend worden op het regelingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die werken op de verschillende aangeduide hoogten en voor de uren die aan deze werken besteed worden."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e778c38b2a904a9897916ce4","quote":"zijn niet van toepassing voor de werken uitgevoerd door de dakdekkers."},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7e2d08947078792eb5449932","quote":"Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7e2d08947078792eb5449932","quote":"Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken."},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."}],"actor":{"text":"PC 124 employer whose workers perform the dangerous or height work listed in art. 22.","evidenceIds":["e3"]},"action":{"text":"Pays the listed percentage supplement on the regulation wage, only to the workers doing the listed work and only for the hours spent on it; the employer remains responsible for safety and the supplements do not compensate the danger.","evidenceIds":["e1","e2","e3","e11"]},"conditions":[{"text":"Examples: sewer and pipe work in narrow trenches at least 1.70 m deep 10%; demolition of unstable buildings 25%; building factory chimneys 40%; placing, removing and maintaining weather vanes 100%; shell work at height while standing directly in open space 10% (25-40 m) to 40% (80 m and higher); erecting and dismantling scaffolding more than 15 m in open space 25%.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10"]}],"exceptions":[{"text":"The supplements for scaffolding above 15 m and for gutter work on hanging ladders, platforms and scaffolds do not apply to work done by roofers.","evidenceIds":["e12"]},{"text":"Supplements of arts. 22 and 23 may be combined in some cases, but not for works listed in the same article, and the total may not exceed 50% of the normal wage (art. 24).","evidenceIds":["e13","e14"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e15","e16"]}],"quantities":[{"text":"Percentages from 10 to 100 of the regulation wage; cap of 50% of the normal wage when combining supplements.","evidenceIds":["e4","e7","e13"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-09c54faa235e00f8704646bc, p-99d3cf778c90849a909b091c and p-e778c38b2a904a9897916ce4 (art. 22); p-7e2d08947078792eb5449932 (art. 24) is context.","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement made generally binding. Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Only examples from the list are quoted; the full list (also the 25% for oil refineries and hot zones of nuclear plants, with a local interpretation procedure and a 15% floor) was read. The 2011 equivalents are lk-43fd402a and lk-ee114bef.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: binding force for 2009-2010 qualified. The royal decree of 20 September 2012 appears in the Official Gazette of 16 October 2012 (p-8c6138092bfe9397c4fe90dc). Under art. 32 of the Act of 5 December 1968 (p-0bdd4ed71d11f396d4bbc92d) a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so not before 16 October 2011; under art. 33 (p-6f9801d9ef90a1d85a94b6e4) the binding decree of a fixed-term agreement ceases to have effect when that term expires, and this agreement is fixed-term and ended on 31 December 2010 (art. 35, p-37b83310721b7986d222f4a6). General binding force for 2009-2010 is therefore doubtful, and 'made generally binding' in the source line and 'Applied from 1 January 2009 to 31 December 2010' in timing must be read with that limit. Whether and on what basis the agreement bound a given employer in 2009-2010 (for example as an ordinary agreement under arts. 19 and 26 of the Act, given that it was concluded only on 13 October 2011, or through the agreements of 21 June 2007 and 14 May 2009 it replaces) was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound. Same limit as in lk-f32cc4e9."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e16"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e16"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-17197679-8367-4b7a-9547-7dd4b539ba72

- inputSha256: `a7948cd92fdcdf63592c099e6a7dd6e13a59878acb46a8e5853baea9f3ee16f4`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-e227b65353987df4125534cd (context), pc124-training-employment-cao-2021-12-16/p-3402db1ee9ff81d19e6cb4bf (cited), pc124-training-employment-cao-2021-12-16/p-487f8fecee715df57b1bdb26 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17197679-8367-4b7a-9547-7dd4b539ba72","kind":"obligation","title":"PC 124 training CAO 2021 art. 52 (historical, 2021-2022): worker repays employer-paid competence certificate or VCA attestation cost on leaving voluntarily or being dismissed for serious cause within one year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"Indien de werkgever de kosten heeft"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"betaald voor het behalen van een certificaat van"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"verworven competenties of VCA-attest, dient de"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"arbeider deze kosten terug te betalen indien hij"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"tijdens het jaar na het behalen van het certificaat of"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"attest de onderneming vrijwillig verlaat of ontslagen"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"wordt wegens dringende redenen."},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 worker whose certificate of acquired competences or VCA attestation was paid for by the employer.","evidenceIds":["e1","e2","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The worker must repay those costs to the employer.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The worker leaves the company voluntarily, or is dismissed for serious cause (dringende redenen), during the year after obtaining the certificate or attestation.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Within one year after obtaining the certificate or attestation; agreement in force 1 September 2021 to 31 December 2022.","evidenceIds":["e5","e8"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2.","evidenceIds":["e9","e10","e11","e12"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-3402db1ee9ff81d19e6cb4bf (art. 52, Title III chapter 6 common provisions). Art. 53 (a training clause may be added under art. 22bis of the Employment Contracts Act of 3 July 1978) follows; it was read but is outside the package.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text could not be read (ejustice rejected the scripted request).","Successor 2023 rule: existing proposition lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07 (art. 59 of the CAO of 26 June 2023). Whether a full or partial repayment is due, and how it interacts with the Wage Protection Act limits on deductions, is not stated in the text and was not checked.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, the certificate date and the employer-paid cost are the facts needed to show a possible repayment; Flie should not deduct anything automatically.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e13"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e13"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-178827a3-c5fd-4003-8461-f63459daa570

- inputSha256: `fd9147d18b0f2333c2634f9526cbb75f56dc1e384c12c59f6182eb84404bdf89`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-be7941f28631eaec1b8d4ceb (context), pc124-cao-2026-07-02-rest-days/p-5d019273b4502c41c5e01d68 (cited), pc124-cao-2026-07-02-rest-days/p-4d0dd4d632b9d618a503e4f4 (cited), pc124-cao-2026-07-02-rest-days/p-28ca13532709006a4eee1ff3 (context), pc124-cao-2026-07-02-rest-days/p-3bd71be70e2db8797a71390b (context), pc124-cao-2026-07-02-rest-days/p-cbe1b8ae40c4ec86349a2d3b (cited), pc124-cao-2026-07-02-rest-days/p-e8be9542b1ff959dc7b5a215 (cited), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (cited), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-178827a3-c5fd-4003-8461-f63459daa570","kind":"financial","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 arts. 13 and 16-18): Constructiv recovers EUR 60 per paid rest day from the employer when a worker had at least 50 days of economic unemployment in the calendar year; with several employers only from those with excessive use (ratio of at least 0.2185)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"2° De modaliteiten van terugvordering van een 2° Les modalités de récupération d'un montant"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"gedurende tenminste 50 dagen tijdelijk ont été mis en chômage temporaire pour"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4d0dd4d632b9d618a503e4f4","quote":"terugvordering bij de werkgever is de débute. Pour la récupération auprès de"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4d0dd4d632b9d618a503e4f4","quote":"referteperiode het kalenderjaar waarvoor de l'employeur, la période de référence est"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cbe1b8ae40c4ec86349a2d3b","quote":"Artikel 16. Indien de arbeider tijdens de Article 16. Si l'ouvrier a été mis en chômage"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cbe1b8ae40c4ec86349a2d3b","quote":"referteperiode ten minste 50 dagen économique pendant au moins 50 jours au"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cbe1b8ae40c4ec86349a2d3b","quote":"vordert Constructiv bij de werkgevers een récupère auprès des employeurs un montant"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cbe1b8ae40c4ec86349a2d3b","quote":"forfaitair bedrag van €60 terug voor elke rustdag forfaitaire de € 60 pour chaque jour de repos qui"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cbe1b8ae40c4ec86349a2d3b","quote":"waarvoor de arbeider de vergoeding heeft a donné lieu à l'octroi de l'indemnité visée par"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e8be9542b1ff959dc7b5a215","quote":"referteperiode bij slechts één werkgever was référence, l'ouvrier a été occupé chez un seul"},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e8be9542b1ff959dc7b5a215","quote":"forfaitaire bedrag van € 60 teruggevorderd voor récupéré auprès de cet employeur pour chaque"},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"referteperiode bij meerdere werkgevers was référence, l'ouvrier a été occupé chez plusieurs"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"terugvordering bij die werkgever(s) bij wie er een chez le(s) employeur(s) chez le(s)quel(s) il y a eu"},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"overmatig gebruik van economische une utilisation excessive du chômage"},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"is aan 0,2185: égal ou supérieur à 0,2185 :"},{"id":"e16","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"Aantal dagen eco bijWG Nombre de jours eco chez EMPL"},{"id":"e17","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"Aantal dagen DmfA bij WG -vakantiedagen - rustdagen Nombre de jours Dmfa EMPL-jours vacances -jours repos"},{"id":"e18","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"Het terug te vorderen bedrag wordt als volgt Le montant à récupérer est calculé comme suit :"},{"id":"e19","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"Aantal dagen eco in referteperiode Nombre de jours eco dans période de réf."},{"id":"e20","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e21","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e22","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"PC 124 employer of a blue-collar worker who had at least 50 days of economic temporary unemployment during the reference period (the calendar year for which the rest days are granted) and received the rest-day allowance.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Constructiv recovers from the employer a flat amount for each rest day for which the worker received the allowance of arts. 9 and 13.","evidenceIds":["e7","e8","e9"]},"conditions":[{"text":"If the worker had only one employer in the reference period, the EUR 60 is recovered from that employer for each compensated rest day.","evidenceIds":["e10","e11"]},{"text":"If the worker had several employers, recovery is made only from the employer(s) with excessive use of economic unemployment for that worker: (economic unemployment days at the employer) / (DmfA days at the employer - holiday days - rest days) is at least 0.2185.","evidenceIds":["e12","e13","e14","e15","e16","e17"]},{"text":"Amount recovered from such an employer: number of compensated days x EUR 60 x (economic unemployment days at the employer / economic unemployment days in the reference period).","evidenceIds":["e18","e19"]}],"timing":[{"text":"Reference period for the recovery: the calendar year for which the rest days are granted. Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e3","e4","e20","e21"]}],"quantities":[{"text":"EUR 60 per compensated rest day; threshold 50 days of economic unemployment; excessive-use ratio 0.2185.","evidenceIds":["e6","e8","e15"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passages: p-5d019273b4502c41c5e01d68 (art. 13), p-cbe1b8ae40c4ec86349a2d3b (art. 16) and p-8e796c9308e33012be9f24c4 (art. 18). p-4d0dd4d632b9d618a503e4f4 (art. 14, 1°) and p-e8be9542b1ff959dc7b5a215 (art. 17) are context.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","Both formulas are printed as fractions spread over several extracted lines (pages 9-10); checked visually on the rendered pages of the archived PDF on 8 December 2026: excessive use when economic-unemployment days at the employer / (DmfA days at the employer - holiday days - rest days) is at least 0.2185; amount recovered = compensated days x EUR 60 x economic-unemployment days at the employer / economic-unemployment days in the reference period. The 2022 equivalent is lk-2b169cbb (arts. 12-14 of the CAO of 10 February 2022).","This recovery is separate from Constructiv's recovery of supplementary unemployment allowances above 24 days (CAO of 5 February 2026, lk-a3d5adf2).","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: an employer's cost of economic temporary unemployment includes a possible EUR 60 per compensated rest day per worker once the worker reaches 50 economic-unemployment days in the year; a dashboard could warn the office as the count approaches 50, without blocking.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e22"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e22"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-19c1db3b-6189-4221-94b5-e61f5046f56e

- inputSha256: `14aae898b8acc7862241973592da250cff7989d8253ace24362f7303d3da9a09`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-da070d52527e8f0f112e3eb7 (context), pc124-training-employment-cao-2021-12-16/p-054a5e0c9242b579be43934f (cited), pc124-training-employment-cao-2021-12-16/p-cabef91df7cc445049761c0b (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-cao-2023-06-26-training-employment/p-9e70c505d1ebf27a9aeb4366 (cited), pc124-cao-2023-06-26-training-employment/p-56375bf9e2c1c74657e012ea (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-f1930fb10f29455c308e3452 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-296626c037ed8c1874779e40 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-4871786a48bdade4c227f496 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-0bf86f4b71cd13b9acd83447 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-5a0fc4c9de80002889a0f837 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-f382171b5dd06a4d658b1a6d (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-0cec7e6ea5293a74fbfb2751 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-31ae32217acf978e6150811a (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-841b83823a283ac2bbdc41f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19c1db3b-6189-4221-94b5-e61f5046f56e","kind":"obligation","title":"PC 124 training CAO 2021 art. 41 (historical, 2021-2022, with art. 75 survival for mentor tracks concluded in that period): employer keeps the master-mentor at the same workplace as the worker and replaces a mentor absent for six continuous weeks (Dutch text) or more than six weeks (French text), informing Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"De werkgever ziet erop toe dat de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"meester-mentor op dezelfde arbeidsplaats wordt"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"tewerkgesteld als de arbeider waarvoor hij instaat."},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"De werkgever moet de meester-mentor die"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"gedurende een aaneengesloten periode van zes"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"weken afwezig is, vervangen en Constructiv erover"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"Artikel 48, § 2 moet als volgt verbeterd wor-"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"riode van meer dan zes weken afwezig is"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-296626c037ed8c1874779e40","quote":"De werkgever moet de meester-mentor die gedurende een aaneengesloten periode van zes weken afwezig is, vervangen en Constructiv erover inlichten."},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-5a0fc4c9de80002889a0f837","quote":"(Convention enregistrée le 8 mars 2022 sous le numéro 170940/CO/124)"},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-31ae32217acf978e6150811a","quote":"L'employeur est tenu de remplacer le maître-mentor qui est absent de l'entreprise pendant une période continue de plus de six semaines et d'en informer Constructiv."},{"id":"e17","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e18","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 employer running a master-mentor track.","evidenceIds":["e1","e4"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022, and under art. 75 for the duration of master-mentor agreements concluded in that period): Ensures that the master-mentor works at the same workplace as the worker in his charge, and replaces a master-mentor who is absent for a continuous period of six weeks (Dutch text; the French text reads more than six weeks, see timing) and informs Constructiv.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e17"]},"timing":[{"text":"Replacement duty triggered by a continuous absence of six weeks (Dutch text, deposited and Gazette); the French text, deposited and Gazette, reads more than six weeks. The registry's erratum to the 2023 successor agreement corrected the equivalent Dutch art. 48 § 2 to 'meer dan zes weken', matching the French. Agreement in force 1 September 2021 to 31 December 2022.","evidenceIds":["e5","e6","e7","e8","e9","e14","e16"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. The French Gazette text reproduces the same agreement as annex 1 with the same registration.","evidenceIds":["e10","e11","e12","e13","e15"]}],"quantities":[{"text":"Six weeks of continuous absence (Dutch text) or more than six weeks of continuous absence (French text); both Gazette texts keep the difference, so the boundary is open.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-054a5e0c9242b579be43934f (art. 41).","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr) was read on 9 December 2026 for art. 41 only; it differs from the deposited French column editorially ('six semaines' for '6 semaines').","Language difference: the Dutch text says 'gedurende een aaneengesloten periode van zes weken afwezig', the French text 'pendant une période continue de plus de 6 semaines'. The threshold (six weeks or more than six weeks) is therefore ambiguous in this text; both readings are recorded. The registry's erratum printed on page 1 of the archived 2023 successor agreement (pc124-cao-2023-06-26-training-employment, 181689/CO/124) corrects the Dutch art. 48 § 2 of that agreement to 'meer dan zes weken', so the French reading was kept for the successor; whether the same applies to this 2021 text was not settled: both Gazette annexes of the royal decree of 7 October 2022 keep the difference (see the Gazette limitation below). Language difference in a historical text; documentation only.","Successor 2023 rule: existing proposition lk-980b24a1-2a8e-4202-8cee-cfe65f348610 (art. 48 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, planning could warn when a mentor and the mentored worker are planned on different sites, and absence records could show a mentor absent for more than six weeks (French reading; the Dutch reading is six weeks); the replacement and notice to Constructiv remain the employer's own steps.","Gazette annexes (evidence e14 and e16): annex 1 to the royal decree of 7 October 2022 reproduces the Dutch art. 41 with 'gedurende een aaneengesloten periode van zes weken', as in the deposited Dutch column, and the French annex 1 (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, passage p-31ae32217acf978e6150811a, read 9 December 2026) keeps 'pendant une période continue de plus de six semaines', as in the deposited French column. Both languages of the Official Gazette therefore keep the difference; the publication does not settle it. The French Gazette text writes 'maîtrementor' without a hyphen in the first sentence; quotes keep it. The difference stays documentation only (row 32 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d).","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Initial review: art. 41 holds two duties of the same employer (same workplace; replacement and notice after an absence). One article and one actor, so the record is kept as one historical proposition; if the successor art. 48 proposition (lk-980b24a1-2a8e-4202-8cee-cfe65f348610) is split, this record can follow.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e18"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e18"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0

- inputSha256: `9c351880a9fba05530d1abe3d629a28c747c133705881782f466fd47f6a694ab`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-951be539ae8cb7fcb2d451af (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0","kind":"obligation","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 34; expired): employer bears the cost of the tachograph driver card; worker repays a pro rata part if leaving within 5 years or dismissed for serious cause","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12ed61cf2ec46070a1b14e99","quote":"De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12ed61cf2ec46070a1b14e99","quote":"Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."}],"actor":{"text":"PC 124 employer of a worker who needs a personal tachograph driver card.","evidenceIds":["e1"]},"action":{"text":"Bears the cost of the personal card for using the tachograph.","evidenceIds":["e1"]},"exceptions":[{"text":"If the worker leaves the undertaking within 5 years or is dismissed for serious cause, the worker repays part of the cost pro rata temporis.","evidenceIds":["e2"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Repayment window of 5 years, pro rata temporis.","evidenceIds":["e2"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-12ed61cf2ec46070a1b14e99 (art. 34).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement made generally binding. Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-45a78abf. Art. 33 (cost of medical screening of drivers borne by the employer, p-951be539ae8cb7fcb2d451af) is outside the package and not proposed.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: binding force for 2009-2010 qualified. The royal decree of 20 September 2012 appears in the Official Gazette of 16 October 2012 (p-8c6138092bfe9397c4fe90dc). Under art. 32 of the Act of 5 December 1968 (p-0bdd4ed71d11f396d4bbc92d) a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so not before 16 October 2011; under art. 33 (p-6f9801d9ef90a1d85a94b6e4) the binding decree of a fixed-term agreement ceases to have effect when that term expires, and this agreement is fixed-term and ended on 31 December 2010 (art. 35, p-37b83310721b7986d222f4a6). General binding force for 2009-2010 is therefore doubtful, and 'made generally binding' in the source line and 'Applied from 1 January 2009 to 31 December 2010' in timing must be read with that limit. Whether and on what basis the agreement bound a given employer in 2009-2010 (for example as an ordinary agreement under arts. 19 and 26 of the Act, given that it was concluded only on 13 October 2011, or through the agreements of 21 June 2007 and 14 May 2009 it replaces) was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound. Same limit as in lk-f32cc4e9.","LR5 improvement 2026-12-15: language of the repayment exception. Only the Dutch text of this 2009-2010 agreement is archived; its French text was not read. In the successor rule, art. 7 of 123026/CO/124 (p-3874b65e820b4486bed8247a), the French says 'quitte volontairement l'entreprise' (leaves voluntarily) while the Dutch says 'de onderneming verlaat' (leaves the undertaking); see lk-45a78abf and row 66 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d. Whether an ordinary dismissal by the employer triggered repayment under this agreement is therefore not settled and stays unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e4"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e4"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-22b3506c-875f-4360-bc2d-943a2526e9ad

- inputSha256: `1da3bb63a15e042c4450cb33b32fa4c9704938ecd393ca6540e6fa4f5e530544`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-054a5e0c9242b579be43934f (context), pc124-training-employment-cao-2021-12-16/p-cabef91df7cc445049761c0b (cited), pc124-training-employment-cao-2021-12-16/p-9694f4efcf23882c2452d92a (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22b3506c-875f-4360-bc2d-943a2526e9ad","kind":"deadline","title":"PC 124 training CAO 2021 art. 42 § 1 (historical, 2021-2022): annex to the employment contract for the master-mentor track drawn up within 30 days of the start and signed by employer, worker and Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-cabef91df7cc445049761c0b","quote":"Ten laatste binnen de 30 dagen"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-cabef91df7cc445049761c0b","quote":"vanaf het begin van het mentortraject wordt een"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-cabef91df7cc445049761c0b","quote":"bijlage bij de arbeidsovereenkomst opgemaakt."},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-cabef91df7cc445049761c0b","quote":"Deze bijlage wordt door de werkgever, de arbeider"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-cabef91df7cc445049761c0b","quote":"en Constructiv ondertekend."},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e7","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 employer and worker entering a master-mentor track, with Constructiv.","evidenceIds":["e4","e5"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): An annex to the employment contract is drawn up and signed by the employer, the worker and Constructiv.","evidenceIds":["e3","e4","e5"]},"timing":[{"text":"At the latest within 30 days from the start of the mentor track; the 12-month track runs from the conclusion of this annex (art. 38 § 1).","evidenceIds":["e1","e2"]},{"text":"Agreement in force 1 September 2021 to 31 December 2022; annexes concluded in that period keep their effect for their term (art. 75).","evidenceIds":["e6"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]}],"quantities":[{"text":"30 days.","evidenceIds":["e1"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-cabef91df7cc445049761c0b (art. 42 § 1). Art. 42 § 2 (minimum content: identities of employer, worker and master-mentor; in-company training programme under art. 46) was read in the original layout and is not separately proposed.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 42 § 1 and art. 75.","Successor 2023 rule: existing proposition lk-37d86984-9c5d-49f4-96f7-635737d0743f (art. 49 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, a document deadline 30 days after a track start could be shown to the office; Flie does not sign or file the annex.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e11, e12, e13): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e14"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e14"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-2903c68b-2155-4ba4-aff8-0c869f27bea8

- inputSha256: `4567388a2a015270678fd2c07c8c388b966b5caf999fdc0590b2cbb02109706c`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-3a94af6f4ab2c861f5080f96 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-84c5a5a3a45687a4ec160e66 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2903c68b-2155-4ba4-aff8-0c869f27bea8","kind":"reference","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 3; expired): dredging workers and ready-mix concrete plant workers covered by separate supplementary agreements","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."}],"actor":{"text":"PC 124 workers on board dredging equipment, workers employed on the dump after the dikes are built, and workers of ready-mix concrete plants supplying third parties.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Certain working conditions of these groups are governed by separate supplementary agreements; the general 2009-2010 agreement applies to cases not covered by them.","evidenceIds":["e1","e3","e4"]},"exceptions":[{"text":"Workers preparing the dump and raising the dikes are not within the dredging supplementary agreement.","evidenceIds":["e2"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-3a94af6f4ab2c861f5080f96 (art. 3).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement made generally binding. Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-b2ec4db5. The FOD WASO minimum-wage page for PC 124 (pc124-minimum-wages-2026) still states that these groups' wages are regulated in other agreements; see lk-cdf16042.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e6"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e6"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-29269499-1037-493c-b75c-c7bc59e7001d

- inputSha256: `6dfedcd805618a6b49c9e23827f9014020e5c6173bf5ac64940ebceb4f725c50`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-ef14e3b6199bdd0c02ca804d (context), pc124-cao-2026-07-02-rest-days/p-e72824f537129fe39b9fc29e (cited), pc124-cao-2026-07-02-rest-days/p-78edadedb095c624f30e634f (context), pc124-cao-2026-07-02-rest-days/p-25252bcb01422057352db9cf (context), pc124-cao-2026-07-02-rest-days/p-b3b396287e57d17a4bd18b3c (cited), pc124-cao-2026-07-02-rest-days/p-34b77234063af1953e621857 (cited), pc124-cao-2026-07-02-rest-days/p-484d43d3114f13e8a1ad6189 (context), pc124-cao-2026-07-02-rest-days/p-3083ccfa31ebbd64494e812b (context), pc124-cao-2026-07-02-rest-days/p-153ebf54326a9a1a58166e7b (cited), pc124-cao-2026-07-02-rest-days/p-050ea9750804db43f089030d (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-29269499-1037-493c-b75c-c7bc59e7001d","kind":"deadline","title":"PC 124 rest days 2027 in Brussels (CAO 2 July 2026 art. 5): regime A or B set by written union agreement by 1 December 2026 or, without a delegation or agreement, by employer decision before 15 December 2026 posted before that date, notified to Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e72824f537129fe39b9fc29e","quote":"gelegen in het Brussels Gewest, van de situées en Région de Bruxelles-Capitale des"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"Artikel 5. Wanneer voor de rustdagen voor 2027 Article 5. Lorsque le régime applicable pour les"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"het toepasselijke regime op ondernemingsvlak jours de repos de 2027 doit être déterminé au"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"aanwezig is in de onderneming, wordt dit l'entreprise, la décision sera prise"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"samen in een schriftelijk akkoord met de conjointement avec la délégation syndicale"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"1 december 2026; 2026;"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"• Is ergeen syndicale afvaardiging of bij gebrek • S'il n'y a pas de délégation syndicale ou à"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"beslist de werkgever voor15 december 2026 syndicale, l'employeur décide avant le 15"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"de lokalen van de onderneming aangeplakt décision est affiché dans les locaux de"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"voor de voormelde datum; l'entreprise avant la date susmentionnée ;"},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-b3b396287e57d17a4bd18b3c","quote":"• De werkgever stelt Constructiv in kennis van • L'employeur informe Constructiv de"},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-34b77234063af1953e621857","quote":"statuten van Constructiv."},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-153ebf54326a9a1a58166e7b","quote":"eveneens van toepassing op de uitzendkrachten"},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-153ebf54326a9a1a58166e7b","quote":"tewerkgesteld bij een onderneming bedoeld in"},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-153ebf54326a9a1a58166e7b","quote":"het 1e lid, en op het uitzendkantoor dat hen ter"},{"id":"e16","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"PC 124 employer with workers employed in establishment units in the Brussels-Capital Region, for which art. 3 leaves the 2027 regime to be determined at company level. The agreement also applies to agency workers placed with a PC 124 undertaking and to the agency that places them (art. 1, third paragraph); art. 5 does not say how the company-level choice is made for them.","evidenceIds":["e1","e2","e3","e13","e14","e15"]},"action":{"text":"Determines whether regime A or regime B applies to the 2027 rest days and informs Constructiv of the agreement or decision.","evidenceIds":["e3","e11","e12"]},"conditions":[{"text":"If there is a union delegation, the regime is decided jointly in a written agreement with the delegation by 1 December 2026.","evidenceIds":["e4","e5","e6"]},{"text":"If there is no union delegation, or no agreement with the delegation, the employer decides before 15 December 2026 and a notice of the decision is posted in the premises of the undertaking before that date.","evidenceIds":["e7","e8","e9","e10"]}],"timing":[{"text":"Written union agreement by 1 December 2026; otherwise employer decision and posted notice before 15 December 2026.","evidenceIds":["e6","e8","e10"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passage: p-b3b396287e57d17a4bd18b3c (art. 5); p-e72824f537129fe39b9fc29e (art. 3, Brussels paragraph) is also assigned; p-34b77234063af1953e621857 (end of art. 5) is context.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","Unlike art. 4, art. 5 does not say which regime applies if the Brussels employer takes no decision at all; the text gives no default (the same gap was noted for 2026 in lk-5c39045c). Checked again on 8 December 2026: this is a gap in one text, not a conflict between legal sources; with no default in the text, the regime of a Brussels unit without a decision is unknown and only the company's administrator can record the regime the company applies. Constructiv's guidance on the point was not searched. The Constructiv notification rules were not read.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: for Brussels establishment units the 2027 regime is a mandatory administrator input; if it is missing, Flie must show it as unknown rather than default to A or B.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: whom agreement 200903/CO/124 binds while it is not generally binding. Under art. 19 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-384076158ee5caffb9ca3388) it binds, from its entry into force on 1 November 2026, the signatory organisations, their member employers and all workers of a bound employer. Under art. 26 (passage p-a697d61c3b1144682431b98f) its clauses on individual relations between employer and worker also bind the other employers and workers of PC 124 within its scope, fifteen days after the Gazette deposit notice (17 August 2026, cao-deposit-notice-2026-08-17, passage p-d7775e56fefc91e4569c3343; so in practice from 1 November 2026), unless the individual employment contract contains a contrary written clause. Which of its clauses are clauses on individual relations (rather than collective ones, such as company-level choices and notifications) is not settled here. A binding royal decree, if published, may take effect up to one year back (art. 32) and would remove the contrary-clause opt-out. No claim changed.","LR5 improvement 2026-12-11: the actor now records that agreement 200903 also applies to agency workers placed with a PC 124 undertaking and to the placing agency (art. 1, third paragraph, p-153ebf54326a9a1a58166e7b)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e16"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e16"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-2a2135ab-95dd-433b-9218-856ea3d5789a

- inputSha256: `8a9271135036661aeea8a877958baf24b1344525f64d55f102e682811d546489`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-84cc046cd1651c18646e7a28 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-027d85355172236bd79669ab (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-978ae49e5d7864012357cd6b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-17d8709ab9f8c7cc0a4eb835 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1faa9c33028c2e0ef7d9d32d (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-c5eb559f06afd76bed146dd6 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ebbbbf60f47739c35d6b29ac (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12d5efe218a700c3a7f6f7d9 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1f818e33ccb88efcb4e78851 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2a2135ab-95dd-433b-9218-856ea3d5789a","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 30 § 5; expired): mobility allowance per kilometre for all kilometres once the 10 km minimum is reached (train EUR 0.0744, from 1 July 2009 EUR 0.0818; own means by distance band), and EUR 0.1076 (0.1237 from 1 July 2009) per km for workers driving colleagues","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0744 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 juli 2009 wordt dit bedrag verhoogd tot 0,0818 EUR."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"0 tot 59 km 0,0441 EUR 0,0485 EUR"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"260 km en meer 0,0618 EUR 0,0680 EUR"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Deze is gelijk aan 0,1076 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 juli 2009 wordt dit laatste bedrag verhoogd tot 0,1237 EUR per werkelijk afgelegde kilometer."},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-1faa9c33028c2e0ef7d9d32d","quote":"Werkelijke totale afstand per dag* Bedrag per week Passagier Bestuurder"},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e19","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer of blue-collar workers who reach the minimum distance of § 3 (the employer owes no contributions where the real total distance per day is less than 10 km).","evidenceIds":["e1","e13"]},"action":{"text":"Pays a mobility allowance for all kilometres actually travelled: train travellers a daily amount per kilometre on the train ticket; own-means travellers a base amount per kilometre set by the real total daily distance band, multiplied by the total kilometres. Workers who travel in a vehicle provided by the employer receive the mobility allowance over the whole journey (§ 2); scale B has separate passenger and driver columns.","evidenceIds":["e1","e2","e3","e4","e5","e14","e10"]},"conditions":[{"text":"A worker who transports staff to and from the workplace outside working hours in an employer-provided vehicle receives instead a corrected mobility allowance per kilometre from the first kilometre (shown as the driver column of scale B); if travel time per trip exceeds 2 hours there are two drivers.","evidenceIds":["e6","e7","e8","e10"]}],"exceptions":[{"text":"Existing expense allowances that are at least equivalent remain in force. The sentence directly follows the drivers' corrected mobility allowance in the same paragraph; whether it preserves only existing equivalent allowances for those drivers or existing allowances in place of the mobility allowance generally is not settled by the text.","evidenceIds":["e9","e6"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010, with rate changes on 1 July 2009.","evidenceIds":["e2","e11","e12"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21"]}],"quantities":[{"text":"Train: EUR 0.0744/km, EUR 0.0818/km from 1 July 2009. Own means: EUR 0.0441/km (0-59 km) up to EUR 0.0618/km (260 km and more) from 1 January 2009; EUR 0.0485 to 0.0680 from 1 July 2009. Driver: EUR 0.1076/km, EUR 0.1237/km from 1 July 2009.","evidenceIds":["e2","e4","e5","e7"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-027d85355172236bd79669ab (art. 30 § 5).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Research package rq-03467fbd22bc688ce510bbbab990c83e (batch P1-041). p-1faa9c33028c2e0ef7d9d32d (annex 2 heading) is cited for the passenger and driver columns.","Intermediate distance bands (60-77, 78-103, 104-129, 130-155, 156-207, 208-259 km) were read but not all quoted. The 2011 equivalents are lk-fe18a541 and lk-aeab4141.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the 10 km minimum is now quoted from § 3 (p-12d5efe218a700c3a7f6f7d9, e13), to which § 5 refers ('de minimumafstand bepaald in § 3, laatste lid'); in the archived text the 10 km sentence is the penultimate paragraph of § 3 and the last one is the train exception, so 'laatste lid' is read as referring to the 10 km threshold. Workers carried in an employer-provided vehicle (mobility allowance over the whole journey, § 2, e14) were added to the action. The reach of the saving clause for existing equivalent allowances is now stated as not settled by the text.","LR5 improvement 2026-12-11: added the binding-status timing entry (e15, e16, e17, e18, e19, e20, e21) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e12"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e12"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-2d23fe78-1ae2-4d27-b4f4-3738baead418

- inputSha256: `f08f4e62d0a7bb0fd0a1ad08884b6973eda3bf4e14118228873813b292e28679`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-17241c4631c28f49475dd3f6 (context), pc124-training-employment-cao-2021-12-16/p-7f7747f87da9b471522389b4 (cited), pc124-training-employment-cao-2021-12-16/p-8fab9266d2f37d46d4061b51 (context), pc124-training-employment-cao-2021-12-16/p-7dfb87f66e82bfde4e6bc596 (context), pc124-training-employment-cao-2021-12-16/p-44bc9a532521fa46c0273ac3 (cited), pc124-training-employment-cao-2021-12-16/p-e6ec923666cf5e909b3a7840 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2d23fe78-1ae2-4d27-b4f4-3738baead418","kind":"obligation","title":"PC 124 training CAO 2021 art. 32 §§ 1 and 3 (historical, 2021-2022): sector support for weekday training only for training by a structurally recognised centre of the listed public and sector partners, or by another centre recognised by Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"Artikel 32. § 1. Om in aanmerking te komen voor"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"30 en 31 van deze overeenkomst voorzien, moet de"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"beroepsopleiding worden georganiseerd door een"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"opleidingscentrum dat over een structurele"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"partners valt: VDAB, Forem, Bruxelles-Formation,"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"Arbeitsamt, BRC Bouw, IFAPME, SYNTRA,"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"EFPME, IAWM, Confederatie Bouw, Bouwunie en"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-44bc9a532521fa46c0273ac3","quote":"1 worden bedoeld, kent Constructiv de sectorale"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-44bc9a532521fa46c0273ac3","quote":"tussenkomst toe als het centrum beschikt over een"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e18","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 employer seeking the sector interventions for weekday training under arts. 30 and 31.","evidenceIds":["e1","e2"]},"action":{"text":"Must have the vocational training organised by a training centre with structural sector recognition that falls under one of the listed public and sector partners.","evidenceIds":["e3","e4","e5","e6","e7"]},"conditions":[{"text":"Listed partners: VDAB, Forem, Bruxelles-Formation, Arbeitsamt, BRC Bouw, IFAPME, SYNTRA, EFPME, IAWM, Confederatie Bouw, Bouwunie and FEMA.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Art. 32 § 3 (context): training by another centre also qualifies if the centre has (or has obtained) a recognition granted by Constructiv.","evidenceIds":["e8","e9"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e10"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-7f7747f87da9b471522389b4, art. 32 § 1; § 3 (p-44bc9a532521fa46c0273ac3) is context).","'FEMA' is on the next extracted line of the same passage and is not quoted. Art. 32 § 2 (context, not cited) extends the reimbursement-subrogation system to in-company training hours eligible for a regional intervention, with the same exclusion of employers in debt to Constructiv.","Condition for sector money only; it does not restrict which training an employer may organise.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 32 §§ 1 and 3.","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e15, e16, e17): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e18"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e18"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4

- inputSha256: `04b89873bd7f861c7a4daafba6081f7d3a7bf33659368236b9b9313891c218d2`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-de3b9b5f9c91bed4f2911e1b (context), pc124-training-employment-cao-2021-12-16/p-f13288f8beaabddfc8a2ddc3 (cited), pc124-training-employment-cao-2021-12-16/p-d4e80f620d18249fd0cbd841 (context), pc124-training-employment-cao-2021-12-16/p-dcd28753feee47b36bf29cc4 (context), pc124-training-employment-cao-2021-12-16/p-16097ccd07911e2f09efefd0 (cited), pc124-training-employment-cao-2021-12-16/p-f6266986032ed9b460f95ccf (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4","kind":"threshold","title":"PC 124 training CAO 2021 art. 21 (historical, 2021-2022): sector-funded weekday training capped at 140 hours per worker per year (1 September-31 August)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f13288f8beaabddfc8a2ddc3","quote":"Artikel 21. Het geheel van opleidingsprogramma's,"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f13288f8beaabddfc8a2ddc3","quote":"waarvoor een sectorale financiering wordt"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f13288f8beaabddfc8a2ddc3","quote":"van 140 uur per werknemer en per jaar. Het jaar"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f13288f8beaabddfc8a2ddc3","quote":"loopt van 1 september tot 31 augustus van het"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-16097ccd07911e2f09efefd0","quote":"minimaal4 uur en maximaal140 uur."},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e7","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 employer requesting sector funding for weekday training programmes in its training plan.","evidenceIds":["e1","e2"]},"action":{"text":"The training programmes for which sector funding is requested may not exceed 140 hours per worker per year.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Context (art. 20 § 2): each programme in the company training plan lasts at least 4 and at most 140 hours.","evidenceIds":["e5"]}],"timing":[{"text":"The year runs from 1 September to 31 August of the following calendar year.","evidenceIds":["e4"]},{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e6"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]}],"quantities":[{"text":"Maximum 140 hours per worker per training year.","evidenceIds":["e3"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-f13288f8beaabddfc8a2ddc3, art. 21; art. 20 § 2 (p-16097ccd07911e2f09efefd0) is context).","The cap limits sector funding requests, not the training hours an employer may organise at its own cost. Training hours are paid as normal wage by the employer (art. 29, context, not cited).","For Flie: a per-worker counter of sector-funded training hours per 1 September-31 August year would be needed to warn before the cap; not an application rule.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on arts. 20 § 2 and 21.","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-47888a71-8740-498c-8e8b-e25fb4cfd131 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e11, e12, e13): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e14"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e14"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-336aed9e-f962-4e2c-999a-349d58774457

- inputSha256: `b7a43073e373e216650ba3315bf0d700f9cce57dd905d6bbb5c4cf5f8021f15c`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-8cfdaa60b914490ed133fda5 (context), pc124-training-employment-cao-2021-12-16/p-7d04da4d86608d92cf6b479c (cited), pc124-training-employment-cao-2021-12-16/p-4142a0de03cd6a59fdde64a0 (cited), pc124-training-employment-cao-2021-12-16/p-da070d52527e8f0f112e3eb7 (cited), pc124-training-employment-cao-2021-12-16/p-054a5e0c9242b579be43934f (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-3f063159390d374f01cede65 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-98a63e2446dcdc5d3c23560d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-9d95da548d804d174a369613 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-336aed9e-f962-4e2c-999a-349d58774457","kind":"obligation","title":"PC 124 training CAO 2021 arts. 39-40 (historical, 2021-2022): master-mentor must be a qualified worker with 8 hours of Constructiv-recognised pedagogical training, a validation title or a teaching diploma, and must organise the worker's training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"begeleiding, de opvolging en de opleiding van de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"arbeider van de onderneming die als meester-"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"De geschoolde arbeider moet een door Constructiv"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"erkende pedagogische opleiding van een minimale"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"duur van 8 uur hebben gevolgd of een"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"ervaringsbewijs of een pedagogisch diploma"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-da070d52527e8f0f112e3eb7","quote":"De meester-mentor is verplicht alle"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-da070d52527e8f0f112e3eb7","quote":"praktische en theoretische opleiding van de"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-4142a0de03cd6a59fdde64a0","quote":"functie van meester-mentor op zich nemen ingeval:"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-98a63e2446dcdc5d3c23560d","quote":"De verantwoordelijkheid voor de begeleiding, de opvolging en de opleiding van de arbeider wordt toevertrouw aan een geschoolde arbeider van de onderneming"},{"id":"e19","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"The master-mentor: a qualified worker of the PC 124 company responsible for guiding, following up and training a worker in the master-mentor track.","evidenceIds":["e1","e2","e3","e18"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The master-mentor must have followed a pedagogical training of at least 8 hours recognised by Constructiv, or hold an experience certificate (validation of competences) or a teaching diploma, and must take all initiatives needed for the practical and theoretical training of the worker in his charge.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},"exceptions":[{"text":"The employer himself may act as master-mentor, if he meets the same conditions, where the company has no qualified worker meeting them or willing to take the role, or where the young worker is the company's first employee (art. 39 § 2, read from the original layout; the quote only shows the opening words).","evidenceIds":["e9"]}],"timing":[{"text":"Agreement in force 1 September 2021 to 31 December 2022 (art. 75).","evidenceIds":["e10"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]}],"quantities":[{"text":"Pedagogical training of at least 8 hours.","evidenceIds":["e5"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Assigned passages p-7d04da4d86608d92cf6b479c (art. 39 § 1) and p-da070d52527e8f0f112e3eb7 (art. 40). Art. 39 § 2 (p-4142a0de03cd6a59fdde64a0) is context outside the package; its list of cases was read in pdftotext -layout output of the original PDF.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on arts. 39 § 1 and 40.","Extraction caveat: one line of art. 39 § 1 is garbled in the extraction (PDF page 15, line 56); the requirement that the mentor be a qualified worker ('geschoolde arbeider') is read from the following lines and the pdftotext layout output. The Gazette texts resolve it: the Dutch annex 1 of the binding royal decree reads 'wordt toevertrouw aan een geschoolde arbeider van de onderneming' (p-98a63e2446dcdc5d3c23560d, e18) and the French text 'est confiée à un ouvrier qualifié de l'entreprise' (p-b5037c94dde0c227edba13c9 of the French source, not quoted because the extraction damages the accented letters).","Successor 2023 rules: existing propositions lk-c31dec2d-91cf-478a-9747-2b3d679f0e55 (art. 47) and lk-980b24a1-2a8e-4202-8cee-cfe65f348610 (art. 48) of the CAO of 26 June 2023.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, a mentor's qualification (8-hour course, validation title or diploma) is a training record that could be stored with the worker; Flie should not decide eligibility.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e15, e16, e17): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read; art. 39 § 1 is now also quoted from the Dutch Gazette annex (e18), which resolves the garbled line."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e19"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e19"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e

- inputSha256: `b721d3f7ef658c5606ec68af6d22fb0484681113810bf1fc5d30798b35a0e72a`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-7fcfddc7158fbbb91009d65b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-f854690b11cdc318644b4258 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-58548d8a3c1da3597d744b29 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-dbdc65da98e08760d0f47616 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-cao-2011-10-13-conditions/p-705c981d18f753746ea9484c (context), pc124-cao-2011-10-13-conditions/p-77e5f9924055f31629285aa5 (cited), pc124-cao-2011-10-13-conditions/p-4ed7de896f59f7ed5b6f92ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e","kind":"obligation","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 17; expired): employer bears travel costs between work sites and the extra travel time is paid as working time, except a first or last trip after loading a van, where 'this time' does not exceed 5 minutes (antecedent unclear)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-f854690b11cdc318644b4258","quote":"wanneer de werkgever de arbeider opdraagt zich van de werk- of bouwplaats naar een andere dergelijke plaats te begeven, eerstgenoemde de reiskosten voor zijn rekening nemen."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-f854690b11cdc318644b4258","quote":"De bijkomende tijd voor deze verplaatsingen vereist, wordt vergoed ais werkelijke arbeidstijd."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-f854690b11cdc318644b4258","quote":"Het voorgaande lid is echter niet van toepassing op de eerste verplaatsing van de exploitatiezetel naar de bouwplaats"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-f854690b11cdc318644b4258","quote":"indien deze tijd niet langer duurt dan 5 minuten."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-f854690b11cdc318644b4258","quote":"Onverminderd de bepalingen van artikel 30"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-466a897a879c0182a404f445","quote":"heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."},{"id":"e16","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-77e5f9924055f31629285aa5","quote":"pour autant que cette opération ne dure pas plus de"}],"actor":{"text":"PC 124 employer who instructs a worker to move from one workplace or site to another.","evidenceIds":["e1"]},"action":{"text":"Bears the travel costs, and the additional time needed for these trips is paid as actual working time.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Without prejudice to art. 30 (commuting contributions).","evidenceIds":["e5"]}],"exceptions":[{"text":"The working-time rule does not apply to the first trip from the operating seat to the site (or the last trip back) preceded (or followed) by loading (or unloading) a van with materials or equipment at the operating seat, 'indien deze tijd niet langer duurt dan 5 minuten'; whether 'deze tijd' (this time) means the loading or unloading time or the time of the first or last trip itself is not settled by the archived Dutch text and stays unknown. Supporting context only: the identically worded art. 17 of the open-ended PC 124 agreement of 13 October 2011 (106851/CO/124, bilingual deposited text) reads in French 'pour autant que cette opération ne dure pas plus de 5 minutes', which refers the 5 minutes to the loading or unloading operation; that is not the French text of this agreement (106850/CO/124), which is not archived. Under art. 36 this exception only takes effect once a royal decree under art. 19 of the Labour Act of 16 March 1971 is adopted at the joint committee's request.","evidenceIds":["e3","e4","e6","e16"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e7","e8"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15"]}],"quantities":[{"text":"'This time' of at most 5 minutes (loading or unloading time, or the trip time; the antecedent is unclear).","evidenceIds":["e4"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-f854690b11cdc318644b4258 (art. 17); p-466a897a879c0182a404f445 (art. 36) is context.","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Whether the royal decree required by art. 36 was adopted was not verified. The 2011 equivalent is lk-aca396ce.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the exception and quantity no longer state as fact that the 5-minute limit concerns the loading time. Art. 17, third paragraph ends 'indien deze tijd niet langer duurt dan 5 minuten' (e4); 'deze tijd' can refer to the loading or unloading time or to the first or last trip, and only the Dutch text is archived, so the antecedent is recorded as unknown. The French version was not read.","LR5 improvement 2026-12-11: added the binding-status timing entry (e9, e10, e11, e12, e13, e14, e15) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9).","LR5 improvement 2026-12-11: the French text of the identical art. 17 of the companion open-ended agreement 106851/CO/124 (pc124-cao-2011-10-13-conditions, p-77e5f9924055f31629285aa5, quoted in e16) says 'cette opération', i.e. the loading or unloading, and was added to the exception as supporting context for the loading-time reading. The antecedent in this agreement's Dutch text stays formally unknown because the French text of 106850/CO/124 itself was not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e8"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6

- inputSha256: `c4cd39608d26f5e7e3f1d3cfabf8ee79c959232d49b7aed6b6fe628fa8151718`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-e778c38b2a904a9897916ce4 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ec7249aec97e19f7e38d8404 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8140ed3b1b7fad253d73b878 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7064d8d68c5cadf4162bd44f (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7e2d08947078792eb5449932 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 23 B; expired): supplements for arduous work (4 to 50 percent) and compressed-air work (50 to 300 percent with shift limits); employer supplies boots or waders","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ec7249aec97e19f7e38d8404","quote":"zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"Werkzaamheden van arbeiders belast met werken van effectieve dakbedekking . . . . . 4"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"Het hanteren van de betonbreker, het mechanische heiblok of de pneumatische hamer . . . . . 10"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"Bedienen van een pneumatische boorhamer of betonbreker van minstens 15 kilo . . . . . 15"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"Bestratingwerken . . . . . 10"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"- binnen . . . . . 50"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"0 tot 1.250 g/cm2 . . . . . 50"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"2.501 tot 3.000 g/cm2 . . . . . 300"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7064d8d68c5cadf4162bd44f","quote":"0 tot 1.250 g/cm2 : 3 ploegen van 8 uur"},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7064d8d68c5cadf4162bd44f","quote":"2.501 tot 3.000 g/cm2 : 8 ploegen van 3 uur"},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7064d8d68c5cadf4162bd44f","quote":"Voor de werken waarbij men zich bedient van botten of dijlaarzen, moeten deze door de werkgever verschaft worden."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."}],"actor":{"text":"PC 124 employer whose workers perform the arduous or troublesome work listed in art. 23 B, including work in compressed air.","evidenceIds":["e2","e7"]},"action":{"text":"Pays the listed percentage supplement only for the time spent on that work; for compressed-air work, organises the shifts per pressure band; supplies boots or waders where the work requires them.","evidenceIds":["e1","e9","e10","e11"]},"conditions":[{"text":"Examples: effective roofing 4%; concrete breaker, mechanical pile driver or pneumatic hammer 10%; pneumatic drill or breaker of at least 15 kg 15%; paving 10%; thermal lance indoors 50%. Compressed air: 50% (0-1,250 g/cm2) up to 300% (2,501-3,000 g/cm2).","evidenceIds":["e2","e3","e4","e5","e6","e7","e8"]},{"text":"Compressed-air shifts: 3 shifts of 8 hours at 0-1,250 g/cm2 up to 8 shifts of 3 hours at 2,501-3,000 g/cm2.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e12","e13"]}],"quantities":[{"text":"Supplements 4% to 300%; shift lengths 8 to 3 hours by pressure band.","evidenceIds":["e2","e8","e9","e10"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-8140ed3b1b7fad253d73b878 and p-7064d8d68c5cadf4162bd44f (art. 23 B); p-ec7249aec97e19f7e38d8404 (art. 23 A) is context.","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement made generally binding. Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Art. 23 A (unhealthy work, 10-100%) was read as context and is not proposed. The 50% cap on combined supplements (art. 24) is in the art. 22 proposition. The 2011 equivalent is lk-4126323b. Compressed-air work is also governed by welfare-at-work law, not checked here.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: binding force for 2009-2010 qualified. The royal decree of 20 September 2012 appears in the Official Gazette of 16 October 2012 (p-8c6138092bfe9397c4fe90dc). Under art. 32 of the Act of 5 December 1968 (p-0bdd4ed71d11f396d4bbc92d) a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so not before 16 October 2011; under art. 33 (p-6f9801d9ef90a1d85a94b6e4) the binding decree of a fixed-term agreement ceases to have effect when that term expires, and this agreement is fixed-term and ended on 31 December 2010 (art. 35, p-37b83310721b7986d222f4a6). General binding force for 2009-2010 is therefore doubtful, and 'made generally binding' in the source line and 'Applied from 1 January 2009 to 31 December 2010' in timing must be read with that limit. Whether and on what basis the agreement bound a given employer in 2009-2010 (for example as an ordinary agreement under arts. 19 and 26 of the Act, given that it was concluded only on 13 October 2011, or through the agreements of 21 June 2007 and 14 May 2009 it replaces) was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound. Same limit as in lk-f32cc4e9."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e13"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e13"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b

- inputSha256: `b03a7a80ac78cbce73b3da30da00f60fe6cbbcb5d124a18339b9256ebfb24ce1`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-f48cc3b9071087234b4a5cfb (context), pc124-training-employment-cao-2021-12-16/p-97cf4ef9bf02cb59cfaae34f (cited), pc124-training-employment-cao-2021-12-16/p-ef9f186acb43d7a2ccb549b3 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-8220d9e19788b00445e04ddd (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-72f270dfdf7203208cea3a5e (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-a77e2baf103be1ce379f10a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b","kind":"financial","title":"PC 124 training CAO 2021 art. 48 (historical, 2021-2022): Constructiv premium of EUR 1,000 per year per master-mentor, paid at the earliest in the 13th month after the annex, pro rata on early departure, not cumulable with the risk-groups premium","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"middelen van Constructiv geniet de werkgever een"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"premie die jaarlijks 1000 euro per meester-mentor"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"die een bedrijfsinterne opleiding op zich heeft"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"in de loop van de 13de maand volgend op het"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"overeenkomst bedoelde bijlage. Deze premie is niet"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"cumuleerbaar met de door artikel27 van de cao van"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"risicogroepen bepaalde premie van € 1.000,00."},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"Bij voortijdig vertrek van de arbeider wordt het"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"van het aantal verstreken maanden van de"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"Artikel 48. Binnen de grenzen van de beschikbare"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e19","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-72f270dfdf7203208cea3a5e","quote":"afgesloten wordt tussen 1 januari 2021 en 31 december 2022, geniet de werkgever van een premie van 1 000,00 EUR per jonge arbeider"},{"id":"e20","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-72f270dfdf7203208cea3a5e","quote":"Deze premie wordt ten vroegste betaald in de loop van de 7de maand"},{"id":"e21","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 employer with a master-mentor who has provided in-company training.","evidenceIds":["e1","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The employer receives from Constructiv a premium of EUR 1,000 per year per master-mentor who has provided in-company training.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Within the limits of Constructiv's available resources.","evidenceIds":["e10","e1"]}],"exceptions":[{"text":"Not cumulable with the EUR 1,000 premium of art. 27 of the CAO of 16 December 2021 on sustainable integration, reintegration and training of risk groups: the premium for the employer per young worker meeting art. 13 of that agreement whose art. 12 contract is concluded between 1 January 2021 and 31 December 2022, paid at the earliest in the 7th month.","evidenceIds":["e5","e6","e7","e19","e20"]},{"text":"If the worker leaves early, the annual premium is calculated on the number of elapsed months of the mentor period agreed in the art. 42 annex.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Paid at the earliest in the course of the 13th month after the conclusion of the art. 42 annex; agreement in force 1 September 2021 to 31 December 2022, annexes surviving under art. 75.","evidenceIds":["e4","e11"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e12","e13","e14","e15","e16","e17","e18"]}],"quantities":[{"text":"EUR 1,000 per year per master-mentor; pro rata by elapsed months on early departure.","evidenceIds":["e2","e9"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-97cf4ef9bf02cb59cfaae34f (art. 48).","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 48.","The CAO of 16 December 2021 on risk groups (169183/CO/124) is archived as pc124-cao-2021-12-16-risk-groups (deposited text) and with its binding royal decree of 1 May 2022 (pc124-risk-groups-binding-royal-decree-2022-05-01); its art. 27 (p-72f270dfdf7203208cea3a5e, quoted in e19 and e20) grants the employer EUR 1,000 per young worker meeting art. 13 where the art. 12 contract is concluded between 1 January 2021 and 31 December 2022, paid at the earliest in the course of the 7th month.","Successor 2023 rule: existing proposition lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4 (art. 55 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, the premium is an employer receivable from Constructiv; the track start date and early departure date are the facts that drive it.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e16, e17, e18): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read; the risk-groups premium of art. 27 of 169183/CO/124 is now read and quoted (e19, e20) instead of being recorded as not archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e21"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e21"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-51c6054a-1ade-4048-b70d-b61128cc1b66

- inputSha256: `245622f261079450af690f7a3923abc7e956c38895fdef0bf7b8945cb580e584`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-07d30d3877be51d2c053ee34 (context), pc124-training-employment-cao-2021-12-16/p-a39785f9b7637e4b03f8009e (cited), pc124-training-employment-cao-2021-12-16/p-471f9886df5d2ccab04cbb5d (cited), pc124-training-employment-cao-2021-12-16/p-8cfdaa60b914490ed133fda5 (cited), pc124-training-employment-cao-2021-12-16/p-7d04da4d86608d92cf6b479c (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-4dd1950edb2ecf2a1ca7dbe3 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-1e267c82eba7f15ff45852ea (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-39af250876e80decda994766 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-76a41a3a7130d26b0509b0a1 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-837a39978a7c5635efc4e7da (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-employment-cao-2021-12-16/p-dcd28753feee47b36bf29cc4 (context), pc124-training-employment-cao-2021-12-16/p-16097ccd07911e2f09efefd0 (cited), pc124-training-employment-cao-2021-12-16/p-f6266986032ed9b460f95ccf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-51c6054a-1ade-4048-b70d-b61128cc1b66","kind":"definition","title":"PC 124 training CAO 2021 arts. 37-38 (historical, 2021-2022): master-mentor track applies by agreement to workers who join, change or develop their trade (the full-time open-ended contract condition was struck retroactively from 1 September 2021 by the binding amending CAO of 12 May 2022), runs 12 months and needs at least 80 hours of in-company training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"instemming van de partijen, van toepassing op de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"die bij het bedrijf komen werken of die, op verzoek"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"van de werkgever, van beroep veranderen of van"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"beroep. Deze arbeiders moeten met een voltijdse"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"arbeidsovereenkomst voor onbepaalde duur"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-471f9886df5d2ccab04cbb5d","quote":"toepassing voor een periode van 12 maanden die"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-471f9886df5d2ccab04cbb5d","quote":"aanvangt bij de datum van het afsluiten van de"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-8cfdaa60b914490ed133fda5","quote":"opleidingsuren in de onderneming bepaald in het"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-8cfdaa60b914490ed133fda5","quote":"aantal moet een minimum van 80 uur bereiken over"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-8cfdaa60b914490ed133fda5","quote":"gegeven door een meester-mentor in het kader van"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-1e267c82eba7f15ff45852ea","quote":"Art. 3. Artikel 37 van de collectieve arbeidsovereenkomst van 16 december 2021 wordt vervangen door de volgende bepaling :"},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-1e267c82eba7f15ff45852ea","quote":"op de arbeiders die bij het bedrijf komen werken of die, op verzoek van de werkgever, van beroep veranderen of van wie het beroep evolueert of die wensen door te groeien naar een betere beheersing van hun beroep.\"."},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-39af250876e80decda994766","quote":"Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor bepaalde duur, treedt in werking op 1 september 2021 en eindigt op 31 december 2022."},{"id":"e19","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-4dd1950edb2ecf2a1ca7dbe3","quote":"(registratienummer : 170940/CO/124) te wijzigen."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e23","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-16097ccd07911e2f09efefd0","quote":"minimaal4 uur en maximaal140 uur."},{"id":"e24","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 employers and workers who join the company, change trade at the employer's request, whose trade evolves, or who want to grow towards better mastery of their trade.","evidenceIds":["e2","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The in-company training track with a master-mentor applies to them with the agreement of the parties; the track runs for 12 months from the date the annex to the employment contract is concluded, and the training programme sets the number of in-company training hours, which must reach at least 80 hours over those 12 months when the training is given by a master-mentor.","evidenceIds":["e1","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Participation requires the agreement of the parties.","evidenceIds":["e1"]}],"exceptions":[{"text":"As deposited (and as reproduced in annex 1 of the binding royal decree), art. 37 ended with the requirement that these workers be employed under a full-time employment contract of indefinite duration. The amending agreement of 12 May 2022 (174205/CO/124, annex 2 of the same royal decree) replaced art. 37 by a text without that sentence, in force from 1 September 2021, the start of the 2021 agreement; read together, the track had no contract-type condition in the binding text for the whole 2021-2022 period.","evidenceIds":["e4","e5","e16","e17","e18","e19"]}],"timing":[{"text":"12 months from the conclusion of the annex (art. 42); agreement in force 1 September 2021 to 31 December 2022, with annexes concluded in that period surviving (art. 75).","evidenceIds":["e6","e7","e11"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e12","e13","e14","e15","e20","e21","e22"]}],"quantities":[{"text":"Track of 12 months; at least 80 hours of in-company training given by a master-mentor, by derogation from art. 20 § 2 (each programme in the company training plan lasts at least 4 and at most 140 hours).","evidenceIds":["e6","e9","e23"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Assigned passages p-a39785f9b7637e4b03f8009e (art. 37) and p-8cfdaa60b914490ed133fda5 (art. 38 § 2); art. 38 § 1 (p-471f9886df5d2ccab04cbb5d) is context outside the package. Art. 38 § 2 derogates from art. 20 § 2 (p-16097ccd07911e2f09efefd0, quoted in e23): each programme in the company training plan lasts at least 4 and at most 140 hours; for the master-mentor track the training programme sets the in-company hours instead, with at least 80 hours over the 12 months.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on arts. 37, 38 and 20 § 2 and the replacement art. 37 of annex 2.","Successor 2023 rule: existing proposition lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3 (art. 46 of the CAO of 26 June 2023: 12 months, at least 80 hours); the 2023 scope article for the track was not compared here.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, a mentor track is a training status attached to a worker; under the replaced art. 37 it is not limited to full-time open-ended contracts; in-company training hours would be tracked against the 80-hour minimum.","Correction of 9 December 2026: this proposition previously stated the full-time open-ended contract as a condition, from the deposited text; the binding royal decree of 7 October 2022 (pc124-training-cao-2021-binding-royal-decree-2022-10-07) also declares binding the amending agreement of 12 May 2022 that replaced art. 37 retroactively without it. Whether the 2023 successor (lk-09753673) keeps or drops the condition was not compared.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e20, e21, e22): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read; art. 20 § 2, from which art. 38 § 2 derogates, is now stated and quoted (e23)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e24"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e24"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-5710f24c-c262-4165-be7d-16643ad09367

- inputSha256: `77155eaa8846fb4d28a54208e495b9f95f3ef72dfc395fbad12815e7c4547d9d`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-484d43d3114f13e8a1ad6189 (context), pc124-cao-2026-07-02-rest-days/p-dbaf41ad8bc31479443fefae (cited), pc124-cao-2026-07-02-rest-days/p-a94bf975356e4547e441caec (cited), pc124-cao-2026-07-02-rest-days/p-4b8091147951353753ffdd62 (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-5710f24c-c262-4165-be7d-16643ad09367","kind":"prohibition","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 art. 7): employing workers on the collective rest days is prohibited, except in periods of intense activity, customer service at building-materials traders (not transport) and cases where Sunday work is allowed","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"Artikel 7. Het is verboden de bij artikel 1 Article 7. Il est interdit d'occuper des ouvriers"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"bepaald bij de artikelen 3 en 6 tewerk te stellen. prévus par les articles 3 et 6."},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"In afwijking van dit verbod mogen de arbeiders Par dérogation à cette interdiction, ces ouvriers"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"van intense activiteit kennen op het ogenblik une période d'intense activité à l'époque de"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"2° Wanneer zij belast zijn met de klantendienst 2° Lorsqu'ils sont chargés du service à la"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"uitzondering van het vervoer; construction, à l'exclusion du transport ;"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"toegestaan bij artikel 12 van de Arbeidswet dimanche en vertu de l'article 12 de la loi du"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"tewerkgesteld, hebben recht op inhaalrust. Deze et 6 ont droit au repos compensatoire. Ces jours"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"PC 124 employer (and user undertaking of agency workers) with blue-collar workers covered by art. 1.","evidenceIds":["e1"]},"action":{"text":"Must not employ the workers on the rest days fixed in arts. 3 (2027) and 6 (2028). Workers employed on these days under one of the exceptions are entitled to compensatory rest under art. 8 (a consequence of the exceptions, not a further exception; recorded in lk-98628534-b3b9-40be-a772-20a71cb5b72d).","evidenceIds":["e1","e2","e8"]},"exceptions":[{"text":"Workers may be employed on these days when the undertaking usually has a period of intense activity at the time the rest days are granted (1°).","evidenceIds":["e3","e4"]},{"text":"Workers in charge of customer service at traders in building materials, excluding transport (2°).","evidenceIds":["e5","e6"]},{"text":"In the cases where Sunday work is allowed under art. 12 of the Labour Act of 16 March 1971 (3°).","evidenceIds":["e7"]}],"timing":[{"text":"Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passage: p-dbaf41ad8bc31479443fefae (art. 7); p-a94bf975356e4547e441caec (art. 8) is assigned and covered by its own proposition.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","Art. 12 of the Labour Act of 16 March 1971 is archived as labour-act-1971 (Justel consolidated text updated to 1 June 2026) and lists the situations that qualify (see the follow-up below); the royal decrees taken under art. 13 of that Act were not read. 'Period of intense activity' is not defined in the agreement.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: planning or time entries on a CAO rest day for a PC 124 blue-collar worker should be flagged for the office to confirm one of the three exceptions and to schedule compensatory rest; Flie must not block the entry on its own.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-09: the Labour Act is archived as labour-act-1971 and arts. 11 to 13 were read. Art. 12 (p-cb2041321b97f068b281ac6e) confirms that Sunday work is allowed in listed cases, in so far as normal operation does not allow the work on another day of the week: 1° supervision of the premises; 2° cleaning, repair and maintenance needed for the regular continuation of the business, and work outside production needed for the regular resumption the next day; 3° work to deal with an accident that has happened or threatens; 4° urgent work on machines or equipment and work required by an unforeseen necessity; 5° work to prevent deterioration of raw materials or products. The agreement's exception 3° refers to art. 12 only; art. 13 (undertakings or works designated by the King) is a separate ground that the proposition does not rely on. Current force not certified.","LR5 improvement 2026-12-11: the compensatory rest of art. 8 (passage p-a94bf975356e4547e441caec, 'tewerkgesteld, hebben recht op inhaalrust') was removed from the exceptions, since it is a consequence of work under one of the three derogations 1° to 3° and not a fourth ground for work on a rest day; it is recorded in its own proposition (lk-98628534-b3b9-40be-a772-20a71cb5b72d).","LR5 improvement 2026-12-11: whom agreement 200903/CO/124 binds while it is not generally binding. Under art. 19 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-384076158ee5caffb9ca3388) it binds, from its entry into force on 1 November 2026, the signatory organisations, their member employers and all workers of a bound employer. Under art. 26 (passage p-a697d61c3b1144682431b98f) its clauses on individual relations between employer and worker also bind the other employers and workers of PC 124 within its scope, fifteen days after the Gazette deposit notice (17 August 2026, cao-deposit-notice-2026-08-17, passage p-d7775e56fefc91e4569c3343; so in practice from 1 November 2026), unless the individual employment contract contains a contrary written clause. Which of its clauses are clauses on individual relations (rather than collective ones, such as company-level choices and notifications) is not settled here. A binding royal decree, if published, may take effect up to one year back (art. 32) and would remove the contrary-clause opt-out. No claim changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e11"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-577ae462-a20c-410c-817e-be20f4f4774e

- inputSha256: `5437554f36ada47d3c51e13b0e3c3a6c37ea604f64bf99ae50ce840d60ffa533`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-4b8091147951353753ffdd62 (context), pc124-cao-2026-07-02-rest-days/p-4ac674d93e127c7d50961746 (cited), pc124-cao-2026-07-02-rest-days/p-e2a944e169d37944f68e92c7 (cited), pc124-cao-2026-07-02-rest-days/p-7bf155de1d511babb4a9e538 (cited), pc124-cao-2026-07-02-rest-days/p-540370a5781371c6cb256050 (context), pc124-cao-2026-07-02-rest-days/p-810de7150d9e4e2934dbbe79 (cited), pc124-cao-2026-07-02-rest-days/p-1b77037521bf22e20af40105 (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-577ae462-a20c-410c-817e-be20f4f4774e","kind":"financial","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 art. 9 §§ 1-3): rest days suspend the contract and give a daily flat allowance (unemployment benefit plus Constructiv supplement) paid by Constructiv; workers dismissed within 60 days before the main period keep it","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4ac674d93e127c7d50961746","quote":"artikelen 3 en 6 schorsen de uitvoering van de articles 3 et 6 suspendent l'exécution du contrat"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4ac674d93e127c7d50961746","quote":"arbeidsovereenkomst en geven recht op een de travail et donnent droit à une indemnité"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4ac674d93e127c7d50961746","quote":"de werkloosheidsuitkering, vermeerderd met de chômage, augmentée de l'allocation"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e2a944e169d37944f68e92c7","quote":"§ 2. Deze vergoeding valt ten laste van § 2. Cette indemnité est à charge de Constructiv"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e2a944e169d37944f68e92c7","quote":"op datum van de rustdag door een arbeids­ employeur visé à l'article 1er."},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"§ 3. In afwijking op § 2, heeft een arbeider recht § 3. Par dérogation au § 2, un ouvrier a droit à une"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"op een vergoeding voor bepaalde rustdagen die indemnité pour certains jours de repos qui se"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"ontslagen is, behalve omwille van dringende pour motif grave, par un employeur visé à"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"artikel l in de 60 dagen voorafgaand aan het de la période principale et qu'il soit encore en"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"werkloos is bij het begin van de hoofdperiode. principale."},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"arbeidsovereenkomst een einde heeft genomen. l'année calendrier dans laquelle le contrat a pris"},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"neemt een aanvang op 24 december 2027 in débute le 24 décembre 2027 en 2027 et le 27"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"2027 en op 27 december 2028 in 2028. décembre 2028 en 2028."},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-810de7150d9e4e2934dbbe79","quote":"rustdagen in 2027 die verschillend zijn in het repos en 2027 qui diffèrent selon le régime A et"},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e16","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e17","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"PC 124 blue-collar worker who, on the date of a collective rest day, is bound by an employment contract to a PC 124 employer; by derogation also a worker dismissed (other than for serious cause) by such an employer within 60 days before the start of the main period and still fully unemployed at its start.","evidenceIds":["e5","e6","e8","e9","e10"]},"action":{"text":"Receives for each rest day a daily flat allowance equal to the unemployment benefit plus Constructiv's supplementary unemployment allowance; the rest day suspends performance of the contract. The allowance is borne by Constructiv and paid through the signatory organisations and the employers' office (Patronale Dienst) of Constructiv, not by the employer.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"For a dismissed worker the allowance covers the rest days from the first rest day of the main period up to and including the last rest day granted for the calendar year in which the contract ended.","evidenceIds":["e6","e7","e11"]}],"exceptions":[{"text":"No § 3 entitlement after dismissal for serious cause (dringende redenen).","evidenceIds":["e8"]}],"timing":[{"text":"The main period begins on 24 December 2027 for 2027 and on 27 December 2028 for 2028.","evidenceIds":["e12","e13"]},{"text":"For 2027 rest days that differ between regimes A and B, Constructiv's management committee sets the rules for special cases such as a change of employer and for agency workers (art. 9 § 5).","evidenceIds":["e14"]},{"text":"Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e15","e16"]}],"quantities":[{"text":"60 days before the start of the main period (dismissal window).","evidenceIds":["e9"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passage: p-7bf155de1d511babb4a9e538 (art. 9 § 3). Art. 9 §§ 1, 2 and 5 (p-4ac674d93e127c7d50961746, p-e2a944e169d37944f68e92c7, p-810de7150d9e4e2934dbbe79) are context passages.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","Workers with at least 75 days of economic unemployment in the reference period receive a pro rata amount instead (arts. 13-15, separate proposition). The amounts of the unemployment benefit and of Constructiv's supplement are not in this agreement.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: collective rest days are not paid by the employer as wages; payroll exports should record them as rest days (DmfA code 12 per art. 14, 2°) rather than worked or paid-leave days. Flie should not compute the allowance.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e17"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e17"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-conditions-cao-2011-binding-2012-09-20-b p-f20204544745e16c3484fbf0 (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4)

```text
Art. 21. De ploegbazen
Onder ploegbaas wordt verstaan : de arbeider die geholpen wordt door verschillende arbeiders en die toezicht houdt op de uit te voeren werken waarbij hij handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat tenminste 10 pct. hoger ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaamheid.
Wanneer het een ploegbaas betreft die aan het hoofd staat van een ploeg bestaande uit arbeiders met verschillende beroepsbekwaamheden dan mag het aan deze ploegbaas verschuldigde loon niet lager liggen dan het regelingsloon van de arbeider met de hoogste beroepsbekwaamheid, verhoogd met 10 pct.
HOOFDSTUK X. - Loonbijslagen voor bijzondere werken
I. Werken bij de uitvoering waarvan de arbeiders gevoelens van onzekerheid, vrees, onrust, kunnen ondervinden, in weerwil van de getroffen veiligheidsmaatregelen.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-09c54faa235e00f8704646bc (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4)

```text
Art. 22. Onverminderd de dwingende bepalingen van het Algemeen Reglement voor de Arbeidsbescherming, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten, die verplichtingen opleggen aan de arbeiders, is de werkgever verantwoordelijk voor de arbeidsveiligheid.
Hierbij wordt hij bijgestaan door de dienst voor bescherming en preventie op het werk en door de vakbondsafvaardiging, indien er één is.
De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot compenseren van het gevaar dat eventueel bestaat bij de uitvoering van de betrokken prestaties.
Alle voorzorgsmaatregelen en aangepaste maatregelen moeten immers steeds getroffen zijn om de uitvoering van het werk mogelijk te maken in omstandigheden die voldoende veiligheid en bescherming waarborgen.
Het blijft niettemin waar dat het, wegens de bijzondere omstandigheden waarin bepaalde taken moeten uitgevoerd worden, gerechtvaardigd is hiervoor een loonbijslag uit te keren aangezien de arbeiders af te rekenen hebben met spanningen of emoties verbonden aan buitengewone omstandigheden.
Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd waarin de arbeiders bezig zijn met de hierna nader omschreven werken :
Toe te kennen loonbijslag (pct.)
Herstelling van leidaken (natuurlijke of kunstmatige) of pannendaken op normaal dakwerk gelegen op minimum 20 meter hoogte wanneer er kroonlijsten ontbreken . . . . . 10
Schilderen van metalen gebinten en pylonen op een minimum van 15 meter hoogte . . . . . 10
Werken met continu glijbekisting op minder dan 25 meter hoogte . . . . . 10
Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven met een diepte van tenminste 1,70 meter . . . . . 10
Werken in galerijen : doorboringswerken tot bij de voltooiing van de voorlopige verlichtingsen ventilatieinstallaties en tot dat de veiligheid, overeenkomstig het algemeen reglement voor de arbeidsbescherming, is gewaarborgd . . . . . 10
Bedienaars van rots-ripmachines ais het werk in moeilijke omstandigheden moet worden uitgevoerd (rotsachtig talud en gevaarlijke werkomstandigheden) . . . . . 10
Het werk aan de topmachine . . . . . 15
Nieuwe bekledingen van torenspitsen en koepeldaken . . . . . 25
Bouwen en herstellen van torenspitsen . . . . . 25
Slopingswerken aan gebouwen die in wankele toestand verkeren . . . . . 25
Werken in de omheining of aan gebouwen van in werking zijnde petroleumraffinaderijen (onder "omheining van petroleumraffinaderijen" wordt verstaan : de plaats waar gevaar bestaat of waar speciale voorzorgsmaatregelen wegens gevaar opgelegd zijn), en werken in de warme zone van kerncentrales . . . . . 25
Gezien de installaties van de petroleumraffinaderijen en kemcentrales verschillen van streek tot streek, wordt overeengekomen dat de verschillende interpretatiemogelijkheden, die eventueel kunnen oprijzen tussen de plaatselijke werknemers en werkgeversorganisaties, samen door dezen dienen onderzocht. Gevraagd wordt de bijslag van 25 pct. als een maximum te beschouwen. In ieder geval kan deze bijslag nooit minder dan 15 pct. bedragen. Bij ontstentenis van een plaatselijk interpretatievergelijk wordt de normale verzoeningsprocedure ingesteld op verzoek van de meest gerede partij.
Werken uitgevoerd door de "rotskammers" vanaf 15 meter hoogte in de ruimte . . . . . 25
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-99d3cf778c90849a909b091c (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4)

```text
Bouwen van fabrieksschoorstenen . . . . . 40
Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in de bouw van fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn.
Herstellingen in opzoeking uitgevoerd aan de bekleding van torenspitsen en koepels . . . . . 50
Vernieuwing van dakbedekkingen van torenspitsen en koepels, wanneer er kroonlijsten ontbreken . . . . . 50
Herstellingen van fabrieksschoorstenen . . . . . 50
Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in het herstellen van fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn.
Plaatsen, wegnemen en onderhouden van torenhanen . . . . . 100
Plaatsen en herstellingen van dakbekledingen op rolend raam . . . . . 100
Bouwen van koeltorens in monolietbeton :
- werken op een hoogte van 25 tot 40 meter . . . . . 10
- werken op een hoogte van 40 tot 60 meter . . . . . 20
- werken op een hoogte van 60 tot 80 meter . . . . . 30
- werken op een hoogte van 80 meter en hoger . . . . . 40
De hoogte wordt altijd berekend van de funderingsplaat af.
In de hoogte uitgevoerde ruwbouwwerken (toren- en flatgebouwen), wanneer degene die deze werken uitvoert zich rechtstreeks in de ruimte bevindt :
- werken op een hoogte van 25 tot 40 meter . . . . . 10
- werken op een hoogte van 40 tot 60 meter . . . . . 20
- werken op een hoogte van 60 tot 80 meter . . . . . 30
- werken op een hoogte van 80 m en hoger . . . . . 40
Het oprichten en het afbreken van steigers :
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-e778c38b2a904a9897916ce4 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
- meer dan 10 meter in de ruimte . . . . . 10
- meer dan 15 meter in de ruimte . . . . . 25
Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders, hangende loopplanken, hangbruggen en hangsteigers . . . . . 10
Voor de schilders : het werk aan dakgoten met behulp van de haakladders, "dakgootladder" genaamd waarbij genoemde dakgoot zich ten minste 15 meters boven de grond bevindt . . . . . 10
Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in de ruimte en meer dan 15 meter hoog voorzover de arbeiders zich bevinden op hangladders, hangende loopplanken, hangbruggen of hangsteigers . . . . . 10
Werken in de dakgoten zijn uitgesloten.
De loonbijslagen voor het oprichten en het afbreken van steigers meer dan 15 meters in de ruimte en voor werken aan dakgoten op hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn niet van toepassing voor de werken uitgevoerd door de dakdekkers.
De aangeduide percentages moeten berekend worden op het regelingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die werken op de verschillende aangeduide hoogten en voor de uren die aan deze werken besteed worden.
II. Ongezonde, hinderlijke of lastige werken
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ec7249aec97e19f7e38d8404 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
Art. 23. Zoals voor artikel 22 zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd.
A. Lijst der ongezonde werken
Toe te kennen loonbijslag (pct.)
Werken met de steekvlam met gas of met elektrische boogvlam op geschilderde, gegalvaniseerde of verloodde metalen . . . . . 10
Pistoolschilderwerken en verstuivingwerken . . . . . 10
Het werk met pistool in de stukadoorwerken . . . . . 10
Reinigen met zandstralen . . . . . 10
Werk uitgeoefend door arbeiders die met de spuit koolwaterstofhoudende producten (teer of bitumen) in de vorm van vloeistof en onder druk spreiden, of die rechtstreeks in contact komen met die producten . . . . . 10
Het werken met een snijschijf als tenminste 1 uur lang ononderbroken wordt gewerkt . . . . . 10
Het uitgieten van zakken cement in de betonmole . . . . . 12,5
Behandeling van los cement wanneer er geen speciale installaties zijn en de arbeider ernstig blootgesteld is aan stuivend cement . . . . . 12,5
Belangrijke schraapwerkzaamheden op stukadoorswerken door arbeiders stukadoors . . . . . 12,5
lmpregneren van hout door bevochtiging met schadelijke producten en/of bewerking van het aldus behandelde hout . . . . . 15
Deze loonbijslag is niet toepasselijk op de dakdekkers.
Herstelling van stookketels (vuurvaste stenen) . . . . . 25
Graven van putten en tunnels met de kaphamer . . . . . 25
Werken in ingebruik zijnde tunnels . . . . . 25
Werken bij de uitvoering waarvan de arbeider op ernstige wijze blootgesteld is aan aanrakingen met in ontbinding verkerende organische stoffen, aan de uitwerkselen van vuur, water, radioactieve bestralingen, moerassen, slijk, roet, gassen, bijtende stoffen, zuren, stof in gesloten lokalen; werken voor ontstopping van riolen in gebouwen . . . . . 25
Reinigen en herstellen van oude beerputten; reinigen en herstellen van nijverheidsovens, wanneer deze schadelijke gassen uitwasemen; het buitenwerk met het cementgum . . . . . 50
Het teren van beerputten, het binnenwerk met het cementgum . . . . . 100
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7064d8d68c5cadf4162bd44f (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
Druk van :
0 tot 1.250 g/cm2 : 3 ploegen van 8 uur 0 à 1.250 g/cm2 : 3 équipes de 8 heures
1.251 tot 2.000 g/cm2 : 4 ploegen van 6 uur 1.251 à 2.000 g/cm2 : 4 équipes de 6 heures
2.001 tot 2.500 g/cm2 : 6 ploegen van 4 uur 2.001 à 2.500 g/cm2 : 6 équipes de 4 heures
2.501 tot 3.000 g/cm2 : 8 ploegen van 3 uur 2.501 à 3.000 g/cm2 : 8 équipes de 3 heures
Voor de werken waarbij men zich bedient van botten of dijlaarzen, moeten deze door de werkgever verschaft worden.
III. Samenvoeging van de loonbijslagen voor bijzondere werken
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7e2d08947078792eb5449932 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
Art. 24. In bepaalde gevallen kan men de loonbijslagen bepaald bij de artikelen 22 en 23 samenvoegen.
Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken. Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt.
Net als bij de artikelen 22 en 23 zijn deze loonbijslagen, wegens de bijzondere aard van deze werken, alleen maar verschuldigd voor de tijd waarin bedoelde werken inderdaad worden uitgevoerd.
HOOFDSTUK XI. - Beschermingskleding
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d35f2fce6f441104bb384bc9 (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4)

```text
Art. 25. De werkgevers zijn verplicht beschermingskledij tegen regen en koude ter beschikking te stellen van de arbeiders die aan dergelijk weer zijn blootgesteld. De kledij moet de bescherming geven zoals bepaald in het ARAB, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten.
HOOFDSTUK XII. - Arbeid in opeenvolgende ploegen
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1e59f9feb379e19c1b7ba894 (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en ar- beidsters tewerkgesteld krachtens een arbeidsover- eenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-e8339f9fef16ab37d05bfbe6 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
§ 2. Deze collectieve arbeidsovereenkomst regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010. Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d0bb91de9c5c1a52346cfb3c (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-12ed61cf2ec46070a1b14e99 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-37b83310721b7986d222f4a6 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010.
Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-466a897a879c0182a404f445 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-training-employment-cao-2021-12-16 p-e227b65353987df4125534cd (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Artikel 51. Het Beheerscomité bedoeld in artikel 23 Article 51. Le Comité de gestion prévu à l'article
van de statuten van Constructiv stelt jaarlijks een 23 des statuts de Constructiv établira un rapport
evaluatieverslag op met de volgende gegevens: d'évaluation annuel qui contiendra les données
suivan es:
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 18
• de deelname van alle looncategorieën en leef- • la participation de toutes les catégories
tijdscategorieën aan de opleidingen; salariales et de toutes les catégories d'âge aux
formations;
• de VCA-opleidingen; • les formations VCA;
• een actieprogramma voor het volgende jaar. • un programme d'action pour l'année suivante.
```

### pc124-training-employment-cao-2021-12-16 p-3402db1ee9ff81d19e6cb4bf (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Artikel 52. Indien de werkgever de kosten heeft Article 52. Si, à l'occasion de l'obtention d'un eer-
betaald voor het behalen van een certificaat van tificat de compétences acquises ou d'une
verworven competenties of VCA-attest, dient de attestation VCA, le coût de ce certificat ou de cette
arbeider deze kosten terug te betalen indien hij attestation a été pris en charge par l'employeur,
tijdens het jaar na het behalen van het certificaat of l'ouvrier est tenu de rembourser ce coût si, dans
attest de onderneming vrijwillig verlaat of ontslagen l'année à compter à partir de l'obtention de ce
wordt wegens dringende redenen. certificat ou de cette attestation, il quitte
volontairement l'entreprise ou est licencié pour
motif grave.
```

### pc124-training-employment-cao-2021-12-16 p-487f8fecee715df57b1bdb26 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Artikel 53. Op het ogenblik dat de arbeider een Article 53. Au moment où l'ouvrier suit une
opleiding volgt, kan een scholingsbeding bij de formation, une clause d'écolage peut être ajoutée
arbeidsovereenkomst worden gevoegd overeen- au contrat de travail conformément à l'article 22bis
komstig artikel 22bis in de wet op de dans la loi du 3 juillet 1978 sur les contrats de
arbeidsovereenkomsten van 3 juli 1978. travail.
Titel IV - Aanvullende stelsels en Titre IV. Régimes et mesures
maatregelen ter bevordering van de complémentaires de promotion de
tewerkstelling l'emploi
Hoofdstuk 1. Ontwikkeling van specifieke Chapitre 1er• Développement de
opleidingsprogramma's programmes spécifiques de formation
Afdeling 1. De opleiding van ongeschoolde Section 1. Formation des travailleurs non quali-
arbeiders fiés
```

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People is de Constructiv Building on People, composé, de
paritair samengesteld uit vertegenwoordigers van manière paritaire, de représentants des
de patronale en syndicale organisaties van de organisations patronales et syndicales du secteur
bouwsector. Het spant zich over het algemeen in de la construction s'efforce de manière générale:
om: • de promouvoir la formation dans les métiers
• bouwopleidingen te bevorderen; de la construction;
• de beroepsoriëntatie van met name de .. de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
.. de bijzonderheden van de plaatselijke le secteur de la construction;
arbeidsmarkt te analyseren en er de lessen uit ti d'analyser les particularités du marché local
te trekken voor de volbrenging van de du travail et d'en tirer les enseignements pour
algemene promotieactie. l'accomplissement de l'action générale de
promotion.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 26
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 75. Deze collectieve arbeidsovereenkomst Article 75. Cette convention collective de travail
wordt gesloten voor bepaalde duur. Deze est conclue pour une durée déterminée. Cette
collectieve arbeidsovereenkomst treedt in werking convention collective de travail entre en vigueur le
op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre
2022. 2022.
Ze behoudt echter haar uitwerking tijdens de Elle maintient toutefois ses effets pendant la durée
looptijd van de overeenkomsten die tijdens de in de validité des conventions conclues en application
lid 1 vastgestelde geldigheidsperiode werden des dispositions du Titre II et du Chapitre 5 du
gesloten overeenkomstig de bepalingen van titel II Titre III pendant la période de validité déterminée à
en van hoofdstuk 5 van titellil. l'alinéa 1er.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 27
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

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
Belgisch Staatsblad
Inhoudstafel van 30 januari 2023
Numac : 2022205126
2022205126
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 OKTOBER 2022. - Koninklijk besluit waarbij algemeen verbindend worden verklaard : a) de collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels; b) de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 oktober 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage 1
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 16 december 2021
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)
TITEL I. - Algemene bepalingen
HOOFDSTUK I. - Toepassingsgebied, referenties en definities
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### pc124-cao-2026-07-02-rest-days p-be7941f28631eaec1b8d4ceb (context by lk-178827a3-c5fd-4003-8461-f63459daa570)

```text
Artikel 12. De opzeggingstermijn betekend door Article 12. Le préavis notifié par l'employeur est
de werkgever wordt geschorst tijdens de suspendu pendant les jours de repos octroyés
rustdagen die krachtens deze collectieve en vertu de cette convention collective de travail
arbeidsovereenkomst en het voormeld et de l'arrêté royal n° 213 précité :
koninklijk besluit nr. 213 worden toegekend:
In de periode van 24 december 2027 tot en Dans la période allant du 24 décembre 2027
met 7 januari 2028; jusqu'au 7 janvier 2028 ;
In de periode van 27 december 2028 tot en Dans la période allant du 27 décembre 2028
met 29 december 2028. jusqu'au 29 décembre 2028.
Hoofdstuk 4 — Strijd tegen de sociale Chapitre 4 — Lutte contre la fraude sociale
fraude
```

### pc124-cao-2026-07-02-rest-days p-5d019273b4502c41c5e01d68 (cited by lk-178827a3-c5fd-4003-8461-f63459daa570)

```text
Artikel 13. In afwijking op artikel 9 bepaalt dit Article 13. Par dérogation à l'article 9, ce
hoofdstuk: chapitre fixe :
1° Specifieke regels voor de berekening van de 1° Des règles spécifiques de calcul de
dagelijkse forfaitaire vergoeding voor de l'indemnité forfaitaire quotidienne pour les
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 - CCT Réduction de la durée de travail 2027-2028 - 6
arbeiders die tijdens de referteperiode ouvriers qui, pendant la période de
gedurende tenminste 75 dagen tijdelijk référence, ont été mis en chômage
werkloos werden gesteld bij gebrek aan werk temporaire pour manque de travail résultant
wegens economische oorzaken; des causes économiques pendant au moins
75 jours ;
2° De modaliteiten van terugvordering van een 2° Les modalités de récupération d'un montant
forfaitair bedrag bij de werkgevers indien de forfaitaire auprès des employeurs si les
arbeiders tijdens de referteperiode ouvriers, pendant la période de référence,
gedurende tenminste 50 dagen tijdelijk ont été mis en chômage temporaire pour
werkloos werden gesteld bij gebrek aan werk manque de travail résultant des causes
wegens economische oorzaken. économiques pendant au moins 50 jours.
Afdeling 1 — Definities Section 1 - Définitions
```

### pc124-cao-2026-07-02-rest-days p-4d0dd4d632b9d618a503e4f4 (cited by lk-178827a3-c5fd-4003-8461-f63459daa570)

```text
Artikel 14. Voor de toepassing van dit hoofdstuk Article 14. Pour l'application de ce chapitre, on
wordt verstaan onder: entend par:
1° Referteperiode: voor de pro rata berekening 1° Période de référence: pour le calcul au
van de vergoeding is de referteperiode, de prorata de l'indemnité, la période de
periode van 4 kwartalen die voorafgaat aan référence est la période de 4 trimestres qui
het kwartaal waarin de hoofdperiode van de précède le trimestre au cours duquel la
rustdagen een aanvang neemt. Voor de période principale des jours de repos
terugvordering bij de werkgever is de débute. Pour la récupération auprès de
referteperiode het kalenderjaar waarvoor de l'employeur, la période de référence est
rustdagen zijn toegekend; l'année calendrier pour laquelle les jours de
repos sont octroyés ;
2° Gepresteerde dagen: alle dagen die 2° Jours prestés : l'ensemble des jours
aangegeven zijn via de DmfA-aangifte déclarés via la déclaration DmfA diminué
verminderd met de rustdagen (code 12), de des jours de repos (code 12), des jours de
vakantiedagen (codes 2 en 3) en de dagen vacances (codes 2 et 3) et des jours de
economische werkloosheid (code 71); chômage économique (code 71);
3° Dagen economische werkloosheid: de 3° Jours de chômage économique: les jours
dagen die zijn aangegeven via de DmfA- qui sont déclarés via la déclaration DmfA
aangifte onder code 71; sous le code 71 ;
4° Baremiek dagbedrag: het dagbedrag dat 4° Montant journalier barémique : le montant
```

### pc124-cao-2026-07-02-rest-days p-28ca13532709006a4eee1ff3 (context by lk-178827a3-c5fd-4003-8461-f63459daa570)

```text
volgens de barema's van Constructiv wordt journalier octroyé conformément aux
toegekend aan de arbeider die minder dan barèmes de Constructiv à l'ouvrier qui a
75 dagen economische werkloosheid kende connu moins de 75 jours de chômage
in de referteperiode; économique au cours de la période de
référence ;
5° Pro rata dagbedrag: het dagbedrag voor de 5° Montant journalier au prorata: montant
rustdagen berekend volgens de formule journalier pour les jours de repos calculé
bepaald bij artikel l+l). selon la formule prévue par l'article 1+.
IG
Afdeling 2 — Berekeningsformule van de Section 2 — Formule de calcul de l'indemnité
vergoeding voor de rustdagen pour les jours de repos
```

### pc124-cao-2026-07-02-rest-days p-3bd71be70e2db8797a71390b (context by lk-178827a3-c5fd-4003-8461-f63459daa570)

```text
een forfaitair bedrag bij de werkgevers montant forfaitaire auprès des employeurs
```

### pc124-cao-2026-07-02-rest-days p-cbe1b8ae40c4ec86349a2d3b (cited by lk-178827a3-c5fd-4003-8461-f63459daa570)

```text
Artikel 16. Indien de arbeider tijdens de Article 16. Si l'ouvrier a été mis en chômage
referteperiode ten minste 50 dagen économique pendant au moins 50 jours au
economische werkloosheid heeft gekend, cours de la période de référence, Constructiv
vordert Constructiv bij de werkgevers een récupère auprès des employeurs un montant
forfaitair bedrag van €60 terug voor elke rustdag forfaitaire de € 60 pour chaque jour de repos qui
waarvoor de arbeider de vergoeding heeft a donné lieu à l'octroi de l'indemnité visée par
ontvangen bedoeld bij de artikelen 9 en 13 van les articles 9 et 13 de cette convention collective
deze collectieve arbeidsovereenkomst. de travail.
```

### pc124-cao-2026-07-02-rest-days p-e8be9542b1ff959dc7b5a215 (cited by lk-178827a3-c5fd-4003-8461-f63459daa570)

```text
Artikel 17. Indien de arbeider in de Article 17. Si au cours de la période de
referteperiode bij slechts één werkgever was référence, l'ouvrier a été occupé chez un seul
tewerkgesteld, wordt bij deze werkgever het employeur, le montant forfaitaire de € 60 est
forfaitaire bedrag van € 60 teruggevorderd voor récupéré auprès de cet employeur pour chaque
elke vergoede rustdag. jour de repos qui a donné lieu à l'octroi d'une
indemnité.
```

### pc124-cao-2026-07-02-rest-days p-8e796c9308e33012be9f24c4 (cited by lk-178827a3-c5fd-4003-8461-f63459daa570, lk-29269499-1037-493c-b75c-c7bc59e7001d, lk-5710f24c-c262-4165-be7d-16643ad09367, lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 18. Indien de arbeider in de Article 18. Si au cours de la période de
referteperiode bij meerdere werkgevers was référence, l'ouvrier a été occupé chez plusieurs
tewerkgesteld, wordt er enkel overgegaan tot employeurs, la récupération se fait uniquement
terugvordering bij die werkgever(s) bij wie er een chez le(s) employeur(s) chez le(s)quel(s) il y a eu
overmatig gebruik van economische une utilisation excessive du chômage
werkloosheid geweest is voor de betrokken économique pour l'ouvrier concerné dans la
arbeider in de referteperiode. période de référence.
Er is een overmatig gebruik van economische Il y a une utilisation excessive du chômage
werkloosheid in de zin van vorig lid wanneer het économique au sens de l'alinéa précédent
resultaat van de volgende formule groter of gelijk lorsque le résultat de la formule suivante est
is aan 0,2185: égal ou supérieur à 0,2185 :
Aantal dagen eco bijWG Nombre de jours eco chez EMPL
Aantal dagen DmfA bij WG -vakantiedagen - rustdagen Nombre de jours Dmfa EMPL-jours vacances -jours repos
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 8
Het terug te vorderen bedrag wordt als volgt Le montant à récupérer est calculé comme suit :
berekend:
Aantal dagen eco bijWG Nombre de jours eco chez EMPL
Aantal vergoede dagen € 60 x---------------------- —------------------------------ Nombre de jours indemnisés € 60 x —------- ---------------------- ------------- ----- —
Aantal dagen eco in referteperiode Nombre de jours eco dans période de réf.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
```

### pc124-cao-2026-07-02-rest-days p-df0c2846f757a89324db3862 (cited by lk-178827a3-c5fd-4003-8461-f63459daa570, lk-29269499-1037-493c-b75c-c7bc59e7001d, lk-5710f24c-c262-4165-be7d-16643ad09367, lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 19. Deze collectieve arbeidsovereen­ Article 19. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le
verstrijkt op 31 december 2028. 31 décembre 2028.
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 9
```

### pc124-training-employment-cao-2021-12-16 p-da070d52527e8f0f112e3eb7 (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
Artikel 40. De meester-mentor is verplicht alle Article 40. Le maître-mentor est tenu de
noodzakelijke initiatieven te nemen voor de développer toutes les actions nécessaires à la
praktische en theoretische opleiding van de formation pratique et théorique de l'ouvrier dont il
arbeider waarvoor hij instaat. a la responsabilité.
```

### pc124-training-employment-cao-2021-12-16 p-054a5e0c9242b579be43934f (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
Artikel 41. De werkgever ziet erop toe dat de Article 41. L'employeur veille à ce que le maître-
meester-mentor op dezelfde arbeidsplaats wordt mentor soit occupé sur le même lieu de travail que
tewerkgesteld als de arbeider waarvoor hij instaat. l'ouvrier dont il a la responsabilité. L'employeur est
De werkgever moet de meester-mentor die tenu de remplacer le maître-mentor qui est absent
gedurende een aaneengesloten periode van zes de l'entreprise pendant une période continue de
weken afwezig is, vervangen en Constructiv erover plus de 6 semaines et d'en informer Constructiv.
inlichten.
Afdeling 3. Bijlage bij de arbeidsovereenkomst Section 3. Annexe au contrat de travail
```

### pc124-training-employment-cao-2021-12-16 p-cabef91df7cc445049761c0b (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad)

```text
Artikel 42. §1. Ten laatste binnen de 30 dagen Article 42. §1er• Une annexe au contrat de travail
vanaf het begin van het mentortraject wordt een est établie au plus tard dans les 30 jours du début
bijlage bij de arbeidsovereenkomst opgemaakt. du trajet d'accompagnement. Cette annexe est
Deze bijlage wordt door de werkgever, de arbeider signée par l'employeur, l'ouvrier et Constructiv.
en Constructiv ondertekend.
```

### pc124-cao-2023-06-26-training-employment p-9e70c505d1ebf27a9aeb4366 (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Service public fédéral Emploi, Travail et Federale overheidsdienst
Concertation sociale Werkgelegenheid, Arbeid
en SociaalOverleg
DIRECTION GÉNÉRALE ALGEMENE DIRECTIE
RELATIONS COLLECTIVES DU COLLECTIEVE ARBEIDSBE-
TRAVAIL TREKKINGEN
Direction du Greffe Directie van de Griffie
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n? 181689/CO/124 CAO nr. 181689/CO/124
du 26/06/2023 van 26/06/2023
Correction du texte néerlandais : Verbetering van de Nederlandstalige tekst:
Le 1er alinéa de l' article 13, § 1er doit être modifié - Het 1ste lid van artikel 13, § 1 moet als volgt
comme suit: « ... een aanmoedigingspremie van verbeterd worden : " ... een aanmoedigingspre-
€ 400 toegekend aan de jongere die met succes mie van € 400 toegekend aan de jongere die
zijn eerste opleidingsjaar heeft voltooid op met succes zijn eerste opleidingajaar heeft
voorwaarde dat ... ». voltooid op voorwaarde dat ... ".
L'article 48, § 2 doit être modifié comme Artikel 48, § 2 moet als volgt verbeterd wor-
suit: « ... die gedurende een aaneengesloten peri- den: " ... die gedurende een aaneengesloten pe-
ode van meer dan zes weken afwezig is, ... ». riode van meer dan zes weken afwezig is, ... ".
```

### pc124-cao-2023-06-26-training-employment p-56375bf9e2c1c74657e012ea (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Correction du texte français : Verbetering van de Franstalige tekst:
Le 2ème chapitre 4 doit être corrigé comme suit: Het 2de hoofdstuk 4 moet als volgt verbeterd
« Chapitre-4 5. Le régime des formations ... ». worden: "Chapitre-4 5. Le régime des forma-
tions ... ".
Correction dans les deux langues : Verbetering van beide talen:
Au chapitre 2 du titre IV, « Section 1. » doit être In hoofdstuk 2 van titel IV moet "Afdeling I."
supprimée. geschrapt worden."
Décision du Beslissing van
n :.l
Neerlegging-Dépôt: 24107/2023
Regisl.-Enregistr.: 21/08/2023
W: 181689/CO/124
PARITAIR COMITÉ VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 26 juni 2023 CCT du 26 juin 2023
Organisatie van opleidings- en Organisation des régimes de
tewerkstellingsstelsels formation et d'emploi
Titel I. Algemene bepalingen Titre 1er• Dispositions générales
Hoofdstuk 1. Toepassingsgebied, Chapitre 1er• Champ d'application,
referenties en definities références et définitions
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-f1930fb10f29455c308e3452 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 40. De meester-mentor is verplicht alle noodzakelijke initiatieven te nemen voor de praktische en theoretische opleiding van de arbeider waarvoor hij instaat.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-296626c037ed8c1874779e40 (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 41. De werkgever ziet erop toe dat de meester-mentor op dezelfde arbeidsplaats wordt tewerkgesteld als de arbeider waarvoor hij instaat. De werkgever moet de meester-mentor die gedurende een aaneengesloten periode van zes weken afwezig is, vervangen en Constructiv erover inlichten.
Afdeling 3. - Bijlage bij de arbeidsovereenkomst
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-4871786a48bdade4c227f496 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 42. § 1. Ten laatste binnen de 30 dagen vanaf het begin van het mentortraject wordt een bijlage bij de arbeidsovereenkomst opgemaakt. Deze bijlage wordt door de werkgever, de arbeider en Constructiv ondertekend.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-0bf86f4b71cd13b9acd83447 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Article 1er. Sont rendues obligatoires :
a) la convention collective de travail du 16 décembre 2021, reprise en annexe 1ère, conclue au sein de la Commission paritaire de la construction, relative à l'organisation des régimes de formation et d'emploi;
b) la convention collective de travail du 12 mai 2022, reprise en annexe 2, conclue au sein de la Commission paritaire de la construction, modifiant la convention collective de travail du 16 décembre 2021 relative à l'organisation des régimes de formation et d'emploi.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-5a0fc4c9de80002889a0f837 (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de l'exécution du présent arrêté.
Donné à Bruxelles, le 7 octobre 2022.
PHILIPPE
Par le Roi :
Le Ministre du Travail,
P.-Y. DERMAGNE
_______
Note
(1) Référence au Moniteur belge :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Annexe 1ère
Commission paritaire de la construction
Convention collective de travail du 16 décembre 2021
Organisation des régimes de formation et d'emploi (Convention enregistrée le 8 mars 2022 sous le numéro 170940/CO/124)
TITRE Ier. - Dispositions générales
CHAPITRE Ier. - Champ d'application, références et définitions
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-f382171b5dd06a4d658b1a6d (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Article 1er. Cette convention est applicable aux employeurs et aux ouvriers des entreprises qui ressortissent à la Commission paritaire de la construction.
Par « ouvriers », on entend : les ouvriers et ouvrières.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-0cec7e6ea5293a74fbfb2751 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 40. Le maître-mentor est tenu de développer toutes les actions nécessaires à la formation pratique et théorique de l'ouvrier dont il a la responsabilité.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-31ae32217acf978e6150811a (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 41. L'employeur veille à ce que le maîtrementor soit occupé sur le même lieu de travail que l'ouvrier dont il a la responsabilité. L'employeur est tenu de remplacer le maître-mentor qui est absent de l'entreprise pendant une période continue de plus de six semaines et d'en informer Constructiv.
Section 3. - Annexe au contrat de travail
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-841b83823a283ac2bbdc41f9 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 42. § 1er. Une annexe au contrat de travail est établie au plus tard dans les 30 jours du début du trajet d'accompagnement. Cette annexe est signée par l'employeur, l'ouvrier et Constructiv.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-951be539ae8cb7fcb2d451af (context by lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0)

```text
Art. 33. De kosten die verbonden zijn aan de geneeskundige schifting en het geneeskundig toezicht op de bestuurders van motorvoertuigen, ingesteld door het koninklijk besluit van 23 maart 1998 (Belgisch Staatsblad van 30 april 1998), worden gedragen door de werkgever. De administratieve kost wordt terugbetaald door de werknemer, indien hij de onderneming vrijwillig verlaat of ontslagen wordt omwille van dringende reden binnen het jaar van het bekomen van het bewijs.
```

### pc124-training-employment-cao-2021-12-16 p-9694f4efcf23882c2452d92a (context by lk-22b3506c-875f-4360-bc2d-943a2526e9ad)

```text
§ 2. Deze bijlage omvat minstens de volgende § 2. Cette annexe comporte au moins les mentions
vermeldingen: suivantes:
• de identiteit van de werkgever en van de • l'identité de l'employeur et de l'ouvrier visé à
arbeider bedoeld bij artikel 37; l'article 37;
• de identiteit van de meester-mentor van de • l'identité du maître-mentor de l'ouvrier visé à
arbeider bedoeld bij artikel 39; l'article 39;
• het bedrijfsinterne opleidingsprogramma • Ie programme de la formation interne en
opgesteld overeenkomstig artikel 46 van deze entreprise établi conformément à l'article 46
overeenkomst. de cette convention.
Afdeling 4. Rechten en plichten van de partijen Section 4. Droits et obligations des parties
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-3a94af6f4ab2c861f5080f96 (cited by lk-2903c68b-2155-4ba4-aff8-0c869f27bea8)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst.
HOOFDSTUK II. - Lonen, basisschalen
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-84c5a5a3a45687a4ec160e66 (context by lk-2903c68b-2155-4ba4-aff8-0c869f27bea8)

```text
Art. 4. De minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, zijn per 1 januari 2009 als volgt vastgesteld :
Categorie I 12,197 EUR Catégorie I 12,197 EUR
Categorie I A 12,807 EUR Catégorie I A 12,807 EUR
Categorie II 13,003 EUR Catégorie II 13,003 EUR
Categorie II A 13,653 EUR Catégorie II A 13,653 EUR
Categorie III 13,828 EUR Catégorie III 13,828 EUR
Categorie IV 14,681 EUR Catégorie IV 14,681 EUR
HOOFDSTUK III. - Categorieën van arbeiders : definities
```

### pc124-cao-2026-07-02-rest-days p-ef14e3b6199bdd0c02ca804d (context by lk-29269499-1037-493c-b75c-c7bc59e7001d)

```text
vestigingseenheden, gelegen in het Vlaamse d'établissement, situées dans la Région
Gewest en in de gemeenten die behoren tot de Flamande et dans les communes relevant de la
Duitstalige Gemeenschap, van de Communauté germanophone, des entreprises
visées à l'article 1er, sauf dérogation déterminée
ondernemingen bedoeld in artikel 1, behoudens
au niveau de l'entreprise conformément à
afwijking bepaald op ondernemingsvlak
l'article 4 de cette convention collective de
overeenkomstig artikel 4 van deze collectieve
travail.
arbeidsovereenkomst.
Het regime B is van toepassing op de arbeiders, Le régime B s'applique aux ouvriers visés à
bedoeld in artikel 1, die tewerkgesteld zijn in de l'article 1er qui sont occupés dans les unités
vestigingseenheden, gelegen in het Waalse d'établissement situées dans la Région
Gewest (met uitzondering van de gemeenten die Wallonne des entreprises visées à l'article 1er (à
behoren tot de Duitstalige Gemeenschap), van l'exception des communes relevant de la
Communauté germanophone), sauf dérogation
de ondernemingen bedoeld in artikel 1,
déterminée au niveau de l'entreprise
behoudens afwijking bepaald op ondernemings­
```

### pc124-cao-2026-07-02-rest-days p-e72824f537129fe39b9fc29e (cited by lk-29269499-1037-493c-b75c-c7bc59e7001d)

```text
conformément à l'article 4 de cette convention
vlak overeenkomstig artikel 4 van deze
collective de travail.
collectieve arbeidsovereenkomst.
Voor de arbeiders, bedoeld in artikel 1, die Pour les ouvriers visés à l'article 1er qui sont
tewerkgesteld zijn in de vestigingseenheden, occupés dans les unités d'établissement
gelegen in het Brussels Gewest, van de situées en Région de Bruxelles-Capitale des
ondernemingen bedoeld in artikel 1, wordt het entreprises visées à l'article 1er, le régime
toepasselijke regime (A of B) bepaald op applicable (A ou B) est déterminé au niveau de
l'entreprise conformément à l'article 5 de cette
ondernemingsvlak overeenkomstig artikel 5 van
convention collective de travail.
deze collectieve arbeidsovereenkomst.
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 2
```

### pc124-cao-2026-07-02-rest-days p-78edadedb095c624f30e634f (context by lk-29269499-1037-493c-b75c-c7bc59e7001d)

```text
Artikel 4. Wanneer voor de rustdagen voor 2027 Article 4. Lorsque pour les jours de repos pour
regime A of B van toepassing is volgens artikel 3 2027, le régime A ou B est applicable selon
van deze collectieve arbeidsovereenkomst, kan l'article 3 de cette convention collective de
op ondernemingsvlak gekozen worden voor de travail, il est possible, au niveau de l'entreprise,
toepassing van het andere regime mits d'opter pour l'application de l'autre régime
toepassing van de volgende modaliteiten: moyennant le respect des modalités suivantes :
• Indien er een syndicale afvaardiging • S'il y a une délégation syndicale dans
aanwezig is in de onderneming, wordt dit l'entreprise, la décision sera prise
samen in een schriftelijk akkoord met de conjointement avec la délégation syndicale
syndicale afvaardiging beslist tegen dans un accord écrit pour le 1er décembre
1 december 2026; 2026;
• Is er geen syndicale afvaardiging, dan moet • S'il n'y a pas de délégation syndicale,
de werkgever, indien hij het andere regime l'employeur, s'il souhaite appliquer l'autre
wenst toe te passen, daartoe een beslissing régime, doit prendre une décision avant le 1er
nemen voor 1 december 2026 en een bericht décembre 2026 et afficher un avis reprenant
met deze beslissing aanplakken in de cette décision dans les locaux de
lokalen van de onderneming voor 15 l'entreprise avant le 15 décembre 2026.
december 2026;
• De werkgever stelt Constructiv in kennis van • L'employeur informe Constructiv de
het akkoord of de beslissing om het andere l'accord ou de la décision d'appliquer l'autre
```

### pc124-cao-2026-07-02-rest-days p-25252bcb01422057352db9cf (context by lk-29269499-1037-493c-b75c-c7bc59e7001d)

```text
regime toe te passen, volgens de régime, selon les modalités fixées par le
modaliteiten bepaald door het Comité de gestion visé à l'article 21 des
Beheerscomité bedoeld in artikel 21 van de statuts de Constructiv ;
statuten van Constructiv;
• Bij gebrek aan akkoord of beslissing om het • A défaut d'accord ou de décision d'appliquer
andere regime toe te passen tegen de l'autre régime dans les délais précités, le
voormelde data, is het regime zoals bepaald régime tel que déterminé à l'article 3 de
in artikel 3 van deze collectieve arbeids­ cette convention collective de travail est
overeenkomst van toepassing. d'application.
```

### pc124-cao-2026-07-02-rest-days p-b3b396287e57d17a4bd18b3c (cited by lk-29269499-1037-493c-b75c-c7bc59e7001d)

```text
Artikel 5. Wanneer voor de rustdagen voor 2027 Article 5. Lorsque le régime applicable pour les
het toepasselijke regime op ondernemingsvlak jours de repos de 2027 doit être déterminé au
moet bepaald worden, gebeurt dit mits niveau de l'entreprise, cela se fait selon les
toepassing van de volgende modaliteiten: modalités suivantes :
• Indien er een syndicale afvaardiging • S'il y a une délégation syndicale dans
aanwezig is in de onderneming, wordt dit l'entreprise, la décision sera prise
samen in een schriftelijk akkoord met de conjointement avec la délégation syndicale
syndicale afvaardiging beslist tegen dans un accord écrit pour le 1er décembre
1 december 2026; 2026;
• Is ergeen syndicale afvaardiging of bij gebrek • S'il n'y a pas de délégation syndicale ou à
aan akkoord met de syndicale afvaardiging, défaut d'accord avec la délégation
beslist de werkgever voor15 december 2026 syndicale, l'employeur décide avant le 15
en een bericht met deze beslissing wordt in décembre 2026 et un avis reprenant cette
de lokalen van de onderneming aangeplakt décision est affiché dans les locaux de
voor de voormelde datum; l'entreprise avant la date susmentionnée ;
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 3
• De werkgever stelt Constructiv in kennis van • L'employeur informe Constructiv de
het akkoord of de beslissing, volgens de l'accord ou de la décision selon les
modaliteiten bepaald door het modalités fixées par le Comité de gestion
Beheerscomité bedoeld in artikel 21 van de visé à l'article 21 des statuts de Constructiv.
```

### pc124-cao-2026-07-02-rest-days p-34b77234063af1953e621857 (cited by lk-29269499-1037-493c-b75c-c7bc59e7001d)

```text
statuten van Constructiv.
```

### pc124-cao-2026-07-02-rest-days p-484d43d3114f13e8a1ad6189 (context by lk-29269499-1037-493c-b75c-c7bc59e7001d, lk-5710f24c-c262-4165-be7d-16643ad09367)

```text
Artikel 6. Voor 2028 moeten de rustdagen Article 6. Pour 2028, les jours de repos visés à
bedoeld in artikel 2 genomen worden op de l'article 2 doivent être pris aux dates suivantes :
volgende data:
Dinsdag 31 oktober 2028; Le mardi 31 octobre 2028 ;
Donderdag 2 november 2028; Le jeudi 2 novembre 2028 ;
Vrijdag 3 november 2028; Le vendredi 3 novembre 2028 ;
Woensdag 27 december 2028; Le mercredi 27 décembre 2028 ;
Donderdag 28 december 2028; Le jeudi 28 décembre 2028 ;
Vrijdag 29 december 2028. Le vendredi 29 décembre 2028.
```

### pc124-cao-2026-07-02-rest-days p-3083ccfa31ebbd64494e812b (context by lk-29269499-1037-493c-b75c-c7bc59e7001d)

```text
N°: 200903/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail du
van 2juli 2026 2 juillet 2026
Arbeidsduurvermindering Réduction de la durée du travail
Hoofdstuk 1-Toepassingsgebied Chapitre 1er - Champ d'application
```

### pc124-cao-2026-07-02-rest-days p-153ebf54326a9a1a58166e7b (cited by lk-29269499-1037-493c-b75c-c7bc59e7001d)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is vantoepassing op de werkgevers van de travail s'applique aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
In deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder: entend par:
Arbeiders: de arbeiders en arbeidsters; Ouvriers : les ouvriers et les ouvrières ;
Constructiv: het fonds voor Constructiv: le fonds de sécurité
bestaanszekerheid opgericht voor de sector d'existence institué pour le secteur de la
van het bouwbedrijf (PC 124). construction (CP 124).
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er, et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
Hoofdstuk 2 - Arbeidsduurvermindering Chapitre 2 - Réduction de la durée du
travail
```

### pc124-cao-2026-07-02-rest-days p-050ea9750804db43f089030d (context by lk-29269499-1037-493c-b75c-c7bc59e7001d)

```text
Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de
vastgesteld in toepassing van artikel 2 van het repos fixé en application de l'article 2 de l'arrêté
koninklijk besluit nr. 213van 26 september 1983 royal n° 213 du 26 septembre 1983 relatif à la
betreffende de arbeidsduur in de durée du travail dans les entreprises
ondernemingen die onder het Paritair Comité ressortissant à la Commission paritaire de la
voor het Bouwbedrijf ressorteren, hebben de bij Construction, les ouvriers visés à l'article 1er ont
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-84cc046cd1651c18646e7a28 (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
§ 4. Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze overeenkomst, wordt neergelegd op de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een éénvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde kilometer.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-027d85355172236bd79669ab (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
§ 5. Voor zover de minimumafstand bepaald in § 3, laatste lid bereikt wordt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0744 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 juli 2009 wordt dit bedrag verhoogd tot 0,0818 EUR.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel. Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale afgelegde afstand
per dag Mobiliteitsvergoeding per km heen en terug Distance totale
réllement parcourue par jour Indemnité de mobilité par km aller et retour
Bedrag per 1 januari 2009 Bedrag vanaf 1 juli 2009 Montant au
1er janvier 2009 Montant à partir
du 1er juillet 2009
0 tot 59 km 0,0441 EUR 0,0485 EUR 0 à 59 km 0,0441 EUR 0,0485 EUR
60 tot 77 km 0,0481 EUR 0,0529 EUR 60 à 77 km 0,0481 EUR 0,0529 EUR
78 tot 103 km 0,0498 EUR 0,0548 EUR 78 à 103 km 0,0498 EUR 0,0548 EUR
104 tot 129 km 0,0515 EUR 0,0567 EUR 104 à 129 km 0,0515 EUR 0,0567 EUR
130 tot 155 km 0,0550 EUR 0,0605 EUR 130 à 155 km 0,0550 EUR 0,0605 EUR
156 tot 207 km 0,0583 EUR 0,0641 EUR 156 à 207 km 0,0583 EUR 0,0641 EUR
208 tot 259 km 0,0601 EUR 0,0661 EUR 208 à 259 km 0,0601 EUR 0,0661 EUR
260 km en meer 0,0618 EUR 0,0680 EUR 260 km et plus 0,0618 EUR 0,0680 EUR
De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op en gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1076 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 juli 2009 wordt dit laatste bedrag verhoogd tot 0,1237 EUR per werkelijk afgelegde kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-978ae49e5d7864012357cd6b (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
§ 6. De patronale tussenkomst wordt, voor wat betreft zijn berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de normale verplaatsing tussen de woonplaats en de sociale zetel of de opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot aan de werf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-17d8709ab9f8c7cc0a4eb835 (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
56 42,50 4,1664 132 74,00 9,8208
57 42,50 4,2408 133 74,00 9,8952
58 44,00 4,3152 134 74,00 9,9696
59 44,00 4,3896 135 74,00 10,0440
60 44,00 4,4640 136 76,00 10,1184
61 45,50 4,5384 137 76,00 10,1928
62 45,50 4,6128 138 76,00 10,2672
63 45,50 4,6872 139 76,00 10,3416
64 45,50 4,7616 140 76,00 10,4160
65 45,50 4,8360 141 78,00 10,4904
66 47,50 4,9104 142 78,00 10,5648
67 47,50 4,9848 143 78,00 10,6392
68 47,50 5,0592 144 78,00 10,7136
69 47,50 5,1336 145 78,00 10,7880
70 47,50 5,2080 146 81,00 10,8624
71 49,50 5,2824 147 81,00 10,9368
72 49,50 5,3568 148 81,00 11,0112
73 49,50 5,4312 149 81,00 11,0856
74 49,50 5,5056 150 81,00 11,1600
75 49,50 5,5800
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1faa9c33028c2e0ef7d9d32d (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
76 52,00 5,6544
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 2 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010
Barema B. Arbeiders die zich met andere vervoermiddelen verplaatsen (geldig vanaf 1 februari 2009)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Bedrag per dag
Werkelijke totale afstand per dag* Bedrag per week Passagier Bestuurder
Distance en km Déplacement quotidien Indemnité de mobilité
Montant par jour
Distance totale réelle par jour* Montant par semaine Passager Chauffeur
1 0,1076
2 0,2152
3 0,3228
4 0,4304
5 0,5380
6 0,6456
7 0,7532
8 0,8608
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-c5eb559f06afd76bed146dd6 (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
9 0,9684
10 11,00 0,4410 1,0760
11 11,35 0,4851 1,1836
12 11,70 0,5292 1,2912
13 12,05 0,5733 1,3988
14 12,40 0,6174 1,5064
15 12,75 0,6615 1,6140
16 13,10 0,7056 1,7216
17 13,80 0,7497 1,8292
18 14,50 0,7938 1,9368
19 14,85 0,8379 2,0444
20 15,20 0,8820 2,1520
21 15,55 0,9281 2,2596
22 15,90 0,9702 2,3672
23 16,25 1,0143 2,4748
24 16,60 1,0584 2,5824
25 16,95 1,1025 2,6900
26 17,30 1,1466 2,7976
27 17,65 1,1907 2,9052
28 18,00 1,2348 3,0128
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ebbbbf60f47739c35d6b29ac (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-12d5efe218a700c3a7f6f7d9 (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
§ 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart.
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy beschikbaar op het internet ().
De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt.
Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten voor de verplaatsingen met de trein.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1f818e33ccb88efcb4e78851 (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
Art. 30. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-8c6138092bfe9397c4fe90dc (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e)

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
Belgisch Staatsblad
Inhoudstafel van 16 oktober 2012
Numac : 2012012039
2012012039
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7618c1e186327c29e78fd974 (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010 (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### pc124-training-employment-cao-2021-12-16 p-17241c4631c28f49475dd3f6 (context by lk-2d23fe78-1ae2-4d27-b4f4-3738baead418)

```text
§ 6. Onverminderd de bepalingen van § 3 heeft de § 6. Sans préjudice des dispositions du § 3, aussi
werkgever de keuze om zijn aanvraag tot longtemps que le système sectoriel de
terugbetaling rechtstreeks naar de bevoegde "remboursement-subrogation" est autorisé sur la
gewestelijke administratie te sturen of een beroep base de la réglementation en vigueur dans la
te doen op het stelsel van "terugbetaling- région de l'unité d'établissement de l'entreprise,
indeplaatsstelling" zolang het sectorale stelsel van l'employeur a le choix d'adresser directement sa
"terugbetaling-indeplaatsstelling" wordt toegestaan demande de remboursement à l'administration
op grond van de reglementering die geldt in het régionale compétente ou de faire appel au
gewest waar de vestigingseenheid van de système sectoriel de "remboursement-
onderneming is gevestigd. subrogation".
§ 1-: Ongeacht de in het kader van §.§5 en 6 § 7. Indépendamment du choix posé dans le cadre
c ~ ~ gemaakte~keu2::e~k'8n~de-~onderneming~eonstruetiv~~~~~fles~g§~=et~6~,~~'l1entreprise=peut~~mandatet'~~=c~~
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 12
opdracht geven om de volledige administratieve en Constructiv pour prendre en charge l'ensemble du
financiële opvolging van haar dossier op zich te suivi administratif et financier de son dossier.
nemen.
```

### pc124-training-employment-cao-2021-12-16 p-7f7747f87da9b471522389b4 (cited by lk-2d23fe78-1ae2-4d27-b4f4-3738baead418)

```text
Artikel 32. § 1. Om in aanmerking te komen voor Article 32. § 1er• Pour ouvrir le droit aux
de sectorale steunmaatregelen waarin de artikelen interventions sectorielles prévues par les articles
30 en 31 van deze overeenkomst voorzien, moet de 30 et 31 de cette convention, la formation
beroepsopleiding worden georganiseerd door een professionnelle doit être organisée par un centre
opleidingscentrum dat over een structurele de formation disposant d'un agrément sectoriel
sectorale erkenning beschikt en dat onder het structurel et relevant des partenaires publics et
gezag van de volgende publieke en sectorale sectoriels suivants: VDAB, Forem, Bruxelles-
partners valt: VDAB, Forem, Bruxelles-Formation, Formation, Arbeitsamt, CDR Construction,
Arbeitsamt, BRC Bouw, IFAPME, SYNTRA, IFAPME, SYNTRA, EFPME, IAWM,
EFPME, IAWM, Confederatie Bouw, Bouwunie en Confédération Construction, Bouwunie et FEMA.
FEMA.
```

### pc124-training-employment-cao-2021-12-16 p-8fab9266d2f37d46d4061b51 (context by lk-2d23fe78-1ae2-4d27-b4f4-3738baead418)

```text
§ 2. Voor de opleidingsuren in de onderneming die § 2. Pour les heures de formation en entreprise qui
in aanmerking kunnen komen voor een peuvent bénéficier d'une intervention des autorités
tussenkomst van de gewestelijke of régionales ou communautaires, le système
gemeenschapsoverheden, is de sectorale regeling sectoriel de "remboursement-subrogation" prévu
van "terugbetaling-indeplaatsstelling" bedoeld bij par l'article 31, § 2 de cette convention est
```

### pc124-training-employment-cao-2021-12-16 p-7dfb87f66e82bfde4e6bc596 (context by lk-2d23fe78-1ae2-4d27-b4f4-3738baead418)

```text
artikel 31, § 2 van deze overeenkomst ook van également d'application. Les employeurs qui sont
toepassing. Werkgevers die nog betalingen débiteurs envers Constructiv, en ce compris le
verschuldigd zijn aan Constructiv, met inbegrip van régime des timbres fidélité et intempéries, sont
het stelsel van getrouwheids- en weerverletzegels, exclus de l'application de ce système sectoriel. Le
worden uitgesloten van de toepassing van deze Comité de gestion prévu à l'article 23 des statuts
sectorale regeling. Het in artikel 23 van de statuten de Constructiv autorise le paiement de
van Constructiv bedoelde Beheerscomité staat de l'intervention sectorielle aux employeurs qui,
betaling van de sectorale tussenkomst toe aan devenus débiteurs envers Constructiv, ont
werkgevers die, nadat ze bedragen verschuldigd régularisé leur situation.
waren aan Constructiv, hun situatie geregulariseerd
hebben.
```

### pc124-training-employment-cao-2021-12-16 p-44bc9a532521fa46c0273ac3 (cited by lk-2d23fe78-1ae2-4d27-b4f4-3738baead418)

```text
§ 3. Bij opleidingen die verstrekt worden door § 3. Pour les formations dispensées par d'autres
andere opleidingscentra dan die welke in paragraaf centres de formation que ceux qui sont visés au
1 worden bedoeld, kent Constructiv de sectorale § 1er, Constructiv octroie l'intervention sectorielle
tussenkomst toe als het centrum beschikt over een lorsque le centre dispose ou a obtenu un agrément
erkenning verleend door Constructiv of een octroyé par Constructiv.
dergelijke erkenning heeft behaald.
Hoofdstuk 3. De regeling van de Chapitre 3. Le régime des formations
winteropleidingen hivernales
```

### pc124-training-employment-cao-2021-12-16 p-e6ec923666cf5e909b3a7840 (context by lk-2d23fe78-1ae2-4d27-b4f4-3738baead418)

```text
Artikel 33. § 1. De werkgever die het initiatief neemt Article 33. § 1er. L'employeur qui prend l'initiative
om een beroep te doen op de regeling van de du recours au régime des formations hivernales,
winteropleidingen, waarvan de uitvoering wordt dont la mise en œuvre est coordonnée par
gecoördineerd door Constructiv, kan deze regeling Constructiv, peut bénéficier de l'application de ce
toepassen zonder te moeten wachten tot de régime sans attendre d'avoir épuisé le droit de
uitputting van het recht van de onderneming op de l'entreprise à l'application des régimes de
toepassing van de door hoofdstuk 2 van deze titel formation organisés par le Chapitre 2 de ce titre.
georgan iseerde opleidingsregelingen.
```

### pc124-training-employment-cao-2021-12-16 p-de3b9b5f9c91bed4f2911e1b (context by lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4)

```text
§ 4. Alle opleidingen komen in aanmerking voor een § 4. Toutes les formations, pour autant qu'elles
sectorale financiering op voorwaarde dat zij répondent aux critères définis au § 3 entrent en
voldoen aan de criteria bepaald in § 3. considération pour un financement sectoriel.
```

### pc124-training-employment-cao-2021-12-16 p-f13288f8beaabddfc8a2ddc3 (cited by lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4)

```text
Artikel 21. Het geheel van opleidingsprogramma's, Article 21. L'ensemble des programmes de
waarvoor een sectorale financiering wordt formation pour lesquels un financement sectoriel
gevraagd, mag niet meer bedragen dan het plafond est demandé ne peut excéder le plafond de 140
van 140 uur per werknemer en per jaar. Het jaar heures par travailleur et par année débutant le 1er
loopt van 1 september tot 31 augustus van het septembre et se terminant le 31 août de l'année
volgende kalenderjaar. civile suivante.
```

### pc124-training-employment-cao-2021-12-16 p-d4e80f620d18249fd0cbd841 (context by lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4)

```text
Artikel 22. Ten behoeve van de kleine en Article 22. Constructiv détermine, à l'intention des
middelgrote ondernemingen stelt Constructiv petites et moyennes entreprises, des modèles de
modellen van opleidingsprogramma's op die in de programme de formation pouvant être insérés
opleidingsplannen, die in de ondernemingen dans les plans de formation adoptés au sein de
worden aangenomen, kunnen worden ingevoegd. ces entreprises.
De bij artikel1 bedoelde ondernemingen kunnen tot Les entreprises visées à l'article 1er peuvent
de geprogrammeerde opleidingen van Constructiv accéder aux regimes des formations
toetreden door het aannemen van een programmées de Constructiv par l'adoption d'un
opleidingsplan. plan de formation.
```

### pc124-training-employment-cao-2021-12-16 p-dcd28753feee47b36bf29cc4 (context by lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 20. § 1. Het opleidingsplan bepaalt, Article 20. § 1er. Tenant compte des besoins
rekening houdend met de collectieve noden van de collectifs de l'entreprise en matière de formation
onderneming op het vlak van de opleiding van de des ouvriers, le plan de formation détermine:
arbeiders:
• de in de onderneming uitgeoefende beroepen • les types de métiers ou de fonctions exercés
of functies waarvoor een nood aan opleiding dans l'entreprise, pour lesquels un besoin de
zich manifesteert; formation se manifeste;
• per beroep of functie, het aantal arbeiders dat • le nombre de travailleurs, par type de métier
betrokken is bij het opleidingsplan; ou de fonction, concernés par le plan de
formation;
• de programma's en het aantalopleidingsuren • les programmes et le nombre d'heures de for-
voor elk van de in het plan bedoelde beroepen mation pour chacun des métiers ou fonctions
Organisatieopleidings/tewerkstellingsstelsels- CAO -16/12/2021- CCT - Organisationrégimesformation/emploi- 8
• de ogenblikken, binnen de periode van één • les moments de la période annuelle prévus
jaar, waarop de verschillende pour l'application des divers programmes de
opleidingsprogramma's zullen plaatsvinden. formation.
```

### pc124-training-employment-cao-2021-12-16 p-16097ccd07911e2f09efefd0 (cited by lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
§ 2. Elk opleidingsprogramma dat in het opleidings- § 2. Chaque programme de formation déterminé
plan van de onderneming is vastgesteld, bedraagt par le plan de formation de l'entreprise a une durée
minimaal4 uur en maximaal140 uur. minimale de 4 heures et une durée maximale de
140 heures.
```

### pc124-training-employment-cao-2021-12-16 p-f6266986032ed9b460f95ccf (context by lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
§ 3. Een opleidingsprogramma kan samengesteld § 3. Un programme de formation peut être
zijn uit verschillende modules van technische vor- composé de différents modules de formation
ming, algemene vorming en/of veiligheidsopleiding technique, de formation générale et/ou de
op voorwaarde dat die modules verband houden formation en matière de sécurité à la condition que
met de taken die in de onderneming worden uitge- ces modules se rapportent aux tâches qui sont
voerd. De verschillende opleidingsmodules mogen exécutées dans l'entreprise. Les différents
niet korter duren dan de minimale duur die § 2 modules de formation ne peuvent avoir une durée
voorschrijft. inférieure à la durée minimale prévue au § 2.
```

### pc124-training-employment-cao-2021-12-16 p-8cfdaa60b914490ed133fda5 (cited by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
§ 2. Bij afwijking op artikel 20, § 2 wordt het aantal § 2. Par dérogation à l'article 20, § 2, le nombre
opleidingsuren in de onderneming bepaald in het d'heures de formation en entreprise est déterminé
opleidingsprogramma bedoeld bij artikel 46. Dit dans le programme de formation visé à l'article 46.
aantal moet een minimum van 80 uur bereiken over Ce nombre doit atteindre un minimum de 80
de duur bedoeld bij § 1 als de opleiding wordt heures sur la durée prévue au § 1er lorsque la
gegeven door een meester-mentor in het kader van formation est assurée par un maître-mentor dans
een begeleidingstraject georganiseerd le cadre d'un trajet d'accompagnement organisé
overeenkomstig de bepalingen van dit hoofdstuk 5. conformément aux dispositions de ce chapitre 5.
Afdeling 2. De meester-mentor Section 2. Le maÎtre-mentor
```

### pc124-training-employment-cao-2021-12-16 p-7d04da4d86608d92cf6b479c (cited by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 39. §1. De verantwoordelijkheid voor de Article 39. §1 er. La responsabilité de
begeleiding, de opvolging en de opleiding van de l'encadrement, du suivi et de la formation de
rfîë~-â""è~"~~~
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 15
arbeider van de onderneming die als meester- l'entreprise qui agit en qualité de maître-mentor de
mentor van de in artikel 37 van deze overeenkomst l'ouvrier visé à l'article 37 de cette convention.
bedoelde arbeider optreedt.
De geschoolde arbeider moet een door Constructiv Cet ouvrier qualifié de l'entreprise doit avoir suivi
erkende pedagogische opleiding van een minimale une formation pédagogique à l'accompagnement
duur van 8 uur hebben gevolgd of een d'une durée minimale de 8 heures reconnue par
ervaringsbewijs of een pedagogisch diploma Constructiv ou avoir un titre de validation de
hebben. compétences ou encore un diplôme pédagogique.
```

### pc124-training-employment-cao-2021-12-16 p-4142a0de03cd6a59fdde64a0 (cited by lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
§ 2. De bij artikel 1 van deze overeenkomst § 2. L'employeur visé à l'article 1 er de cette
bedoelde werkgever, die voldoet aan de convention, qui satisfait aux conditions
voorwaarden, bepaald in paragraaf 1, kan de déterminées par le § 1er, peut exercer la fonction
functie van meester-mentor op zich nemen ingeval: de maître-mentor dans les cas où:
• de onderneming geen geschoolde arbeider • l'entreprise ne compte pas d'ouvrier qualifié
heeft die voldoet aan de voorwaarden van § 1 of satisfaisant aux conditions du § 1er ou désireux
die de functie van meester-mentor op zich wenst d'exercer la fonction de maître-mentor;
te nemen;
• de jonge arbeider de eerste werknemer van de • le jeune ouvrier est le premier travailleur
onderneming is. occupé dans l'entreprise.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-3f063159390d374f01cede65 (context by lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
§ 2. Bij afwijking op artikel 20, § 2 wordt het aantal opleidingsuren in de onderneming bepaald in het opleidingsprogramma bedoeld bij artikel 46. Dit aantal moet een minimum van 80 uur bereiken over de duur bedoeld bij § 1 als de opleiding wordt gegeven door een meester-mentor in het kader van een begeleidingstraject georganiseerd overeenkomstig de bepalingen van dit hoofdstuk V.
Afdeling 2. - De meester-mentor
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-98a63e2446dcdc5d3c23560d (cited by lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
Art. 39. § 1. De verantwoordelijkheid voor de begeleiding, de opvolging en de opleiding van de arbeider wordt toevertrouw aan een geschoolde arbeider van de onderneming die als meester-mentor van de in artikel 37 van deze overeenkomst bedoelde arbeider optreedt.
De geschoolde arbeider moet een door Constructiv erkende pedagogische opleiding van een minimale duur van 8 uur hebben gevolgd of een ervaringsbewijs of een pedagogisch diploma hebben.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-9d95da548d804d174a369613 (context by lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
§ 2. De bij artikel 1 van deze overeenkomst bedoelde werkgever, die voldoet aan de voorwaarden, bepaald in § 1, kan de functie van meester-mentor op zich nemen ingeval :
- de onderneming geen geschoolde arbeider heeft die voldoet aan de voorwaarden van § 1 of die de functie van meester-mentor op zich wenst te nemen;
- de jonge arbeider de eerste werknemer van de onderneming is.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7fcfddc7158fbbb91009d65b (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e)

```text
Art. 16. De lonen worden bepaald naar gelang van :
a) de beroepsbekwaamheid van de arbeiders (zie artikelen 5 tot 13);
b) de leeftijd van de jonge arbeiders (zie artikel 18).
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-f854690b11cdc318644b4258 (cited by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e)

```text
Art. 17. Onverminderd de bepalingen van artikel 30, moet, wanneer de werkgever de arbeider opdraagt zich van de werk- of bouwplaats naar een andere dergelijke plaats te begeven, eerstgenoemde de reiskosten voor zijn rekening nemen.
De bijkomende tijd voor deze verplaatsingen vereist, wordt vergoed ais werkelijke arbeidstijd.
Het voorgaande lid is echter niet van toepassing op de eerste verplaatsing van de exploitatiezetel naar de bouwplaats (of de laatste verplaatsing van de bouwplaats naar de exploitatiezetel) indien deze verplaatsing voorafgegaan (gevolgd) wordt door het laden (of lossen) van een bestelwagen op de exploitatiezetel van materiaal en/of rnaterieel nodig vbor de uitvoering van het werk, indien deze tijd niet langer duurt dan 5 minuten.
HOOFDSTUK VIII. - Beloning van jonge arbeiders
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-58548d8a3c1da3597d744b29 (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e)

```text
Art. 18. Het loon van de arbeiders onderworpen aan de deeltijdse leerplicht wordt vastgesteld bij een afzonderlijke collectieve arbeidsovereenkomst.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-dbdc65da98e08760d0f47616 (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e)

```text
Art. 37. 1° Gedurende een periode die verstrijkt op 31 december 2010, ontzeggen de ondertekenende partijen zich iedere actie buiten het paritair comité teneinde de overeengekomen bepalingen te wijzigen. Zij gaan de verbintenis aan alles in het werk te stellen om te zorgen voor de veralgemening en de strikte naleving ervan.
Tenslotte gaan de partijen de verbintenis aan geen bijzondere regelingen te treffen buiten het paritair comité die een streek of één der beroepen aanbelangen uit de bouwnijverheid welke afhangen van het Paritair Comité voor het bouwbedrijf.
2° Tijdens de duur van de periode waarvan sprake in 1°, zijn de partijen nochtans gemachtigd in het paritair comité een kwestie voor te leggen waarvan het onderzoek wenselijk wordt geoordeeld, zelfs indien het een wijziging betreft aan één der clausules van de van kracht zijnde collectieve arbeidsovereenkomst of een nieuwe bepaling.
Na uitspraak van het paritair comité zullen de partijen zich neerleggen bij de beslissing en de aangegane verbintenis niet trachten te wijzigen door middel van stappen en acties gevoerd buiten het paritair comité.
3° Ten vroegste zes maanden vóór de datum waarop de onder 1° bedoelde periode verstrijkt moeten de partijen hun voorstellen tot gedeeltelijke of totale herziening indienen door een omstandige mededeling, gericht aan de voorzitter van het paritair comité.
4° De partijen zijn het eens over het principe dat de voorstellen waarvan sprake in 30 moeten ingediend en onderzocht worden op geordende wijze.
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 1 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010
Barema A. Arbeiders die met de trein reizen (geldig vanaf 1 februari 2009)
Afstand in km Dagelijkse
verplaatsing Mobiliteits-
vergoeding Afstand in km Dagelijkse
verplaatsing Mobiliteits-
vergoeding
Treinkaart per week Dagbedrag Treinkaart per week Dagbedrag
Distance en km Déplacement
quotidien Indemnité
de mobilité Distance en km Déplacement
```

### pc124-cao-2011-10-13-conditions p-705c981d18f753746ea9484c (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e)

```text
Artikel 16. De lonen worden bepaald naar gelang Article 16. Les salaires sont fixés suivant:
van:
a) de beroepsbekwaamheid van de arbeiders (zie ar- a) la qualification professionnelle des ouvriers (voir
tikelen 5 tot 13); les articles 5 à 13);
b) de leeftijd van de jonge arbeiders (zie artikel 18). b) l'âge des jeunes ouvriers (voir article 18).
```

### pc124-cao-2011-10-13-conditions p-77e5f9924055f31629285aa5 (cited by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e)

```text
Artikel 17. Onverminderd de bepalingen van artikel Article 17. Sans préjudice des dispositions de l'arti-
30, moet, wanneer de werkgever de arbeider op- cle 30, lorsque l'employeur exige de l'ouvrier qu'il se
draagt zich van de werk- of bouwplaats naar een an- rende de l'atelier ou du chantier à un autre lieu de
dere dergelijke plaats te begeven, eerstgenoemde de travail, le premier nommé supporte les frais de dépla-
reiskosten voor zijn rekening nemen. cement.
De bijkomende tijd voor deze verplaatsingen vereist, Le supplément de temps requis pour ces déplace-
wordt vergoed ais werkelijke arbeidstijd. ments est rémunéré comme temps de travail effectif.
Het voorgaande lid is echter niet van toepassing op L'alinéa précédent n'est toutefois pas d'application
de eerste verplaatsing van de exploitatiezetel naar de pour le premier déplacement du siège d'exploitation
bouwplaats (of de laatste verplaatsing van de bouw- vers le chantier (ou le dernier déplacement du chan-
plaats naar de exploitatiezetel) indien deze verplaat- tier vers le siège d'exploitation) si ce déplacement est
sing voorafgegaan (gevolgd) wordt door het laden (of précédé (suivi) du chargement (déchargement), dans
lossen) van een bestelwagen op de exploitatiezetel une camionnette au siège d'exploitation, du matériel
van materiaal en/of materieel nodig voor de uitvoe- et/ou matériaux nécessaires à l'exécution du travail,
ring van het werk, indien deze tijd niet langer duurt pour autant que cette opération ne dure pas plus de
dan 5 minuten. 5 minutes.
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 12
Hoofdstuk 8— Beloning van jonge arbeiders Chapitre 8— Rémunération des jeunes
ouvriers
```

### pc124-cao-2011-10-13-conditions p-4ed7de896f59f7ed5b6f92ac (context by lk-3444686b-c6ee-4aa4-a0d2-77a210357e0e)

```text
Artikel 18. Flet loon van de arbeiders onderworpen Article 18. Le salaire des ouvriers soumis à
aan de deeltijdse leerplicht wordt vastgesteld bij een l'obligation scolaire partielle est fixé par une
afzonderlijke collectieve arbeidsovereenkomst. convention collective de travail distincte.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-8140ed3b1b7fad253d73b878 (cited by lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
B. Lijst der hinderlijke of lastige werken
Toe te kennen loonbijslag (pct.)
Werkzaamheden van arbeiders belast met werken van effectieve dakbedekking . . . . . 4
Werk van de kalorifugeurs wanneer zij los glaswol gebruiken . . . . . 5
Het hanteren van de betonbreker, het mechanische heiblok of de pneumatische hamer . . . . . 10
Bedienen van een pneumatische boorhamer of betonbreker van minstens 15 kilo . . . . . 15
Bestratingwerken . . . . . 10
Uitblazen van bestratingsvoegen met samengeperste lucht . . . . . 10
Aanleggen van wegenasfalt : voor de bestuurders van de afwerkmachine, de aanstampers, de harkers en de walsbestuurders . . . . . 10
Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs doorlopend tewerkgesteld op een der gelijke bouwplaats . . . . . 25
Het werken met een thermische lans :
- buiten . . . . . 25
- binnen . . . . . 50
Werken in samengeperste lucht :
Druk van :
0 tot 1.250 g/cm2 . . . . . 50
1.251 tot 2.000 g/cm2 . . . . . 100
2.001 tot 2.500 g/cm2 . . . . . 200
2.501 tot 3.000 g/cm2 . . . . . 300
De volgende prestaties worden van de arbeiders gevraagd :
```

### pc124-training-employment-cao-2021-12-16 p-f48cc3b9071087234b4a5cfb (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
§3. Voor de uren bedrijfsinterne opleiding heeft de § 3. L'ouvrier a droit à sa rémunération normale à
arbeider recht op de betaling, door de werkgever, charge de l'employeur pour les heures de
van zijn normale loon. formation interne en entreprise.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi -17
```

### pc124-training-employment-cao-2021-12-16 p-97cf4ef9bf02cb59cfaae34f (cited by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Artikel 48. Binnen de grenzen van de beschikbare Article 48. Dans les limites des disponibilités
middelen van Constructiv geniet de werkgever een budgétaires de Constructiv, l'employeur bénéficie
premie die jaarlijks 1000 euro per meester-mentor d'une prime d'un montant annuel de 1.000,00 € par
die een bedrijfsinterne opleiding op zich heeft un maître-mentor qui a assuré une formation
genomen. Deze premie wordt ten vroegste betaald interne en entreprise. Cette prime est payée, au
in de loop van de 13de maand volgend op het plus tôt dans le courant du 13ème mois qui suit la
afsluiten van de bij artikel 42 van deze conclusion de l'annexe visée à l'article 42 de cette
overeenkomst bedoelde bijlage. Deze premie is niet convention. Cette prime n'est pas cumulable avec
cumuleerbaar met de door artikel27 van de cao van la prime de 1.000,00 € visée par l'article 27 de la
16 december 2021 over duurzame cet du 16 décembre 2021 relative à l'insertion
beroepsintegratie, herintegratie en opleiding van durable, réinsertion et formation professionnelle
risicogroepen bepaalde premie van € 1.000,00. des groupes à risque.
Bij voortijdig vertrek van de arbeider wordt het En cas de départ anticipé de l'ouvrier, le montant
bedrag van de jaarlijkse premie berekend op basis de la prime annuelle est calculé en fonction du
van het aantal verstreken maanden van de nombre de mois écoulés de la période
mentorperiode overeengekomen in de bij artikel 42 d'accompagnement convenue dans l'annexe visée
van deze overeenkomst bedoelde bijlage. à l'article 42 de cette convention.
```

### pc124-training-employment-cao-2021-12-16 p-ef9f186acb43d7a2ccb549b3 (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Artikel 49. § 1. Onverminderd de tussenkomsten Article 49. § 1er. Sans préjudice des interventions
bedoeld in de artikelen 30 en 31 van deze prévues aux articles 30 et 31 de cette convention,
overeenkomst, en binnen de grenzen van de dans les limites des disponibilités budgétaires,
beschikbare middelen, betaalt Constructiv aan de Constructiv paie à l'employeur un montant
werkgever een forfaitair bedrag van € 25 per forfaitaire de 25,00 € par heure de formation
effectief gevolgd opleidingsuur. Voor de effectivement suivie. Pour les heures de formation
opleidingsuren in de onderneming die in en entreprise qui peuvent bénéficier d'une
aanmerking kunnen komen voor een tussenkomst intervention des autorités régionales ou
van de gewestelijke of gemeenschapsoverheden communautaires, le système sectoriel de
wordt de sectorale regeling van "terugbetaling- "remboursement-subrogation" prévu par l'article
indeplaatsstelling" bepaald bij artikel 31, §2 in 31, § 2 de cette convention est mis en œuvre dans
werking gesteld in het kader van de toepassing van le cadre de l'application de ce chapitre 5.
dit hoofdstuk 5.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-8220d9e19788b00445e04ddd (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Art. 26. Uiterlijk op het einde van de 6de maand, zal de werkgever een functionneringsgesprek met de jonge arbeider hebben op basis van een model dat door Constructiv werd opgesteld.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-72f270dfdf7203208cea3a5e (cited by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Art. 27. Voor zover de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, afgesloten wordt tussen 1 januari 2021 en 31 december 2022, geniet de werkgever van een premie van 1 000,00 EUR per jonge arbeider die de voorwaarden bepaald door artikel 13 van deze collectieve arbeidsovereenkomst vervult.
Deze premie wordt ten vroegste betaald in de loop van de 7de maand volgend op het afsluiten van de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, binnen de grenzen van de beschikbare middelen van Constructiv.
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt de betalingsmodaliteiten van deze premie.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-a77e2baf103be1ce379f10a1 (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Art. 28. Na een jaar tewerkstelling in de regeling van de bouwingroeibaan (BIB), kent Constructiv een premie van 700 EUR toe aan de jongere die een door de gemeenschappen en gewesten georganiseerde alternerende opleiding heeft gevolgd en met succes heeft voltooid, die door het in artikel 23 van de statuten van Constructiv bedoelde Beheerscomité is erkend en die daarna werd aangeworven door een onderneming bedoeld bij artikel 1 van deze overeenkomst in het kader van een bouwingroeibaanovereenkomst (BIB).
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt, zo nodig, de aanvullende praktische modaliteiten voor de betaling van deze premie.
```

### pc124-training-employment-cao-2021-12-16 p-07d30d3877be51d2c053ee34 (context by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
§ 2. Onder voorbehoud van de specifieke § 2. Sous réserve des dispositions spécifiques
bepalingen bedoeld in dit hoofdstuk 5 is deze prévues par ce Chapitre 5, ce régime de formation
bedrijfsinterne opleidingsregeling onderworpen aan interne en entreprise est soumis aux mêmes
dezelfde regels die van toepassing zijn op het règles qui s'appliquent au régime des formations
stelsel weekdagopleiding georganiseerd door en semaine organisé par le Chapitre 2 de ce titre.
hoofdstuk 2 van deze titel.
```

### pc124-training-employment-cao-2021-12-16 p-a39785f9b7637e4b03f8009e (cited by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 37. Dit begeleidingstraject is, met Article 37. Ce trajet d'accompagnement est
instemming van de partijen, van toepassing op de applicable, moyennant accord des parties, aux
werkgevers bedoeld bij artikel 1 en op de arbeiders employeurs visés à l'article 1er et aux ouvriers qui
die bij het bedrijf komen werken of die, op verzoek intègrent l'entreprise ou qui, à la demande de
van de werkgever, van beroep veranderen of van l'employeur, changent de métier ou dont le métier
wie het beroep evolueert of die wensen door te évolue ou qui souhaitent évoluer vers une plus
groeien naar een betere beheersing van hun grande maîtrise de leur métier. Ces ouvriers
beroep. Deze arbeiders moeten met een voltijdse doivent être occupés dans les liens d'un contrat de
arbeidsovereenkomst voor onbepaalde duur travail à temps plein conclu pour une durée
worden tewerkgesteld. indéterminée.
```

### pc124-training-employment-cao-2021-12-16 p-471f9886df5d2ccab04cbb5d (cited by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 38. § 1. Het begeleidingstraject is van Article 38. § 1er• Le trajet d'accompagnement se
toepassing voor een periode van 12 maanden die déroule sur une durée de 12 mois qui prend cours
aanvangt bij de datum van het afsluiten van de à la date de la conclusion de l'annexe au contrat
bijlage bij de door artikel42 van deze overeenkomst de travail visée à l'article 42 de cette convention.
bedoelde arbeidsovereenkomst.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-4dd1950edb2ecf2a1ca7dbe3 (cited by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 16 december 2021 - Organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 170940/CO/124) te wijzigen.
HOOFDSTUK II. - Vervanging van artikel 37 van de collectieve arbeidsovereenkomst van 16 december 2021
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-1e267c82eba7f15ff45852ea (cited by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 3. Artikel 37 van de collectieve arbeidsovereenkomst van 16 december 2021 wordt vervangen door de volgende bepaling :
"Art. 37. Dit begeleidingstraject is, met instemming van de partijen, van toepassing op de werkgevers bedoeld bij artikel 1 en op de arbeiders die bij het bedrijf komen werken of die, op verzoek van de werkgever, van beroep veranderen of van wie het beroep evolueert of die wensen door te groeien naar een betere beheersing van hun beroep.".
HOOFDSTUK III. - Slotbepalingen
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-39af250876e80decda994766 (cited by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor bepaalde duur, treedt in werking op 1 september 2021 en eindigt op 31 december 2022.
Gezien om te worden gevoegd bij het koninklijk besluit van 7 oktober 2022.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-76a41a3a7130d26b0509b0a1 (context by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2023-01-30&lg_txt=n&numac_search=2022205126 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 30 januari 2023
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-837a39978a7c5635efc4e7da (context by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
```

### pc124-cao-2026-07-02-rest-days p-dbaf41ad8bc31479443fefae (cited by lk-5710f24c-c262-4165-be7d-16643ad09367)

```text
Artikel 7. Het is verboden de bij artikel 1 Article 7. Il est interdit d'occuper des ouvriers
bedoelde arbeiders gedurende de rustdagen visés à l'article 1er pendant les jours de repos
bepaald bij de artikelen 3 en 6 tewerk te stellen. prévus par les articles 3 et 6.
In afwijking van dit verbod mogen de arbeiders Par dérogation à cette interdiction, ces ouvriers
gedurende deze rustdagen worden peuvent être occupés pendant ces jours de
tewerkgesteld: repos :
1° Wanneer de ondernemingen waarin ze 1° Lorsque les entreprises dans lesquelles ils
tewerkgesteld zijn, gewoonlijk een periode sont occupés connaissent habituellement
van intense activiteit kennen op het ogenblik une période d'intense activité à l'époque de
van de toekenning van de rustdagen; l'octroi des jours de repos ;
2° Wanneer zij belast zijn met de klantendienst 2° Lorsqu'ils sont chargés du service à la
bij handelaars in bouwmaterialen, met clientèle des négociants en matériaux de
uitzondering van het vervoer; construction, à l'exclusion du transport ;
3° In de gevallen waar arbeid op zondag is 3° Dans les cas où le travail est autorisé le
toegestaan bij artikel 12 van de Arbeidswet dimanche en vertu de l'article 12 de la loi du
van 16 maart 1971. 16 mars 1971 sur le travail.
```

### pc124-cao-2026-07-02-rest-days p-a94bf975356e4547e441caec (cited by lk-5710f24c-c262-4165-be7d-16643ad09367)

```text
Artikel 8. De arbeiders die gedurende de Article 8. Les ouvriers occupés au travail
rustdagen bepaald bij de artikelen 3 en 6 worden pendant les jours de repos prévus aux articles 3
tewerkgesteld, hebben recht op inhaalrust. Deze et 6 ont droit au repos compensatoire. Ces jours
inhaalrustdagen moeten worden toegekend: de repos compensatoire doivent être octroyés :
1° Binnen 7 maanden die volgen op de dag 1° Dans les 7 mois qui suivent le jour au cours
waarop arbeid werd verricht, in het geval de duquel il a été travaillé, dans le cas où
tewerkstelling is gebeurd in toepassing van l'occupation au travail s'est faite en
artikel9,tweede lid, 1°; application de l'article @, alinéa 2, 1°;
7 1
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 4
2° Binnen 6 weken die volgen op de dag waarop 2° Dans les 6 semaines qui suivent le jour au
arbeid werd verricht, in het geval de cours duquel il a été travaillé, dans les cas
tewerkstelling is gebeurd in toepassing van où l'occupation au travail s'est faite en
```

### pc124-cao-2026-07-02-rest-days p-4b8091147951353753ffdd62 (context by lk-5710f24c-c262-4165-be7d-16643ad09367, lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
artikel 3,tweede lid, 2° en 3°. application de l'article 3, alinéa 2,2° et 3°.
Bij beëindiging van de arbeidsovereenkomst, Lorsque le contrat de travail prend fin,
moet de werkgever het aantal niet-toegekende l'employeur doit mentionner sur le certificat de
inhaalrustdagen vermelden op het bewijs van chômage complet C4 le nombre de jours de
volledige werkloosheid C4. repos compensatoire qui n'ont pas été octroyés.
```

### pc124-cao-2026-07-02-rest-days p-4ac674d93e127c7d50961746 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 9. § 1. De rustdagen bepaald bij de Article 9. § 1. Les jours de repos visés aux
artikelen 3 en 6 schorsen de uitvoering van de articles 3 et 6 suspendent l'exécution du contrat
arbeidsovereenkomst en geven recht op een de travail et donnent droit à une indemnité
dagelijkse forfaitaire vergoeding die gelijk is aan forfaitaire quotidienne égale à l'allocation de
de werkloosheidsuitkering, vermeerderd met de chômage, augmentée de l'allocation
aanvullende werkloosheidsuitkering die door complémentaire de chômage octroyée par
Constructiv wordt toegekend. Constructiv.
```

### pc124-cao-2026-07-02-rest-days p-e2a944e169d37944f68e92c7 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
§ 2. Deze vergoeding valt ten laste van § 2. Cette indemnité est à charge de Constructiv
Constructiv en wordt betaald door de et est payée par les organisations signataires de
organisaties die deze collectieve arbeids­ cette convention collective de travail et par
overeenkomst ondertekenen en door de l'Office patronal visé à l'article 12 des statuts de
Patronale Dienst bedoeld bij artikel 12 van de Constructiv, aux ouvriers qui, à la date du jour de
statuten van Constructiv, aan de arbeiders die repos, sont liés par un contrat de travail à un
op datum van de rustdag door een arbeids­ employeur visé à l'article 1er.
overeenkomst gebonden zijn aan een bij artikel 1
bedoelde werkgever.
```

### pc124-cao-2026-07-02-rest-days p-7bf155de1d511babb4a9e538 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
§ 3. In afwijking op § 2, heeft een arbeider recht § 3. Par dérogation au § 2, un ouvrier a droit à une
op een vergoeding voor bepaalde rustdagen die indemnité pour certains jours de repos qui se
zich situeren buiten de duurtijd van zijn situent en dehors de la durée de son contrat de
arbeidsovereenkomst, op voorwaarde dat hij travail, à condition qu'il ait été licencié, sauf
ontslagen is, behalve omwille van dringende pour motif grave, par un employeur visé à
redenen, door een werkgever bedoeld bij l'article 1er dans les 60 jours précédant le début
artikel l in de 60 dagen voorafgaand aan het de la période principale et qu'il soit encore en
begin van de hoofdperiode en dat hij nogvolledig chômage complet au début de la période
werkloos is bij het begin van de hoofdperiode. principale.
Het recht op een vergoeding in toepassing van Le droit à une indemnité en application de
vorig lid geldt vanaf de eerste rustdag van de l'alinéa précédent vaut à partir du premier jour
hoofdperiode tot en met de laatste rustdag de repos de la période principale jusqu'au
toegekend voor het kalenderjaar waarin de dernier jour de repos, inclus, octroyé pour
arbeidsovereenkomst een einde heeft genomen. l'année calendrier dans laquelle le contrat a pris
fin.
De hoofdperiode bedoeld in deze paragraaf La période principale visée par ce paragraphe
neemt een aanvang op 24 december 2027 in débute le 24 décembre 2027 en 2027 et le 27
2027 en op 27 december 2028 in 2028. décembre 2028 en 2028.
```

### pc124-cao-2026-07-02-rest-days p-540370a5781371c6cb256050 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
§ 4. Deze vergoeding wordt pro rata temporis § 4. Cette indemnité est octroyée pro rata
toegekend aan de arbeiders die verbonden zijn temporis aux ouvriers qui ont été liés par un
geweest voor een bepaalde tijd van minstens 3 contrat de travail à durée déterminée d'au moins
maanden en in volledige onvrijwillige 3 mois et qui sont en chômage involontaire
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 5
werkloosheid zijn tijdens de periode van de complet au moment de la période des jours de
rustdagen. repos.
```

### pc124-cao-2026-07-02-rest-days p-810de7150d9e4e2934dbbe79 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
§ 5. Voordetoekenning van de vergoeding van de § 5. Pour l'octroi de l'indemnité des jours de
rustdagen in 2027 die verschillend zijn in het repos en 2027 qui diffèrent selon le régime A et
regime A en B bepaalt het Beheerscomité, B, le Comité de gestion, visé à l'article 21 des
bedoeld in artikel 21 van de statuten van statuts de Constructiv, détermine les modalités
Constructiv, de toepassingsmodaliteiten voor d'application pour les cas particuliers, tels
qu'en cas de changement d'employeur, ainsi
de bijzondere gevallen, zoals bij wijziging van
que pour les intérimaires.
werkgever, en voor de uitzendkrachten.
Hoofdstuk 3 - Bijzondere bepalingen Chapitre 3 - Dispositions particulières
```

### pc124-cao-2026-07-02-rest-days p-1b77037521bf22e20af40105 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 10. De Patronale Dienst bedoeld bij Article 10. L'Office patronal visé à l'article 12
```

