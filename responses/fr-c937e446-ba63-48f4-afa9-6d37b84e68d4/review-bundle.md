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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at 7296a53ad6c21026990126b5a96b15aec78d6e05"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at 7296a53ad6c21026990126b5a96b15aec78d6e05"
 }
]
```

## lk-61cb3c93-7f69-46b9-811f-b511e31d9d87

- inputSha256: `f633b59ae10c9f2cf73a77360a3b934f022c16c7b71ec090f4cb418688429c64`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-7bf155de1d511babb4a9e538 (context), pc124-cao-2026-07-02-rest-days/p-540370a5781371c6cb256050 (cited), pc124-cao-2026-07-02-rest-days/p-810de7150d9e4e2934dbbe79 (context), pc124-cao-2026-07-02-rest-days/p-4ac674d93e127c7d50961746 (context), pc124-cao-2026-07-02-rest-days/p-e2a944e169d37944f68e92c7 (cited), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-61cb3c93-7f69-46b9-811f-b511e31d9d87","kind":"financial","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 art. 9 § 4): pro rata rest-day allowance for workers whose fixed-term contract of at least 3 months ended and who are involuntarily fully unemployed during the rest days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-540370a5781371c6cb256050","quote":"§ 4. Deze vergoeding wordt pro rata temporis § 4. Cette indemnité est octroyée pro rata"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-540370a5781371c6cb256050","quote":"toegekend aan de arbeiders die verbonden zijn temporis aux ouvriers qui ont été liés par un"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-540370a5781371c6cb256050","quote":"geweest voor een bepaalde tijd van minstens 3 contrat de travail à durée déterminée d'au moins"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-540370a5781371c6cb256050","quote":"maanden en in volledige onvrijwillige 3 mois et qui sont en chômage involontaire"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-540370a5781371c6cb256050","quote":"werkloosheid zijn tijdens de periode van de complet au moment de la période des jours de"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e2a944e169d37944f68e92c7","quote":"§ 2. Deze vergoeding valt ten laste van § 2. Cette indemnité est à charge de Constructiv"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"PC 124 blue-collar worker who was bound by a fixed-term employment contract of at least 3 months and is involuntarily fully unemployed during the period of the rest days.","evidenceIds":["e2","e3","e4","e5"]},"action":{"text":"Receives the rest-day allowance of art. 9 (borne by Constructiv) pro rata temporis.","evidenceIds":["e1","e6"]},"conditions":[{"text":"Contract for a fixed term of at least 3 months; full involuntary unemployment at the time of the rest-day period.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Fixed-term contract of at least 3 months; allowance pro rata temporis (the pro rata method is not specified in § 4).","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passage: p-540370a5781371c6cb256050 (art. 9 § 4); p-e2a944e169d37944f68e92c7 (§ 2) is context.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","§ 4 does not say how the pro rata share is computed or that the contract must have ended before the rest days; the second point is an inference from 'involuntarily fully unemployed'. Constructiv's management committee sets rules for special cases (§ 5).","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: relevant only to explain former fixed-term workers' entitlement; Flie does not compute or pay it.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e9"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8

- inputSha256: `3c692a0e9559343a26b0b3aabf37fafb6554bf2ffc2268948df576d07eaa4a44`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-44bc9a532521fa46c0273ac3 (context), pc124-training-employment-cao-2021-12-16/p-e6ec923666cf5e909b3a7840 (cited), pc124-training-employment-cao-2021-12-16/p-3370e2b03b034837c2aa3739 (cited), pc124-training-employment-cao-2021-12-16/p-f480da733cdbc1945baea741 (cited), pc124-training-employment-cao-2021-12-16/p-c6f0fe2586aaee893ca68cbc (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8","kind":"financial","title":"PC 124 training CAO 2021 art. 33 (historical, 2021-2022): winter training at the employer's initiative without first exhausting weekday-training rights; Constructiv refunds EUR 10 per hour, at most 160 hours per winter period","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6ec923666cf5e909b3a7840","quote":"Artikel 33. § 1. De werkgever die het initiatief neemt"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6ec923666cf5e909b3a7840","quote":"winteropleidingen, waarvan de uitvoering wordt"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6ec923666cf5e909b3a7840","quote":"toepassen zonder te moeten wachten tot de"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6ec923666cf5e909b3a7840","quote":"uitputting van het recht van de onderneming op de"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3370e2b03b034837c2aa3739","quote":"§ 2. De winteropleiding kan enkel worden"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3370e2b03b034837c2aa3739","quote":"georganiseerd door een opleidingscentrum dat over"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"§ 3. Constructiv neemt een deel van de kosten voor"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"betaalt aan de werkgever een forfaitair bedrag van"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"€ 10 per effectief gevolgd opleidingsuur terug, met"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"een maximum van 160 uur per winterperiode."},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"gratis door het opleidingscentrum wordt"},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"georganiseerd, zal Constructiv dit bedrag van € 10"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"Het opleidingscentrum moet op voorhand het"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e19","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 employer that takes the initiative to use the winter-training scheme coordinated by Constructiv.","evidenceIds":["e1","e2"]},"action":{"text":"May apply the scheme without waiting until the company's weekday-training rights (chapter 2) are exhausted; Constructiv bears part of the training cost by refunding the employer a flat amount per hour actually followed.","evidenceIds":["e3","e4","e7","e8","e9"]},"conditions":[{"text":"Context (art. 33 § 2): winter training can only be organised by a centre with structural sector recognition under the listed partners.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"If the training centre provides the training free of charge, Constructiv pays the EUR 10 directly to the centre, which must send the training programme and cost structure in advance.","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e14"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2.","evidenceIds":["e15","e16","e17","e18"]}],"quantities":[{"text":"EUR 10 per hour actually followed, maximum 160 hours per winter period.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-e6ec923666cf5e909b3a7840 and p-f480da733cdbc1945baea741, art. 33 §§ 1 and 3; § 2 (p-3370e2b03b034837c2aa3739) is context).","The list of partners in art. 33 § 2 is partly garbled in the PDF text layer (page 13, bottom). 'Winter period' is not defined in the passages read. Winter training interacts with temporary unemployment for bad weather (allowances paid during scheduled winter training do not reduce the construction-allowance credit under later CAOs); that link was not researched for 2021-2022.","For Flie: winter-training hours per worker per winter period would be the counted quantity; the refund goes to the employer, not to the worker.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text could not be read (ejustice rejected the scripted request).","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e19"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e19"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05

- inputSha256: `3a814e05eaada91ea1c9b16bc1f60684fa99554bdac5bde9e50ff76af20773a9`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-27500b15bb47e5557b584b78 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-0b9219f38e369a079b7d443f (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7fcfddc7158fbbb91009d65b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05","kind":"deadline","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 15; expired): pay before the end of the pay day; on dismissal wages settled at the end of the notice or within four days, with the bad-weather and loyalty stamp cards","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"De uitbetaling van het loon aan de arbeiders geschiedt normaal voor het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"moet hem eveneens zijn \"weerverletkaart\" en zijn \"getrouwheidskaart\" voorzien van de nodige zegels, overhandigd worden."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer of blue-collar workers under the 2009-2010 agreement.","evidenceIds":["e1"]},"action":{"text":"Normally pays wages before the end of the working day on which pay is due under the work rules; on dismissal, settles the wages due at the end of the notice period or at the latest within four days after it, and hands over the bad-weather and loyalty stamp cards with the required stamps.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Without prejudice to the Act of 12 April 1965 on the protection of wages.","evidenceIds":["e4"]}],"timing":[{"text":"Final wages at the end of the notice period or within four days after it; the stamp cards within the periods set by the relevant agreement.","evidenceIds":["e2","e3"]},{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e5","e6"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-0b9219f38e369a079b7d443f (art. 15, last paragraphs).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-c6ec76a3. The periods for handing over the stamp cards are in a separate agreement that was not read. The paper stamp cards were later replaced by other Constructiv procedures (not verified here).","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: added the binding-status timing entry (e7, e8, e9, e10, e11, e12, e13) and qualified 'made generally binding' in the source limitation, in the same wording as lk-2a2135ab. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-2a2135ab and lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e6"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e6"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef

- inputSha256: `1c8b57728904d0ab6e881875e8613cad42f70116fbaee7508cde538fbe1ed330`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-ae6897cb1eee89d4cde37bbf (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-5447b9a1501850c1f4d35b94 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e7d89355588ceffcccb2da26 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef","kind":"threshold","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 10; expired): operators of listed civil-engineering machines of at least 50 PK (metric horsepower) paid the category IV wage after two years of practice (one year after recognised training)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-5447b9a1501850c1f4d35b94","quote":"Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid kennelijk hoger ligt dan die van de arbeiders van categorie III."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-5447b9a1501850c1f4d35b94","quote":"in de ruwbouwondernemingen kan het aantal arbeiders van de categorie IV de verhouding van"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-5447b9a1501850c1f4d35b94","quote":"De arbeiders die de onderstaande machines besturen, dienen evenwel, wanneer de machines een vermogen ontwikkelen van minstens 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij minstens twee jaar praktijk hebben"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-5447b9a1501850c1f4d35b94","quote":"met succes vakcursussen of cursussen voor versnelde beroepsopleiding hebben gevolgd"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-5447b9a1501850c1f4d35b94","quote":"- torenkranen met een minimumcapaciteit van 50 ton/meter;"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-5447b9a1501850c1f4d35b94","quote":"- hydraulische bediende lepelexcavatoren en graafmachines, op rupsbanden of op vrachtwagen gemonteerd;"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-5447b9a1501850c1f4d35b94","quote":"- dieseldumpers;"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer of workers operating the civil-engineering machines listed in art. 10 (for example diesel dumpers, tower cranes of at least 50 t/m, hydraulic excavators). The rule is placed under point a) of art. 10, on shell-construction firms (ruwbouwondernemingen), and is introduced by 'evenwel' after the one-in-five ratio of that point; whether it is limited to shell-construction firms is not settled by the text.","evidenceIds":["e2","e3","e5","e6","e7"]},"action":{"text":"Pays these operators at least the wage of category IV (the category of workers whose competence is clearly higher than category III) when the machine develops at least 50 PK (metric horsepower) and the operator has at least two years of practice.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The practice period is reduced to one year for workers who successfully followed vocational or accelerated training courses in centres for civil-engineering machine operators recognised by the construction vocational training fund.","evidenceIds":["e4"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e8","e9"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"]}],"quantities":[{"text":"At least 50 PK (metric horsepower); two years of practice, or one year after recognised training.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-5447b9a1501850c1f4d35b94 (art. 10, first part of the machine list); the list continues in p-e7d89355588ceffcccb2da26 (context, not quoted).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-d8834d9f. The full machine list and the name of the training fund are partly in the next passage and were read, not quoted.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the former condition that category IV generally covers workers whose competence is clearly higher than category III and that in shell-construction firms the share of category IV workers may exceed one in five (e1, e2) was removed from conditions (the category IV definition, e1, now supports the action): it is context for art. 10, not a prerequisite of the machine-operator rule. The actor now states that the rule sits under point a) (shell-construction firms) without deciding whether it is limited to them; '50 PK' is now rendered as metric horsepower instead of 'hp'.","LR5 improvement 2026-12-11: added the binding-status timing entry (e10, e11, e12, e13, e14, e15, e16) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e9"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-72b6266c-dd27-41f2-ab5f-db19907c521e

- inputSha256: `d881245aebd24d462b5b4e03dcb1baa2635227fb96d3ecb562bab8a23d216925`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-ad1aa5a00544f4043f15c72d (context), pc124-training-employment-cao-2021-12-16/p-1545778ab61106865117c066 (cited), pc124-training-employment-cao-2021-12-16/p-bf0463d41abfed834c083a36 (context), pc124-training-employment-cao-2021-12-16/p-d4e83977ae0cf4c963569d58 (context), pc124-training-employment-cao-2021-12-16/p-0c8636933c496f96385c8696 (cited), pc124-training-employment-cao-2021-12-16/p-ab3d13a4ed9a1ff9bfc35116 (context), pc124-training-employment-cao-2021-12-16/p-95db7a1671508ce653c0b498 (cited), pc124-training-employment-cao-2021-12-16/p-0613d01be4c6951ec818f51c (context), pc124-training-employment-cao-2021-12-16/p-403ab7e8ec6d66c1fd6a6116 (context), pc124-training-employment-cao-2021-12-16/p-d34e974b62911e2f818487f1 (cited), pc124-training-employment-cao-2021-12-16/p-e6a9334d45901d53efca8c5e (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72b6266c-dd27-41f2-ab5f-db19907c521e","kind":"exception","title":"PC 124 training CAO 2021 art. 55 § 3 (historical, 2021-2022): sector weekday-training intervention and paid-educational-leave advance (arts. 30-31) not cumulable with the sector employment or training premiums","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"bedoelde voordelen mogen niet worden"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"gecumuleerd met de premies die werden"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"§ 3. De bij artikels 30 en 31 van deze overeenkomst"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-0c8636933c496f96385c8696","quote":"arbeidsovereenkomst regelt de toekenning van te-"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-95db7a1671508ce653c0b498","quote":"Constructiv aan de bij artikel 1 bedoelde"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d34e974b62911e2f818487f1","quote":"regeling betaald educatief verlof georganiseerd"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 employer applying for sector training support from Constructiv.","evidenceIds":["e5"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The advantages of art. 30 (Constructiv's flat-rate intervention in weekday-training costs) and art. 31 (training recognised for paid educational leave, with the sector 'reimbursement-subrogation' scheme) may not be cumulated with the employment or training premiums set by the separate collective agreement referred to in art. 55 § 1.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"Agreement in force 1 September 2021 to 31 December 2022.","evidenceIds":["e7"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-1545778ab61106865117c066 (art. 55 § 3); arts. 30 § 1, 31 § 1 and 55 § 1 (p-95db7a1671508ce653c0b498, p-d34e974b62911e2f818487f1, p-0c8636933c496f96385c8696) are context outside the package. The separate premiums agreement referred to in art. 55 § 1 is not identified by date in the text and was not read.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 55 § 3.","Successor 2023 rule: existing proposition lk-88086299-df3e-4dad-bac4-7b5dd048826b (art. 62 § 3 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, this matters only if the office records which sector support was claimed for a training; Flie does not claim support.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e12, e13, e14): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e15"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e15"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-7f5f1785-9353-429a-91e7-9a598bafd168

- inputSha256: `ae9c41243692c3b025e43ec916fde7f83167744f7ead97f5830b3e02ea834826`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-7e2d08947078792eb5449932 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d35f2fce6f441104bb384bc9 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-594f940538117a3cc870862a (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f5f1785-9353-429a-91e7-9a598bafd168","kind":"obligation","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 25; expired): employer provides rain and cold protective clothing to exposed workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-d35f2fce6f441104bb384bc9","quote":"De werkgevers zijn verplicht beschermingskledij tegen regen en koude ter beschikking te stellen van de arbeiders die aan dergelijk weer zijn blootgesteld."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-d35f2fce6f441104bb384bc9","quote":"De kledij moet de bescherming geven zoals bepaald in het ARAB, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."}],"actor":{"text":"PC 124 employer with workers exposed to rain and cold.","evidenceIds":["e1"]},"action":{"text":"Must make protective clothing against rain and cold available to those workers.","evidenceIds":["e1"]},"conditions":[{"text":"The clothing must give the protection required by the ARAB, the Code on well-being at work and the Act of 4 August 1996 with its implementing decrees.","evidenceIds":["e2"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-d35f2fce6f441104bb384bc9 (art. 25).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement made generally binding. Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-eae89cc0; the welfare-at-work duties on personal protective equipment apply independently.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: binding force for 2009-2010 qualified. The royal decree of 20 September 2012 appears in the Official Gazette of 16 October 2012 (p-8c6138092bfe9397c4fe90dc). Under art. 32 of the Act of 5 December 1968 (p-0bdd4ed71d11f396d4bbc92d) a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so not before 16 October 2011; under art. 33 (p-6f9801d9ef90a1d85a94b6e4) the binding decree of a fixed-term agreement ceases to have effect when that term expires, and this agreement is fixed-term and ended on 31 December 2010 (art. 35, p-37b83310721b7986d222f4a6). General binding force for 2009-2010 is therefore doubtful, and 'made generally binding' in the source line and 'Applied from 1 January 2009 to 31 December 2010' in timing must be read with that limit. Whether and on what basis the agreement bound a given employer in 2009-2010 (for example as an ordinary agreement under arts. 19 and 26 of the Act, given that it was concluded only on 13 October 2011, or through the agreements of 21 June 2007 and 14 May 2009 it replaces) was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound. Same limit as in lk-f32cc4e9."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e4"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e4"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d

- inputSha256: `4378071c62d97ac88c5eff885082017b2924ed610d6f72d01bc63a4823159a72`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-34b77234063af1953e621857 (context), pc124-cao-2026-07-02-rest-days/p-484d43d3114f13e8a1ad6189 (cited), pc124-cao-2026-07-02-rest-days/p-dbaf41ad8bc31479443fefae (context), pc124-cao-2026-07-02-rest-days/p-3083ccfa31ebbd64494e812b (context), pc124-cao-2026-07-02-rest-days/p-153ebf54326a9a1a58166e7b (cited), pc124-cao-2026-07-02-rest-days/p-050ea9750804db43f089030d (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d","kind":"obligation","title":"PC 124 rest days 2028 (CAO 2 July 2026 art. 6): one national set of six rest days on 31 October, 2 and 3 November and 27, 28 and 29 December 2028","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-484d43d3114f13e8a1ad6189","quote":"Artikel 6. Voor 2028 moeten de rustdagen Article 6. Pour 2028, les jours de repos visés à"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-484d43d3114f13e8a1ad6189","quote":"Dinsdag 31 oktober 2028; Le mardi 31 octobre 2028 ;"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-484d43d3114f13e8a1ad6189","quote":"Donderdag 2 november 2028; Le jeudi 2 novembre 2028 ;"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-484d43d3114f13e8a1ad6189","quote":"Vrijdag 3 november 2028; Le vendredi 3 novembre 2028 ;"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-484d43d3114f13e8a1ad6189","quote":"Woensdag 27 december 2028; Le mercredi 27 décembre 2028 ;"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-484d43d3114f13e8a1ad6189","quote":"Donderdag 28 december 2028; Le jeudi 28 décembre 2028 ;"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-484d43d3114f13e8a1ad6189","quote":"Vrijdag 29 december 2028. Le vendredi 29 décembre 2028."},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-153ebf54326a9a1a58166e7b","quote":"komst is vantoepassing op de werkgevers van de travail s'applique aux employeurs des"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"Employers and blue-collar workers under Joint Committee 124 (and agency workers placed with them, art. 1).","evidenceIds":["e8"]},"action":{"text":"Take the 6 rest days of art. 2 for 2028 on the fixed dates listed in art. 6; unlike 2027, the text sets a single list without regimes A and B.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"timing":[{"text":"Rest days 2028: Tuesday 31 October, Thursday 2 November, Friday 3 November, Wednesday 27 December, Thursday 28 December and Friday 29 December 2028.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},{"text":"Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passages: p-484d43d3114f13e8a1ad6189 (art. 6) and p-df0c2846f757a89324db3862 (art. 19); p-153ebf54326a9a1a58166e7b (art. 1) is also assigned.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","The royal decree no. 213 rest days for 2028 (royal decree of 4 October 2026, archived as pc124-rest-days-royal-decree-2026-10-04: 4-7 January, 26 May and 30 October 2028) are separate and covered by batch P1-042. Art. 12 (not assigned) suspends the employer's notice period from 27 to 29 December 2028.","The absence of regimes for 2028 is read from art. 6 and from art. 9 § 5, which refers only to 2027 rest days that differ between regimes A and B.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: a company calendar for 2028 can use one national list of CAO rest days for all PC 124 blue-collar workers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: whom agreement 200903/CO/124 binds while it is not generally binding. Under art. 19 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-384076158ee5caffb9ca3388) it binds, from its entry into force on 1 November 2026, the signatory organisations, their member employers and all workers of a bound employer. Under art. 26 (passage p-a697d61c3b1144682431b98f) its clauses on individual relations between employer and worker also bind the other employers and workers of PC 124 within its scope, fifteen days after the Gazette deposit notice (17 August 2026, cao-deposit-notice-2026-08-17, passage p-d7775e56fefc91e4569c3343; so in practice from 1 November 2026), unless the individual employment contract contains a contrary written clause. Which of its clauses are clauses on individual relations (rather than collective ones, such as company-level choices and notifications) is not settled here. A binding royal decree, if published, may take effect up to one year back (art. 32) and would remove the contrary-clause opt-out. No claim changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e11"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4

- inputSha256: `8aa5ad42258b943ef1bac6278f6db8ebc84f7a05ca417b62f85e3abb774930e9`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-f480da733cdbc1945baea741 (context), pc124-training-employment-cao-2021-12-16/p-c6f0fe2586aaee893ca68cbc (cited), pc124-training-employment-cao-2021-12-16/p-69788da4426985f03bda3db5 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4","kind":"financial","title":"PC 124 training CAO 2021 art. 34 § 1 (historical, 2021-2022): EUR 55 per training day of at least 8 hours from Constructiv to construction workers who fully and successfully complete a winter training at the employer's request","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c6f0fe2586aaee893ca68cbc","quote":"Artikel 34. § 1. Constructiv kent aan"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c6f0fe2586aaee893ca68cbc","quote":"bouwvakarbeiders, die op vraag van de werkgever,"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c6f0fe2586aaee893ca68cbc","quote":"een winteropleiding volledig hebben gevolgd en"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c6f0fe2586aaee893ca68cbc","quote":"gunstig hebben beëindigd, een opleidingspremie"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c6f0fe2586aaee893ca68cbc","quote":"toe van € 55 per opleidingsdag van minimaal 8 uur."},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e7","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 construction workers who follow a winter training at their employer's request.","evidenceIds":["e1","e2"]},"action":{"text":"Receive from Constructiv a training premium per training day.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"The worker followed the winter training in full and completed it successfully.","evidenceIds":["e3","e4"]},{"text":"Only training days of at least 8 hours count.","evidenceIds":["e5"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e6"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2.","evidenceIds":["e7","e8","e9","e10"]}],"quantities":[{"text":"EUR 55 per training day of at least 8 hours.","evidenceIds":["e5"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-c6f0fe2586aaee893ca68cbc, art. 34 § 1).","Art. 34 § 2 (p-69788da4426985f03bda3db5, batch P1-043): Constructiv's management committee sets how the premium is applied for and which documents are needed; not covered here.","The premium is paid by Constructiv to the worker; it is not an employer wage item on the text. Whether it is taxable or subject to social security was not researched.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text could not be read (ejustice rejected the scripted request).","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-a9fad893-c801-4aa7-bff6-4594d3333a84 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e11"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-849c8580-7c9d-4845-a986-e24a5e657d3e

- inputSha256: `901b34a0f94dae7bdb3c4bf1d5037059685e28455ba23221739dbb3e2aa65edd`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-c374e5b2223a6ab3f38cda67 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-c43150ef7933588ce4664905 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ae6897cb1eee89d4cde37bbf (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-a1141c34aa668671e87f6589 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-726327e3332f7b2666196682 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-27500b15bb47e5557b584b78 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-5447b9a1501850c1f4d35b94 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-849c8580-7c9d-4845-a986-e24a5e657d3e","kind":"definition","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 8; expired): wage category II A for category II workers of above-average competence, category II workers in marble and stone-cutting firms, and drivers of vehicles under 18 tonnes (category III for truck drivers with at least 3 years' experience, art. 9)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-c43150ef7933588ce4664905","quote":"Tot de categorie II A behoren de arbeiders bedoeld in artikel 7 die naar het oordeel van de werkgever blijk geven van een meer dan gemiddelde bekwaamheid."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-c43150ef7933588ce4664905","quote":"ln de ondernemingen van marmerbewerking en in de ondernenningen waar witte en blauwe steen wordt gehouwen"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-c43150ef7933588ce4664905","quote":"worden de arbeiders zoals bedoeld in artikel 7 beschouwd als arbeiders van de categorie II A."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-c43150ef7933588ce4664905","quote":"De chauffeurs van bedrijfsvoertuigen met een laadvermogen van minder dan 18 ton worden beschouwd ais arbeiders van de categorie II A."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-726327e3332f7b2666196682","quote":"Alleen de werkgever oordeelt de graad van beroepsbekwaamheid van ieder bij hem in dienst zijnde arbeider."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ae6897cb1eee89d4cde37bbf","quote":"De bestuurders van de andere vrachtwagens worden eveneens gelijkgesteld met arbeiders van de categorie III als zij tenminste 3 jaren ervaring hebben."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ae6897cb1eee89d4cde37bbf","quote":"De bestuurders van motorvoertuigen met een nuttig draagvermogen van 18 ton en meer worden gelijkgesteld met arbeiders van de categorie III."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer classifying blue-collar workers in the wage categories of the 2009-2010 agreement.","evidenceIds":["e1","e5"]},"action":{"text":"Classifies in category II A: category II workers (art. 7) who in the employer's judgement show above-average competence; category II workers in marble-working and white and blue stone-cutting firms; drivers of company vehicles with a load capacity below 18 tonnes.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The employer alone judges each worker's degree of professional competence (art. 13).","evidenceIds":["e5"]}],"exceptions":[{"text":"Art. 9, last paragraph: drivers of the other trucks (those below the 18-tonne payload of motor vehicles that art. 9 places in category III) are likewise assimilated to category III workers when they have at least 3 years' experience; such drivers are therefore category III, not II A.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e6","e7"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"]}],"quantities":[{"text":"Load capacity below 18 tonnes for drivers.","evidenceIds":["e4"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-c43150ef7933588ce4664905 (art. 8); p-726327e3332f7b2666196682 (art. 13) is context.","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-e6c17041. The category definitions were later moved to the PC 124 agreements on worker categories (for example 12 June 2014, 123570), which were not read here.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: added the exception of art. 9, last paragraph (p-ae6897cb1eee89d4cde37bbf, quoted in e8 and e9): drivers of trucks other than motor vehicles of 18 tonnes payload and more are assimilated to category III after at least 3 years' experience; the title was qualified. Art. 8 speaks of 'bedrijfsvoertuigen' with a 'laadvermogen' below 18 tonnes and art. 9 of 'vrachtwagens' and 'nuttig draagvermogen'; whether every company vehicle under 18 tonnes is a 'vrachtwagen' in the sense of art. 9 is not settled by the text and stays unknown.","LR5 improvement 2026-12-11: added the binding-status timing entry (e10, e11, e12, e13, e14, e15, e16) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e7"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e7"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7

- inputSha256: `aa5921c906ed6f29a28fb39abbf5815bf0d570a0ac1dfd925c5c2334e1afb5fb`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-27500b15bb47e5557b584b78 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-0b9219f38e369a079b7d443f (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7fcfddc7158fbbb91009d65b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7","kind":"obligation","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 15; expired): equal pay for male and female workers doing the same work, same piece-rate standard and same time wage for the same function","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."}],"actor":{"text":"PC 124 employer under the 2009-2010 agreement.","evidenceIds":["e1"]},"action":{"text":"Ensures equal pay for male and female workers doing the same work.","evidenceIds":["e1"]},"conditions":[{"text":"Equal pay means that piece-rate pay for equal work is set on the same standard and that time-rate pay is the same for the same function.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-0b9219f38e369a079b7d443f (art. 15, equal-pay paragraphs).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement made generally binding. Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The clause refers to art. 141 of the EC Treaty of 25 March 1957 (now art. 157 TFEU); general equal-pay law applies independently of this expired agreement. The 2011 equivalent is lk-e66b3a26.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e5"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e5"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-9833ef01-98de-4980-8e0b-4f8c06c54480

- inputSha256: `bfdf383548249d714cf4b64a8a10656cc6cae04303f63c769d75a91ccc829f1e`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-82cf51c9af731379d2ac7c44 (context), pc124-training-employment-cao-2021-12-16/p-b3d2ede81dc6bb04153e760d (cited), pc124-training-employment-cao-2021-12-16/p-f06e3deaebab29c521c5e249 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9833ef01-98de-4980-8e0b-4f8c06c54480","kind":"reference","title":"PC 124 training CAO 2021 art. 25 (historical, 2021-2022): workers with less than 5 years' seniority in the sector can follow a safety training of at least 16 hours (8 theory, 8 trade-specific); application and exemptions left to a specific CAO","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-b3d2ede81dc6bb04153e760d","quote":"Artikel 25. De arbeiders die geen 5 jaar anciënniteit"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-b3d2ede81dc6bb04153e760d","quote":"in de sector hebben, kunnen een"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-b3d2ede81dc6bb04153e760d","quote":"veiligheidsopleiding van minimaal 16 uur volgen."},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-b3d2ede81dc6bb04153e760d","quote":"Deze opleiding wordt verdeeld in 8 uur theoretische"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-b3d2ede81dc6bb04153e760d","quote":"veiligheidsopleiding en 8 uur veiligheidsopleiding"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-b3d2ede81dc6bb04153e760d","quote":"die specifiek gericht is op het beroep dat de"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-b3d2ede81dc6bb04153e760d","quote":"Een specifieke collectieve arbeidsovereenkomst"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-b3d2ede81dc6bb04153e760d","quote":"regelt de toepassing en de eventuele vrijstelling van"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 manual workers with less than 5 years' seniority in the construction sector.","evidenceIds":["e1","e2"]},"action":{"text":"May follow a safety training of at least 16 hours within the weekday-training scheme.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The training is split into 8 hours of theoretical safety training and 8 hours of safety training specific to the worker's trade in the company.","evidenceIds":["e4","e5","e6"]},{"text":"Application and possible exemption are governed by a specific collective agreement.","evidenceIds":["e7","e8"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e9"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2.","evidenceIds":["e10","e11","e12","e13"]}],"quantities":[{"text":"At least 16 hours (8 + 8).","evidenceIds":["e3","e4","e5"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-b3d2ede81dc6bb04153e760d, art. 25 (section 2, specific rules for safety training)).","The article is permissive ('kunnen ... volgen') and names no specific agreement. The obligatory basic safety training for PC 124 was later set by the CAO of 12 May 2022 (174204/CO/124, made generally binding by royal decree of 17 February 2023, archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023); whether that is the 'specific CAO' meant here was not verified. The statutory basic safety training (royal decree of 7 April 2023) was not read.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text could not be read (ejustice rejected the scripted request).","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e14"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e14"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-98628534-b3b9-40be-a772-20a71cb5b72d

- inputSha256: `fb7106b309203f9813f83dbfe466a6e9ae7b6155f287b0e7a915bbd5240bc8e4`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-dbaf41ad8bc31479443fefae (context), pc124-cao-2026-07-02-rest-days/p-a94bf975356e4547e441caec (cited), pc124-cao-2026-07-02-rest-days/p-4b8091147951353753ffdd62 (cited), pc124-cao-2026-07-02-rest-days/p-4ac674d93e127c7d50961746 (context), pc124-cao-2026-07-02-rest-days/p-ee08ed2f68b95b4bcaf935f1 (cited), pc124-cao-2026-07-02-rest-days/p-3083ccfa31ebbd64494e812b (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-98628534-b3b9-40be-a772-20a71cb5b72d","kind":"deadline","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 art. 8, corrected 24 November 2026): compensatory rest within 7 months (intense activity) or 6 weeks (customer service, Sunday-work cases); untaken days stated on the C4 at termination","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"Artikel 8. De arbeiders die gedurende de Article 8. Les ouvriers occupés au travail"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"tewerkgesteld, hebben recht op inhaalrust. Deze et 6 ont droit au repos compensatoire. Ces jours"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"1° Binnen 7 maanden die volgen op de dag 1° Dans les 7 mois qui suivent le jour au cours"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"artikel9,tweede lid, 1°; application de l'article @, alinéa 2, 1°;"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"2° Binnen 6 weken die volgen op de dag waarop 2° Dans les 6 semaines qui suivent le jour au"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4b8091147951353753ffdd62","quote":"artikel 3,tweede lid, 2° en 3°. application de l'article 3, alinéa 2,2° et 3°."},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4b8091147951353753ffdd62","quote":"Bij beëindiging van de arbeidsovereenkomst, Lorsque le contrat de travail prend fin,"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4b8091147951353753ffdd62","quote":"moet de werkgever het aantal niet-toegekende l'employeur doit mentionner sur le certificat de"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4b8091147951353753ffdd62","quote":"volledige werkloosheid C4. repos compensatoire qui n'ont pas été octroyés."},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ee08ed2f68b95b4bcaf935f1","quote":"- A l'article 8 points 1° et 2°, la référence à l'ar­ - In artikel 8, punten 1° en 2° moet de verwij­"},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ee08ed2f68b95b4bcaf935f1","quote":"(...)\". door \"artikel 7,(...)\"."},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"PC 124 employer of a blue-collar worker who worked on a collective rest day of art. 3 or 6 under one of the exceptions of art. 7.","evidenceIds":["e1","e2"]},"action":{"text":"Grants the worker compensatory rest days; on termination of the employment contract, states the number of compensatory rest days not granted on the unemployment certificate C4.","evidenceIds":["e2","e7","e8","e9"]},"conditions":[{"text":"By the erratum of 24 November 2026, the references in art. 8, 1° and 2° are to art. 7, second paragraph (the exceptions), not art. 3 or the misprinted article in the extracted text.","evidenceIds":["e4","e6","e10","e11"]}],"timing":[{"text":"Within 7 months following the day worked, when the work was done because of a usual period of intense activity (art. 7, second paragraph, 1°).","evidenceIds":["e3","e4"]},{"text":"Within 6 weeks following the day worked, when the work was done in customer service at building-materials traders or in Sunday-work cases (art. 7, second paragraph, 2° and 3°).","evidenceIds":["e5","e6"]},{"text":"Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e12","e13"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passages: p-a94bf975356e4547e441caec (art. 8, first part), p-4b8091147951353753ffdd62 (end of art. 8; the index labels it 'Art. 3') and p-ee08ed2f68b95b4bcaf935f1 (erratum).","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","The extracted Dutch line for 1° reads 'artikel9' and the French 'article @' (OCR damage); the extracted 2° reads 'artikel 3'. The erratum states that the reference in 1° and 2° must read 'artikel 7'. The proposition follows the erratum; check the original PDF.","Whether compensatory rest is paid, and by whom, is not stated in art. 8; the allowance in art. 9 attaches to the rest days themselves.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: a day worked on a collective rest day creates a compensatory-rest balance with a deadline (7 months or 6 weeks from the day worked) and must be reported at contract end (C4); Flie can show the deadline and balance but the C4 is filed by the employer or its social secretariat.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e14"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e14"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830

- inputSha256: `8ad9ba961173a220325fbae23eb3d4175c104188938e5e25a64dd945272ce00c`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-d6695e47b10aa76b3a5ed4f9 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-4d2263afde0ba370210ec1a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-6a4a821b7c6a9c30383e7bf5 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-951be539ae8cb7fcb2d451af (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, arts. 31-32; expired): board and lodging when daily return home is impossible, or a daily allowance of EUR 11.55 (lodging) and EUR 23.81 (board) from 1 January 2009, indexed quarterly","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-4d2263afde0ba370210ec1a6","quote":"Wanneer de arbeider werkzaam is op een werkplaats die zo ver van zijn woonplaats verwijderd is, dat hij onmogelijk dagelijks naar huis kan terugkeren, moet de werkgever hem naar behoren kost en huisvesting verstrekken."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"De werkgever kan zich door uitkering van een vergoeding voor kost en huisvesting per werkdag, van de verplichting voorzien bij artikel 31 kwijten."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"- huisvestingsvergoeding : 11,55 EUR;"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"- kostvergoeding : 23,81 EUR."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"Deze bedragen worden bij het begin van elk kwartaal aangepast aan de evolutie van het indexcijfer der consumptieprijzen."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"- het aanvangsindexcijfer : 112,525."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"a) verhoging of verlaging met 0,02 EUR voor de huisvestingsvergoeding;"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer of a worker working on a site so far from home that a daily return home is impossible.","evidenceIds":["e1"]},"action":{"text":"Must provide proper board and lodging, or may instead pay a board and lodging allowance per working day.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Quarterly indexation: new amount = base amount (1 January 2009) x new index (average consumer price index of the first two months of the previous quarter) / starting index 112.525; adjusted only when the change is at least EUR 0.02 (lodging) or EUR 0.05 (board).","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"Adjusted at the start of each quarter. Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e5","e9","e10"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]}],"quantities":[{"text":"Lodging allowance EUR 11.55 and board allowance EUR 23.81 per working day from 1 January 2009.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-4d2263afde0ba370210ec1a6 (art. 31) and p-6a4a821b7c6a9c30383e7bf5 (art. 32).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalents are lk-0bf95f62 and lk-a82a0bfb. For comparison, the FOD WASO minimum-wage page for PC 124 in force on 1 October 2026 (pc124-minimum-wages-2026, p-df83450e35479e764bf6ae6f, an administrative instruction) shows EUR 16.9503 lodging and EUR 35.4838 board per day; those values were not checked against the current agreement.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: added the binding-status timing entry (e11, e12, e13, e14, e15, e16, e17) and qualified 'made generally binding' in the source limitation, in the same wording as lk-2a2135ab. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-2a2135ab and lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e10"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-c0965c31-8f32-40eb-ba2a-b3f804540976

- inputSha256: `8a651df9265248d04b1816c7dd443193febe30aa510a8fed0e0f83579d9f5086`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-ee090cfdca404488847aa2e8 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-2a779b891fc0aace5e1de871 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1f818e33ccb88efcb4e78851 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0965c31-8f32-40eb-ba2a-b3f804540976","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 29; expired): tool-wear allowance of EUR 0.035 or 0.04 per hour for listed trades owning the tool list for their trade (white-stone sawyers and sculptors: working with their own tools), paid on 15 April and 15 October; separately (art. 29 B), shell-construction firms supply tools to earthworkers and steel fixers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid, dient uitgekeerd te worden aan de marmerbewerkers en steenhouwers"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de stukadoors"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de metselaars"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"De betaling van de vergoeding wegens slijtage aan gereedschap wordt afhankelijk gesteld van het bezitten van alle in de lijst opgenomen werktuigen."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"mag geen reden betekenen om de vergoeding niet te betalen."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"De vergoedingen moeten tweemaal per jaar worden uitgekeerd : dit wil zeggen respectievelijk op 15 april en 15 oktober"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"wanneer de arbeider niet meer tot het bedrijf behoort, dient men hem het verschuldigde bedrag uit te betalen tegelijk met de eindloonafrekening"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"De ruwbouwondernemingen zijn verplicht aan de grondwerkers en ijzervlechters"},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de schrijnwerkers, timmerlieden en trapmakers, werkzaam in een schrijnwerkerij, en in het bezit van het gereedschap"},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de loodgieters-zinkbewerkers die in het bezit zijn van het in goede staat verkerende gereedschap"},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen, die op de bouwplaats in het bezit zijn van het gereedschap"},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de metselaars die op de bouwplaats in het bezit zijn van het gereedschap"},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de witsteenzagers en -houwers, beeldhouwers en beeldhouwers ornamentwerkers, die met eigen gereedschap werken."},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer of workers in the trades listed in art. 29 A who own the tools on the list for their trade: marble workers and stonemasons; joiners, carpenters and stair-makers working in a joinery workshop (2°); plumbers-zinc workers whose tools are in good condition (3°); plasterers; carpenters and formwork carpenters of shell-construction firms, and bricklayers, who have the tools on the building site (5°, 6°); white-stone sawyers and cutters, sculptors and ornamental sculptors who work with their own tools (7°); floor layers.","evidenceIds":["e1","e2","e3","e4","e12","e13","e14","e15","e16"]},"action":{"text":"Pays a tool-wear allowance per hour of actual work, twice a year. Separately, and not as an exception to the allowance, art. 29 B obliges shell-construction firms to supply earthworkers and steel fixers with all the tools they need for their work; these two trades are not among those entitled to the allowance.","evidenceIds":["e1","e7","e9"]},"conditions":[{"text":"For the trades with a tool list, payment depends on owning all tools on that list (decision of the joint committee of 27 June 1963); 7° (white-stone sawyers and cutters, sculptors and ornamental sculptors) names no list and requires only that they work with their own tools (e16); the occasional absence of tools not needed for a given day's work is no reason to refuse the allowance.","evidenceIds":["e5","e6","e16"]}],"timing":[{"text":"Paid on 15 April and 15 October; for a worker who has left, with the final pay settlement.","evidenceIds":["e7","e8"]},{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e10","e11"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"EUR 0.04 per hour of actual work (marble workers and stonemasons, carpenters, plumbers, shell-construction carpenters, white-stone sawyers and sculptors) or EUR 0.035 (plasterers, bricklayers, floor layers).","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-2a779b891fc0aace5e1de871 (art. 29).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Only some of the eight trade rates are quoted; the rest were read. The 2011 equivalent is lk-38f2bf6f. Amounts are 2009-2010 values.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: art. 29 B (shell-construction firms supply earthworkers and steel fixers with all tools, e9) was moved out of exceptions: it is a separate employer obligation, not a derogation from the art. 29 A allowance, and is now stated as such in the action. It was not split into its own record. The per-trade qualifiers of art. 29 A (2° working in a joinery workshop, 3° tools in good condition, 5° and 6° tools on the building site, 7° working with their own tools) were added to the actor with quotes e12 to e16.","LR5 improvement 2026-12-11: added the binding-status timing entry (e17, e18, e19, e20, e21, e22, e23) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9).","LR5 improvement 2026-12-11: the title and the tool-list condition no longer say that every listed trade must own a full tool list: art. 29 A 7° names no list for white-stone sawyers and cutters, sculptors and ornamental sculptors and requires only that they work with their own tools (e16)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e11"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-c19b412f-f125-42ea-ad4e-25c0357fe0fd

- inputSha256: `839d11fc620e170fd4a8669c6bac3e338fed5ac6726b548d024642f06303695f`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-e72824f537129fe39b9fc29e (context), pc124-cao-2026-07-02-rest-days/p-78edadedb095c624f30e634f (cited), pc124-cao-2026-07-02-rest-days/p-25252bcb01422057352db9cf (cited), pc124-cao-2026-07-02-rest-days/p-b3b396287e57d17a4bd18b3c (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c19b412f-f125-42ea-ad4e-25c0357fe0fd","kind":"deadline","title":"PC 124 rest days 2027 (CAO 2 July 2026 art. 4): opting for the other regime by written union agreement by 1 December 2026 or, without a union delegation, by employer decision before 1 December 2026 posted before 15 December 2026, notified to Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"Artikel 4. Wanneer voor de rustdagen voor 2027 Article 4. Lorsque pour les jours de repos pour"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"op ondernemingsvlak gekozen worden voor de travail, il est possible, au niveau de l'entreprise,"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"toepassing van het andere regime mits d'opter pour l'application de l'autre régime"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"aanwezig is in de onderneming, wordt dit l'entreprise, la décision sera prise"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"samen in een schriftelijk akkoord met de conjointement avec la délégation syndicale"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"1 december 2026; 2026;"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"de werkgever, indien hij het andere regime l'employeur, s'il souhaite appliquer l'autre"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"nemen voor 1 december 2026 en een bericht décembre 2026 et afficher un avis reprenant"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"lokalen van de onderneming voor 15 l'entreprise avant le 15 décembre 2026."},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-78edadedb095c624f30e634f","quote":"• De werkgever stelt Constructiv in kennis van • L'employeur informe Constructiv de"},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-25252bcb01422057352db9cf","quote":"modaliteiten bepaald door het Comité de gestion visé à l'article 21 des"},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-25252bcb01422057352db9cf","quote":"• Bij gebrek aan akkoord of beslissing om het • A défaut d'accord ou de décision d'appliquer"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-25252bcb01422057352db9cf","quote":"in artikel 3 van deze collectieve arbeids­ cette convention collective de travail est"},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"PC 124 employer whose workers fall under regime A or regime B for the 2027 rest days by the location of their establishment unit (art. 3).","evidenceIds":["e1"]},"action":{"text":"May choose at company level to apply the other regime for the 2027 rest days, following the prescribed procedure, and informs Constructiv of the agreement or decision.","evidenceIds":["e2","e3","e10"]},"conditions":[{"text":"If there is a union delegation in the undertaking, the choice is made jointly in a written agreement with the union delegation by 1 December 2026.","evidenceIds":["e4","e5","e6"]},{"text":"If there is no union delegation, the employer who wishes to apply the other regime takes a decision before 1 December 2026 and posts a notice of that decision in the premises of the undertaking before 15 December 2026.","evidenceIds":["e7","e8","e9"]},{"text":"The employer informs Constructiv of the agreement or decision under the rules set by the management committee referred to in art. 21 of Constructiv's statutes.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Without an agreement or decision within these deadlines, the regime determined by art. 3 (location of the establishment unit) applies.","evidenceIds":["e12","e13"]}],"timing":[{"text":"Deadlines: written union agreement by 1 December 2026; employer decision before 1 December 2026 and posting before 15 December 2026. The agreement enters into force on 1 November 2026.","evidenceIds":["e6","e8","e9","e14"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passage: p-78edadedb095c624f30e634f (art. 4, first part); p-25252bcb01422057352db9cf (rest of art. 4) is a context passage.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","The Dutch text says the union agreement is reached 'tegen 1 december 2026' and the employer decision 'voor 1 december 2026'; the French says 'pour le 1er décembre 2026' and 'avant le 1er décembre 2026'. Whether 'by' includes 1 December was not resolved. The Constructiv management committee's notification rules were not read.","Applies only to the 2027 rest days; there are no regimes in 2028 (art. 6). The 2026 equivalent is lk-05eeba3d.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: the regime actually applied in 2027 per establishment unit is a company fact the administrator must record (with the date of the agreement or posted decision); Flie cannot infer it and must not notify Constructiv itself.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: whom agreement 200903/CO/124 binds while it is not generally binding. Under art. 19 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-384076158ee5caffb9ca3388) it binds, from its entry into force on 1 November 2026, the signatory organisations, their member employers and all workers of a bound employer. Under art. 26 (passage p-a697d61c3b1144682431b98f) its clauses on individual relations between employer and worker also bind the other employers and workers of PC 124 within its scope, fifteen days after the Gazette deposit notice (17 August 2026, cao-deposit-notice-2026-08-17, passage p-d7775e56fefc91e4569c3343; so in practice from 1 November 2026), unless the individual employment contract contains a contrary written clause. Which of its clauses are clauses on individual relations (rather than collective ones, such as company-level choices and notifications) is not settled here. A binding royal decree, if published, may take effect up to one year back (art. 32) and would remove the contrary-clause opt-out. No claim changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e15"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e15"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c

- inputSha256: `725dc4ccaf3e7e688a1da57ffe044bcc14b1f983bd608d366c548d1b99f07b78`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-b3d2ede81dc6bb04153e760d (context), pc124-training-employment-cao-2021-12-16/p-f06e3deaebab29c521c5e249 (cited), pc124-training-employment-cao-2021-12-16/p-ff4a9d59533416a6be3d028d (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c","kind":"reference","title":"PC 124 training CAO 2021 art. 26 (historical, 2021-2022): sector entrants without construction training must be able to follow a phased safety training adapted to job and company, developed by Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"Artikel 26. De sectorintreders zonder"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"bouwopleiding dienen een veiligheidsopleiding te"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"kunnen volgen. De inhoud ervan dient aangepast te"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"zijn aan de aard van de functie en van het bedrijf en"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"voorziet in een gefaseerde invulling. Deze"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"opleidingen worden ontwikkeld door Constructiv."},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"Workers entering the construction sector without construction training (sectorintreders).","evidenceIds":["e1","e2"]},"action":{"text":"Must be able to follow a safety training.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The content is adapted to the nature of the job and of the company and can be completed in phases.","evidenceIds":["e3","e4","e5"]},{"text":"The trainings are developed by Constructiv.","evidenceIds":["e6"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e7"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-f06e3deaebab29c521c5e249, art. 26).","The article sets an access guarantee ('dienen ... te kunnen volgen') but names no duty-bearer, deadline or duration; it is recorded as a reference, not as an employer obligation. The later binding basic safety training CAO of 12 May 2022 (from 15 April 2023 amended to require training within the month after starting on a site; see proposition lk-d756ee0c-d4ec-4833-bbdc-447092947c15) sets the operative duty.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text could not be read (ejustice rejected the scripted request).","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-95942fdc-06ba-48f3-825e-056b16107724 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e12"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e12"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-e5258927-66b3-4b7f-942d-c765c6683d7a

- inputSha256: `bee235ec4b8cb61e63755d03ea6710bf8ba140e9f138ed5416f87133c74d2ac7`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-2a779b891fc0aace5e1de871 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1f818e33ccb88efcb4e78851 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ebbbbf60f47739c35d6b29ac (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12d5efe218a700c3a7f6f7d9 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-84cc046cd1651c18646e7a28 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-027d85355172236bd79669ab (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-dbdc65da98e08760d0f47616 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-b8a3eb8ebfedafa01f601243 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-17d8709ab9f8c7cc0a4eb835 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1faa9c33028c2e0ef7d9d32d (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-c5eb559f06afd76bed146dd6 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-786e805b009e4fdab2fc40f9 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-799243b4fad5c01f519fb8ee (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-230a09cf5286a360dd30e414 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-281f185e4acb9a6f71a21801 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-96bee57af2769aa29afad7d3 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-a9b4f0f18d5ffd8ea7c57d2e (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5258927-66b3-4b7f-942d-c765c6683d7a","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 30 §§ 1-4 and annexes; expired): employer contribution to commuting costs by train scale A or own-means scale B by actual kilometres, with a mobility allowance, no contribution below 10 km a day except for train travel","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-1f818e33ccb88efcb4e78851","quote":"dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten voor de verplaatsingen met de trein."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A)"},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"valorisatietarief van 0,25 EUR per wekelijk afgelegde kilometer."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-dbdc65da98e08760d0f47616","quote":"Barema A. Arbeiders die met de trein reizen (geldig vanaf 1 februari 2009)"},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-1faa9c33028c2e0ef7d9d32d","quote":"Barema B. Arbeiders die zich met andere vervoermiddelen verplaatsen (geldig vanaf 1 februari 2009)"},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-799243b4fad5c01f519fb8ee","quote":"Barema A. Arbeiders die met de trein reizen (geldig vanaf 1 juli 2009)"},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-96bee57af2769aa29afad7d3","quote":"vervoermiddelen verplaatsen (geldig vanaf 1 juli 2009)"},{"id":"e18","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-799243b4fad5c01f519fb8ee","quote":"* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld"},{"id":"e19","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e20","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e26","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer of blue-collar workers travelling between home and the registered office or workplace.","evidenceIds":["e1","e2"]},"action":{"text":"Contributes to the commuting costs: reimbursement of travel costs on the basis of railway tariffs (scale A for train, scale B weekly amounts for own means) plus a mobility allowance; where the employer provides a vehicle, reimbursement for the trip between home and the agreed pick-up point and a mobility allowance for the whole journey.","evidenceIds":["e2","e3","e4","e5","e10","e11"]},"conditions":[{"text":"Workers travel on their own unless the employer provides a vehicle.","evidenceIds":["e1"]},{"text":"Amounts depend on the kilometres actually travelled; the calculation method is agreed at company level; for train travel the distance on the train ticket counts; without a company method or in a dispute, the Mappy route planner decides.","evidenceIds":["e6","e7"]},{"text":"Real total daily distance means the round trip (for example 10 km = 5 km out and 5 km back).","evidenceIds":["e18"]},{"text":"When several means of transport are used, scale A applies to the train section and scale B to the other section, and the amounts are added. Where the scales do not contain all the data needed to calculate the corresponding amount, missing distances below 10 km are valued at a uniform rate of EUR 0.25 per weekly kilometre.","evidenceIds":["e12","e21","e13"]}],"exceptions":[{"text":"No contribution is due if the real total daily distance is less than 10 km, except the reimbursement of train travel.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Annexed scales A and B valid from 1 February 2009 and replaced by new scales from 1 July 2009 (annexes 1-4).","evidenceIds":["e14","e15","e16","e17"]},{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e19","e20"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e22","e23","e24","e25","e26","e27","e28"]}],"quantities":[{"text":"Threshold 10 km real total distance per day; EUR 0.25 per weekly kilometre for missing distances below 10 km, only where the scales lack the data needed.","evidenceIds":["e8","e21","e13"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-1f818e33ccb88efcb4e78851, p-ebbbbf60f47739c35d6b29ac, p-12d5efe218a700c3a7f6f7d9 and p-84cc046cd1651c18646e7a28 (art. 30 §§ 1-4).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Research package rq-03467fbd22bc688ce510bbbab990c83e (batch P1-041). Assigned annex passages p-dbdc65da98e08760d0f47616 (end of art. 37 and heading of annex 1), p-1faa9c33028c2e0ef7d9d32d (heading of annex 2), p-799243b4fad5c01f519fb8ee (footnote of annex 2 and heading of annex 3) and p-96bee57af2769aa29afad7d3 (heading of annex 4) are cited here for the validity dates of the scales and the round-trip definition; the scale rows themselves were not quoted.","Art. 37 (social peace obligations of the signatory organisations, in p-dbdc65da98e08760d0f47616) is institutional and not proposed. The 2011 equivalents are lk-23236fa4, lk-238ccbaf and lk-8b66ad3e; the current regime is the travel CAO of 30 September 2019 as amended in 2023 and 2026.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the EUR 0.25 per weekly kilometre rate is now stated with its prerequisite from § 4, last paragraph (quoted in e21): it applies only where the scales do not contain all the data needed for the calculation.","LR5 improvement 2026-12-11: added the binding-status timing entry (e22, e23, e24, e25, e26, e27, e28) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e20"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e20"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-f32cc4e9-5fef-489f-9931-1da7e29b12db

- inputSha256: `7ad4a83c5f2dff6cf03c1c38d88ed5610a2e6c0d4ab645c18105c0c58ab7c51d`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-27500b15bb47e5557b584b78 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-0b9219f38e369a079b7d443f (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7fcfddc7158fbbb91009d65b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-0ee397963296cfa96de9154a (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ad80bbaaa8d9f9541bf86455 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f32cc4e9-5fef-489f-9931-1da7e29b12db","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 15; expired): wage increases from the set dates, index adjustments from the next pay period, increases added to higher actual wages, no duty to match a previous employer's wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven data."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4."},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ad80bbaaa8d9f9541bf86455","quote":"Gegeven te Trapani, 20 september 2012."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ad80bbaaa8d9f9541bf86455","quote":"Collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."}],"actor":{"text":"PC 124 employer paying blue-collar workers under the 2009-2010 agreement.","evidenceIds":["e3"]},"action":{"text":"Applies wage increases from the dates in art. 4; where it pays wages above the minimums, adds the agreed increases, including quarterly health-index adjustments, to all wages actually paid when the change takes effect.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Paying the art. 4 minimum wages fulfils the employer's obligations; granting higher wages is for the employer alone, subject to the add-on rule.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"A new employer need not pay the higher wage a worker earned with a previous employer and may hire at the art. 4 amounts.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Where pay periods do not start on the first day of the month, index-linked adjustments take effect from the first pay period after the change.","evidenceIds":["e2"]},{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e8","e9"]},{"text":"Binding decree and its time limits: the royal decree of 20 September 2012 making the agreement of 13 October 2011 (working conditions 2009-2010) generally binding appears in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, and under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires; the agreement is fixed-term and ended on 31 December 2010 (art. 35).","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-0b9219f38e369a079b7d443f (art. 15, paragraphs 1-6); the payment-timing and equal-pay paragraphs of the same passage have separate propositions.","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement made generally binding. Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-350a901b. The 2009 minimum wages of art. 4 (for example category I EUR 12.197/h from 1 January 2009, p-84c5a5a3a45687a4ec160e66) and the index mechanism of art. 14 are context, not proposed.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: on the reading of arts. 32 and 33 of the Act of 5 December 1968, the binding decree published on 16 October 2012 could not take effect before 16 October 2011, after the agreement's term (1 January 2009 to 31 December 2010) had ended, so general binding force for 2009-2010 is doubtful; limitation 1's 'made generally binding' must be read with that limit. Whether and on what basis the agreement bound employers in 2009-2010 (for example as an ordinary agreement under arts. 19 and 26 of the Act, given that it was concluded only on 13 October 2011, or through the agreements of 21 June 2007 and 14 May 2009 it replaces) was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e9"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-cao-2026-07-02-rest-days p-7bf155de1d511babb4a9e538 (context by lk-61cb3c93-7f69-46b9-811f-b511e31d9d87)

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

### pc124-cao-2026-07-02-rest-days p-540370a5781371c6cb256050 (cited by lk-61cb3c93-7f69-46b9-811f-b511e31d9d87)

```text
§ 4. Deze vergoeding wordt pro rata temporis § 4. Cette indemnité est octroyée pro rata
toegekend aan de arbeiders die verbonden zijn temporis aux ouvriers qui ont été liés par un
geweest voor een bepaalde tijd van minstens 3 contrat de travail à durée déterminée d'au moins
maanden en in volledige onvrijwillige 3 mois et qui sont en chômage involontaire
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 5
werkloosheid zijn tijdens de periode van de complet au moment de la période des jours de
rustdagen. repos.
```

### pc124-cao-2026-07-02-rest-days p-810de7150d9e4e2934dbbe79 (context by lk-61cb3c93-7f69-46b9-811f-b511e31d9d87)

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

### pc124-cao-2026-07-02-rest-days p-4ac674d93e127c7d50961746 (context by lk-61cb3c93-7f69-46b9-811f-b511e31d9d87, lk-98628534-b3b9-40be-a772-20a71cb5b72d)

```text
Artikel 9. § 1. De rustdagen bepaald bij de Article 9. § 1. Les jours de repos visés aux
artikelen 3 en 6 schorsen de uitvoering van de articles 3 et 6 suspendent l'exécution du contrat
arbeidsovereenkomst en geven recht op een de travail et donnent droit à une indemnité
dagelijkse forfaitaire vergoeding die gelijk is aan forfaitaire quotidienne égale à l'allocation de
de werkloosheidsuitkering, vermeerderd met de chômage, augmentée de l'allocation
aanvullende werkloosheidsuitkering die door complémentaire de chômage octroyée par
Constructiv wordt toegekend. Constructiv.
```

### pc124-cao-2026-07-02-rest-days p-e2a944e169d37944f68e92c7 (cited by lk-61cb3c93-7f69-46b9-811f-b511e31d9d87)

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

### pc124-cao-2026-07-02-rest-days p-8e796c9308e33012be9f24c4 (context by lk-61cb3c93-7f69-46b9-811f-b511e31d9d87, lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d, lk-98628534-b3b9-40be-a772-20a71cb5b72d, lk-c19b412f-f125-42ea-ad4e-25c0357fe0fd)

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

### pc124-cao-2026-07-02-rest-days p-df0c2846f757a89324db3862 (cited by lk-61cb3c93-7f69-46b9-811f-b511e31d9d87, lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d, lk-98628534-b3b9-40be-a772-20a71cb5b72d, lk-c19b412f-f125-42ea-ad4e-25c0357fe0fd)

```text
Artikel 19. Deze collectieve arbeidsovereen­ Article 19. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le
verstrijkt op 31 december 2028. 31 décembre 2028.
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 9
```

### pc124-training-employment-cao-2021-12-16 p-44bc9a532521fa46c0273ac3 (context by lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8)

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

### pc124-training-employment-cao-2021-12-16 p-e6ec923666cf5e909b3a7840 (cited by lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8)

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

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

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

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-27500b15bb47e5557b584b78 (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-0b9219f38e369a079b7d443f (cited by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 15. De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven data.
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt; de toekenning van hogere lonen wordt alleen door de werkgever beoordeeld.
Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen.
De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4.
De uitbetaling van het loon aan de arbeiders geschiedt normaal voor het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald.
Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn.
Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn "weerverletkaart" en zijn "getrouwheidskaart" voorzien van de nodige zegels, overhandigd worden.
Overeenkomstig artikel 141 van het Verdrag van 25 maart 1957 tot oprichting van de Europese Gemeenschap wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten.
Gelijkheid van beloning in de zin van vorig lid houdt in :
a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;
b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie.
HOOFDSTUK VII. - Vaststelling van de lonen
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7fcfddc7158fbbb91009d65b (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 16. De lonen worden bepaald naar gelang van :
a) de beroepsbekwaamheid van de arbeiders (zie artikelen 5 tot 13);
b) de leeftijd van de jonge arbeiders (zie artikel 18).
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1e59f9feb379e19c1b7ba894 (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en ar- beidsters tewerkgesteld krachtens een arbeidsover- eenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-e8339f9fef16ab37d05bfbe6 (cited by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
§ 2. Deze collectieve arbeidsovereenkomst regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010. Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d0bb91de9c5c1a52346cfb3c (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-12ed61cf2ec46070a1b14e99 (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-37b83310721b7986d222f4a6 (cited by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010.
Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-466a897a879c0182a404f445 (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9502b5cd-ea0f-4aae-a0e2-6738d76c59e7, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-8c6138092bfe9397c4fe90dc (cited by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7618c1e186327c29e78fd974 (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-72b6266c-dd27-41f2-ab5f-db19907c521e, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ae6897cb1eee89d4cde37bbf (cited by lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-849c8580-7c9d-4845-a986-e24a5e657d3e)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-5447b9a1501850c1f4d35b94 (cited by lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef, lk-849c8580-7c9d-4845-a986-e24a5e657d3e)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-e7d89355588ceffcccb2da26 (context by lk-6ec025e0-e318-4bb7-8d97-4bf0acaaecef)

```text
- trekkers op rupsbanden uitgerust met hydraulisch bediende angledozer of bulldozer, diesel, met handbediende of automatische overbrenging;
- trilafwerkmachines met effenaar voor betonwegen;
- trilafwerkmachines voor koolwaterstofverhardingen, met of zonder toevoerband, met of zonder laadtrechter;
- trilafwerkmachines voor cementbetonwegen.
Worden eveneens beschouwd ais arbeiders van de categorie IV :
- polyvalente arbeiders;
- ovenmetsers;
- de bestuurders van kranen op luchtbanden waarvan de luchtbanden noodzakelijk zijn voor de uitvoering van de werken op de bouwplaats;
- de werkhuismecaniciens werkzaam in het werkhuis of die herstellingen uitvoeren op de bouwplaats;
- de mecaniciens die voertuigen kunnen onderhou-den en herstellen, de lassers, de elektriciens die tewerkgesteld zijn in de reparatieen onderhoudswerkplaatsen van de ondernemingen evenals de elektriciens-installateurs die tewerkgesteld worden door de ruwbouwondernemingen die meewerken aan de inrichting en het onderhoud van bouwplaatsen, voorzover zij voldoen aan de in de artikelen 9 en 10 gestelde voorwaarden;
- de bedienaars van teersproeimachines op vrachtwagen voor bestrijking;
b) in de dakbedekkingsondernemingen kan het aantal arbeiders van de categorie IV de verhouding van één op drie tewerkgestelde arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten;
c) in de ondernemingen voor het plaatsen van sanitaire installaties, gasverwarmingsinstallaties, de ondernemingen van looden zinkbewerking, kan het aantal arbeiders van de categorie IV, de verhouding van één op vier tewerkgestelde arbeiders overschrijden, ongeacht de beroepsbekwaamheid van deze laatsten;
d) in de tegelzettersondernemingen, al de zogenaamde "tegelplaatsers-plaatsers van gleiswerk";
e) in de ondernemingen voor het plaatsen van centrale verwarmingsinstallaties, nijverheidsventilatie en -leidingen : al de monteerders-lassers;
f) in de ondernemingen voor stukadoors-, cernenten voegwerk en in die waar ornemanisten en stafwerkers tewerkgesteld zijn : de geschoolde arbeiders "stukadoorsafschrijvers van lijstwerk" en "similistukadoors" genaamd.
Onder "afschrijver van lijstwerk" wordt verstaan : de arbeider die de nodige bekwaamheid bezit om zelf het lijstwerk af te schrijven en uit te voeren en hiertoe al het nodige te doen;
g) in de ondernemingen voor afbraak en/of verwijdering van asbest of van asbesthoudende materialen : de arbeiders die zelfstandig de werkplaats kunnen klaarmaken.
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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7e2d08947078792eb5449932 (context by lk-7f5f1785-9353-429a-91e7-9a598bafd168)

