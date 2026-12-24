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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at 7c92ce6b4e06196b4b61c3fdfe7051285bd480de"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 7c92ce6b4e06196b4b61c3fdfe7051285bd480de"
 }
]
```

## lk-07faa13f-d975-4d69-8ddb-e170c6e878f4

- inputSha256: `bb1ac301b138381171943bb6d30a1196b8e6973f426f1082c63dd69aa0f88f6a`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-f20204544745e16c3484fbf0 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-09c54faa235e00f8704646bc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-99d3cf778c90849a909b091c (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e778c38b2a904a9897916ce4 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ec7249aec97e19f7e38d8404 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7064d8d68c5cadf4162bd44f (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7e2d08947078792eb5449932 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d35f2fce6f441104bb384bc9 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-07faa13f-d975-4d69-8ddb-e170c6e878f4","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 22; expired): wage supplements of 10 to 100 percent of the regulation wage for dangerous or height work, only for the hours actually spent on it","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"is de werkgever verantwoordelijk voor de arbeidsveiligheid."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot compenseren van het gevaar dat eventueel bestaat bij de uitvoering van de betrokken prestaties."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd waarin de arbeiders bezig zijn met de hierna nader omschreven werken :"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven met een diepte van tenminste 1,70 meter . . . . . 10"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"Slopingswerken aan gebouwen die in wankele toestand verkeren . . . . . 25"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"Bouwen van fabrieksschoorstenen . . . . . 40"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"Plaatsen, wegnemen en onderhouden van torenhanen . . . . . 100"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"- werken op een hoogte van 25 tot 40 meter . . . . . 10"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"- werken op een hoogte van 80 m en hoger . . . . . 40"},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e778c38b2a904a9897916ce4","quote":"- meer dan 15 meter in de ruimte . . . . . 25"},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e778c38b2a904a9897916ce4","quote":"De aangeduide percentages moeten berekend worden op het regelingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die werken op de verschillende aangeduide hoogten en voor de uren die aan deze werken besteed worden."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e778c38b2a904a9897916ce4","quote":"zijn niet van toepassing voor de werken uitgevoerd door de dakdekkers."},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7e2d08947078792eb5449932","quote":"Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7e2d08947078792eb5449932","quote":"Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken."},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."}],"actor":{"text":"PC 124 employer whose workers perform the dangerous or height work listed in art. 22.","evidenceIds":["e3"]},"action":{"text":"Pays the listed percentage supplement on the regulation wage, only to the workers doing the listed work and only for the hours spent on it; the employer remains responsible for safety and the supplements do not compensate the danger.","evidenceIds":["e1","e2","e3","e11"]},"conditions":[{"text":"Examples: sewer and pipe work in narrow trenches at least 1.70 m deep 10%; demolition of unstable buildings 25%; building factory chimneys 40%; placing, removing and maintaining weather vanes 100%; shell work at height while standing directly in open space 10% (25-40 m) to 40% (80 m and higher); erecting and dismantling scaffolding more than 15 m in open space 25%.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10"]}],"exceptions":[{"text":"The supplements for scaffolding above 15 m and for gutter work on hanging ladders, platforms and scaffolds do not apply to work done by roofers.","evidenceIds":["e12"]},{"text":"Supplements of arts. 22 and 23 may be combined in some cases, but not for works listed in the same article, and the total may not exceed 50% of the normal wage (art. 24).","evidenceIds":["e13","e14"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e15","e16"]}],"quantities":[{"text":"Percentages from 10 to 100 of the regulation wage; cap of 50% of the normal wage when combining supplements.","evidenceIds":["e4","e7","e13"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-09c54faa235e00f8704646bc, p-99d3cf778c90849a909b091c and p-e778c38b2a904a9897916ce4 (art. 22); p-7e2d08947078792eb5449932 (art. 24) is context.","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement made generally binding. Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Only examples from the list are quoted; the full list (also the 25% for oil refineries and hot zones of nuclear plants, with a local interpretation procedure and a 15% floor) was read. The 2011 equivalents are lk-43fd402a and lk-ee114bef.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: binding force for 2009-2010 qualified. The royal decree of 20 September 2012 appears in the Official Gazette of 16 October 2012 (p-8c6138092bfe9397c4fe90dc). Under art. 32 of the Act of 5 December 1968 (p-0bdd4ed71d11f396d4bbc92d) a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so not before 16 October 2011; under art. 33 (p-6f9801d9ef90a1d85a94b6e4) the binding decree of a fixed-term agreement ceases to have effect when that term expires, and this agreement is fixed-term and ended on 31 December 2010 (art. 35, p-37b83310721b7986d222f4a6). General binding force for 2009-2010 is therefore doubtful, and 'made generally binding' in the source line and 'Applied from 1 January 2009 to 31 December 2010' in timing must be read with that limit. Whether and on what basis the agreement bound a given employer in 2009-2010 (for example as an ordinary agreement under arts. 19 and 26 of the Act, given that it was concluded only on 13 October 2011, or through the agreements of 21 June 2007 and 14 May 2009 it replaces) was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound. Same limit as in lk-f32cc4e9."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e16"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e16"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-17197679-8367-4b7a-9547-7dd4b539ba72

- inputSha256: `05b9e40ae9c36d245a222fc27ef43000f2f52a41c6ad73e82b2e346d7b2bb7c8`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-e227b65353987df4125534cd (context), pc124-training-employment-cao-2021-12-16/p-3402db1ee9ff81d19e6cb4bf (cited), pc124-training-employment-cao-2021-12-16/p-487f8fecee715df57b1bdb26 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17197679-8367-4b7a-9547-7dd4b539ba72","kind":"obligation","title":"PC 124 training CAO 2021 art. 52 (historical, 2021-2022): worker repays employer-paid competence certificate or VCA attestation cost on leaving voluntarily or being dismissed for serious cause within one year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"Indien de werkgever de kosten heeft"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"betaald voor het behalen van een certificaat van"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"verworven competenties of VCA-attest, dient de"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"arbeider deze kosten terug te betalen indien hij"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"tijdens het jaar na het behalen van het certificaat of"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"attest de onderneming vrijwillig verlaat of ontslagen"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"wordt wegens dringende redenen."},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 worker whose certificate of acquired competences or VCA attestation was paid for by the employer.","evidenceIds":["e1","e2","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The worker must repay those costs to the employer.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The worker leaves the company voluntarily, or is dismissed for serious cause (dringende redenen), during the year after obtaining the certificate or attestation.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Within one year after obtaining the certificate or attestation; agreement in force 1 September 2021 to 31 December 2022.","evidenceIds":["e5","e8"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e9","e10","e11","e12","e14","e15","e16"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-3402db1ee9ff81d19e6cb4bf (art. 52, Title III chapter 6 common provisions). Art. 53 (a training clause may be added under art. 22bis of the Employment Contracts Act of 3 July 1978) follows; it was read but is outside the package.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text is archived separately as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr.","Successor 2023 rule: existing proposition lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07 (art. 59 of the CAO of 26 June 2023). Whether a full or partial repayment is due, and how it interacts with the Wage Protection Act limits on deductions, is not stated in the text and was not checked.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, the certificate date and the employer-paid cost are the facts needed to show a possible repayment; Flie should not deduct anything automatically.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e13"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e13"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-19c1db3b-6189-4221-94b5-e61f5046f56e

- inputSha256: `8c186ae51e08c8ed9cdac5499efef527cfd230394a4d035e1a8533956d351336`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-da070d52527e8f0f112e3eb7 (context), pc124-training-employment-cao-2021-12-16/p-054a5e0c9242b579be43934f (cited), pc124-training-employment-cao-2021-12-16/p-cabef91df7cc445049761c0b (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-cao-2023-06-26-training-employment/p-9e70c505d1ebf27a9aeb4366 (cited), pc124-cao-2023-06-26-training-employment/p-56375bf9e2c1c74657e012ea (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-f1930fb10f29455c308e3452 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-296626c037ed8c1874779e40 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-4871786a48bdade4c227f496 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-0bf86f4b71cd13b9acd83447 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-5a0fc4c9de80002889a0f837 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-f382171b5dd06a4d658b1a6d (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-0cec7e6ea5293a74fbfb2751 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-31ae32217acf978e6150811a (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-841b83823a283ac2bbdc41f9 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19c1db3b-6189-4221-94b5-e61f5046f56e","kind":"obligation","title":"PC 124 training CAO 2021 art. 41 (historical, 2021-2022, with art. 75 survival for mentor tracks concluded in that period): employer keeps the master-mentor at the same workplace as the worker and replaces a mentor absent for six continuous weeks (Dutch text) or more than six weeks (French text), informing Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"De werkgever ziet erop toe dat de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"meester-mentor op dezelfde arbeidsplaats wordt"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"tewerkgesteld als de arbeider waarvoor hij instaat."},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"De werkgever moet de meester-mentor die"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"gedurende een aaneengesloten periode van zes"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"weken afwezig is, vervangen en Constructiv erover"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"Artikel 48, § 2 moet als volgt verbeterd wor-"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"riode van meer dan zes weken afwezig is"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-296626c037ed8c1874779e40","quote":"De werkgever moet de meester-mentor die gedurende een aaneengesloten periode van zes weken afwezig is, vervangen en Constructiv erover inlichten."},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-5a0fc4c9de80002889a0f837","quote":"(Convention enregistrée le 8 mars 2022 sous le numéro 170940/CO/124)"},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-31ae32217acf978e6150811a","quote":"L'employeur est tenu de remplacer le maître-mentor qui est absent de l'entreprise pendant une période continue de plus de six semaines et d'en informer Constructiv."},{"id":"e17","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e18","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e22","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"looptijd van de overeenkomsten die tijdens de in"},{"id":"e23","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"lid 1 vastgestelde geldigheidsperiode werden"},{"id":"e24","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e25","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."}],"actor":{"text":"PC 124 employer running a master-mentor track.","evidenceIds":["e1","e4"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022, and under art. 75 for the duration of master-mentor agreements concluded in that period): Ensures that the master-mentor works at the same workplace as the worker in his charge, and replaces a master-mentor who is absent for a continuous period of six weeks (Dutch text; the French text reads more than six weeks, see timing) and informs Constructiv.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e17"]},"timing":[{"text":"Replacement duty triggered by a continuous absence of six weeks (Dutch text, deposited and Gazette); the French text, deposited and Gazette, reads more than six weeks. The registry's erratum to the 2023 successor agreement corrected the equivalent Dutch art. 48 § 2 to 'meer dan zes weken', matching the French. Agreement in force 1 September 2021 to 31 December 2022.","evidenceIds":["e5","e6","e7","e8","e9","e14","e16"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. The French Gazette text reproduces the same agreement as annex 1 with the same registration. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e10","e11","e12","e13","e15","e19","e20","e21"]},{"text":"Art. 75, second paragraph: for master-mentor tracks concluded from 1 September 2021 to 31 December 2022 the agreement keeps its effect for the duration of the track, also after 31 December 2022.","evidenceIds":["e17","e22","e23","e24","e25"]}],"quantities":[{"text":"Six weeks of continuous absence (Dutch text) or more than six weeks of continuous absence (French text); both Gazette texts keep the difference, so the boundary is open.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-054a5e0c9242b579be43934f (art. 41).","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr) was read on 9 December 2026 for art. 41 only; it differs from the deposited French column editorially ('six semaines' for '6 semaines').","Language difference: the Dutch text says 'gedurende een aaneengesloten periode van zes weken afwezig', the French text 'pendant une période continue de plus de 6 semaines'. The threshold (six weeks or more than six weeks) is therefore ambiguous in this text; both readings are recorded. The registry's erratum printed on page 1 of the archived 2023 successor agreement (pc124-cao-2023-06-26-training-employment, 181689/CO/124) corrects the Dutch art. 48 § 2 of that agreement to 'meer dan zes weken', so the French reading was kept for the successor; whether the same applies to this 2021 text was not settled: both Gazette annexes of the royal decree of 7 October 2022 keep the difference (see the Gazette limitation below). Language difference in a historical text; documentation only.","Successor 2023 rule: existing proposition lk-980b24a1-2a8e-4202-8cee-cfe65f348610 (art. 48 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, planning could warn when a mentor and the mentored worker are planned on different sites, and absence records could show a mentor absent for more than six weeks (French reading; the Dutch reading is six weeks); the replacement and notice to Constructiv remain the employer's own steps.","Gazette annexes (evidence e14 and e16): annex 1 to the royal decree of 7 October 2022 reproduces the Dutch art. 41 with 'gedurende een aaneengesloten periode van zes weken', as in the deposited Dutch column, and the French annex 1 (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, passage p-31ae32217acf978e6150811a, read 9 December 2026) keeps 'pendant une période continue de plus de six semaines', as in the deposited French column. Both languages of the Official Gazette therefore keep the difference; the publication does not settle it. The French Gazette text writes 'maîtrementor' without a hyphen in the first sentence; quotes keep it. The difference stays documentation only (row 32 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d).","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Reading note: art. 41 holds two duties of the same employer (same workplace; replacement and notice after an absence). One article and one actor, so the record is kept as one historical proposition; if the successor art. 48 proposition (lk-980b24a1-2a8e-4202-8cee-cfe65f348610) is split, this record can follow.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e18"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"UNKNOWN","note":"The agreement ended on 31 December 2022, so no new track could be concluded under it from 1 January 2023. For tracks concluded before, the rule continued for their duration (see transitional); the source gives no single end date."},"verifiedOn":"2026-12-24","transitional":[{"text":"Art. 75, second paragraph: the agreement keeps its effect for the duration of the agreements concluded from 1 September 2021 to 31 December 2022 under Title II and chapter 5 of Title III (master-mentor tracks). This rule therefore continued after 31 December 2022 for such a track, for its duration (12 months from the annex, art. 38 para. 1).","evidenceIds":["e17","e22","e23","e24","e25"]}]}}
```

## lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0

