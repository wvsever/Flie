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
  "seconds": 14.3,
  "detail": "run by the remote factory executor at f5af9ba66ef7230dfdb56b6ba01922c63c2b36ed"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at f5af9ba66ef7230dfdb56b6ba01922c63c2b36ed"
 }
]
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

## lk-91adaa61-07cf-4029-bf50-627f393d7fb1

- inputSha256: `840e2326c1e8be05b884ed5ee678cd7793eb20d79cc3f293a4457785a04b7810`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-fb1097c0c76ef58b59118a57 (context), pc124-cao-2022-02-10-rest-days/p-8b26ccb2af59379de39b8cf6 (cited), pc124-cao-2022-02-10-rest-days/p-6ddbba8c9dcac8203a633a84 (context), pc124-cao-2022-02-10-rest-days/p-5d59cb5de6df8a6254eb1877 (context), pc124-cao-2022-02-10-rest-days/p-a798e20fd2ec14b4e5764a0f (cited), pc124-cao-2022-02-10-rest-days/p-2f66355efddd9498a0c17cc4 (context), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (context), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-91adaa61-07cf-4029-bf50-627f393d7fb1","kind":"financial","title":"PC 124 rest days 2023-2026 (CAO 10 February 2022 art. 5 § 3): allowance for rest days after the contract ends for workers dismissed within 60 days before the main period","actor":{"text":"PC 124 blue-collar worker dismissed (other than for serious cause) by a PC 124 employer in the 60 days before the start of the main rest-day period and still fully unemployed when it starts.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Is entitled to the rest-day allowance (unemployment benefit plus Constructiv's supplementary allowance, art. 5 § 1, charged to Constructiv) for certain rest days outside the contract.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"From the first rest day of the main period up to and including the last rest day granted for the calendar year in which the contract ended; the main period starts on 26 December 2023, 23 December 2024, 22 December 2025 and 21 December 2026.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023; not re-read here). Art. 15: fixed term from 1 January 2023 to 31 December 2026. The 2026 rest days were replaced by the agreement of 28 October 2025 (196413/CO/124; regimes A and B); rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124). From 2027 this agreement no longer applies.","Art. 5 §§ 1-2 (context, not assigned) set the general allowance; the allowance is paid by the unions and the employers' office, not by the employer. The 2025 amendment added § 5 on special cases for 2026 (regime A/B), not covered here.","LR5 improvement 2026-12-10: the 2026 main-period start was checked against the later texts. The agreement of 28 October 2025 (pc124-cao-2025-10-28-rest-days-2026, 196413/CO/124, arts. 3 and 6, passages p-dad0d0d609ca2e400bb7eab3, p-055670c3c6fffe4e4de0a93b, p-0219c10de99ece440716d7c0) replaced only the 2026 day list of art. 2 (regime A or B, year-end days 28 to 31 December 2026 in both) and added art. 5, § 5; it left art. 5, § 3 and its 21 December 2026 start unchanged. That start falls on the first year-end rest day of the royal decree of 19 December 2025 (pc124-rest-days-royal-decree-2025-12-19, p-3d7cc53f22a05f2740c3ed79: 21 to 24 December 2026), and art. 8 still suspends notice from 21 to 31 December 2026; the original 2022 text likewise started the main period before the first art. 2 day in 2025 (22 December, art. 2 days from 23 December). The text therefore shows no conflict in the start date. Which of the 21 to 31 December 2026 days are paid under § 3 (only art. 2 days or also royal-decree days), and how the management committee applies § 5 to these workers, is not stated in the texts read and stays unknown.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-8b26ccb2af59379de39b8cf6","quote":"Artikel 5. § 1. De in artikel 2 bedoelde rustdagen Article 5. § 1. Les jours de repos visés à l'article 2"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-8b26ccb2af59379de39b8cf6","quote":"werkloosheidsuitkering, vermeerderd met de augmentée de l'allocation complémentaire de"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a798e20fd2ec14b4e5764a0f","quote":"§ 3. In afwijking op § 2, heeft een arbeider recht op § 3. Par dérogation au § 2, un ouvrier a droit à une"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a798e20fd2ec14b4e5764a0f","quote":"komst, op voorwaarde dat hij ontslagen is, behalve condition qu'il ait été licencié, sauf pour motif grave,"},{"id":"e5","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a798e20fd2ec14b4e5764a0f","quote":"voorafgaand aan het begin van de hoofdperiode en soit encore en chômage complet au début de la"},{"id":"e6","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a798e20fd2ec14b4e5764a0f","quote":"Het recht op een vergoeding in toepassing van vorig Le droit à une indemnité en application de l'alinéa"},{"id":"e7","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a798e20fd2ec14b4e5764a0f","quote":"een aanvang op 26 december 2023 in 2023, op 23 débute le 26 décembre 2023 en 2023, le 23"},{"id":"e8","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Art. 15: the agreement is in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-980b24a1-2a8e-4202-8cee-cfe65f348610

- inputSha256: `a6ed10d4cfa65b6a861d4379c4e9608cdcd3825b2b895657d206bfcddedb0cb6`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-3550d1190688d5db423e9fb8 (context), pc124-cao-2023-06-26-training-employment/p-a4e8b006b9176edf44b0bbd6 (cited), pc124-cao-2023-06-26-training-employment/p-40f80d4047e43b653c037575 (cited), pc124-cao-2023-06-26-training-employment/p-2a3b4cb9c00da0c05eb9edbe (context), pc124-cao-2023-06-26-training-employment/p-9e70c505d1ebf27a9aeb4366 (cited), pc124-cao-2023-06-26-training-employment/p-56375bf9e2c1c74657e012ea (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-980b24a1-2a8e-4202-8cee-cfe65f348610","kind":"obligation","title":"PC 124 training CAO 2023 art. 48: mentor's training duty; employer keeps mentor at the same workplace and replaces a mentor absent more than six continuous weeks, informing Constructiv","actor":{"text":"Master-mentor and PC 124 employer in a master-mentor trajectory.","evidenceIds":["e1","e3"]},"action":{"text":"The mentor must take all necessary initiatives for the practical and theoretical training of the worker; the employer ensures the mentor works at the same workplace as that worker.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The employer must replace a mentor absent from the company for a continuous period of more than six weeks and inform Constructiv (Dutch text as corrected by the registry erratum).","evidenceIds":["e4","e5","e6","e7"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e8"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","No deadline is stated for the replacement or the notice to Constructiv.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a4e8b006b9176edf44b0bbd6","quote":"Artikel 48. § 1. De meester-mentor is verplicht alle Article 48. § 1er• Le maître-mentor est tenu de"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a4e8b006b9176edf44b0bbd6","quote":"praktische en theoretische opleiding van de formation pratique et théorique de l'ouvrier dont il"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"§ 2. De werkgever ziet erop toe dat de meester- § 2. L'employeur veille à ce que le maître-mentor"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"De werkgever moet de meester-mentor die remplacer le maître-mentor qui est absent de"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"gedurende een aaneengesloten periode van\"zes l'entreprise pendant une période continue de plus"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"weken afwezig is, vervangen en Gonstructiv erover de 6 semaines et d'en informer Gonstructiv."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"suit: « ... die gedurende een aaneengesloten peri- den: \" ... die gedurende een aaneengesloten pe-"},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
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

## lk-a9fad893-c801-4aa7-bff6-4594d3333a84

- inputSha256: `e83e28e1383ea2c47b037430cea16ac4d222638fea520583b066f31474b17bd3`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-8501b18fc85e347f45b1ed25 (context), pc124-cao-2023-06-26-training-employment/p-a4ed2c1628ee403dc0ba43cb (cited), pc124-cao-2023-06-26-training-employment/p-f573d1c050b8c169596ca4b0 (cited), pc124-cao-2023-06-26-training-employment/p-8ea5d14514e0f96309eba9e5 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9fad893-c801-4aa7-bff6-4594d3333a84","kind":"financial","title":"PC 124 training CAO 2023 art. 42: EUR 55 per training day premium from Constructiv to workers who complete a winter training at the employer's request","actor":{"text":"Construction workers who, at the employer's request, followed a winter training in full and completed it successfully.","evidenceIds":["e1","e2"]},"action":{"text":"Receive from Constructiv a training premium per training day of at least 8 hours; Constructiv's committee sets how to apply and which documents to attach.","evidenceIds":["e1","e3","e4"]},"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e5"]}],"quantities":[{"text":"EUR 55.00 per training day of at least 8 hours.","evidenceIds":["e3"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Paid by Constructiv, not the employer; interaction with temporary unemployment benefits during winter not researched.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a4ed2c1628ee403dc0ba43cb","quote":"Artikel 42. § 1. Constructiv kent aan Article 42. § 1er. Constructiv octroie aux ouvriers"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a4ed2c1628ee403dc0ba43cb","quote":"een winteropleiding volledig hebben gevolgd en l'employeur, ont suivi intégralement et avec fruit"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a4ed2c1628ee403dc0ba43cb","quote":"toe van € 55,00 per opleidingsdag van minimaal de 55,00 € par journée de formation de 8 heures"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-f573d1c050b8c169596ca4b0","quote":"statuten van Constructiv bepaalt de regels voor de statuts de Constructiv détermine les modalités"},{"id":"e5","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7

- inputSha256: `5b258202e76b45daf7b29c0004fa6dc3f5f4da460b433af6a627e5e293d8127d`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-a3f45edcd44a48d541398ef0 (context), pc124-cao-2023-06-26-training-employment/p-e9409f33cbe076d65b62b5ba (cited), pc124-cao-2023-06-26-training-employment/p-d87d4aada5ae01d33d9bd49d (cited), pc124-cao-2023-06-26-training-employment/p-d31e7c07ee34d06eeeadc61c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7","kind":"threshold","title":"PC 124 training CAO 2023 art. 54 §§ 1-2: a master-mentor accompanies at most 3 workers at once in practical training and at most 9 in theoretical training","actor":{"text":"Master-mentor in a PC 124 master-mentor trajectory.","evidenceIds":["e1"]},"action":{"text":"May accompany at most 3 workers simultaneously for the practical part of the training programme and at most 9 workers simultaneously for the complementary theoretical part adapted to the trade.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"The programme is drawn up by employer and mentor with Constructiv, mainly practical hours with complementary theory (art. 53).","evidenceIds":["e3"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]}],"quantities":[{"text":"Maximum 3 (practical) and 9 (theoretical) workers at the same time.","evidenceIds":["e2","e5"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Not cited here: art. 54 § 3 (normal wage at the employer's charge for in-company training hours; see proposition lk-e15ee799-de6a-4478-8180-d32db1a8cf9e) and art. 55 (employer premium of EUR 1,000 per year per mentor within Constructiv's budget, not cumulable with the risk-groups CAO premium).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e9409f33cbe076d65b62b5ba","quote":"Artikel54. § 1. Voor het deel van het Article 54. § 1er• Pour la partie du programme de"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e9409f33cbe076d65b62b5ba","quote":"bij artikel 47 gelijktijdig maximaal 3 arbeiders simultanément l'accompagnement de maximum"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e9409f33cbe076d65b62b5ba","quote":"mentor in samenwerking met Constructiv. Het avec Constructiv. Le programme de formation est"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d87d4aada5ae01d33d9bd49d","quote":"opleiding aangepast aan het beroep mag een adaptée au métier, un maître-mentor peut assurer"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d87d4aada5ae01d33d9bd49d","quote":"meester-mentor gelijktijdig maximaal 9 arbeiders simultanément l'accompagnement de maximum"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53

- inputSha256: `f5b2d76e5549e7f3c7e7e38655b97168a1617b6b232966f9d49625be431b7213`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-667fd16a1864ca87c06e47f3 (context), pc124-cao-2023-06-26-training-employment/p-c3ccc7cfe269fd3ef564b407 (cited), pc124-cao-2023-06-26-training-employment/p-1a359b4496003d383c565090 (context), pc124-cao-2023-06-26-training-employment/p-407bcc81d3453d91aa373f0a (cited), pc124-cao-2023-06-26-training-employment/p-2a5b15597b801928e62f343a (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53","kind":"financial","title":"PC 124 training CAO 2023 art. 39 § 4: the EUR 25 per hour advance is topped up by the difference between the regional wage-cost intervention and EUR 15","actor":{"text":"PC 124 company whose workers' weekday training reaches the minimum duration of trainings recognised for paid educational leave and which mandates Constructiv under the 'reimbursement-subrogation' system (art. 39 § 3).","evidenceIds":["e1","e2"]},"action":{"text":"Where the training gives rise to a wage-cost intervention by the competent regional or community authorities and is not in-company training, the EUR 25 per hour advance is supplemented by an amount equal to the difference between the regional intervention and EUR 15.","evidenceIds":["e2","e3","e4","e5"]},"timing":[{"text":"The supplement is paid at the final settlement before the end of the quarter following the 1 September-31 August period of art. 38 § 2.","evidenceIds":["e6"]},{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e7"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Paid educational leave (now regionalised: Flemish training leave, Walloon and Brussels CEP) rules not read; the formula wording ('difference between ... and EUR 15') is ambiguous as to sign and was not verified against Constructiv practice. Employers owing sums to Constructiv (including stamps) are excluded until regularised (art. 39 § 2).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-c3ccc7cfe269fd3ef564b407","quote":"opleidingen erkend in het kader van de regeling formations reconnues dans le cadre de la"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-c3ccc7cfe269fd3ef564b407","quote":"gelijk aan € 25 per effectief gevolgd opleidingsuur constituée d'un acompte égal à 25,00 € par heure"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-407bcc81d3453d91aa373f0a","quote":"§ 4. Als de opleiding aanleiding geeft tot een § 4. Lorsque la formation donne lieu à une"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-407bcc81d3453d91aa373f0a","quote":"zover het niet om een bedrijfsinterne opleiding gaat, salarial et pour autant qu'il ne s'agisse pas d'une"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-407bcc81d3453d91aa373f0a","quote":"tegemoetkoming van de gewestelijke overheden en autorités régionales et le montant de 15,00 €. Ce"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-407bcc81d3453d91aa373f0a","quote":"afrekening die plaatsvindt vóór het einde van het du trimestre qui suit la période visée à l'article 38,"},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e9","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-b426181c-df27-4fe4-ab00-f89406c6d538

- inputSha256: `e9376ef12482f666ee0c353146b2d55ff0f7e59e9db07d3f1b44ecbb9495eddf`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-177ed527e5742e84cee5e772 (context), pc124-cao-2023-06-26-training-employment/p-25e088715bef206eaaddba10 (cited), pc124-cao-2023-06-26-training-employment/p-e87364401f58e911993b397b (cited), pc124-cao-2023-06-26-training-employment/p-9fb7d284a495a802198491a8 (cited), pc124-cao-2023-06-26-training-employment/p-eef3771984463551c03ab672 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b426181c-df27-4fe4-ab00-f89406c6d538","kind":"definition","title":"PC 124 training CAO 2023 arts. 27-28: digital training (classroom or remote), at most 20 participants, minimum 2 hours","actor":{"text":"PC 124 blue-collar workers following digital training (all or part of a trade or safety training using digital tools, in person or remotely).","evidenceIds":["e1"]},"action":{"text":"Digital training may be followed in a training centre meeting the CAO's conditions or on company premises; the number of participants may not exceed 20.","evidenceIds":["e2","e3","e4"]},"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]}],"quantities":[{"text":"Minimum duration 2 hours, by derogation from the 4-hour minimum of art. 20 § 2; maximum 20 participants.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-25e088715bef206eaaddba10","quote":"Artikel27. Onder digitale opleiding in de zin van Article 27. Par formation digitale au sens de cette"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e87364401f58e911993b397b","quote":"Deze kan door de arbeider worden gevolgd in een Elle peut être suivie par l'ouvrier dans un centre de"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e87364401f58e911993b397b","quote":"lokalen van de onderneming. Om de kwaliteit van l'entreprise. Afin d'assurer une formation de"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e87364401f58e911993b397b","quote":"deelnemers niet meer dan 20 bedragen. dépasser 20 personnes."},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9fb7d284a495a802198491a8","quote":"Artikel 28. In afwijking van artikel20, § 2, bedraagt Article 28. Par dérogation à l'article 20, § 2, une"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-b7fcb44c-2bfe-42f8-92e6-85f94377c19b

- inputSha256: `01abb57b09466770aedb4161ad47612914a9adc5f29d0be500828a5339dea59f`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-25b99353b854ec237609eab0 (context), pc124-cao-2022-02-10-rest-days/p-7352adf1053ac28ec40082b1 (cited), pc124-cao-2022-02-10-rest-days/p-dd14893b35b332ad0ec5171a (context), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (context), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b7fcb44c-2bfe-42f8-92e6-85f94377c19b","kind":"deadline","title":"PC 124 rest days (CAO 10 February 2022 art. 8): employer's notice period suspended during the rest days in listed year-end periods","actor":{"text":"PC 124 employer that gave notice of termination.","evidenceIds":["e1"]},"action":{"text":"The notice period is suspended during the rest days granted under this CAO and royal decree no. 213 that fall within the listed periods.","evidenceIds":["e1","e2"]},"timing":[{"text":"Listed periods: 3-6 January 2023; 26 December 2023-5 January 2024; 23 December 2024-3 January 2025; 22 December 2025-2 January 2026; 21-31 December 2026.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023; not re-read here). Art. 15: fixed term from 1 January 2023 to 31 December 2026. The 2026 rest days were replaced by the agreement of 28 October 2025 (196413/CO/124; regimes A and B); rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124). From 2027 this agreement no longer applies.","Notice given by the worker is not mentioned. Rest days of the 2026 regime A/B outside 21-31 December 2026 (April 2026) are not in the listed periods; effect unverified.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-7352adf1053ac28ec40082b1","quote":"Artikel 8. De opzeggingstermijn betekend door de Article 8. Le préavis notifié par l'employeur est"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-7352adf1053ac28ec40082b1","quote":"werkgever wordt geschorst tijdens de rustdagen die suspendu pendant les jours de repos octroyés en"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-7352adf1053ac28ec40082b1","quote":"In de periode van 3 januari 2023 tot en met 6 Dans la période allant du 3 janvier 2023"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-7352adf1053ac28ec40082b1","quote":"In de periode van 21 december 2026 tot en met Dans la période allant du 21 décembre 2026"},{"id":"e5","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e5"],"note":"Art. 15: the agreement is in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e5"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-c0965c31-8f32-40eb-ba2a-b3f804540976

- inputSha256: `c41a0eff22456f7ff90d097455a45d92c33a86c8cb09710cab8e6730858f5006`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-ee090cfdca404488847aa2e8 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-2a779b891fc0aace5e1de871 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1f818e33ccb88efcb4e78851 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0965c31-8f32-40eb-ba2a-b3f804540976","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 29; expired): tool-wear allowance of EUR 0.035 or 0.04 per hour for listed trades owning the tool list for their trade (white-stone sawyers and sculptors: working with their own tools), paid on 15 April and 15 October; separately (art. 29 B), shell-construction firms supply tools to earthworkers and steel fixers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid, dient uitgekeerd te worden aan de marmerbewerkers en steenhouwers"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de stukadoors"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de metselaars"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"De betaling van de vergoeding wegens slijtage aan gereedschap wordt afhankelijk gesteld van het bezitten van alle in de lijst opgenomen werktuigen."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"mag geen reden betekenen om de vergoeding niet te betalen."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"De vergoedingen moeten tweemaal per jaar worden uitgekeerd : dit wil zeggen respectievelijk op 15 april en 15 oktober"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"wanneer de arbeider niet meer tot het bedrijf behoort, dient men hem het verschuldigde bedrag uit te betalen tegelijk met de eindloonafrekening"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"De ruwbouwondernemingen zijn verplicht aan de grondwerkers en ijzervlechters"},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de schrijnwerkers, timmerlieden en trapmakers, werkzaam in een schrijnwerkerij, en in het bezit van het gereedschap"},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de loodgieters-zinkbewerkers die in het bezit zijn van het in goede staat verkerende gereedschap"},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen, die op de bouwplaats in het bezit zijn van het gereedschap"},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de metselaars die op de bouwplaats in het bezit zijn van het gereedschap"},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de witsteenzagers en -houwers, beeldhouwers en beeldhouwers ornamentwerkers, die met eigen gereedschap werken."},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer of workers in the trades listed in art. 29 A who own the tools on the list for their trade: marble workers and stonemasons; joiners, carpenters and stair-makers working in a joinery workshop (2°); plumbers-zinc workers whose tools are in good condition (3°); plasterers; carpenters and formwork carpenters of shell-construction firms, and bricklayers, who have the tools on the building site (5°, 6°); white-stone sawyers and cutters, sculptors and ornamental sculptors who work with their own tools (7°); floor layers.","evidenceIds":["e1","e2","e3","e4","e12","e13","e14","e15","e16"]},"action":{"text":"Pays a tool-wear allowance per hour of actual work, twice a year. Separately, and not as an exception to the allowance, art. 29 B obliges shell-construction firms to supply earthworkers and steel fixers with all the tools they need for their work; these two trades are not among those entitled to the allowance.","evidenceIds":["e1","e7","e9"]},"conditions":[{"text":"For the trades with a tool list, payment depends on owning all tools on that list (decision of the joint committee of 27 June 1963); 7° (white-stone sawyers and cutters, sculptors and ornamental sculptors) names no list and requires only that they work with their own tools (e16); the occasional absence of tools not needed for a given day's work is no reason to refuse the allowance.","evidenceIds":["e5","e6","e16"]}],"timing":[{"text":"Paid on 15 April and 15 October; for a worker who has left, with the final pay settlement.","evidenceIds":["e7","e8"]},{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e10","e11"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"EUR 0.04 per hour of actual work (marble workers and stonemasons, carpenters, plumbers, shell-construction carpenters, white-stone sawyers and sculptors) or EUR 0.035 (plasterers, bricklayers, floor layers).","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-2a779b891fc0aace5e1de871 (art. 29).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Only some of the eight trade rates are quoted; the rest were read. The 2011 equivalent is lk-38f2bf6f. Amounts are 2009-2010 values.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: art. 29 B (shell-construction firms supply earthworkers and steel fixers with all tools, e9) was moved out of exceptions: it is a separate employer obligation, not a derogation from the art. 29 A allowance, and is now stated as such in the action. It was not split into its own record. The per-trade qualifiers of art. 29 A (2° working in a joinery workshop, 3° tools in good condition, 5° and 6° tools on the building site, 7° working with their own tools) were added to the actor with quotes e12 to e16.","LR5 improvement 2026-12-11: added the binding-status timing entry (e17, e18, e19, e20, e21, e22, e23) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9).","LR5 improvement 2026-12-11: the title and the tool-list condition no longer say that every listed trade must own a full tool list: art. 29 A 7° names no list for white-stone sawyers and cutters, sculptors and ornamental sculptors and requires only that they work with their own tools (e16)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e11"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d