```text
Art. 24. In bepaalde gevallen kan men de loonbijslagen bepaald bij de artikelen 22 en 23 samenvoegen.
Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken. Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt.
Net als bij de artikelen 22 en 23 zijn deze loonbijslagen, wegens de bijzondere aard van deze werken, alleen maar verschuldigd voor de tijd waarin bedoelde werken inderdaad worden uitgevoerd.
HOOFDSTUK XI. - Beschermingskleding
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d35f2fce6f441104bb384bc9 (cited by lk-7f5f1785-9353-429a-91e7-9a598bafd168)

```text
Art. 25. De werkgevers zijn verplicht beschermingskledij tegen regen en koude ter beschikking te stellen van de arbeiders die aan dergelijk weer zijn blootgesteld. De kledij moet de bescherming geven zoals bepaald in het ARAB, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten.
HOOFDSTUK XII. - Arbeid in opeenvolgende ploegen
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-594f940538117a3cc870862a (context by lk-7f5f1785-9353-429a-91e7-9a598bafd168)

```text
Art. 26. Bij het berekenen van de vergoeding voor ploegwerk, wordt enkel rekening gehouden met het tijdstip van het etmaal waarop de werken worden uitgevoerd.
Ongeacht de benaming van de verschillende ploegen en ongeacht het uur waarop het werk wordt aangevat of beéindigd, worden de uurprestaties tussen :
- 6 en 14 uur betaald tegen 110 pct. van het loon;
- 14 en 22 uur betaald tegen 110 pct. van het loon;
- 22 en 6 uur betaald tegen 125 pct. van het loon.
```