- inputSha256: `c89088f65c00aa7cc27a1d761e6dcbe7278537029c2c5c1b4d7220af31bc284b`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-951be539ae8cb7fcb2d451af (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0","kind":"obligation","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 34; expired): employer bears the cost of the tachograph driver card; worker repays a pro rata part if leaving within 5 years or dismissed for serious cause","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12ed61cf2ec46070a1b14e99","quote":"De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12ed61cf2ec46070a1b14e99","quote":"Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."}],"actor":{"text":"PC 124 employer of a worker who needs a personal tachograph driver card.","evidenceIds":["e1"]},"action":{"text":"Bears the cost of the personal card for using the tachograph.","evidenceIds":["e1"]},"exceptions":[{"text":"If the worker leaves the undertaking within 5 years or is dismissed for serious cause, the worker repays part of the cost pro rata temporis.","evidenceIds":["e2"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Repayment window of 5 years, pro rata temporis.","evidenceIds":["e2"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-12ed61cf2ec46070a1b14e99 (art. 34).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement made generally binding. Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-45a78abf. Art. 33 (cost of medical screening of drivers borne by the employer, p-951be539ae8cb7fcb2d451af) is outside the package and not proposed.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: binding force for 2009-2010 qualified. The royal decree of 20 September 2012 appears in the Official Gazette of 16 October 2012 (p-8c6138092bfe9397c4fe90dc). Under art. 32 of the Act of 5 December 1968 (p-0bdd4ed71d11f396d4bbc92d) a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so not before 16 October 2011; under art. 33 (p-6f9801d9ef90a1d85a94b6e4) the binding decree of a fixed-term agreement ceases to have effect when that term expires, and this agreement is fixed-term and ended on 31 December 2010 (art. 35, p-37b83310721b7986d222f4a6). General binding force for 2009-2010 is therefore doubtful, and 'made generally binding' in the source line and 'Applied from 1 January 2009 to 31 December 2010' in timing must be read with that limit. Whether and on what basis the agreement bound a given employer in 2009-2010 (for example as an ordinary agreement under arts. 19 and 26 of the Act, given that it was concluded only on 13 October 2011, or through the agreements of 21 June 2007 and 14 May 2009 it replaces) was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound. Same limit as in lk-f32cc4e9.","LR5 improvement 2026-12-15: language of the repayment exception. Only the Dutch text of this 2009-2010 agreement is archived; its French text was not read. In the successor rule, art. 7 of 123026/CO/124 (p-3874b65e820b4486bed8247a), the French says 'quitte volontairement l'entreprise' (leaves voluntarily) while the Dutch says 'de onderneming verlaat' (leaves the undertaking); see lk-45a78abf and row 66 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d. Whether an ordinary dismissal by the employer triggered repayment under this agreement is therefore not settled and stays unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e4"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e4"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-22b3506c-875f-4360-bc2d-943a2526e9ad

- inputSha256: `00b7c71b533e86cf77dc6404cb3a01025a2d028cf59a05e50773ece80f162fcf`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-054a5e0c9242b579be43934f (context), pc124-training-employment-cao-2021-12-16/p-cabef91df7cc445049761c0b (cited), pc124-training-employment-cao-2021-12-16/p-9694f4efcf23882c2452d92a (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22b3506c-875f-4360-bc2d-943a2526e9ad","kind":"deadline","title":"PC 124 training CAO 2021 art. 42 § 1 (historical, 2021-2022): annex to the employment contract for the master-mentor track drawn up within 30 days of the start and signed by employer, worker and Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-cabef91df7cc445049761c0b","quote":"Ten laatste binnen de 30 dagen"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-cabef91df7cc445049761c0b","quote":"vanaf het begin van het mentortraject wordt een"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-cabef91df7cc445049761c0b","quote":"bijlage bij de arbeidsovereenkomst opgemaakt."},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-cabef91df7cc445049761c0b","quote":"Deze bijlage wordt door de werkgever, de arbeider"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-cabef91df7cc445049761c0b","quote":"en Constructiv ondertekend."},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e7","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e16","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"looptijd van de overeenkomsten die tijdens de in"},{"id":"e17","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"lid 1 vastgestelde geldigheidsperiode werden"},{"id":"e18","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e19","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."}],"actor":{"text":"PC 124 employer and worker entering a master-mentor track, with Constructiv.","evidenceIds":["e4","e5"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): An annex to the employment contract is drawn up and signed by the employer, the worker and Constructiv.","evidenceIds":["e3","e4","e5"]},"timing":[{"text":"At the latest within 30 days from the start of the mentor track; the 12-month track runs from the conclusion of this annex (art. 38 § 1).","evidenceIds":["e1","e2"]},{"text":"Agreement in force 1 September 2021 to 31 December 2022; annexes concluded in that period keep their effect for their term (art. 75).","evidenceIds":["e6"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]},{"text":"Art. 75, second paragraph: for master-mentor tracks concluded from 1 September 2021 to 31 December 2022 the agreement keeps its effect for the duration of the track, also after 31 December 2022.","evidenceIds":["e15","e16","e17","e18","e19"]}],"quantities":[{"text":"30 days.","evidenceIds":["e1"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-cabef91df7cc445049761c0b (art. 42 § 1). Art. 42 § 2 (minimum content: identities of employer, worker and master-mentor; in-company training programme under art. 46) was read in the original layout and is not separately proposed.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 42 § 1 and art. 75.","Successor 2023 rule: existing proposition lk-37d86984-9c5d-49f4-96f7-635737d0743f (art. 49 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, a document deadline 30 days after a track start could be shown to the office; Flie does not sign or file the annex.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e11, e12, e13): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e14"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e14"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24","transitional":[{"text":"Art. 75, second paragraph: the agreement keeps its effect for the duration of the agreements concluded from 1 September 2021 to 31 December 2022 under Title II and chapter 5 of Title III (master-mentor tracks). An annex concluded in that period keeps its effect for the duration of the track; the duty to draw up an annex itself concerns tracks that start under this agreement.","evidenceIds":["e15","e16","e17","e18","e19"]}]}}
```

## lk-2903c68b-2155-4ba4-aff8-0c869f27bea8

- inputSha256: `e72ff353d772887d4e5a4ac4a0cc1f6cb035746d302a67c832d8e1cb980182e1`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-3a94af6f4ab2c861f5080f96 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-84c5a5a3a45687a4ec160e66 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2903c68b-2155-4ba4-aff8-0c869f27bea8","kind":"reference","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 3; expired): dredging workers and ready-mix concrete plant workers covered by separate supplementary agreements","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 workers on board dredging equipment, workers employed on the dump after the dikes are built, and workers of ready-mix concrete plants supplying third parties.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Certain working conditions of these groups are governed by separate supplementary agreements; the general 2009-2010 agreement applies to cases not covered by them.","evidenceIds":["e1","e3","e4"]},"exceptions":[{"text":"Workers preparing the dump and raising the dikes are not within the dredging supplementary agreement.","evidenceIds":["e2"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e5","e6"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-3a94af6f4ab2c861f5080f96 (art. 3).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-b2ec4db5. The FOD WASO minimum-wage page for PC 124 (pc124-minimum-wages-2026) still states that these groups' wages are regulated in other agreements; see lk-cdf16042.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Whether the agreement reached other PC 124 employers for 2009-2010 on another basis, for example art. 26 of the Act of 5 December 1968, was not analysed and stays unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e6"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e6"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-2a2135ab-95dd-433b-9218-856ea3d5789a

- inputSha256: `feb39f066d95279299f0ad6dd984df2e4d2ddc96431c97c004972f5ebe11c936`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-84cc046cd1651c18646e7a28 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-027d85355172236bd79669ab (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-978ae49e5d7864012357cd6b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-17d8709ab9f8c7cc0a4eb835 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1faa9c33028c2e0ef7d9d32d (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-c5eb559f06afd76bed146dd6 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ebbbbf60f47739c35d6b29ac (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12d5efe218a700c3a7f6f7d9 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1f818e33ccb88efcb4e78851 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2a2135ab-95dd-433b-9218-856ea3d5789a","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 30 § 5; expired): mobility allowance per kilometre for all kilometres once the 10 km minimum is reached (train EUR 0.0744, from 1 July 2009 EUR 0.0818; own means by distance band), and EUR 0.1076 (0.1237 from 1 July 2009) per km for workers driving colleagues","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0744 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 juli 2009 wordt dit bedrag verhoogd tot 0,0818 EUR."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"0 tot 59 km 0,0441 EUR 0,0485 EUR"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"260 km en meer 0,0618 EUR 0,0680 EUR"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Deze is gelijk aan 0,1076 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 juli 2009 wordt dit laatste bedrag verhoogd tot 0,1237 EUR per werkelijk afgelegde kilometer."},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-1faa9c33028c2e0ef7d9d32d","quote":"Werkelijke totale afstand per dag* Bedrag per week Passagier Bestuurder"},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e19","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer of blue-collar workers who reach the minimum distance of § 3 (the employer owes no contributions where the real total distance per day is less than 10 km).","evidenceIds":["e1","e13"]},"action":{"text":"Pays a mobility allowance for all kilometres actually travelled: train travellers a daily amount per kilometre on the train ticket; own-means travellers a base amount per kilometre set by the real total daily distance band, multiplied by the total kilometres. Workers who travel in a vehicle provided by the employer receive the mobility allowance over the whole journey (§ 2); scale B has separate passenger and driver columns.","evidenceIds":["e1","e2","e3","e4","e5","e14","e10"]},"conditions":[{"text":"A worker who transports staff to and from the workplace outside working hours in an employer-provided vehicle receives instead a corrected mobility allowance per kilometre from the first kilometre (shown as the driver column of scale B); if travel time per trip exceeds 2 hours there are two drivers.","evidenceIds":["e6","e7","e8","e10"]}],"exceptions":[{"text":"Existing expense allowances that are at least equivalent remain in force. The sentence directly follows the drivers' corrected mobility allowance in the same paragraph; whether it preserves only existing equivalent allowances for those drivers or existing allowances in place of the mobility allowance generally is not settled by the text.","evidenceIds":["e9","e6"]},{"text":"The corrected allowance of a worker who drives colleagues is set per kilometre actually travelled 'from the first kilometre' (vanaf de eerste kilometer), while § 3 exempts the employer when the real total distance is less than 10 km a day. How the two relate for a driver below 10 km is not settled by the text.","evidenceIds":["e7","e13"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010, with rate changes on 1 July 2009.","evidenceIds":["e2","e11","e12"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21"]}],"quantities":[{"text":"Train: EUR 0.0744/km, EUR 0.0818/km from 1 July 2009. Own means: EUR 0.0441/km (0-59 km) up to EUR 0.0618/km (260 km and more) from 1 January 2009; EUR 0.0485 to 0.0680 from 1 July 2009. Driver: EUR 0.1076/km, EUR 0.1237/km from 1 July 2009.","evidenceIds":["e2","e4","e5","e7"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-027d85355172236bd79669ab (art. 30 § 5).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Research package rq-03467fbd22bc688ce510bbbab990c83e (batch P1-041). p-1faa9c33028c2e0ef7d9d32d (annex 2 heading) is cited for the passenger and driver columns.","Intermediate distance bands (60-77, 78-103, 104-129, 130-155, 156-207, 208-259 km) were read but not all quoted. The 2011 equivalents are lk-fe18a541 and lk-aeab4141.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the 10 km minimum is now quoted from § 3 (p-12d5efe218a700c3a7f6f7d9, e13), to which § 5 refers ('de minimumafstand bepaald in § 3, laatste lid'); in the archived text the 10 km sentence is the penultimate paragraph of § 3 and the last one is the train exception, so 'laatste lid' is read as referring to the 10 km threshold. Workers carried in an employer-provided vehicle (mobility allowance over the whole journey, § 2, e14) were added to the action. The reach of the saving clause for existing equivalent allowances is now stated as not settled by the text.","LR5 improvement 2026-12-11: added the binding-status timing entry (e15, e16, e17, e18, e19, e20, e21) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e12"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e12"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-2d23fe78-1ae2-4d27-b4f4-3738baead418

- inputSha256: `23e70b0c93d31bd0f382f17d111dc39e6bdb03fa7827461c1c2d83056fa10ba0`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-17241c4631c28f49475dd3f6 (context), pc124-training-employment-cao-2021-12-16/p-7f7747f87da9b471522389b4 (cited), pc124-training-employment-cao-2021-12-16/p-8fab9266d2f37d46d4061b51 (context), pc124-training-employment-cao-2021-12-16/p-7dfb87f66e82bfde4e6bc596 (context), pc124-training-employment-cao-2021-12-16/p-44bc9a532521fa46c0273ac3 (cited), pc124-training-employment-cao-2021-12-16/p-e6ec923666cf5e909b3a7840 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2d23fe78-1ae2-4d27-b4f4-3738baead418","kind":"obligation","title":"PC 124 training CAO 2021 art. 32 §§ 1 and 3 (historical, 2021-2022): sector support for weekday training only for training by a structurally recognised centre of the listed public and sector partners, or by another centre recognised by Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"Artikel 32. § 1. Om in aanmerking te komen voor"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"30 en 31 van deze overeenkomst voorzien, moet de"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"beroepsopleiding worden georganiseerd door een"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"opleidingscentrum dat over een structurele"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"partners valt: VDAB, Forem, Bruxelles-Formation,"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"Arbeitsamt, BRC Bouw, IFAPME, SYNTRA,"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"EFPME, IAWM, Confederatie Bouw, Bouwunie en"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-44bc9a532521fa46c0273ac3","quote":"1 worden bedoeld, kent Constructiv de sectorale"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-44bc9a532521fa46c0273ac3","quote":"tussenkomst toe als het centrum beschikt over een"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e18","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 employer seeking the sector interventions for weekday training under arts. 30 and 31.","evidenceIds":["e1","e2"]},"action":{"text":"Must have the vocational training organised by a training centre with structural sector recognition that falls under one of the listed public and sector partners.","evidenceIds":["e3","e4","e5","e6","e7"]},"conditions":[{"text":"Listed partners: VDAB, Forem, Bruxelles-Formation, Arbeitsamt, BRC Bouw, IFAPME, SYNTRA, EFPME, IAWM, Confederatie Bouw, Bouwunie and FEMA.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Art. 32 § 3 (context): training by another centre also qualifies if the centre has (or has obtained) a recognition granted by Constructiv.","evidenceIds":["e8","e9"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e10"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-7f7747f87da9b471522389b4, art. 32 § 1; § 3 (p-44bc9a532521fa46c0273ac3) is context).","'FEMA' is on the next extracted line of the same passage and is not quoted. Art. 32 § 2 (context, not cited) extends the reimbursement-subrogation system to in-company training hours eligible for a regional intervention, with the same exclusion of employers in debt to Constructiv.","Condition for sector money only; it does not restrict which training an employer may organise.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 32 §§ 1 and 3.","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e15, e16, e17): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e18"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e18"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4

- inputSha256: `ae3070a4406d0cab7ab4beb8aff1ad7539e5fbf79b9dd1f4c0b80146e93f7016`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-de3b9b5f9c91bed4f2911e1b (context), pc124-training-employment-cao-2021-12-16/p-f13288f8beaabddfc8a2ddc3 (cited), pc124-training-employment-cao-2021-12-16/p-d4e80f620d18249fd0cbd841 (context), pc124-training-employment-cao-2021-12-16/p-dcd28753feee47b36bf29cc4 (context), pc124-training-employment-cao-2021-12-16/p-16097ccd07911e2f09efefd0 (cited), pc124-training-employment-cao-2021-12-16/p-f6266986032ed9b460f95ccf (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4","kind":"threshold","title":"PC 124 training CAO 2021 art. 21 (historical, 2021-2022): sector-funded weekday training capped at 140 hours per worker per year (1 September-31 August)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f13288f8beaabddfc8a2ddc3","quote":"Artikel 21. Het geheel van opleidingsprogramma's,"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f13288f8beaabddfc8a2ddc3","quote":"waarvoor een sectorale financiering wordt"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f13288f8beaabddfc8a2ddc3","quote":"van 140 uur per werknemer en per jaar. Het jaar"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f13288f8beaabddfc8a2ddc3","quote":"loopt van 1 september tot 31 augustus van het"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-16097ccd07911e2f09efefd0","quote":"minimaal4 uur en maximaal140 uur."},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e7","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 employer requesting sector funding for weekday training programmes in its training plan.","evidenceIds":["e1","e2"]},"action":{"text":"The training programmes for which sector funding is requested may not exceed 140 hours per worker per year.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Context (art. 20 § 2): each programme in the company training plan lasts at least 4 and at most 140 hours.","evidenceIds":["e5"]}],"timing":[{"text":"The year runs from 1 September to 31 August of the following calendar year.","evidenceIds":["e4"]},{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e6"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]}],"quantities":[{"text":"Maximum 140 hours per worker per training year.","evidenceIds":["e3"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-f13288f8beaabddfc8a2ddc3, art. 21; art. 20 § 2 (p-16097ccd07911e2f09efefd0) is context).","The cap limits sector funding requests, not the training hours an employer may organise at its own cost. Training hours are paid as normal wage by the employer (art. 29, context, not cited).","For Flie: a per-worker counter of sector-funded training hours per 1 September-31 August year would be needed to warn before the cap; not an application rule.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on arts. 20 § 2 and 21.","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-47888a71-8740-498c-8e8b-e25fb4cfd131 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e11, e12, e13): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e14"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e14"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-336aed9e-f962-4e2c-999a-349d58774457

- inputSha256: `7c9d00bf94518fd59b1c03e5612bece06806baa55af9cf60f7f75b96ca15c92e`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-8cfdaa60b914490ed133fda5 (context), pc124-training-employment-cao-2021-12-16/p-7d04da4d86608d92cf6b479c (cited), pc124-training-employment-cao-2021-12-16/p-4142a0de03cd6a59fdde64a0 (cited), pc124-training-employment-cao-2021-12-16/p-da070d52527e8f0f112e3eb7 (cited), pc124-training-employment-cao-2021-12-16/p-054a5e0c9242b579be43934f (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-3f063159390d374f01cede65 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-98a63e2446dcdc5d3c23560d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-9d95da548d804d174a369613 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-336aed9e-f962-4e2c-999a-349d58774457","kind":"obligation","title":"PC 124 training CAO 2021 arts. 39-40 (historical, 2021-2022): master-mentor must be a qualified worker with 8 hours of Constructiv-recognised pedagogical training, a validation title or a teaching diploma, and must organise the worker's training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"begeleiding, de opvolging en de opleiding van de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"arbeider van de onderneming die als meester-"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"De geschoolde arbeider moet een door Constructiv"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"erkende pedagogische opleiding van een minimale"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"duur van 8 uur hebben gevolgd of een"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"ervaringsbewijs of een pedagogisch diploma"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-da070d52527e8f0f112e3eb7","quote":"De meester-mentor is verplicht alle"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-da070d52527e8f0f112e3eb7","quote":"praktische en theoretische opleiding van de"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-4142a0de03cd6a59fdde64a0","quote":"functie van meester-mentor op zich nemen ingeval:"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-98a63e2446dcdc5d3c23560d","quote":"De verantwoordelijkheid voor de begeleiding, de opvolging en de opleiding van de arbeider wordt toevertrouw aan een geschoolde arbeider van de onderneming"},{"id":"e19","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e20","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e21","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"looptijd van de overeenkomsten die tijdens de in"},{"id":"e22","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"lid 1 vastgestelde geldigheidsperiode werden"},{"id":"e23","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e24","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."}],"actor":{"text":"The master-mentor: a qualified worker of the PC 124 company responsible for guiding, following up and training a worker in the master-mentor track.","evidenceIds":["e1","e2","e3","e18"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The master-mentor must have followed a pedagogical training of at least 8 hours recognised by Constructiv, or hold an experience certificate (validation of competences) or a teaching diploma, and must take all initiatives needed for the practical and theoretical training of the worker in his charge.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},"exceptions":[{"text":"The employer himself may act as master-mentor, if he meets the same conditions, where the company has no qualified worker meeting them or willing to take the role, or where the young worker is the company's first employee (art. 39 § 2, read from the original layout; the quote only shows the opening words).","evidenceIds":["e9"]}],"timing":[{"text":"Agreement in force 1 September 2021 to 31 December 2022 (art. 75).","evidenceIds":["e10"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]},{"text":"Art. 75, second paragraph: for master-mentor tracks concluded from 1 September 2021 to 31 December 2022 the agreement keeps its effect for the duration of the track, also after 31 December 2022.","evidenceIds":["e20","e21","e22","e23","e24"]}],"quantities":[{"text":"Pedagogical training of at least 8 hours.","evidenceIds":["e5"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Assigned passages p-7d04da4d86608d92cf6b479c (art. 39 § 1) and p-da070d52527e8f0f112e3eb7 (art. 40). Art. 39 § 2 (p-4142a0de03cd6a59fdde64a0) is context outside the package; its list of cases was read in pdftotext -layout output of the original PDF.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on arts. 39 § 1 and 40.","Extraction caveat: one line of art. 39 § 1 is garbled in the extraction (PDF page 15, line 56); the requirement that the mentor be a qualified worker ('geschoolde arbeider') is read from the following lines and the pdftotext layout output. The Gazette texts resolve it: the Dutch annex 1 of the binding royal decree reads 'wordt toevertrouw aan een geschoolde arbeider van de onderneming' (p-98a63e2446dcdc5d3c23560d, e18) and the French text 'est confiée à un ouvrier qualifié de l'entreprise' (p-b5037c94dde0c227edba13c9 of the French source, not quoted because the extraction damages the accented letters).","Successor 2023 rules: existing propositions lk-c31dec2d-91cf-478a-9747-2b3d679f0e55 (art. 47) and lk-980b24a1-2a8e-4202-8cee-cfe65f348610 (art. 48) of the CAO of 26 June 2023.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, a mentor's qualification (8-hour course, validation title or diploma) is a training record that could be stored with the worker; Flie should not decide eligibility.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e15, e16, e17): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read; art. 39 § 1 is now also quoted from the Dutch Gazette annex (e18), which resolves the garbled line."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e19"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"UNKNOWN","note":"The agreement ended on 31 December 2022, so no new track could be concluded under it from 1 January 2023. For tracks concluded before, the rule continued for their duration (see transitional); the source gives no single end date."},"verifiedOn":"2026-12-24","transitional":[{"text":"Art. 75, second paragraph: the agreement keeps its effect for the duration of the agreements concluded from 1 September 2021 to 31 December 2022 under Title II and chapter 5 of Title III (master-mentor tracks). This rule therefore continued after 31 December 2022 for such a track, for its duration (12 months from the annex, art. 38 para. 1).","evidenceIds":["e20","e21","e22","e23","e24"]}]}}
```

## lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6

- inputSha256: `9aaa3bf52d63721e028fd6b865b3a793c788214c44cb1cb6704a9afad5f206e9`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-e778c38b2a904a9897916ce4 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ec7249aec97e19f7e38d8404 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8140ed3b1b7fad253d73b878 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7064d8d68c5cadf4162bd44f (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7e2d08947078792eb5449932 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 23 B; expired): supplements for arduous work (4 to 50 percent) and compressed-air work (50 to 300 percent with shift limits); employer supplies boots or waders","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ec7249aec97e19f7e38d8404","quote":"zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"Werkzaamheden van arbeiders belast met werken van effectieve dakbedekking . . . . . 4"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"Het hanteren van de betonbreker, het mechanische heiblok of de pneumatische hamer . . . . . 10"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"Bedienen van een pneumatische boorhamer of betonbreker van minstens 15 kilo . . . . . 15"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"Bestratingwerken . . . . . 10"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"- binnen . . . . . 50"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"0 tot 1.250 g/cm2 . . . . . 50"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"2.501 tot 3.000 g/cm2 . . . . . 300"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7064d8d68c5cadf4162bd44f","quote":"0 tot 1.250 g/cm2 : 3 ploegen van 8 uur"},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7064d8d68c5cadf4162bd44f","quote":"2.501 tot 3.000 g/cm2 : 8 ploegen van 3 uur"},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7064d8d68c5cadf4162bd44f","quote":"Voor de werken waarbij men zich bedient van botten of dijlaarzen, moeten deze door de werkgever verschaft worden."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."}],"actor":{"text":"PC 124 employer whose workers perform the arduous or troublesome work listed in art. 23 B, including work in compressed air.","evidenceIds":["e2","e7"]},"action":{"text":"Pays the listed percentage supplement only for the time spent on that work; for compressed-air work, organises the shifts per pressure band; supplies boots or waders where the work requires them.","evidenceIds":["e1","e9","e10","e11"]},"conditions":[{"text":"Examples: effective roofing 4%; concrete breaker, mechanical pile driver or pneumatic hammer 10%; pneumatic drill or breaker of at least 15 kg 15%; paving 10%; thermal lance indoors 50%. Compressed air: 50% (0-1,250 g/cm2) up to 300% (2,501-3,000 g/cm2).","evidenceIds":["e2","e3","e4","e5","e6","e7","e8"]},{"text":"Compressed-air shifts: 3 shifts of 8 hours at 0-1,250 g/cm2 up to 8 shifts of 3 hours at 2,501-3,000 g/cm2.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e12","e13"]}],"quantities":[{"text":"Supplements 4% to 300%; shift lengths 8 to 3 hours by pressure band.","evidenceIds":["e2","e8","e9","e10"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-8140ed3b1b7fad253d73b878 and p-7064d8d68c5cadf4162bd44f (art. 23 B); p-ec7249aec97e19f7e38d8404 (art. 23 A) is context.","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement made generally binding. Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Art. 23 A (unhealthy work, 10-100%) was read as context and is not proposed. The 50% cap on combined supplements (art. 24) is in the art. 22 proposition. The 2011 equivalent is lk-4126323b. Compressed-air work is also governed by welfare-at-work law, not checked here.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: binding force for 2009-2010 qualified. The royal decree of 20 September 2012 appears in the Official Gazette of 16 October 2012 (p-8c6138092bfe9397c4fe90dc). Under art. 32 of the Act of 5 December 1968 (p-0bdd4ed71d11f396d4bbc92d) a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so not before 16 October 2011; under art. 33 (p-6f9801d9ef90a1d85a94b6e4) the binding decree of a fixed-term agreement ceases to have effect when that term expires, and this agreement is fixed-term and ended on 31 December 2010 (art. 35, p-37b83310721b7986d222f4a6). General binding force for 2009-2010 is therefore doubtful, and 'made generally binding' in the source line and 'Applied from 1 January 2009 to 31 December 2010' in timing must be read with that limit. Whether and on what basis the agreement bound a given employer in 2009-2010 (for example as an ordinary agreement under arts. 19 and 26 of the Act, given that it was concluded only on 13 October 2011, or through the agreements of 21 June 2007 and 14 May 2009 it replaces) was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound. Same limit as in lk-f32cc4e9."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e13"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e13"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b

- inputSha256: `ecfc6b8868b0b122fe769313dd1bc6a1dd879f24ef4cb55a54dbdb9bf4615e95`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-f48cc3b9071087234b4a5cfb (context), pc124-training-employment-cao-2021-12-16/p-97cf4ef9bf02cb59cfaae34f (cited), pc124-training-employment-cao-2021-12-16/p-ef9f186acb43d7a2ccb549b3 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-8220d9e19788b00445e04ddd (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-72f270dfdf7203208cea3a5e (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-a77e2baf103be1ce379f10a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b","kind":"financial","title":"PC 124 training CAO 2021 art. 48 (historical, 2021-2022): Constructiv premium of EUR 1,000 per year per master-mentor, paid at the earliest in the 13th month after the annex, pro rata on early departure, not cumulable with the risk-groups premium","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"middelen van Constructiv geniet de werkgever een"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"premie die jaarlijks 1000 euro per meester-mentor"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"die een bedrijfsinterne opleiding op zich heeft"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"in de loop van de 13de maand volgend op het"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"overeenkomst bedoelde bijlage. Deze premie is niet"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"cumuleerbaar met de door artikel27 van de cao van"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"risicogroepen bepaalde premie van € 1.000,00."},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"Bij voortijdig vertrek van de arbeider wordt het"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"van het aantal verstreken maanden van de"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"Artikel 48. Binnen de grenzen van de beschikbare"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e19","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-72f270dfdf7203208cea3a5e","quote":"afgesloten wordt tussen 1 januari 2021 en 31 december 2022, geniet de werkgever van een premie van 1 000,00 EUR per jonge arbeider"},{"id":"e20","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-72f270dfdf7203208cea3a5e","quote":"Deze premie wordt ten vroegste betaald in de loop van de 7de maand"},{"id":"e21","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e22","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e23","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"looptijd van de overeenkomsten die tijdens de in"},{"id":"e24","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"lid 1 vastgestelde geldigheidsperiode werden"},{"id":"e25","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e26","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."}],"actor":{"text":"PC 124 employer with a master-mentor who has provided in-company training.","evidenceIds":["e1","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The employer receives from Constructiv a premium of EUR 1,000 per year per master-mentor who has provided in-company training.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Within the limits of Constructiv's available resources.","evidenceIds":["e10","e1"]}],"exceptions":[{"text":"Not cumulable with the EUR 1,000 premium of art. 27 of the CAO of 16 December 2021 on sustainable integration, reintegration and training of risk groups: the premium for the employer per young worker meeting art. 13 of that agreement whose art. 12 contract is concluded between 1 January 2021 and 31 December 2022, paid at the earliest in the 7th month.","evidenceIds":["e5","e6","e7","e19","e20"]},{"text":"If the worker leaves early, the annual premium is calculated on the number of elapsed months of the mentor period agreed in the art. 42 annex.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Paid at the earliest in the course of the 13th month after the conclusion of the art. 42 annex; agreement in force 1 September 2021 to 31 December 2022, annexes surviving under art. 75.","evidenceIds":["e4","e11"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e12","e13","e14","e15","e16","e17","e18"]},{"text":"Art. 75, second paragraph: for master-mentor tracks concluded from 1 September 2021 to 31 December 2022 the agreement keeps its effect for the duration of the track, also after 31 December 2022.","evidenceIds":["e22","e23","e24","e25","e26"]}],"quantities":[{"text":"EUR 1,000 per year per master-mentor; pro rata by elapsed months on early departure.","evidenceIds":["e2","e9"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-97cf4ef9bf02cb59cfaae34f (art. 48).","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 48.","The CAO of 16 December 2021 on risk groups (169183/CO/124) is archived as pc124-cao-2021-12-16-risk-groups (deposited text) and with its binding royal decree of 1 May 2022 (pc124-risk-groups-binding-royal-decree-2022-05-01); its art. 27 (p-72f270dfdf7203208cea3a5e, quoted in e19 and e20) grants the employer EUR 1,000 per young worker meeting art. 13 where the art. 12 contract is concluded between 1 January 2021 and 31 December 2022, paid at the earliest in the course of the 7th month.","Successor 2023 rule: existing proposition lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4 (art. 55 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, the premium is an employer receivable from Constructiv; the track start date and early departure date are the facts that drive it.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e16, e17, e18): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read; the risk-groups premium of art. 27 of 169183/CO/124 is now read and quoted (e19, e20) instead of being recorded as not archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e21"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"UNKNOWN","note":"The agreement ended on 31 December 2022, so no new track could be concluded under it from 1 January 2023. For tracks concluded before, the rule continued for their duration (see transitional); the source gives no single end date."},"verifiedOn":"2026-12-24","transitional":[{"text":"Art. 75, second paragraph: the agreement keeps its effect for the duration of the agreements concluded from 1 September 2021 to 31 December 2022 under Title II and chapter 5 of Title III (master-mentor tracks). The premium for such a track is therefore still governed by this agreement when it falls due after 31 December 2022 (at the earliest in the 13th month after the annex).","evidenceIds":["e22","e23","e24","e25","e26"]}]}}
```

## lk-51c6054a-1ade-4048-b70d-b61128cc1b66

- inputSha256: `efab0d6098674416b89d6ea8b8408e78a028444dc1e2606478450650509bcccb`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-07d30d3877be51d2c053ee34 (context), pc124-training-employment-cao-2021-12-16/p-a39785f9b7637e4b03f8009e (cited), pc124-training-employment-cao-2021-12-16/p-471f9886df5d2ccab04cbb5d (cited), pc124-training-employment-cao-2021-12-16/p-8cfdaa60b914490ed133fda5 (cited), pc124-training-employment-cao-2021-12-16/p-7d04da4d86608d92cf6b479c (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-4dd1950edb2ecf2a1ca7dbe3 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-1e267c82eba7f15ff45852ea (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-39af250876e80decda994766 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-76a41a3a7130d26b0509b0a1 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-837a39978a7c5635efc4e7da (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-employment-cao-2021-12-16/p-dcd28753feee47b36bf29cc4 (context), pc124-training-employment-cao-2021-12-16/p-16097ccd07911e2f09efefd0 (cited), pc124-training-employment-cao-2021-12-16/p-f6266986032ed9b460f95ccf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-51c6054a-1ade-4048-b70d-b61128cc1b66","kind":"definition","title":"PC 124 training CAO 2021 arts. 37-38 (historical, 2021-2022): master-mentor track applies by agreement to workers who join, change or develop their trade (the full-time open-ended contract condition was struck retroactively from 1 September 2021 by the binding amending CAO of 12 May 2022), runs 12 months and needs at least 80 hours of in-company training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"instemming van de partijen, van toepassing op de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"die bij het bedrijf komen werken of die, op verzoek"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"van de werkgever, van beroep veranderen of van"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"beroep. Deze arbeiders moeten met een voltijdse"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"arbeidsovereenkomst voor onbepaalde duur"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-471f9886df5d2ccab04cbb5d","quote":"toepassing voor een periode van 12 maanden die"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-471f9886df5d2ccab04cbb5d","quote":"aanvangt bij de datum van het afsluiten van de"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-8cfdaa60b914490ed133fda5","quote":"opleidingsuren in de onderneming bepaald in het"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-8cfdaa60b914490ed133fda5","quote":"aantal moet een minimum van 80 uur bereiken over"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-8cfdaa60b914490ed133fda5","quote":"gegeven door een meester-mentor in het kader van"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-1e267c82eba7f15ff45852ea","quote":"Art. 3. Artikel 37 van de collectieve arbeidsovereenkomst van 16 december 2021 wordt vervangen door de volgende bepaling :"},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-1e267c82eba7f15ff45852ea","quote":"op de arbeiders die bij het bedrijf komen werken of die, op verzoek van de werkgever, van beroep veranderen of van wie het beroep evolueert of die wensen door te groeien naar een betere beheersing van hun beroep.\"."},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-39af250876e80decda994766","quote":"Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor bepaalde duur, treedt in werking op 1 september 2021 en eindigt op 31 december 2022."},{"id":"e19","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-4dd1950edb2ecf2a1ca7dbe3","quote":"(registratienummer : 170940/CO/124) te wijzigen."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e23","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-16097ccd07911e2f09efefd0","quote":"minimaal4 uur en maximaal140 uur."},{"id":"e24","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e25","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e26","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"looptijd van de overeenkomsten die tijdens de in"},{"id":"e27","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"lid 1 vastgestelde geldigheidsperiode werden"},{"id":"e28","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e29","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."}],"actor":{"text":"PC 124 employers and workers who join the company, change trade at the employer's request, whose trade evolves, or who want to grow towards better mastery of their trade.","evidenceIds":["e2","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The in-company training track with a master-mentor applies to them with the agreement of the parties; the track runs for 12 months from the date the annex to the employment contract is concluded, and the training programme sets the number of in-company training hours, which must reach at least 80 hours over those 12 months when the training is given by a master-mentor.","evidenceIds":["e1","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Participation requires the agreement of the parties.","evidenceIds":["e1"]}],"exceptions":[{"text":"As deposited (and as reproduced in annex 1 of the binding royal decree), art. 37 ended with the requirement that these workers be employed under a full-time employment contract of indefinite duration. The amending agreement of 12 May 2022 (174205/CO/124, annex 2 of the same royal decree) replaced art. 37 by a text without that sentence, in force from 1 September 2021, the start of the 2021 agreement; read together, the track had no contract-type condition in the binding text for the whole 2021-2022 period.","evidenceIds":["e4","e5","e16","e17","e18","e19"]}],"timing":[{"text":"12 months from the conclusion of the annex (art. 42); agreement in force 1 September 2021 to 31 December 2022, with annexes concluded in that period surviving (art. 75).","evidenceIds":["e6","e7","e11"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e12","e13","e14","e15","e20","e21","e22"]},{"text":"Art. 75, second paragraph: for master-mentor tracks concluded from 1 September 2021 to 31 December 2022 the agreement keeps its effect for the duration of the track, also after 31 December 2022.","evidenceIds":["e25","e26","e27","e28","e29"]}],"quantities":[{"text":"Track of 12 months; at least 80 hours of in-company training given by a master-mentor, by derogation from art. 20 § 2 (each programme in the company training plan lasts at least 4 and at most 140 hours).","evidenceIds":["e6","e9","e23"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Assigned passages p-a39785f9b7637e4b03f8009e (art. 37) and p-8cfdaa60b914490ed133fda5 (art. 38 § 2); art. 38 § 1 (p-471f9886df5d2ccab04cbb5d) is context outside the package. Art. 38 § 2 derogates from art. 20 § 2 (p-16097ccd07911e2f09efefd0, quoted in e23): each programme in the company training plan lasts at least 4 and at most 140 hours; for the master-mentor track the training programme sets the in-company hours instead, with at least 80 hours over the 12 months.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on arts. 37, 38 and 20 § 2 and the replacement art. 37 of annex 2.","Successor 2023 rule: existing proposition lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3 (art. 46 of the CAO of 26 June 2023: 12 months, at least 80 hours); the 2023 scope article for the track was not compared here.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, a mentor track is a training status attached to a worker; under the replaced art. 37 it is not limited to full-time open-ended contracts; in-company training hours would be tracked against the 80-hour minimum.","Correction of 9 December 2026: this proposition previously stated the full-time open-ended contract as a condition, from the deposited text; the binding royal decree of 7 October 2022 (pc124-training-cao-2021-binding-royal-decree-2022-10-07) also declares binding the amending agreement of 12 May 2022 that replaced art. 37 retroactively without it. Whether the 2023 successor (lk-09753673) keeps or drops the condition was not compared.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e20, e21, e22): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read; art. 20 § 2, from which art. 38 § 2 derogates, is now stated and quoted (e23)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e24"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"UNKNOWN","note":"The agreement ended on 31 December 2022, so no new track could be concluded under it from 1 January 2023. For tracks concluded before, the rule continued for their duration (see transitional); the source gives no single end date."},"verifiedOn":"2026-12-24","transitional":[{"text":"Art. 75, second paragraph: the agreement keeps its effect for the duration of the agreements concluded from 1 September 2021 to 31 December 2022 under Title II and chapter 5 of Title III (master-mentor tracks). This rule therefore continued after 31 December 2022 for such a track, for its duration (12 months from the annex, art. 38 para. 1).","evidenceIds":["e25","e26","e27","e28","e29"]}]}}
```

## lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8

- inputSha256: `28603923cf5f0f704e6ff132d68d3209f8d6fcbdd90f3040e57311d0f910ad92`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-44bc9a532521fa46c0273ac3 (context), pc124-training-employment-cao-2021-12-16/p-e6ec923666cf5e909b3a7840 (cited), pc124-training-employment-cao-2021-12-16/p-3370e2b03b034837c2aa3739 (cited), pc124-training-employment-cao-2021-12-16/p-f480da733cdbc1945baea741 (cited), pc124-training-employment-cao-2021-12-16/p-c6f0fe2586aaee893ca68cbc (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8","kind":"financial","title":"PC 124 training CAO 2021 art. 33 (historical, 2021-2022): winter training at the employer's initiative without first exhausting weekday-training rights; Constructiv refunds EUR 10 per hour, at most 160 hours per winter period","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6ec923666cf5e909b3a7840","quote":"Artikel 33. § 1. De werkgever die het initiatief neemt"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6ec923666cf5e909b3a7840","quote":"winteropleidingen, waarvan de uitvoering wordt"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6ec923666cf5e909b3a7840","quote":"toepassen zonder te moeten wachten tot de"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6ec923666cf5e909b3a7840","quote":"uitputting van het recht van de onderneming op de"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3370e2b03b034837c2aa3739","quote":"§ 2. De winteropleiding kan enkel worden"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3370e2b03b034837c2aa3739","quote":"georganiseerd door een opleidingscentrum dat over"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"§ 3. Constructiv neemt een deel van de kosten voor"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"betaalt aan de werkgever een forfaitair bedrag van"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"€ 10 per effectief gevolgd opleidingsuur terug, met"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"een maximum van 160 uur per winterperiode."},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"gratis door het opleidingscentrum wordt"},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"georganiseerd, zal Constructiv dit bedrag van € 10"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"Het opleidingscentrum moet op voorhand het"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e19","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employer that takes the initiative to use the winter-training scheme coordinated by Constructiv.","evidenceIds":["e1","e2"]},"action":{"text":"May apply the scheme without waiting until the company's weekday-training rights (chapter 2) are exhausted; Constructiv bears part of the training cost by refunding the employer a flat amount per hour actually followed.","evidenceIds":["e3","e4","e7","e8","e9"]},"conditions":[{"text":"Context (art. 33 § 2): winter training can only be organised by a centre with structural sector recognition under the listed partners.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"If the training centre provides the training free of charge, Constructiv pays the EUR 10 directly to the centre, which must send the training programme and cost structure in advance.","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e14"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e15","e16","e17","e18","e20","e21","e22"]}],"quantities":[{"text":"EUR 10 per hour actually followed, maximum 160 hours per winter period.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-e6ec923666cf5e909b3a7840 and p-f480da733cdbc1945baea741, art. 33 §§ 1 and 3; § 2 (p-3370e2b03b034837c2aa3739) is context).","The list of partners in art. 33 § 2 is partly garbled in the PDF text layer (page 13, bottom). 'Winter period' is not defined in the passages read. Winter training interacts with temporary unemployment for bad weather (allowances paid during scheduled winter training do not reduce the construction-allowance credit under later CAOs); that link was not researched for 2021-2022.","For Flie: winter-training hours per worker per winter period would be the counted quantity; the refund goes to the employer, not to the worker.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text is archived separately as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr.","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e19"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e19"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-72b6266c-dd27-41f2-ab5f-db19907c521e

- inputSha256: `ea75e98e2eb9aed36a4d5d4a5a31857fbd266bf92516a868ccded394bf2cf154`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-ad1aa5a00544f4043f15c72d (context), pc124-training-employment-cao-2021-12-16/p-1545778ab61106865117c066 (cited), pc124-training-employment-cao-2021-12-16/p-bf0463d41abfed834c083a36 (context), pc124-training-employment-cao-2021-12-16/p-d4e83977ae0cf4c963569d58 (context), pc124-training-employment-cao-2021-12-16/p-0c8636933c496f96385c8696 (cited), pc124-training-employment-cao-2021-12-16/p-ab3d13a4ed9a1ff9bfc35116 (context), pc124-training-employment-cao-2021-12-16/p-95db7a1671508ce653c0b498 (cited), pc124-training-employment-cao-2021-12-16/p-0613d01be4c6951ec818f51c (context), pc124-training-employment-cao-2021-12-16/p-403ab7e8ec6d66c1fd6a6116 (context), pc124-training-employment-cao-2021-12-16/p-d34e974b62911e2f818487f1 (cited), pc124-training-employment-cao-2021-12-16/p-e6a9334d45901d53efca8c5e (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72b6266c-dd27-41f2-ab5f-db19907c521e","kind":"exception","title":"PC 124 training CAO 2021 art. 55 § 3 (historical, 2021-2022): sector weekday-training intervention and paid-educational-leave advance (arts. 30-31) not cumulable with the sector employment or training premiums","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"bedoelde voordelen mogen niet worden"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"gecumuleerd met de premies die werden"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"§ 3. De bij artikels 30 en 31 van deze overeenkomst"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-0c8636933c496f96385c8696","quote":"arbeidsovereenkomst regelt de toekenning van te-"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-95db7a1671508ce653c0b498","quote":"Constructiv aan de bij artikel 1 bedoelde"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d34e974b62911e2f818487f1","quote":"regeling betaald educatief verlof georganiseerd"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 employer applying for sector training support from Constructiv.","evidenceIds":["e5"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The advantages of art. 30 (Constructiv's flat-rate intervention in weekday-training costs) and art. 31 (training recognised for paid educational leave, with the sector 'reimbursement-subrogation' scheme) may not be cumulated with the employment or training premiums set by the separate collective agreement referred to in art. 55 § 1.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"Agreement in force 1 September 2021 to 31 December 2022.","evidenceIds":["e7"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-1545778ab61106865117c066 (art. 55 § 3); arts. 30 § 1, 31 § 1 and 55 § 1 (p-95db7a1671508ce653c0b498, p-d34e974b62911e2f818487f1, p-0c8636933c496f96385c8696) are context outside the package. The separate premiums agreement referred to in art. 55 § 1 is not identified by date in the text and was not read.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 55 § 3.","Successor 2023 rule: existing proposition lk-88086299-df3e-4dad-bac4-7b5dd048826b (art. 62 § 3 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, this matters only if the office records which sector support was claimed for a training; Flie does not claim support.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e12, e13, e14): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e15"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e15"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-7f5f1785-9353-429a-91e7-9a598bafd168

- inputSha256: `8c27db5f763315b7cb85fd316273e55624c391bafc222e0eff402e979051e379`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-7e2d08947078792eb5449932 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d35f2fce6f441104bb384bc9 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-594f940538117a3cc870862a (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f5f1785-9353-429a-91e7-9a598bafd168","kind":"obligation","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 25; expired): employer provides rain and cold protective clothing to exposed workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-d35f2fce6f441104bb384bc9","quote":"De werkgevers zijn verplicht beschermingskledij tegen regen en koude ter beschikking te stellen van de arbeiders die aan dergelijk weer zijn blootgesteld."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-d35f2fce6f441104bb384bc9","quote":"De kledij moet de bescherming geven zoals bepaald in het ARAB, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."}],"actor":{"text":"PC 124 employer with workers exposed to rain and cold.","evidenceIds":["e1"]},"action":{"text":"Must make protective clothing against rain and cold available to those workers.","evidenceIds":["e1"]},"conditions":[{"text":"The clothing must give the protection required by the ARAB, the Code on well-being at work and the Act of 4 August 1996 with its implementing decrees.","evidenceIds":["e2"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-d35f2fce6f441104bb384bc9 (art. 25).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement made generally binding. Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-eae89cc0; the welfare-at-work duties on personal protective equipment apply independently.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: binding force for 2009-2010 qualified. The royal decree of 20 September 2012 appears in the Official Gazette of 16 October 2012 (p-8c6138092bfe9397c4fe90dc). Under art. 32 of the Act of 5 December 1968 (p-0bdd4ed71d11f396d4bbc92d) a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so not before 16 October 2011; under art. 33 (p-6f9801d9ef90a1d85a94b6e4) the binding decree of a fixed-term agreement ceases to have effect when that term expires, and this agreement is fixed-term and ended on 31 December 2010 (art. 35, p-37b83310721b7986d222f4a6). General binding force for 2009-2010 is therefore doubtful, and 'made generally binding' in the source line and 'Applied from 1 January 2009 to 31 December 2010' in timing must be read with that limit. Whether and on what basis the agreement bound a given employer in 2009-2010 (for example as an ordinary agreement under arts. 19 and 26 of the Act, given that it was concluded only on 13 October 2011, or through the agreements of 21 June 2007 and 14 May 2009 it replaces) was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound. Same limit as in lk-f32cc4e9."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e4"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e4"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4

- inputSha256: `93eaf176414f4f052c5f3ec8f330b1bcba409cf045987c02004eaac61e9e220b`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-f480da733cdbc1945baea741 (context), pc124-training-employment-cao-2021-12-16/p-c6f0fe2586aaee893ca68cbc (cited), pc124-training-employment-cao-2021-12-16/p-69788da4426985f03bda3db5 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4","kind":"financial","title":"PC 124 training CAO 2021 art. 34 § 1 (historical, 2021-2022): EUR 55 per training day of at least 8 hours from Constructiv to construction workers who fully and successfully complete a winter training at the employer's request","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c6f0fe2586aaee893ca68cbc","quote":"Artikel 34. § 1. Constructiv kent aan"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c6f0fe2586aaee893ca68cbc","quote":"bouwvakarbeiders, die op vraag van de werkgever,"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c6f0fe2586aaee893ca68cbc","quote":"een winteropleiding volledig hebben gevolgd en"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c6f0fe2586aaee893ca68cbc","quote":"gunstig hebben beëindigd, een opleidingspremie"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c6f0fe2586aaee893ca68cbc","quote":"toe van € 55 per opleidingsdag van minimaal 8 uur."},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e7","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 construction workers who follow a winter training at their employer's request.","evidenceIds":["e1","e2"]},"action":{"text":"Receive from Constructiv a training premium per training day.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"The worker followed the winter training in full and completed it successfully.","evidenceIds":["e3","e4"]},{"text":"Only training days of at least 8 hours count.","evidenceIds":["e5"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e6"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e7","e8","e9","e10","e12","e13","e14"]}],"quantities":[{"text":"EUR 55 per training day of at least 8 hours.","evidenceIds":["e5"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-c6f0fe2586aaee893ca68cbc, art. 34 § 1).","Art. 34 § 2 (p-69788da4426985f03bda3db5, batch P1-043): Constructiv's management committee sets how the premium is applied for and which documents are needed; not covered here.","The premium is paid by Constructiv to the worker; it is not an employer wage item on the text. Whether it is taxable or subject to social security was not researched.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text is archived separately as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr.","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-a9fad893-c801-4aa7-bff6-4594d3333a84 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e11"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-849c8580-7c9d-4845-a986-e24a5e657d3e

- inputSha256: `41ffca77adb7e92a3eb3903dcd407c98aaa0be1da5a2ce05cc9a7adb4f70657d`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-c374e5b2223a6ab3f38cda67 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-c43150ef7933588ce4664905 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ae6897cb1eee89d4cde37bbf (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-a1141c34aa668671e87f6589 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-726327e3332f7b2666196682 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-27500b15bb47e5557b584b78 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-5447b9a1501850c1f4d35b94 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-849c8580-7c9d-4845-a986-e24a5e657d3e","kind":"definition","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 8; expired): wage category II A for category II workers of above-average competence, category II workers in marble and stone-cutting firms, and drivers of vehicles under 18 tonnes (category III for truck drivers with at least 3 years' experience, art. 9)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-c43150ef7933588ce4664905","quote":"Tot de categorie II A behoren de arbeiders bedoeld in artikel 7 die naar het oordeel van de werkgever blijk geven van een meer dan gemiddelde bekwaamheid."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-c43150ef7933588ce4664905","quote":"ln de ondernemingen van marmerbewerking en in de ondernenningen waar witte en blauwe steen wordt gehouwen"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-c43150ef7933588ce4664905","quote":"worden de arbeiders zoals bedoeld in artikel 7 beschouwd als arbeiders van de categorie II A."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-c43150ef7933588ce4664905","quote":"De chauffeurs van bedrijfsvoertuigen met een laadvermogen van minder dan 18 ton worden beschouwd ais arbeiders van de categorie II A."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-726327e3332f7b2666196682","quote":"Alleen de werkgever oordeelt de graad van beroepsbekwaamheid van ieder bij hem in dienst zijnde arbeider."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ae6897cb1eee89d4cde37bbf","quote":"De bestuurders van de andere vrachtwagens worden eveneens gelijkgesteld met arbeiders van de categorie III als zij tenminste 3 jaren ervaring hebben."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ae6897cb1eee89d4cde37bbf","quote":"De bestuurders van motorvoertuigen met een nuttig draagvermogen van 18 ton en meer worden gelijkgesteld met arbeiders van de categorie III."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer classifying blue-collar workers in the wage categories of the 2009-2010 agreement.","evidenceIds":["e1","e5"]},"action":{"text":"Classifies in category II A: category II workers (art. 7) who in the employer's judgement show above-average competence; category II workers in marble-working and white and blue stone-cutting firms; drivers of company vehicles with a load capacity below 18 tonnes.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The employer alone judges each worker's degree of professional competence (art. 13).","evidenceIds":["e5"]}],"exceptions":[{"text":"Art. 9, last paragraph: drivers of the other trucks (those below the 18-tonne payload of motor vehicles that art. 9 places in category III) are likewise assimilated to category III workers when they have at least 3 years' experience; such drivers are therefore category III, not II A.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e6","e7"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"]}],"quantities":[{"text":"Load capacity below 18 tonnes for drivers.","evidenceIds":["e4"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-c43150ef7933588ce4664905 (art. 8); p-726327e3332f7b2666196682 (art. 13) is context.","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-e6c17041. The category definitions were later moved to the PC 124 agreements on worker categories (for example 12 June 2014, 123570), which were not read here.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: added the exception of art. 9, last paragraph (p-ae6897cb1eee89d4cde37bbf, quoted in e8 and e9): drivers of trucks other than motor vehicles of 18 tonnes payload and more are assimilated to category III after at least 3 years' experience; the title was qualified. Art. 8 speaks of 'bedrijfsvoertuigen' with a 'laadvermogen' below 18 tonnes and art. 9 of 'vrachtwagens' and 'nuttig draagvermogen'; whether every company vehicle under 18 tonnes is a 'vrachtwagen' in the sense of art. 9 is not settled by the text and stays unknown.","LR5 improvement 2026-12-11: added the binding-status timing entry (e10, e11, e12, e13, e14, e15, e16) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e7"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e7"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-9833ef01-98de-4980-8e0b-4f8c06c54480

- inputSha256: `beb27cf501733b55f4ae98be089532f4bf4a5c4bdda9a05246c3631ef51e23a6`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-82cf51c9af731379d2ac7c44 (context), pc124-training-employment-cao-2021-12-16/p-b3d2ede81dc6bb04153e760d (cited), pc124-training-employment-cao-2021-12-16/p-f06e3deaebab29c521c5e249 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9833ef01-98de-4980-8e0b-4f8c06c54480","kind":"reference","title":"PC 124 training CAO 2021 art. 25 (historical, 2021-2022): workers with less than 5 years' seniority in the sector can follow a safety training of at least 16 hours (8 theory, 8 trade-specific); application and exemptions left to a specific CAO","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-b3d2ede81dc6bb04153e760d","quote":"Artikel 25. De arbeiders die geen 5 jaar anciënniteit"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-b3d2ede81dc6bb04153e760d","quote":"in de sector hebben, kunnen een"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-b3d2ede81dc6bb04153e760d","quote":"veiligheidsopleiding van minimaal 16 uur volgen."},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-b3d2ede81dc6bb04153e760d","quote":"Deze opleiding wordt verdeeld in 8 uur theoretische"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-b3d2ede81dc6bb04153e760d","quote":"veiligheidsopleiding en 8 uur veiligheidsopleiding"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-b3d2ede81dc6bb04153e760d","quote":"die specifiek gericht is op het beroep dat de"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-b3d2ede81dc6bb04153e760d","quote":"Een specifieke collectieve arbeidsovereenkomst"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-b3d2ede81dc6bb04153e760d","quote":"regelt de toepassing en de eventuele vrijstelling van"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 manual workers with less than 5 years' seniority in the construction sector.","evidenceIds":["e1","e2"]},"action":{"text":"May follow a safety training of at least 16 hours within the weekday-training scheme.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The training is split into 8 hours of theoretical safety training and 8 hours of safety training specific to the worker's trade in the company.","evidenceIds":["e4","e5","e6"]},{"text":"Application and possible exemption are governed by a specific collective agreement.","evidenceIds":["e7","e8"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e9"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e10","e11","e12","e13","e15","e16","e17"]}],"quantities":[{"text":"At least 16 hours (8 + 8).","evidenceIds":["e3","e4","e5"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-b3d2ede81dc6bb04153e760d, art. 25 (section 2, specific rules for safety training)).","The article is permissive ('kunnen ... volgen') and names no specific agreement. The obligatory basic safety training for PC 124 was later set by the CAO of 12 May 2022 (174204/CO/124, made generally binding by royal decree of 17 February 2023, archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023); whether that is the 'specific CAO' meant here was not verified. The statutory basic safety training (royal decree of 7 April 2023) was not read.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text is archived separately as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr.","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e14"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e14"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830

- inputSha256: `790e97f9c7aec726cdf6a6c5c04e57b3e028f2e65df226648d894775b51edb1f`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-d6695e47b10aa76b3a5ed4f9 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-4d2263afde0ba370210ec1a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-6a4a821b7c6a9c30383e7bf5 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-951be539ae8cb7fcb2d451af (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, arts. 31-32; expired): board and lodging when daily return home is impossible, or a daily allowance of EUR 11.55 (lodging) and EUR 23.81 (board) from 1 January 2009, indexed quarterly","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-4d2263afde0ba370210ec1a6","quote":"Wanneer de arbeider werkzaam is op een werkplaats die zo ver van zijn woonplaats verwijderd is, dat hij onmogelijk dagelijks naar huis kan terugkeren, moet de werkgever hem naar behoren kost en huisvesting verstrekken."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"De werkgever kan zich door uitkering van een vergoeding voor kost en huisvesting per werkdag, van de verplichting voorzien bij artikel 31 kwijten."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"- huisvestingsvergoeding : 11,55 EUR;"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"- kostvergoeding : 23,81 EUR."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"Deze bedragen worden bij het begin van elk kwartaal aangepast aan de evolutie van het indexcijfer der consumptieprijzen."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"- het aanvangsindexcijfer : 112,525."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"a) verhoging of verlaging met 0,02 EUR voor de huisvestingsvergoeding;"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer of a worker working on a site so far from home that a daily return home is impossible.","evidenceIds":["e1"]},"action":{"text":"Must provide proper board and lodging, or may instead pay a board and lodging allowance per working day.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Quarterly indexation: new amount = base amount (1 January 2009) x new index (average consumer price index of the first two months of the previous quarter) / starting index 112.525; adjusted only when the change is at least EUR 0.02 (lodging) or EUR 0.05 (board).","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"Adjusted at the start of each quarter. Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e5","e9","e10"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]}],"quantities":[{"text":"Lodging allowance EUR 11.55 and board allowance EUR 23.81 per working day from 1 January 2009.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-4d2263afde0ba370210ec1a6 (art. 31) and p-6a4a821b7c6a9c30383e7bf5 (art. 32).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalents are lk-0bf95f62 and lk-a82a0bfb. For comparison, the FOD WASO minimum-wage page for PC 124 in force on 1 October 2026 (pc124-minimum-wages-2026, p-df83450e35479e764bf6ae6f, an administrative instruction) shows EUR 16.9503 lodging and EUR 35.4838 board per day; those values were not checked against the current agreement.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: added the binding-status timing entry (e11, e12, e13, e14, e15, e16, e17) and qualified 'made generally binding' in the source limitation, in the same wording as lk-2a2135ab. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-2a2135ab and lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e10"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-c0965c31-8f32-40eb-ba2a-b3f804540976

- inputSha256: `c41a0eff22456f7ff90d097455a45d92c33a86c8cb09710cab8e6730858f5006`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-ee090cfdca404488847aa2e8 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-2a779b891fc0aace5e1de871 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1f818e33ccb88efcb4e78851 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0965c31-8f32-40eb-ba2a-b3f804540976","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 29; expired): tool-wear allowance of EUR 0.035 or 0.04 per hour for listed trades owning the tool list for their trade (white-stone sawyers and sculptors: working with their own tools), paid on 15 April and 15 October; separately (art. 29 B), shell-construction firms supply tools to earthworkers and steel fixers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid, dient uitgekeerd te worden aan de marmerbewerkers en steenhouwers"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de stukadoors"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de metselaars"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"De betaling van de vergoeding wegens slijtage aan gereedschap wordt afhankelijk gesteld van het bezitten van alle in de lijst opgenomen werktuigen."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"mag geen reden betekenen om de vergoeding niet te betalen."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"De vergoedingen moeten tweemaal per jaar worden uitgekeerd : dit wil zeggen respectievelijk op 15 april en 15 oktober"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"wanneer de arbeider niet meer tot het bedrijf behoort, dient men hem het verschuldigde bedrag uit te betalen tegelijk met de eindloonafrekening"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"De ruwbouwondernemingen zijn verplicht aan de grondwerkers en ijzervlechters"},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de schrijnwerkers, timmerlieden en trapmakers, werkzaam in een schrijnwerkerij, en in het bezit van het gereedschap"},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de loodgieters-zinkbewerkers die in het bezit zijn van het in goede staat verkerende gereedschap"},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen, die op de bouwplaats in het bezit zijn van het gereedschap"},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de metselaars die op de bouwplaats in het bezit zijn van het gereedschap"},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de witsteenzagers en -houwers, beeldhouwers en beeldhouwers ornamentwerkers, die met eigen gereedschap werken."},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer of workers in the trades listed in art. 29 A who own the tools on the list for their trade: marble workers and stonemasons; joiners, carpenters and stair-makers working in a joinery workshop (2°); plumbers-zinc workers whose tools are in good condition (3°); plasterers; carpenters and formwork carpenters of shell-construction firms, and bricklayers, who have the tools on the building site (5°, 6°); white-stone sawyers and cutters, sculptors and ornamental sculptors who work with their own tools (7°); floor layers.","evidenceIds":["e1","e2","e3","e4","e12","e13","e14","e15","e16"]},"action":{"text":"Pays a tool-wear allowance per hour of actual work, twice a year. Separately, and not as an exception to the allowance, art. 29 B obliges shell-construction firms to supply earthworkers and steel fixers with all the tools they need for their work; these two trades are not among those entitled to the allowance.","evidenceIds":["e1","e7","e9"]},"conditions":[{"text":"For the trades with a tool list, payment depends on owning all tools on that list (decision of the joint committee of 27 June 1963); 7° (white-stone sawyers and cutters, sculptors and ornamental sculptors) names no list and requires only that they work with their own tools (e16); the occasional absence of tools not needed for a given day's work is no reason to refuse the allowance.","evidenceIds":["e5","e6","e16"]}],"timing":[{"text":"Paid on 15 April and 15 October; for a worker who has left, with the final pay settlement.","evidenceIds":["e7","e8"]},{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e10","e11"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"EUR 0.04 per hour of actual work (marble workers and stonemasons, carpenters, plumbers, shell-construction carpenters, white-stone sawyers and sculptors) or EUR 0.035 (plasterers, bricklayers, floor layers).","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-2a779b891fc0aace5e1de871 (art. 29).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Only some of the eight trade rates are quoted; the rest were read. The 2011 equivalent is lk-38f2bf6f. Amounts are 2009-2010 values.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: art. 29 B (shell-construction firms supply earthworkers and steel fixers with all tools, e9) was moved out of exceptions: it is a separate employer obligation, not a derogation from the art. 29 A allowance, and is now stated as such in the action. It was not split into its own record. The per-trade qualifiers of art. 29 A (2° working in a joinery workshop, 3° tools in good condition, 5° and 6° tools on the building site, 7° working with their own tools) were added to the actor with quotes e12 to e16.","LR5 improvement 2026-12-11: added the binding-status timing entry (e17, e18, e19, e20, e21, e22, e23) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9).","LR5 improvement 2026-12-11: the title and the tool-list condition no longer say that every listed trade must own a full tool list: art. 29 A 7° names no list for white-stone sawyers and cutters, sculptors and ornamental sculptors and requires only that they work with their own tools (e16)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e11"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c

- inputSha256: `5f3402be7b2a15fc838b5fe19cf95e5d60106b94affe5f941c5e76ff5475ab14`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-b3d2ede81dc6bb04153e760d (context), pc124-training-employment-cao-2021-12-16/p-f06e3deaebab29c521c5e249 (cited), pc124-training-employment-cao-2021-12-16/p-ff4a9d59533416a6be3d028d (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c","kind":"reference","title":"PC 124 training CAO 2021 art. 26 (historical, 2021-2022): sector entrants without construction training must be able to follow a phased safety training adapted to job and company, developed by Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"Artikel 26. De sectorintreders zonder"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"bouwopleiding dienen een veiligheidsopleiding te"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"kunnen volgen. De inhoud ervan dient aangepast te"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"zijn aan de aard van de functie en van het bedrijf en"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"voorziet in een gefaseerde invulling. Deze"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"opleidingen worden ontwikkeld door Constructiv."},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"Workers entering the construction sector without construction training (sectorintreders).","evidenceIds":["e1","e2"]},"action":{"text":"Must be able to follow a safety training.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The content is adapted to the nature of the job and of the company and can be completed in phases.","evidenceIds":["e3","e4","e5"]},{"text":"The trainings are developed by Constructiv.","evidenceIds":["e6"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e7"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e8","e9","e10","e11","e13","e14","e15"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-f06e3deaebab29c521c5e249, art. 26).","The article sets an access guarantee ('dienen ... te kunnen volgen') but names no duty-bearer, deadline or duration; it is recorded as a reference, not as an employer obligation. The later binding basic safety training CAO of 12 May 2022 (from 15 April 2023 amended to require training within the month after starting on a site; see proposition lk-d756ee0c-d4ec-4833-bbdc-447092947c15) sets the operative duty.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text is archived separately as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr.","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-95942fdc-06ba-48f3-825e-056b16107724 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e12"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e12"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-e5258927-66b3-4b7f-942d-c765c6683d7a

- inputSha256: `81704cef2d7094f5e5d402f17849d26418da3167a0ad473a823d39e1dcda9154`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-2a779b891fc0aace5e1de871 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1f818e33ccb88efcb4e78851 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ebbbbf60f47739c35d6b29ac (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12d5efe218a700c3a7f6f7d9 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-84cc046cd1651c18646e7a28 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-027d85355172236bd79669ab (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-dbdc65da98e08760d0f47616 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-b8a3eb8ebfedafa01f601243 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-17d8709ab9f8c7cc0a4eb835 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1faa9c33028c2e0ef7d9d32d (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-c5eb559f06afd76bed146dd6 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-786e805b009e4fdab2fc40f9 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-799243b4fad5c01f519fb8ee (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-230a09cf5286a360dd30e414 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-281f185e4acb9a6f71a21801 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-96bee57af2769aa29afad7d3 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-a9b4f0f18d5ffd8ea7c57d2e (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5258927-66b3-4b7f-942d-c765c6683d7a","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 30 §§ 1-4 and annexes; expired): employer contribution to commuting costs by train scale A or own-means scale B by actual kilometres, with a mobility allowance, no contribution below 10 km a day except for train travel","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-1f818e33ccb88efcb4e78851","quote":"dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten voor de verplaatsingen met de trein."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A)"},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"valorisatietarief van 0,25 EUR per wekelijk afgelegde kilometer."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-dbdc65da98e08760d0f47616","quote":"Barema A. Arbeiders die met de trein reizen (geldig vanaf 1 februari 2009)"},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-1faa9c33028c2e0ef7d9d32d","quote":"Barema B. Arbeiders die zich met andere vervoermiddelen verplaatsen (geldig vanaf 1 februari 2009)"},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-799243b4fad5c01f519fb8ee","quote":"Barema A. Arbeiders die met de trein reizen (geldig vanaf 1 juli 2009)"},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-96bee57af2769aa29afad7d3","quote":"vervoermiddelen verplaatsen (geldig vanaf 1 juli 2009)"},{"id":"e18","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-799243b4fad5c01f519fb8ee","quote":"* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld"},{"id":"e19","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e20","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e26","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast."}],"actor":{"text":"PC 124 employer of blue-collar workers travelling between home and the registered office or workplace.","evidenceIds":["e1","e2"]},"action":{"text":"Contributes to the commuting costs: reimbursement of travel costs on the basis of railway tariffs (scale A for train, scale B weekly amounts for own means) plus a mobility allowance; where the employer provides a vehicle, reimbursement for the trip between home and the agreed pick-up point and a mobility allowance for the whole journey.","evidenceIds":["e2","e3","e4","e5","e10","e11"]},"conditions":[{"text":"Workers travel on their own unless the employer provides a vehicle.","evidenceIds":["e1"]},{"text":"Amounts depend on the kilometres actually travelled; the calculation method is agreed at company level; for train travel the distance on the train ticket counts; without a company method or in a dispute, the Mappy route planner decides.","evidenceIds":["e6","e7"]},{"text":"Real total daily distance means the round trip (for example 10 km = 5 km out and 5 km back).","evidenceIds":["e18"]},{"text":"When several means of transport are used, scale A applies to the train section and scale B to the other section, and the amounts are added. Where the scales do not contain all the data needed to calculate the corresponding amount, missing distances below 10 km are valued at a uniform rate of EUR 0.25 per weekly kilometre.","evidenceIds":["e12","e21","e13"]}],"exceptions":[{"text":"No contribution is due if the real total daily distance is less than 10 km, except the reimbursement of train travel.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Annexed scales A and B valid from 1 February 2009 and replaced by new scales from 1 July 2009 (annexes 1-4).","evidenceIds":["e14","e15","e16","e17"]},{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e19","e20"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e22","e23","e24","e25","e26","e27","e28"]},{"text":"Scales A and B are adjusted at every change of the railway tariffs (§ 4). The new scales are laid down in a document deposited at the registry of the collective labour relations service. The annexes contain only the scales valid from 1 February and 1 July 2009; whether later scales applied before 31 December 2010 is not known from the archived text.","evidenceIds":["e29"]}],"quantities":[{"text":"Threshold 10 km real total distance per day; EUR 0.25 per weekly kilometre for missing distances below 10 km, only where the scales lack the data needed.","evidenceIds":["e8","e21","e13"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-1f818e33ccb88efcb4e78851, p-ebbbbf60f47739c35d6b29ac, p-12d5efe218a700c3a7f6f7d9 and p-84cc046cd1651c18646e7a28 (art. 30 §§ 1-4).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Research package rq-03467fbd22bc688ce510bbbab990c83e (batch P1-041). Assigned annex passages p-dbdc65da98e08760d0f47616 (end of art. 37 and heading of annex 1), p-1faa9c33028c2e0ef7d9d32d (heading of annex 2), p-799243b4fad5c01f519fb8ee (footnote of annex 2 and heading of annex 3) and p-96bee57af2769aa29afad7d3 (heading of annex 4) are cited here for the validity dates of the scales and the round-trip definition; the scale rows themselves were not quoted.","Art. 37 (social peace obligations of the signatory organisations, in p-dbdc65da98e08760d0f47616) is institutional and not proposed. The 2011 equivalents are lk-23236fa4, lk-238ccbaf and lk-8b66ad3e; the current regime is the travel CAO of 30 September 2019 as amended in 2023 and 2026.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the EUR 0.25 per weekly kilometre rate is now stated with its prerequisite from § 4, last paragraph (quoted in e21): it applies only where the scales do not contain all the data needed for the calculation.","LR5 improvement 2026-12-11: added the binding-status timing entry (e22, e23, e24, e25, e26, e27, e28) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e20"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e20"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7e2d08947078792eb5449932 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168)

```text
Art. 24. In bepaalde gevallen kan men de loonbijslagen bepaald bij de artikelen 22 en 23 samenvoegen.
Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken. Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt.
Net als bij de artikelen 22 en 23 zijn deze loonbijslagen, wegens de bijzondere aard van deze werken, alleen maar verschuldigd voor de tijd waarin bedoelde werken inderdaad worden uitgevoerd.
HOOFDSTUK XI. - Beschermingskleding
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d35f2fce6f441104bb384bc9 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-7f5f1785-9353-429a-91e7-9a598bafd168)

```text
Art. 25. De werkgevers zijn verplicht beschermingskledij tegen regen en koude ter beschikking te stellen van de arbeiders die aan dergelijk weer zijn blootgesteld. De kledij moet de bescherming geven zoals bepaald in het ARAB, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten.
HOOFDSTUK XII. - Arbeid in opeenvolgende ploegen
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1e59f9feb379e19c1b7ba894 (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en ar- beidsters tewerkgesteld krachtens een arbeidsover- eenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-e8339f9fef16ab37d05bfbe6 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
§ 2. Deze collectieve arbeidsovereenkomst regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010. Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d0bb91de9c5c1a52346cfb3c (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-12ed61cf2ec46070a1b14e99 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-37b83310721b7986d222f4a6 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010.
Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-466a897a879c0182a404f445 (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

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

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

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

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-951be539ae8cb7fcb2d451af (context by lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-8c6138092bfe9397c4fe90dc (cited by lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7618c1e186327c29e78fd974 (context by lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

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

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-84cc046cd1651c18646e7a28 (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
§ 4. Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze overeenkomst, wordt neergelegd op de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een éénvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde kilometer.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-027d85355172236bd79669ab (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-17d8709ab9f8c7cc0a4eb835 (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1faa9c33028c2e0ef7d9d32d (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-c5eb559f06afd76bed146dd6 (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ebbbbf60f47739c35d6b29ac (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-12d5efe218a700c3a7f6f7d9 (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
§ 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart.
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy beschikbaar op het internet ().
De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt.
Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten voor de verplaatsingen met de trein.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1f818e33ccb88efcb4e78851 (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 30. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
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

### pc124-training-employment-cao-2021-12-16 p-44bc9a532521fa46c0273ac3 (cited by lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8)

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

### pc124-training-employment-cao-2021-12-16 p-e6ec923666cf5e909b3a7840 (cited by lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8)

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

### pc124-training-employment-cao-2021-12-16 p-3370e2b03b034837c2aa3739 (cited by lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8)

```text
§ 2. De winteropleiding kan enkel worden § 2. La formation hivernale ne peut être organisée
georganiseerd door een opleidingscentrum dat over que par un centre de formation disposant d'un
een structurele sectorale erkenning beschikt en agrément sectoriel structurel et relevant des
~c~c~
C~~ "me"8ïb'epâald~bij~volgem:le~partners':""VBAB7"'eBR~""'~'~~
~cpartenaire~suivants:~"VBAB~·Forem;·Bruxettes" .~ ·····00
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi -13
Bouw, Bruxelles-Formation, Forem, Arbeitsamt, Formation, Arbeitsamt, CDR Construction,
IFAPME, EFPME, IAWM, Confederatie Bouw, IFAPME, EFPME, IAWM, Confédération
Bouwunie en FEMA. Construction, Bouwunie et FEMA.
```

### pc124-training-employment-cao-2021-12-16 p-f480da733cdbc1945baea741 (cited by lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4)

```text
§ 3. Constructiv neemt een deel van de kosten voor § 3. Constructiv prend en charge une partie des
de organisatie van de beroepsopleiding in het coûts relatifs à l'organisation de la formation
bevoegde opleidingscentrum op zich. Constructiv professionnelle dans le centre de formation
betaalt aan de werkgever een forfaitair bedrag van compétent. Constructiv rembourse à l'employeur
€ 10 per effectief gevolgd opleidingsuur terug, met un montant forfaitaire de 1D,DO € par heure de
een maximum van 160 uur per winterperiode. formation effectivement suivie avec un maximum
de 160 heures par période hivernale.
Wanneer de in het vorige lid bedoelde opleiding Lorsque la formation visée à l'alinéa précédent est
gratis door het opleidingscentrum wordt organisée gratuitement par le centre de formation,
georganiseerd, zal Constructiv dit bedrag van € 10 Constructiv verse ce montant de 1D,DO €
rechtstreeks aan het opleidingscentrum betalen. directement au centre de formation. Le centre de
Het opleidingscentrum moet op voorhand het formation doit préalablement transmettre le
opleidingsprogramma en de kostenstructuur programme de la formation et la structure du coût.
doorgeven.
```

### pc124-training-employment-cao-2021-12-16 p-c6f0fe2586aaee893ca68cbc (cited by lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4)

```text
Artikel 34. § 1. Constructiv kent aan Article 34. § 1er. Constructiv octroie aux ouvriers
bouwvakarbeiders, die op vraag van de werkgever, de la construction qui, à la demande de
een winteropleiding volledig hebben gevolgd en l'employeur, ont suivi intégralement et avec fruit
gunstig hebben beëindigd, een opleidingspremie une formation hivernale une prime à la formation
toe van € 55 per opleidingsdag van minimaal 8 uur. de 55,00 € par journée de formation de 8 heures
au minimum.
```

### pc124-training-employment-cao-2021-12-16 p-ad1aa5a00544f4043f15c72d (context by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
§ 2. Voor de opleidingsdagen die worden georgani- § 2. Pour les journées de formation organisées en
seerd bij toepassing van de bij hoofdstuk 2 van titel application des régimes de formation définis par Ie
III van deze overeenkomst bepaalde Chapitre 2 du Titre III de cette convention, les
,~, ~~.,~ , , .. ople.id.ingsrefleHnge.n
•.•hebbe.tl~de~arb.e.iders~.eelll~ ~ ~ ..~o.uvr.iers~n.'.otlt.."pas.dr.oi.Là~l:o.ctro..i~.es~pdme."",s
~~~
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 19
recht op de premies voorzien in de bij § 1 bedoelde déterminées par la convention collective de travail
collectieve arbeidsovereenkomst. visée au § 1er.
```

### pc124-training-employment-cao-2021-12-16 p-1545778ab61106865117c066 (cited by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
§ 3. De bij artikels 30 en 31 van deze overeenkomst § 3. Les avantages visés aux articles 30 et 31 de
bedoelde voordelen mogen niet worden cette convention ne peuvent pas être cumulés
gecumuleerd met de premies die werden avec les primes déterminées par la convention
vastgesteld bij de bij § 1 bedoelde collectieve ar- collective de travail visée au § 1er.
beidsovereenkomst.
Hoofdstuk 2. De initiatieven ten voordele Chapitre 2. Les actions en faveur de
van de specifieke risicogroepen groupes à risques spécifiques
Afdeling 1. Voortzetting van de inspanningen Section 1. Poursuite des efforts
```

### pc124-training-employment-cao-2021-12-16 p-bf0463d41abfed834c083a36 (context by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Artikel 56. De inspanningen ten voordele van de Article 56. Les efforts en faveur des "groupes à
"risicogroepen bouw" die worden geleverd in risques construction", entrepris en application des
toepassing van de opeenvolgende conventions successives relatives à l'insertion
overeenkomsten over de duurzame durable, la réinsertion et la formation
beroepsintegratie, herintegratie en opleiding van professionnelle des groupes à risques, seront
risicogroepen, worden voortgezet gedurende de poursuivis durant la période d'application de cette
toepassingsperiode van deze overeenkomst. convention.
De in lid 1 bedoelde inspanningen hebben hoofdza- Les efforts vises à l'alinéa 1er portent
kelijk betrekking op de inschakeling van onge- principalement sur l'insertion des jeunes peu ou
schoolde of laaggeschoolde jongeren, op de oplei- non qualifiés, sur la formation des travailleurs peu
ding van laaggeschoolde arbeiders en op de qualifiés et sur le développement d'actions de
ontwikkeling van gezamenlijke initiatieven met het partenariat avec les réseaux d'enseignement.
onderwijs.
Een collectieve arbeidsovereenkomst over de Une convention collective de travail relative à l'in-
integratie, herintegratie en opleiding van risico- sertion, la réinsertion et la formation profession-
groepen omschrijft nader de inhoud van de in de nelle des groupes à risques précise le contenu des
vorige leden bedoelde inspanningen. efforts, visés aux alinéas précédents.
```

### pc124-training-employment-cao-2021-12-16 p-d4e83977ae0cf4c963569d58 (context by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Artikel 54. Constructiv stelt specifieke Article 54. Constructiv établit des modules
opleidingsmodules op die afgestemd zijn op de spécifiques de formation adaptés aux ouvriers des
arbeiders van de in artikel 1 bedoelde entreprises visées à l'article 1er qui ne disposent
ondernemingen die geen enkele d'aucune qualification professionnelle.
beroepsbekwaamheid hebben.
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv spreekt zich uit over de statuts de Constructiv se prononce sur la nature et
aard en de duur van deze bij lid 1 bedoelde la durée des modules spécifiques visées à
specifieke modules. l'alinéa 1er.
Afdeling 2. De tewerkstellings- of opleidings- Section 2. Les primes à l'emploi ou à la forma-
premies tion
```

### pc124-training-employment-cao-2021-12-16 p-0c8636933c496f96385c8696 (cited by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Artikel 55. § 1. Een afzonderlijke collectieve Article 55. § 1er• Une convention collective de tra-
arbeidsovereenkomst regelt de toekenning van te- vail distincte réglemente l'octroi de primes à
werkstellings- of opleidingspremies aan de werkge- l'emploi ou à la formation aux employeurs de la
vers van de bouwen aan hun arbeiders. construction et à leurs ouvriers.
```

### pc124-training-employment-cao-2021-12-16 p-ab3d13a4ed9a1ff9bfc35116 (context by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Artikel 29. De arbeider die betrokken is bij de Article 29. L'ouvrier concerné par l'application du
toepassing van de regeling van de régime de la formation en semaine a droit, à
weekdagopleiding heeft, ten laste van zijn charge de l'employeur, au paiement de sa
werkgever, recht op de betaling van zijn normale rémunération normale pour les heures de
loon voor de uren opleiding die in toepassing van formation dispensées en application de ce régime.
deze regelingen worden verstrekt.
Afdeling 5. Sectorale tussenkomst in de kosten Section 5. Intervention sectorielle dans les
van weekdagopleidingen coûts de la formation en semaine
```

### pc124-training-employment-cao-2021-12-16 p-95db7a1671508ce653c0b498 (cited by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Artikel 30. § 1. Binnen de grenzen van de Article 30. § 1er. Dans les limites des disponibilités
beschikbare middelen en mits de in deze afdeling budgétaires et moyennant Ie respect des
vastgestelde voorwaarden worden nageleefd, kent conditions fixées dans cette section, Constructiv
Constructiv aan de bij artikel 1 bedoelde octroie aux entreprises visées à l'article 1er une
. ····~··~on€lefnemingen~een· ·~··faFfaitaife~",··~seetafale···~·intefVentiancSeetarielle·farfaitaire·dans·la·fafmatiaR···
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 10
tussenkomst in de kosten van de weekdagopleiding en semaine. Cette intervention couvre
toe. Deze tussenkomst dekt de tussenkomst in de l'intervention dans le coût salarial ainsi que
loonkosten en de tussenkomst in de l'intervention dans les frais de formation.
opleidingskosten.
```

### pc124-training-employment-cao-2021-12-16 p-0613d01be4c6951ec818f51c (context by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
§ 2. Als het aantalopleidingsuren gevolgd per § 2. Lorsque le nombre d'heures de formation
werknemer en per jaar dat begint op 1 september suivies par travailleur et par année débutant le 1er
en eindigt op 31 augustus van het volgende septembre et se terminant le 31 août de l'année
kalenderjaar niet de minimumduur bereikt van de civile suivante n'atteint pas la durée minimale des
opleidingen erkend in het kader van de regeling formations reconnues dans le cadre de la
betaald educatief verlof georganiseerd door réglementation du congé-éducation payé organisé
afdeling 6 van hoofdstuk 4 van de herstelwet van par la section 6 du chapitre 4 de la loi de
22 januari 1985 houdende sociale bepalingen, is de redressement du 22 janvier 1985 contenant des
forfaitaire sectorale tussenkomst bedoeld bij § 1 dispositions sociales, l'intervention sectorielle
gelijk aan € 25 per effectief gevolgd opleidingsuur. forfaitaire visée au §1 er est égale à 25,00 € par
heure de formation effectivement suivie.
```

### pc124-training-employment-cao-2021-12-16 p-403ab7e8ec6d66c1fd6a6116 (context by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
§ 3. Het in artikel 23 van de statuten van Constructiv § 3. Le Comité de gestion prévu à l'article 23 des
bedoelde Beheerscomité legt de betalings- statuts de Constructiv arrête les modalités et délai
modaliteiten en -termijn voor de sectorale du paiement de l'intervention sectorielle. Les
tussenkomst vast. Werkgevers die nog betalingen employeurs qui sont débiteurs envers Constructiv,
aan Constructiv verschuldigd zijn, met inbegrip van en ce compris le régime des timbres fidélité et
het stelsel van de getrouwheids- en intempéries, sont exclus de l'intervention
weerverletzegels, worden uitgesloten uit de sectorielle. Le Comité de gestion prévu à l'article
sectorale tussenkomst. Het in artikel 23 van de 23 des statuts de Constructiv autorise le paiement
statuten van Constructiv bedoelde Beheerscomité de l'intervention sectorielle aux employeurs qui,
staat de betaling van de sectorale tussenkomst toe devenus débiteurs envers Constructiv, ont
aan werkgevers die, nadat ze bedragen régularisé leur situation.
verschuldigd waren aan Constructiv, hun situatie
geregulariseerd hebben.
```

### pc124-training-employment-cao-2021-12-16 p-d34e974b62911e2f818487f1 (cited by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Artikel 31. § 1. Onder voorbehoud van Article 31. § 1er. SOUS réserve de ratification par la
bekrachtiging door het Paritair Comité voor het Commission paritaire de la construction,
Bouwbedrijf erkent Constructiv de opleidingen die Constructiv procède à la reconnaissance des
worden georganiseerd in uitvoering van dit formations organisées en exécution de ce chapitre
hoofdstuk met het oog op de toepassing van de en vue de l'application du régime du congé-
regeling betaald educatief verlof georganiseerd éducation payé organisé par la section 6 du
door afdeling 6 van hoofdstuk 4 van de herstelwet chapitre 4 de la loi de redressement du 22 janvier
van 22 januari 1985 houdende sociale bepalingen. 1985 contenant des dispositions sociales.
```

### pc124-training-employment-cao-2021-12-16 p-e6a9334d45901d53efca8c5e (context by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
§ 2. Een sectoraal stelsel van "terugbetaling- § 2. Un système sectoriel de "remboursement-
indeplaatsstelling" wordt in werking gesteld in het subrogation" est mis en œuvre dans le cadre de
kader van de toepassing van de bij paragraaf 1 l'application des régimes visés au § 1er. Les
bepaalde regelingen. Werkgevers die nog employeurs qui sont débiteurs envers Constructiv,
betalingen aan Constructiv verschuldigd zijn, met en ce compris le régime des timbres fidélité et
inbegrip van het stelsel van de getrouwheids- en intempéries, sont exclus de l'application de ce
weerverletzegels, worden uitgesloten uit de système sectoriel. Le Comité de gestion prévu à
toepassing van deze sectorale regeling. Het in l'article 23 des statuts de Constructiv autorise le
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-594f940538117a3cc870862a (context by lk-7f5f1785-9353-429a-91e7-9a598bafd168)

```text
Art. 26. Bij het berekenen van de vergoeding voor ploegwerk, wordt enkel rekening gehouden met het tijdstip van het etmaal waarop de werken worden uitgevoerd.
Ongeacht de benaming van de verschillende ploegen en ongeacht het uur waarop het werk wordt aangevat of beéindigd, worden de uurprestaties tussen :
- 6 en 14 uur betaald tegen 110 pct. van het loon;
- 14 en 22 uur betaald tegen 110 pct. van het loon;
- 22 en 6 uur betaald tegen 125 pct. van het loon.
```

### pc124-training-employment-cao-2021-12-16 p-69788da4426985f03bda3db5 (context by lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4)

```text
§ 2. Het Beheerscomité bedoeld in artikel 23 van de § 2. Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv bepaalt de regels voor de statuts de Constructiv détermine les modalités
indiening van de aanvraag van de premie evenals d'introduction de la demande de prime ainsi que
de eventueel bij deze aanvraag te voegen les éventuels documents à joindre à cette
documenten. demande.
Hoofdstuk 4. Avond- of Chapitre 4. Les formations du soir
zaterdagopleidingen ou du samedi
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-c374e5b2223a6ab3f38cda67 (context by lk-849c8580-7c9d-4845-a986-e24a5e657d3e)

```text
Art. 7. Categorie II
Tot de categorie II behoren de arbeiders die niet volledig vertrouwd zijn met één der in de artikelen 9 en 10 opgesomde beroepen.
Behoren verder tot deze categorie : de arbeiders die bij de uitvoering van hun gewoon werk enige vaardigheid aan de dag leggen.
Onder meer worden volgende taken door de arbeiders van categorie II uitgeoefend :
- Algemene bouwwerken : aanstampers van kasseiwerken; bestuurders van betonmengmachines; dekapeerders met zandstraal; gasfitters; gewone betonwerkers; gewone polijsters van beton; grondwerkers; helpermetselaars; helpers-mijnleggers; helpers-ovenmetsers; helpers-plafonneerders; marmerpolijsters; nivelleerders-voorbereiders der bekisting (wegenwerken); slopers; spoorleggers; teerders; voegleggers bij stampmachines (wegenwerken); voorbereiders van gegoten asfalt;
- Werken in samengeperste lucht : boutenklinkers; cementspuiters; loodmateerders;
- Afbraak en/of verwijdering van asbest of van asbesthoudende materialen : arbéiders die specifieke beschermingsmiddelen gebruiken en die blootgesteld zijn aan het asbestrisico;
- Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste of beweegbare stoommachines; voerlui.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-c43150ef7933588ce4664905 (cited by lk-849c8580-7c9d-4845-a986-e24a5e657d3e)

```text
Art. 8. Categorie II A
Tot de categorie II A behoren de arbeiders bedoeld in artikel 7 die naar het oordeel van de werkgever blijk geven van een meer dan gemiddelde bekwaamheid.
ln de ondernemingen van marmerbewerking en in de ondernenningen waar witte en blauwe steen wordt gehouwen, worden de arbeiders zoals bedoeld in artikel 7 beschouwd als arbeiders van de categorie II A.
De chauffeurs van bedrijfsvoertuigen met een laadvermogen van minder dan 18 ton worden beschouwd ais arbeiders van de categorie II A.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ae6897cb1eee89d4cde37bbf (cited by lk-849c8580-7c9d-4845-a986-e24a5e657d3e)

```text
Art. 9. Categorie III
Tot de categorie Ill behoren de arbeiders die hun vak grondig kennen, welke kennis slechts verworven wordt dankzij een ernstige leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit vak sedert tenminste drie jaar met een normale vaardigheid en een normaal rendement uitoefenen.
Dit driejarig tijdvak kan naar het oordeel van de werkgever worden verminderd :
- voor de arbeiders die in het bezit zijn van een einddiploma, uitgereikt door een vakschool;
- voor de afbrekers en verwijderaars van asbest of van asbesthoudende materialen.
Voor zover aan bovenvermelde eisen is voldaan, worden onder meer volgende taken en beroepen door arbeiders van de categorie III uitgeoefend :
- Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen; bestuurders van een voertuig met grindzuiger; betonpolijstersspecialisten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten; bestuurders van stampen trilmachines voor wegenwerken; bouwbeeldhouwers; behangers; cementeerders; gidsen van de bedienaar van grondwerkrriachines; gipsvormers en kartonneerders; glazenmakers voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidingen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van verluchtingsinstallaties; monteerders van thermische isolatie; mozaïekbewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafonneerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; steigermakers; schilders; steenhouwers van witte of blauwe steen; tegelleggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor galerijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende zager-bereider van stenen volgens plan;
- Werken in samengeperste lucht : sasmeester (voor het versassen van personeel); aangestelden voor de erektor; ringplaatsers; duikers;
- Allerlei : boorders (putten); kraanmannen; machinisten van mechanische werktuigen; machinisten van locomotieven; mecaniciens voor het onderhoud; monteerders van pylonen; peilers; plaatsers van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig draagvermogen van 18 ton en meer worden gelijkgesteld met arbeiders van de categorie III. De bestuurders van de andere vrachtwagens worden eveneens gelijkgesteld met arbeiders van de categorie III als zij tenminste 3 jaren ervaring hebben.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-a1141c34aa668671e87f6589 (context by lk-849c8580-7c9d-4845-a986-e24a5e657d3e)

```text
Art. 12. Graad van beroepsbekwaamheid van de arbeiders die zekere taken of functies eigen aan het werk van stortklaar beton uitvoeren.
De taken en functies van de arbeiders die zich bezighouden met de bereiding of het vervoer van stortklaar beton en met het onderhoud worden beloond aan het niveau dat tegenover hun kwalificatie staat :
a) arbeiders die zich bezighouden met de bereiding en/of vervoer van stortklaar beton :
- categorie I : werklui belast met het schoonmaken van binnenplaatsen, lokalen, eetzalen, sanitair, transportbanden en garages;
- categorie II : laders, lossers;
- categorie III : hulp bij de productie, hulp bij de pomp, hulplaborant, nieuwkomers in het beroep van betonmixerchauffeur en pompbedienaar;
- categorie IV : betonmixerchauffeur en pompbedienaar, na 1 jaar ervaring in dit beroep op voorwaarde dat het attest van betonmixer-chauffeur en/of pompbedienaar werd behaald. De nieuwkomers die gedurende hun eerste jaar ervaring in deze functie niet werden ingeschreven in de opleiding om het bedoelde attest te halen, gaan automatisch over naar categorie IV;
- categorie IV : chauffeur bulldozer, kraanmachinist, doseerder, dispatcher, geschoolde laborant met een erkend certificaat in de basiskennis in de betontechnologie;
- leidinggevend personeel : zie artikel 20.
b) arbeiders voor het onderhoud :
- minstens categorie III (te bepalen door de onderneming naar gelang de bekwaamheid) : beginnend mecanicien, invetter;
- categorie IV : mecanicien, algemeen mecanicien;
- minstens categorie IV (te bepalen door de onderneming naar gelang de bekwaamheid) : bivalent mecanicien, mecanicien elektricien, mecanicien dieselist;
- leidinggevend personeel : zie artikel 20.
c) schippermotoristen : categorie IV (cf. aanvullende overeenkomst baggerwerken).
HOOFDSTUK IV. - Beoordeling van de beroepsbekwaamheid
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-726327e3332f7b2666196682 (cited by lk-849c8580-7c9d-4845-a986-e24a5e657d3e)

```text
Art. 13. Alleen de werkgever oordeelt de graad van beroepsbekwaamheid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt ook het hiermee overeenstemmende loon op grond van de schaal der regelingslonen.
HOOFDSTUK V. - Koppeling aan het gezondheldsindexcljfer
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-27500b15bb47e5557b584b78 (context by lk-849c8580-7c9d-4845-a986-e24a5e657d3e)

```text
Art. 14. De in artikel 4 opgenomen nninimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer waarbij het indexpercentage gelijk is aan de breuk van het gemiddelde van de eerste twee maanden van het laatste kwartaal gedeeld door het gemiddelde van de eerste twee maanden van het voorlaatste kwartaal, hetzij :
a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor juli en augustus;
b) de minimumlonen voor het 2de kwartaal (april, mei, juni) worden verkregen door de minimumlonen van het 1ste kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november;
c) de minimumlonen voor het 3de kwartaal (juli, augustus, september) worden verkregen door de minimumlonen van het 2de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor april en mei gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari;
d) de minimumlonen voor het 4de kwartaal (oktober, november, december) worden verkregen door de minimumlonen van het 3de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers van juli en augustus gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor april en mei.
Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal. In dit geval worden de minimumlonen van dat volgend kwartaal aangepast, rekening houdend met liet feit dat de noemer van de breuk gevormd wordt door de noemer dienstig voor de berekening van de lonen van het voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond tot op drie decimalen volgens volgende methode :
- indien de vierde decimaal gelijk is aan of kleiner dan 4, blijft de derde decimaal ongewijzigd;
- indien de vierde decimaal gelijk is aan of hoger dan 5, wordt de derde decimaal met één eenheid vermeerderd.
HOOFDSTUK VI. - Verschillende modaliteiten
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-5447b9a1501850c1f4d35b94 (context by lk-849c8580-7c9d-4845-a986-e24a5e657d3e)

```text
Art. 10. Categorie IV
Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid kennelijk hoger ligt dan die van de arbeiders van categorie III.
Hun aantal ten opzichte van het totaal der arbeiders kan variëren naar gelang van de beschouwde beroepen, onder meer :
a) in de ruwbouwondernemingen kan het aantal arbeiders van de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
De arbeiders die de onderstaande machines besturen, dienen evenwel, wanneer de machines een vermogen ontwikkelen van minstens 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één jaar teruggebracht voor arbeiders die in centra voor bestuurders van machines van burgerlijke bouwkunde erkend door het "Fonds voor Vakopleiding voor het bouwbedrijf", met succes vakcursussen of cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asfaltgietmachines met doseerinrichting en silo's;
- drukwalsen op ballast banden, motorisch aangedreven of gesleept;
- dieseldumpers;
- emmergraafmachines op rupsbanden, diesel of elektrisch;
- portaalkranen;
- torenkranen met een minimumcapaciteit van 50 ton/meter;
- wegenschaafmachines voor koolwaterstofverhardingen;
- dieselmotorscrapers met 2 of 3 assen, zelfladers, diesel of elektrisch;
- nivelleermachines met dieselmotor;
- lepelexcavatoren, grijpers of draglines, op rupsbanden, elektrisch, diesel of dieselelektrisch;
- lepelexcavatoren, grijpers of draglines op vrachtwagen gemonteerd;
- hydraulische bediende lepelexcavatoren en graafmachines, op rupsbanden of op vrachtwagen gemonteerd;
- grondverplaatsers en dieselladers, op rupsbanden of luchtbanden;
- duwtractoren op luchtbanden;
- dieselwalsrollen (type "driewieler" of "tandem") met gladde loopvlakken, motorisch aangedreven trilwalsen met gladde loopvlakken;
```

### pc124-training-employment-cao-2021-12-16 p-82cf51c9af731379d2ac7c44 (context by lk-9833ef01-98de-4980-8e0b-4f8c06c54480)

```text
Artikel 24. Het Beheerscomité bedoeld in artikel 23 Article 24. Le Comité de gestion prévu à l'article
van de statuten van Constructiv bepaalt de 23 des statuts de Constructiv détermine les
voorwaarden waarbij de uitzendkrachten conditions selon lesquelles les travailleurs
technische- of beroepsopleidingen kunnen volgen intérimaires pourront suivre des formations
tijdens de duurtijd van hun uitzendcontract. techniques ou professionnelles pendant la durée
de leur contrat de travail intérimaire.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 9
Afdeling 2. Specifieke regels voor veiligheids- Section 2. Règles spécifigues aux formations
opleidingen en matière de sécurité
```

### pc124-training-employment-cao-2021-12-16 p-b3d2ede81dc6bb04153e760d (cited by lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

```text
Artikel 25. De arbeiders die geen 5 jaar anciënniteit Article 25. Les ouvriers qui n'ont pas 5 ans
in de sector hebben, kunnen een d'ancienneté dans le secteur peuvent bénéficier
veiligheidsopleiding van minimaal 16 uur volgen. d'une formation en matière de sécurité d'une durée
Deze opleiding wordt verdeeld in 8 uur theoretische minimale de 16 heures. Cette formation se répartit
veiligheidsopleiding en 8 uur veiligheidsopleiding en 8 heures de formation théorique à la sécurité et
die specifiek gericht is op het beroep dat de en 8 heures de formation à la sécurité spécifique
arbeider in de onderneming uitoefent. au métier que l'ouvrier exerce dans l'entreprise.
Een specifieke collectieve arbeidsovereenkomst Les modalités d'application et de dispense
regelt de toepassing en de eventuele vrijstelling van éventuelle font l'objet d'une convention collective
de regels. de travail spécifique.
```

### pc124-training-employment-cao-2021-12-16 p-f06e3deaebab29c521c5e249 (cited by lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

```text
Artikel 26. De sectorintreders zonder Article 26. Les ouvriers entrant dans le secteur
bouwopleiding dienen een veiligheidsopleiding te sans formation en construction doivent pouvoir
kunnen volgen. De inhoud ervan dient aangepast te suivre une formation sécurité. Le contenu de celle-
zijn aan de aard van de functie en van het bedrijf en ci doit être adapté à la nature de la fonction et de
voorziet in een gefaseerde invulling. Deze l'entreprise et prévoir la possibilité d'être complété
opleidingen worden ontwikkeld door Constructiv. de manière échelonnée. Ces formations sont
développées par Constructiv.
Afdeling 3. Procedureregels Section 3. Règles de procédure
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d6695e47b10aa76b3a5ed4f9 (context by lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830)

```text
§ 8. Er wordt aanbevolen om in de ondernemingen een mobiliteitsplan op te stellen in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
HOOFDSTUK XVI. - Kost en huisvesting
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-4d2263afde0ba370210ec1a6 (cited by lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830)

```text
Art. 31. Wanneer de arbeider werkzaam is op een werkplaats die zo ver van zijn woonplaats verwijderd is, dat hij onmogelijk dagelijks naar huis kan terugkeren, moet de werkgever hem naar behoren kost en huisvesting verstrekken.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-6a4a821b7c6a9c30383e7bf5 (cited by lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830)

```text
Art. 32. De werkgever kan zich door uitkering van een vergoeding voor kost en huisvesting per werkdag, van de verplichting voorzien bij artikel 31 kwijten.
De vergoedingen geldig vanaf 1 januari 2009 bedragen :
- huisvestingsvergoeding : 11,55 EUR;
- kostvergoeding : 23,81 EUR.
Deze bedragen worden bij het begin van elk kwartaal aangepast aan de evolutie van het indexcijfer der consumptieprijzen. De nieuwe bedragen van de vergoedingen zijn gelijk aan de basisbedragen vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 3de lid wordt verstaan onder :
- basisbedragen : de bedragen geldig op 1 januari 2009;
- het nieuwe indexcijfer : het gemiddelde van de indexcijfers van de consumptieprijzen voor de eerste 2 maanden van het kwartaal voorgaand aan het kwartaal waarin de aanpassing gebeurt;
- het aanvangsindexcijfer : 112,525.
Het bedrag van die vergoedingen wordt evenwel slechts aangepast wanneer de koppeling aan het indexcijfer volgende weerslag heeft :
a) verhoging of verlaging met 0,02 EUR voor de huisvestingsvergoeding;
b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding.
HOOFDSTUK XVII. - Kosten verbonden
aan medische schifting en tachograaf
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ee090cfdca404488847aa2e8 (context by lk-c0965c31-8f32-40eb-ba2a-b3f804540976)

```text
Art. 28. 's Nachts gepresteerde uren tussen 22 en 6 uur worden betaald tegen 125 pct. van het loon.
ln dit geval wordt er eveneens een half uur dienstonderbreking voor schafttijd toegekend, zonder loonverlies.
Voor de werken die de invloed van de getijden ondergaan (zoals werken aan dijken en golfbrekers), worden de 's ochtends tussen 6 en 7 uur en 's avonds tussen 18 en 22 uur gepresteerde uren betaald tegen 115 pct. van het loon.
Deze bepaling mag echter niet tot gevolg hebben dat het bedrag vermindert van hetgeen de werkgever tot hiertoe in het kader van de beschikkingen eigen aan de onderneming, toekende.
HOOFDSTUK XIV. - Gereedschap
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-2a779b891fc0aace5e1de871 (cited by lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 29. A. Vergoeding voor slijtage aan gereedschap
1° Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid, dient uitgekeerd te worden aan de marmerbewerkers en steenhouwers, die in het bezit zijn van het gereedschap, vermeld in de lijsten die op hen betrekking hebben.
2° Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de schrijnwerkers, timmerlieden en trapmakers, werkzaam in een schrijnwerkerij, en in het bezit van het gereedschap, vermeld in de lijsten die op hen betrekking hebben.
3° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de loodgieters-zinkbewerkers die in het bezit zijn van het in goede staat verkerende gereedschap, vermeld in de lijst die op hen betrekking heeft.
4° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de stukadoors die in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
5° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen, die op de bouwplaats in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
6° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de metselaars die op de bouwplaats in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
7° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de witsteenzagers en -houwers, beeldhouwers en beeldhouwers ornamentwerkers, die met eigen gereedschap werken.
8° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de bevloerders die in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heett.
De gereedschapslijsten waarvan hierboven sprake zijn die welke het voorwerp uitmaken van artikel 3 van de beslissing van 27 juni 1963 van het Paritair Comité voor het bouwbedrijf, algemeen verbindend verklaard bij koninklijk besluit van 5 september 1963 (Belgisch Staatsblad van 21 september 1963).
De betaling van de vergoeding wegens slijtage aan gereedschap wordt afhankelijk gesteld van het bezitten van alle in de lijst opgenomen werktuigen.
Het gebeurlijk ontbreken van bepaalde werktuigen die niet noodzakelijk zijn voor het uitvoeren van een werk op een bepaalde dag, mag geen reden betekenen om de vergoeding niet te betalen.
De vergoedingen moeten tweemaal per jaar worden uitgekeerd : dit wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de arbeider niet meer tot het bedrijf behoort, dient men hem het verschuldigde bedrag uit te betalen tegelijk met de eindloonafrekening).
B. Verlening van gereedschap
De ruwbouwondernemingen zijn verplicht aan de grondwerkers en ijzervlechters aile gereedschappen ter hand te stellen die zij voor hun werk nodig hebben.
HOOFDSTUK XV. - Tegemoetkoming in de reiskosten
```

### pc124-training-employment-cao-2021-12-16 p-ff4a9d59533416a6be3d028d (context by lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

```text
Artikel 27. Een afzonderlijke collectieve Article 27. Une convention collective de travail
arbeidsovereenkomst regelt de procedureregels en distincte détermine les règles de procédure et les
de bijzondere voorwaarden voor de toepassing van modalités particulières d'application des régimes
de door dit hoofdstuk georganiseerde de formation organisés par ce chapitre.
opleidingsstelsels.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-dbdc65da98e08760d0f47616 (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-b8a3eb8ebfedafa01f601243 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
quotidien Indemnité
de mobilité
Carte train
hebdomadaire Montant journalier Carte train
hebdomadaire Montant journalier
1 5,50 77 52,00 5,7288
2 6,10 78 52,00 5,8032
3 6,70 79 52,00 5,8776
4 7,30 80 52,00 5,9520
5 11,00 0,3720 81 54,00 6,0264
6 11,70 0,4464 82 54,00 6,1008
7 12,40 0,5208 83 54,00 6,1752
8 13,10 0,5952 84 54,00 6,2496
9 13,80 0,6696 85 54,00 6,3240
10 14,50 0,7440 86 56,00 6,3984
11 15,20 0,8184 87 56,00 6,4728
12 15,90 0,8928 88 56,00 6,5472
13 16,60 0,9672 89 56,00 6,6216
14 17,30 1,0416 90 56,00 6,6960
15 18,00 1,1160 91 58,00 6,7704
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-786e805b009e4fdab2fc40f9 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
329 101,00 20,3322 35,4004
330 101,00 20,3940 35,5080
331 101,00 20,4558 35,6156
332 101,00 20,5176 35,7232
333 101,00 20,5794 35,8308
334 101,00 20,6412 35,9384
335 101,00 20,7030 36,0460
337 101,00 20,8266 36,2612
338 101,00 20,8884 36,3688
339 101,00 20,9502 36,4764
340 101,00 21,0120 36,5840
341 101,00 21,0738 36,6916
342 101,00 21,1356 36,7992
343 101,00 21,1974 36,9068
344 101,00 21,2592 37,0144
345 101,00 21,3210 37,1220
346 101,00 21,3828 37,2296
347 101,00 21,4446 37,3372
348 101,00 21,5064 37,4448
349 101,00 21,5682 37,5524
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-799243b4fad5c01f519fb8ee (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
350 101,00 21,6300 37,6600
* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug).
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 3 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010
Barema A. Arbeiders die met de trein reizen (geldig vanaf 1 juli 2009)
Afstand in km Treinkaart per week Dagbedrag
Dagelijkse verplaatsing Mobiliteitsvergoeding
Distance en km Déplacement quotidien Indemnité de mobilité
Carte train hebdomadaire Montant journalier
1 5,50
2 6,10
3 6,70
4 7,30
5 11,00 0,4090
6 11,70 0,4908
7 12,40 0,5726
8 13,10 0,6544
9 13,80 0,7362
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-230a09cf5286a360dd30e414 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
10 14,50 0,8180
11 15,20 0,8998
12 15,90 0,9816
13 16,60 1,0634
14 17,30 1,1452
15 18,00 1,2270
16 18,70 1,3088
17 19,40 1,3906
18 20,10 1,4724
19 20,90 1,5542
20 21,60 1,6360
21 22,30 1,7178
22 23,00 1,7996
23 23,70 1,8814
24 24,40 1,9632
25 25,00 2,0450
26 26,00 2,1268
27 26,50 2,2086
28 27,00 2,2904
29 28,00 2,3722
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-281f185e4acb9a6f71a21801 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
130 72,00 10,6340
131 74,00 10,7158
132 74,00 10,7976
133 74,00 10,8794
134 74,00 10,9612
135 74,00 11,0430
136 76,00 11,1248
137 76,00 11,2066
138 76,00 11,2884
139 76,00 11,3702
140 76,00 11,4520
141 78,00 11,5338
142 78,00 11,6156
143 78,00 11,6974
144 78,00 11,7792
145 78,00 11,8610
146 81,00 11,9428
147 81,00 12,0246
148 81,00 12,1064
149 81,00 12,1882
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-96bee57af2769aa29afad7d3 (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
150 81,00 12,2700
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 4 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010
Barema B. Arbeiders die zich met andere
vervoermiddelen verplaatsen (geldig vanaf 1 juli 2009)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Bedrag per dag
Werkelijke totale afstand per dag* Bedrag per week Passagier Bestuurder
Distance en km Déplacement quotidien Indemnité de mobilité
Montant par jour
Distance totale réelle par jour* Montant par semaine Passager Chauffeur
1 0,1237
2 0,2474
3 0,3711
4 0,4948
5 0,6185
6 0,7422
7 0,8659
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-a9b4f0f18d5ffd8ea7c57d2e (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
8 0,9896
9 1,1133
10 11,00 0,4850 1,2370
11 11,35 0,5335 1,3607
12 11,70 0,5820 1,4844
13 12,05 0,6305 1,6081
14 12,40 0,6790 1,7318
15 12,75 0,7275 1,8555
16 13,10 0,7760 1,9792
17 13,80 0,8245 2,1029
18 14,50 0,8730 2,2266
19 14,85 0,9215 2,3503
20 15,20 0,9700 2,4740
21 15,55 1,0185 2,5977
22 15,90 1,0670 2,7214
23 16,25 1,1155 2,8451
24 16,60 1,1640 2,9688
25 16,95 1,2125 3,0925
26 17,30 1,2610 3,2162
27 17,65 1,3095 3,3399
```