- inputSha256: `6b43ad640c5831ead4f57f6c163d7322c855edeacc0f6a92bffdb34c1a17dc6e`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-c89af1ce21c86c717ef93d59 (context), pc124-cao-2022-02-10-rest-days/p-5b148db204f41c7b1443fd94 (cited), pc124-cao-2022-02-10-rest-days/p-5d704fe8263ff675637d7fb4 (context), pc124-cao-2022-02-10-rest-days/p-bd68af8a082ff3d07fece8fc (context), pc124-cao-2022-02-10-rest-days/p-3f393ad6fdbfe1edc9a604d4 (cited), pc124-cao-2022-02-10-rest-days/p-ac57612adb7813d35421d999 (context), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (context), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d","kind":"prohibition","title":"PC 124 rest days 2023-2026 (CAO 10 February 2022 art. 3): working on the collective rest days is prohibited, with three exceptions","actor":{"text":"PC 124 employer. Art. 1, third paragraph, extends the agreement to agency workers placed with a PC 124 undertaking and to the temporary-work agency that places them ('het uitzendkantoor dat hen ter beschikking stelt'); art. 3 does not say whether the user undertaking or the agency bears the prohibition for agency workers.","evidenceIds":["e1","e7","e8"]},"action":{"text":"Must not employ the workers on the art. 2 rest days.","evidenceIds":["e1"]},"exceptions":[{"text":"Allowed when the company usually has a period of intense activity at the time of the rest days; when the workers handle customer service at building-materials traders (excluding transport); and where Sunday work is allowed under art. 12 of the Labour Act of 16 March 1971.","evidenceIds":["e2","e3","e4","e5","e6"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023; not re-read here). Art. 15: fixed term from 1 January 2023 to 31 December 2026. The 2026 rest days were replaced by the agreement of 28 October 2025 (196413/CO/124; regimes A and B); rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124). From 2027 this agreement no longer applies.","Working on a rest day under an exception gives a right to compensatory rest (art. 4, separate proposition).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","LR5 improvement 2026-12-11: the actor now cites art. 1, third paragraph, and names the temporary-work agency as well as the user undertaking."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-5b148db204f41c7b1443fd94","quote":"Artikel 3. Het is verboden de bij artikel 1 bedoelde Article 3. II est interdit d'occuper des ouvriers visés"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-5b148db204f41c7b1443fd94","quote":"1° Wanneer de ondernemingen waarin ze 1° Lorsque les entreprises dans lesquelles ils sont"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-5b148db204f41c7b1443fd94","quote":"intense activiteit kennen op het ogenblik van de période d'intense activité à l'époque de l'octroi"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-5b148db204f41c7b1443fd94","quote":"2° Wanneer zij belast zijn met de klantendienst bij 2° Lorsqu'ils sont chargés du service à la clientèle"},{"id":"e5","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-5b148db204f41c7b1443fd94","quote":"uitzondering van het vervoer; l'exclusion du transport;"},{"id":"e6","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-5b148db204f41c7b1443fd94","quote":"3° In de gevallen waar arbeid op zondag is 3° Dans les cas où le travail est autorisé le"},{"id":"e7","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3f393ad6fdbfe1edc9a604d4","quote":"Deze cao is eveneens van toepassing op de Cette CCT s'applique également aux intérimaires"},{"id":"e8","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3f393ad6fdbfe1edc9a604d4","quote":"bedoeld in het 1e lid, en op het uitzendkantoor dat aux agences d'intérim qui les mettent à disposition."},{"id":"e9","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 15: the agreement is in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-c31dec2d-91cf-478a-9747-2b3d679f0e55

- inputSha256: `fec2811eaf0bbbf571f546adabcec5d2911d8241ea0feaec9cd15f674c98ced7`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-3c7b8a0ff32d6c0975115112 (context), pc124-cao-2023-06-26-training-employment/p-fe705578bd3ff753e5f654f9 (cited), pc124-cao-2023-06-26-training-employment/p-5681b932c8176face94b4ec8 (cited), pc124-cao-2023-06-26-training-employment/p-3550d1190688d5db423e9fb8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c31dec2d-91cf-478a-9747-2b3d679f0e55","kind":"definition","title":"PC 124 training CAO 2023 art. 47: master-mentor is a qualified worker with 8 hours of Constructiv-recognised pedagogical training, a validation title or a teaching diploma","actor":{"text":"Qualified blue-collar worker of the company acting as master-mentor for the accompanied worker.","evidenceIds":["e1","e2"]},"action":{"text":"Is responsible for supervising, following up and training the worker and must have followed a Constructiv-recognised pedagogical training of at least 8 hours, or hold a certificate of experience (validation of competences) or a teaching diploma.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"The employer meeting these conditions may act as master-mentor if no qualified worker meets them or wishes to, or if the young worker is the company's first employee (art. 47 § 2, context).","evidenceIds":["e6"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e7"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"Artikel 47. § 1. De verantwoordelijkheid voor de Article 47. § 1er. La responsabilité de"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"arbeider wordt toevertrouwd aan een geschoolde l'ouvrier est confiée à un ouvrier qualifié de"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"De geschoolde arbeider moet een door Constructiv Cet ouvrier qualifié de l'entreprise doit avoir suivi"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"erkende pedagogische opleiding van een minimale une formation pédagogique à l'accompagnement"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"ervaringsbewijs of een pedagogisch diploma Constructiv ou avoir un titre de validation de"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-5681b932c8176face94b4ec8","quote":"§ 2. De bij artikel 1 van deze overeenkomst § 2. L'employeur visé à l'article 1er de cette"},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e9","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a

- inputSha256: `35fe09fe8469385b2fd950f72e60275c0e895692a593f2de0bb83b509a474abb`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-7352adf1053ac28ec40082b1 (context), pc124-cao-2022-02-10-rest-days/p-dd14893b35b332ad0ec5171a (cited), pc124-cao-2022-02-10-rest-days/p-95f9a3e85e8c48c48961aa44 (cited), pc124-cao-2022-02-10-rest-days/p-36a5bf56632b515dd3724b09 (cited), pc124-cao-2022-02-10-rest-days/p-41493304e4db8f4a007089c1 (cited), pc124-cao-2022-02-10-rest-days/p-37bd8482f9f6cadc18362b35 (context), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (context), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a","kind":"financial","title":"PC 124 rest days (CAO 10 February 2022 arts. 9-11): pro rata rest-day allowance for workers with at least 75 days of economic temporary unemployment","actor":{"text":"PC 124 blue-collar worker placed in temporary unemployment for lack of work for economic reasons for at least 75 days in the reference period.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Receives a pro rata daily rest-day allowance instead of the scale daily amount (for fewer than 75 days).","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Art. 11 (context): scale daily amount x days worked in the reference period / 229, but not below the unemployment benefit with family burden (code 59) valid on 1 October of the year the main period starts; reference period = 4 quarters before the quarter in which the main period starts; days worked = DmfA days minus rest days (code 12), holidays (codes 2, 3) and economic unemployment (code 71).","evidenceIds":["e6","e7"]}],"timing":[{"text":"The agreement is concluded for a fixed term from 1 January 2023 and expires on 31 December 2026 (art. 15), so this rule covers the rest days of 2023 to 2026 only.","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023; not re-read here). Art. 15: fixed term from 1 January 2023 to 31 December 2026. The 2026 rest days were replaced by the agreement of 28 October 2025 (196413/CO/124; regimes A and B); rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124). From 2027 this agreement no longer applies.","Arts. 10 (1°-3°) and 11 are context passages, not assigned; the formula and DmfA codes were read in the original but should be checked against Constructiv's practice.","LR5 improvement 2026-12-10: the art. 15 term (1 January 2023 to 31 December 2026) is now a timing claim with evidence e8-e9. The employer-side recovery of arts. 12 to 14 (EUR 60 per compensated rest day where the worker had at least 50 days of economic unemployment in the reference period, passage p-37bd8482f9f6cadc18362b35) is a separate rule, not covered here.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-dd14893b35b332ad0ec5171a","quote":"Artikel 9. In afwijking op artikel 5 bepaalt dit Article 9. Par dérogation à l'article 5, ce chapitre"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-dd14893b35b332ad0ec5171a","quote":"gedurende tenminste 75 dagen tijdelijk chômage temporaire pour manque de travail"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-dd14893b35b332ad0ec5171a","quote":"werkloos werden gesteld bij gebrek aan werk résultant des causes économiques pendant au"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-36a5bf56632b515dd3724b09","quote":"toegekend aan de arbeider die minder dan 75 de Constructiv à l'ouvrier qui a connu moins de"},{"id":"e5","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-36a5bf56632b515dd3724b09","quote":"5° Pro rata dagbedrag: het dagbedrag voor de 5° Montant journalier au prorata: montant"},{"id":"e6","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-95f9a3e85e8c48c48961aa44","quote":"periode van 4 kwartalen die voorafgaat aan het période de 4 trimestres qui précède le trimestre"},{"id":"e7","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-41493304e4db8f4a007089c1","quote":"code 59, dat geldig is op 1 oktober van het jaar - code 59, valable au 1er octobre de l'année au cours"},{"id":"e8","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"Ze treedt in werking op 1 januari"},{"id":"e9","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"2023 en verstrijkt op 31 december 2026."},{"id":"e10","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e10"],"note":"Art. 15: the agreement is in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c