### pc124-cao-2026-07-02-rest-days p-34b77234063af1953e621857 (context by lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d)

```text
statuten van Constructiv.
```

### pc124-cao-2026-07-02-rest-days p-484d43d3114f13e8a1ad6189 (cited by lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d)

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

### pc124-cao-2026-07-02-rest-days p-dbaf41ad8bc31479443fefae (context by lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d, lk-98628534-b3b9-40be-a772-20a71cb5b72d)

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

### pc124-cao-2026-07-02-rest-days p-3083ccfa31ebbd64494e812b (context by lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d, lk-98628534-b3b9-40be-a772-20a71cb5b72d)

```text
N°: 200903/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail du
van 2juli 2026 2 juillet 2026
Arbeidsduurvermindering Réduction de la durée du travail
Hoofdstuk 1-Toepassingsgebied Chapitre 1er - Champ d'application
```

### pc124-cao-2026-07-02-rest-days p-153ebf54326a9a1a58166e7b (cited by lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d)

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

### pc124-cao-2026-07-02-rest-days p-050ea9750804db43f089030d (context by lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d)

```text
Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de
vastgesteld in toepassing van artikel 2 van het repos fixé en application de l'article 2 de l'arrêté
koninklijk besluit nr. 213van 26 september 1983 royal n° 213 du 26 septembre 1983 relatif à la
betreffende de arbeidsduur in de durée du travail dans les entreprises
ondernemingen die onder het Paritair Comité ressortissant à la Commission paritaire de la
voor het Bouwbedrijf ressorteren, hebben de bij Construction, les ouvriers visés à l'article 1er ont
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

### pc124-cao-2026-07-02-rest-days p-a94bf975356e4547e441caec (cited by lk-98628534-b3b9-40be-a772-20a71cb5b72d)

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

### pc124-cao-2026-07-02-rest-days p-4b8091147951353753ffdd62 (cited by lk-98628534-b3b9-40be-a772-20a71cb5b72d)

```text
artikel 3,tweede lid, 2° en 3°. application de l'article 3, alinéa 2,2° et 3°.
Bij beëindiging van de arbeidsovereenkomst, Lorsque le contrat de travail prend fin,
moet de werkgever het aantal niet-toegekende l'employeur doit mentionner sur le certificat de
inhaalrustdagen vermelden op het bewijs van chômage complet C4 le nombre de jours de
volledige werkloosheid C4. repos compensatoire qui n'ont pas été octroyés.
```

### pc124-cao-2026-07-02-rest-days p-ee08ed2f68b95b4bcaf935f1 (cited by lk-98628534-b3b9-40be-a772-20a71cb5b72d)

```text
FEDERALE OVERHEIDSDIENST SERVICE PUBLIC FEDERAL
Werkgelegenheid, Arbeid Emploi, Travail et
en Sociaal Overleg Concertation sociale
Algemene Directie Collectieve Arbeidsbetrekkingen Direction générale Relations collectives de travail
Afdeling van het sectoraal overleg Division de la concertation sectorielle
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n° 200903/CO/124 CAO nr. 200903/CO/124
du 02/07/2026 van 02/07/2026
Correction dans les deux langues : Verbetering in beide talen :
- A l'article 8 points 1° et 2°, la référence à l'ar­ - In artikel 8, punten 1° en 2° moet de verwij­
ticle 3, (...)" doit être remplacé par "article 7, zing naar "artikel 3,(...)" worden vervangen
(...)". door "artikel 7,(...)".
- A l'article 14, point 5, la référence à l'"article 11" - In artikel 14, punt 5 moet volgens de verwij­
doit être remplacé par "article 15". zing naar "artikel 11" worden vervangen door
"artikel 15".
Décision du Beslissing van
24NOV.2026
Neerlegging-Dépôt: 09/07/2026
Regist-Enregistr.: 16/07/2026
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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-951be539ae8cb7fcb2d451af (context by lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830)

```text
Art. 33. De kosten die verbonden zijn aan de geneeskundige schifting en het geneeskundig toezicht op de bestuurders van motorvoertuigen, ingesteld door het koninklijk besluit van 23 maart 1998 (Belgisch Staatsblad van 30 april 1998), worden gedragen door de werkgever. De administratieve kost wordt terugbetaald door de werknemer, indien hij de onderneming vrijwillig verlaat of ontslagen wordt omwille van dringende reden binnen het jaar van het bekomen van het bewijs.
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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1f818e33ccb88efcb4e78851 (cited by lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 30. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-cao-2026-07-02-rest-days p-e72824f537129fe39b9fc29e (context by lk-c19b412f-f125-42ea-ad4e-25c0357fe0fd)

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

### pc124-cao-2026-07-02-rest-days p-78edadedb095c624f30e634f (cited by lk-c19b412f-f125-42ea-ad4e-25c0357fe0fd)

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

### pc124-cao-2026-07-02-rest-days p-25252bcb01422057352db9cf (cited by lk-c19b412f-f125-42ea-ad4e-25c0357fe0fd)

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

### pc124-cao-2026-07-02-rest-days p-b3b396287e57d17a4bd18b3c (context by lk-c19b412f-f125-42ea-ad4e-25c0357fe0fd)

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

### pc124-training-employment-cao-2021-12-16 p-ff4a9d59533416a6be3d028d (context by lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

```text
Artikel 27. Een afzonderlijke collectieve Article 27. Une convention collective de travail
arbeidsovereenkomst regelt de procedureregels en distincte détermine les règles de procédure et les
de bijzondere voorwaarden voor de toepassing van modalités particulières d'application des régimes
de door dit hoofdstuk georganiseerde de formation organisés par ce chapitre.
opleidingsstelsels.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ebbbbf60f47739c35d6b29ac (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-12d5efe218a700c3a7f6f7d9 (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
§ 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart.
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy beschikbaar op het internet ().
De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt.
Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten voor de verplaatsingen met de trein.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-84cc046cd1651c18646e7a28 (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
§ 4. Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze overeenkomst, wordt neergelegd op de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een éénvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde kilometer.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-027d85355172236bd79669ab (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-17d8709ab9f8c7cc0a4eb835 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1faa9c33028c2e0ef7d9d32d (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-c5eb559f06afd76bed146dd6 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-0ee397963296cfa96de9154a (context by lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ad80bbaaa8d9f9541bf86455 (cited by lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Trapani, 20 september 2012.
ALBERT
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 13 oktober 2011
Arbeidsvoorwaarden 2009-2010
(Overeenkomst geregistreerd op 14 november 2011 onder het nummer 106850/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