- inputSha256: `5f3402be7b2a15fc838b5fe19cf95e5d60106b94affe5f941c5e76ff5475ab14`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-b3d2ede81dc6bb04153e760d (context), pc124-training-employment-cao-2021-12-16/p-f06e3deaebab29c521c5e249 (cited), pc124-training-employment-cao-2021-12-16/p-ff4a9d59533416a6be3d028d (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c","kind":"reference","title":"PC 124 training CAO 2021 art. 26 (historical, 2021-2022): sector entrants without construction training must be able to follow a phased safety training adapted to job and company, developed by Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"Artikel 26. De sectorintreders zonder"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"bouwopleiding dienen een veiligheidsopleiding te"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"kunnen volgen. De inhoud ervan dient aangepast te"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"zijn aan de aard van de functie en van het bedrijf en"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"voorziet in een gefaseerde invulling. Deze"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f06e3deaebab29c521c5e249","quote":"opleidingen worden ontwikkeld door Constructiv."},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"Workers entering the construction sector without construction training (sectorintreders).","evidenceIds":["e1","e2"]},"action":{"text":"Must be able to follow a safety training.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The content is adapted to the nature of the job and of the company and can be completed in phases.","evidenceIds":["e3","e4","e5"]},{"text":"The trainings are developed by Constructiv.","evidenceIds":["e6"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e7"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e8","e9","e10","e11","e13","e14","e15"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-f06e3deaebab29c521c5e249, art. 26).","The article sets an access guarantee ('dienen ... te kunnen volgen') but names no duty-bearer, deadline or duration; it is recorded as a reference, not as an employer obligation. The later binding basic safety training CAO of 12 May 2022 (from 15 April 2023 amended to require training within the month after starting on a site; see proposition lk-d756ee0c-d4ec-4833-bbdc-447092947c15) sets the operative duty.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text is archived separately as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr.","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-95942fdc-06ba-48f3-825e-056b16107724 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e12"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e12"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-e4935b41-bd25-46f4-a681-9963ef3d87ff

- inputSha256: `3073f7d68b8792fc80044c2d93368ff2dcd1754820245d594dae1056fbbb98ed`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-a798e20fd2ec14b4e5764a0f (context), pc124-cao-2022-02-10-rest-days/p-2f66355efddd9498a0c17cc4 (cited), pc124-cao-2022-02-10-rest-days/p-25b99353b854ec237609eab0 (context), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (context), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e4935b41-bd25-46f4-a681-9963ef3d87ff","kind":"financial","title":"PC 124 rest days 2023-2026 (CAO 10 February 2022 art. 5 § 4): pro rata allowance for former fixed-term workers of at least 3 months who are involuntarily unemployed","actor":{"text":"Blue-collar workers who were bound by a fixed-term contract of at least 3 months.","evidenceIds":["e2"]},"action":{"text":"Receive the rest-day allowance pro rata temporis.","evidenceIds":["e1"]},"conditions":[{"text":"They are fully and involuntarily unemployed during the rest-day period.","evidenceIds":["e3"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023; not re-read here). Art. 15: fixed term from 1 January 2023 to 31 December 2026. The 2026 rest days were replaced by the agreement of 28 October 2025 (196413/CO/124; regimes A and B); rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124). From 2027 this agreement no longer applies.","The pro rata basis (which period counts) is not defined in the passage; Constructiv rules not read.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-2f66355efddd9498a0c17cc4","quote":"§ 4. Deze vergoeding wordt pro rata temporis toege- § 4. Cette indemnité est octroyée pro rata temporis"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-2f66355efddd9498a0c17cc4","quote":"voor een bepaalde tijd van minstens 3 maanden en à durée déterminée d'au moins 3 mois et qui sont"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-2f66355efddd9498a0c17cc4","quote":"in volledige onvrijwillige werkloosheid zijn tijdens de en chômage involontaire complet au moment de la"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e4"],"note":"Art. 15: the agreement is in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93

- inputSha256: `b16183a5e232de7f724fcf4b13b164013b1787a75344cbc263fbf3e73fae074e`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-8ae0abdbda14d1d1eb5718b6 (context), pc124-cao-2023-06-26-training-employment/p-177ed527e5742e84cee5e772 (cited), pc124-cao-2023-06-26-training-employment/p-25e088715bef206eaaddba10 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93","kind":"reference","title":"PC 124 training CAO 2023 art. 25: workers with less than 5 years in the sector can follow at least 16 hours of safety training (8 theory, 8 trade-specific)","actor":{"text":"PC 124 blue-collar workers with less than 5 years' seniority in the sector.","evidenceIds":["e1","e2"]},"action":{"text":"May follow a safety training of at least 16 hours, split into 8 hours of theoretical safety training and 8 hours of safety training specific to their trade in the company.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Application and possible exemption are governed by a specific collective agreement.","evidenceIds":["e5"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Worded as an option ('kunnen ... volgen'), not as an obligation; the specific CAO it refers to was not identified. Distinct from the basic safety training obligation (CAO 12 May 2022) and from the 16-hour agency-worker certificate.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-177ed527e5742e84cee5e772","quote":"Artikel 25. De arbeiders die geen 5 jaar anciënniteit Article 25. Les ouvriers qui n'ont pas 5 ans"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-177ed527e5742e84cee5e772","quote":"in de sector hebben, kunnen een d'ancienneté dans le secteur peuvent bénéficier"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-177ed527e5742e84cee5e772","quote":"veiligheidsopleiding van minimaal 16 uur volgen. d'une formation en matière de sécurité d'une durée"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-177ed527e5742e84cee5e772","quote":"Deze opleiding wordt verdeeld in 8 uur theoretische minimale de 16 heures. Cette formation se répartit"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-177ed527e5742e84cee5e772","quote":"Een specifieke collectieve arbeidsovereenkomst Les modalités d'application et de dispense"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-ef4f5403-e1af-454e-9e3e-3148464036c2

- inputSha256: `fcb62775657f7709b5a94ef0120cb2bfcef2c730a1a605aaf33e65cf3ea2a77e`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-bd68af8a082ff3d07fece8fc (cited), pc124-cao-2022-02-10-rest-days/p-3f393ad6fdbfe1edc9a604d4 (cited), pc124-cao-2022-02-10-rest-days/p-ac57612adb7813d35421d999 (cited), pc124-cao-2022-02-10-rest-days/p-c89af1ce21c86c717ef93d59 (context), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (context), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited), pc124-cao-2025-10-28-rest-days-2026/p-dad0d0d609ca2e400bb7eab3 (context), pc124-cao-2025-10-28-rest-days-2026/p-055670c3c6fffe4e4de0a93b (cited), pc124-cao-2025-10-28-rest-days-2026/p-727c9d178eacf98d951a0113 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef4f5403-e1af-454e-9e3e-3148464036c2","kind":"obligation","title":"PC 124 rest days 2023-2026 (CAO 10 February 2022 arts. 1-2): six collective rest days per year on fixed dates, also for agency workers","actor":{"text":"PC 124 blue-collar workers, agency workers placed with PC 124 companies and their agencies.","evidenceIds":["e2","e3"]},"action":{"text":"Workers are entitled to 6 rest days for each year 2023-2026, in addition to the rest days under art. 2 of royal decree no. 213 of 26 September 1983, to be taken on the dates fixed in art. 2 (2023: 30 and 31 October and 26-29 December).","evidenceIds":["e1","e4","e5","e6","e7","e8"]},"timing":[{"text":"Fixed term 1 January 2023 to 31 December 2026.","evidenceIds":["e9"]},{"text":"The 2026 dates in art. 2 were replaced by regime A/B dates (by region of the establishment unit) by the agreement of 28 October 2025.","evidenceIds":["e10"]}],"quantities":[{"text":"6 days per year.","evidenceIds":["e5"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023; not re-read here). Art. 15: fixed term from 1 January 2023 to 31 December 2026. The 2026 rest days were replaced by the agreement of 28 October 2025 (196413/CO/124; regimes A and B); rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124). From 2027 this agreement no longer applies.","Only the 2023 dates and the first 2024 date are in the assigned passage p-ac57612adb7813d35421d999; the other 2024-2026 dates (context passage p-c89af1ce21c86c717ef93d59) were read but not cited. The 2026 regime A/B choice procedure (arts. 2/1 and 2/2 inserted in 2025) is not covered.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-bd68af8a082ff3d07fece8fc","quote":"Arbeidsduurvermindering Réduction de la durée du travail"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3f393ad6fdbfe1edc9a604d4","quote":"Deze cao is eveneens van toepassing op de Cette CCT s'applique également aux intérimaires"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3f393ad6fdbfe1edc9a604d4","quote":"uitzendkrachten tewerkgesteld bij een onderneming occupés chez une entreprise visée à l'alinéa 1er, et"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-ac57612adb7813d35421d999","quote":"Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de"},{"id":"e5","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-ac57612adb7813d35421d999","quote":"arbeiders recht op 6 rustdagen voor elk jaar in de repos pour chaque année de la période 2023-2026."},{"id":"e6","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-ac57612adb7813d35421d999","quote":"Deze rustdagen moeten genomen worden op de Ces jours de repos doivent être pris aux dates"},{"id":"e7","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-ac57612adb7813d35421d999","quote":"Maandag 30 oktober 2023; Le lundi 30 octobre 2023 ;"},{"id":"e8","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-ac57612adb7813d35421d999","quote":"Vrijdag 29 december 2023. Le vendredi 29 décembre 2023."},{"id":"e9","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023"},{"id":"e10","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"Regime A: Régime A :"},{"id":"e11","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e11"],"note":"Art. 15: the agreement is in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-f9b11850-9934-406e-999a-b3d6aba92c56

- inputSha256: `e8cb808a15281bfc59aad6ecc523eca2b2e51a8fc094d345dab2e8bbde8f1b34`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-2ebe6be4272acfa6802767ea (context), pc124-cao-2023-06-26-training-employment/p-dfb4f4878b6e00b444138bc1 (cited), pc124-cao-2023-06-26-training-employment/p-17881dc80a0a02a7e6d4c7a5 (context), pc124-cao-2023-06-26-training-employment/p-dac5eb6c15a6c2c38837a111 (context), pc124-cao-2023-06-26-training-employment/p-c4cef2d828418dbf6257b785 (cited), pc124-cao-2023-06-26-training-employment/p-44f849a4699c3a027341e84f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9b11850-9934-406e-999a-b3d6aba92c56","kind":"obligation","title":"PC 124 training CAO 2023 art. 31: attendance at digital training is attested through the sector module Checkin@Learning","actor":{"text":"Training centres and companies organising digital training under the CAO.","evidenceIds":["e1"]},"action":{"text":"Attendance of participants is attested by means of the sector-level management module Checkin@Learning, by derogation from art. 36 (which otherwise has the training centre, or for in-company training a body designated by Constructiv, attest effective participation).","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e5"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Checkin@Learning is a sector tool, unrelated to the statutory Checkinatwork/CIAW attendance registration; Flie must not treat one as the other. Technical access and data model not researched.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-dfb4f4878b6e00b444138bc1","quote":"Artikel 31. In afwijking van artikel 36 wordt de Article 31. Par dérogation à l'article 36,"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-dfb4f4878b6e00b444138bc1","quote":"attestatie van de aanwezigheid van de cursisten l'attestation de la présence des participants se fait"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-dfb4f4878b6e00b444138bc1","quote":"ontwikkelde beheermodule Checkin@Learning. niveau sectoriel Checkin@Learning."},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-c4cef2d828418dbf6257b785","quote":"Artikel 36. De effectieve deelname van de Article 36. La participation effective des ouvriers"},{"id":"e5","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1e59f9feb379e19c1b7ba894 (context by lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en ar- beidsters tewerkgesteld krachtens een arbeidsover- eenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-e8339f9fef16ab37d05bfbe6 (cited by lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976)

```text
§ 2. Deze collectieve arbeidsovereenkomst regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010. Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d0bb91de9c5c1a52346cfb3c (context by lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-12ed61cf2ec46070a1b14e99 (context by lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-37b83310721b7986d222f4a6 (cited by lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976)

```text
Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010.
Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-466a897a879c0182a404f445 (context by lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-training-employment-cao-2021-12-16 p-f480da733cdbc1945baea741 (context by lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4)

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

### pc124-training-employment-cao-2021-12-16 p-c6f0fe2586aaee893ca68cbc (cited by lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4)

```text
Artikel 34. § 1. Constructiv kent aan Article 34. § 1er. Constructiv octroie aux ouvriers
bouwvakarbeiders, die op vraag van de werkgever, de la construction qui, à la demande de
een winteropleiding volledig hebben gevolgd en l'employeur, ont suivi intégralement et avec fruit
gunstig hebben beëindigd, een opleidingspremie une formation hivernale une prime à la formation
toe van € 55 per opleidingsdag van minimaal 8 uur. de 55,00 € par journée de formation de 8 heures
au minimum.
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

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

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

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-835d1f07-f193-4602-9eb1-69c9fd09d9e4, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-9833ef01-98de-4980-8e0b-4f8c06c54480, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-8c6138092bfe9397c4fe90dc (cited by lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7618c1e186327c29e78fd974 (context by lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976)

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

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### pc124-cao-2022-02-10-rest-days p-fb1097c0c76ef58b59118a57 (context by lk-91adaa61-07cf-4029-bf50-627f393d7fb1)

```text
artikel 3, tweede lid, 2° en 3°. de l'article 3, alinéa 2, 2° et 3°.
Bij beëindiging van de arbeidsovereenkomst, moet Lorsque le contrat de travail prend fin, l'employeur
de werkgever het aantal niet-toegekende doit mentionner sur le certificat de chômage
inhaalrustdagen vermelden op het bewijs van complet C4 le nombre de jours de repos
volledige werkloosheid C4. compensatoire qui n'ont pas été octroyés.
```

### pc124-cao-2022-02-10-rest-days p-8b26ccb2af59379de39b8cf6 (cited by lk-91adaa61-07cf-4029-bf50-627f393d7fb1)

```text
Artikel 5. § 1. De in artikel 2 bedoelde rustdagen Article 5. § 1. Les jours de repos visés à l'article 2
schorsen de uitvoering van de suspendent l'exécution du contrat de travail et
arbeidsovereenkomst en geven recht op een donnent droit à une indemnité forfaitaire
dagelijkse forfaitaire vergoeding die gelijk is aan de quotidienne égale à l'allocation de chômage,
werkloosheidsuitkering, vermeerderd met de augmentée de l'allocation complémentaire de
aanvullende werkloosheidsuitkering die door chômage octroyée par Constructiv.
Constructiv wordt toegekend.
```

### pc124-cao-2022-02-10-rest-days p-6ddbba8c9dcac8203a633a84 (context by lk-91adaa61-07cf-4029-bf50-627f393d7fb1)

```text
§ 2. Deze vergoeding valt ten laste van Constructiv § 2. Cette indemnité est à charge de Constructiv et
en wordt betaald door de organisaties die deze cao est payée par les organisations signataires de cette
ondertekenen en door de Patronale Dienst bedoeld CCT et par l'Office patronal visé à l'article 12 des
bij artikel 12 van de statuten van Constructiv, aan statuts de Constructiv, aux ouvriers qui, à la date du
de arbeiders die op datum van de rustdag door een jour de repos, sont liés par un contrat de travail à un
arbeidsovereenkomst gebonden zijn aan een bij employeur visé à l'article 1er.
```

### pc124-cao-2022-02-10-rest-days p-5d59cb5de6df8a6254eb1877 (context by lk-91adaa61-07cf-4029-bf50-627f393d7fb1)

```text
artikel 1 bedoelde werkgever.
```

### pc124-cao-2022-02-10-rest-days p-a798e20fd2ec14b4e5764a0f (cited by lk-91adaa61-07cf-4029-bf50-627f393d7fb1, lk-e4935b41-bd25-46f4-a681-9963ef3d87ff)

```text
§ 3. In afwijking op § 2, heeft een arbeider recht op § 3. Par dérogation au § 2, un ouvrier a droit à une
een vergoeding voor bepaalde rustdagen die zich indemnité pour certains jours de repos qui se situent
situeren buiten de duurtijd van zijn arbeidsovereen- en dehors de la durée de son contrat de travail, à
komst, op voorwaarde dat hij ontslagen is, behalve condition qu'il ait été licencié, sauf pour motif grave,
omwille van dringende redenen, door een par un employeur visé à l'article 1er dans les 60 jours
werkgever bedoeld bij artikel 1 in de 60 dagen précédant le début de la période principale et qu'il
voorafgaand aan het begin van de hoofdperiode en soit encore en chômage complet au début de la
dat hij nog volledig werkloos is bij het begin van de période prlncipale.
hoofdperiode.
Het recht op een vergoeding in toepassing van vorig Le droit à une indemnité en application de l'alinéa
lid geldt vanaf de eerste rustdag van de précédent vaut à partir du premier jour de repos de
hoofdperiode tot en met de laatste rustdag la période prlnclpale jusqu'au dernier jour de repos,
toegekend voor het kalenderjaar waarin de inclus, octroyé pour l'année calendrier dans laquelle
arbeidsovereenkomst een einde heeft genomen. le contrat a pris fin.
cao Arbeidsduurvermindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travai12023-2026 - 3
De hoofdperiode bedoeld in deze paragraaf neemt La période principale visee par ce paragraphe
een aanvang op 26 december 2023 in 2023, op 23 débute le 26 décembre 2023 en 2023, le 23
december 2024 in 2024, op 22 december 2025 in décembre 2024 en 2024, le 22 décembre 2025 en
2025 en op 21 december 2026 in 2026. 2025 et le 21 décembre 2026 en 2026 ..
```

### pc124-cao-2022-02-10-rest-days p-2f66355efddd9498a0c17cc4 (cited by lk-91adaa61-07cf-4029-bf50-627f393d7fb1, lk-e4935b41-bd25-46f4-a681-9963ef3d87ff)

```text
§ 4. Deze vergoeding wordt pro rata temporis toege- § 4. Cette indemnité est octroyée pro rata temporis
kend aan de arbeiders die verbonden zijn geweest aux ouvriers qui ont été liés par un contrat de travail
voor een bepaalde tijd van minstens 3 maanden en à durée déterminée d'au moins 3 mois et qui sont
in volledige onvrijwillige werkloosheid zijn tijdens de en chômage involontaire complet au moment de la
periode van de rustdagen. période des jours de repos.
Hoofdstuk 3 - Bijzondere bepalingen Chapitre 3 - Dispositions particulières
```

### pc124-cao-2022-02-10-rest-days p-a30b534b88d30c600c4ab9a5 (context by lk-91adaa61-07cf-4029-bf50-627f393d7fb1, lk-b7fcb44c-2bfe-42f8-92e6-85f94377c19b, lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d, lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a, lk-e4935b41-bd25-46f4-a681-9963ef3d87ff, lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Artikel 14. Indien de arbeider in de referteperiode Article 14. Si au cours de la période de référence,
bij meerdere werkgevers was tewerkgesteld, wordt l'ouvrier a été occupé chez plusieurs employeurs, la
er enkelovergegaan tot terugvordering bij die récupération se fait uniquement chez le(s)
werkgever(s) bij wie er een overmatig gebruik van employeur(s) chez le(s)quel(s) il y a eu une
economische werkloosheid geweest is voor de utilisation excessive du chômage économique pour
betrokken arbeider in de referteperiode. l'ouvrier concerné dans la période de référence.
cao Arbeidsduurvermindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travai12023-2026 - 6
Er is een overmatig gebruik van economische II Y a une utilisation excessive du chômage
werkloosheid in de zin van vorig lid wanneer het économique au sens de l'alinéa précédent lorsque
resultaat van de volgende formule groter of gelijk is le résultat de la formule suivante est égal ou
aan 0,2185: supérieur à 0,2185 :
Aantal dagen eeo bij WG Nombre de jours eeo chez EMPL
Aantal dagen DmfA bij WG - vakantiedagen - rustdagen Nombre de jours Dmfa EMPL - jours vacances - jours repos
Het terug te vorderen bedrag wordt als volgt Le montant à récupérer est calculé comme suit:
berekend:
Aantal dagen eeo bij WG Nombre de jours eeo chez EMPL
Aantal vergoede dagen € 60 x ---------- Nombre de jours indemnisés € 60 x ----------
Aantal dagen eeo in referteperiode Nombre de jours eeo dans période de réf.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
ArtikeliS. Deze cao wordt gesloten voor een Article 15. Cette CCT est conclue pour une durée
```

### pc124-cao-2022-02-10-rest-days p-3fa9430cf8d5eb6e09a6ade9 (cited by lk-91adaa61-07cf-4029-bf50-627f393d7fb1, lk-b7fcb44c-2bfe-42f8-92e6-85f94377c19b, lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d, lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a, lk-e4935b41-bd25-46f4-a681-9963ef3d87ff, lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023
2023 en verstrijkt op 31 december 2026. et expire le 31 décembre 2026.
cao Arbeidsduurverrnindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travail 2023-2026 - 7
```

### pc124-cao-2023-06-26-training-employment p-3550d1190688d5db423e9fb8 (context by lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55)

```text
§ 3. Constructiv kan een aanvullende opleiding voor § 3. Constructiv peut élaborer une formation
de meester-mentor uitwerken. Het beheerscomité complémentaire pour le maître-mentor. Le Comité
bedoeld in artikel 23 van de statuten van de gestion prévu à l'article 23 des statuts de
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 18
Gonstructiv wordt belast met de validering van deze Gonstructiv est chargé de valider cette formation
aanvullende opleiding. complémentaire.
```

### pc124-cao-2023-06-26-training-employment p-a4e8b006b9176edf44b0bbd6 (cited by lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
Artikel 48. § 1. De meester-mentor is verplicht alle Article 48. § 1er• Le maître-mentor est tenu de
noodzakelijke initiatieven te nemen voor de développer toutes les actions nécessaires à la
praktische en theoretische opleiding van de formation pratique et théorique de l'ouvrier dont il
arbeider waarvoor hij instaat. a la responsabilité.
```

### pc124-cao-2023-06-26-training-employment p-40f80d4047e43b653c037575 (cited by lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
§ 2. De werkgever ziet erop toe dat de meester- § 2. L'employeur veille à ce que le maître-mentor
mentor op dezelfde arbeidsplaats wordt soit occupé sur le même lieu de travail que l'ouvrier
tewerkgesteld als de arbeider waarvoor hij instaat. dont il a la responsabilité. L'employeur est tenu de
De werkgever moet de meester-mentor die remplacer le maître-mentor qui est absent de
gedurende een aaneengesloten periode van"zes l'entreprise pendant une période continue de plus
weken afwezig is, vervangen en Gonstructiv erover de 6 semaines et d'en informer Gonstructiv.
inlichten.
Afdeling 3. Bijlage bij de arbeidsovereenkomst Section 3. Annexe au contrat de travail
Artikel49. § 1. Ten laatste binnen de 30 dagen Article 49. § 1er• Une annexe au contrat de travail
vanaf het begin van het mentortraject wordt een est établie au plus tard dans les 30 jours du début
bijlage bij de arbeidsovereenkomst opgemaakt. du trajet d'accompagnement. Gette annexe est
Deze bijlage wordt door de werkgever, de arbeider signée par l'employeur, l'ouvrier et Gonstructiv.
en Gonstructiv ondertekend.
```

### pc124-cao-2023-06-26-training-employment p-2a3b4cb9c00da0c05eb9edbe (context by lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
§ 2. Deze bijlage omvat minstens de volgende § 2. Gette annexe comporte au moins les mentions
vermeldingen: suivantes:
• de identiteit van de werkgever en van de .. l'identité de l'employeur et de l'ouvrier visé à
arbeider bedoeld bij artikel 45; l'article 45;
• de identiteit van de meester-mentor van de .. l'identité du maître-mentor de l'ouvrier visé à
arbeider bedoeld bij artikel47; l'article 47;
• het bedrijfsinterne opleidingsprogramma • Ie programme de la formation interne en
opgesteld overeenkomstig artikel 53 van deze entreprise établi conformément à l'article 53
overeenkomst. de cette convention.
Afdeling 4. Rechten en plichten van de partijen Section 4. Droits et obligations des parties
Artikel50. De regeling van de begeleiding door Article 50. Le régime d'accompagnement par un
een meester-mentor houdt de verplichting in: maître mentor comporte !'obligation:
• voor de werkgever om erover te waken dat de .. pour l'employeur, de veiller à ce que l'ouvrier
arbeider de nodige begeleiding, opvolging en bénéficie de l'encadrement, du suivi et de la
opleiding krijgt om de theoretische en formation nécessaires à l'acquisition des
praktische beroepsvaardigheden aan te leren compétences professionnelles théoriques et
die vereist zijn om ervoor te zorgen dat de pratiques requises par l'exercice du métier de
begeleide arbeider het beroep kan uitoefenen; l'ouvrier accompagné;
.. voor de arbeider om alles in het werk te stellen .. pour l'ouvrier, de mettre tout en œuvre pour
om zijn opleiding succesvol af te ronden. terminer sa formation avec succès.
```

### pc124-cao-2023-06-26-training-employment p-9e70c505d1ebf27a9aeb4366 (cited by lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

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

### pc124-cao-2023-06-26-training-employment p-56375bf9e2c1c74657e012ea (context by lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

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

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b5198522dfd29a11290768f2 (context by lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 2. De geldigheidsduur van deze verschillende overeenkomsten was aanvankelijk verlengd tot eind 2025 door de collectieve arbeidsovereenkomst van 3 juli 2025 (registratienummer : 194542/CO/124) en tot 31 maart 2026 door de collectieve arbeidsovereenkomst van 11 december 2025 (registratienummer : 197114/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-2c100c88cccbc40878edc7d1 (cited by lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst.
Zij verlengt daarnaast de geldigheidsduur nogmaals tot 31 december 2026 van de volgende collectieve arbeidsovereenkomsten :
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van een opleidingspremie (registratienummer : 181720/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van de toepassingsprocedures voor de opleidings- en tewerkstellingsregelingen voor werknemers (registratienummer : 181722/CO/124);
- De collectieve arbeidsovereenkomst van 17 november 2022 betreffende de uitvoering van hoofdstuk 9 - Opleidingsplannen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen (registratienummer : 176761/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-5d5f9851b9e9c4b65444fe68 (context by lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 3. De huidige overeenkomst heeft ook tot doel de geldigheidsduur van de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectorale outplacement (registratienummer : 183902/CO/124) nogmaals te verlengen tot 31 december 2026 en te wijzigen naar aanleiding van de opheffing van afdeling 3 van hoofdstuk V van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers door artikel 165 van de programmawet van 26 december 2022.
HOOFDSTUK II. - Verlenging van collectieve arbeidsovereenkomsten betreffende opleiding en tewerkstelling
```

### pc124-cao-2023-06-26-training-employment p-1cf8d2a2b908a6fecc3002d6 (context by lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People (BOP) de Constructiv Building on People (BOP),
is paritair samengesteld uit vertegenwoordigers van composé, de manière paritaire, de représentants
de patronale en syndicale organisaties van de des organisations patronales et syndicales du
bouwsector. Het spant zich over het algemeen in secteur de la construction s'efforce de manière
om: générale:
" bouwopleidingen te bevorderen; " de promouvoir la formation dans les métiers
de la construction;
" de beroepsoriëntatie van met name de " de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
le secteur de la construction;
" de bijzonderheden van de plaatselijke " d'analyser les particularités du marché local
arbeidsmarkt te analyseren en er de lessen uit du travail et d'en tirer les enseignements pour
te trekken voor de volbrenging van de l'accomplissement de l'action générale de
algemene promotieactie. promotion.
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-cao-2023-06-26-training-employment p-1f69a1b81527a627d3ce11ab (cited by lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 82. § 1. Onder voorbehoud van artikel 1 en Article 82. § 1. Sous réserve de l'article 1er et du
van Hoofdstuk 1 van Titel III die worden Chapitre 1 du Titre III qui font l'objet de dispositions
onderworpen aan afzonderlijke bepalingen met distinctes quant à leur durée de validité, cette
betrekking tot hun geldigheidsduur, wordt deze convention collective de travail est conclue pour
collectieve arbeidsovereenkomst gesloten voor une durée déterminée. Elle entre en vigueur le 1er
bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.
2023 en verstrijkt op 31 december 2024.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 29
```

### pc124-cao-2023-06-26-training-employment p-50c3905ee5bfae91ddbb233f (context by lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 2. Artikel 1 en de bepalingen van Hoofdstuk 1 van § 2. L'article 1er et les dispositions du Chapitre 1 du
Titel III van deze overeenkomst worden voor Titre III de cette convention sont conclus pour une
onbepaalde duur afgesloten. Zij treden in werking durée indéterminée et entrent en vigueur le 1er
op 1 januari 2023. Dit onderdeel van deze janvier 2023. Cette partie de la convention peut
overeenkomst kan worden opgezegd door één der être dénoncée par chacune des parties moyennant
partijen met een opzegtermijn van zes maanden un préavis de six mois notifié par lettre
betekend bij een ter post aangetekende brief recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la construction.
voor het Bouwbedrijf.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 30
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-951be539ae8cb7fcb2d451af (context by lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830)

```text
Art. 33. De kosten die verbonden zijn aan de geneeskundige schifting en het geneeskundig toezicht op de bestuurders van motorvoertuigen, ingesteld door het koninklijk besluit van 23 maart 1998 (Belgisch Staatsblad van 30 april 1998), worden gedragen door de werkgever. De administratieve kost wordt terugbetaald door de werknemer, indien hij de onderneming vrijwillig verlaat of ontslagen wordt omwille van dringende reden binnen het jaar van het bekomen van het bewijs.
```

### pc124-cao-2023-06-26-training-employment p-8501b18fc85e347f45b1ed25 (context by lk-a9fad893-c801-4aa7-bff6-4594d3333a84)

```text
§ 3. Constructiv neemt een deel van de kosten voor § 3. Constructiv prend en charge une partie des
de organisatie van de beroepsopleiding in het coûts relatifs à l'organisation de la formation
bevoegde opleidingscentrum op zich. Constructiv professionnelle dans le centre de formation
betaalt aan de werkgever een forfaitair bedrag van compétent. Constructiv rembourse à l'employeur
€ 10,00 per effectief gevolgd opleidingsuur terug, un montant forfaitaire de 10,00 € par heure de
met een maximum van 160 uur per winterperiode. formation effectivement suivie avec un maximum
de 160 heures par période hivernale.
Wanneer de in het vorige lid bedoelde opleiding Lorsque la formation visée à l'alinéa précédent est
gratis door het opleidingscentrum wordt organisée gratuitement par le centre de formation,
georganiseerd, zal Constructiv dit bedrag van € 10 Constructiv verse ce montant de 10,00 €
rechtstreeks aan het opleidingscentrum betalen. directement au centre de formation. Le centre de
Het opleidingscentrum moet op voorhand het formation doit préalablement transmettre le
opleidingsprogramma en de kostenstructuur programme de la formation et la structure du coût.
doorgeven.
```

### pc124-cao-2023-06-26-training-employment p-a4ed2c1628ee403dc0ba43cb (cited by lk-a9fad893-c801-4aa7-bff6-4594d3333a84)

```text
Artikel 42. § 1. Constructiv kent aan Article 42. § 1er. Constructiv octroie aux ouvriers
bouwvakarbeiders, die op vraag van de werkgever, de la construction qui, à la demande de
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 16
een winteropleiding volledig hebben gevolgd en l'employeur, ont suivi intégralement et avec fruit
gunstig hebben beëindigd, een opleidingspremie une formation hivernale une prime à la formation
toe van € 55,00 per opleidingsdag van minimaal de 55,00 € par journée de formation de 8 heures
8 uur. au minimum.
```

### pc124-cao-2023-06-26-training-employment p-f573d1c050b8c169596ca4b0 (cited by lk-a9fad893-c801-4aa7-bff6-4594d3333a84)

```text
§ 2. Het Beheerscomité bedoeld in artikel 23 van de § 2. Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv bepaalt de regels voor de statuts de Constructiv détermine les modalités
indiening van de aanvraag van de premie evenals d'introduction de la demande de prime ainsi que
de eventueel bij deze aanvraag te voegen les éventuels documents à joindre à cette
documenten. demande.
Hoofdstuk 4. Avond- of Chapitre 4. Les formations du soir
zaterdagopleidingen ou du samedi
```

### pc124-cao-2023-06-26-training-employment p-8ea5d14514e0f96309eba9e5 (context by lk-a9fad893-c801-4aa7-bff6-4594d3333a84)

```text
Artikel 43. § 1. Als de bij een avond- of Article 43. § 1er. Lorsque l'ouvrier concerné par
zaterdagopleiding betrokken arbeider voldoet aan une formation organisée le soir ou le samedi
de voorwaarden bepaald door de collectieve répond aux conditions prévues par la convention
arbeidsovereenkomst bedoeld in artikel 62, § 1 om collective de travail visée à l'article 62, § 1er pour
recht te hebben op een premie, neemt Constructiv bénéficier d'une prime, Constructiv prend en
een deel van de kosten ten laste voor het charge une partie des coûts relatifs à l'organisation
organiseren van de beroepsopleiding in het de la formation professionnelle dans le centre de
bevoegde opleidingscentrum. Constructiv betaalt formation compétent. Constructiv rembourse à
de werkgever een forfaitair bedrag van € 10,00 per l'employeur un montant forfaitaire de 10,00 € par
effectief gevolgd opleidingsuur terug. heure de formation effectivement suivie.
Als de opleiding 's avonds wordt georganiseerd, is Lorsque la formation est organisée le soir, ce
deze terugbetaling beperkt tot 40 uur per remboursement est limitée à 40 heures par
werknemer en per jaar. Het jaar begint op 1 travailleur et par année débutant le 1er septembre
september en eindigt op 31 augustus van het et se terminant le 31 août de l'année suivante.
volgende jaar.
```

### pc124-cao-2023-06-26-training-employment p-a3f45edcd44a48d541398ef0 (context by lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7)

```text
Artikel51. Uiterlijk op het einde van de 6de maand, Article 51. Au plus tard à la fin du 6éme mois de la
zal de werkgever een functioneringsgesprek met de période d'accompagnement, l'employeur aura un
bij artikel 45 bedoelde arbeider hebben op basis entretien de fonctionnement avec l'ouvrier visé à
van een model dat door Gonstructiv werd l'article 45 sur la base d'un modèle établi par
opgesteld. Gonstructiv.
Het bij artikel 53 bedoelde opleidingsprogramma Sur la base des résultats de cet entretien de
kan op basis van de resultaten van dit fonctionnement, le programme de formation visé à
functioneringsgesprek worden aangepast. l'article 53 pourra être adapté.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 19
Afdeling 5. Opleidingsprogramma Section 5. Programme de formation
Artikel52. Vóór het afsluiten van de bijlage Article 52. Préalablement à la conclusion de
bedoeld bij artikel 49 van deze overeenkomst l'annexe visée à l'article 49 de cette convention,
evalueert de werkgever bedoeld bij artikel 1 de l'employeur visé à l'article 1er procède à une
arbeider. Constructiv verleent zijn medewerking in évaluation de l'ouvrier. Constructiv apporte son
de vorm van roosters om de beroepsbekwaamheid aide sous forme de grilles d'évaluation des
te evalueren ter beschikking gesteld aan de compétences à l'employeur qui le souhaite.
werkgever die dit wenst.
Artikel53. De inhoud van het Article 53. Le contenu du programme de
opleidingsprogramma wordt opgesteld, op grond formation est établi, sur la base de l'évaluation
van de evaluatie bedoeld bij artikel 52 van deze visée à l'article 52 de cette convention, par
```

### pc124-cao-2023-06-26-training-employment p-e9409f33cbe076d65b62b5ba (cited by lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7)

```text
overeenkomst door de werkgever en de meester- l'employeur et le maître-mentor en collaboration
mentor in samenwerking met Constructiv. Het avec Constructiv. Le programme de formation est
opleidingsprogramma bestaat hoofdzakelijk uit uren composé principalement d'heures de formation
praktische opleiding en bijkomstig uit uren pratique et accessoirement d'heures de formation
aanvullende theoretische opleiding aangepast aan théorique complémentaire adaptée au métier.
het beroep.
Artikel54. § 1. Voor het deel van het Article 54. § 1er• Pour la partie du programme de
opleidingsprogramma dat betrekking heeft op de formation qui concerne la formation pratique, le
praktijkopleiding mag de meester-mentor bedoeld maître-mentor visé à l'article 47 peut assurer
bij artikel 47 gelijktijdig maximaal 3 arbeiders simultanément l'accompagnement de maximum
begeleiden. 3 ouvriers.
```

### pc124-cao-2023-06-26-training-employment p-d87d4aada5ae01d33d9bd49d (cited by lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7)

```text
§ 2. Voor het deel van het opleidingsprogrammadat § 2. Pour la partie du programme de formation qui
betrekking heeft op de aanvullende theoretische concerne la formation théorique complémentaire
opleiding aangepast aan het beroep mag een adaptée au métier, un maître-mentor peut assurer
meester-mentor gelijktijdig maximaal 9 arbeiders simultanément l'accompagnement de maximum
begeleiden 9 ouvriers.
```

### pc124-cao-2023-06-26-training-employment p-d31e7c07ee34d06eeeadc61c (context by lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7)

```text
§ 3. Voor de uren bedrijfsinterne opleiding heeft de § 3. L'ouvrier a droit à sa rémunération normale à
arbeider recht op de betaling, door de werkgever, charge de l'employeur pour les heures de
van zijn normale loon. formation interne en entreprise.
Afdeiing 6. Financiële tussenkomsten Section 6. Interventions financières
Artikel55. Binnen de grenzen van de beschikbare Article 55. Dans les limites des disponibilités
middelen van Constructiv geniet de werkgever een budgétaires de Constructiv, l'employeur bénéficie
premie die jaarlijks 1.000,00 euro per meester- d'une prime d'un montant annuel de 1.000,00 € par
mentor die een bedrijfsinterne opleiding op zich un maître-mentor qui a assuré une formation
heeft genomen. Deze premie wordt ten vroegste interne en entreprise. Cette prime est payée, au
betaald in de loop van de 13de maand volgend op plus tôt dans le courant du 13ème mois qui suit la
het afsluiten van de bij artikel 49 van deze conclusion de l'annexe visée à l'article 49 de cette
overeenkomst bedoelde bijlage. Deze premie is niet convention. Cette prime n'est pas cumulable avec
cumuleerbaar met de door artikel27 van de cao van la prime de 1.000,00 € visée par l'article 27 de la
26 juni 2023 over duurzame beroepsintegratie, cet du 26 juin 2023 relative à l'insertion durable,
herintegratie en opleiding van risicogroepen réinsertion et formation professionnelle des
bepaalde premie van € 1.000,00. groupes à risque.
Bij voortijdig vertrek van de arbeider wordt het En cas de départ anticipé de l'ouvrier, le montant
bedrag van de jaarlijkse premie berekend op basis de la prime annuelle est calculé en fonction du
van het aantal verstreken maanden van de nombre de mois écoulés de la période
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 20
```

### pc124-cao-2023-06-26-training-employment p-667fd16a1864ca87c06e47f3 (context by lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
artikel 23 van de statuten van Constructiv bedoelde paiement de l'intervention sectorielle aux
Beheerscomité staat de betaling van de sectorale employeurs qui, devenus débiteurs envers
tussenkomst toe aan werkgevers die, nadat ze Constructiv, ont régularisé leur situation.
bedragen verschuldigd waren aan Constructiv, hun
situatie geregulariseerd hebben.
```

### pc124-cao-2023-06-26-training-employment p-c3ccc7cfe269fd3ef564b407 (cited by lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 3. Als het aantalopleidingsuren gevolgd per § 3. Lorsque le nombre d'heures de formation
werknemer en per jaar dat begint op 1 september suivies par travailleur et par année débutant le 1er
en eindigt op 31 augustus van het volgende septembre et se terminant le 31 août de l'année
kalenderjaar de minimumduur bereikt van de civile suivante atteint la durée minimale des
opleidingen erkend in het kader van de regeling formations reconnues dans le cadre de la
betaald educatief verlof georganiseerd door réglementation du congé-éducation payé organisé
afdeling ô van hoofdstuk 4 van de herstelwet van par la section 6 du chapitre 4 de !a loi de
22 januari 1985 houdende sociale bepalingen redressement du 22 janvier 1985 contenant des
bestaat de sectorale tussenkomst uit een voorschot dispositions sociales, l'intervention sectorielle est
gelijk aan € 25 per effectief gevolgd opleidingsuur constituée d'un acompte égal à 25,00 € par heure
op voorwaarde dat de geldende reglementering de formation effectivement suivie pour autant que
volgens de vestigingseenheid waartoe de la réglementation applicable en fonction de l'unité
betrokken werknemers behoren, de onderneming d'établissement dont relèvent les travailleurs
toestaat om Constructiv aan te stellen om alle concernés autorise l'entreprise à mandater
administratieve en financiële opvolging van haar Constructiv pour assurer l'ensemble du suivi
dossier uit te voeren. In dit geval wordt een administratif et financier de son dossier. Dans ce
sectoraal stelsel van "terugbetaling- cas, un système sectoriel de "remboursement-
indeplaatsstelling" in werking gesteld, in het kader subrogation" est mis en œuvre dans le cadre de
van de toepassing van de bij paragraaf 1 bepaalde l'application des régimes visés au § 1er. Cet
regelingen. Dit voorschot kan worden aangevuld acompte peut être complété par l'octroi d'un
```

### pc124-cao-2023-06-26-training-employment p-1a359b4496003d383c565090 (context by lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
door de toekenning van een bijkomend bedrag montant complémentaire dont les conditions ainsi
waarvan de voorwaarden en het bedrag worden que le montant sont déterminées au § 4.
vastgesteld bij paragraaf 4.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 14
```

### pc124-cao-2023-06-26-training-employment p-407bcc81d3453d91aa373f0a (cited by lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 4. Als de opleiding aanleiding geeft tot een § 4. Lorsque la formation donne lieu à une
tussenkomst van de bevoegde gewestelijke of intervention des autorités régionales ou
gemeenschapsoverheden in de loonkosten en voor communautaires compétentes dans le coût
zover het niet om een bedrijfsinterne opleiding gaat, salarial et pour autant qu'il ne s'agisse pas d'une
wordt het bij paragraaf 3 bedoelde voorschot formation interne en entreprise, l'acompte visé au
aangevuld met een bijkomend bedrag dat §3 est complété par un montant complémentaire
overeenstemt met het verschil tussen de équivalent à la différence entre l'intervention des
tegemoetkoming van de gewestelijke overheden en autorités régionales et le montant de 15,00 €. Ce
het bedrag van € 15. Dit bijkomende bedrag wordt montant complémentaire est versé à l'entreprise
uitbetaald aan de onderneming bij de definitieve lors du décompte définitif qui intervient avant la fin
afrekening die plaatsvindt vóór het einde van het du trimestre qui suit la période visée à l'article 38,
kwartaal dat volgt op de periode bedoeld bij artikel § 2.
38, tweede paragraaf.
```

### pc124-cao-2023-06-26-training-employment p-2a5b15597b801928e62f343a (context by lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 5. Als dit sectorale stelsel van "terugbetaling- § 5. En l'absence de possibilité d'appliquer ce
indeplaatsstelling" niet kan worden toegepast, système sectoriel de "remboursement-
stuurt de werkgever zijn aanvraag tot terugbetaling subrogation", l'employeur adresse sa demande de
naar de bevoegde gewestelijke administratie. In dit remboursement à l'administration régionale
geval zal geen enkele tussenkomst ten laste van compétente. Dans cette situation, aucune
Constructiv vallen. intervention ne sera à charge de Constructiv.
```

### pc124-cao-2023-06-26-training-employment p-177ed527e5742e84cee5e772 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93)

```text
Artikel 25. De arbeiders die geen 5 jaar anciënniteit Article 25. Les ouvriers qui n'ont pas 5 ans
in de sector hebben, kunnen een d'ancienneté dans le secteur peuvent bénéficier
veiligheidsopleiding van minimaal 16 uur volgen. d'une formation en matière de sécurité d'une durée
Deze opleiding wordt verdeeld in 8 uur theoretische minimale de 16 heures. Cette formation se répartit
veiligheidsopleiding en 8 uur veiligheidsopleiding en 8 heures de formation théorique à la sécurité et
die specifiek gericht is op het beroep dat de en 8 heures de formation à la sécurité spécifique
arbeider in de onderneming uitoefent. au métier que l'ouvrier exerce dans l'entreprise
Een specifieke collectieve arbeidsovereenkomst Les modalités d'application et de dispense
regelt de toepassing en de eventuele vrijstelling van éventuelle font l'objet d'une convention collective
de regels. de travail spécifique.
```

### pc124-cao-2023-06-26-training-employment p-25e088715bef206eaaddba10 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93)

```text
Artikel 26. De sectorintreders zonder Article 26. Les ouvriers entrant dans le secteur
bouwopleiding dienen een veiligheidsopleiding te sans formation en construction doivent pouvoir
kunnen volgen. De inhoud ervan dient aangepast te suivre une formation sécurité. Le contenu de celle-
zijn aan de aard van de functie en van het bedrijf en ci doit être adapté à la nature de la fonction et de
voorziet in een gefaseerde invulling. Deze l'entreprise et prévoir la posslbillté d'être complété
opleidingen worden ontwikkeld door Constructiv. de manière échelonnée. Ces formations sont
développées par Constructiv.
Afdeling 3. Specifieke bepalingen voor digitale Section 3. Dispositions spécifiques aux
opleidingen formations digitales
Artikel27. Onder digitale opleiding in de zin van Article 27. Par formation digitale au sens de cette
deze collectieve arbeidsovereenkomst wordt convention collective de travail, on entend tout ou
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 10
verstaan de gehele of gedeeltelijke opleiding in partie d'une formation en lien avec l'exercice de la
verband met de uitoefening van het beroep of op profession ou en matière de sécurité destinée aux
het gebied van de veiligheid die bestemd is voor de ouvriers des entreprises visées à l'article 1er de
arbeiders van de in artikelivan deze cette convention, qui repose sur l'utilisation d'outils
overeenkomst bedoelde ondernemingen, die digitaux et qui permet aux apprenants de se former
gebaseerd is op het gebruik van digitale autrement, tant en présentiel qu'en distanciel.
hulpmiddelen en die de lerenden in staat stelt om
op een andere manier, zowel in een opleidings-
```

### pc124-cao-2023-06-26-training-employment p-e87364401f58e911993b397b (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538)

```text
centrum als van thuis uit, een opleiding te volgen.
Deze kan door de arbeider worden gevolgd in een Elle peut être suivie par l'ouvrier dans un centre de
opleidingscentrum dat voldoet aan de voorwaarden formation répondant aux conditions fixées dans
van deze collectieve arbeidsovereenkomst of in de cette convention collective ou dans les locaux de
lokalen van de onderneming. Om de kwaliteit van l'entreprise. Afin d'assurer une formation de
de opleiding te vrijwaren, mag het aantal qualité, le nombre de participants ne peut
deelnemers niet meer dan 20 bedragen. dépasser 20 personnes.
```

### pc124-cao-2023-06-26-training-employment p-9fb7d284a495a802198491a8 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538)

```text
Artikel 28. In afwijking van artikel20, § 2, bedraagt Article 28. Par dérogation à l'article 20, § 2, une
de minimale duurtijd van een digitale opleiding 2 formation digitale a une durée minimale de
uur. 2 heures.
```

### pc124-cao-2023-06-26-training-employment p-eef3771984463551c03ab672 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538)

```text
Artikel 29. Een digitale opleiding komt slechts voor Article 29. Pour qu'une formation digitale ouvre le
sectorale ondersteuning in aanmerking indien zij droit à une intervention sectorielle, elle doit être
wordt verstrekt door een centrum dat beschikt over assurée par un centre qui dispose d'un agrément
een structurele sectorale erkenning in de zin van sectoriel structurel au sens de l'article 40, § 1er.
artikel40, § 1.
Het opleidingscentrum beschikt over de nodige Le centre de formation dispose de l'équipement
digitale technische apparatuur. Deze apparatuur technique digital approprié. Cet équipement
voldoet aan de kwaliteitseisen van Constructiv. Het répond aux exigences de qualité requises par
beschikt ook over opleidingsfaciliteiten die voldoen Constructiv. " dispose également de lieux de
aan de kwaliteitseisen voor digitale opleiding. formation adaptés aux exigences de qualité d'une
formation digitale.
```

### pc124-cao-2022-02-10-rest-days p-25b99353b854ec237609eab0 (context by lk-b7fcb44c-2bfe-42f8-92e6-85f94377c19b, lk-e4935b41-bd25-46f4-a681-9963ef3d87ff)

```text
Artikel 6. De Patronale Dienst bedoeld bij artikel12 Article 6. L'Office patronal visé à l'article 12 des
van de statuten van Constructiv is belast met de statuts Constructivest chargé de l'organisation
administratieve, boekhoudkundige en financiële administrative, comptable et financière des
organisatie van de verrichtingen welke voortvloeien opérations résultant de l'application de cette CCT.
uit de toepassing van deze cao.
Artikel7. Overeenkomstig het artikel12 van de wet Article 7. Conformément à l'article 12 de la loi du
van 24 juli 1987 betreffende de tijdelijke arbeid, de 24 juillet 1987 sur le travail temporaire, le travail
uitzendarbeid en het ter beschikking stellen van intérimaire et la mise de travailleurs à la disposition
werknemers ten behoeve van gebruikers, is de d'utilisateurs, la cotisation à Constructiv, fixée à
bijdrage aan Constructiv, vastgesteld in artikel 6 van l'article 6 de l'arrêté royal na 213 précité, est
het voormeld koninklijk besluit nr. 213, eveneens également due par les agences d'intérim pour les
verschuldigd door de uitzendkantoren voor de ouvriers qu'elles mettent à la disposition
arbeiders die zij ter beschikking stellen van d'entreprises de construction.
bouwondernemingen.
```

### pc124-cao-2022-02-10-rest-days p-7352adf1053ac28ec40082b1 (cited by lk-b7fcb44c-2bfe-42f8-92e6-85f94377c19b, lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a)

```text
Artikel 8. De opzeggingstermijn betekend door de Article 8. Le préavis notifié par l'employeur est
werkgever wordt geschorst tijdens de rustdagen die suspendu pendant les jours de repos octroyés en
krachtens deze cao en het voormeld koninklijk vertu de cette CCT et de l'arrêté royal na 213
besluit nr. 213 worden toegekend: précité:
In de periode van 3 januari 2023 tot en met 6 Dans la période allant du 3 janvier 2023
januari 2023; jusqu'au 6 janvier 2023 1\l<..:.C::u...b ;
In de periode van 26 december 2023 tot en met Dans la période allant du 26 décembre 2023
5 januari 2024; jusqu'au 5 janvier 2024 ine eLLS ~
In de periode van 23 december 2024 tot en met Dans la période allant du 23 décembre 2024
3 januari 2025. jusqu'au 3 janvier 2025 inCe ...L5'"~
In de periode van 22 december 2025 tot en met Dans la période allant du 22 décembre 2025
2 januari 2026 jusqu'au 2 janvier 2026 iiîCe<-<-s 'I
In de periode van 21 december 2026 tot en met Dans la période allant du 21 décembre 2026
31 december 2026. jusqu'au 31 décembre 2026j(")ce ...A5",
cao Arbeidsduurvermindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travaiI2023-2026 ... 4
Hoofdstuk 4 - Strijd tegen de sociale Chapitre 4 - Lutte contre la fraude sociale
fraude
```

### pc124-cao-2022-02-10-rest-days p-dd14893b35b332ad0ec5171a (cited by lk-b7fcb44c-2bfe-42f8-92e6-85f94377c19b, lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a)

```text
Artikel 9. In afwijking op artikel 5 bepaalt dit Article 9. Par dérogation à l'article 5, ce chapitre
hoofdstuk: fixe:
1° specifieke regels voor de berekening van de 1° des règles spécifiques de calcul de l'indemnité
dagelijkse forfaitaire vergoeding voor de forfaitaire quotidienne pour les ouvriers qui,
arbeiders die tijdens de referteperiode pendant la période de référence, ont été mis en
gedurende tenminste 75 dagen tijdelijk chômage temporaire pour manque de travail
werkloos werden gesteld bij gebrek aan werk résultant des causes économiques pendant au
wegens economische oorzaken; moins 75 jours;
2° de modaliteiten van terugvordering van een 2° les modalités de récupération d'un montant
forfaitair bedrag bij de werkgevers indien de forfaitaire auprès des employeurs si les
arbeiders tijdens de referteperiode gedurende ouvriers, pendant la période de référence, ont
tenminste 50 dagen tijdelijk werkloos werden été mis en chômage temporaire pour manque
gesteld bij gebrek aan werk wegens de travail résultant des causes économiques
economische oorzaken. pendant au moins 50 jours.
Afdeling 1 - Definities Section 1 - Définitions
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ee090cfdca404488847aa2e8 (context by lk-c0965c31-8f32-40eb-ba2a-b3f804540976)

```text
Art. 28. 's Nachts gepresteerde uren tussen 22 en 6 uur worden betaald tegen 125 pct. van het loon.
ln dit geval wordt er eveneens een half uur dienstonderbreking voor schafttijd toegekend, zonder loonverlies.
Voor de werken die de invloed van de getijden ondergaan (zoals werken aan dijken en golfbrekers), worden de 's ochtends tussen 6 en 7 uur en 's avonds tussen 18 en 22 uur gepresteerde uren betaald tegen 115 pct. van het loon.
Deze bepaling mag echter niet tot gevolg hebben dat het bedrag vermindert van hetgeen de werkgever tot hiertoe in het kader van de beschikkingen eigen aan de onderneming, toekende.
HOOFDSTUK XIV. - Gereedschap
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-2a779b891fc0aace5e1de871 (cited by lk-c0965c31-8f32-40eb-ba2a-b3f804540976)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1f818e33ccb88efcb4e78851 (context by lk-c0965c31-8f32-40eb-ba2a-b3f804540976)

```text
Art. 30. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-cao-2022-02-10-rest-days p-c89af1ce21c86c717ef93d59 (context by lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d, lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Dinsdag 24 december 2024; Le mardi 24 décembre 2024 ;
Donderdag 26 december 2024; Le jeudi 26 décembre 2024 ;
Vrijdag 27 december 2024; Le vendredi 27 décembre 2024 ;
Maandag 30 december 2024; Le lundi 30 décembre 2024 ;
Dinsdag 31 december 2024. Le mardi 31 décembre 2024.
Voor 2025: Pour 2025 :
Dinsdag 23 december 2025; Le mardi 23 décembre 2025 ;
Woensdag 24 december 2025; Le mercredi 24 décembre 2025 ;
Vrijdag 26 december 2025; Le vendredi 26 décembre 2025 ;
Maandag 29 december 2025; Le lundi 29 décembre 2025 ;
Dinsdag 30 december 2025; Le mardi 30 décembre 2025 ;
Woensdag 31 december 2025. Le mercredi 31 décembre 2025.
Voor 2026: Pour 2026 :
Woensdag 23 december 2026; Le mercredi 23 décembre 2026 ;
Donderdag 24 december 2026; Le jeudi 24 décembre 2026 ;
Maandag 28 december 2026; Le lundi 28 décembre 2026 ;
Dinsdag 29 december 2026; Le mardi 29 décembre 2026 ;
Woensdag 30 december 2026; Le mercredi 30 décembre 2026 ;
Donderdag 31 december 2026. Le jeudi 31 décembre 2026.
```

### pc124-cao-2022-02-10-rest-days p-5b148db204f41c7b1443fd94 (cited by lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d)

```text
Artikel 3. Het is verboden de bij artikel 1 bedoelde Article 3. II est interdit d'occuper des ouvriers visés
arbeiders gedurende de bij artikel 2 bepaalde à l'article 1er pendant les jours de repos prévus par
rustdagen tewerk te stellen. l'article 2.
In afwijking van dit verbod mogen de arbeiders Par dérogation à cette interdiction, ces ouvriers
gedurende deze rustdagen worden tewerkgesteld: peuvent être occupés pendant ces jours de repos:
1° Wanneer de ondernemingen waarin ze 1° Lorsque les entreprises dans lesquelles ils sont
tewerkgesteld zijn, gewoonlijk een periode van occupés connaissent habituellement une
intense activiteit kennen op het ogenblik van de période d'intense activité à l'époque de l'octroi
toekenning van de rustdagen; des jours de repos;
2° Wanneer zij belast zijn met de klantendienst bij 2° Lorsqu'ils sont chargés du service à la clientèle
handelaars in bouwmaterialen, met des négociants en matériaux de construction, à
uitzondering van het vervoer; l'exclusion du transport;
3° In de gevallen waar arbeid op zondag is 3° Dans les cas où le travail est autorisé le
toegestaan bij artikel 12 van de Arbeidswet van dimanche en vertu de l'article 12 de la loi du 16
16 maart 1971. mars 1971 sur le travail.
cao Arbeidsduurvermindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travai12023-2026 - 2
```

### pc124-cao-2022-02-10-rest-days p-5d704fe8263ff675637d7fb4 (context by lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d)

```text
Artikel 4. De arbeiders die gedurende de bij Article 4. Les ouvriers occupés au travail pendant
```

### pc124-cao-2022-02-10-rest-days p-bd68af8a082ff3d07fece8fc (cited by lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d, lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Neerlegging-Dépôt: 22/02/2022
Regist. -Enregistr.: 24/05/2022
W: 172954/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 10 februari 2022 CCT du 10 février 2022
Arbeidsduurvermindering Réduction de la durée du travail
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er - Champ d'application
```

### pc124-cao-2022-02-10-rest-days p-3f393ad6fdbfe1edc9a604d4 (cited by lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d, lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Artikel 1. Deze cao is van toepassing op de Article 1er. La présente CCT s'applique aux
werkgevers van de ondernemingen die onder het employeurs des entreprises ressortissant à la
Paritair Comité voor het Bouwbedrijf ressorteren en Commission paritaire de la Construction et aux
op de arbeiders die zij tewerkstellen. ouvriers qu'ils occupent.
In deze cao verstaat men onder: Dans cette CCT, on entend par:
arbeiders: de arbeiders en arbeidsters; ouvriers: les ouvriers et les ouvrières;
Constructiv: het fonds voor bestaanszekerheid Constructiv: le fonds de sécurité d'existence
opgericht voor de sector van het bouwbedrijf institué pour le secteur de la construction (CP
(PC 124). 124).
Deze cao is eveneens van toepassing op de Cette CCT s'applique également aux intérimaires
uitzendkrachten tewerkgesteld bij een onderneming occupés chez une entreprise visée à l'alinéa 1er, et
bedoeld in het 1e lid, en op het uitzendkantoor dat aux agences d'intérim qui les mettent à disposition.
hen ter beschikking stelt.
Hoofdstuk 2 - Arbeidsduurvermindering Chapitre 2 - Réduction de la durée du
travail
```

### pc124-cao-2022-02-10-rest-days p-ac57612adb7813d35421d999 (cited by lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d, lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de
vastgesteld in toepassing van artikel 2 van het repos fixé en application de l'article 2 de l'arrêté
koninklijk besluit nr. 213 van 26 september 1983 royal na 213 du 26 septembre 1983 relatif à la durée
betreffende de arbeidsduur in de ondernemingen du travail dans les entreprises ressortissant à la
die onder het Paritair Comité voor het Bouwbedrijf Commission paritaire de la Construction, les
ressorteren, hebben de bij artikel 1 bedoelde ouvriers visés à l'article 1er ont droit à 6 jours de
arbeiders recht op 6 rustdagen voor elk jaar in de repos pour chaque année de la période 2023-2026.
periode 2023-2026.
Deze rustdagen moeten genomen worden op de Ces jours de repos doivent être pris aux dates
volgende data: suivantes:
Voor 2023: Pour 2023 :
Maandag 30 oktober 2023; Le lundi 30 octobre 2023 ;
Dinsdag 31 oktober 2023; Le mardi 31 octobre 2023 ;
Dinsdag 26 december 2023; Le mardi 26 décembre 2023 ;
Woensdag 27 december 2023; Le mercredi 27 décembre 2023 ;
Donderdag 28 december 2023; Le jeudi 28 décembre 2023 ;
Vrijdag 29 december 2023. Le vendredi 29 décembre 2023.
cao Arbeidsduurvermindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travai12023-2026 - 1
Voor 2024: Pour 2024 :
Maandag 23 december 2024; Le lundi 23 décembre 2024 ;
```

### pc124-cao-2023-06-26-training-employment p-3c7b8a0ff32d6c0975115112 (context by lk-c31dec2d-91cf-478a-9747-2b3d679f0e55)

```text
§ 2. Bij afwijking op artikel 20, § 2 wordt het aantal § 2. Par dérogation à l'article 20, § 2, le nombre
opleidingsuren in de onderneming bepaald in het d'heures de formation en entreprise est déterminé
opleidingsprogramma bedoeld bij artikel53. Dit dans le programme de formation visé à l'article 53.
aantal moet een minimum van 80 uur bereiken over Ce nombre doit atteindre un minimum de 80
de duur bedoeld bij § 1 als de opleiding wordt heures sur la durée prévue au § 1er lorsque la
gegeven door een meester-mentor in het kader van formation est assurée par un maître-mentor dans
een begeleidingstraject georganiseerd le cadre d'un trajet d'accompagnement organisé
overeenkomstig de bepalingen van dit hoofdstuk 5. conformément aux dispositions de ce chapitre 5.
Afdeling 2. De meester-mentor Section 2. Le maÎtre-mentor
```

### pc124-cao-2023-06-26-training-employment p-fe705578bd3ff753e5f654f9 (cited by lk-c31dec2d-91cf-478a-9747-2b3d679f0e55)

```text
Artikel 47. § 1. De verantwoordelijkheid voor de Article 47. § 1er. La responsabilité de
begeleiding, de opvolging en de opleiding van de l'encadrement, du suivi et de la formation de
arbeider wordt toevertrouwd aan een geschoolde l'ouvrier est confiée à un ouvrier qualifié de
arbeider van de onderneming die als meester- l'entreprise qui agit en qualité de maître-mentor de
mentor van de in artikel 45 van deze overeenkomst l'ouvrier visé à l'article 45 de cette convention.
bedoelde arbeider optreedt.
De geschoolde arbeider moet een door Constructiv Cet ouvrier qualifié de l'entreprise doit avoir suivi
erkende pedagogische opleiding van een minimale une formation pédagogique à l'accompagnement
duur van 8 uur hebben gevolgd of een d'une durée minimale de 8 heures reconnue par
ervaringsbewijs of een pedagogisch diploma Constructiv ou avoir un titre de validation de
hebben. compétences ou encore un diplôme pédagogique.
```

### pc124-cao-2023-06-26-training-employment p-5681b932c8176face94b4ec8 (cited by lk-c31dec2d-91cf-478a-9747-2b3d679f0e55)

```text
§ 2. De bij artikel 1 van deze overeenkomst § 2. L'employeur visé à l'article 1er de cette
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

### pc124-cao-2022-02-10-rest-days p-95f9a3e85e8c48c48961aa44 (cited by lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a)

```text
Artikel 10. Voor de toepassing van dit hoofdstuk Article 10. Pour l'application de ce chapitre, on
wordt verstaan onder: entend par:
1° Referteperiode: voor de pro rata berekening 1° Période de référence: pour le calcul au prorata
van de vergoeding is de referteperiode, de de l'indemnité, la période de référence est la
periode van 4 kwartalen die voorafgaat aan het période de 4 trimestres qui précède le trimestre
kwartaal waarin de hoofdperiode van de au cours duquel la période principale des jours
rustdagen een aanvang neemt. Voor de de repos débute. Pour la récupération auprès
terugvordering bij de werkgever is de de l'employeur, la période de référence est
referteperiode het kalenderjaar waarvoor de l'année calendrier pour laquelle les jours de
rustdagen zijn toegekend; repos sont octroyés;
2° Gepresteerde dagen: alle dagen die 2° Jours prestés: l'ensemble des jours déclarés
aangegeven zijn via de DmfA-aangifte via la déclaration DmfA diminué des jours de
verminderd met de rustdagen (code 12), de repos (code 12), des jours de vacances (codes
vakantiedagen (codes 2 en 3) en de dagen 2 et 3) et des jours de chômage économique
economische werkloosheid (code 71); (code 71) ;
3° Dagen economische werkloosheid: de dagen 3° Jours de chômage économique: les jours qui
die zijn aangegeven via de DmfA-aangifte sont déclarés via la déclaration DmfA sous le
onder code 71; code 71 ;
4° 8aremiek dagbedrag: het dagbedrag dat 4° Montant journalier barémique: le montant
volgens de barema's van Constructiv wordt journalier octroyé conformément aux barèmes
```

### pc124-cao-2022-02-10-rest-days p-36a5bf56632b515dd3724b09 (cited by lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a)

```text
toegekend aan de arbeider die minder dan 75 de Constructiv à l'ouvrier qui a connu moins de
dagen economische werkloosheid kende in de 75 jours de chômage économique au cours de
referteperiode; la période de référence;
5° Pro rata dagbedrag: het dagbedrag voor de 5° Montant journalier au prorata: montant
rustdagen berekend volgens de formule journalier pour les jours de repos calculé selon
bepaald bij artikel 11. la formule prévue par l'article 11.
cao Arbeidsduurvermindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travai12023-2026 - 5
Afdeling 2 - Berekeningsformule van de Section 2 - Formule de calcul de l'indemnité
vergoeding voor de rustdagen pour les jours de repos
Artikel11. Als de arbeider tijdens de referteperiode Article 11. Si l'ouvrier a été mis en chômage
minstens 75 dagen economisch werkloos werd économique pendant au moins 75 jours au cours de
gesteld, wordt het dagbedrag van de rustdagen pro la période de référence, le montant journalier des
rata berekend volgens de volgende formule: jours de repos est calculé au prorata selon la
formule suivante:
Gepresteerde dagen in referteperiode Jours prestés dans période de réf.
Baremiek dagbedrag x ----------- Montantjournalier barémique x ----------
229 229
Het pro rata dagbedrag kan niet lager zijn dan het Le montant journalier au prorata ne peut pas être
bedrag van de werkloosheidsvergoeding die wordt inférieur au montant de l'indemnité de chômage qui
toegekend aan een werknemer met gezinslast - est octroyée à un travailleur avec charge de famille
```

### pc124-cao-2022-02-10-rest-days p-41493304e4db8f4a007089c1 (cited by lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a)

```text
code 59, dat geldig is op 1 oktober van het jaar - code 59, valable au 1er octobre de l'année au cours
waarin de hoofdperiode van de rustdagen een de laquelle débute la période principale des jours de
aanvang neemt. Indien het resultaat van de repos. Si le résultat du calcul précité est inférieur à
voormelde berekening kleiner is dan dit ce montant minimum, un montant journalier au
minimumbedrag, wordt een pro rata dagbedrag prorata égal à ce montant minimum est octroyé.
toegekend gelijk aan dit minimumbedrag.
Afdeling 3 - Terugvorderingsmodaliteiten van Section 3 - Modalités de récupération d'un
een fotfaitair bedrag bij de werkgevers montant fotfaitaire auprès des employeurs
```

### pc124-cao-2022-02-10-rest-days p-37bd8482f9f6cadc18362b35 (context by lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a)

```text
Artikel 12. Indien de arbeider tijdens de Article 12. Si l'ouvrier a été mis en chômage
referteperiode ten minste 50 dagen economische économique pendant au moins 50 jours au cours de
werkloosheid heeft gekend, vordert Constructiv bij la période de référence, Constructiv récupère
de werkgevers een forfaitair bedrag van € 60 terug auprès des employeurs un montant forfaitaire de
voor elke rustdag waarvoor de arbeider de € 60 pour chaque jour de repos qui a donné lieu à
vergoeding heeft ontvangen bedoeld bij artikel 5 en l'octroi de l'indemnité visée par l'article 5 et l'article
```

### pc124-training-employment-cao-2021-12-16 p-ff4a9d59533416a6be3d028d (context by lk-d75ddb9f-48d7-4808-92a4-06e9ed8e8d6c)

```text
Artikel 27. Een afzonderlijke collectieve Article 27. Une convention collective de travail
arbeidsovereenkomst regelt de procedureregels en distincte détermine les règles de procédure et les
de bijzondere voorwaarden voor de toepassing van modalités particulières d'application des régimes
de door dit hoofdstuk georganiseerde de formation organisés par ce chapitre.
opleidingsstelsels.
```

### pc124-cao-2023-06-26-training-employment p-8ae0abdbda14d1d1eb5718b6 (context by lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93)

```text
Artikel 24. Het Beheerscomité bedoeld in artikel 23 Article 24. Le Comité de gestion prévu à l'article
van de statuten van Constructiv bepaalt de 23 des statuts de Constructiv détermine les
voorwaarden waarbij de uitzendkrachten conditions selon lesquelles les travailleurs
technische- of beroepsopleidingen kunnen volgen intérimaires pourront suivre des formations
tijdens de duurtijd van hun uitzendcontract. techniques ou professionnelles pendant la durée
de leur contrat de travail intérimaire.
Afdeling 2. Specifieke regels voor veiligheids- Section 2. Règles spécifiques aux formations
opleidingen en matière de sécurité
```

### pc124-cao-2025-10-28-rest-days-2026 p-dad0d0d609ca2e400bb7eab3 (context by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
de arbeidsters. ouvrières.
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés par une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
Artil<el2. Deze collectieve arbeidsovereen- Article 2. Cette convention collective de travail
komst heeft tot doel de collectieve arbeids- a pour objet de modifier la convention collective
overeenkomst van 10 februari 2022 betreffende de travail du 10 février 2022 relative à la
de arbeidsduurvermindering (registratienum- réduction de la durée du travail (numéro
mer: 172954/CO/124) te wijzigen wat betreft de d'enregistrement: 172954/CO/124) pour ce qui
rustdagen voor 2026. concerne les jours de repos pour 2026.
Hoofdstul< 2 - Wijzigende bepalingen Chapitre 2 - Dispositions de modification
Artil<el3. Artikel 2, laatste lid van de voormelde Article 3. L'article 2, dernier alinéa, de la
collectieve arbeidsovereenkomst van 10 convention collective de travail précitée du 10
februari 2022 betreffende de arbeidsduur- février 2022 relative à réduction de la durée de
vermindering, wordtvervangen doordevolgende travail, est remplacé par la disposition suivante:
bepaling:
CAO wijziging rustdagen 2026 - 28.1 0.2025 - CCT modification jours de repos 2026 - 1
"Voor 2026: "Pour2026:
```

### pc124-cao-2025-10-28-rest-days-2026 p-055670c3c6fffe4e4de0a93b (cited by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Regime A: Régime A :
• Dinsdag 7 april2026; • Le mardi 7 avril 2026 ;
El Woensdag 8 april2026; El Le mercredi 8 avril 2026 ;
El Maandag 28 december 2026; El Le lundi 28 décembre 2026 ;
El Dinsdag 29 december 2026; El Le mardi 29 décembre 2026;
El Woensdag 30 december 2026; • Le mercredi 30 décembre 2026 ;
El Donderdag 31 december 2026. CD Le jeudi 31 décembre 2026.
Regime B: Régime B:
El Woensdag 29 april2026; Il Le mercredi 29 avril 2026 ;
• Donderdag 30 april2026; CD Le jeudi 30 avril 2026 ;
• Maandag 28 december 2026; Il Le lundi 28 décembre 2026 ;
El Dinsdag 29 december 2026; Il Le mardi 29 décembre 2026 ;
• Woensdag 30 december 2026; CD Le mercredi 30 décembre 2026 ;
El Donderdag 31 december 2026. • Le jeudi 31 décembre 2026.
Het regime A is van toepassing op de arbeiders, Le régime A s'applique aux ouvriers visés à
bedoeld in artikel 1, die tewerkgesteld zijn in de l'article 1er qui sont occupés dans les unités
vestigingseenheden, gelegen in het Vlaamse d'établissement, situées dans la Région
Gewest en in de gemeenten die behoren tot de Flamande et dans les communes relevant de la
Duitstalige Gemeenschap, van de Communauté germanophone, des entreprises
ondernemingen bedoeld in artikel 1, behoudens visées à l'article 1er, sauf dérogation déterminée
```

### pc124-cao-2025-10-28-rest-days-2026 p-727c9d178eacf98d951a0113 (context by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
afwijking bepaald op ondernemingsvlak au niveau de l'entreprise conformément à
overeenkomstig artikel 2/1 van deze collectieve l'article 2/1 de cette convention collective de
arbeidsovereenkomst. travail.
Het regime B is van toepassing op de arbeiders, Le régime B s'applique aux ouvriers visés à
bedoeld in artikel1, die tewerkgesteld zijn in de l'article 'l " qui sont occupés dans les unités
vestigingseenheden, gelegen in het Waalse d'établissement situées dans la Région
Gewest (met uitzondering van de gemeenten die Wallonne des entreprises visées à l'article 1er (à
behoren tot de Duitstalige Gemeenschap), van l'exception des communes relevant de la
de ondernemingen bedoeld in artikel 1, Communauté germanophone), sauf dérogation
behoudens afwijking bepaald op ondernemings- déterminée au niveau de l'entreprise
vlak overeenkomstig artikel 2/1 van deze conformément à l'article 2/1 de cette
collectieve arbeidsovereenkomst. convention collective de travail.
Voor de arbeiders, bedoeld in artikel 1, die Pour les ouvriers visés à l'article 1er qui sont
tewerkgesteld zijn in de vestigingseenheden, occupés dans les unités d'établissement
gelegen in het Brussels Gewest, van de situées en Région de Bruxelles-Capitale des
ondernemingen bedoeld in artikel 1, wordt het entreprises visées à l'article 1er, le régime
toepasselijke regime (A of B) bepaald op applicable (A ou B) est déterminé au niveau de
ondernemingsvlak overeenkomstig artikel 2/2 l'entreprise conformément à l'article 2/2 de
van deze collectieve overeenkomst." cette convention collective de travail."
CAO wllzlging rustdagen 2026 - 28.10.2025 - CCT modification jours de repos 2026 - 2
```

### pc124-cao-2023-06-26-training-employment p-2ebe6be4272acfa6802767ea (context by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 3. Het opleidingscentrum eontroleert de interactie § 3. Le centre de formation vérifie l'interaction
tussen de lesgever en de cursisten. Ook wordt entre le formateur et les participants. " vérifie
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 11
gecontroleerd of de lesgever hier tijdens de également que le formateur y accorde une
opleiding bijzondere aandacht aan besteedt. attention particulière durant la session de
formation.
```

### pc124-cao-2023-06-26-training-employment p-dfb4f4878b6e00b444138bc1 (cited by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 31. In afwijking van artikel 36 wordt de Article 31. Par dérogation à l'article 36,
attestatie van de aanwezigheid van de cursisten l'attestation de la présence des participants se fait
verricht door middel van de op sectoraal niveau au moyen du module de gestion développé au
ontwikkelde beheermodule Checkin@Learning. niveau sectoriel Checkin@Learning.
```

### pc124-cao-2023-06-26-training-employment p-17881dc80a0a02a7e6d4c7a5 (context by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 32. De digitale opleidingsmodules moeten Article 32. Les modules de formations digitales
door Constructiv worden erkend. Daartoe gaat devront être reconnus par Constructiv. A cette fin,
Constructiv na of het opleidingscentrum voldoet les services de Constructiv vérifient que le centre
aan de verschillende voorwaarden van deze de formation satisfait aux différentes conditions
collectieve arbeidsovereenkomst en aan de andere fixées dans cette convention collective ainsi qu'aux
kwaliteitseisen die in deze afdeling zijn vastgesteld. autres exigences de qualité requises dans le cadre
de cette section.
In zijn opleidingsaanbod voor de in artikel 1 van Dans son offre de formations à destination des
deze collectieve arbeidsovereenkomst bedoelde entreprises visées à l'article 1er de cette convention
ondernemingen vermeldt het opleidingscentrum dat collective, le centre de formation mentionne que
de door hem georganiseerde digitale opleidingen les formations digitales qu'il organise sont
erkend zijn door Constructiv. reconnues par Constructiv.
```

### pc124-cao-2023-06-26-training-employment p-dac5eb6c15a6c2c38837a111 (context by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 35. Een afzonderlijke collectieve Article 35. Une convention collective de travail
arbeidsovereenkomst regelt de procedureregels en distincte détermine les règles de procédure et les
de bijzondere voorwaarden voor de toepassing van modalités particulières d'application des régimes
de door dit hoofdstuk georganiseerde de formation organisés par ce chapitre.
opleidingsstelsels.
```

### pc124-cao-2023-06-26-training-employment p-c4cef2d828418dbf6257b785 (cited by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 36. De effectieve deelname van de Article 36. La participation effective des ouvriers
arbeiders wordt door het bevoegde est attestée par le centre de formation compétent
opleidingscentrum bewezen of in geval van ou, en cas de formation dans l'entreprise, par une
opleiding in de onderneming, door een bij het autorité déterminée par le Comité de gestion prévu
Beheerscomité bedoeld in artikel 23 van de statuten à l'article 23 des statuts de Constructiv.
van Constructiv bepaalde instantie.
Afdeling 6. Bezoldiging van de opleidingsdagen Section 6. Rémunération des journées de
formation
```

### pc124-cao-2023-06-26-training-employment p-44f849a4699c3a027341e84f (context by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 37. De arbeider die betrokken is bij de Article 37. L'ouvrier concerné par l'application du
toepassing van de regeling van de régime de la formation en semaine a droit, à
weekdagopleiding heeft, ten laste van zijn charge de l'employeur, au paiement de sa
werkgever, recht op de betaling van zijn normale rémunération normale pour les heures de
loon voor de uren opleiding die in toepassing van formation dispensées en application de ce régime.
deze regelingen worden verstrekt.
Afdeling 7. Sectorale tussenkomst in de kosten Section 7. Intervention sectorielle dans les
van weekdagopleidingen coats de la formation en semaine
```

