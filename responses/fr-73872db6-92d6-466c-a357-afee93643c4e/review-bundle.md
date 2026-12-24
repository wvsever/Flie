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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 }
]
```

## lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242

- inputSha256: `6e3349592fa46e8a57abb3d373b7e1a9108fc5924cff2292040706764e18ac86`
- dependencyDigests: `{}`
- passages: nar-cao-164-bicycle/p-34540cdb280ebc7f5f541afe (context), nar-cao-164-bicycle/p-ffe2c51b5c491b7cce8845f8 (cited), nar-cao-164-bicycle/p-8a95016d53f20fa502db7476 (context), nar-cao-164-bicycle/p-5c73d2d0a401325fbb23764e (cited), nar-cao-164-bicycle/p-94f933bd24bac775d61a25be (cited), nar-cao-164-bicycle/p-dfb8e7d7d4c0d47a691f208f (context), nar-cao-164-bicycle/p-a18fc40941859168a257ac1b (cited), nar-cao-164-bicycle/p-dbc2d4f4cd65052ff1ba1273 (context), nar-cao-table-2026-04/p-482137d899c15f3fdcd0e7d8 (context), nar-cao-table-2026-04/p-5cfe90c14dd0bc08166ad85e (cited), nar-cao-table-2026-04/p-af8b63a82e21d27574bbec81 (cited), nar-cao-table-2026-04/p-64ea0d627b2b73178a3740d5 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242","kind":"obligation","title":"NAR collective agreement no. 164 arts. 7-8: allowance paid with the usual pay period; employee signs a declaration on honour of kilometres and days cycled per month; employer sets frequency and controls","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-164-bicycle","passageId":"p-ffe2c51b5c491b7cce8845f8","quote":"De tegemoetkoming van de werkgever wordt gestort ter gelegen-"},{"id":"e2","sourceId":"nar-cao-164-bicycle","passageId":"p-ffe2c51b5c491b7cce8845f8","quote":"heid van de betaalperiode die in de onderneming gebruikelijk is."},{"id":"e3","sourceId":"nar-cao-164-bicycle","passageId":"p-5c73d2d0a401325fbb23764e","quote":"nemer een verklaring op erewoord in te vullen en te ondertekenen waarin hij het aantal"},{"id":"e4","sourceId":"nar-cao-164-bicycle","passageId":"p-5c73d2d0a401325fbb23764e","quote":"kilometers vermeldt dat hij met de fiets aflegt tussen zijn woonplaats en de plaats van"},{"id":"e5","sourceId":"nar-cao-164-bicycle","passageId":"p-5c73d2d0a401325fbb23764e","quote":"tewerkstelling, evenals het betrokken aantal dagen in die maand."},{"id":"e6","sourceId":"nar-cao-164-bicycle","passageId":"p-94f933bd24bac775d61a25be","quote":"§ 2. De frequentie van de verklaring en de modaliteiten voor de controle van de in die ver-"},{"id":"e7","sourceId":"nar-cao-164-bicycle","passageId":"p-94f933bd24bac775d61a25be","quote":"klaring vermelde gegevens moeten door de werkgever worden vastgesteld."},{"id":"e8","sourceId":"nar-cao-164-bicycle","passageId":"p-a18fc40941859168a257ac1b","quote":"Ze treedt in werking op 1 mei 2023."},{"id":"e9","sourceId":"nar-cao-164-bicycle","passageId":"p-a18fc40941859168a257ac1b","quote":"Ze treedt in werking op 1 mei 2023."},{"id":"e10","sourceId":"nar-cao-table-2026-04","passageId":"p-5cfe90c14dd0bc08166ad85e","quote":"164 24.01.2023 Cao betreffende de tegemoetkoming van de werkgever voor de 09.02.2023 Algemeen verbindend verklaard bij KB van 7"},{"id":"e11","sourceId":"nar-cao-table-2026-04","passageId":"p-af8b63a82e21d27574bbec81","quote":"verplaatsingen per fiets van de werknemer tussen zijn woonplaats april 2023 (BS van 19 mei 2023)"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employer paying the bicycle allowance and the employee claiming it.","evidenceIds":["e1","e3"]},"action":{"text":"The employee completes and signs a declaration on honour stating the kilometres cycled between home and workplace and the number of days in the month; the employer pays the allowance with the company's usual pay period.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The employer sets the frequency of the declaration and how its data are checked.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Paid at the usual pay period of the undertaking.","evidenceIds":["e1","e2"]},{"text":"General binding force: according to the National Labour Council table of agreements (April 2026; a list, not law) the agreement was made generally binding by the royal decree of 7 April 2023 (Belgian Official Gazette of 19 May 2023). Under art. 32 of the Act of 5 December 1968 such a decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so on those dates from 1 May 2023.","evidenceIds":["e9","e10","e11","e12","e13"]}],"limitations":["Research package rq-d4a20c2c26a20713a23372c75b6db4b7. Reading of the archived National Labour Council collective agreement no. 164 of 24 January 2023 (PDF). It is an interprofessional collective agreement, not legislation; the archived NAR table of agreements records a royal decree of 7 April 2023 (Gazette of 19 May 2023) making it generally binding (see timing). The decree itself is not archived and was not read.","PDF extraction splits sentences over lines with hyphenation; quotes are single extracted lines.","A Flie feature could at most collect the worker's monthly declaration (days and km) for the payroll provider; it must not infer cycling from location data.","Sector or company agreements with a specific bicycle allowance take precedence (art. 2, § 2); for PC 124, art. 6 of the travel agreement of 30 September 2019 (156421/CO/124) gives a bicycle allowance per km actually travelled that replaces the travel refund and the mobility allowance: EUR 0.24 in the 2019 text, until 31 August 2023; from 1 September 2023 the amount per km of art. 6 of agreement no. 164 (agreement of 26 June 2023, 181686/CO/124, art. 4, archived as pc124-travel-cao-binding-2024-09-01, passage p-c9161992e2d90cd627b15edb; royal decree of 1 September 2024, Gazette of 7 January 2025, so generally binding from 7 January 2024 under art. 32 of the Act of 5 December 1968); from 1 October 2026 EUR 0.32, or the amount of agreement no. 164 where that is higher (agreement of 5 February 2026, 198496/CO/124, arts. 4 and 6, archived as pc124-cao-2026-02-05-travel, passages p-06bbf511c15d67ac256e6d15, p-3de8125b7bcca19d74ec9788 and p-d8aa833bce7307c9268be136; no royal decree making it generally binding is archived). See lk-05d3cb71-2149-4869-a045-a379854792ff. No executable rule; Flie computes no pay. Empty collections do not imply absence.","The agreement is suppletive (art. 2, § 2 and its commentary): where a sector or company agreement grants a specific allowance for cycling to work, that agreement's conditions and amounts apply instead (lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99). Check the joint committee's own mobility agreement (for construction, PC 124) before applying these figures."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-05-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12

- inputSha256: `1df132a45107545950dcdd3e12ce338b17e1e2b8ebe940676110fb780ba722ed`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-1c9e5442543f368f5fad8425 (context), pc124-cao-2005-12-22-working-time/p-2e56c354bf1d27a5207b4c4c (cited), pc124-cao-2005-12-22-working-time/p-0d2f65d91e5ca0c669ef5122 (context), pc124-cao-2005-12-22-working-time/p-8ead7829c1b19643e692a34b (context), pc124-cao-2005-12-22-working-time/p-491c64f5ab751b917871e70c (cited), pc124-cao-2005-12-22-working-time/p-a20fc9ad7ae77bdaffa6e630 (cited), pc124-cao-2005-12-22-working-time/p-c48c7e928a9dda4ad258b6cb (context), pc124-cao-2005-12-22-working-time/p-14791ddea49229c8a78465ae (cited), pc124-cao-2005-12-22-working-time/p-1f79b9ef684a895991786326 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-7f91a79682ca0a0caf4dd2b9 (context), pc124-cao-2005-12-22-working-time/p-92827e4fef6b1243f03a6eb6 (cited), pc124-cao-2005-12-22-working-time/p-829c3af4cb3e2e90fe57dde8 (context), pc124-cao-2005-12-22-working-time/p-80a71aaa840cbd68dfb3dad1 (context), pc124-cao-2005-12-22-working-time/p-b86231c5b42aec4efa9d70cb (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (cited), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (cited), pc124-cao-2005-12-22-working-time/p-54991d22ac6b49efed965e34 (context), pc124-cao-2005-12-22-working-time/p-85e1ff983ebe350eaf48ef56 (cited), pc124-cao-2005-12-22-working-time/p-bd1c4091ef3c8f16ee1e6d27 (context), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-8e000a28c493bd99444e71f2 (context), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (cited), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12","kind":"threshold","title":"PC 124 working-time CAO 2005 arts. 29-30 (full-time workers): sector 10-hour-day regime — weekly time up to 10 hours more or less than 40, at most 2 hours a day more or less","actor":{"text":"Employer of a PC 124 undertaking that has joined the sector 10-hours-a-day regime under chapter 6, in respect of its full-time manual workers (arbeiders and arbeidsters) only: the agreement applies to the employers and the manual workers of the undertakings under the Joint Committee for the construction industry (art. 1), and its provisions apply only to those of them who are employed full time (art. 5), so the regime does not extend to its part-time workers or its white-collar staff.","evidenceIds":["e1","e2","e8","e18","e22","e23","e24"]},"action":{"text":"May adapt the 40-hour weekly working time (art. 8) of its full-time manual workers to production needs by increasing or decreasing it by at most 10 hours; the weekly credit is used Monday to Friday with at most 2 hours a day more or less than the daily working time in the work rules.","evidenceIds":["e2","e3","e4","e5","e6","e7","e18","e22","e23","e24"]},"conditions":[{"text":"Only after joining the sector regime (art. 35), which follows the chapter 6 procedure: the adhesion is for a period of one to two application periods of 12 months (art. 39), and the Restricted Committee of PC 124 decides on the requests for approval of the adhesion deeds and agreements (art. 44). The procedure itself is not covered by this record.","evidenceIds":["e8","e19","e20"]},{"text":"When the 40-hour average is kept through shorter schedules, the minimum daily working time is 6 hours (art. 32 § 1, context).","evidenceIds":["e9","e11"]},{"text":"The workers concerned by a regime of chapter 5 (which includes arts. 29-30) must be employed under an open-ended contract or a contract for a clearly defined work (art. 36).","evidenceIds":["e12","e13","e16"]},{"text":"During the application of such a regime the undertaking must commit itself to maintain its employment level during the application period (art. 38).","evidenceIds":["e14","e15","e17"]}],"timing":[{"text":"CAO in force 1 January 2006.","evidenceIds":["e10"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e25","e26","e27","e28","e29","e30","e31","e32","e33"]}],"quantities":[{"text":"Weekly time up to 10 hours more or less than the weekly working time; up to 2 hours a day more or less than the daily working time in the work rules; a daily minimum of 6 hours in shorter schedules. These are maxima, not fixed amounts.","evidenceIds":["e4","e7","e9"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Arts. 30 § 1 (in the same passage), 32 § 1 and 35 are cited; arts. 32 § 1 and 35 are context passages. Art. 30 § 2 keeps availability time (art. 4) unaffected; not covered. Evidence e11 quotes the French-language model adhesion act(s) annexed to the CAO (single-column pages), not the Dutch column.","Merged from lk-b56a2de0-16ba-4801-89d3-55f963a84f4c (posting-sheet guidance): the English sheet words the 10 hours and 2 hours as fixed increases or reductions, while the French and Dutch sheets and the agreement state both as maxima ('maximum 10 uur', 'maximaal 2 uur per dag'); the English wording is a translation looseness. The posting sheet (guidance, not law; Dutch version, section 4.4) reports the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006) for the CAO of 22 December 2005 (78810) and the royal decree of 25 December 2023 (Gazette of 23 January 2024) for the CAO of 26 June 2023 (181723); both decrees are archived (pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 and pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25) and confirm these dates; general binding force rests on them (for the CAO of 22 December 2005 see timing), not on the posting sheet.","Arts. 36 and 38 stand in chapter 6 (common provisions for the flexible work regimes) and apply expressly to 'een in hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde arbeidsregeling'; arts. 29-30 are in chapter 5 ('10 uren per dag', art. 29 quoting 'regeling van de 10 uren per dag'), so both are conditions recorded above. Not covered by this record: the rest of chapter 6 (art. 37 on guaranteed pay during incapacity, art. 39 on the adhesion period of one to two application periods, and arts. 40-47 on the adhesion procedure), and art. 30 § 2.","LR5 improvement 2026-12-10: the actor and action say that the regime concerns the full-time manual workers of PC 124 undertakings (arts. 1 and 5), the quantities are worded as maxima, and the accession condition names the adhesion period (art. 39) and the Restricted Committee's approval (art. 44); the rest of the adhesion procedure (arts. 40-47) is still not covered. The agreement is generally binding from 1 January 2006 (see timing)."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"Artikel 29. Door de toepassing van de sectorale"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"regeling van de 10 uren per dag mag de werkgever"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"de bij artikel 8 bedoelde wekelijkse arbeidsduur"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"door deze wekelijkse duur met maximum 10 uur te"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"verhogen of te verminderen."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"de loop van maandag tôt vrijdag, ten beloop van"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"maximaal 2 uur per dag meer of minder ten"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-491c64f5ab751b917871e70c","quote":"sectorale regeling is toegetreden volgens de"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-14791ddea49229c8a78465ae","quote":"korter zijn dan 6 uur"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-92827e4fef6b1243f03a6eb6","quote":"d'horaires de travail d'une durée inférieure (durée minimale par jour de 6"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"hoofdstuk 5 bedoelde arbeidsregeling, moeten"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"komst voor onbepaalde tijd of een arbeidsovereen-"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"Tijdens de toepassing van een in"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"dememing zich ertoe verbinden het tewerkstel-"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"komst voor een duidelijk omschreven werk."},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"lingspeil in de onderneming te behouden geduren-"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-85e1ff983ebe350eaf48ef56","quote":"van toepassing op de werkgevers en de arbeiders"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-27762598926a4a6086a1fe8e","quote":"die minimum 1 en maximum 2 toepassingsperio-"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b329a3d546e3e5d554a6434c","quote":"verlengd. Dit Comité beslist"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e29","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e30","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e33","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"relationships":[{"type":"MERGED_FROM","target":"lk-b56a2de0-16ba-4801-89d3-55f963a84f4c","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"The duplicate stated the 10 hours a week and 2 hours a day (Monday to Friday) regime of arts. 29-30 from the FPS Employment posting sheets (guidance); this record states it from the deposited agreement and also carries the accession condition (art. 35) and the daily minimum of 6 hours. The duplicate's remaining content (40-hour average kept by shorter schedules and/or paid rest days) is in lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e21"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 29, Art. 35, Art. 8, Art. 58, Art. 10, Art. 36, Art. 38, Art. 1, Art. 39, Art. 44, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2913503c-da2f-4fd6-bde1-13e67043a102

- inputSha256: `12a79bd270b73be7adac904ce99d367dae4a9c6d19212a3b2716bcb86b0a1fd1`
- dependencyDigests: `{}`
- passages: pc124-cao-2008-11-27-availability-time/p-e2083893f93c3b9109e1ac8c (context), pc124-cao-2008-11-27-availability-time/p-79a16e28f343ada90bb22891 (cited), pc124-cao-2008-11-27-availability-time/p-7228d4a50c7bcced532de935 (cited), pc124-cao-2008-11-27-availability-time/p-7e335bf68b084bf5b22fc796 (cited), pc124-cao-2014-06-12-working-time-organisation/p-119962e3159f3a08032b7d52 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (cited), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-828d324ceb43c91736ea514e (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-0a169506cffeeaf48dd9c3c5 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-61c1ead270085e8ff747f2e7 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-58498185e52e5058354349be (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-9900133db53b0fd50d9e2787 (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-1146530bd3a73ce732273b7b (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-aa353895127b5b22263e92bc (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-3c7f0fccacf6a5071dfa11bb (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-a2bb0f3293ed0cdf698b30d6 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-6b76761dc4d9830735bae680 (context), pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10/p-a4dd0e47ea7a6aaa62093b4c (cited), pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10/p-9b2699f68456855cb3380f8a (context), pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10/p-dc4ea1817e2226447f5f5c67 (cited), pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10/p-7e16d4b7406a41eb1f3910c1 (cited), pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10/p-96d6514ea9d18895aede8f82 (context), pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10/p-1c4175ace34b0f932aaaf301 (context), pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10/p-0acc9938bea341dba7a6d349 (cited), pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10/p-c373fe44880229554d4217e7 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2913503c-da2f-4fd6-bde1-13e67043a102","kind":"obligation","title":"PC 124 building-materials trade: foreseeable availability time for drivers and loaders on transport work needs joint-committee authorisation","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-79a16e28f343ada90bb22891","quote":"Article 2. Cette CCT fixe la procédure que les"},{"id":"e2","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-79a16e28f343ada90bb22891","quote":"ondememingen voor handel in bouwmaterialen entreprises du commerce de matériaux de"},{"id":"e3","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-79a16e28f343ada90bb22891","quote":"beschikbaarheidtijd op de arbeiders die als temps de disponibilité aux ouvriers occupés en tant"},{"id":"e4","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-79a16e28f343ada90bb22891","quote":"chauffeur of als aangestelde tewerkgesteld zijn que chauffeur ou préposé à des activités de"},{"id":"e5","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-7228d4a50c7bcced532de935","quote":"Article 3. L'introduction du temps de disponibilité"},{"id":"e6","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-7228d4a50c7bcced532de935","quote":"mits machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la"},{"id":"e7","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-7228d4a50c7bcced532de935","quote":"La demande d'autorisation doit être introduite"},{"id":"e8","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-7228d4a50c7bcced532de935","quote":"door toedoen van een werkgeversorganisatie die la Construction par l'entremise d'une organisation"},{"id":"e9","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-7228d4a50c7bcced532de935","quote":"onderneming rechtstreeks bij middel van een directement par l'entreprise intéressée, à l'aide"},{"id":"e10","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-7e335bf68b084bf5b22fc796","quote":"Elle entre en vigueur le 26 août 2008, date de"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-62e7e8e2ccfe2933185c0027","quote":"Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT"},{"id":"e12","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-0a169506cffeeaf48dd9c3c5","quote":"als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen voor handel in bouwmaterialen;"},{"id":"e13","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-0a169506cffeeaf48dd9c3c5","quote":"Onder aangestelde wordt verstaan het niet-rijdend personeel belast met het laden en lossen van de vrachtwagens."},{"id":"e14","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-61c1ead270085e8ff747f2e7","quote":"Voor de vaststelling van de arbeidsduur worden de wachttijden bij het laden of lossen, en de wachttijden tengevolge van rijverboden niet als arbeidstijd beschouwd."},{"id":"e15","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-61c1ead270085e8ff747f2e7","quote":"zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week."},{"id":"e16","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-58498185e52e5058354349be","quote":"Voor de vaststelling van de arbeidsduur van het niet-rijdend personeel aangesteld tot laden en lossen wordt de voorziene beschikbaarheidstijd"},{"id":"e17","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-58498185e52e5058354349be","quote":"zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week."},{"id":"e18","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-aa353895127b5b22263e92bc","quote":"Inwerkingtreding : 14 augustus 2009"},{"id":"e19","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-a2bb0f3293ed0cdf698b30d6","quote":"Het koninklijk besluit van 12 augustus 2008 betreffende de arbeidsduur"},{"id":"e20","sourceId":"pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10","passageId":"p-a4dd0e47ea7a6aaa62093b4c","quote":"BELGISCH STAATSBLAD — 18.10.2010 — MONITEUR BELGE"},{"id":"e21","sourceId":"pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10","passageId":"p-a4dd0e47ea7a6aaa62093b4c","quote":"10 SEPTEMBER 2010. — Koninklijk besluit waarbij algemeen"},{"id":"e22","sourceId":"pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10","passageId":"p-dc4ea1817e2226447f5f5c67","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e23","sourceId":"pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10","passageId":"p-dc4ea1817e2226447f5f5c67","quote":"overgenomen collectieve arbeidsovereenkomst van 27 november 2008,"},{"id":"e24","sourceId":"pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10","passageId":"p-7e16d4b7406a41eb1f3910c1","quote":"geregistreerd op 17 maart 2009 onder het nummer 91407/CO/124)"},{"id":"e25","sourceId":"pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10","passageId":"p-0acc9938bea341dba7a6d349","quote":"Zij treedt in werking op 26 augustus 2008, de datum van publicatie in"},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."}],"actor":{"text":"PC 124 employers in the building-materials trade, for blue-collar workers employed as drivers or as 'aangestelde' / 'préposé' on transport work; the royal decree of 12 July 2009 (art. 1, context) defines 'aangestelde' for its own purposes as non-driving staff who load and unload the lorries.","evidenceIds":["e1","e2","e3","e4","e12","e13"]},"action":{"text":"May introduce foreseeable availability time for these workers only with the authorisation of the PC 124 joint committee; the request is filed with the joint-committee president through a signatory employer organisation or directly by the company, on a special form.","evidenceIds":["e5","e6","e7","e8","e9"]},"timing":[{"text":"The 2008 agreement took effect on 26 August 2008 (publication date of the royal decree of 12 August 2008); the 2014 working-time agreement replaced that reference with the royal decree of 12 July 2009.","evidenceIds":["e10","e11"]},{"text":"General binding force: the agreement (91407/CO/124) was made generally binding by the royal decree of 10 September 2010 (Belgian Official Gazette of 18 October 2010), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement took effect on 26 August 2008, more than a year before 18 October 2010, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) only from 18 October 2009. Before that date it bound the signatory organisations and the employers that are members of them (art. 19). Other PC 124 employers could be bound in that period only under art. 26, for clauses on individual employment relations, which leaves room for a written clause to the contrary in the individual contract and applies from fifteen days after the publication of the notice of deposit; that notice is not archived, so their position in that period is unknown.","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30","e31"]},{"text":"The royal decree of 12 July 2009 entered into force on 14 August 2009, the day of its publication, and repeals the royal decree of 12 August 2008 (art. 5).","evidenceIds":["e18","e19"]}],"quantities":[{"text":"Under the royal decree of 12 July 2009 (context): waiting times while loading or unloading and waiting times caused by driving bans do not count as working time; for drivers covered by its art. 1, 1° and 2° (including transport in the building-materials trade) this foreseen availability time is limited to two hours a day, with at most ten hours a week (art. 2). For non-driving loading and unloading staff in the building-materials trade (art. 1, 2°), foreseen availability time during which no work can be done for lack of vehicles or goods does not count as working time, with the same limit of two hours a day and ten hours a week (art. 3).","evidenceIds":["e14","e15","e16","e17"]}],"limitations":["Research package rq-a41ec9f3b7d94d39d6b1366aec672468. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 27 November 2008 (91407/CO/124) on foreseeable availability time, replacing the CAO of 5 July 2001 on waiting time; indefinite duration. It was made generally binding by the royal decree of 10 September 2010 (Belgian Official Gazette of 18 October 2010), archived as pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10, with effect from 18 October 2009 (see timing).","The underlying royal decree of 12 July 2009 on working time in certain PC 124 companies is archived (source pc124-drivers-working-time-royal-decree-2009-07-12, Justel) and cited as context (arts. 1, 2, 3 and 5; see actor, quantities and timing). It does not say how availability time is paid; that was not verified. Its lower limits for the ready-mixed-concrete trade (art. 1, 3°: one hour a day, five a week) are outside this proposition. The repealed decree of 12 August 2008 is not archived.","The authorisation form, and whether authorisations are still granted, were not verified. Possible relevance to Flie: time records may need to distinguish authorised availability time from working time; this was not verified.","LR5 improvement 2026-12-11: replaced the stale note that the royal decree was not archived with its archived text and limits (two hours a day, ten hours a week), and named loaders ('aangestelde') with drivers in the title and actor, as art. 2 of the agreement does.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."]}
```

## lk-5309b0e4-be5c-462b-ac73-1713538c8623

- inputSha256: `1a2a2ac8a7f1f3a26068e21cae3af302d936eb52674a3e50f76358f7789b8335`
- dependencyDigests: `{}`
- passages: pc124-barema-a-2026-02-01/p-5293f9767862e09d18246b3f (cited), pc124-barema-a-2026-02-01/p-1bf76ba01393078b0c34828f (context), pc124-barema-a-2026-02-01/p-7182b9587c0d1a74a9359b8f (cited), pc124-barema-a-2026-02-01/p-124264878b46b04bf235a62c (context), pc124-barema-a-2026-02-01/p-f6262d52a22b583cbce2914a (context), pc124-barema-a-2026-02-01/p-8f4aa5205636d91580a29c37 (cited), pc124-barema-a-2026-02-01/p-a6bfd2542f1edef55c035ef0 (context), pc124-barema-a-2026-02-01/p-7cba584290d00054aef05195 (context), pc124-barema-a-2026-02-01/p-eb7e786bb257c8101225f889 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-07202676326dc00d245a7580 (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (context), pc124-travel-cao-2019-binding-2020-09-06/p-954001785c527da755c820e5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-d7f0a0db5d684e3ca911dec5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5309b0e4-be5c-462b-ac73-1713538c8623","kind":"financial","title":"PC 124 travel-cost scale A (train) from 1 February 2026: weekly commuting amount and daily mobility allowance of EUR 0.0870 per km from 5 km","actor":{"text":"PC 124 employer of manual workers who commute by train (scale A).","evidenceIds":["e2","e10"]},"action":{"text":"Scale A gives, per distance in km as shown on the train card or on the NMBS website (arts. 4 and 5 § 2 of the travel CAO of 30 September 2019), a weekly amount for daily travel (\"Déplacement quotidien – Montant hebdomadaire\") and a daily mobility allowance (\"Indemnité de mobilité – Montant journalier\").","evidenceIds":["e3","e4","e11","e12"]},"conditions":[{"text":"The table gives no mobility allowance amount for 1 to 4 km; the daily mobility allowance column starts at 5 km.","evidenceIds":["e5"]}],"timing":[{"text":"Scales valid from 1 February 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Weekly amount examples: 1-3 km EUR 14.30; 4 km EUR 15.50; 5 km EUR 16.80; 10 km EUR 22.20; 40 km EUR 53.00; 90 km EUR 85.00; 150 km EUR 123.00.","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"Daily mobility allowance examples: 5 km EUR 0.4350; 10 km EUR 0.8700; 40 km EUR 3.4800; 90 km EUR 7.8300; 150 km EUR 13.0500 — each equal to EUR 0.0870 times the km in the rows checked (arithmetic by the researcher, not stated in the source).","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["Research package rq-ae4b8ab095472822ecbd12198e017282 (4 passages, all read; rows 1-11, 32-44, 85-97 and 134-150 are in the assigned passages; the other rows were not individually checked). The source is a copy published by a signatory union (ABVV Algemene Centrale), authority SECONDARY; the underlying deposit and any royal decree making the scales binding are not in this source. The source page states the scales are issued under the PC 124 travel CAO of 30 September 2019 (made generally binding by the royal decree of 6 September 2020, Gazette of 7 October 2020, archived as source pc124-travel-cao-2019-binding-2020-09-06); conditions for entitlement (who receives which allowance, driver categories, 10 km rules, mode of transport) are in that CAO, not in the table.","Table geometry checked against pdftotext -layout output of the archived PDF: column 1 distance in km, column 2 weekly amount, column 3 daily mobility allowance; rows 1-4 have no third value. The table ends at 150 km. Art. 5, § 2, of the travel CAO of 30 September 2019 (archived in the binding royal decree, source pc124-travel-cao-2019-binding-2020-09-06, passage p-954001785c527da755c820e5) sets the train mobility allowance at EUR 0.0870 times the kilometres shown on the train card or the NMBS website, and art. 5, § 1, makes it due only where the actual total daily distance is at least 10 km, which would fit the column starting at 5 km if the distance is one-way (an inference, not stated in the source); the amending CAOs of 26 June 2023 (pc124-cao-2023-06-26-travel: art. 5, § 4, art. 6 and art. 10) and 5 February 2026 (pc124-cao-2026-02-05-travel: arts. 1, 6 and 10) do not change these paragraphs or art. 4. Arts. 3 and 4 of the travel CAO define the scale A distance as the number of kilometres shown on the train card or on the NMBS website; neither the CAO nor the table says in so many words whether that is the one-way distance. How the weekly amount relates to the actual train-ticket price (e.g. a percentage of the season ticket) is not stated in the table and was not verified.","Amounts are a secondary-source copy valid from 1 February 2026; later indexation (the scales are periodically adjusted) was not verified. Flie computes no pay and must not use these figures as current rates without the company's confirmation. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"NIEUWE BAREMAS GELDIG VANAF 1 FEBRUARI 2026"},{"id":"e2","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"BAREMA A: ARBEIDERS DIE ZICH VERPLAATSEN PER TREIN"},{"id":"e3","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"Distance en km Déplacement quotidien Indemnité de mobilité"},{"id":"e4","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"Montant hebdomadaire Montant journalier"},{"id":"e5","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"1 14,30\n2 14,30\n3 14,30\n4 15,50\n5 16,80 0,4350"},{"id":"e6","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"10 22,20 0,8700"},{"id":"e7","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-7182b9587c0d1a74a9359b8f","quote":"40 53,00 3,4800"},{"id":"e8","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-8f4aa5205636d91580a29c37","quote":"90 85,00 7,8300"},{"id":"e9","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-eb7e786bb257c8101225f889","quote":"150 123,00 13,0500"},{"id":"e10","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-7182b9587c0d1a74a9359b8f","quote":"CONSTRUCTION/BOUW - CP/PC 124"},{"id":"e11","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-85a59317d3973ab6969be3e4","quote":"Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart of op de website van de NMBS."},{"id":"e12","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-954001785c527da755c820e5","quote":"is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS."}]}
```

## lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09

- inputSha256: `18fb624ee76beb7d1ae1cfac3906f92a9dc229f6e21bd5431723a571e8242b01`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (context), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (cited), pc124-cao-2005-12-22-working-time/p-a3dc2c4bcb7313d4faed831d (context), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (context), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (cited), pc124-cao-2005-12-22-working-time/p-13557efdf521117ee6a05f38 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09","kind":"deadline","title":"PC 124 working-time CAO 2005 arts. 45-46: restricted committee decides within 6 (+2) weeks; employer informed within 8 days; silence means approval","actor":{"text":"Employer that submitted an adhesion act or collective adhesion agreement to the PC 124 restricted committee; the chair of the joint committee.","evidenceIds":["e1","e6"]},"action":{"text":"The chair informs the employer of the restricted committee's decision within 8 days. Without a decision within the art. 45 period the adhesion is deemed approved; after a reasoned refusal within that period it cannot be regarded as made under this CAO.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"timing":[{"text":"The committee decides unanimously within six weeks from receipt of the complete file by the chair, extendable by two weeks on a member's reasoned request (art. 45, context).","evidenceIds":["e10","e11","e12"]},{"text":"CAO in force 1 January 2006.","evidenceIds":["e13"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"8 days; 6 weeks, plus 2 weeks if extended.","evidenceIds":["e2","e11","e12"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Art. 45 (e10-e12) is a context passage; the CAO of 12 June 2014 does not amend arts. 45-46: its own arts. 10-11 set an identically worded approval procedure (six weeks, plus two; notice within 8 days; silence means approval) for adhesions under that 2014 CAO (raising the art. 26bis limits), before the same restricted committee of art. 44 of the 2005 CAO. Flie should treat a sector regime as applicable only from the date the company records, not infer approval."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"Artikel 46. De Voorzitter van het Paritair comité"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"brengt de werkgever binnen 8 dagen op de hoogte"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"van de beslissing van het beperkt comité."},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"Indien binnen de in artikel 45 bedoelde termijn"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"geen beslissing wordt genomen, wordt de toetre-"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"dingsovereenkomst of -akte als goedgekeurd be-"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"In geval van een gemotiveerde weigering tôt goed-"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"kan de toetredingsovereenkomst of -akte niet wor-"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"den beschouwd als opgesteld in uitvoering van"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"van de aanwezige leden, binnen een termijn van"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"zes weken vanaf de datum waarop de Voorzitter"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"zes weken met twee weken worden verlengd. De"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e14"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 46, Art. 45, Art. 58."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-78b32839-97d6-4c50-be07-5c8e21325ea1

- inputSha256: `61688d8352f493bb02b554e8b768a4247dbf7404c1fe239c0601c0a4059a877e`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-b86231c5b42aec4efa9d70cb (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (cited), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78b32839-97d6-4c50-be07-5c8e21325ea1","kind":"obligation","title":"PC 124 working-time CAO 2005 art. 38: the undertaking maintains its employment level while applying the flexible-week or 10-hour regime","actor":{"text":"PC 124 undertaking applying the sector flexible week or the 10-hours-a-day regime.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must undertake to maintain the level of employment in the undertaking during the application period.","evidenceIds":["e4","e5","e6"]},"timing":[{"text":"During the application period; CAO in force 1 January 2006.","evidenceIds":["e6","e7"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e17"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","\"Employment level\" (tewerkstellingspeil) is not defined in the passage, nor the reference date or sanction; the model adhesion forms repeat this commitment."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"Artikel 38. Tijdens de toepassing van een in"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"arbeidsregeling, moet de in artikel 1 bedoelde on-"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"dememing zich ertoe verbinden het tewerkstel-"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"lingspeil in de onderneming te behouden geduren-"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"de de toepassingsperiode."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 38, Art. 58."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-80e0eba0-01d0-41d6-871e-47eb74b488ea

- inputSha256: `827b0db964200ad348be9546719da437350c9b5921d7f29133faaadc0bee9ec6`
- dependencyDigests: `{}`
- passages: nar-cao-98-binding-royal-decree-2009-06-28/p-5195610e57855aa4aa3f4587 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-b89479c0846d006c68adc35c (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-645a626208329011953d9970 (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-ca01f3724b1f31c26668eb19 (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-09e8d20d1e90c7302fe01e7d (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-390c85ab44cfae2b887dd1b0 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-9967b8fb2f8602d2ba767ce0 (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-0ba72f00b8fe57a147ab554b (context), nar-cao-98bis-binding-royal-decree/p-e3d9287a0b6471a1e66c35aa (context), nar-cao-98bis-binding-royal-decree/p-7a34097b7b3ca0860d51fd29 (cited), nar-cao-98bis-binding-royal-decree/p-c645a61b5706043d231463a8 (cited), nar-cao-98bis-binding-royal-decree/p-931175570bd6c4dd2ebc1dda (context), nar-cao-98bis-binding-royal-decree/p-0325a09598a7521f177c334c (context), nar-cao-98bis-binding-royal-decree/p-8f064015c3def3e5ce308fdd (cited), nar-cao-98bis-binding-royal-decree/p-76449a3798067eaa40976d30 (context), nar-cao-98bis-binding-royal-decree/p-a223af9fdb541f796edc7bd8 (context), nar-cao-98bis-binding-royal-decree/p-43b41a0812ed56aa7fc19e24 (cited), nar-cao-98bis-binding-royal-decree/p-cfff90b2af1812ffddc76f8f (context), nar-cao-98-eco-cheques-coordinated/p-68455a30b6bdfe91ebc317c1 (context), nar-cao-98-eco-cheques-coordinated/p-a01a0aaed1e574c4e1986115 (cited), nar-cao-98-eco-cheques-coordinated/p-361107f8289966be5798355a (context), nar-cao-98-eco-cheques-coordinated/p-cc293823a1f946e1ed1a76ab (cited), nar-cao-98-eco-cheques-coordinated/p-d25e2e943f07592df04ef24c (context), nar-cao-98-binding-royal-decree-2009-06-28/p-c2a2fac6a61a2609eb50fb84 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-80e0eba0-01d0-41d6-871e-47eb74b488ea","kind":"obligation","title":"National CAO no. 98 art. 6 (generally binding; as amended by 98bis for eco-cheques issued from 1 January 2011): for workers who join or leave during the calendar year or change staff category, the employer calculates the eco-cheques owed at least pro rata of the periods employed (§ 1, § 2); where the contract is suspended, the calculation takes into account at least the paid days, the holiday-suspension days, maternity leave days and incapacity days covered by guaranteed-pay allowances under CAO 12bis or 13bis (§ 3)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-b89479c0846d006c68adc35c","quote":"gebeurt de berekening van het aantal aan hen toe te kennen eco-cheques op zijn minst pro rata temporis van de periodes gedurende welke zij op basis van een arbeidsovereenkomst bij die werkgever waren tewerkgesteld tijdens het betreffende kalenderjaar."},{"id":"e2","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-645a626208329011953d9970","quote":"De in § 1 van dit artikel vastgestelde regel geldt ook bij een verandering van personeelscategorie."},{"id":"e3","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-ca01f3724b1f31c26668eb19","quote":"In geval van schorsing van de arbeidsovereenkomst tijdens het betreffende kalenderjaar gebeurt de berekening van het aantal toe te kennen eco-cheques op zijn minst rekening houdend met het aantal dagen waarvoor de betrokken werknemers loon of vakantiegeld hebben gekregen."},{"id":"e4","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-ca01f3724b1f31c26668eb19","quote":"de dagen moederschapsverlof als bedoeld in artikel 39 van de arbeidswet van 16 maart 1971;"},{"id":"e5","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-ca01f3724b1f31c26668eb19","quote":"de dagen arbeidsongeschiktheid gedekt door een vergoeding die wordt toegekend overeenkomstig de collectieve arbeidsovereenkomst nr. 12bis van 26 februari 1979"},{"id":"e6","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-ca01f3724b1f31c26668eb19","quote":"de dagen arbeidsongeschiktheid gedekt door een vergoeding die wordt toegekend overeenkomstig de collectieve arbeidsovereenkomst nr. 13bis van 26 februari 1979"},{"id":"e7","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-9967b8fb2f8602d2ba767ce0","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009"},{"id":"e8","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-7a34097b7b3ca0860d51fd29","quote":"De gewone inactiviteitsdagen vormen geen onderbreking van de in de vorige alinea bedoelde periodes voor zover ze tussen twee van die periodes liggen. Die dagen moeten in aanmerking worden genomen voor de vaststelling van de duur van de tewerkstellingsperiode."},{"id":"e9","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-c645a61b5706043d231463a8","quote":"worden de woorden \"of vakantiegeld\" opgeheven en wordt de zin verder aangevuld als volgt : \"of het aantal dagen tijdens welke de uitvoering van de arbeidsovereenkomst is geschorst ingevolge artikel 28, 1"},{"id":"e10","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-c645a61b5706043d231463a8","quote":"worden geacht de periodes te omvatten die gedekt zijn door een jeugdvakantie-uitkering of een seniorvakantie-uitkering."},{"id":"e11","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-8f064015c3def3e5ce308fdd","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010"},{"id":"e12","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-43b41a0812ed56aa7fc19e24","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011, met uitzondering van de artikelen 2 en 3, die van toepassing zijn op de ecocheques die vanaf 1 januari 2011 worden afgegeven."},{"id":"e13","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-a01a0aaed1e574c4e1986115","quote":"pro rata temporis van de periodes gedurende welke zij op basis van een arbeidsovereenkomst bij die werkgever"},{"id":"e14","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-cc293823a1f946e1ed1a76ab","quote":"betrokken werknemers loon hebben gekregen [of het aantal dagen tijdens welke de uitvoering van de arbeids-"},{"id":"e15","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-09e8d20d1e90c7302fe01e7d","quote":"Zij treedt in werking op dezelfde dag als de bepalingen van het koninklijk besluit tot invoeging van een artikel 19quater"}],"actor":{"text":"The employer that grants eco-cheques, for its workers under an employment contract.","evidenceIds":["e1","e7"]},"action":{"text":"Calculates the number of eco-cheques due at least pro rata temporis of the periods during which the worker was employed under an employment contract with that employer in the calendar year concerned.","evidenceIds":["e1","e7","e13"]},"conditions":[{"text":"Applies to workers who entered or left the employer's service during the calendar year, and equally on a change of staff category (e.g. from blue-collar to white-collar).","evidenceIds":["e1","e2"]},{"text":"Ordinary inactivity days lying between two periods of employment do not interrupt them and count towards the length of the employment period (inserted by 98bis, art. 2).","evidenceIds":["e8","e11"]},{"text":"If the contract is suspended during the calendar year, the calculation takes into account at least the days for which the worker received pay or the days of suspension under art. 28, 1°, of the Act of 3 July 1978 (holidays; per the commentary this includes periods covered by a youth or senior holiday allowance). 98bis removed the original words 'or holiday pay' (of vakantiegeld). The coordinated text has the amended wording.","evidenceIds":["e3","e9","e10","e11","e14"]},{"text":"Assimilated to paid days: maternity leave days under art. 39 of the Labour Act of 16 March 1971, and incapacity days covered by an allowance under national CAOs no. 12bis (blue-collar) and 13bis (certain white-collar workers), i.e. guaranteed pay in case of incapacity (the cited text does not limit this to sickness).","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"Original rule in force with art. 19quater of the RSZ royal decree (CAO 98 made generally binding by royal decree of 28 June 2009); the 98bis changes to art. 6 apply to eco-cheques issued from 1 January 2011 (royal decree of 24 March 2011).","evidenceIds":["e7","e15","e11","e12"]}],"limitations":["Sources: Gazette annex of the 2009 binding decree (nar-cao-98-binding-royal-decree-2009-06-28; the annex numbers this article 8, the NAR text art. 6, see lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13), the 98bis binding decree with its annex (nar-cao-98bis-binding-royal-decree) and the NAR coordinated text up to 98/11 (nar-cao-98-eco-cheques-coordinated). Art. 6 was not changed by 98ter to 98/12, which only replaced the list. Read 9 December 2026.","'Op zijn minst' (at least): the rule is a floor; a sector or company agreement may be more favourable. CAO 98 does not say who is entitled to eco-cheques, their amount, the reference period, the date of grant or a part-time rule; those follow from the sector or company agreement or the written individual agreement required by art. 19quater of the RSZ royal decree (lk-d3b40283-fe16-4362-945e-4a141fbf269f). For employers bound by agreement 199088/CO/124 of 19 March 2026, the PC 124 sector eco-cheques for manual workers ended on 31 March 2026: a last grant was due in May 2026 for 1 April 2025 to 31 March 2026 and no rights accrue from 1 April 2026, meal vouchers taking their place (agreements 199088 and 200904; lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa, lk-ed9c1317-4a97-4e9a-b129-df522db1d617); for other PC 124 employers the end is unknown, because the agreement of 26 June 2023 (181687/CO/124) is generally binding by royal decree of 12 September 2024 and no repeal of that decree is archived. A company agreement in construction may still grant them. White-collar staff of construction companies under PC 200 keep, as far as the archive shows, the PC 200 sector eco-cheques (agreement of 9 June 2016: June-to-May reference period, paid in June, pro rata for an incomplete period; lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628).","The Gazette annex and the coordinated text use U+FFFD or '°' for the degree sign in 'artikel 28, 1°'; quotes stop before it.","For Flie: Flie does not calculate eco-cheques. Contract start and end dates and approved absence types in Flie could serve as input for a payroll provider's pro rata calculation, but the classification of absence days (paid, suspended under art. 28, 1°, assimilated) belongs to payroll. Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The statement that the original rule entered into force together with art. 19quater rests on art. 9 of the annexed agreement (evidence e15); art. 6 holds three calculation bases (§ 1 entry and exit, § 2 change of category, § 3 suspension) with one actor and one consequence, so the record is kept as one proposition."]}
```

## lk-883c1b44-21a8-4a67-810e-20df01428899

- inputSha256: `3c9bd440d39958f851a460a057f5723396068511a543f97d65c0834f634f925b`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-c0f2017e5c781754fcb167da (context), pc124-cao-2005-12-22-working-time/p-61f2e0d234069b6ac9b02bf4 (cited), pc124-cao-2005-12-22-working-time/p-b153d12455d58d2ada9e42d9 (context), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (context), pc124-cao-2005-12-22-working-time/p-ea9a12fc8486400494fa0966 (cited), pc124-cao-2005-12-22-working-time/p-e01ff46dd78e982d372cd5bf (context), pc124-cao-2005-12-22-working-time/p-54991d22ac6b49efed965e34 (context), pc124-cao-2005-12-22-working-time/p-85e1ff983ebe350eaf48ef56 (cited), pc124-cao-2005-12-22-working-time/p-bd1c4091ef3c8f16ee1e6d27 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-883c1b44-21a8-4a67-810e-20df01428899","kind":"obligation","title":"PC 124 working-time CAO 2005 art. 11 (full-time workers): hours worked under art. 7 of RD no. 213 shown separately on the pay slip (CAO written for the pre-2008 text of art. 7)","actor":{"text":"Employer of full-time PC 124 manual workers (CAO art. 5) for hours worked under art. 7 of royal decree no. 213 of 26 September 1983. The CAO (art. 9) reads art. 7 as allowing the daily working time to be set at 9 hours; that is art. 7 as it stood when the CAO was made. Art. 7 was replaced from 26 June 2008 and, as in force, allows the art. 19 Labour Act limits to be exceeded by up to 180 hours per calendar year during the summer or a period of intense activity, at most 1h30 a day (wording in force from 20 January 2022), at normal pay.","evidenceIds":["e1","e2","e6","e7","e17","e9","e10","e11","e16"]},"action":{"text":"Must enter the hours worked under that provision separately on the pay statement (loonafrekening).","evidenceIds":["e3","e4"]},"conditions":[{"text":"Art. 7 § 1 of royal decree no. 213 as in force: the worker chooses compensatory rest or a 20% supplement per extra hour; for the first 130 hours the employer needs the prior agreement of the majority of the union delegation, or informs the joint committee chair where there is no delegation (since 20 May 2010).","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"On the pay statement of the pay period in which the hours were worked; CAO in force 1 January 2006.","evidenceIds":["e4","e5","e8"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27","e28"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Which hours count as \"worked under art. 7 RD 213\" is not defined in the passage. For Flie: time records may need to keep such hours identifiable for the payroll file; Flie does not produce the pay slip.","LR5 improvement 2026-12-11: currency. Art. 7 of royal decree no. 213 was replaced by the Act of 8 June 2008, art. 63, in force 26 June 2008 (e9), and amended by the Acts of 28 April 2010 (in force 20 May 2010, e14), 23 April 2015 (Saturday regime) and 12 December 2021 (in force 20 January 2022, e16). As in force it allows the art. 19 Labour Act limits to be exceeded by 180 hours per calendar year during the summer or a period of intense activity (e10), at most 1h30 a day, paid at the normal wage (e11), with compensatory rest or a 20% supplement per extra hour at the worker's choice (e12); for the first 130 hours the employer needs the prior agreement of the majority of the union delegation, and without a delegation the chair of the joint committee is informed (e13); see lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e. The CAO's 9-hour wording (art. 9, e6) refers to the earlier text of art. 7, which is not archived. Read as written, art. 11 covers the hours worked under art. 7; applied today that means the hours under the art. 7 regime as in force, but how the CAO's arts. 9-11 fit the replaced art. 7 is not settled by the archived texts. Removed the earlier guess (\"hours beyond 8 a day in the 9-hour regime\").","LR5 improvement 2026-12-11: scope. Art. 5 of the CAO (e17) makes its provisions apply only to the art. 1 workers employed full time (\"werknemers die voltijds zijn tewerkgesteld\"); part-time workers fall outside this CAO rule.","LR5 improvement 2026-12-11: the archived FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-nl, guidance only, last changed 13 October 2026, section 4.4, passage p-1f1f4f0674cc2537d0a4b3e0) lists the CAO of 22 December 2005 (78810) with a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006) and the amending CAO of 26 June 2023 (181723) with a royal decree of 25 December 2023 (Gazette 23 January 2024). Both royal decrees are archived (pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 and pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25) and confirm these dates; the general binding force of the CAO of 22 December 2005 rests on the first (see timing), not on the posting sheet, which is guidance."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-61f2e0d234069b6ac9b02bf4","quote":"Artikel 11. De in toepassing van artikel 7 van het"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-61f2e0d234069b6ac9b02bf4","quote":"KB nr. 213 van 26 september 1983 gepresteerde"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-61f2e0d234069b6ac9b02bf4","quote":"uren moeten afzonderlijk worden ingeschreven op"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-61f2e0d234069b6ac9b02bf4","quote":"de loonafrekening van de betaalperiode tijdens"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-61f2e0d234069b6ac9b02bf4","quote":"welke zij werden gepresteerd."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ea9a12fc8486400494fa0966","quote":"gelijkse arbeidsduur worden vastgesteld op 9 uren."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-85e1ff983ebe350eaf48ef56","quote":"van toepassing op de werkgevers en de arbeiders"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e9","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008>"},{"id":"e10","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit"},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"per dag]3, bezoldigd tegen het normale loon."},{"id":"e12","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden."},{"id":"e13","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair"},{"id":"e14","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>"},{"id":"e16","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e18","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-20","evidenceIds":["e18","e19"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 11, Art. 9, Art. 1, Art. 58, Art. 5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-88bfb069-9fc6-4654-89cf-681963ecfae8

- inputSha256: `28eaa211020e02b99694723382cbc8d6624071407f8fabac26712e962e62cbc8`
- dependencyDigests: `{}`
- passages: limosa-rsvz-construction/p-c41a43178fc2395faf43920f (context), limosa-rsvz-construction/p-53842c8bcdb0f7bdad3c42a4 (cited), limosa-rsvz-construction/p-cd6b4a2a1c64ba2b4b311d32 (cited), limosa-rsvz-construction/p-a84955b8042414a50b59d682 (cited), limosa-rsvz-construction/p-323a791b6bcaf57be3bb7829 (context), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (cited), limosa-royal-decree-2007-03-20/p-92e2747bcaa214842902fd28 (cited), limosa-royal-decree-2007-03-20/p-b0ee9b76d7ce79af5da1b7fa (cited), limosa-royal-decree-2007-03-20/p-15e0a93c2735a945a8df770a (context), programme-act-2006-12-27/p-ae098b2f87ecc456bec4bbb1 (context), programme-act-2006-12-27/p-32fb0c4d6e5f9900838228e4 (cited), programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (context), vat-royal-decree-1-1992/p-2100b2b27bd83043d5e82ec8 (context), vat-royal-decree-1-1992/p-f8b1565de284a285ec7c2821 (cited), vat-royal-decree-1-1992/p-a7574ae21846d3b590af5bbc (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (context), joint-subcommittees-royal-decree-1985-03-13/p-bb3918a86ed5971323250df1 (context), joint-subcommittees-royal-decree-1985-03-13/p-9972530511d59e4ff1b0966e (cited), joint-subcommittees-royal-decree-1985-03-13/p-8965a4b8e62645e9a98440ca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-88bfb069-9fc6-4654-89cf-681963ecfae8","kind":"definition","title":"Limosa royal decree art. 3, 1° (from 1 January 2019): construction activities of posted self-employed persons are works of art. 20 § 2 of VAT royal decree no. 1 that also fall within one of four listed joint-committee scopes; the RSVZ page lists the VAT-type works","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"limosa-rsvz-construction","passageId":"p-53842c8bcdb0f7bdad3c42a4","quote":"De Limosa-melding is vereist voor elke zelfstandige die tijdelijke of gedeeltelijk een zelfstandige activiteit binnen de bouwsector in België komt uitoefenen, maar die er niet permanent verblijft of is gevestigd."},{"id":"e2","sourceId":"limosa-rsvz-construction","passageId":"p-cd6b4a2a1c64ba2b4b311d32","quote":"Alle werken in onroerende staat die betrekking hebben op het bouwen, verbouwen, afwerken, inrichten, herstellen, onderhouden, reinigen en afbreken, geheel of gedeeltelijk, van een onroerend goed;"},{"id":"e3","sourceId":"limosa-rsvz-construction","passageId":"p-cd6b4a2a1c64ba2b4b311d32","quote":"De aanlevering en het aanbrengen van een roerend goed aan een onroerend goed zodat het een onroerend goed wordt;"},{"id":"e4","sourceId":"limosa-rsvz-construction","passageId":"p-cd6b4a2a1c64ba2b4b311d32","quote":"De levering of de plaatsing van wandbekleding of vloerbedekking in een gebouw"},{"id":"e5","sourceId":"limosa-rsvz-construction","passageId":"p-cd6b4a2a1c64ba2b4b311d32","quote":"Schoonmaak -en onderhoudswerken (reinigen en restaureren van een gebouw, reinigen van monumenten en gevels);"},{"id":"e6","sourceId":"limosa-rsvz-construction","passageId":"p-cd6b4a2a1c64ba2b4b311d32","quote":"de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;"},{"id":"e7","sourceId":"limosa-rsvz-construction","passageId":"p-a84955b8042414a50b59d682","quote":"Bepaalde categorieën gedetacheerde zelfstandigen zijn vrijgesteld van de Limosa-meldingsplicht."},{"id":"e8","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"De risicosectoren als bedoeld in artikel 137, 6"},{"id":"e9","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"bouwactiviteiten: de werkzaamheden vermeld in artikel 20, "},{"id":"e10","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook binnen het toepassingsgebied van "},{"id":"e11","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit"},{"id":"e12","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit"},{"id":"e13","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comit"},{"id":"e14","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomit"},{"id":"e15","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b0ee9b76d7ce79af5da1b7fa","quote":"<KB 2018-12-21/16, art. 2, 007; Inwerkingtreding : 01-01-2019>"},{"id":"e16","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"tijdelijk of gedeeltelijk een of meerdere zelfstandige activiteiten uitoefenen, behorende tot de in punt 6"},{"id":"e17","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"(3)<W 2015-11-16/05, art. 47, 2), 026; Inwerkingtreding : 01-01-2019>"},{"id":"e18","sourceId":"vat-royal-decree-1-1992","passageId":"p-f8b1565de284a285ec7c2821","quote":"Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, "},{"id":"e19","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"n van gedetacheerde zelfstandigen worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :"},{"id":"e20","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;"},{"id":"e21","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"mits zijn verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;"},{"id":"e22","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"(mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering)"},{"id":"e23","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"voorzover de duur van het verblijf, nodig voor hun activiteiten, geen 5 dagen per kalendermaand overschrijdt;"},{"id":"e24","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"om deel te nemen aan raden van bestuur en algemene vergaderingen van vennootschappen, voor zover de duur van het verblijf, nodig voor deze activiteiten, geen 5 dagen per kalendermaand overschrijdt."},{"id":"e25","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"(1)<KB 2018-12-21/16, art. 1, 007; Inwerkingtreding : 01-01-2019>"},{"id":"e26","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"1. Paritair Subcomité voor de elektriciens : installatie en distributie, te weten,"}],"actor":{"text":"Posted self-employed persons (Programme Act art. 137, 8°): self-employed persons who carry out one or more self-employed activities belonging to a risk sector temporarily or partially in Belgium without residing there permanently (RSVZ page: \"tijdelijke of gedeeltelijk ... binnen de bouwsector\").","evidenceIds":["e16","e1"]},"action":{"text":"Defines the construction risk sector: construction activities are the works listed in art. 20 § 2 of royal decree no. 1 of 29 December 1992 on VAT, to the extent that the activity also falls within the scope of one of: art. 1 of the royal decree of 18 May 1973 (joint committee for upholstery and woodworking), art. 1 of the royal decree of 4 March 1975 (joint committee for construction), art. 1 § 1, 1) of the royal decree of 5 July 1978, or art. 1, 1) of the royal decree of 13 March 1985 (only the joint sub-committee for electricians: installation and distribution, not the other sub-committees of that decree). The declaration duty itself is in Programme Act art. 153 and is not stated here.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e26"]},"conditions":[{"text":"Both conditions are cumulative (\"voor zover deze activiteit ook\"): a work listed in VAT royal decree no. 1 art. 20 § 2 counts only if it also falls within one of the four joint-committee scopes; a VAT-type work outside them is not a construction activity under art. 3, 1°.","evidenceIds":["e10"]},{"text":"VAT royal decree no. 1 art. 20 § 2 covers all works on immovable property within the meaning of VAT Code art. 19 § 2 and, to the extent they are not such works, the supply with attachment of listed installation components, the supply and placing of wall or floor coverings, and the attaching, placing, repairing, maintaining and cleaning of those goods. The RSVZ page lists these works (building, converting, finishing, fitting out, repairing, maintaining, cleaning and demolishing an immovable property; making a movable good immovable; supplying and attaching installation components such as electrical installations, excluding lighting appliances and lamps; wall and floor coverings).","evidenceIds":["e18","e2","e3","e4","e6"]},{"text":"The RSVZ page also lists \"cleaning and maintenance works (cleaning and restoring a building, cleaning monuments and facades)\"; whether each such work meets both cumulative conditions depends on VAT art. 20 § 2 and the joint-committee decrees.","evidenceIds":["e5","e10"]},{"text":"Applies from 1 January 2019 (art. 3 as replaced by royal decree of 21 December 2018; Programme Act art. 137, 8° in force the same day).","evidenceIds":["e15","e17"]}],"exceptions":[{"text":"Royal decree of 20 March 2007 art. 2 excludes categories of posted self-employed persons from the Limosa chapter: 1° initial assembly or first installation of a supplied good up to eight days, which does not apply to construction activities; 2° urgent maintenance or repair of machines or equipment the self-employed person supplied, stay at most 5 days per calendar month; 3° conferences (self-employed without main residence in Belgium); 4° closed-circle meetings, at most 60 days per calendar year and 20 consecutive days per meeting; 8° business people, stay at most 5 days per calendar month; 9° company directors and mandataries attending boards and general meetings, stay at most 5 days per calendar month; 5°-7° were repealed from 1 January 2019. See lk-293d35e4-72e3-423f-ad1d-48a9e376bc96. The RSVZ page only states that some categories are exempt.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e7"]}],"limitations":["Source of the list is an RSVZ/INASTI web page (administrative instruction), not legislation. The binding definition is royal decree of 20 March 2007 art. 3, 1° (replaced by royal decree of 21 December 2018, in force 1 January 2019), read with Programme Act (I) of 27 December 2006 art. 137, 6° and 8° (8° in force 1 January 2019), both read in the archived Justel consolidations; later amendments were not verified.","The archived page date and later changes were not verified; the page wording may paraphrase the legal list.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","The joint-committee competence decrees of 18 May 1973, 4 March 1975, 5 July 1978 and 13 March 1985 are archived (joint-committee-royal-decree-1973-05-18, joint-committee-pc124-royal-decree-1975, joint-committees-royal-decree-1978-07-05 and joint-subcommittees-royal-decree-1985-03-13). Only art. 1, 1) of the 1985 decree is quoted here, to identify the sub-committee; whether a given work falls within the four scopes must be checked against those texts. The RSVZ page presents the joint-committee activities as additional items of one list (see lk-b5fd6e9b-9860-4351-823a-9b48f0683885); under the decree they are a second, cumulative condition, so the page is broader than the decree and is not consistent with it on this point. The decree prevails; the page stays guidance.","LR5 improvement 2026-12-16: the record leads with royal decree art. 3, 1° and its cumulative condition (a VAT-type work alone is not sufficient), states the art. 2 exclusions, and leaves the declaration duty to the record on Programme Act art. 153."]}
```

## lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9

- inputSha256: `12609d2f2d73e14fd61b5116d6c5926d2ba3814453df5c25cd7251aabb2b1982`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-7b48f22c0e61087a1fe0bf73 (context), pc124-cao-2014-06-12-travel-costs/p-75dc61cd48a8faeac3eb6436 (cited), pc124-cao-2014-06-12-travel-costs/p-1e3e1c4b4a839d5e46623338 (cited), pc124-cao-2014-06-12-travel-costs/p-6d16d0918e065840649fb6f5 (cited), pc124-cao-2014-06-12-travel-costs/p-0597d7b5821035a50f7fed70 (context), pc124-cao-2014-06-12-travel-costs/p-c31e6888f673350d891241db (context), pc124-cao-2014-06-12-travel-costs/p-f91e917284f34772f988015d (cited), pc124-cao-2014-06-12-travel-costs/p-f48a2d0387d149e449c02f16 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2014-06-12-travel-costs/p-9c0feb78f18b845b6f432a69 (context), pc124-cao-2014-06-12-travel-costs/p-bec3c5dc9ce277027d7cfd9f (cited), pc124-cao-2014-06-12-travel-costs/p-b1a9757e52a3e8c61431a4ed (context), pc124-cao-2014-06-12-travel-costs/p-c2ddd8d42ba98806af9fdeb3 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9","kind":"financial","title":"PC 124 travel costs 2014-2019: employer reimbursement based on rail tariffs plus mobility allowance (from 10 km actually travelled per day); company vehicle and bicycle variants","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-75dc61cd48a8faeac3eb6436","quote":"Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § l Les travailleurs doivent effectuer le"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-75dc61cd48a8faeac3eb6436","quote":"le lieu de travail par leurs propres moyens sauf si"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"ment, calculé sur la base des tarifs des chemins de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding moyens. Elle est complétée par une indemnité de"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"De arbeider die zich met de fiets verplaatst ontvangt Le travailleur qui se déplace à vélo reçoit une"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"du remboursement des frais de déplacement tel que"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"que de l'indemnité de mobilité pour la totalité du"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-6d16d0918e065840649fb6f5","quote":"nemingsniveau afgesproken plaats van waaruit en convenu au niveau de l'entreprise à partir duquel et"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-f91e917284f34772f988015d","quote":"van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et de"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-f91e917284f34772f988015d","quote":"per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,22 par kilomètre"},{"id":"e12","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e13","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"Artikel 5. Voor zover de werkelijke totale afstand die Article 5. Pour autant que la distance totale réelle\nper dag wordt afgelegd minstens 10 km bedraagt, is parcourue par jour est d'au moins 10 km, l'indemnité"},{"id":"e19","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"de mobiliteitsvergoeding verschuldigd voor aile de mobilité est due pour tous les kilomètres"},{"id":"e20","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"werkelijk afgelegde kilometers."},{"id":"e21","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"gebeurt vanaf de eerste km."}],"actor":{"text":"PC 124 employers and blue-collar workers travelling between home and the registered office or place of work.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 July 2014 - 30 November 2019): workers travel by their own means unless the employer provides a vehicle; the employer must contribute through a reimbursement calculated on rail tariffs when the worker travels by own means, supplemented by a mobility allowance, which is due only if the actual total distance travelled per day is at least 10 km (see conditions) and which also applies when travelling in an employer vehicle; with an employer vehicle the worker receives the reimbursement for the trip from home to the pick-up point agreed at company level and, from that same 10 km, the mobility allowance for the whole trip; a cyclist receives a bicycle allowance instead of both.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e18","e19","e20"]},"conditions":[{"text":"The mobility allowance is due only if the actual total distance travelled per day is at least 10 km, and then for all kilometres actually travelled (art. 5). The reimbursement of travel costs has no such threshold: it runs from the first kilometre (art. 4).","evidenceIds":["e18","e19","e20","e21"]}],"timing":[{"text":"Applied from 1 July 2014 until replaced from 1 December 2019.","evidenceIds":["e12","e13"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e14","e15","e16","e17"]}],"quantities":[{"text":"Bicycle allowance EUR 0.22 per kilometre actually travelled (2014 text).","evidenceIds":["e10","e11"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","The bicycle amount is in Art. 6 (p-f91e917284f34772f988015d), outside the assigned passages, cited as context. It was amended by the PC 124 agreement of 11 February 2016 (132620/CO/124, archived as pc124-cao-2016-02-11-travel-baremas, in force 1 February 2016, Art. 5), which replaced art. 3, second paragraph (route planner Google Maps instead of Mappy from 1 February 2016, Art. 3) and annexed new scales A and B adapted to the rail tariffs of 1 February 2016 (Art. 4). That amendment does not touch art. 2 or art. 6 recorded here; it adapts the rail-tariff reimbursement scales.","The amounts of the mobility allowance (art. 5) are not recorded here. For a worker who drives staff outside working hours in an employer vehicle, art. 5 sets a corrected allowance 'vanaf de eerste kilometer', and in the annexed scale B only the passenger amounts for 1 to 9 km carry the mark 'not applicable if the actual total daily distance is less than 10 km'; how that relates to the opening sentence of art. 5 is not stated.","LR5 improvement 2026-12-11: the stale 'no binding royal decree archived' sentence replaced by the royal decree of 10 April 2015 (effect 1 July 2014, timing entry with quotes); the 2016 amendment named.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-acf396ee-61f0-4885-9c8e-2e95433f5aff

- inputSha256: `557ebc387723493b8fe063d00e6929afad7264446bfa087247b2171122391507`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-13b09560f1ab1d8787bbded3 (context), pc124-cao-2005-12-22-working-time/p-1de8b83df9bf153836d7bebf (cited), pc124-cao-2005-12-22-working-time/p-4722a4a5a9950d808c06d5d2 (cited), pc124-cao-2005-12-22-working-time/p-c5c056a7dfb5d1b566f24184 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (cited), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (cited), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-acf396ee-61f0-4885-9c8e-2e95433f5aff","kind":"threshold","title":"PC 124 working-time CAO 2005 art. 55 (full-time workers): working-day limits 06:00-19:00 set by derogation from art. 4 of the Act of 6 April 1960 (art. 4, 1° and 4bis repealed from 1 June 2026; effect since then unknown); building-materials delivery 05:00-19:30 from April to October on request","actor":{"text":"PC 124 undertakings (art. 1) and their full-time manual workers (art. 5).","evidenceIds":["e4","e15"]},"action":{"text":"As written, by derogation from art. 4 of the Act of 6 April 1960 on the execution of construction works, the CAO sets the limits for the start and end of the working day at 06:00 and 19:00. Art. 4, 1° and art. 4bis of that Act were repealed from 1 June 2026, so whether these limits have any effect from that date is unknown.","evidenceIds":["e1","e2","e3","e4","e5","e6","e18","e19","e20","e21","e22"]},"exceptions":[{"text":"Building-materials trading undertakings: for workers delivering building materials, the limits are 05:00 and 19:30 from 1 April to 31 October inclusive, but only once the employer has filed a request with the joint committee.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]}],"timing":[{"text":"Seasonal exception 1 April - 31 October; CAO in force 1 January 2006.","evidenceIds":["e9","e10","e14"]},{"text":"Art. 4, 1° and art. 4bis of the Act of 6 April 1960 repealed from 1 June 2026 (Act of 18 May 2026, arts. 19, 20 and 27); effect of the art. 55 limits from that date unknown.","evidenceIds":["e18","e19","e20","e21","e22"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e23","e24","e25","e26","e27","e28","e29","e30","e31"]}],"quantities":[{"text":"06:00-19:00 generally; 05:00-19:30 for delivery workers in the season.","evidenceIds":["e5","e6","e10"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Art. 4, 1° and art. 4bis of the Act of 6 April 1960 (source construction-works-act-1960), from which art. 55 derogates, were repealed from 1 June 2026 by arts. 19 and 20 of the Act of 18 May 2026 (source labour-act-2026-05-18); the saved copy no longer shows what they said, so whether the limits of art. 55 still have any effect was not settled; the CAO of 12 June 2014 adds an art. 53bis that also derogates from art. 4, 2° of that Act for Saturday student work. Municipal noise or working-hour rules (REG-bc1cc87f) are separate. Flie may show an office-side note for check-ins outside these limits; never a block.","LR5 improvement 2026-12-11: currency. Title, action and timing now say that the 06:00-19:00 limits are the CAO's limits by derogation from art. 4 of the Act of 6 April 1960, whose 1° and art. 4bis were repealed by arts. 19 and 20 of the Act of 18 May 2026 with effect from 1 June 2026 (art. 27; consolidated 1960 Act notes) (e18, e19, e20, e21, e22); the effect of the limits from 1 June 2026 stays unknown.","LR5 improvement 2026-12-11: scope. Art. 5 of the CAO (e15) makes its provisions apply only to the art. 1 workers employed full time (\"werknemers die voltijds zijn tewerkgesteld\"); part-time workers fall outside this CAO rule.","LR5 improvement 2026-12-11: the archived FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-nl, guidance only, last changed 13 October 2026, section 4.4, passage p-1f1f4f0674cc2537d0a4b3e0) lists the CAO of 22 December 2005 (78810) with a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006) and the amending CAO of 26 June 2023 (181723) with a royal decree of 25 December 2023 (Gazette 23 January 2024). Both royal decrees are archived (pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 and pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25) and confirm these dates; the general binding force of the CAO of 22 December 2005 rests on the first (see timing), not on the posting sheet, which is guidance."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1de8b83df9bf153836d7bebf","quote":"Artikel 55. §1. In afwijking op artikel 4 van de wet"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1de8b83df9bf153836d7bebf","quote":"van 6 april 1960 betreffende de uitvoering van"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1de8b83df9bf153836d7bebf","quote":"bouwwerken, worden de grenzen voor het begin"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1de8b83df9bf153836d7bebf","quote":"en het einde van de arbeidsdag voor de in artikel 1"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1de8b83df9bf153836d7bebf","quote":"bedoelde ondernemingen, vastgesteld op 6 uur en"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1de8b83df9bf153836d7bebf","quote":"19 uur."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4722a4a5a9950d808c06d5d2","quote":"§ 2. In afwijking van §1 worden de grenzen voor"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4722a4a5a9950d808c06d5d2","quote":"ondernemingen van de bouwmaterialenhandel,"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4722a4a5a9950d808c06d5d2","quote":"vastgesteld, tijdens de période gaande van 1 april"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4722a4a5a9950d808c06d5d2","quote":"tôt en met 31 oktober op 5 uur en 19 u 30 uur voor"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4722a4a5a9950d808c06d5d2","quote":"de arbeiders die betrokken worden bij de levering"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4722a4a5a9950d808c06d5d2","quote":"maar ingaan indien de werkgever daaromtrent een"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4722a4a5a9950d808c06d5d2","quote":"aanvraag heeft ingediend bij het Paritair Comité"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e18","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1"},{"id":"e19","sourceId":"labour-act-2026-05-18","passageId":"p-85e756603e1922d816b60b99","quote":"Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven."},{"id":"e20","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e21","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e22","sourceId":"construction-works-act-1960","passageId":"p-971950b6d9bd33b7075df9f9","quote":"<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}]}
```

## lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7

- inputSha256: `fce696aafe6da944682a156c212822b3414af31a1961c3af8c6c1b626514d886`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (context), pc124-cao-2005-12-22-working-time/p-ea9a12fc8486400494fa0966 (cited), pc124-cao-2005-12-22-working-time/p-e01ff46dd78e982d372cd5bf (context), pc124-cao-2005-12-22-working-time/p-c603a1be3a8cc33ef0680fda (cited), pc124-cao-2005-12-22-working-time/p-c0f2017e5c781754fcb167da (cited), pc124-cao-2005-12-22-working-time/p-61f2e0d234069b6ac9b02bf4 (context), pc124-cao-2005-12-22-working-time/p-54991d22ac6b49efed965e34 (context), pc124-cao-2005-12-22-working-time/p-85e1ff983ebe350eaf48ef56 (cited), pc124-cao-2005-12-22-working-time/p-bd1c4091ef3c8f16ee1e6d27 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), pc124-cao-2011-07-01-working-time-organisation/p-914bbe914c8d0e05377b1a87 (context), pc124-cao-2011-07-01-working-time-organisation/p-919eccf3fff6dcfeb8e4deb9 (cited), pc124-cao-2011-07-01-working-time-organisation/p-09e1be44690f30373df69aa8 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2011-07-01-working-time-organisation/p-43ceea5405c0ffdf8ecfe1ac (cited), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-896125e6c9014f1f02b95eea (context), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-5ffed23d5deb421d037482e2 (cited), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-9d7f398e470e16ea93a019ef (context), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-b2ac88b994944e972242086f (cited), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-1ca1c7aaf755574267429a59 (cited), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-5daf6a29bdcac9f6052b4145 (cited), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-48bde2dd6b3a38eb4319c582 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7","kind":"obligation","title":"PC 124 working-time CAO 2005 art. 10 (full-time workers): as written, a 9-hour day under the pre-2008 art. 7 RD no. 213 needs union-delegation majority consent, 30-day reply, then sector conciliation, and since 1 January 2011 also depends on conditions such as the worker's voluntary participation; current art. 7 § 1 itself requires prior majority agreement for the first 130 extra hours","actor":{"text":"Employer of a PC 124 undertaking with a union delegation that wants to use the regime of art. 7 of royal decree no. 213 of 26 September 1983 for full-time manual workers (CAO art. 5). The CAO describes that regime as setting the daily working time at 9 hours, which is art. 7 as it stood before its replacement from 26 June 2008.","evidenceIds":["e1","e2","e3","e14","e24","e16"]},"action":{"text":"As written in the CAO: needs the agreement of the majority of the union delegation members; the delegation has 30 days to respond, and if it does not respond the employer may apply the regime. If it reacts and no agreement is reached within that period, the employer asks for the intervention of the PC 124 conciliation bureau through a signatory organisation. In addition, since 1 January 2011 the introduction of the regime depends on observing the conditions of application added to art. 10 § 2 by the CAO of 1 July 2011 (see conditions), so consent or silence of the delegation is not enough on its own. Under art. 7 § 1 of royal decree no. 213 as in force (since 20 May 2010), the employer must obtain the prior agreement of the majority of the union delegation for the first 130 hours by which the working-time limits are exceeded; the statute is the default reading, so the CAO's rule that silence lets the employer apply the regime cannot be relied on as that prior agreement without advice.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11","e20","e21","e27","e28","e29","e30","e31","e32"]},"conditions":[{"text":"Applies to undertakings that have a union delegation (art. 10 § 2).","evidenceIds":["e3"]},{"text":"Art. 10 § 2, last paragraph (added by art. 3 of the CAO of 1 July 2011, in force 1 January 2011): the introduction of the regime depends on observing conditions of application such as voluntariness for the worker, correct application of all collective agreements in the undertaking, the rules on recovery or payment of the hours, and information of the union delegation on the follow-up of royal decree no. 213.","evidenceIds":["e28","e29","e30","e31","e32","e33","e34","e35","e36","e37"]},{"text":"Without a union delegation, art. 7 § 1 of royal decree no. 213 as in force requires the chair of the joint committee to be informed for the first 130 hours; the CAO passages read state no procedure for that case.","evidenceIds":["e20","e21"]}],"timing":[{"text":"Delegation reply period 30 days; the conciliation bureau rules within 30 days after the request reaches the chair of the joint committee.","evidenceIds":["e5","e12","e13"]},{"text":"CAO in force 1 January 2006.","evidenceIds":["e15"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e38","e39","e40","e41","e42","e43","e44","e45","e46"]},{"text":"The paragraph added to art. 10 § 2 is in force from 1 January 2011 (art. 5 of the CAO of 1 July 2011, 104948/CO/124) and from then bound the signatory organisations and their member employers (art. 19 of the Act of 5 December 1968). The royal decree of 10 October 2012 making that CAO generally binding was published in the Belgian Official Gazette of 13 November 2012; under art. 32 of the Act it cannot reach back more than one year before publication, so the paragraph is generally binding from 13 November 2011.","evidenceIds":["e47","e48","e49","e50","e51","e52","e53","e44","e45","e46"]}],"quantities":[{"text":"CAO wording: daily working time up to 9 hours (art. 9, based on the pre-2008 art. 7).","evidenceIds":["e2"]},{"text":"Art. 7 § 1 as in force: up to 180 hours per calendar year beyond the art. 19 Labour Act limits during the summer or a period of intense activity, at most 1h30 a day (from 20 January 2022); prior majority agreement for the first 130 of those hours; compensatory rest or a 20% supplement per extra hour at the worker's choice.","evidenceIds":["e17","e18","e20","e23","e19"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither of these two changes the article(s) read here, while the CAO of 1 July 2011 supplements art. 10 § 2 (see action, conditions and timing). The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","The last paragraph of art. 10 § 2 is quoted from the deposited CAO of 1 July 2011. The Dutch annex in the Gazette of 13 November 2012 leaves words out at this point ('de vrijwilligheid van alle collectieve arbeidsovereenkomsten in het bedrijf'); the deposited Dutch text and the French text of both ('l'accord de l'ouvrier, l'application correcte des ...') name the worker's agreement and the correct application of the collective agreements separately. Art. 9 and art. 10 § 2 (e1-e6) are context passages; the package passage is art. 10 § 3. The CAO passages read state no procedure for undertakings without a union delegation; art. 7 § 1 of royal decree no. 213 as in force does (information of the joint committee chair). The signatory organisations also undertake (art. 10 § 1) not to oppose the regime in principle; not a duty on the employer.","LR5 improvement 2026-12-11: currency. The CAO of 22 December 2005 implements art. 7 of royal decree no. 213 as it stood in 2005 (not archived). Art. 7 was replaced by the Act of 8 June 2008, art. 63, in force 26 June 2008 (e16), and amended by the Acts of 28 April 2010 (in force 20 May 2010, e21), 23 April 2015 and 12 December 2021 (in force 20 January 2022, e23). As in force it allows 180 extra hours per calendar year in the summer or a period of intense activity (e17), at most 1h30 a day at normal pay (e18), with compensatory rest or a 20% supplement at the worker's choice (e19), and requires prior agreement of the union-delegation majority for the first 130 hours, or information of the joint committee chair where there is no delegation (e20); the 50 further hours follow § 2, paragraphs 4 to 6 (see lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e). Both readings: the CAO procedure (30-day reply, consent by silence, conciliation bureau) as written; and the statutory prior-agreement rule, which is the default because mandatory statutory provisions rank above collective agreements (art. 51, 1° of the Act of 5 December 1968, e27); whether art. 7 § 1 is mandatory in this respect and whether the CAO procedure can still serve to obtain the agreement is not settled by the archived texts. Flie shows both and approves no regime.","LR5 improvement 2026-12-11: scope. Art. 5 of the CAO (e24) makes its provisions apply only to the art. 1 workers employed full time (\"werknemers die voltijds zijn tewerkgesteld\"); part-time workers fall outside this CAO rule.","LR5 improvement 2026-12-11: the archived FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-nl, guidance only, last changed 13 October 2026, section 4.4, passage p-1f1f4f0674cc2537d0a4b3e0) lists the CAO of 22 December 2005 (78810) with a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006) and the amending CAO of 26 June 2023 (181723) with a royal decree of 25 December 2023 (Gazette 23 January 2024). Both royal decrees are archived (pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 and pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25) and confirm these dates; the general binding force of the CAO of 22 December 2005 rests on the first (see timing), not on the posting sheet, which is guidance."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ea9a12fc8486400494fa0966","quote":"Artikel 9. Overeenkomstig artikel 7 van koninklijk"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ea9a12fc8486400494fa0966","quote":"gelijkse arbeidsduur worden vastgesteld op 9 uren."},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c603a1be3a8cc33ef0680fda","quote":"een vakbondsafvaardiging hebben, is het akkoord"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c603a1be3a8cc33ef0680fda","quote":"van de meerderheid van de leden van de vak-"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c603a1be3a8cc33ef0680fda","quote":"schikt over een termijn van 30 dagen om zich uit te"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c603a1be3a8cc33ef0680fda","quote":"nen deze termijn, dan mag de werkgever de rege-"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c0f2017e5c781754fcb167da","quote":"§3. In geval van een reactie en indien binnen deze"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c0f2017e5c781754fcb167da","quote":"termijn geen akkoord wordt bereikt, vraagt de"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c0f2017e5c781754fcb167da","quote":"werkgever de tussenkomst van het verzoeningsbu-"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c0f2017e5c781754fcb167da","quote":"reau van het Paritair Comité voor het Bouwbedrijf."},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c0f2017e5c781754fcb167da","quote":"Deze aanvraag wordt ingediend via een organisa-"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c0f2017e5c781754fcb167da","quote":"Het verzoeningsbureau dient een uitspraak te doen"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c0f2017e5c781754fcb167da","quote":"binnen 30 dagen nadat de aanvraag is toegeko-"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-85e1ff983ebe350eaf48ef56","quote":"van toepassing op de werkgevers en de arbeiders"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e16","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008>"},{"id":"e17","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit"},{"id":"e18","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"per dag]3, bezoldigd tegen het normale loon."},{"id":"e19","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden."},{"id":"e20","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair"},{"id":"e21","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>"},{"id":"e23","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"},{"id":"e28","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"Artikel 3. Artikel 10, § 2 van de voormelde CAO van"},{"id":"e29","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"22 december 2005 wordt aangevuld met het"},{"id":"e30","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"\"De invoering van deze arbeidsregeling is afhankelijk"},{"id":"e31","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"van het naleven van de toepassingsmodaliteiten"},{"id":"e32","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"zoals de vrijwilligheid voor de werknemer, de"},{"id":"e33","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"correcte toepassing van aile CAO's in het bedrijf, de"},{"id":"e34","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"regeling inzake recuperatie of uitbetaling, de"},{"id":"e35","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"informatie over de opvolging KB 213 aan"},{"id":"e36","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"dans l'entreprise, le règlement de la récupération ou"},{"id":"e37","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"la délégation syndicale.\""},{"id":"e38","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e39","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e40","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e41","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e42","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e43","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e44","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e45","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e46","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e47","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-43ceea5405c0ffdf8ecfe1ac","quote":"treedt in werking op 1 januari 2011 en wordt"},{"id":"e48","sourceId":"pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10","passageId":"p-5ffed23d5deb421d037482e2","quote":"10 OKTOBER 2012. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e49","sourceId":"pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10","passageId":"p-b2ac88b994944e972242086f","quote":"67684 BELGISCH STAATSBLAD — 13.11.2012 — MONITEUR BELGE"},{"id":"e50","sourceId":"pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10","passageId":"p-1ca1c7aaf755574267429a59","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e51","sourceId":"pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10","passageId":"p-1ca1c7aaf755574267429a59","quote":"overgenomen collectieve arbeidsovereenkomst van 1 juli 2011, gesloten"},{"id":"e52","sourceId":"pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10","passageId":"p-5daf6a29bdcac9f6052b4145","quote":"onder het nummer 104948/CO/124)"},{"id":"e53","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}]}
```

## lk-b5fd6e9b-9860-4351-823a-9b48f0683885

- inputSha256: `bacd1f063b303c81468d8618315f84bf7f664ed47cd10dd4f6141aafb39b0bca`
- dependencyDigests: `{}`
- passages: limosa-rsvz-construction/p-53842c8bcdb0f7bdad3c42a4 (context), limosa-rsvz-construction/p-cd6b4a2a1c64ba2b4b311d32 (cited), limosa-rsvz-construction/p-a84955b8042414a50b59d682 (cited), limosa-rsvz-construction/p-323a791b6bcaf57be3bb7829 (context), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (context), limosa-royal-decree-2007-03-20/p-92e2747bcaa214842902fd28 (cited), limosa-royal-decree-2007-03-20/p-b0ee9b76d7ce79af5da1b7fa (cited), limosa-royal-decree-2007-03-20/p-15e0a93c2735a945a8df770a (context), programme-act-2006-12-27/p-ae098b2f87ecc456bec4bbb1 (context), programme-act-2006-12-27/p-32fb0c4d6e5f9900838228e4 (cited), programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (context), vat-royal-decree-1-1992/p-2100b2b27bd83043d5e82ec8 (context), vat-royal-decree-1-1992/p-f8b1565de284a285ec7c2821 (cited), vat-royal-decree-1-1992/p-a7574ae21846d3b590af5bbc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b5fd6e9b-9860-4351-823a-9b48f0683885","kind":"definition","title":"RSVZ Limosa construction page (not law) lists activities of the woodworking, metal and electricians' joint committees as construction activities; under royal decree art. 3, 1° (from 1 January 2019) they count only if they are also works of art. 20 § 2 of VAT royal decree no. 1","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"limosa-rsvz-construction","passageId":"p-cd6b4a2a1c64ba2b4b311d32","quote":"Activiteiten binnen het Paritair Comité stoffering en houtbewerking, met name:"},{"id":"e2","sourceId":"limosa-rsvz-construction","passageId":"p-cd6b4a2a1c64ba2b4b311d32","quote":"Het vervaardigen van houten voorwerpen bestemd voor het bouwbedrijf. Dit voor zover de hoofdactiviteit van de onderneming bestaat uit het vervaardigen van die voorwerpen"},{"id":"e3","sourceId":"limosa-rsvz-construction","passageId":"p-a84955b8042414a50b59d682","quote":"Activiteiten binnen het Paritair Comité metaal-, machine - en elektrische bouw, met name:"},{"id":"e4","sourceId":"limosa-rsvz-construction","passageId":"p-a84955b8042414a50b59d682","quote":"Dit voor bepaalde activiteiten die onder de definitie van werken in onroerende staat vallen en nog niet in een andere Paritair Comité zijn opgenomen."},{"id":"e5","sourceId":"limosa-rsvz-construction","passageId":"p-a84955b8042414a50b59d682","quote":"Activiteiten binnen het Paritair Subcomité elektriciens (nauw verwant met sector metaal-, machine- en elektrische bouw), met name:"},{"id":"e6","sourceId":"limosa-rsvz-construction","passageId":"p-a84955b8042414a50b59d682","quote":"De installatie van veiligheidsapparaten."},{"id":"e7","sourceId":"limosa-rsvz-construction","passageId":"p-a84955b8042414a50b59d682","quote":"Het plaatsen en/of het herstellen van geluids-, beeld-, signalisatie- en belichtingsinstallaties;"},{"id":"e8","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"De risicosectoren als bedoeld in artikel 137, 6"},{"id":"e9","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"bouwactiviteiten: de werkzaamheden vermeld in artikel 20, "},{"id":"e10","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook binnen het toepassingsgebied van "},{"id":"e11","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit"},{"id":"e12","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit"},{"id":"e13","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comit"},{"id":"e14","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomit"},{"id":"e15","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b0ee9b76d7ce79af5da1b7fa","quote":"<KB 2018-12-21/16, art. 2, 007; Inwerkingtreding : 01-01-2019>"},{"id":"e16","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"tijdelijk of gedeeltelijk een of meerdere zelfstandige activiteiten uitoefenen, behorende tot de in punt 6"},{"id":"e17","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"(3)<W 2015-11-16/05, art. 47, 2), 026; Inwerkingtreding : 01-01-2019>"},{"id":"e18","sourceId":"vat-royal-decree-1-1992","passageId":"p-f8b1565de284a285ec7c2821","quote":"Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, "}],"actor":{"text":"Posted self-employed persons in the construction risk sector (Programme Act art. 137, 8°), as described on the RSVZ page.","evidenceIds":["e16","e1","e3","e5"]},"action":{"text":"The RSVZ page lists, as construction-sector activities, certain activities within the joint committees for upholstery and woodworking, for metal, machine and electrical construction, and the electricians' sub-committee. Under the binding royal decree of 20 March 2007 art. 3, 1°, such an activity is a construction activity only to the extent that it is also a work listed in art. 20 § 2 of VAT royal decree no. 1; joint-committee scope is a cumulative limit on those works, not an independent category.","evidenceIds":["e1","e3","e5","e8","e9","e10","e11","e12","e13","e14"]},"conditions":[{"text":"Page: manufacturing wooden objects intended for construction is listed where the enterprise's main activity is manufacturing those objects. Under the decree it counts only to the extent that the activity is also a VAT art. 20 § 2 work (works on immovable property and the listed supply-and-attach, covering and placing operations); manufacturing as such is not listed in art. 20 § 2.","evidenceIds":["e2","e10","e18"]},{"text":"Page: metalworking counts only for certain activities that fall under the definition of works on immovable property and are not yet included in another joint committee.","evidenceIds":["e4"]},{"text":"Page: electricians' activities listed include installing security devices and placing or repairing sound, image, signalling and lighting installations; under the decree they count only to the extent that they are also VAT art. 20 § 2 works.","evidenceIds":["e6","e7","e10"]},{"text":"The decree's definition applies from 1 January 2019.","evidenceIds":["e15","e17"]}],"limitations":["Source of the list is an RSVZ/INASTI web page (administrative instruction), not legislation. The binding definition is royal decree of 20 March 2007 art. 3, 1° (replaced by royal decree of 21 December 2018, in force 1 January 2019), read with Programme Act (I) of 27 December 2006 art. 137, 6° and 8° (8° in force 1 January 2019), both read in the archived Justel consolidations; later amendments were not verified.","The archived page date and later changes were not verified; the page wording may paraphrase the legal list.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","The page refers to joint-committee activity descriptions; whether a given activity falls under PC 124, 126, 111 or 149.01 must be checked against the authentic joint-committee competence decrees, not this summary.","The page's list under these joint committees also includes manufacturing panels, cork objects, stands and decors, trade in frames and electrical appliances, and radio and cable distribution; these are broader than the decree's cumulative definition wherever the activity is not also a work of VAT royal decree no. 1 art. 20 § 2. The joint-committee competence decrees of 18 May 1973, 4 March 1975, 5 July 1978 and 13 March 1985 are archived (joint-committee-royal-decree-1973-05-18, joint-committee-pc124-royal-decree-1975, joint-committees-royal-decree-1978-07-05 and joint-subcommittees-royal-decree-1985-03-13); the items of the page were not compared with them one by one here. The decree prevails; the page stays guidance. See lk-f77164ce-01a4-4c8a-b8c7-1229f386296f (royal decree art. 3) and lk-88bfb069-9fc6-4654-89cf-681963ecfae8.","LR5 improvement 2026-12-16: the record states the decree's cumulative condition (joint-committee activities are not construction activities on their own) and marks the page's manufacturing and trade items as broader than the decree."]}
```

## lk-b8a1565d-56d8-401f-b010-ab69549d513a

- inputSha256: `093cbe3795d0c8d4618c33506b9fe2962078f256d6f2f873be85a133ffedc674`
- dependencyDigests: `{}`
- passages: pc124-barema-b-2026-02-01/p-41f9bc2b728af4408dbd4550 (cited), pc124-barema-b-2026-02-01/p-79957891e2a623ed46d076e8 (cited), pc124-barema-b-2026-02-01/p-82bf36008540b385a5f796e3 (cited), pc124-barema-b-2026-02-01/p-9bcba660b8f3d47691ad240b (context), pc124-barema-b-2026-02-01/p-a9b4e5aecc6b478bdba86f78 (context), pc124-barema-b-2026-02-01/p-48f594680d0669478015a577 (cited), pc124-barema-b-2026-02-01/p-ba363d14391a0769709a6175 (context), pc124-barema-b-2026-02-01/p-f3e75c22e84083708091b13a (cited), pc124-barema-b-2026-02-01/p-954638b85775d01466dce50e (context), pc124-barema-b-2026-02-01/p-591cf406484acf078e008459 (context), pc124-barema-b-2026-02-01/p-673198e057bcd65bd5d3cbc9 (cited), pc124-barema-b-2026-02-01/p-6c8d051bd67bc89e2621d178 (context), pc124-barema-b-2026-02-01/p-793f29a23ca0b6beb7460cdb (cited), pc124-barema-b-2026-02-01/p-6574bb8cbbcff977c408477c (context), pc124-barema-b-2026-02-01/p-6edce93f855e1fdfea07fdec (context), pc124-barema-b-2026-02-01/p-a97418fae241b67ae94f16ab (cited), pc124-barema-b-2026-02-01/p-6c80dcf120b61694b61a7f09 (context), pc124-barema-b-2026-02-01/p-bf08a80364551377f3d64ce0 (context), pc124-barema-b-2026-02-01/p-97c45b44e5d9cad22459afb5 (cited), pc124-barema-b-2026-02-01/p-ec913d022a68deec6a3f4a41 (context), pc124-barema-b-2026-02-01/p-b021eeb544e287aacd4e1067 (cited), pc124-barema-b-2026-02-01/p-8916542a499a0ed487181ae2 (context), pc124-travel-cao-2019-binding-2020-09-06/p-d7f0a0db5d684e3ca911dec5 (context), pc124-travel-cao-2019-binding-2020-09-06/p-e44829585be2fbef060941d4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-4aea565dda6372420894a8dd (cited), pc124-travel-cao-binding-2024-09-01/p-f10d37be0057b8e753a4cd24 (context), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (cited), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (context), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (cited), pc124-travel-cao-2019-binding-2020-09-06/p-cced9b5fcab7ed9996a0ea7d (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-954001785c527da755c820e5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b8a1565d-56d8-401f-b010-ab69549d513a","kind":"financial","title":"PC 124 scale B from 1 February 2026: daily mobility allowance for passenger, driver alone and driver of personnel","actor":{"text":"PC 124 employer of manual workers travelling by other means (scale B), for a worker who is a passenger, a driver alone, or a driver transporting personnel, as those categories are defined in art. 5 of the travel CAO of 30 September 2019 (see conditions).","evidenceIds":["e1","e2","e14","e15","e19","e18"]},"action":{"text":"Scale B columns 3-5 give a daily mobility allowance (montant par jour / bedrag per dag) for passenger, driver alone and driver of personnel, by actual total daily distance.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For 1 to 9 km the passenger and driver-alone amounts carry an asterisk; the extracted table contains no footnote explaining it.","evidenceIds":["e3","e13","e4"]},{"text":"\"Driver alone\" applies only to a worker who, at the employer's request, travels alone to the site in a company vehicle and for whom no collective transport is possible (art. 5 § 4 of the travel CAO of 30 September 2019, with the table replaced from 1 September 2023 by the CAO of 26 June 2023: EUR 0.1000 per km up to 59 km).","evidenceIds":["e15","e16","e17"]},{"text":"A driver who carries no staff and does not meet those conditions receives the \"passenger\" amount (art. 5 § 6).","evidenceIds":["e18"]},{"text":"\"Driver of personnel\" applies to a worker who carries staff to and from the workplace outside working hours in a vehicle provided by the employer: EUR 0.1579 per kilometre actually travelled, from the first kilometre (art. 5 § 5).","evidenceIds":["e19","e20"]},{"text":"The mobility allowance is due for all kilometres actually travelled only where the actual total daily distance is at least 10 km (art. 5 § 1).","evidenceIds":["e21"]}],"quantities":[{"text":"Examples (passenger / driver alone / driver of personnel, EUR per day): 10 km 0.6190 / 1.0000 / 1.5790; 30 km 1.8570 / 3.0000 / 4.7370; 80 km 5.6000 / 8.6800 / 12.6320; 110 km 7.9640 / 12.2100 / 17.3690; 160 km 13.0880 / 19.3440 / 25.2640; 190 km 15.5420 / 22.9710 / 30.0010; 230 km 19.4120 / 28.4280 / 36.3170; 280 km 24.3040 / 35.3080 / 44.2120; 310 km 26.9080 / 39.0910 / 48.9490.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e12"]},{"text":"Researcher arithmetic on the rows checked, not stated in the source: driver of personnel is EUR 0.1579 per km throughout; passenger and driver-alone per-km rates rise by distance band (e.g. 0.0619 and 0.1000 per km up to at least 30 km; about 0.0868 and 0.1261 per km at 280-310 km).","evidenceIds":["e3","e5","e12"]}],"limitations":["Research package rq-fc08fc50331fdc1912458ccf324efcfe; row 9 and row 10 (e4, e13) are from context passage p-79957891e2a623ed46d076e8. The source is a copy published by a signatory union (ABVV Algemene Centrale), authority SECONDARY; the underlying deposit and any royal decree making the scales binding are not in this source. The source page states the scales are issued under the PC 124 travel CAO of 30 September 2019 (made generally binding by the royal decree of 6 September 2020, Gazette of 7 October 2020, archived as source pc124-travel-cao-2019-binding-2020-09-06); conditions for entitlement (who receives which allowance, driver categories, 10 km rules, mode of transport) are in that CAO, not in the table.","Table geometry checked against pdftotext -layout output (five columns, see the scale B refund proposition). The meaning of the asterisk on rows 1-9 (passenger and driver alone) is not explained in the archived file; the file has no footnote. Art. 5, § 1, of the travel CAO of 30 September 2019 (archived in the binding royal decree, source pc124-travel-cao-2019-binding-2020-09-06, passage p-64c733c503a868bb4f127292) makes the mobility allowance due for all kilometres only where the actual total daily distance is at least 10 km, so the asterisked amounts for 1-9 km are probably not owed; that the asterisk means this is an inference, not stated in the source; the scale B annexed to the earlier travel CAO of 12 June 2014 (pc124-cao-2014-06-12-travel-costs, passage p-c36141a460258fe6960ebc1a) explains the same asterisk on the passenger amounts for 1-9 km as 'not applicable if the actual total distance per day is less than 10 km'. The driver-of-personnel amounts carry no asterisk, and art. 5, § 5, sets them from the first kilometre; how that relates to § 1 is not stated.","Which allowance a worker receives is governed by art. 5 of the travel CAO (see conditions), not by this table; in art. 5 the amending CAO of 26 June 2023 replaces only the § 4 table, and that of 5 February 2026 changes nothing. Amounts valid from 1 February 2026 in a secondary-source copy; later indexation not verified. Flie computes no pay. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"indemnité de mobilité / mobiliteitsvergoeding"},{"id":"e2","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel"},{"id":"e3","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"1,0000 7,1500 0,0619* 0,1000* 0,1579"},{"id":"e4","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-79957891e2a623ed46d076e8","quote":"10,0000 16,8000 0,6190 1,0000 1,5790"},{"id":"e5","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-82bf36008540b385a5f796e3","quote":"30,0000 28,5000 1,8570 3,0000 4,7370"},{"id":"e6","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-48f594680d0669478015a577","quote":"80,0000 56,0000 5,6000 8,6800 12,6320"},{"id":"e7","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-f3e75c22e84083708091b13a","quote":"110,0000 69,0000 7,9640 12,2100 17,3690"},{"id":"e8","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-673198e057bcd65bd5d3cbc9","quote":"160,0000 94,0000 13,0880 19,3440 25,2640"},{"id":"e9","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-793f29a23ca0b6beb7460cdb","quote":"190,0000 107,0000 15,5420 22,9710 30,0010"},{"id":"e10","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-a97418fae241b67ae94f16ab","quote":"230,0000 126,0000 19,4120 28,4280 36,3170"},{"id":"e11","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-97c45b44e5d9cad22459afb5","quote":"280,0000 151,0000 24,3040 35,3080 44,2120"},{"id":"e12","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-b021eeb544e287aacd4e1067","quote":"310,0000 154,0000 26,9080 39,0910 48,9490"},{"id":"e13","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-79957891e2a623ed46d076e8","quote":"9,0000 16,1500 0,5571* 0,9000* 1,4211"},{"id":"e14","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen"},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e44829585be2fbef060941d4","quote":"§ 4. In afwijking op § 3 zijn de basisbedragen van de mobiliteitsvergoeding voor de arbeiders die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatsen naar de werf en voor wie geen collectief vervoer mogelijk is, als volgt vastgesteld :"},{"id":"e16","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel :"},{"id":"e17","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"0 tot/à 59 km 0,1000 EUR"},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-c40548867028329640005dea","quote":"§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding \"passagier\" zoals bepaald in § 3."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e20","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer."},{"id":"e21","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-64c733c503a868bb4f127292","quote":"Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."}]}
```

## lk-beeeaf8e-832c-4e0d-afe2-508c519f9396

- inputSha256: `c6f625ab99e7f12ada737d5be20e261d1202e214b906d9e5c9c8dcebf3bbf74a`
- dependencyDigests: `{}`
- passages: pc124-cao-2009-10-08-working-time-amendment/p-cbb77b635638f7e296100605 (context), pc124-cao-2009-10-08-working-time-amendment/p-185983b95ce1a685f9468f56 (cited), pc124-cao-2009-10-08-working-time-amendment/p-dcbce402e73e173f235012f8 (cited), pc124-cao-2009-10-08-working-time-amendment/p-7c3d1b2fc7316ae46e927bf6 (cited), pc124-cao-2023-06-26-working-time-organisation/p-85244ef82725765788e7f837 (context), pc124-cao-2023-06-26-working-time-organisation/p-05855a55006c11c994b3134c (cited), pc124-cao-2023-06-26-working-time-organisation/p-149e2b740d8f833b8d880bba (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-working-time-cao-binding-2010-06-13/p-23b8e09ba284f61f6ec9d16d (context), pc124-working-time-cao-binding-2010-06-13/p-322805a475836fc11b80d51f (cited), pc124-working-time-cao-binding-2010-06-13/p-737de68523fec37119a5d17e (context), pc124-working-time-cao-binding-2010-06-13/p-2031ebc62fea449af640983d (cited), pc124-working-time-cao-binding-2010-06-13/p-a835917f8a3f460e8d2d99c9 (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (context), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-beeeaf8e-832c-4e0d-afe2-508c519f9396","kind":"exception","title":"PC 124 working-time CAO 2005 art. 54 as replaced from 1 October 2009: Saturday customer service in building-materials trade with worker consent and Joint Committee authorisation; equal compensatory rest on a fixed day the next week or in 8-hour blocks as full days on a Monday","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"Artikel 3. Artikel 54 van de voormelde CAO van 22"},{"id":"e2","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"december 2005 wordt door volgende bepaling"},{"id":"e3","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"\"Artikel 54. In akkoord met de arbeider en mits"},{"id":"e4","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"machtiging van het Paritair Comité voor het"},{"id":"e5","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"Bouwbedrijf, mag er afgeweken worden van de"},{"id":"e6","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"verplichte rust op zaterdag voor de arbeider die die"},{"id":"e7","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"dag ten dienste staat van het cliënteel in de"},{"id":"e8","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"ondernemingen voor de handel in bouwmaterialen."},{"id":"e9","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"De aanvraag tôt machtiging moet worden ingediend"},{"id":"e10","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"bij de voorzitter van het Paritair Comité voor het"},{"id":"e11","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"Bouwbedrijf door toedoen van een werkgeversorga-"},{"id":"e12","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"heeft ondertekend of door de betrokken onderne-"},{"id":"e13","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"ming rechtstreeks bij middel van een bijzonder"},{"id":"e14","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"De werkman die op zaterdag wordt tewerkgesteld"},{"id":"e15","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"heeft recht op een inhaairust waarvan de duur gelijk"},{"id":"e16","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"is aan de op zaterdag gepresteerde uren. De"},{"id":"e17","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"inhaairust van gelijke duur wordt toegekend hetzij op"},{"id":"e18","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-dcbce402e73e173f235012f8","quote":"een vaste dag in de loop van de volgende week,"},{"id":"e19","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-dcbce402e73e173f235012f8","quote":"hetzij, per schijf van 8 uur, in voile dagen op een"},{"id":"e20","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-dcbce402e73e173f235012f8","quote":"maandag.\""},{"id":"e21","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"Artikel 4. Deze overeenkomst treedt in werking op"},{"id":"e22","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"1 oktober 2009. Zij heeft dezelfde geldigheidsduur"},{"id":"e23","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"en dezelfde opzeggingsmodaliteiten als de"},{"id":"e24","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"96322/CO/124) wordt aangevuld met het"},{"id":"e25","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"zaterdag voor levering van bouwmaterialen"},{"id":"e26","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"staan van het cliënteel, zoals bepaald in het 2e en"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"de bekendmaking ervan terugwerken."},{"id":"e30","sourceId":"pc124-working-time-cao-binding-2010-06-13","passageId":"p-322805a475836fc11b80d51f","quote":"Deze overeenkomst treedt in werking op 1 oktober 2009."},{"id":"e31","sourceId":"pc124-working-time-cao-binding-2010-06-13","passageId":"p-2031ebc62fea449af640983d","quote":"Inhoudstafel van 20 augustus 2010"},{"id":"e32","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"die effectief op zaterdag leveren,"},{"id":"e33","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"minimaal het loon van categorie II ontvangen."},{"id":"e34","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet\n2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des"},{"id":"e35","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"1 oktober 2009. Zij heeft dezelfde geldigheidsduur octobre 2009. Elle a une durée identique et des"},{"id":"e37","sourceId":"pc124-working-time-cao-binding-2010-06-13","passageId":"p-322805a475836fc11b80d51f","quote":"Art. 4. Deze overeenkomst treedt in werking op 1 oktober 2009. Zij heeft dezelfde geldigheidsduur en dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt."}],"actor":{"text":"Undertaking trading in building materials within Joint Committee 124 and its manual worker who serves customers on Saturday.","evidenceIds":["e6","e7","e8"]},"action":{"text":"May derogate from the compulsory Saturday rest for that worker, in agreement with the worker and with authorisation of the Joint Committee for construction; the worker employed on Saturday is entitled to compensatory rest equal in duration to the hours worked on Saturday (art. 54 of the CAO of 22 December 2005 as replaced by art. 3 of the CAO of 8 October 2009).","evidenceIds":["e1","e2","e3","e4","e5","e6","e14","e15","e16"]},"conditions":[{"text":"Agreement of the worker and authorisation of the Joint Committee for construction (first paragraph).","evidenceIds":["e3","e4"]},{"text":"The request for authorisation is submitted to the chair of the Joint Committee, through an employers' organisation that signed the collective agreement or directly by the undertaking concerned, on a special form (second paragraph).","evidenceIds":["e9","e10","e11","e12","e13"]},{"text":"Context: since 1 July 2023 a further paragraph added by the CAO of 26 June 2023 allows, by specific authorisation under the same procedure and conditions (second and third paragraphs of this article), Saturday delivery of building materials; the same paragraph also requires that the workers serving customers on Saturday in the undertakings concerned (art. 1) that actually deliver on Saturday receive at least the category II wage. That wage floor therefore reaches workers of this proposition (those serving customers on Saturday) when their undertaking actually delivers on Saturday; see proposition lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0.","evidenceIds":["e24","e25","e26","e32","e33","e34"]}],"timing":[{"text":"The compensatory rest of equal duration is granted either on a fixed day in the course of the following week or, per block of 8 hours, in full days on a Monday (third paragraph).","evidenceIds":["e17","e18","e19","e20"]},{"text":"The replacing agreement entered into force on 1 October 2009 and has the same period of validity and the same notice terms as the agreement it amends.","evidenceIds":["e21","e22","e23"]},{"text":"General binding effect: a decree declaring an agreement generally binding takes effect from the agreement's entry into force, but never more than one year before the decree's publication (Act of 5 December 1968 art. 32). The royal decree of 13 June 2010 was published on 20 August 2010 and the agreement entered into force on 1 October 2009, less than one year earlier, so the replaced art. 54 is generally binding from 1 October 2009.","evidenceIds":["e27","e28","e29","e30","e31"]}],"quantities":[{"text":"Compensatory rest equal to the hours worked on Saturday; the Monday option is counted per block of 8 hours.","evidenceIds":["e15","e16","e19"]}],"limitations":["Source is the deposited bilingual PC 124 collective agreement of 8 October 2009 (96322/CO/124, deposited 22 October 2009, registered 10 December 2009), which only replaces art. 54 of the CAO of 22 December 2005 on the organisation of working time (78810/CO/124, source pc124-cao-2005-12-22-working-time). The original 2005 wording is kept as a historical record in proposition lk-292aa63b-f3f3-44cf-910e-240daf39896e; compared with it, the first two paragraphs are the same in substance and the third paragraph adds the alternative of taking the compensatory rest per block of 8 hours as full days on a Monday.","A sectoral collective agreement is not legislation. The royal decree of 13 June 2010 declaring this agreement generally binding (Belgian Official Gazette 20 August 2010) is now archived with the agreement annexed (source pc124-working-time-cao-binding-2010-06-13); the annexed Dutch text of art. 54 matches the wording described here. The decree names no start date of its own, so art. 32 of the Act of 5 December 1968 on collective labour agreements (source collective-agreements-act-1968; proposition lk-3c96b801-afdb-44a2-b792-8c48a0704b56): a decree declaring an agreement generally binding takes effect from the date on which the agreement enters into force, but can never reach back more than one year before the decree's publication. Published on 20 August 2010 for an agreement in force on 1 October 2009, the decree therefore takes effect from 1 October 2009 (see timing). Before or without a decree, the organisations that concluded the agreement and their member employers are bound from the agreement's own entry into force (art. 19 of the Act), and other employers in the committee's remit only by the clauses on individual employment relations, unless a written clause in the individual contract departs from them, from fifteen days after the Gazette notice of deposit (art. 26; the notice dates are not archived). The amended CAO of 22 December 2005 (78810) was itself made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, source pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24), and the CAO of 26 June 2023 (181723) by the royal decree of 25 December 2023 (Gazette of 23 January 2024, source pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25). Each was published less than one year after its agreement entered into force, so under art. 32 of the Act they take effect from 1 January 2006 and 1 July 2023 respectively. The archived FPS Employment posting sheet for joint committee 124 (guidance, not law; section 4.4, Dutch version) names the same decrees.","The CAO of 26 June 2023 (181723/CO/124, source pc124-cao-2023-06-26-working-time-organisation, art. 5, in force 1 July 2023) supplements this article with a paragraph on Saturday delivery of building materials (ready-mixed concrete excepted) and a category II minimum wage; that paragraph is the subject of proposition lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0 and is cited here as context only. No later amendment of art. 54 was found in the repository (research date 8 December 2026); whether the 2005 CAO has been terminated was not verified.","Only for customer service in undertakings trading in building materials, not for construction sites in general. The form and the Joint Committee's decision practice were not read. How the 8-hour blocks are composed when the Saturday hours are not a multiple of 8, and who chooses between the two ways of granting the rest, is not stated in the text.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (\"tôt\" for \"tot\", \"inhaairust\" for \"inhaalrust\", \"voile\" for \"volle\"). Check the original PDF visually before relying on the wording.","Flie records hours and schedules only; it computes no pay and approves no regime. Research proposition, not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-10-01","evidenceIds":["e35","e37"],"note":"Start of art. 54 as replaced by art. 3 of the agreement of 8 October 2009 (art. 4 of that agreement). The paragraph on Saturday delivery and the category II wage, cited as context only, applies from 1 July 2023 and leaves the first three paragraphs unchanged."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61

- inputSha256: `9d064305571e603a9d45cb6ecd6d316c8de06d10977ae11950074daa529831c6`
- dependencyDigests: `{}`
- passages: nar-cao-98-binding-royal-decree-2009-06-28/p-7951e68d5925203bd4b7c35e (context), nar-cao-98-binding-royal-decree-2009-06-28/p-5195610e57855aa4aa3f4587 (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-b89479c0846d006c68adc35c (context), nar-cao-98-binding-royal-decree-2009-06-28/p-390c85ab44cfae2b887dd1b0 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-9967b8fb2f8602d2ba767ce0 (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-0ba72f00b8fe57a147ab554b (context), nar-cao-98bis-binding-royal-decree/p-6891c9f6ec69da4b5660810c (context), nar-cao-98bis-binding-royal-decree/p-e3d9287a0b6471a1e66c35aa (cited), nar-cao-98bis-binding-royal-decree/p-7a34097b7b3ca0860d51fd29 (context), nar-cao-98bis-binding-royal-decree/p-0325a09598a7521f177c334c (context), nar-cao-98bis-binding-royal-decree/p-8f064015c3def3e5ce308fdd (cited), nar-cao-98bis-binding-royal-decree/p-76449a3798067eaa40976d30 (context), nar-cao-98bis-binding-royal-decree/p-a223af9fdb541f796edc7bd8 (context), nar-cao-98bis-binding-royal-decree/p-43b41a0812ed56aa7fc19e24 (cited), nar-cao-98bis-binding-royal-decree/p-cfff90b2af1812ffddc76f8f (context), nar-cao-98-eco-cheques-coordinated/p-8306d6562885e875a9aee640 (context), nar-cao-98-eco-cheques-coordinated/p-c4ac6378a506c53a153dc4e8 (cited), nar-cao-98-eco-cheques-coordinated/p-68455a30b6bdfe91ebc317c1 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-ca01f3724b1f31c26668eb19 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-09e8d20d1e90c7302fe01e7d (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-c2a2fac6a61a2609eb50fb84 (context), rsz-royal-decree-1969/p-2a2eaf8e54e41145fe7ae473 (context), rsz-royal-decree-1969/p-07b3d2990cf0800dbe7b6f71 (cited), rsz-royal-decree-1969/p-24bfc322aa12f17f5075c825 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-fa0dc80aa82c0bd75bc3888c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61","kind":"obligation","title":"National CAO no. 98 arts. 5 and 5bis (generally binding): when eco-cheques are first issued the employer informs the workers of the list of products and services; a worker who leaves is told, together with the information given to him, how many eco-cheques are still due and when they will actually be issued (art. 5bis from 1 January 2011)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-5195610e57855aa4aa3f4587","quote":"Als de eco-cheques voor het eerst aan de betrokken werknemers worden afgegeven, informeert de werkgever hen met alle dienstige middelen over de inhoud van de in artikel 3 van deze overeenkomst genoemde lijst."},{"id":"e2","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-9967b8fb2f8602d2ba767ce0","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009"},{"id":"e3","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-e3d9287a0b6471a1e66c35aa","quote":"Tegelijk met de hem bezorgde informatie wordt de werknemer die de werkgever verlaat in kennis gesteld van het aantal ecocheques die hem moeten worden toegekend en van het ogenblik waarop die ecocheques hem effectief zullen worden afgegeven."},{"id":"e4","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-8f064015c3def3e5ce308fdd","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010"},{"id":"e5","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-43b41a0812ed56aa7fc19e24","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e6","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-c4ac6378a506c53a153dc4e8","quote":"Als de ecocheques voor het eerst aan de betrokken werknemers worden afgegeven, informeert de werkgever hen met"},{"id":"e7","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-c4ac6378a506c53a153dc4e8","quote":"aantal ecocheques die hem moeten worden toegekend en van het ogenblik waarop die ecocheques hem effectief"},{"id":"e8","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-09e8d20d1e90c7302fe01e7d","quote":"Zij treedt in werking op dezelfde dag als de bepalingen van het koninklijk besluit tot invoeging van een artikel 19quater in het koninklijk besluit van 28 november 1969"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"(1)<Ingevoegd bij KB 2009-04-14/40, art. 1, 143; Inwerkingtreding : 01-03-2009>"},{"id":"e10","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-fa0dc80aa82c0bd75bc3888c","quote":"Inhoudstafel van 13 juli 2009"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"The employer that grants eco-cheques.","evidenceIds":["e1","e2"]},"action":{"text":"Informs the workers concerned, by all useful means, of the content of the list of products and services when eco-cheques are first issued to them; and informs a worker who leaves of the number of eco-cheques still to be granted to him and of the moment they will actually be issued.","evidenceIds":["e1","e3","e6","e7"]},"conditions":[{"text":"The departure notice is given at the same time as the information given to the leaving worker ('tegelijk met de hem bezorgde informatie'); the agreement does not say which information that is.","evidenceIds":["e3"]}],"timing":[{"text":"Art. 5 (art. 7 in the 2009 Gazette annex) applies since CAO 98 took effect on 1 March 2009, the day on which art. 19quater of the RSZ royal decree of 28 November 1969 entered into force (art. 9 of the Gazette annex, art. 7 of the coordinated text). CAO 98 was made generally binding by royal decree of 28 June 2009, published on 13 July 2009; under art. 32 of the Act of 5 December 1968 that decree takes effect from the agreement's entry into force, less than a year earlier, so also from 1 March 2009. Art. 5bis was inserted by 98bis, in force 1 January 2011, made binding by royal decree of 24 March 2011.","evidenceIds":["e2","e4","e5","e8","e9","e10","e11","e12"]}],"limitations":["Sources: nar-cao-98-binding-royal-decree-2009-06-28 (Gazette annex, art. 7 there), nar-cao-98bis-binding-royal-decree (art. 1 of 98bis) and nar-cao-98-eco-cheques-coordinated (arts. 5 and 5bis). Read 9 December 2026. The list itself changed many times; the current one is that of 98/12 from 1 June 2026 (lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad).","No form or deadline is set for either notice; the coordinated text and the Gazette annexes agree on the wording, apart from the spelling 'eco-cheques'/'ecocheques' and the article numbering (lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13).","For Flie: out of scope unless a company asks for a departure notice; Flie does not grant or track eco-cheques. Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232

- inputSha256: `863bb1a900dd6531832bea98a9575fe7b89505dc2dffa32b02bb6bbdb8442a1a`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-e5361f062f926b56d3ab0dac (context), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (cited), pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (context), pc124-cao-2005-12-22-working-time/p-d6902bd5b1d8886d91a09b4d (context), pc124-cao-2005-12-22-working-time/p-dbcdc2276a50940e23cfc77b (cited), pc124-cao-2005-12-22-working-time/p-1cb175964a2c8a4ba378d5e7 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232","kind":"definition","title":"PC 124 working-time CAO 2005 art. 48: 40-hour average over an uninterrupted 12-month period, by default 1 April to 31 March","actor":{"text":"Employer applying a PC 124 sector flexible regime (chapter 6 common provisions).","evidenceIds":["e8"]},"action":{"text":"The average weekly working time of 40 hours must be respected over an uninterrupted period of 12 months, whose start and end the employer sets in its adhesion (application) act; failing that, the period runs from 1 April to 31 March of the following year.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"Default reference period 1 April - 31 March; CAO in force 1 January 2006.","evidenceIds":["e6","e7","e9"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21","e22"]}],"quantities":[{"text":"40 hours average over 12 months.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Evidence e8 (art. 52, monthly performance statement for workers in a flexible regime) is a context passage outside the package; art. 52 itself (identity, extra hours worked, recovered and balance, rest-day dates and reasons) is relevant to Flie but belongs to another batch and is not proposed here.","LR5 improvement 2026-12-11: added the scope of art. 5 (passage p-4cbccd595557cf3aa1728443, context): the provisions of the agreement apply only to the art. 1 workers employed full-time. Art. 5 covers all provisions of the agreement and is not changed by the archived amending agreements of 8 October 2009, 1 July 2011, 12 June 2014 and 26 June 2023.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That royal decree is archived (pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24) and confirms these dates; the general binding force of the agreement rests on it (see timing), not on the posting sheet, which is guidance."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"Artikel 48. De gemiddelde wekelijkse arbeidsduur"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"van 40 uur moet worden nageleefd over een"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"ononderbroken période van 12 maanden."},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"De werkgever bepaalt begin en einde van deze"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"période in zijn toepassingsakte; indien hij dit"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"nalaat, wordt de période vastgesteld van 1 april tôt"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"31 maart van het volgende jaar."},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-dbcdc2276a50940e23cfc77b","quote":"die valt onder de toepassing van een flexibele"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 48, Art. 52, Art. 58, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e9907407-788a-417b-97f1-497f36eb6fc8

- inputSha256: `5d99ec4c1d03e6cdbd60f609b28b1dcc7e0c4ffa6736dc16cae9d9c82f7df271`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (cited), pc124-cao-2005-12-22-working-time/p-5c90e93e41e1fa77bf18743b (cited), pc124-cao-2005-12-22-working-time/p-e5d66ea11cd43200b45c0dd7 (context), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9907407-788a-417b-97f1-497f36eb6fc8","kind":"deadline","title":"PC 124 working-time CAO 2005 art. 50: unrecovered extra hours paid at the latest on the first pay day after the contract ends","actor":{"text":"Employer of a worker under a PC 124 sector flexible regime whose contract ends with a balance of extra hours.","evidenceIds":["e1","e2","e7"]},"action":{"text":"If compensatory rest cannot be granted before the end of the employment contract, the wage for the extra hours must be paid at the latest on the first pay day after the contract ends.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Normally (art. 49, context) the extra hours of the weekly credit are paid at the normal hourly rate when the full rest days are granted.","evidenceIds":["e7","e8","e9"]},{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"At the latest the first pay day after the end date of the contract; CAO in force 1 January 2006.","evidenceIds":["e4","e5","e6","e10"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22","e23"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Art. 49 (e7-e9) is a context passage. Whether the payment is at the normal rate or with an overtime premium at contract end is not stated in art. 50; art. 49 suggests the normal rate.","LR5 improvement 2026-12-11: added the scope of art. 5 (passage p-4cbccd595557cf3aa1728443, context): the provisions of the agreement apply only to the art. 1 workers employed full-time. Art. 5 covers all provisions of the agreement and is not changed by the archived amending agreements of 8 October 2009, 1 July 2011, 12 June 2014 and 26 June 2023.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That royal decree is archived (pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24) and confirms these dates; the general binding force of the agreement rests on it (see timing), not on the posting sheet, which is guidance."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"Artikel 50. Indien de inhaalrust niet kan worden"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"toegekend vôôr het einde van de arbeids-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"overeenkomst moet het loon voor de bijkomende"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"uren worden betaald, uiterlijk op de eerste"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"betaaldag die volgt op de datum waarop de"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"arbeidsovereenkomst eindigt."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"16 of bij artikel 30 bedoelde weekkrediet worden"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"betaald aan het normale tarief van het uurloon van"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"op het ogenblik dat de in artikel 17 of 32, § 2 en 3"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e14"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 49, Art. 58, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ec2e9579-63cc-4886-8a11-073f70136469

- inputSha256: `aae9999cd97b862fe532af2cc434402f1fdd1bf1fc546470b9fd1951a3df25f8`
- dependencyDigests: `{"lk-9408cb62-ece6-4817-b360-74149f2fa0da": "94d4a79bc83e8853e5bf0277dc09075e0638514dfd9cd899737f308533e1e3c1"}`
- passages: pc124-cao-2005-12-22-working-time/p-dbcdc2276a50940e23cfc77b (context), pc124-cao-2005-12-22-working-time/p-1cb175964a2c8a4ba378d5e7 (cited), pc124-cao-2005-12-22-working-time/p-6a4a6acde2616fc0174c6872 (context), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (context), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (cited), pc124-cao-2005-12-22-working-time/p-ea9a12fc8486400494fa0966 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), fps-employment-posting-sheet-pc124-en/p-719be04aa876464aca2df40d (context), fps-employment-posting-sheet-pc124-en/p-aa030808effcd61b2fe65905 (cited), fps-employment-posting-sheet-pc124-en/p-fa00ea582478f59b5bb5fa7b (context), fps-employment-posting-sheet-pc124-fr/p-6c8862c65affe5fb580432f6 (context), fps-employment-posting-sheet-pc124-fr/p-3cd47dc5842fea1640a2a858 (cited), fps-employment-posting-sheet-pc124-fr/p-9f7d8f191112eff5ba181e25 (context), fps-employment-posting-sheet-pc124-nl/p-fca7f5044707bba726897207 (context), fps-employment-posting-sheet-pc124-nl/p-b0bf13452eb16c89cd3e5949 (cited), fps-employment-posting-sheet-pc124-nl/p-9e1ab71150f28394ffd07f08 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3c19fa6b233ff5f6544c93c9 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-73b58676f3c4ffe6aaa858a0 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-6ee3651e4ea4bb73486963ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec2e9579-63cc-4886-8a11-073f70136469","kind":"exception","title":"PC 124 working-time CAO 2005 art. 53: the 40-hour week of art. 8 may be spread over six days, by agreement with the union delegation (or, without one, with the worker), for tide-dependent work, work with interruptions of varying duration and maintenance teams for company equipment","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"Artikel 53. De in artikel 8 bedoelde wekelijkse"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"arbeidsduur mag worden gespreid over de zes"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"dagen van de week volgens een akkoord tussen"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"de werkgever en de vakbondsafvaardiging in de"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"• werken die worden beïnvloed door de getijden;"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"• les travaux qui, en raison de leur nature"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"particulière, subissent des interruptions de"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"spécialisées chargées de procéder à l'entretien"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"et à la réparation du matériel d'entreprise."},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"Bij ontstentenis van een vakbondsafvaardiging kan"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"de spreiding bedoeld in lid 1 gebeuren volgens een"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"akkoord tussen de werkgever en de arbeider."},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"l'article 8 peut s'effectuer sur les six jours de la"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"• les travaux subissant l'influence des marées;"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"entre l'employeur et l'ouvrier."},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"Artikel 8. De normale wekelijkse arbeidsduur is"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"vastgesteld op 40 uren en is verdeeld over de"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"op zaterdag en op zondag."},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"gesloten voor een onbepaalde tijd."},{"id":"e22","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-aa030808effcd61b2fe65905","quote":"Art. 53. The weekly working hours specified in Article 8 should be spread over the 6 days of the week"},{"id":"e23","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-aa030808effcd61b2fe65905","quote":"• Work undergoing the influence of the tides;"},{"id":"e24","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-aa030808effcd61b2fe65905","quote":"In the absence of a Trade Union delegation, the spreading referred to in paragraph 1 shall be done"},{"id":"e25","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-3cd47dc5842fea1640a2a858","quote":"Art. 53. La répartition de la durée hebdomadaire des prestations de travail visée à l'article 8 peut"},{"id":"e26","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-b0bf13452eb16c89cd3e5949","quote":"Art. 53.De in artikel 8 bedoelde wekelijkse arbeidsduur mag worden gespreid over de 6 dagen van de"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e29","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e30","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e31","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e32","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e33","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e34","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e35","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e36","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e37","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-73b58676f3c4ffe6aaa858a0","quote":"Art. 53. De in artikel 8 bedoelde wekelijkse arbeidsduur mag worden"}],"actor":{"text":"Employer within Joint Committee 124 for its full-time manual workers doing one of the listed kinds of work, together with the union delegation or, where there is none, the worker concerned.","evidenceIds":["e3","e4","e10","e12","e19"]},"action":{"text":"May spread the weekly working time of art. 8 (40 hours over the first five days of the week, with compulsory rest on Saturday and Sunday) over the six days of the week, by agreement between the employer and the union delegation; this is a possibility ('mag worden gespreid', 'peut s'effectuer'), not a duty.","evidenceIds":["e1","e2","e3","e4","e13","e16","e17","e18","e22","e25","e26"]},"conditions":[{"text":"Only in the following cases: works influenced by the tides; works that, by their particular nature, are subject to interruptions of varying duration; works carried out by specialised teams for the maintenance and repair of company equipment (art. 53, first paragraph).","evidenceIds":["e5","e6","e7","e8","e9","e14","e23"]},{"text":"Agreement between the employer and the union delegation; in the absence of a union delegation, the spreading is done by agreement between the employer and the worker (art. 53, second paragraph).","evidenceIds":["e3","e4","e10","e11","e12","e15","e24"]},{"text":"The CAO applies to the workers referred to in its art. 1 who are employed full-time (art. 5).","evidenceIds":["e19"]}],"timing":[{"text":"The CAO of 22 December 2005 entered into force on 1 January 2006 and is concluded for an indefinite period (art. 58).","evidenceIds":["e20","e21"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006. Art. 53 stands in the annex in the same wording.","evidenceIds":["e28","e29","e30","e31","e32","e33","e34","e35","e36","e37"]}],"quantities":[{"text":"Six days of the week instead of the first five; the weekly working time spread is the 40 hours of art. 8.","evidenceIds":["e2","e13","e17"]}],"limitations":["Split on 11 December 2026 from lk-e11cb0c4-2797-40af-99f6-90beb350cc67, which joined art. 53 with the Saturday-work derogation of art. 54. Art. 54 (as replaced on 8 October 2009 and completed on 26 June 2023) is stated in lk-beeeaf8e-832c-4e0d-afe2-508c519f9396 and lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0 and is not repeated here.","Primary source: the deposited bilingual PC 124 collective agreement of 22 December 2005 on the organisation of working time (78810/CO/124, source pc124-cao-2005-12-22-working-time, art. 53, passage p-1cb175964a2c8a4ba378d5e7). The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of one extracted line. The FPS Employment posting sheets for joint committee 124 (EN, FR, NL; guidance, not law) are cited as secondary evidence only. The English sheet says the hours 'should be spread', which is a translation error: the agreement and the French and Dutch sheets say 'mag worden gespreid' / 'peut s'effectuer' (may be spread).","No later amendment of art. 53 was found in the archived PC 124 working-time agreements of 8 October 2009 (replaces art. 54), 1 July 2011 (supplements art. 10 § 2), 12 June 2014 (inserts art. 53bis), 11 September 2014 (implements art. 53bis) and 26 June 2023 (amends art. 53bis, completes art. 54) (search of 11 December 2026); whether the 2005 agreement has been terminated was not verified.","A sectoral collective agreement is not legislation. The archived FPS Employment posting sheet (guidance) reports the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006) declaring this agreement generally binding; that decree is archived (pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24) and confirms this. Under arts. 31 and 32 of the Act of 5 December 1968 (source collective-agreements-act-1968) art. 53 therefore also binds employers that are not members of a signatory organisation, from 1 January 2006 (see timing).","Interplay not resolved: the Act of 6 April 1960 on the execution of construction works (source construction-works-act-1960) forbids the works it covers on Saturdays (art. 4, 2°, p-986609faabbe7913c762783c) and keeps derogations in the laws and decrees on working time and rest days, with notice to the Minister unless the regime is in the work rules (art. 5, p-fe1d1ca5e81626ec3fc990c0). Art. 53, unlike art. 53bis of the same agreement, does not refer to that Act. Whether a six-day spread under art. 53 lets works covered by the 1960 Act be carried out on a Saturday, and under which notice or work-rules requirement, is not stated in the texts read and stays unknown.","Not stated in the text: the form of the agreement with the union delegation or the worker, whether it must be written or in the work rules, how the 40 hours are divided over the six days, and any Saturday wage supplement. Art. 53 does not itself fix a daily limit.","Flie records hours and schedules only; it approves no regime and computes no pay. Research proposition, not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-11: created as the atomic art. 53 successor of lk-e11cb0c4-2797-40af-99f6-90beb350cc67 (package lp-859b96d9a38bf9765cb9e049, ATOMICITY and AUTHORITY findings of both reviews); the deposited agreement is now the primary evidence, with the original's posting-sheet evidence kept as secondary."],"relationships":[{"type":"SUPERSEDES","target":"lk-e11cb0c4-2797-40af-99f6-90beb350cc67","evidenceIds":["e1","e2","e22","e25","e26"],"note":"Atomic successor for the art. 53 part of the compound original (its evidence e1-e3, e7, e8, from the same article); the art. 54 part is already stated in lk-beeeaf8e-832c-4e0d-afe2-508c519f9396 and lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0."},{"type":"EXCEPTION_TO","target":"lk-9408cb62-ece6-4817-b360-74149f2fa0da","evidenceIds":["e1","e2","e16","e17","e18"],"note":"Art. 53 lets 'de in artikel 8 bedoelde wekelijkse arbeidsduur' be spread over six days; the target states art. 8 (40 hours over the first five days, Saturday and Sunday rest)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e27"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 53, Art. 8, Art. 5, Art. 58."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fc876204-834e-4308-a492-f7c53de4dfde

- inputSha256: `8ea0f4897f9a3af4fe4c49592fb0390e79e6619d0944fc64b741d74e43226f24`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-aed6f064a130d2550d5d5ae8 (context), labour-act-1971/p-51ce779de9f4a93954cf8def (cited), labour-act-1971/p-e680b244339027f674172ea0 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-25f9b0ff362a185c4190da2a (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-c9752298e6496306b6c58778 (cited), voluntary-overtime-social-penal-code-act-2026-05-18/p-c1a57754649aa12425fd8167 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-c5a0e00693e5bd052c361646 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-abe38a8be61fbd4d86700f45 (cited), voluntary-overtime-social-penal-code-act-2026-05-18/p-6491765f99fa656867a79d08 (context), labour-act-1971/p-3187d811727ce7eb439c21fa (context), labour-act-1971/p-66070b577cdd04f21eae9bf8 (cited), labour-act-1971/p-c3741880a08baa1469c4a2ee (context), labour-act-1971/p-ee216fdfa4c29a5937de6588 (context), labour-act-1971/p-8cbac2e29f3698bfaeef673f (cited), labour-act-1971/p-b58b64eeb717814fbde42e44 (context), flexi-job-act-2015-11-16/p-f1c160fcdf42a9afa201be99 (context), flexi-job-act-2015-11-16/p-df8bf2bbf90f3a6131585f5e (cited), flexi-job-act-2015-11-16/p-777b6cbeaf69a9d8960a0eaa (context), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), labour-act-1971/p-02f08231cffd1fe35e64f302 (cited), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (cited), labour-act-1971/p-fdb0b025ce4eb15762f41169 (cited), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-5da024104fd972fcea367939 (context), labour-act-1971/p-cfefbe4c84cc587e828a584e (cited), labour-act-1971/p-203d21970c6b22301ebedd20 (context), labour-act-1971/p-8a5e742519652ba0b24b6d24 (context), labour-act-1971/p-8dd885806e7bf645e3bb084c (cited), labour-act-1971/p-0f2c99baac6e50da0355314b (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fc876204-834e-4308-a492-f7c53de4dfde","kind":"exception","title":"Labour Act art. 25bis (from 1 April 2026): voluntary overtime up to 360 hours a calendar year by prior written one-year agreement, within the art. 27 caps of 11 hours a day and 50 hours a week and not for young or pregnant workers; overtime pay does not apply to 240 of those hours","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"Op initiatief van de werknemer en met zijn akkoord kunnen de grenzen vastgesteld door of krachtens deze afdeling worden overschreden met maximum [2 360 uren]2 per kalenderjaar. Deze overschrijding is slechts mogelijk in de mate dat de werkgever deze uren wenst te laten presteren."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"Het akkoord van de werknemer wordt uitdrukkelijk, voorafgaand, schriftelijk en voor een bepaalde duur van een jaar vastgesteld. Het akkoord wordt telkens stilzwijgend verlengd voor een nieuwe periode van een jaar."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"Het akkoord kan te allen tijde door elke partij schriftelijk worden opgezegd mits naleving van een opzeggingstermijn van een maand die ingaat de dag na de opzegging."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"De werkgever kan de werknemer niet verplichten dergelijk akkoord te aanvaarden noch hem onderwerpen aan een nadelige behandeling omwille van zijn weigering om dergelijk akkoord te aanvaarden"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"Dit artikel is niet van toepassing op de werknemers die hun arbeidsprestaties verminderen in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"(2)<W 2026-05-18/09, art. 2, 051; Inwerkingtreding : 01-04-2026>"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"Het tweede lid geldt niet voor deeltijdse werknemers die op de datum van bekendmaking in het Belgisch Staatsblad van de wet van 18 mei 2026"},{"id":"e10","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-c9752298e6496306b6c58778","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 april 2026, met uitzondering van artikel 7 dat in werking treedt op 1 januari 2027."},{"id":"e11","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-c9752298e6496306b6c58778","quote":"1 april 2026 werd gegeven om vrijwillige overuren te presteren voor een periode die afloopt na die datum, blijft geldig als akkoord om vrijwillige overuren te presteren onder de toepassing van de regels die gelden vanaf die datum, tot het verstrijken van de geldigheidsduur ervan."},{"id":"e12","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-c9752298e6496306b6c58778","quote":"Het akkoord van de werknemer om vrijwillige overuren te presteren dat voor een duur van zes maanden werd gegeven in de periode van 1 april 2026 tot en met de dag voorafgaand aan de bekendmaking van deze wet in het Belgisch Staatsblad, is geldig als akkoord om vrijwillige overuren te presteren onder de toepassing van de regels die gelden vanaf 1 april 2026, tot het verstrijken van de geldigheidsduur ervan."},{"id":"e13","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-abe38a8be61fbd4d86700f45","quote":"Publicatie: 1 juni 2026"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"De toepassing van artikel 25bis is enkel toegelaten in de weken waarin een overschrijding van de normale wekelijkse arbeidsduur is voorzien in toepassing van dit artikel."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>"},{"id":"e18","sourceId":"flexi-job-act-2015-11-16","passageId":"p-df8bf2bbf90f3a6131585f5e","quote":"worden verhoogd tot [2 450 uren]2 bij de werkgevers of, in geval van uitzendarbeid, bij de gebruikers van wie de activiteit ressorteert onder het Paritair Comit"},{"id":"e19","sourceId":"flexi-job-act-2015-11-16","passageId":"p-df8bf2bbf90f3a6131585f5e","quote":"die in elke plaats van uitbating gebruik maken van het geregistreerd kassasysteem"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"mag de arbeidsduur nooit meer dan elf uren per dag noch vijftig uren per week overschrijden, zelfs niet bij de gelijktijdige toepassing van verschillende bepalingen."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"bedoelde gevallen mag de arbeidsduur nooit"},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"voorziene grens van vijftig uren toestaan in de bedrijfstakken, de categorie"},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"De toepassing van de toegestane afwijkingen door deze wet doet geen afbreuk aan de bepalingen van de richtlijn 2003/88/EG"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-fdb0b025ce4eb15762f41169","quote":"overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31"},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht"},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-cfefbe4c84cc587e828a584e","quote":"Zwangere werkneemsters mogen geen overwerk in de zin van artikel 29, "},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"wordt als overwerk aangemerkt, arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"recht op ten minste elf opeenvolgende uren rust."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"in de gevallen bedoeld bij artikel 26;"},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing"},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"van de artikelen 25bis en"},{"id":"e33","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e34","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;"},{"id":"e35","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e36","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e37","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e38","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e39","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e40","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e41","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e42","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e43","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e44","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e45","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e46","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e47","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employee within the scope of Labour Act chapter III, section 2 who, on own initiative and to the extent the employer wishes the hours to be worked, performs voluntary overtime, and that employer. Young workers (art. 2) and pregnant employees are excluded by arts. 32 and 44 (see exceptions).","evidenceIds":["e1","e24","e26","e27","e33"]},"action":{"text":"Working-time limits of Labour Act chapter III, section 2 may be exceeded by at most 360 hours per calendar year, only under an express, prior, written agreement of one year (tacitly renewed yearly, terminable by either party with one month's notice), and never beyond 11 hours a day or 50 hours a week (art. 27, § 1).","evidenceIds":["e1","e2","e3","e20"]},"conditions":[{"text":"Employee's initiative and agreement, and only to the extent the employer wants the hours worked; no compulsion or detrimental treatment for refusing.","evidenceIds":["e1","e4"]},{"text":"Absolute daily and weekly cap (Labour Act art. 27, § 1, same section 2): except in the cases of art. 22, 2° and art. 26, § 1, 1° and 2°, and § 2 (not art. 25bis), working time may never exceed 11 hours a day or 50 hours a week, even when several provisions apply together. Art. 27, § 3 lets the King allow the 50-hour limit to be exceeded in certain branches (no such royal decree for construction was checked); art. 27, § 5 preserves Directive 2003/88/EC (not archived here). Record lk-c72c620b-67d4-4732-90b2-9849d7377dd4. Negative scenario: a worker with an 8-hour schedule who asks for 4 extra hours in one day may work only 3 of them; a worker with a 38-hour week may add at most 12 voluntary hours that week.","evidenceIds":["e20","e21","e22","e23"]},{"text":"Art. 25bis lifts only the limits set by or under section 2 (working time). Other sections still apply, among them the 11 consecutive hours of daily rest of art. 38ter, § 1, whose derogations (art. 38ter, § 2) do not include art. 25bis. Record lk-af825911-9d79-4342-8805-891ef5b0d19a. Negative scenario: voluntary overtime ending at 22:00 followed by a start at 07:00 the next day (9 hours of rest) is not allowed.","evidenceIds":["e1","e29","e30"]}],"exceptions":[{"text":"Not for workers reducing performance under career-break rules (Recovery Act 22 January 1985, ch. IV, s. 5); other part-timers only with a temporary increase of work and at least three years on a part-time contract (transitional exception for existing agreements).","evidenceIds":["e6","e7","e9"]},{"text":"Four-day week (Labour Act art. 20bis/1, § 3, inserted by the Act of 3 October 2022, in force 20 November 2022; record lk-03457308-3e95-4256-86b9-7162b3060927): a full-time worker who, under art. 20bis/1, performs normal full-time work in four days a week cannot work art. 25bis voluntary overtime on the other days of the week. Negative scenario: such a worker asking to work voluntary overtime on the fifth weekday is not allowed under art. 25bis.","evidenceIds":["e14","e15"]},{"text":"Alternating-week regime (Labour Act art. 20quater, § 8, inserted by the Act of 3 October 2022, in force 20 November 2022; record lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3): art. 25bis applies only in the weeks of the cycle in which the schedule exceeds the normal weekly working time; in the short weeks of the cycle no art. 25bis voluntary overtime is allowed.","evidenceIds":["e16","e17"]},{"text":"Hotel industry (flexi-job Act of 16 November 2015, art. 31/1, as amended by the Act of 18 May 2026 from 1 April 2026): the 360 hours of art. 25bis, § 1, first paragraph, are raised to 450 hours for employers (or users of temporary agency work) in PC 302 (hotel industry) that use the registered cash system in every place of business. Not relevant to a typical PC 124 construction employer.","evidenceIds":["e18","e19"]},{"text":"Young workers (Labour Act art. 2: minors aged 15 or over no longer in full-time compulsory schooling) may work overtime only in the cases of art. 26 (art. 32, § 1; overtime for them is defined in art. 30, 2°), so art. 25bis voluntary overtime is not open to them. Record lk-70c8b821-a27d-49c7-8788-86fe44aad10c. Negative scenario: a 17-year-old apprentice who asks to work voluntary overtime is not allowed to under art. 25bis.","evidenceIds":["e24","e25","e26"]},{"text":"Pregnant employees may not work overtime within the meaning of art. 29, § 2 (art. 44), that is work above 9 hours a day or 40 hours a week or above the lower limits set under art. 28; voluntary overtime under art. 25bis beyond those limits is therefore not allowed for them. Negative scenario: a pregnant employee who has signed a voluntary-overtime agreement may not work a 10-hour day under it.","evidenceIds":["e27","e28"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 25bis is in section 2) do not apply to the following groups, who therefore have no section 2 limits to exceed and do not need art. 25bis: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e35","e36","e37","e38","e39","e40","e41","e42"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3); art. 25bis is not needed for them either.","evidenceIds":["e35","e43","e44","e34"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e45","e46","e47"]}],"timing":[{"text":"Agreement for one year, renewed tacitly; one month's notice from the day after termination; amended wording in force 1 April 2026 (Act of 18 May 2026).","evidenceIds":["e2","e3","e8","e10"]},{"text":"Transitional (Act of 18 May 2026, art. 8, second and third paragraphs): an employee's agreement to work voluntary overtime given before 1 April 2026 for a period ending after that date stays valid under the rules applying from that date until it expires; an agreement for six months given from 1 April 2026 up to the day before the Act's publication in the Belgian Official Gazette (published 1 June 2026) is valid under the rules applying from 1 April 2026 until it expires.","evidenceIds":["e11","e12","e13"]}],"quantities":[{"text":"Maximum 360 hours per calendar year; the overtime premium of art. 29, § 1 does not apply to 240 of those 360 hours.","evidenceIds":["e1","e5"]},{"text":"Overruns of the limits of arts. 19 and 20 that result from art. 25bis are not counted when calculating the average working time over the reference period of art. 26bis, § 1 (so they do not create catch-up rest under that average).","evidenceIds":["e31","e32"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The amending Act of 18 May 2026 is archived (voluntary-overtime-social-penal-code-act-2026-05-18, Justel, published in the Belgian Official Gazette on 1 June 2026); its art. 8 gives chapter 2, which amends art. 25bis, effect from 1 April 2026 (art. 7, an annual RSZ report, from 1 January 2027). Tax and social-security treatment of voluntary overtime is outside this proposition; whether PC 124 rules restrict it was not checked.","LR5 improvement 2026-12-11: the transitional rules of art. 8 of the Act of 18 May 2026 on existing agreements were added to timing with quotations from the archived amending Act, and the limitation asking to verify the Gazette publication was replaced because the Act is archived.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-11: restrictions of art. 25bis in other provisions were added to exceptions with quotations: Labour Act art. 20bis/1, § 3 (no voluntary overtime on the other days of a four-day week; the archive labels this passage 'Art. 20bis' but the HTML anchor is art. 20bis/1), art. 20quater, § 8 (only in weeks of the alternating cycle with planned extra hours) and flexi-job Act art. 31/1 (450 hours in PC 302 with a registered cash system). Art. 20ter, § 4 only allows exceeding its limits under art. 25bis and adds no restriction. Other sector or Royal Decree derogations were not searched exhaustively.","LR5 improvement 2026-12-11: the rest of Labour Act chapter III, section 2 and linked rules were checked and added: the absolute cap of 11 hours a day and 50 hours a week of art. 27, § 1 (with § 3 and § 5), the exclusion of young workers (arts. 2, 30, 2° and 32, § 1) and of pregnant employees (arts. 44 and 29, § 2), the daily rest of art. 38ter, the scope exclusions of art. 3 and the exclusion of art. 25bis hours from the art. 26bis, § 1 average; title and actor were narrowed accordingly. Arts. 19 to 26 and 28 add no further restriction on art. 25bis; art. 38bis, 8° only exempts art. 25bis hours from the ban on work outside the work-rules hours. Directive 2003/88/EC, any royal decree under art. 27, § 3 and the well-being Codex rules on maternity protection were not read.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Recovery hours (relance-uren) worked in the first quarter of 2026: reported by secondary sources, not verified in the archive. The website of FOD WASO (guidance, not law) says that they count towards the total of 360 voluntary overtime hours in 2026. The transitional article of the Act of 18 May 2026 (art. 8) does not mention them."]}
```

## lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99

- inputSha256: `756f3f0c58cf9326d2552c89a0916a39af7be83b294e1476489bbc87d6290ee0`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-01ba7b6a12d3087cc7c7d0ba (cited), pc124-cao-2005-12-22-working-time/p-c53ebad1717a1858902885b9 (cited), pc124-cao-2005-12-22-working-time/p-b911134c2289928506339b79 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (cited), pc124-cao-2005-12-22-working-time/p-3209e39e5276e8fa2f40dc0f (context), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-084acffcfe1b269ad170f585 (cited), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99","kind":"obligation","title":"PC 124 working-time CAO 2005 art. 42 § 2: 8-day observations register for workers and possible anonymous remarks to the Social Laws Inspection","actor":{"text":"Employer of an undertaking using the \"toetredingsakte\" (acte d'adhésion) route: no union delegation and fewer than 50 workers declared to the RSZ/ONSS on 30 June of the year before the adhesion (art. 40 § 2).","evidenceIds":["e13","e14","e15","e16","e11","e9"]},"action":{"text":"After handing each worker a copy of the completed adhesion act, keeps for 8 days a register in which workers can record observations; during those 8 days a worker or representative may also send observations to the district head of the Social Laws Inspection, and the worker's name may not be disclosed.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"timing":[{"text":"8 days from the handing-over; afterwards the employer signs and dates the act and sends it with the register to the chair of the joint committee (art. 42 § 3, context).","evidenceIds":["e1","e5","e10"]},{"text":"CAO in force 1 January 2006.","evidenceIds":["e12"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e18","e19","e20","e21","e22","e23","e24","e25","e26"]}],"quantities":[{"text":"8 days.","evidenceIds":["e1"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Arts. 42 §§ 1 and 3 are context passages. The inspection service name has since changed (now the FPS Employment control services); not verified.","LR5 improvement 2026-12-11: the actor now cites art. 40 § 2 (passage p-084acffcfe1b269ad170f585) and states its 30 June reference date for the RSZ/ONSS headcount.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That royal decree is archived (pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24) and confirms these dates; the general binding force of the agreement rests on it (see timing), not on the posting sheet, which is guidance."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"§ 2. Gedurende 8 dagen vanaf de bij Hd 1 bedoel-"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"de overhandiging, houdt de werkgever een register"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"ter beschikking van de arbeiders waarin ze hun"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"opmerkingen kunnen optekenen."},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"Gedurende deze termijn van 8 dagen kan de ar-"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"opmerkingen meedelen aan het districtshoofd van"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"de Inspectie der Sociale Wetten van de plaats"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"de arbeider mag niet meegedeeld of ruchtbaar"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-01ba7b6a12d3087cc7c7d0ba","quote":"elke arbeider een kopie van de behoorlijk ingevul-"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b911134c2289928506339b79","quote":"• tekent en dagtekent de werkgever de toetre-"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c773676840b4835506e28fe","quote":"Artikel 42. § 1. In de ondernemingen bedoeld bij"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"§ 2. De ondernemingen die geen vakbondsafvaar-"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"ding voorafgaande jaar minder dan 50 aan de"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"syndicale et qui occupent moins de 50 travailleurs,"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"déclarés à l'O.N.S.S. au 30 juin de l'année qui"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e17"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 40, Art. 42, Art. 58."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### nar-cao-164-bicycle p-34540cdb280ebc7f5f541afe (context by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
Artikel 6
Het basisbedrag van de vergoeding is 0,145 euro per met de fiets
afgelegde kilometer.
Dit bedrag wordt jaarlijks aangepast volgens het indexeringsmecha-
nisme zoals vastgesteld in artikel 178, § 3, eerste lid, 2° van het Wetboek van de Inkomsten-
belastingen 1992, namelijk door op het basisbedrag de coëfficiënt toe te passen die wordt ver-
kregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten vooraf-
gaat, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de
verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991.
Voor het jaar 2023 bedraagt de vergoeding 0,27 euro per met de
fiets afgelegde kilometer.
Commentaar
Het indexeringsmechanisme dat in deze bepaling wordt gebruikt,
moet ervoor zorgen dat het bedrag van de fietsvergoeding niet hoger ligt dan het maximale
fiscaal vrijgestelde bedrag.
HOOFDSTUK VI –TERUGBETALINGSTIJDSTIP
```

### nar-cao-164-bicycle p-ffe2c51b5c491b7cce8845f8 (cited by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
Artikel 7
De tegemoetkoming van de werkgever wordt gestort ter gelegen-
heid van de betaalperiode die in de onderneming gebruikelijk is.
cao nr. 164
-6-
HOOFDSTUK VII – MODALITEITEN VOOR DE TERUGBETALING
```

### nar-cao-164-bicycle p-8a95016d53f20fa502db7476 (context by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
Artikel 8
```

### nar-cao-164-bicycle p-5c73d2d0a401325fbb23764e (cited by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
§ 1. Om het bedrag van de tegemoetkoming van de werkgever te bepalen, dient de werk-
nemer een verklaring op erewoord in te vullen en te ondertekenen waarin hij het aantal
kilometers vermeldt dat hij met de fiets aflegt tussen zijn woonplaats en de plaats van
tewerkstelling, evenals het betrokken aantal dagen in die maand.
```

### nar-cao-164-bicycle p-94f933bd24bac775d61a25be (cited by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
§ 2. De frequentie van de verklaring en de modaliteiten voor de controle van de in die ver-
klaring vermelde gegevens moeten door de werkgever worden vastgesteld.
HOOFDSTUK VIII – EVALUATIE
```

### nar-cao-164-bicycle p-dfb8e7d7d4c0d47a691f208f (context by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
Artikel 9
De interprofessionele organisaties die deze collectieve arbeidsover-
eenkomst ondertekenen, verbinden zich ertoe in de tweede helft van het jaar 2024 een eerste
evaluatie aan te vatten van de tenuitvoerlegging van de bepalingen van deze collectieve ar-
beidsovereenkomst.
Commentaar
Deze evaluatie heeft betrekking op de tenuitvoerlegging van de be-
palingen van deze collectieve arbeidsovereenkomst, en met name op de invloed ervan op het
vlak van de bevordering van het gebruik van de fiets voor het woon-werkverkeer, op de ge-
zondheid van de werknemers en op het aantal ongevallen op weg naar het werk en de ernst
daarvan, evenals op de door de regering geplande compensatiemaatregelen.
HOOFDSTUK IX – SLOTBEPALINGEN
```

### nar-cao-164-bicycle p-a18fc40941859168a257ac1b (cited by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
Artikel 10
Deze collectieve arbeidsovereenkomst wordt gesloten voor onbe-
paalde tijd.
cao nr. 164
-7-
Ze treedt in werking op 1 mei 2023.
Ze kan op verzoek van de meest gerede ondertekenende partij wor-
den herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt,
moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan
aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe
die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
Gedaan te Brussel, op vierentwintig januari tweeduizend drieën-
twintig.
Voor het Verbond van Belgische Ondernemingen
M.-N. VANDERHOVEN
Voor de Unie van Zelfstandige Ondernemers en “l’Union des Classes moyennes”, organisaties
voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en Middelgrote Onder-
nemingen
P. VAN WALLEGHEM
```

### nar-cao-164-bicycle p-dbc2d4f4cd65052ff1ba1273 (context by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
Voor de Boerenbond, "la Fédération wallonne de l'Agriculture"
C. BOTTERMAN
Voor de Unie van socialprofitondernemingen
M. SAYGIN
cao nr. 164
-8-
Voor het Algemeen Christelijk Vakverbond van België
P. VAN den BERGH
Voor het Algemeen Belgisch Vakverbond
M. ULENS
Voor de Algemene Centrale der Liberale Vakbonden van België
O. VALENTIN
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de
collectieve arbeidsovereenkomsten en de paritaire comités, vraagt de Nationale Arbeidsraad
dat deze overeenkomst bij koninklijk besluit algemeen verbindend wordt verklaard.
-------------------------
cao nr. 164
```

### nar-cao-table-2026-04 p-482137d899c15f3fdcd0e7d8 (context by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
beroep en 35 jaar beroepsverleden aantonen, die een lange
loopbaan hebben, of die tewerkgesteld waren in een onderneming
in moeilijkheden of in herstructurering
156 15.07.2021 Cao tot vaststelling, voor 2021 en 2022, van het interprofessioneel 26.08.2021 Algemeen verbindend verklaard bij KB van 16
kader voor de aanpassing naar 55 jaar van de leeftijdsgrens, wat de september 2021 (BS van 28 oktober 2021)
toegang tot het recht op uitkeringen voor een landingsbaan betreft,
voor werknemers met een lange loopbaan, zwaar beroep of uit een
onderneming in moeilijkheden of herstructurering
157 15.07.2021 Cao tot vaststelling, van 1 januari 2023 tot 30 juni 2023, van het 26.08.2021 Algemeen verbindend verklaard bij KB van 16
interprofessioneel kader voor de aanpassing naar 55 jaar van de september 2021 (BS van 28 oktober 2021)
leeftijdsgrens, wat de toegang tot het recht op uitkeringen voor een
landingsbaan betreft, voor werknemers met een lange loopbaan,
die een zwaar beroep uitoefenen of tewerkgesteld zijn in een
onderneming in moeilijkheden of herstructurering
158 15.07.2021 Cao tot toewijzing van een deel van de loonmarge aan het 30.08.2021 Algemeen verbindend verklaard bij KB van 16
wegwerken van het onderscheid tussen arbeiders en bedienden september 2021 (BS van 4 oktober 2021)
inzake aanvullende pensioenen
61.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
```

### nar-cao-table-2026-04 p-5cfe90c14dd0bc08166ad85e (cited by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
159 15.07.2021 Cao tot vaststelling van een regeling van volledige schorsing van 30.08.2021 Algemeen verbindend verklaard bij KB van 16
de uitvoering van de arbeidsovereenkomst en/of een regeling van september 2021 (BS van 4 oktober 2021)
gedeeltelijke arbeid bij gebrek aan werk wegens economische
oorzaken voor bedienden als gevolg van de sociaaleconomische
toestand ten gevolge van de coronacrisis
160 19.11.2021 Cao houdende invoering van een gerechtvaardigde afwezigheid 30.11.2021 Algemeen verbindend verklaard bij KB van 23
van het werk voor een Covid-19-test op basis van de Self december 2021 (BS van 25 maart 2022)
Assessment Testing Tool
161 27.09.2022 Cao betreffende het recht om een vorm van werk met meer 19.10.2022 Algemeen verbindend verklaard bij KB van 7
voorspelbare en zekere arbeidsvoorwaarden te vragen november 2022 (BS van 19 december 2022)
162 27.09.2022 Cao tot invoering van een recht om een flexibele werkregeling aan 19.10.2022 Algemeen verbindend verklaard bij KB van 7
te vragen november 2022 (BS van 19 december 2022)
162/1 24.01.2023 Cao tot wijziging van de cao nr. 162 van 27 september 2022 tot 09.02.2023 Algemeen verbindend verklaard bij KB van 7
invoering van een recht om een flexibele werkregeling aan te april 2023 (BS van 19 mei 2023)
vragen
163 24.01.2023 Cao tot invoering van een kader gericht op de harmonisering van 09.02.2023 Algemeen verbindend verklaard bij KB van 7
de aanvullende pensioenen tussen arbeiders en bedienden in april 2023 (BS van 19 mei 2023)
sectoren met meerdere spiegel-paritairecomites en de onder hen
ressorterende ondernemingen
164 24.01.2023 Cao betreffende de tegemoetkoming van de werkgever voor de 09.02.2023 Algemeen verbindend verklaard bij KB van 7
```

### nar-cao-table-2026-04 p-af8b63a82e21d27574bbec81 (cited by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
verplaatsingen per fiets van de werknemer tussen zijn woonplaats april 2023 (BS van 19 mei 2023)
en zijn plaats van tewerkstelling
62.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
165 30.05.2023 Cao tot vaststelling, voor de periode van 1 juli 2023 tot 30 juni 21.06.2023 Algemeen verbindend verklaard bij KB van 5
2025, van de voorwaarden voor de toekenning van een juli 2023 (BS van 25 juli 2023)
bedrijfstoeslag in het kader van de werkloosheid met
bedrijfstoeslag voor sommige oudere mindervalide werknemers en
werknemers met ernstige lichamelijke problemen, indien zij
worden ontslagen
166 30.05.2023 Cao tot vaststelling, voor de periode van 1 juli 2023 tot 30 juni 21.06.2023 Algemeen verbindend verklaard bij KB van 5
2025, van de voorwaarden voor de toekenning van een juli 2023 (BS van 8 augustus 2023)
bedrijfstoeslag in het kader van het stelsel van werkloosheid met
bedrijfstoeslag voor sommige oudere werknemers die worden
ontslagen en die 20 jaar hebben gewerkt in een regeling van
nachtarbeid, die hebben gewerkt in een zwaar beroep of die hebben
gewerkt in het bouwbedrijf en arbeidsongeschikt zijn
167 30.05.2023 Cao tot invoering, voor de periode van 1 juli 2023 tot 30 juni 2025, 21.06.2023 Algemeen verbindend verklaard bij KB van 5
van een stelsel van bedrijfstoeslag voor sommige oudere juli 2023 (BS van 14 juli 2023)
```

### nar-cao-table-2026-04 p-64ea0d627b2b73178a3740d5 (context by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
werknemers met een lange loopbaan die worden ontslagen
168 30.05.2023 Cao tot vaststelling, voor de periode van 1 juli 2023 tot 31 21.06.2023 Algemeen verbindend verklaard bij KB van 5
december 2024, van de voorwaarden voor de toekenning van de juli 2023 (BS van 4 augustus 2023)
vrijstelling van de verplichting van aangepaste beschikbaarheid
voor oudere werknemers die worden ontslagen vóór 1 januari 2025
in het raam van een stelsel van werkloosheid met bedrijfstoeslag,
die 20 jaar hebben gewerkt in een stelsel van nachtarbeid, die in
een zwaar beroep hebben gewerkt of in de bouwsector
tewerkgesteld werden en arbeidsongeschikt zijn, die tewerkgesteld
werden in een zwaar beroep en 35 jaar beroepsverleden aantonen,
die een lange loopbaan hebben, of die tewerkgesteld waren in een
onderneming in moeilijkheden of in herstructurering
63.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
169 30.05.2023 Cao tot vaststelling, voor de periode van 1 januari 2025 tot 31 21.06.2023 Algemeen verbindend verklaard bij KB van 5
december 2026, van de voorwaarden voor de toekenning van de juli 2023 (BS van 8 augustus 2023)
vrijstelling van de verplichting van aangepaste beschikbaarheid
voor oudere werknemers die worden ontslagen vóór 1 juli 2025 in
het raam van een stelsel van werkloosheid met bedrijfstoeslag, die
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242, lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242, lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242, lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-cao-2005-12-22-working-time p-1c9e5442543f368f5fad8425 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
Artikel 28. De Raad van Bestuur van het Fonds Article 28. Le Conseil d'administration du Fonds
voor Bestaanszekerheid van de Werkiieden uit het de sécurité d'existence des ouvriers de la
Bouwbedrijf: construction:
• spreekt zich uit over de tekortkomingen die • se prononce sur les manquements constatés
door het Fonds, in toepassing van artikel 23, par le Fonds en application des dispositions de
werden vastgesteld; l'article 23;
• beslist over de opschorting of, in geval van • décide de l'interruption ou, en cas de fraude,
fraude, over de afschaffing van de betaling van de la suppression du paiement de l'avantage
het specifieke voordeel en de terugvordering spécifique et de la récupération des montants
van de reeds gestorte bedragen; déjà versés;
• licht de Voorzitter van het Paritair comité in • informe le Président de la Commission
over de vastgestelde tekortkomingen en de paritaire des manquements constatés et des
toegepaste sancties. sanctions appliquées.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Hoofdstuk 5 - 1 0 uren per dag Chapitre 5 - 1 0 heures par jour
Afdeling 1. Principes Section 1. Principe
```

### pc124-cao-2005-12-22-working-time p-2e56c354bf1d27a5207b4c4c (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
Artikel 29. Door de toepassing van de sectorale Article 29. L'application du régime sectoriel des 10
regeling van de 10 uren per dag mag de werkgever heures par jour permet à l'employeur d'adapter la
de bij artikel 8 bedoelde wekelijkse arbeidsduur durée hebdomadaire visée à l'article 8 aux besoins
aanpassen aan de behoeften van de productie de la production, en augmentant ou en diminuant
door deze wekelijkse duur met maximum 10 uur te cette durée hebdomadaire à concurrence d'un
verhogen of te verminderen. nombre maximum de 10 heures.
Afdelina 2. De biikomende uren Section 2. Les heures complémentaires
Artike! 30. § 1. Het in artikel 29 bedoelde Article 30. § 1 e r . Le crédit hebdomadaire d'heures
weekkrediet aan bijkomende uren wordt gebruikt in complémentaires visé à l'article 29 est utilisé au
de loop van maandag tôt vrijdag, ten beloop van cours des journées du lundi au vendredi à raison
maximaal 2 uur per dag meer of minder ten d'un maximum de 2 heures en plus ou en moins
opzichte van de in het arbeidsreglement voorziene par jour par rapport à la durée journalière du travail
dagelijkse arbeidsduur. inscrite dans le règlement de travail.
```

### pc124-cao-2005-12-22-working-time p-0d2f65d91e5ca0c669ef5122 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
§ 2. De regel, zoals vastgesteld in paragraaf 1, § 2. La règle fixée au paragraphe 1 e r ne porte pas
doet geen afbreuk aan de toepassing van de be- préjudice à l'application du temps de disponibilité
schikbaarheidstijd bedoeld in artikel 4 van deze visé à l'article 4 de cette convention collective.
collectieve overeenkomst.
```

### pc124-cao-2005-12-22-working-time p-8ead7829c1b19643e692a34b (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
artikel 3 van de collectieve arbeidsovereenkomst l'article 3 de la convention collective de travail du
van 29 september 2005 ter uitvoering van artikel 29 septembre 2005 portant exécution de l'article
26bis van de arbeidswet van 16 maart 1971. 26bis de la loi du 16 mars 1971 sur le travail.
Afdelinq 3. Toeoassingsvooi-waarden Section 3. Conditions d'application
```

### pc124-cao-2005-12-22-working-time p-491c64f5ab751b917871e70c (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
Artikel 35. Het sectoraal stelsel van de 10 uren Article 35. Le régime sectoriel des 10 heures par
per dag is van toepassing in de ondernemingen jour est applicable dans les entreprises visées à
bedoeld in artikel 1, nadat de werkgever tôt de l'article 1 e r , après que l'employeur ait adhéré au
sectorale regeling is toegetreden volgens de régime sectoriel conformément aux procédures et
procédures en regels van hoofdstuk 6. modalités déterminées par le chapitre 6.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
t
Hoofdstuk 6 - Gemeenschappelijke bepa- Chapitre 6 - Dispositions communes aux
lingen voor de flexibele arbeidsregelingen régimes de travail flexibles
Afdeling 1. Beainselen Section 1. Principes
```

### pc124-cao-2005-12-22-working-time p-a20fc9ad7ae77bdaffa6e630 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
Artikel 36. De arbeiders die betrokken zijn bij de Article 36. Les ouvriers concernés par l'application
toepassing van een in hoofdstuk 4, afdeling 2, of d'un régime de travail visé au chapitre 4, section 2
hoofdstuk 5 bedoelde arbeidsregeling, moeten ou chapitre 5 doivent être occupés dans le cadre
worden tewerkgesteld met een arbeidsovereen- d'un contrat de travail à durée indéterminée ou
komst voor onbepaalde tijd of een arbeidsovereen- d'un contrat de travail pour un travail nettement
komst voor een duidelijk omschreven werk. défini.
```

### pc124-cao-2005-12-22-working-time p-c48c7e928a9dda4ad258b6cb (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
Artikel 32. § 1. Wanneer de in artikel 8 vastgestel- Article 32. § 1 e r . Lorsque le respect de la durée
de wekelijkse duur wordt nageleefd door het invoe- hebdomadaire fixée à l'article 8 est réalisé par
ren van uurregelingen van kortere duur dan de in l'introduction d'horaires d'une durée inférieure à la
```

### pc124-cao-2005-12-22-working-time p-14791ddea49229c8a78465ae (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
artikel 8 van deze overeenkomst voorgeschreven durée fixée à l'article 8 de la présente convention,
duur, mag de minimale dagelijkse arbeidsduur niet la durée minimale de travail par jour ne peut être
korter zijn dan 6 uur inférieure à 6 heures.
```

### pc124-cao-2005-12-22-working-time p-1f79b9ef684a895991786326 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
§ 2. Wanneer de in artikel 8 vastgestelde wekelijk- § 2. Lorsque le respect de la durée hebdomadaire
se duur wordt nageleefd door het toekennen van fixée à l'article 8 est réalisé par l'octroi de jours de
rustdagen, gebeurt de compensatie naar rato van repos, la compensation s'opère à raison d'un jour
één rustdag per acht gepresteerde bijkomende de repos par tranche de 8 heures complémentaires
uren. Zij moet aan de arbeiders worden toegekend prestées. Elle doit être octroyée aux ouvriers
tijdens de ononderbroken période van 12 maan- durant la période ininterrompue de 12 mois visée à
den, bedoeld in artikel 48, zodra: l'article 48 dès que survient:
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
één of meerdere dagen slecht weer voor- une ou plusieurs journées d'intempéries qui, à
komen die, indien er geen rustdagen waren défaut de repos, auraient justifié la mise en
geweest, de tijdelijke werkloosheid van deze chômage temporaire de ces ouvriers;
arbeiders zouden gerechtvaardigd hebben
zich een période van gebrek aan werk une période de manque de travail pour causes
aandient die, indien er geen rustdagen waren économiques qui, à défaut de repos, aurait
geweest, de tijdelijke werkloosheid van deze justifié la mise en chômage temporaire de ces
arbeiders zou gerechtvaardigd hebben. ouvriers.
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
Artikel 57. De collectieve arbeidsovereenkomst Article 57. La convention collective de travail du 5
van 5 juli 2001 betreffende de organisatie van de juillet 2001 portant organisation du régime sectoriel
sectorale regeling van de flexibele arbeidsweek, de la semaine flexible, prolongée pour une durée
verlengd voor een jaar van 1 juli 2005 tôt 30 juni d'un an du 1 e r juillet 2005 au 30 juin 2006, par la
2006 door de collectieve arbeidsovereenkomst van convention collective de travail du 24 juin 2005 est
24 juni 2005, wordt opgeheven op de datum van abrogée à la date d'entrée en vigueur de la cette
inwerkingtreding van deze collectieve arbeidsover- convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldig- Elle reste toutefois d'application pendant la durée
heidsduur tôt 31 december 2007 voor aile goedge- de validité jusqu'au 31 décembre 2007 pour toutes
keurde toetredingen die vôôr 2 december 2005 les adhésions approuvées qui ont été introduites
werden ingediend. avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectie- La prolongation d'un acte ou d'une convention
ve toetredingsovereenkomst gebeurt overeenkom- collective d'adhésion s'effectue conformément aux
stig de bepalingen van deze collectieve arbeids- dispositions de cette convention collective de
overeenkomst. travail.
```

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
Artikel 58. Deze collectieve arbeidsovereenkomst Article 58. La présente convention collective de
treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est
gesloten voor een onbepaalde tijd. conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen met Elle peut être dénoncée par chacune des parties
een opzegtermijn van zes maanden betekend bij moyennant un préavis de six mois notifié par lettre
een ter post aangetekende brief gericht aan de recommandée adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction.
Bouwbedrijf.
CAO 22/12/2005 17 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 10 UREN PER DAG1
2
Collectieve toetredingsovereenkomst van van
de onderneming
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verkiaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time p-7f91a79682ca0a0caf4dd2b9 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
1. Identification de l'employeur
Nom et prénom ou raison sociale:
Domicile ou siège social: Rue
Code postal: Commune:
Téléphone:
Identité de l'employeur 4 :
Fonction:
Numéro d'immatriculation à l'O.N.S.S.:
Nombre de travailleurs (ouvriers et employés) déclarés à l'O.N.S.S. (au 30 juin de
l'année précédant celle de l'adhésion):
2. Introduction du régime sectoriel des 10 heures par jour
2.1. Régime applicable
• En application du régime sectoriel des 10 heures par jour, la durée
hebdomadaire normale de travail de 40 heures peut être augmentée à
concurrence d'un nombre maximum de 10 heures.
• Le crédit hebdomadaire d'heures complémentaires est utilisé au cours
des journées du lundi au vendredi, à raison de deux heures
complémentaires par jour au maximum5.
• La durée hebdomadaire moyenne de travail de 40 heures est
respectée sur une base annuelle par l'introduction d'horaires de travail
```

### pc124-cao-2005-12-22-working-time p-92827e4fef6b1243f03a6eb6 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
d'une durée inférieure à la durée hebdomadaire de 40 heures et/ou par
Ce modèle d'acte d'adhésion ne peut être utilisé que par les entreprises de construction n'ayant pas de
délégation syndicale et occupant moins de 50 travailleurs au 30 juin de l'année qui précède celle de l'adhésion.
; C.C.T. du 22 décembre 2005 - organisation du temps de travail - Chapitre 5. 10 heures par jour.
1
Date de la signature de l'acte d'adhésion dans l'entreprise.
4
Ou de son délégué. L'identité mentionnée ici doit correspondre à celle du signataire figurant à la fin du
formulaire.
' C.-à-d. deux heures de plus que la durée journalière normale de travail inscrite dans le règlement de travail.
l'octroi de jours de repos rémunérés.
2.2. Détermination de la période pour le respect de la durée hebdomadaire
moyenne de travail
La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne
de travail de 40 heures doit être respectée s'étend du
6
au
2.3. Octroi du repos compensatoire
Le respect de la durée hebdomadaire des 40 heures s'opère par l'introduction
d'horaires de travail d'une durée inférieure (durée minimale par jour de 6
```

### pc124-cao-2005-12-22-working-time p-829c3af4cb3e2e90fe57dde8 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
heures au moins) et/ou par l'octroi de jours de repos dès que survient une
journée ou une période d'intempéries ou de manque de travail qui, à défaut de
repos, auraient justifié la mise en chômage temporaire des ouvriers concernés
par l'application du régime.
2.4. Paiement de la rémunération des heures complémentaires
Les heures complémentaires sont rémunérées au taux normal du salaire
horaire de l'ouvrier concerné. La rémunération de ces heures complémen-
taires est payée au moment de l'introduction d'horaires de travail d'une durée
inférieure (durée minimale par jour de 6 heures au moins) et/ou de l'octroi des
jours de repos.
2.5. Horaires de travail alternatifs
Les différents horaires de travail applicables dans l'entreprise en exécution du
régime sectoriel des 10 heures par jour sont mentionnés dans un document
annexé au présent acte d'adhésion, l'ensemble étant joint au règlement de
travail de l'entreprise.
3. Durée de validité de l'acte d'adhésion
Le présent acte d'adhésion est valable du au
Cet acte est établi sous réserve de son approbation par le Comité restreint de la
Commission paritaire de la construction.
4 Déclarations de l'employeur
```

### pc124-cao-2005-12-22-working-time p-80a71aaa840cbd68dfb3dad1 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
Artikel 37. § 1. Bij schorsing van de uitvoering van Article 37. § 1 e r . En cas de suspension de
de arbeidsovereenkomst wegens arbeidsonge- l'exécution du contrat de travail pour cause
schiktheid, is het gewaarborgd loon ten laste van d'incapacité de travail, la rémunération garantie
de werkgever gelijk aan een vijfde van het loon due à charge de l'employeur est égale à un
voor de in artikel 8 bedoelde wekelijkse arbeids- cinquième de la rémunération afférente à la durée
duur. de travail hebdomadaire visée à l'art. 8.
```

### pc124-cao-2005-12-22-working-time p-b86231c5b42aec4efa9d70cb (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-78b32839-97d6-4c50-be07-5c8e21325ea1)

```text
§ 2 De in §1 voorgeschreven regel, geldt onder § 2 La règle définie au § 1 e r s'applique notamment
meer voor: à:
• het loon verloren wegens de carensdag zoals • la rémunération perdue en raison du jour de
bepaald in artikel 52, §1, tweede lid van de wet carence prévu à l'article 52, § 1 e r , deuxième
van 3 juli 1978 betreffende de arbeidsovereen- alinéa, de la loi du 3 juillet 1978 relative aux
komsten; contrats de travail;
• het loon verschuldigd voor een afwezigheids- • la rémunération due pour un jour d'absence
dag bedoeld bij artikel 30 van voornoemde wet visé à l'article 30 de la loi du 3 juillet 1978
van 3 juli 1978 (kort verzuim); précitée (petits chômages);
• het loon verschuldigd voor een feestdag over- • la rémunération due pour un jour férié en
eenkomstig artikel 14 van de wet van 4 januari application de l'article 14 de la loi du 4 janvier
1974 betreffende de feestdagen. 1974 relative aux jours fériés.
```

### pc124-cao-2005-12-22-working-time p-914ef690f303c9b0135d8c17 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-78b32839-97d6-4c50-be07-5c8e21325ea1)

```text
Artikel 38. Tijdens de toepassing van een in Article 38. Pendant la durée d'application d'un
hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde régime de travail visé au chapitre 4, section 2 ou
arbeidsregeling, moet de in artikel 1 bedoelde on- au chapitre 5, l'entreprise visée à l'article 1 e r
dememing zich ertoe verbinden het tewerkstel- s'engage à maintenir le niveau de l'emploi dans
lingspeil in de onderneming te behouden geduren- l'entreprise durant la période d'application.
de de toepassingsperiode.
Afdelina 2 Toetredinqsprocedure Section 2. Procédure d'adhésion
Onderafdelinq 1. ToetredinQsmodaliteiten Sous-section 1. Modalités d'adhésion
```

### pc124-cao-2005-12-22-working-time p-27762598926a4a6086a1fe8e (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-78b32839-97d6-4c50-be07-5c8e21325ea1)

```text
Artikel 39. De toetreding gebeurt voor een période Article 39. L'adhésion s'opère pour une durée
die minimum 1 en maximum 2 toepassingsperio- comportant au minimum une période d'application
den bevat. Onder toepassingsperiode van de rege- et au maximum deux périodes d'application Par
ling, verstaat men de bij artikel 48 bedoelde onon- période d'application du régime, on entend la
derbroken période van 12 maanden. période ininterrompue de 12 mois visée à l'article
48.
CAO 22/12/2005 10 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-54991d22ac6b49efed965e34 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 22 december 2005 CCT du 22 décembre 2005
Arbeidstijdorganisatie Organisation du temps de travail
Hoofdstuk 1 - Algemene beginselen Chapitre 1 - Principes généraux
```

### pc124-cao-2005-12-22-working-time p-85e1ff983ebe350eaf48ef56 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 e r . La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers
van de ondememingen die onder de bevoegdheid des entreprises qui ressortissent à la Commission
van het Paritair Comité voor het Bouwbedrijf paritaire de la construction. Par "ouvriers", on
ressorteren. Onder "arbeiders" wordt verstaan, de entend les ouvriers et les ouvrières.
arbeiders en de arbeidsters.
```

### pc124-cao-2005-12-22-working-time p-bd1c4091ef3c8f16ee1e6d27 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. Cette convention collective de travail a
heeft tôt doel de bepalingen van de arbeidswet van pour objet de compléter les dispositions de la loi du
16 maart 1971 aan te vullen door de voomaamste 16 mars 1971 sur le travail en coordonnant,
bepalingen over de arbeidstijdorganisatie die in het actualisant et en modifiant les principales
Paritair Comité voor het Bouwbedrijf zijn overeen- dispositions relatives à l'organisation du temps de
gekomen, te coôrdineren, te actualiseren en te travail convenues au sein de la Commission
wijzigen. paritaire de la construction.
```

### pc124-cao-2005-12-22-working-time p-15d624a7b82bc7bb327799d3 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
Artikel 40. § 1. De werkgever die tôt de sectorale Article 40. § 1 e r . L'employeur qui adhère au
regeling toetreedt gebruikt, afhankelijk van het régime sectoriel utilise, selon le cas, le formulaire
geval, het toetredingsformulier met als opschrift d'adhésion intitulé "acte d'adhésion" ou
"toetredingsakte" of "collectieve toetredings- "convention collective d'adhésion", dont les
overeenkomst" waarvan de modellen bij deze modèles sont joints en annexe à la présente
overeenkomst zijn gevoegd. convention.
```

### pc124-cao-2005-12-22-working-time p-8e000a28c493bd99444e71f2 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
§ 2. De werkgever stuurt de overeenkomstig de § 2. L'employeur communique au Président de la
bepalingen van lid 1 en 2 van paragraaf 1 onderte- Commission paritaire de la construction la
kende collectieve toetredingsovereenkomst naar convention collective d'adhésion signée confor-
de Voorzitter van het Paritair Comité voor het mément aux dispositions des alinéas 2 et 3 du
Bouwbedrijf. Deze overeenkomst wordt in twee paragraphe 1er. Cette convention est
exemplaren opgestuurd, waarbij de kopie door de communiquée en double exemplaire, la copie étant
werkgever voor eensluidend met het origineel is certifiée conforme à l'original par l'employeur.
verklaard.
Afdelinp 2. Goedkeurinqsprocedure Sous-section 2. Procédure d'approbation
```

### pc124-cao-2005-12-22-working-time p-b329a3d546e3e5d554a6434c (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09)

```text
Artikel 44. Het bestaan van het Beperkt Comité, Article 44. L'existence du Comité restreint, institué
bij artikel 56 van de collectieve arbeidsovereen- au sein de la Commission paritaire de la
komst van *11 mei 1995 betreffende de bevordering construction par l'article 56 de la convention
van de tewerkstelling in 1995-1996 opgericht bin- collective de travail du 11 mai 1995 relative à la
nen het Paritair Comité voor het Bouwbedrijf, wordt promotion de l'emploi en 1995 et 1996, est
voor de geldigheidsduur van deze collectieve ar- prolongée pour la durée de validité de cette
beidsovereenkomst verlengd. Dit Comité beslist convention collective. Ce Comité se prononce sur
over de aanvragen tôt goedkeuring van de toetre- les demandes d'approbation des actes et
dingsakten en -overeenkomsten tôt de sectorale conventions d'adhésion aux régimes sectoriels.
regelingen.
CAO 22/12/2005 12 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-c9193ac3896d8796b5a6f5c2 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09)

```text
Artikel 45. § 1. Het Beperkt Comité spreekt zich uit Article 45. § 1 e r . Le Comité restreint se prononce
bij gemotiveerde beslissing. par décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des mem-
van de aanwezige leden, binnen een termijn van bres présents, dans un délai de six semaines à
zes weken vanaf de datum waarop de Voorzitter dater du jour de la réception, par le Président de la
van het Paritair comité het volledige dossier heeft Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Be- Sur demande motivée d'un membre du Comité
perkt Comité, kan de bij lid 1 bedoelde termijn van restreint, le délai de six semaines visé à l'alinéa 1 e '
zes weken met twee weken worden verlengd. De peut être prolongé d'une période de deux semai-
Voorzitter van het Paritair comité brengt de werk- nes. Le Président de la Commission paritaire in-
gever op de hoogte van de verlenging van de ter- forme l'employeur de la prolongation du délai.
mijn.
```

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
72200 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2006 — 5091 [C − 2006/12428] F. 2006 — 5091 [C − 2006/12428]
24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen 24 SEPTEMBRE 2006. — Arrêté royal rendant obligatoire la conven-
verbindend wordt verklaard de collectieve arbeidsovereenkomst tion collective de travail du 22 décembre 2005, conclue au sein de la
van 22 december 2005, gesloten in het Paritair Comité voor het Commission paritaire de la construction, relative à l’organisation
bouwbedrijf, betreffende de arbeidstijdorganisatie (1) du temps de travail (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 24 september 2006. Donné à Bruxelles, le 24 septembre 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota’s Notes
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 22 december 2005 Convention collective de travail du 22 décembre 2005
Arbeidstijdorganisatie (Overeenkomst geregistreerd Organisation du temps de travail (Convention enregistrée
op 23 februari 2006 onder het nummer 78810/CO/124) le 23 février 2006 sous le numéro 78810/CO/124)
HOOFDSTUK I. — Algemene beginselen CHAPITRE Ier. — Principes généraux
er
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-74f189313191ff89daab2d55 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1 . La présente convention collective de travail s’applique
de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises qui ressortissent à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-66a1e38918ef52bef0ce542a (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
Art. 57. De collectieve arbeidsovereenkomst van 5 juli 2001 betref- Art. 57. La convention collective de travail du 5 juillet 2001 portant
fende de organisatie van de sectorale regeling van de flexibele organisation du régime sectoriel de la semaine flexible, prolongée pour
arbeidsweek, verlengd voor een jaar van 1 juli 2005 tot 30 juni 2006 door une durée d’un an du 1er juillet 2005 au 30 juin 2006, par la convention
de collectieve arbeidsovereenkomst van 24 juni 2005, wordt opgeheven collective de travail du 24 juin 2005 est abrogée à la date d’entrée en
op de datum van inwerkingtreding van deze collectieve arbeidsover- vigueur de la présente convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldigheidsduur tot Elle reste toutefois d’application pendant la durée de validité
31 december 2007 voor alle goedgekeurde toetredingen die vóór jusqu’au 31 décembre 2007 pour toutes les adhésions approuvées qui
2 december 2005 werden ingediend. ont été introduites avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectieve toetredingsover- La prolongation d’un acte ou d’une convention collective d’adhésion
eenkomst gebeurt overeenkomstig de bepalingen van deze collectieve s’effectue conformément aux dispositions de cette convention collective
arbeidsovereenkomst. de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-5c09db3f4534820de13fceff (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
Art. 58. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 58. La présente convention collective de travail entre en vigueur
1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd. le 1er janvier 2006. Elle est conclue pour une durée indéterminée.
Zij kan worden opgezegd door één van de partijen met een Elle peut être dénoncée par chacune des parties moyennant un
opzegtermijn van zes maanden betekend bij een ter post aangetekende préavis de six mois notifié par lettre recommandée adressée au
brief gericht aan de voorzitter van het Paritair Comité voor het président de la Commission paritaire de la construction.
bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 24 septembre 2006.
24 september 2006.
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
72208 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72209
72210 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72211
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72212 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72213
72214 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3edf293105fda25cbf24b70d (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72215
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72216 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72217
72218 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72219
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72220 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72221
72222 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72223
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72224 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72225
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-883c1b44-21a8-4a67-810e-20df01428899, lk-acf396ee-61f0-4885-9c8e-2e95433f5aff, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### pc124-cao-2008-11-27-availability-time p-e2083893f93c3b9109e1ac8c (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 1. Deze CAO is van toepassing op Article 1 e r . Cette CCT s'applique aux employeurs
werkgevers van de ondememingen die ressorteren des entreprises ressortissant à la Commission
onder het Paritair Comité voor het Bouwbedrijf en paritaire de la Construction et aux ouvriers qu'ils
op de arbeiders die zij tewerkstellen. occupent.
Onder arbeiders wordt verstaan de arbeiders en de Par ouvriers, on entend les ouvriers et les
arbeidsters. ouvrières.
```

### pc124-cao-2008-11-27-availability-time p-79a16e28f343ada90bb22891 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 2. Deze CAO regelt de procédure die de Article 2. Cette CCT fixe la procédure que les
ondememingen voor handel in bouwmaterialen entreprises du commerce de matériaux de
moeten volgen voor de toepassing van de construction doivent suivre pour l'application du
beschikbaarheidtijd op de arbeiders die als temps de disponibilité aux ouvriers occupés en tant
chauffeur of als aangestelde tewerkgesteld zijn que chauffeur ou préposé à des activités de
aan werken van vervoer. transport.
Hoofdstuk 2 - Procédure Chapitre 2 - Procédure
```

### pc124-cao-2008-11-27-availability-time p-7228d4a50c7bcced532de935 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 3. De invoering van de voorziene Article 3. L'introduction du temps de disponibilité
beschikbaarheidtijd voor de ondememingen en de prévisible pour les entreprises et les ouvriers visés
arbeiders bedoeld in artikel 2 kan enkel gebeuren à l'article 2 ne peut que se faire moyennant
mits machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la
Bouwbedrijf. Construction.
De aanvraag tôt machtiging moet ingediend La demande d'autorisation doit être introduite
worden bij de Voorzitter van het Paritair Comité auprès du Président de la Commission paritaire de
door toedoen van een werkgeversorganisatie die la Construction par l'entremise d'une organisation
deze CAO heeft ondertekend of door de betrokken patronale signataire de la présente CCT ou
onderneming rechtstreeks bij middel van een directement par l'entreprise intéressée, à l'aide
bijzonder formulier. d'un formulaire spécial.
Hoofdstuk 3 - Geldigheid Chapitre 3 - Validité
```

### pc124-cao-2008-11-27-availability-time p-7e335bf68b084bf5b22fc796 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 4. Deze CAO vervangt de CAO van 5 juli Article 4. La présente CCT remplace la CCT du 5
2001 over de vaststelling van nadere regels inzake juillet 2001 portant fixation des règles d'application
de toepassing van de wachttijd voor bepaalde du temps d'attente pour certaines entreprises qui
ondernemingen die ressorteren onder het Paritair ressortissent à la Commission paritaire de la
Comité voor het Bouwbedrijf. Construction.
Zij treedt in werking op 26 augustus 2008, de Elle entre en vigueur le 26 août 2008, date de
datum van publicatie in het Belgisch Staatsblad publication de l'arrêté royal du 12 août 2008 relatif
van het Koninklijk Besluit van 12 augustus 2008 à la durée du travail du personnel occupé dans
betreffende de arbeidsduur van het personeel certaines entreprises ressortissant à la commission
tewerkgesteld in sommige ondernemingen die paritaire de la construction. Elle est conclue pour
ressorteren onder het Paritair Comité voor het une durée indéterminée.
Bouwbedrijf. Zij is gesloten voor een onbepaalde
tijd.
Zij kan opgezegd worden mits een vooropzeg van Elle peut être dénoncée moyennant un préavis de
6 maanden, betekend bij een ter post aangetekend six mois notifié par lettre recommandée adressée
schrijven gericht aan de Voorzitter van het Paritair au Président de la Commission Paritaire de la
Comité voor het Bouwbedrijf. Construction.
```

### pc124-cao-2014-06-12-working-time-organisation p-119962e3159f3a08032b7d52 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 12. Er wordt een artikel 53b1s toegevoegd Article 12. Un article 53bis est ajouté dans le
in Hoofdstuk 7 (Andere arbeidsregelingen) van de Chapitre 7 (Autres régimes de travail) de la CCT du
CAO van 22 december 2005. Dit artikel luidt ais 22 décembre 2005. Cet article est libellé comme
volgt: suit:
"Artikel 53bis. § 1. Bi] afwijking van artikel 4,2° van "Article 53bis. § 1 er. Par dérogation à l'article 4, 2°
de wet van 6 april 1960 betreffende de uitvoering de la loi du 6 avril 1960 concernant l'exécution de
van bouvvwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article 1 er d'occuper le
zaterdag studenten te werk te stellen die samedi des étudiants qui suivent un enseignement
bouwonderwijs volgen. Deze tewerkstelling heeft construction. Cette occupation s'effectue
plaats overeenkomstig de regels betreffende de conformément aux règles relatives à l'occupation
tewerkstelling van studenten, meer bepaald met des étudiants, notamment en ce qui concerne la
betrekking tot de veiligheidsreglementering. Een réglementation de la sécurité. Une CCT distincte
afzonderlijke CAO regelt de procedureregels en de détermine les règles de procédure et les modalités
bijzondere voorwaarden voor deze tewerkstelling." particulières relatives à cette occupation."
Hoofdstuk 5— Wijziging van de CAO van 27 Chapitre 5— Modification à la CCT du 27
november 2008 novembre 2008
```

### pc124-cao-2014-06-12-working-time-organisation p-62e7e8e2ccfe2933185c0027 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT
van 27 november 2008 worden de termen du 27 novembre 2008, les termes «arrêté royal du
`koninklijk besluit van 12 augustus 2008' vervangen 12 août 2008» sont remplacés par «arrêté royal du
door `koninklijk besluit van 12 juli 2009'. Deze 12 juillet 2009». Cette modification entre en vigueur
wijziging treedt in werking op de datum waarop het à la date d'entrée en vigueur de l'arrêté royal du 12
koninklijk besluit van 12 juli 2009 van kracht wordt. juillet 2009.
Hoofdstuk 6 — Geldigheidsduur Chapitre 6 — Durée de validité
```

### pc124-cao-2014-06-12-working-time-organisation p-8f9a966615213d70d76ebe81 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 14. § 1. Deze CAO is gesloten voor een Article 14. § 1. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le
2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une
opgezegd met in achtneming van een des parties, moyennant un préavis de six mois,
qpzeggingstermijn van zes maanden. De signifié par lettre recommandée au Président de la
opzegging wordt betekend bij aangetekend Commission paritaire de la construction.
schrijven, gericht aan de Voorzitter van het Paritair
Comité voor het Bouwbedrijf.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-828d324ceb43c91736ea514e (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Tekst
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-0a169506cffeeaf48dd9c3c5 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 1. Dit besluit is van toepassing op de werklieden die, in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren :
1° als chauffeur belast zijn met het vervoer van materialen en gereedschap naar de werven van de onderneming;
2° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen voor handel in bouwmaterialen;
3° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen die gebruiksklaar beton produceren en/of leveren.
Onder aangestelde wordt verstaan het niet-rijdend personeel belast met het laden en lossen van de vrachtwagens.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-61c1ead270085e8ff747f2e7 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 2. Voor de vaststelling van de arbeidsduur worden de wachttijden bij het laden of lossen, en de wachttijden tengevolge van rijverboden niet als arbeidstijd beschouwd.
Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 1° en 2°, zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.
Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 3°, zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-58498185e52e5058354349be (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 3. Voor de vaststelling van de arbeidsduur van het niet-rijdend personeel aangesteld tot laden en lossen wordt de voorziene beschikbaarheidstijd gedurende dewelke de arbeider ter beschikking staat van de werkgever, alhoewel hij geen prestatie kan leveren noch een andere bijkomende activiteit kan uitoefenen wegens de afwezigheid van voertuigen en/of van goederen waarmede hij zich zou moeten bezighouden, niet als arbeidstijd beschouwd.
Voor de aangestelde bedoeld in artikel 1, 2° zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.
Voor de aangestelde bedoeld in artikel 1, 3° zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-9900133db53b0fd50d9e2787 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 4. De werkgever die een mobiele werknemer tewerkstelt, verzoekt hem schriftelijk een overzicht te geven van de bij een andere werkgever gepresteerde arbeidstijd als mobiele werknemer. De mobiele werknemer verstrekt deze gegevens eveneens schriftelijk.
Voor de toepassing van dit artikel wordt onder mobiele werknemer verstaan de werknemer die vervoersactiviteiten uitvoert.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-1146530bd3a73ce732273b7b (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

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
Dossiernummer : 2009071216
Naar boven
Naar boven
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-aa353895127b5b22263e92bc (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Titel
2009202306
12 JULI 2009. - Koninklijk besluit betreffende de arbeidsduur van het personeel tewerkgesteld in sommige ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (PC 124)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 14 augustus 2009
Nummer: 2009202306
bladzijde: 54282
Dossiernummer: 2009-07-12/16
Inwerkingtreding : 14 augustus 2009
Deze tekst wijzigt de volgende tekst:
2008013103
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-3c7f0fccacf6a5071dfa11bb (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Inhoudstafel
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-a2bb0f3293ed0cdf698b30d6 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 5. Het koninklijk besluit van 12 augustus 2008 betreffende de arbeidsduur van het personeel tewerkgesteld in sommige ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf wordt opgeheven.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-6b76761dc4d9830735bae680 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 6. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt.
```

### pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10 p-a4dd0e47ea7a6aaa62093b4c (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
BELGISCH STAATSBLAD — 18.10.2010 — MONITEUR BELGE 61981
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 3554 [2010/204537] F. 2010 — 3554 [2010/204537]
10 SEPTEMBER 2010. — Koninklijk besluit waarbij algemeen 10 SEPTEMBRE 2010. — Arrêté royal rendant obligatoire la conven-
verbindend wordt verklaard de collectieve arbeidsovereenkomst tion collective de travail du 27 novembre 2008, conclue au sein de
van 27 november 2008, gesloten in het Paritair Comité voor het la Commission paritaire de la construction, relative à la fixation des
bouwbedrijf, betreffende de vaststelling van nadere regels inzake règles d’application du temps de disponibilité prévisible pour
de toepassing van de voorziene beschikbaarheidtijd voor bepaalde certaines entreprises qui ressortissent à la Commission paritaire de
ondernemingen die ressorteren onder het Paritair Comité voor het la construction (1)
bouwbedrijf (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10 p-9b2699f68456855cb3380f8a (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10 p-dc4ea1817e2226447f5f5c67 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 27 november 2008, du 27 novembre 2008, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à la fixation des règles
vaststelling van nadere regels inzake de toepassing van de voorziene d’application du temps de disponibilité prévisible pour certaines
beschikbaarheidtijd voor bepaalde ondernemingen die ressorteren entreprises qui ressortissent à la Commission paritaire de la construc-
onder het Paritair Comité voor het bouwbedrijf. tion.
```

### pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10 p-7e16d4b7406a41eb1f3910c1 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le Ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 10 september 2010. Donné à Bruxelles, le 10 septembre 2010.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 27 november 2008 Convention collective de travail du 27 novembre 2008
Vaststelling van nadere regels inzake de toepassing van de voorziene Fixation des règles d’application du temps de disponibilité prévisible
beschikbaarheidtijd voor bepaalde ondernemingen die ressorteren pour certaines entreprises qui ressortissent à la Commission paritaire
onder het Paritair Comité voor het bouwbedrijf (Overeenkomst de la construction (Convention enregistrée le 17 mars 2009 sous le
geregistreerd op 17 maart 2009 onder het nummer 91407/CO/124) numéro 91407/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10 p-96d6514ea9d18895aede8f82 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
```

### pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10 p-1c4175ace34b0f932aaaf301 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 3. De invoering van de voorziene beschikbaarheidtijd voor de Art. 3. L’introduction du temps de disponibilité prévisible pour les
ondernemingen en de arbeiders bedoeld in artikel 2 kan enkel gebeuren entreprises et les ouvriers visés à l’article 2 ne peut que se faire
mits machtiging van het Paritair Comité voor het bouwbedrijf. moyennant l’autorisation de la Commission paritaire de la construc-
tion.
De aanvraag tot machtiging moet ingediend worden bij de voorzitter La demande d’autorisation doit être introduite auprès du président
van het Paritair Comité voor het bouwbedrijf door toedoen van een de la Commission paritaire de la construction par l’entremise d’une
werkgeversorganisatie die deze collectieve arbeidsovereenkomst heeft organisation patronale signataire de la présente convention collective
ondertekend of door de betrokken onderneming rechtstreeks bij middel de travail ou directement par l’entreprise intéressée, à l’aide d’un
van een bijzonder formulier. formulaire spécial.
61982 BELGISCH STAATSBLAD — 18.10.2010 — MONITEUR BELGE
HOOFDSTUK III. — Geldigheid CHAPITRE III. — Validité
```

### pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10 p-0acc9938bea341dba7a6d349 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 4. Deze collectieve arbeidsovereenkomst vervangt de collec- Art. 4. La présente convention collective de travail remplace la
tieve arbeidsovereenkomst van 5 juli 2001 over de vaststelling van convention collective de travail du 5 juillet 2001 portant fixation des
nadere regels inzake de toepassing van de wachttijd voor bepaalde règles d’application du temps d’attente pour certaines entreprises qui
ondernemingen die ressorteren onder het Paritair Comité voor het ressortissent à la Commission paritaire de la construction.
bouwbedrijf.
Zij treedt in werking op 26 augustus 2008, de datum van publicatie in Elle entre en vigueur le 26 août 2008, date de publication au Moniteur
het Belgisch Staatsblad van het koninklijk besluit van 12 augustus 2008 belge de l’arrêté royal du 12 août 2008 relatif à la durée du travail du
betreffende de arbeidsduur van het personeel tewerkgesteld in som- personnel occupé dans certaines entreprises ressortissant à la Commis-
mige ondernemingen die ressorteren onder het Paritair Comité voor het sion paritaire de la construction. Elle est conclue pour une durée
bouwbedrijf. Zij is gesloten voor een onbepaalde tijd. indéterminée.
Zij kan opgezegd worden mits een vooropzeg van zes maanden, Elle peut être dénoncée moyennant un préavis de six mois, notifié par
betekend bij een ter post aangetekend schrijven gericht aan de lettre recommandée adressée au président de la Commission paritaire
voorzitter van het Paritair Comité voor het bouwbedrijf. de la construction.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 10 septembre 2010.
10 september 2010.
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
*
```

### pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10 p-c373fe44880229554d4217e7 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 3555 [2010/204401] F. 2010 — 3555 [2010/204401]
10 SEPTEMBER 2010. — Koninklijk besluit waarbij algemeen 10 SEPTEMBRE 2010. — Arrêté royal rendant obligatoire la conven-
verbindend wordt verklaard de collectieve arbeidsovereenkomst tion collective de travail du 29 avril 2010, conclue au sein de la
van 29 april 2010, gesloten in het Paritair Comité voor de non-ferro Commission paritaire des métaux non-ferreux, relative à la consti-
metalen, betreffende de oprichting van de VZW ″Tewerkstellings- tution de l’ASBL ″Fonds pour l’emploi et la formation des ouvriers
en opleidingsfonds voor de arbeiders van de non-ferro sector″ (1) du secteur des non-ferreux″ (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 7 januari 1958 betreffende de fondsen voor Vu la loi du 7 janvier 1958 concernant les fonds de sécurité
bestaanszekerheid, inzonderheid op artikel 2; d’existence, notamment l’article 2;
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de
arbeidsovereenkomsten en de paritaire comités, inzonderheid op travail et les commissions paritaires, notamment l’article 28;
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### pc124-barema-a-2026-02-01 p-5293f9767862e09d18246b3f (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
CONSTRUCTION/BOUW - CP/PC 124
Terugbetaling reiskosten /
Remboursement frais de transport
NOUVEAUX BAREMES VALABLE A PARTIR DU 1 FEVRIER 2026
NIEUWE BAREMAS GELDIG VANAF 1 FEBRUARI 2026
BAREME A: OUVRIERS QUI SE DEPLACENT PAR CHEMIN DE FER /
BAREMA A: ARBEIDERS DIE ZICH VERPLAATSEN PER TREIN
Distance en km Déplacement quotidien Indemnité de mobilité
Montant hebdomadaire Montant journalier
1 14,30
2 14,30
3 14,30
4 15,50
5 16,80 0,4350
6 17,90 0,5220
7 19,00 0,6090
8 20,00 0,6960
9 21,10 0,7830
10 22,20 0,8700
11 23,30 0,9570
```

### pc124-barema-a-2026-02-01 p-1bf76ba01393078b0c34828f (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
12 24,30 1,0440
13 25,50 1,1310
14 26,50 1,2180
15 27,50 1,3050
16 28,50 1,3920
17 29,50 1,4790
18 31,00 1,5660
19 32,00 1,6530
20 33,00 1,7400
21 34,00 1,8270
22 35,00 1,9140
23 36,00 2,0010
24 37,00 2,0880
25 38,50 2,1750
26 39,50 2,2620
27 40,50 2,3490
28 41,50 2,4360
29 42,50 2,5230
30 43,50 2,6100
31 45,50 2,6970
```

### pc124-barema-a-2026-02-01 p-7182b9587c0d1a74a9359b8f (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
32 45,50 2,7840
33 45,50 2,8710
34 48,00 2,9580
35 48,00 3,0450
36 48,00 3,1320
37 51,00 3,2190
38 51,00 3,3060
39 51,00 3,3930
40 53,00 3,4800
41 53,00 3,5670
42 53,00 3,6540
43 56,00 3,7410
CONSTRUCTION/BOUW - CP/PC 124
Terugbetaling reiskosten /
Remboursement frais de transport
NOUVEAUX BAREMES VALABLE A PARTIR DU 1 FEVRIER 2026
NIEUWE BAREMAS GELDIG VANAF 1 FEBRUARI 2026
BAREME A: OUVRIERS QUI SE DEPLACENT PAR CHEMIN DE FER /
BAREMA A: ARBEIDERS DIE ZICH VERPLAATSEN PER TREIN
44 56,00 3,8280
```

### pc124-barema-a-2026-02-01 p-124264878b46b04bf235a62c (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
45 56,00 3,9150
46 59,00 4,0020
47 59,00 4,0890
48 59,00 4,1760
49 61,00 4,2630
50 61,00 4,3500
51 61,00 4,4370
52 63,00 4,5240
53 63,00 4,6110
54 63,00 4,6980
55 65,00 4,7850
56 65,00 4,8720
57 65,00 4,9590
58 67,00 5,0460
59 67,00 5,1330
60 67,00 5,2200
61 69,00 5,3070
62 69,00 5,3940
63 69,00 5,4810
64 69,00 5,5680
```

### pc124-barema-a-2026-02-01 p-f6262d52a22b583cbce2914a (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
65 69,00 5,6550
66 73,00 5,7420
67 73,00 5,8290
68 73,00 5,9160
69 73,00 6,0030
70 73,00 6,0900
71 76,00 6,1770
72 76,00 6,2640
73 76,00 6,3510
74 76,00 6,4380
75 76,00 6,5250
76 79,00 6,6120
77 79,00 6,6990
78 79,00 6,7860
79 79,00 6,8730
80 79,00 6,9600
81 82,00 7,0470
82 82,00 7,1340
83 82,00 7,2210
84 82,00 7,3080
```

### pc124-barema-a-2026-02-01 p-8f4aa5205636d91580a29c37 (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
85 82,00 7,3950
86 85,00 7,4820
87 85,00 7,5690
88 85,00 7,6560
CONSTRUCTION/BOUW - CP/PC 124
Terugbetaling reiskosten /
Remboursement frais de transport
NOUVEAUX BAREMES VALABLE A PARTIR DU 1 FEVRIER 2026
NIEUWE BAREMAS GELDIG VANAF 1 FEBRUARI 2026
BAREME A: OUVRIERS QUI SE DEPLACENT PAR CHEMIN DE FER /
BAREMA A: ARBEIDERS DIE ZICH VERPLAATSEN PER TREIN
89 85,00 7,7430
90 85,00 7,8300
91 88,00 7,9170
92 88,00 8,0040
93 88,00 8,0910
94 88,00 8,1780
95 88,00 8,2650
96 91,00 8,3520
97 91,00 8,4390
```

### pc124-barema-a-2026-02-01 p-a6bfd2542f1edef55c035ef0 (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
98 91,00 8,5260
99 91,00 8,6130
100 91,00 8,7000
101 94,00 8,7870
102 94,00 8,8740
103 94,00 8,9610
104 94,00 9,0480
105 94,00 9,1350
106 98,00 9,2220
107 98,00 9,3090
108 98,00 9,3960
109 98,00 9,4830
110 98,00 9,5700
111 101,00 9,6570
112 101,00 9,7440
113 101,00 9,8310
114 101,00 9,9180
115 101,00 10,0050
116 104,00 10,0920
117 104,00 10,1790
```

### pc124-barema-a-2026-02-01 p-7cba584290d00054aef05195 (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
118 104,00 10,2660
119 104,00 10,3530
120 104,00 10,4400
121 107,00 10,5270
122 107,00 10,6140
123 107,00 10,7010
124 107,00 10,7880
125 107,00 10,8750
126 110,00 10,9620
127 110,00 11,0490
128 110,00 11,1360
129 110,00 11,2230
130 110,00 11,3100
131 113,00 11,3970
132 113,00 11,4840
133 113,00 11,5710
CONSTRUCTION/BOUW - CP/PC 124
Terugbetaling reiskosten /
Remboursement frais de transport
NOUVEAUX BAREMES VALABLE A PARTIR DU 1 FEVRIER 2026
```

### pc124-barema-a-2026-02-01 p-eb7e786bb257c8101225f889 (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
NIEUWE BAREMAS GELDIG VANAF 1 FEBRUARI 2026
BAREME A: OUVRIERS QUI SE DEPLACENT PAR CHEMIN DE FER /
BAREMA A: ARBEIDERS DIE ZICH VERPLAATSEN PER TREIN
134 113,00 11,6580
135 113,00 11,7450
136 116,00 11,8320
137 116,00 11,9190
138 116,00 12,0060
139 116,00 12,0930
140 116,00 12,1800
141 119,00 12,2670
142 119,00 12,3540
143 119,00 12,4410
144 119,00 12,5280
145 119,00 12,6150
146 123,00 12,7020
147 123,00 12,7890
148 123,00 12,8760
149 123,00 12,9630
150 123,00 13,0500
```

### pc124-travel-cao-2019-binding-2020-09-06 p-07202676326dc00d245a7580 (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt als werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart of op de website van de NMBS (afstand te raadplegen via de module "Welk biljet of abonnement past bij mij?" onder "Biljetten en abonnementen" op www.belgiantrain.be).
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting, wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Google Maps beschikbaar op het internet (https://www.google.be/maps). Bij het gebruik van deze routeplanner moet rekening gehouden worden met het reëel afgelegde traject.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-85a59317d3973ab6969be3e4 (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste kilometer.
Voor de arbeiders die zich met de trein verplaatsten, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart of op de website van de NMBS.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze collectieve arbeidsovereenkomst, wordt neergelegd op de Griffie van de Administratie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-64c733c503a868bb4f127292 (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-954001785c527da755c820e5 (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 2. Voor de arbeiders die zich met de trein verplaatsen, is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-d7f0a0db5d684e3ca911dec5 (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 3. Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel. Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale afgelegde afstand per dag Mobiliteitsvergoeding per km heen en terug Distance totale réellement parcourue par jour Indemnité de mobilité par km aller et retour
0 tot 59 km 0,0619 EUR 0 à 59 km 0,0619 EUR
60 tot 77 km 0,0676 EUR 60 à 77 km 0,0676 EUR
78 tot 103 km 0,0700 EUR 78 à 103 km 0,0700 EUR
104 tot 129 km 0,0724 EUR 104 à 129 km 0,0724 EUR
130 tot 155 km 0,0773 EUR 130 à 155 km 0,0773 EUR
156 tot 207 km 0,0818 EUR 156 à 207 km 0,0818 EUR
208 tot 259 km 0,0844 EUR 208 à 259 km 0,0844 EUR
260 km en meer 0,0868 EUR 260 km et plus 0,0868 EUR
```

### pc124-cao-2005-12-22-working-time p-d4115ea9d46aa56f7158a392 (context by lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tôt het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2005-12-22-working-time p-a69b4039acd31f4d4a276269 (cited by lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09)

```text
Artikel 46. De Voorzitter van het Paritair comité Article 46. Le président de la Commission paritaire
brengt de werkgever binnen 8 dagen op de hoogte informe l'employeur dans les 8 jours de la décision
van de beslissing van het beperkt comité. arrêtée par le Comité restreint.
Indien binnen de in artikel 45 bedoelde termijn A défaut d'une décision dans le délai visé à l'article
geen beslissing wordt genomen, wordt de toetre- 45, la convention d'adhésion ou l'acte d'adhésion
dingsovereenkomst of -akte als goedgekeurd be- est considéré comme ayant été approuvé.
schouwd.
In geval van een gemotiveerde weigering tôt goed- En cas de refus motivé d'approbation dans le délai
keuring binnen de in artikel 45 bedoelde termijn, visé à l'article 45, la convention ou l'acte d'adhé-
kan de toetredingsovereenkomst of -akte niet wor- sion ne peuvent être considérés comme ayant été
den beschouwd als opgesteld in uitvoering van établis en exécution de cette convention.
huidige overeenkomst.
Onderafdelina 3 Uitvoehna Sous-section 3. Mise en oeuvre
```

### pc124-cao-2005-12-22-working-time p-a3dc2c4bcb7313d4faed831d (context by lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09)

```text
Artikel 47 § 1. De werkgever voegt de uurroosters Article 47. § 1 e r . L'employeur joint les horaires de
bij zijn arbeidsreglement. Die toevoeging brengt, travail à son règlement de travail. Cet ajout
tijdens de toepassingsduur, van rechtswege de entraîne de plein droit modification du règlement
wijziging van het arbeidsreglement mee. de travail pendant la période d'application.
```

### pc124-cao-2005-12-22-working-time p-13557efdf521117ee6a05f38 (context by lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par la
elementen bevat. présente convention.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-5195610e57855aa4aa3f4587 (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 7. Als de eco-cheques voor het eerst aan de betrokken werknemers worden afgegeven, informeert de werkgever hen met alle dienstige middelen over de inhoud van de in artikel 3 van deze overeenkomst genoemde lijst.
HOOFDSTUK V. - Wijze van berekening van het aantal aan de werknemers toe te kennen eco-cheques
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-b89479c0846d006c68adc35c (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 8. § 1. Voor de werknemers die in de loop van het betreffende kalenderjaar in dienst zijn getreden van de werkgever of hem hebben verlaten, gebeurt de berekening van het aantal aan hen toe te kennen eco-cheques op zijn minst pro rata temporis van de periodes gedurende welke zij op basis van een arbeidsovereenkomst bij die werkgever waren tewerkgesteld tijdens het betreffende kalenderjaar.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-645a626208329011953d9970 (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
§ 2. De in § 1 van dit artikel vastgestelde regel geldt ook bij een verandering van personeelscategorie.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-ca01f3724b1f31c26668eb19 (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
§ 3. In geval van schorsing van de arbeidsovereenkomst tijdens het betreffende kalenderjaar gebeurt de berekening van het aantal toe te kennen eco-cheques op zijn minst rekening houdend met het aantal dagen waarvoor de betrokken werknemers loon of vakantiegeld hebben gekregen.
Met dagen waarvoor de werknemers loon hebben gekregen worden gelijkgesteld :
1° de dagen moederschapsverlof als bedoeld in artikel 39 van de arbeidswet van 16 maart 1971;
2° de dagen arbeidsongeschiktheid gedekt door een vergoeding die wordt toegekend overeenkomstig de collectieve arbeidsovereenkomst nr. 12bis van 26 februari 1979 tot aanpassing van de collectieve arbeidsovereenkomst nr. 12 van 28 juni 1973 betreffende het toekennen van een gewaarborgd maandloon aan de werklieden in geval van arbeidsongeschiktheid ingevolge ziekte, ongeval van gemeen recht, arbeidsongeval of beroepsziekte aan de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
3° de dagen arbeidsongeschiktheid gedekt door een vergoeding die wordt toegekend overeenkomstig de collectieve arbeidsovereenkomst nr. 13bis van 26 februari 1979 tot aanpassing van de collectieve arbeidsovereenkomst nr. 13 van 28 juni 1973 betreffende het toekennen van een gewaarborgd maandloon aan sommige bedienden in geval van arbeidsongeschiktheid ingevolge ziekte, ongeval van gemeen recht, arbeidsongeval of beroepsziekte aan de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
HOOFDSTUK VI. - Slotbepalingen
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-09e8d20d1e90c7302fe01e7d (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 9. Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd. Zij treedt in werking op dezelfde dag als de bepalingen van het koninklijk besluit tot invoeging van een artikel 19quater in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van twaalf maanden.
Bij een opzegging blijft de in artikel 3 van deze overeenkomst genoemde lijst na de opzegging in ieder geval gelden voor de eco-cheques die al aan de werknemers werden toegekend.
De organisatie die het initiatief tot herziening of opzegging neemt, moet de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 juni 2009.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen,
Mevr. J. MILQUET
Bijlage bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques
LIJST VAN ECOLOGISCHE PRODUCTEN EN DIENSTEN DIE IN AANMERKING KOMEN VOOR BETALING MET ECO-CHEQUES
I. Energiebesparing
A. Aankoop en/of plaatsing (door geregistreerde aannemers) van producten en diensten die voldoen aan de criteria van de in artikel 145, 24° van het wetboek inkomstenbelastingen bepaalde federale fiscale verminderingen met het oog op energiebesparing;
B. Producten en diensten die in één van de Gewesten op 1 december 2008 of later, in aanmerking komen voor regionale subsidies in het kader van het beleid inzake rationeel energiegebruik, met inbegrip van de regionale subsidies voor de aankoop van energiezuinige elektrische apparaten.
C. Aankoop van producten die specifiek zijn bestemd voor de isolatie van woningen;
D. Aankoop van spaarlampen, TL-lampen en LED-verlichting;
E. Elektrische apparaten die uitsluitend werken op zonne-energie of op handmatig geproduceerde energie.
II. Waterbesparing
A. Spaardouchekop;
B. Recuperatietank voor regenwater;
C. Hulpstuk voor waterbesparing op kranen;
D. Spoelbak voor toiletten met spaarknop.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-390c85ab44cfae2b887dd1b0 (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 JUNI 2009. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-9967b8fb2f8602d2ba767ce0 (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-0ba72f00b8fe57a147ab554b (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 juni 2009.
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen,
Mevr. J. MILQUET
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009
Eco-cheques (Overeenkomst geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op het interprofessioneel akkoord van 22 december 2008 voor de onderhandelingen op sector- en ondernemingsvlak in de periode 2009-2010 - Bijdrage tot het herstel van het vertrouwen, meer bepaald de akkoorden van de sociale partners met betrekking tot de koopkracht van de werknemers;
Overwegende dat het interprofessioneel akkoord voorziet in de uitwerking van een regeling van vrijstelling, voor werkgever en werknemer, van belastingen en sociale bijdragen bij de toekenning van "groene cheques" (de zogenaamde eco-cheques) bestemd voor de aankoop van ecologische producten en diensten;
Overwegende dat de ecologische producten en diensten die met eco-cheques kunnen worden aangekocht, de informatieverstrekking aan de werknemers en de wijze van berekening van het aantal aan de werknemers toe te kennen ecocheques precies moeten worden vastgesteld;
Hebben de navolgende interprofessionele organisaties van werkgevers en van werknemers :
- het Verbond van Belgische Ondernemingen;
```

### nar-cao-98bis-binding-royal-decree p-e3d9287a0b6471a1e66c35aa (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Artikel 1. In de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques wordt een artikel 5bis ingevoegd, luidende :
"Art. 5bis. Tegelijk met de hem bezorgde informatie wordt de werknemer die de werkgever verlaat in kennis gesteld van het aantal ecocheques die hem moeten worden toegekend en van het ogenblik waarop die ecocheques hem effectief zullen worden afgegeven.".
```

### nar-cao-98bis-binding-royal-decree p-7a34097b7b3ca0860d51fd29 (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 2. In artikel 6, § 1, van dezelfde collectieve arbeidsovereenkomst wordt een tweede alinea ingevoegd, luidende :
"De gewone inactiviteitsdagen vormen geen onderbreking van de in de vorige alinea bedoelde periodes voor zover ze tussen twee van die periodes liggen. Die dagen moeten in aanmerking worden genomen voor de vaststelling van de duur van de tewerkstellingsperiode."
```

### nar-cao-98bis-binding-royal-decree p-c645a61b5706043d231463a8 (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Art. 3. In artikel 6, § 3, eerste alinea van dezelfde collectieve arbeidsovereenkomst worden de woorden "of vakantiegeld" opgeheven en wordt de zin verder aangevuld als volgt : "of het aantal dagen tijdens welke de uitvoering van de arbeidsovereenkomst is geschorst ingevolge artikel 28, 1°, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"
Commentaar
De dagen tijdens welke de uitvoering van de arbeidsovereenkomst is geschorst ingevolge artikel 28, 1°, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden geacht de periodes te omvatten die gedekt zijn door een jeugdvakantie-uitkering of een seniorvakantie-uitkering.
```

### nar-cao-98bis-binding-royal-decree p-931175570bd6c4dd2ebc1dda (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Art. 4. Tussen de hoofdstukken V en VI van dezelfde collectieve arbeidsovereenkomst wordt een hoofdstuk Vbis ingevoegd met een artikel 6bis.
"HOOFDSTUK Vbis. - Bijzondere betalingswijzen
```

### nar-cao-98bis-binding-royal-decree p-0325a09598a7521f177c334c (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
24 MAART 2011. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98bis-binding-royal-decree p-8f064015c3def3e5ce308fdd (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98bis-binding-royal-decree p-76449a3798067eaa40976d30 (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 24 maart 2011.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
(Overeenkomst geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques;
Overwegende dat een aantal punten van de voornoemde collectieve arbeidsovereenkomst nr. 98 moeten worden verduidelijkt;
Overwegende dat daarnaast de lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, bevestigd dient te worden en dat er een aantal verduidelijkingen in aangebracht moeten worden om ervoor te zorgen dat die lijst in de praktijk wordt nageleefd;
```

### nar-cao-98bis-binding-royal-decree p-a223af9fdb541f796edc7bd8 (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 5. De lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, welke lijst bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques is gevoegd, wordt vervangen door de lijst die als bijlage bij deze collectieve arbeidsovereenkomst is opgenomen.
```

### nar-cao-98bis-binding-royal-decree p-43b41a0812ed56aa7fc19e24 (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011, met uitzondering van de artikelen 2 en 3, die van toepassing zijn op de ecocheques die vanaf 1 januari 2011 worden afgegeven.
Zij heeft dezelfde geldigheidsduur en kan volgens dezelfde termijnen en nadere regels worden opgezegd als de collectieve arbeidsovereenkomst die ze wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 24 maart 2011.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
Bijlage 1 aan de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
LIJST VAN ECOLOGISCHE PRODUCTEN EN DIENSTEN DIE MET ECOCHEQUES AANGEKOCHT KUNNEN WORDEN
I. Energiebesparing
A. Aankoop en/of plaatsing (door geregistreerde aannemers) van producten en diensten die voldoen aan de criteria van de in artikel 145, 24°, van het Wetboek Inkomstenbelastingen bepaalde federale fiscale verminderingen met het oog op energiebesparing;
B. Producten en diensten die in een van de Gewesten op 30 september 2010 of later in aanmerking komen voor regionale subsidies in het kader van het beleid inzake rationeel energiegebruik, met inbegrip van de regionale subsidies voor de aankoop van energiezuinige elektrische apparaten;
C. Aankoop van producten die specifiek zijn bestemd voor de isolatie van woningen;
D. Aankoop van spaarlampen, tl-lampen en led-verlichting;
E. Elektrische apparaten die uitsluitend werken op zonne-energie of op handmatig geproduceerde energie;
F. Aankoop en plaatsing van beheerssystemen voor ventilatie van woningen, die voldoen aan de norm NBN 50-001 types C (met vraagsturing) en D (met warmteterugwinning).
II. Waterbesparing
A. Spaardouchekop;
B. Recuperatietank voor regenwater;
C. Hulpstuk voor waterbesparing op kranen;
D. Spoelbak voor toiletten met spaarknop.
III. Bevordering duurzame mobiliteit
```

### nar-cao-98bis-binding-royal-decree p-cfff90b2af1812ffddc76f8f (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
A. Plaatsing van roetfilters in personendieselwagens met bouwjaar tot en met 2005;
B. Plaatsing LPG-installatie in personenwagens;
C. Vervoersbewijzen voor openbaar vervoer, met uitzondering van abonnementen;
D. Aankoop en onderhoud van fietsen, met inbegrip van fietsen uitsluitend ondersteund door een elektrische hulpmotor, fietsonderdelen en fietstoebehoren; aankoop en onderhoud van elektrische scooters;
E. Cursussen ecodriving;
F. Verplaatsingen met de autocar.
IV. Afvalbeheer
A. Aankoop van oplaadbare, draagbare NiMH-batterijen en van oplaadtoestellen voor dergelijke batterijen;
B. Compostvat of compostbak;
C. Producten die volledig bestaan uit composteerbaar of biologisch afbreekbaar materiaal, die voldoen aan de norm NBN EN 13432, alsook wasbare luiers;
D. Papier dat voor 100 pct. gerecycleerd is en dat ongebleekt of TCF-gebleekt is.
V. Bevordering van ecodesign : producten en diensten met het Europese ecolabel of het EU-logo voor biologische productie
VI. Bevordering van de aandacht voor de natuur
A. Aankoop van duurzaam geëxploiteerd hout (FSC of PEFC) of houtproducten gemaakt uit duurzaam geëxploiteerd hout, alsook papier dat geproduceerd is met gerecycleerde vezels of met verse vezels afkomstig van duurzaam geëxploiteerd hout;
B. Aankoop van bomen en buitenplanten, bloembollen en zaden voor buiten, niet gemotoriseerde tuingereedschappen, potgrond, teelaarde en compost die voldoet aan de door de Gewesten gestelde voorwaarden, alsook meststoffen met biogarantie.
Gezien om te worden gevoegd bij het koninklijk besluit van 24 maart 2011.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
Bijlage 2 aan de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
WIJZIGING VAN DE COMMENTAAR BIJ DE COLLECTIEVE ARBEIDSOVEREENKOMST NR. 98 VAN 20 FEBRUARI 2009 BETREFFENDE DE ECOCHEQUES
```

### nar-cao-98-eco-cheques-coordinated p-68455a30b6bdfe91ebc317c1 (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Artikel 6
```

### nar-cao-98-eco-cheques-coordinated p-a01a0aaed1e574c4e1986115 (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
§ 1. Voor de werknemers die in de loop van het betreffende kalenderjaar in dienst zijn getreden van de werkgever
of hem hebben verlaten, gebeurt de berekening van het aantal aan hen toe te kennen ecocheques op zijn minst
pro rata temporis van de periodes gedurende welke zij op basis van een arbeidsovereenkomst bij die werkgever
waren tewerkgesteld tijdens het betreffende kalenderjaar.
[De gewone inactiviteitsdagen vormen geen onderbreking van de in de vorige alinea bedoelde periodes
voor zover ze tussen twee van die periodes liggen. Die dagen moeten in aanmerking worden genomen voor
de vaststelling van de duur van de tewerkstellingsperiode.]4
```

### nar-cao-98-eco-cheques-coordinated p-361107f8289966be5798355a (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
§ 2. De in § 1 van dit artikel vastgestelde regel geldt ook bij een verandering van personeelscategorie.
```

### nar-cao-98-eco-cheques-coordinated p-cc293823a1f946e1ed1a76ab (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
§ 3. In geval van schorsing van de arbeidsovereenkomst tijdens het betreffende kalenderjaar gebeurt de berekening
van het aantal toe te kennen ecocheques op zijn minst rekening houdend met het aantal dagen waarvoor de
betrokken werknemers loon hebben gekregen [of het aantal dagen tijdens welke de uitvoering van de arbeids-
overeenkomst is geschorst ingevolge artikel 28, 1° van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komst]5.
Met dagen waarvoor de werknemers loon hebben gekregen worden gelijkgesteld:
1° de dagen moederschapsverlof als bedoeld in artikel 39 van de arbeidswet van 16 maart 1971;
2° de dagen arbeidsongeschiktheid gedekt door een vergoeding die wordt toegekend overeenkomstig de
collectieve arbeidsovereenkomst nr. 12 bis van 26 februari 1979 tot aanpassing van de collectieve ar-
beidsovereenkomst nr. 12 van 28 juni 1973 betreffende het toekennen van een gewaarborgd maandloon
aan de werklieden in geval van arbeidsongeschiktheid ingevolge ziekte, ongeval van gemeen recht,
arbeidsongeval of beroepsziekte aan de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
3° de dagen arbeidsongeschiktheid gedekt door een vergoeding die wordt toegekend overeenkomstig de
collectieve arbeidsovereenkomst nr. 13 bis van 26 februari 1979 tot aanpassing van de collectieve ar-
beidsovereenkomst nr. 13 van 28 juni 1973 betreffende het toekennen van een gewaarborgd maandloon
aan sommige bedienden in geval van arbeidsongeschiktheid ingevolge ziekte, ongeval van gemeen
recht, arbeidsongeval of beroepsziekte aan de wet van 3 juli 1978 betreffende de arbeidsovereenkom-
sten.
[Commentaar
De dagen tijdens welke de uitvoering van de arbeidsovereenkomst is geschorst ingevolge artikel 28, 1° van de wet
```

### nar-cao-98-eco-cheques-coordinated p-d25e2e943f07592df04ef24c (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden geacht de periodes te omvatten die gedekt zijn door
een jeugdvakantie-uitkering of een seniorvakantie-uitkering.]6
3 Aldus gewijzigd door collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010 (artikel 1).
4 Aldus gewijzigd door collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010 (artikel 2).
5 Aldus gewijzigd door collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010 (artikel 3).
6 Ingevoegd door collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010 (artikel 3).
cao 98/3. 15.07.2025
[HOOFDSTUK V BIS – BIJZONDERE BETALINGSWIJZEN
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-c2a2fac6a61a2609eb50fb84 (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
III. Bevordering duurzame mobiliteit
A. Plaatsing van roetfilters in personendieselwagens met bouwjaar tot en met 2005;
B. Plaatsing LPG-installatie in personenwagens;
C. Vervoersbewijzen voor openbaar vervoer, met uitzondering van abonnementen;
D. Aankoop en onderhoud van fietsen, met inbegrip van fietsen uitsluitend ondersteund door een elektrische hulpmotor, fietsonderdelen en fietstoebehoren;
E. Cursussen ecodriving.
IV. Afvalbeheer
A. Aankoop van oplaadbare, draagbare NiMH-batterijen en van oplaadtoestellen voor dergelijke batterijen;
B. Compostvat;
C. Kunststofproducten die volledig bestaan uit composteerbaar materiaal die voldoen aan de norm NBN EN 13432, evenals wasbare luiers;
D. Papier dat voor 100 pct. gerecycleerd is en dat ongebleekt of TCF-gebleekt is;
V. Bevordering van ecodesign [1] : producten en diensten die voldoen aan de criteria van het Europese Ecolabel
VI. Bevordering van aandacht voor de natuur
A. Aankoop van duurzaam geëxploiteerd hout (FSC of PEFC of gelijkwaardig) of houtproducten gemaakt uit duurzaam geëxploiteerd hout, evenals papier dat geproduceerd is met gerecycleerde vezels of met verse vezels afkomstig van duurzaam geëxploiteerd hout;
B. Aankoop van bomen en buitenplanten, bloembollen en zaden voor buiten, niet-gemotoriseerde tuingereedschappen, potgrond en teelaarde, meststoffen met biogarantie.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 juni 2009.
De Vice-Eerste Minister
en Minister van Werk en Gelijke Kansen,
Mevr. J. MILQUET
[1] Dat betekent de integratie van milieuaspecten in het productontwerp met het doel de milieuprestaties van het energieverbruikend product over zijn gehele levenscyclus te verbeteren (artikel 2, 23° van de Richtlijn 2005/32/EG van het Europees Parlement en de Raad van 6 juli 2005 betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energieverbruikende producten en tot wijziging van Richtlijn 92/42/EEG van de Raad en de Richtlijnen 96/57/EG en 2000/55/EG van het Europees Parlement en de Raad)
```

### pc124-cao-2005-12-22-working-time p-c0f2017e5c781754fcb167da (cited by lk-883c1b44-21a8-4a67-810e-20df01428899, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
§3. In geval van een reactie en indien binnen deze § 3. En cas de réaction et si aucun accord n'est
termijn geen akkoord wordt bereikt, vraagt de atteint durant ce délai, l'employeur demande
werkgever de tussenkomst van het verzoeningsbu- l'intervention du bureau de conciliation de la
reau van het Paritair Comité voor het Bouwbedrijf. Commission paritaire de la construction. Cette
Deze aanvraag wordt ingediend via een organisa- demande sera introduite via une organisation
tie die deze collectieve arbeidsovereenkomst on- signataire de cette convention collective de travail.
dertekent.
Het verzoeningsbureau dient een uitspraak te doen Le bureau de conciliation doit se prononcer dans
binnen 30 dagen nadat de aanvraag is toegeko- les 30 jours qui suivent la date à laquelle la
men bij de voorzitter van het Paritair comité. demande est parvenue au Président de la
Commission paritaire.
```

### pc124-cao-2005-12-22-working-time p-61f2e0d234069b6ac9b02bf4 (cited by lk-883c1b44-21a8-4a67-810e-20df01428899, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 11. De in toepassing van artikel 7 van het Article 11. Les heures prestées conformément à
KB nr. 213 van 26 september 1983 gepresteerde l'article 7 de l'arrêté royal n° 213 du 26 septembre
uren moeten afzonderlijk worden ingeschreven op 1983 doivent figurer séparément sur le décompte
de loonafrekening van de betaalperiode tijdens de paie afférant à la période de paie pendant
welke zij werden gepresteerd. laquelle elles ont été prestées.
CAO 22/12/2005 CC T 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Hoofdstuk 4 - 9 uren per dag Chapitre 4 - 9 heures par jour
Flexibele arbeidsweek Semaine de travail flexible
Afdeling 1. Alaemene reaeling Section 1. Réaime général
```

### pc124-cao-2005-12-22-working-time p-b153d12455d58d2ada9e42d9 (context by lk-883c1b44-21a8-4a67-810e-20df01428899)

```text
Artikel 12. Deze overeenkomst raakt niet aan het Article 12. Cette convention ne porte pas
recht van de bij artikel 1 van deze overeenkomst préjudice au droit qu'ont les entreprises visées à
bedoelde ondernemingen te kiezen voor de l'article 1 e r d'opter pour une application du régime
toepassing van de algemene regeling van de général de la semaine de travail flexible, tel qu'il
flexibele arbeidsweek, zoals georganiseerd door est organisé par les dispositions de l'article 20bis
de bepalingen van artikel 20bis van de arbeidswet de la loi sur le travail du 16 mars 1971.
van 16 maart 1971.
Afdeling 2. Sectorale regeling Section 2. Régime sectoriel
Onderafdeling 1. Principe Sous-section 1. Principe
```

### pc124-cao-2005-12-22-working-time p-5b4bec81a6f29b54a9e07fb5 (cited by lk-883c1b44-21a8-4a67-810e-20df01428899, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Artikel 8. De normale wekelijkse arbeidsduur is Article 8. La durée hebdomadaire normale du
vastgesteld op 40 uren en is verdeeld over de travail est fixée à 40 heures et est répartie sur les
eerste vijf dagen van de week met verplichte rust cinq premiers jours de la semaine avec repos
op zaterdag en op zondag. obligatoire le samedi et le dimanche.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Hoofdstuk 3 - 9 uren per dag Chapitre 3 - 9 heures par jour.
Uitvoering van artikel 7 van KB nr 213 Mise en œuvre de l'article 7 de l'arrêté
royal n° 213
```

### pc124-cao-2005-12-22-working-time p-ea9a12fc8486400494fa0966 (cited by lk-883c1b44-21a8-4a67-810e-20df01428899, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Artikel 9. Overeenkomstig artikel 7 van koninklijk Article 9. Conformément à l'article 7 de l'arrêté
besluit nr 213 van 26 september 1983 kan de da- royal n° 213 du 26 septembre 1983, la durée du
gelijkse arbeidsduur worden vastgesteld op 9 uren. travail peut être portée à 9 heures par jour.
```

### pc124-cao-2005-12-22-working-time p-e01ff46dd78e982d372cd5bf (context by lk-883c1b44-21a8-4a67-810e-20df01428899, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 10. § 1. De organisaties die deze collectie- Article 10. § 1 e r . Les organisations signataires de
ve arbeidsovereenkomst hebben ondertekend, cette convention collective de travail s'engagent
verbinden zich uitdrukkelijk: expressément:
• zich principieel niet te verzetten tegen de in- • à ne pas s'opposer par principe à l'introduction
voering van deze arbeidsregeling, de ce régime de travail,
• niet te onderhandelen over bijkomende voor- • à ne pas négocier d'avantages supplémen-
delen tijdens de invoering van deze arbeidsre- taires lors de l'introduction de ce régime de
geling. travail.
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-883c1b44-21a8-4a67-810e-20df01428899, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7; excerpt; retrieve the complete passage with source.passages)

```text
Art. 6. Het loon van de inhaalverlofdagen wordt gefinancierd door een bijdrage aan het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf, waarvan de inning en invordering geschieden door de Rijksdienst voor sociale zekerheid.
Voor het jaar 1983 is de bijdrage gelijk aan 2,5 pct. van het op 108 pct. gebrachte bedrag van alle lonen over het jaar 1982, zoals dat bedrag blijkt uit de aangiften welke met betrekking tot de in artikel 1 bedoelde werklieden aan de Rijksdienst zijn gedaan door de werkgevers die gedurende één van de eerste drie kwartalen van 1983 werklieden in dienst zullen hebben gehad.
Het bedrag van de bijdrage maakt het voorwerp uit van een debetbericht, verzonden aan de werkgevers door de Rijksdienst in de loop van de maand september 1983 en opgesteld door voornoemde Dienst op basis van de loongegevens in zijn bezit op dat ogenblik. De bijdrage is verschuldigd op 30 september 1983 en dient te worden betaald aan de Rijksdienst ten laatste op 31 oktober 1983.
Voor het jaar 1984 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebracht bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden respectievelijk voor het vierde kwartaal van 1983, het eerste, het tweede en het derde kwartaal van 1984. De bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen geind.
(Voor het jaar 1985 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1984, en voor het eerste, tweede en derde kwartaal van 1985. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Voor het jaar 1986 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1985, en voor het eerste, tweede en derde kwartaal van 1986. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Deze bepalingen zullen niet van toepassing zijn indien het paritair comité voor het bouwbedrijf de overeenkomst sluit, bedoeld in artikel 23, § 3.) <W 1985-01-22/30, art. 40, 002>
(Voor het jaar 1987 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct, gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1988 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987 en voor het eerste, tweede en derde kwartaal van 1988. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <KB492 1986-12-31/39, art. 2, § 1, 003>
(Voor het jaar 1989 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1988 en voor het eerste, tweede en derde kwartaal van 1989. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.
Voor het jaar 1990 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1989, en voor het eerste, tweede en derde kwartaal van 1990. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 1988-12-30/31, art. 107, 004; Inwerkingtreding : 1989-01-01>
(Voor het jaar 1991 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1990 en voor het eerste, tweede en derde kwartaal van 1991. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1992 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1991 en voor het eerste, tweede en derde kwartaal van 1992. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <W 1991-07-20/31, art. 97, 007; Inwerkingtreding : 1991-08-11>
(Wanneer de Koning, op grond van artikel 2, derde lid, het recht op een aantal rustdagen vaststelt voor de jaren na 1992, (tot 2000) bepaalt Hij eveneens, bij in een Ministerraad overlegd besluit, de bijdrage alsmede de berekeningsbasis ervan. De bijdrage wordt per kwartaal samen met de sociale-zekerheidsbijdragen geïnd.) <W 1990-12-29/30, art. 167, 006; Inwerkingtreding : 1991-01-01> <W 2000-08-12/62, art. 170, 1°, 008; Inwerkingtreding : 10-09-2000>
(Voor de jaren na 2000 is de bijdrage gelijk aan 2,6 % van het op 108 % gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en respectievelijk voor het vierde kwartaal van het voorafgaande jaar, en voor het eerste, tweede en derde kwartaal van het betrokken jaar. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 2000-08-12/62, art. 170, 2°, 008; Inwerkingtreding : 10-09-2000>
De opbrengst van de bij dit besluit vastgestelde bijdrage, verminderd met de inningskosten, wordt door de Rijksdienst aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid overge
[... 412 more characters]
```

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-883c1b44-21a8-4a67-810e-20df01428899, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008> § 1. In de ondernemingen bedoeld in artikel 1, kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden.
Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend.
De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren. In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde uren, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend.
[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1
[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1
§ 2. In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden. Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag, ongeacht of er gekozen wordt voor de toekenning van inhaalrustdagen of niet. Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, op het ogenblik van het nemen van de inhaalrust. Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in § 1, eerste lid.
De gevallen waarin op zaterdag kan gewerkt worden, zijn :
1° de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;
2° de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;
3° de werken die om technische redenen niet combineerbaar zijn met andere activiteiten.
Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging. Bij ontstentenis van een vakbondsafvaardiging, kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens één arbeider. Dit protocol moet medeondertekend worden door de gewestelijke vakbondssecretarissen indien aanwezig in het gewest, van wie de handtekening rechtstreeks of na tussenkomst van de lokale beroepsorganisatie wordt bekomen. De gewestelijke vakbondssecretarissen beschikken over een termijn van veertien dagen om het protocol te ondertekenen dan wel hun weigering kenbaar te maken.
In geval van weigering wordt via plaatselijk overleg getracht een verzoening te bereiken. Bij het uitblijven van een oplossing na uitputting van het plaatselijk overleg, maakt de meest gerede partij het geschil aanhangig bij het verzoeningsbureau van het paritair comité.
Het protocol van toetreding tot de regeling is geldig voor de duur van één jaar en wordt behoudens protest stilzwijgend hernieuwd.
Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever. Dit schriftelijk akkoord wordt bewaard op de bouwplaats.
----------
(1)<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>
(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>
(3)<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>
```

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-883c1b44-21a8-4a67-810e-20df01428899, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### limosa-rsvz-construction p-c41a43178fc2395faf43920f (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Kruimelpad
Home
Internationaal
Limosa-melding: bouwsector
```

### limosa-rsvz-construction p-53842c8bcdb0f7bdad3c42a4 (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8, lk-b5fd6e9b-9860-4351-823a-9b48f0683885)

```text
Limosa-melding: bouwsector
De Limosa-melding is vereist voor elke zelfstandige die tijdelijke of gedeeltelijk een zelfstandige activiteit binnen de bouwsector in België komt uitoefenen, maar die er niet permanent verblijft of is gevestigd.
```

### limosa-rsvz-construction p-cd6b4a2a1c64ba2b4b311d32 (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8, lk-b5fd6e9b-9860-4351-823a-9b48f0683885)

```text
Over welke activiteiten in de bouwsector gaat het?
Het gaat om de volgende zelfstandige activiteiten:
Alle werken in onroerende staat die betrekking hebben op het bouwen, verbouwen, afwerken, inrichten, herstellen, onderhouden, reinigen en afbreken, geheel of gedeeltelijk, van een onroerend goed;
De aanlevering en het aanbrengen van een roerend goed aan een onroerend goed zodat het een onroerend goed wordt;
Andere werken:
De levering en de aanhechting aan een gebouw van:
de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, met inbegrip van de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, brandalarmtoestellen, alarmtoestellen tegen diefstal en huistelefoons;
opbergkasten, gootstenen, gootsteenkasten en meubels met een ingebouwde gootsteen, wastafels en meubels met een ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;
luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst.
De levering of de plaatsing van wandbekleding of vloerbedekking in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte;
Het aanhechten, plaatsen, herstellen, onderhouden en reinigen van hierboven bedoelde goederen;
Schoonmaak -en onderhoudswerken (reinigen en restaureren van een gebouw, reinigen van monumenten en gevels);
Activiteiten binnen het Paritair Comité stoffering en houtbewerking, met name:
Het vervaardigen van houten voorwerpen bestemd voor het bouwbedrijf. Dit voor zover de hoofdactiviteit van de onderneming bestaat uit het vervaardigen van die voorwerpen en met dien verstande dat de arbeidsvoorwaarden, geldig voor de ondernemingen binnen het Paritair Comité voor het bouwbedrijf, van toepassing zijn op de werklieden die voormelde houten voorwerpen plaatsen;
Het vervaardigen van panelen en parkettegels, het vervaardigen van triplex, multiplex en strookhout en het vervaardigen van panelen uit veredeld hout;
Het vervaardigen, ongeacht de aangewende techniek, het verhuren en/of het plaatsen van stands, toneel-, feest- of televisiedecors, tribunes;
Het vervaardigen van voorwerpen uit kurk of uit kurkagglomeraat;
```

### limosa-rsvz-construction p-a84955b8042414a50b59d682 (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8, lk-b5fd6e9b-9860-4351-823a-9b48f0683885)

```text
Het vervaardigen van, de handel in en het plaatsen van lijsten en van lijstwerk;
Het inrichten van stands, tentoonstellingen, beurzen;
Activiteiten binnen het Paritair Comité metaal-, machine - en elektrische bouw, met name:
Het fabriceren, verwerken, bewerken, ineenzetten van voorwerpen uit metaal en non-ferrometaal zoals industriële metaalverwerking en ambachtelijke metaalverwerking. Dit voor bepaalde activiteiten die onder de definitie van werken in onroerende staat vallen en nog niet in een andere Paritair Comité zijn opgenomen.
Activiteiten binnen het Paritair Subcomité elektriciens (nauw verwant met sector metaal-, machine- en elektrische bouw), met name:
Installatie en distributie, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het bouwbedrijf, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met:
De uitsluitende of hoofdzakelijke uitvoering van elektrische en elektronische montage- en installatiewerken, ook op voertuigen en schepen, met huishoudelijke, commerciële, industriële of wetenschappelijke bestemming in de volgende voornaamste gebieden: verlichting, drijfkracht, verwarming, productiematerieel, overbrenging en omvorming van stroom op lage, hoge en zeer hoge spanning, telefonie en signalisatie, explosiemotoren, radio, zwakstroom, telefonie en telegrafie;
De groothandel (met inbegrip van de import-export) of kleinhandel in elektrische en elektronische toestellen, zelfs indien zij die toestellen bewerken, afwerken, onderhouden, herstellen of plaatsen, met uitzondering van deze toestellen die specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen, de elektrische en de elektronische kantoormachines;
De radio- en teledistributie;
Het plaatsen en/of het herstellen van geluids-, beeld-, signalisatie- en belichtingsinstallaties;
De installatie van veiligheidsapparaten.
Bepaalde categorieën gedetacheerde zelfstandigen zijn vrijgesteld van de Limosa-meldingsplicht.
In de kijker
Wettelijke verplichtingen
Pensioen
Ziekte & Invaliditeit
Gezin & Kinderen
Stopzetting / Faillissement
Internationaal
Statistieken en Wetgeving
```

### limosa-rsvz-construction p-323a791b6bcaf57be3bb7829 (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8, lk-b5fd6e9b-9860-4351-823a-9b48f0683885)

```text
Statistieken
Wetgeving
Over het RSVZ
Wat doet het RSVZ?
Vrijstelling van bijdragen (DVR)
Vacatures
Jaarverslag - Wetgeving en rechtspraak
Contact
Vragen over je pensioen?
Algemene contactinfo
RSVZ bij jou in de buurt
Klachten
Pers
facebook
linkedin
instagram
© RSVZ 2026
Privacy
Cookies
Voorwaarden hergebruik
```

### limosa-royal-decree-2007-03-20 p-023be845464bc5a72615278a (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8, lk-b5fd6e9b-9860-4351-823a-9b48f0683885)

```text
Art. 2.De volgende categorieën van gedetacheerde zelfstandigen worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° de naar België gedetacheerde zelfstandige, voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door de zelfstandige die het goed levert, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
2° de naar België gedetacheerde zelfstandige om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hem geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits zijn verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
3° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er conferenties geven, of hieraan deelnemen (...); <KB 2007-08-31/34, art. 2, 1°, 002; Inwerkingtreding : 01-04-2007>
4° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er aan vergaderingen in beperkte kring deelnemen, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 2, 2°, 002; Inwerkingtreding : 01-04-2007>
5° [1 ...]1
6° [1 ...]1
7° [1 ...]1
8° de zakenlui die zich naar België begeven voorzover de duur van het verblijf, nodig voor hun activiteiten, geen 5 dagen per kalendermaand overschrijdt;
9° de bestuurders en de mandatarissen van vennootschappen die zich naar België begeven om deel te nemen aan raden van bestuur en algemene vergaderingen van vennootschappen, voor zover de duur van het verblijf, nodig voor deze activiteiten, geen 5 dagen per kalendermaand overschrijdt.
----------
(1)<KB 2018-12-21/16, art. 1, 007; Inwerkingtreding : 01-01-2019>
```

### limosa-royal-decree-2007-03-20 p-92e2747bcaa214842902fd28 (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8, lk-b5fd6e9b-9860-4351-823a-9b48f0683885)

```text
Art. 3.[1 De risicosectoren als bedoeld in artikel 137, 6° van de programmawet (I) van 27 december 2006, zijn:
1° bouwactiviteiten: de werkzaamheden vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook binnen het toepassingsgebied van één van de volgende bepalingen valt:
a) artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking;
b) artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan;
c) artikel 1, § 1, 1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal leden ervan;
d) artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-, machine-en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan.
2° de activiteiten in de vleessector: de werken of diensten uitgevoerd in een slachthuis, uitsnijderij of een bedrijf voor vleesbereidingen en/of bereidingen van vleesproducten en die te dien einde een erkenning moeten bekomen van het Federaal Agentschap voor de veiligheid van de voedselketen, en die betrekking hebben op:
a) Wat de uitsnijderijen betreft:
a.1) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
a.2) Primaire opslag;
a.3) Productie;
a.4) Finale opslag;
a.5) Verpakken en etiketteren van het eindproduct;
a.6) Opslag (gekoeld)en distributie (logistiek).
b) Wat de vleesbereidingen en vleesproducten betreft:
b.1) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
b.2) Primaire opslag;
b.3) Grondstofvoorbereiding;
b.4) Productie van (verse) vleesbereidingen;
b.5) Productie van vleesproducten;
```

### limosa-royal-decree-2007-03-20 p-b0ee9b76d7ce79af5da1b7fa (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8, lk-b5fd6e9b-9860-4351-823a-9b48f0683885)

```text
b.6) Finale opslag;
b.7) Verpakken en etiketteren van het eindproduct;
b.8) Opslag(gekoeld) en distributie(logistiek).
c) Wat het slachten van hoefdieren, gevogelte en konijnen betreft:
c.1) Ontvangst levende dieren, slachtingsaangifte, lossen en ante mortem-keuring;
c.2) Primaire opslag, wassen en ontsmetting van veewagens en kisten;
c.3) Slachtproces (onreine deel);
c.4) Afwerking van het slachtproces (reine deel);
c.5) Enkel bij gevogelte of konijnen, verpakken en etiketteren van het eindproduct;
c.6) Opslag (gekoeld) en distributie (logistiek);
De activiteiten zoals in 2° vermeld onder a) tot en met c) worden niet beoogd indien deze activiteiten worden uitgevoerd in een inrichting die een erkenning 1.1.3 (Slachting op landbouwbedrijven) moet verkrijgen, zoals voorzien in bijlage 2 van het koninklijk besluit van 16 januari 2006 tot vaststelling van de nadere regels van de erkenningen, toelatingen en voorafgaande registraties afgeleverd door het Federaal Agentschap voor de veiligheid van de voedselketen.
3° schoonmaakactiviteiten: de werken of diensten vermeld in artikel 1, § 1, vijfde lid van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid.]1
----------
(1)<KB 2018-12-21/16, art. 2, 007; Inwerkingtreding : 01-01-2019>
```

### limosa-royal-decree-2007-03-20 p-15e0a93c2735a945a8df770a (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8, lk-b5fd6e9b-9860-4351-823a-9b48f0683885)

```text
Art. 4.§ 1. [3 Voor de gedetacheerde werknemers bevat de melding bedoeld in artikel 140 van voornoemde wet van 27 december 2006 de volgende categorieën gegevens :
1° Identificatiegegevens van de werknemer, waaronder het nationaal identificatienummer in het land van oorsprong, indien dit bestaat. Indien de werknemer beschikt over een identificatienummer van het Rijksregister of het nummer van de Kruispuntbank bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, volstaat dit nummer;
2° De identificatiegegevens betreffende de werkgever en zijn lasthebber indien deze laatste de melding van detachering doet. In het geval dat de werkgever en zijn lasthebber reeds beschikken over een ondernemingsnummer of een identificatienummer bij de sociale zekerheid, ingeval het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van een onderneming in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, tot modernisering van het handelsregister, tot oprichting van erkende ondernemingsloketten en houdende diverse bepalingen, volstaat dit nummer;
3° De identificatiegegevens van de Belgische gebruiker. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voornoemde wet van 16 januari 2003, volstaat dit nummer;
4° De voorziene begin- en einddatum van de detachering in België;
5° De aard van de diensten verricht in het kader van de detachering in België;
6° Ingeval van uitzendarbeid, het erkenningsnummer van het buitenlands uitzendbureau, wanneer deze erkenning voorgeschreven is;
7° Wanneer de arbeid betrekking heeft op ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf nr. 124, de vermelding of de arbeider, voor de periode van de tewerkstelling in België, in toepassing van de regelingen waaraan zijn werkgever in het land van vestiging is onderworpen, al dan niet voordelen geniet die vergelijkbaar zijn met de voordelen bedoeld bij de collectieve arbeidsovereenkomst van 12 september 2013 gesloten in het Paritair Comité voor het bouwbedrijf, geregistreerd onder het nummer 11735/CO/124 en algemeen verbindend verklaard bij koninklijk besluit van 28 april 2014;
8° De plaats waar, in België, de arbeidsprestaties worden geleverd;
9° Het werkrooster;
10° De identificatiegegevens en de contactgegevens van de verbindingspersoon [4 bedoeld in artikel 7/2, § 1, eerste lid,]4 van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, waaronder :
- zijn naam, voornamen en geboortedatum. In het geval dat de verbindingspersoon beschikt over een Belgisch identificatienummer bij de sociale zekerheid, volstaat dit nummer;
- de hoedanigheid waarin deze verbindingspersoon optreedt;
- zijn fysieke en elektronische adressen alsook een telefoonnummer waarop hij kan worden gecontacteerd.]3
§ 2. [1 Voor de gedetacheerde zelfstandigen bevat de melding bedoeld in artikel 154 van voornoemde programmawet van 27 december 2006 de volgende gegevens :
1° Identificatiegegevens van de zelfstandige, waaronder zijn nationaal identificatienummer of btw-nummer in het land van oorsprong, indien dit bestaat. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voornoemde wet van 16 januari 2003, volstaat dit nummer;
2° Identificatiegegevens betreffende de Belgische gebruiker. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer;
3° De voorziene begin- en einddatum van de detachering in België;
4° De plaats waar in België de arbeidsprestaties worden geleverd;
5° De vermelding of de zelfstandige in het kader van de detachering al dan niet activiteiten verricht in de bouwsector.]1
```

### programme-act-2006-12-27 p-ae098b2f87ecc456bec4bbb1 (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8, lk-b5fd6e9b-9860-4351-823a-9b48f0683885)

```text
Art. 136. Dit hoofdstuk treedt in werking op 1 januari 2007.
HOOFDSTUK VIII. - Voorafgaande melding voor gedetacheerde werknemers en zelfstandigen.
Afdeling 1. - Toepassingsgebied en omschrijvingen.
```

### programme-act-2006-12-27 p-32fb0c4d6e5f9900838228e4 (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8, lk-b5fd6e9b-9860-4351-823a-9b48f0683885)

```text
Art. 137. Voor de toepassing van dit hoofdstuk en zijn uitvoeringsbesluiten, wordt begrepen onder :
1� werknemers : de personen die tegen loon en onder het gezag van een andere persoon, arbeidsprestaties leveren;
2� gedetacheerde werknemers : de personen bedoeld in punt 1� die in Belgi� tijdelijk of gedeeltelijk een arbeidsprestatie leveren en die hetzij,
a) gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�,
b) zijn aangeworven in een ander land dan Belgi�;
3� werkgevers : de natuurlijke of rechtspersonen die de in 2� bedoelde werknemers tewerkstellen;
4� [1 ...]1
5� [1 ...]1
6� [2 Risicosectoren : sectoren die vastgesteld worden door de Koning bij een besluit vastgesteld na overleg in de Ministerraad waarvoor het risico geobjectiveerd werd door de sociale inlichtingen- en opsporingsdienst als bedoeld in artikel 6 van het Sociaal Strafwetboek en die voor advies voorgelegd zijn aan de betrokken sociale partners, ieder wat zijn bevoegdheid betreft, binnen een termijn van vier maanden na de vraag om advies, overeenkomstig de procedure als bepaald door de Koning;]2
7� [3 zelfstandigen : alle natuurlijke personen die een beroepsbezigheid uitoefenen waarvoor zij niet door een arbeidsovereenkomst of door een statuut verbonden zijn;]3
8� [3 gedetacheerde zelfstandigen :
a) de personen als bedoeld in punt 7�, die in Belgi� tijdelijk of gedeeltelijk een of meerdere zelfstandige activiteiten uitoefenen, behorende tot de in punt 6� beoogde risicosectoren, zonder er permanent te verblijven en die gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�;
b) de personen die uit het buitenland komen en zich naar Belgi� begeven om er tijdelijk een zelfstandige beroepsactiviteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren, of om er zich tijdelijk te vestigen als zelfstandige om er een activiteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren;]3
9� [1 ...]1
10� [1 ...]1
11� [1 ...]1
----------
(1)<W 2013-11-11/03, art. 2, 017; Inwerkingtreding : 01-07-2013>
(2)<W 2015-11-16/05, art. 47, 026; Inwerkingtreding : 01-01-2017
(3)<W 2015-11-16/05, art. 47, 2), 026; Inwerkingtreding : 01-01-2019>
```

### programme-act-2006-12-27 p-fbb20b225562a202705bfb59 (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8, lk-b5fd6e9b-9860-4351-823a-9b48f0683885)

```text
Art. 138.Dit hoofdstuk is van toepassing op :
- de gedetacheerde werknemers en op hun werkgevers;
- [1 ...]1
- de gedetacheerde zelfstandigen;
- [1 ...]1
De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde werknemers en hun werkgevers [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
De Koning kan ook, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde zelfstandigen [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
----------
(1)<W 2013-11-11/03, art. 3, 017; Inwerkingtreding : 01-07-2013>
Afdeling 2. - De voorafgaande melding voor gedetacheerde werknemers.
Onderafdeling 1. - De voorafgaande melding.
```

### vat-royal-decree-1-1992 p-2100b2b27bd83043d5e82ec8 (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8, lk-b5fd6e9b-9860-4351-823a-9b48f0683885)

```text
Art. 19.
<Opgeheven bij KB 2021-03-29/01, art. 1, 047; Inwerkingtreding : 10-04-2021>
```

### vat-royal-decree-1-1992 p-f8b1565de284a285ec7c2821 (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8, lk-b5fd6e9b-9860-4351-823a-9b48f0683885)

```text
Art. 20.§ 1. [2 In afwijking van artikel 51, § 1, 1°, van het Wetboek, voldoet de medecontractant van de in België gevestigde belastingplichtige die één van de in paragraaf 2 bedoelde handelingen verricht, de over die handeling verschuldigde belasting, wanneer hij zelf een belastingplichtige is gehouden tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte. Hij voldoet de belasting op de in paragraaf 4 bedoelde manier.
De overeenkomstig artikel 50, § 1, eerste lid, 1°, van het Wetboek voor btw-doeleinden geïdentificeerde medecontractant die niet gehouden is tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte, brengt de dienstverrichter ervan op de hoogte dat hij de in het eerste lid bedoelde voorwaarden niet vervult wanneer hij aan laatstgenoemde zijn btw-identificatienummer meedeelt overeenkomstig artikel 53quater, § 1, eerste lid, 1°, van het Wetboek.]2
§ 2. Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek.
Worden eveneens bedoeld, in de mate dat zij geen werk in onroerende staat zijn :
1° iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw :
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
2° iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte;
3° ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in 1° of 2° hierboven.
Wordt ook bedoeld de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in onroerende staat of van een onder 1°, 2° of 3°, hierboven bedoelde handelingen.
§ 3. [2 De door de in paragraaf 1 bedoelde dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, met betrekking tot de paragraaf 2 bedoelde handelingen, maken melding van het voorhanden zijn van de verschillende elementen die de toepassing van dit artikel rechtvaardigen en maken voor die handelingen geen melding van het tarief, noch van het bedrag van de verschuldigde belasting, maar bevatten de volgende vermelding wanneer de afnemer de in paragraaf 1, tweede lid bedoelde informatie niet heeft verstrekt:
"Verlegging van heffing. Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand na de ontvangst van de factuur, wordt de afnemer geacht te erkennen dat hij een belastingplichtige is gehouden tot de indiening van periodieke aangiften. Als die voorwaarde niet vervuld is, is de afnemer ten aanzien van die voorwaarde aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid bedoelde voorwaarde betreffende de hoedanigheid van de afnemer, wanneer de afnemer de factuur niet schriftelijk betwist.]2
§ 4. [3 De in paragraaf 1 bedoelde medecontractant neemt de over die handelingen verschuldigde belasting op in de aangifte met betrekking tot het tijdvak waarin de belasting opeisbaar wordt.]3
----------
(1)<KB 2012-12-19/03, art. 22, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-a7574ae21846d3b590af5bbc (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8, lk-b5fd6e9b-9860-4351-823a-9b48f0683885)

```text
(2)<KB 2022-10-26/04, art. 13, 049; Inwerkingtreding : 01-01-2023>
(3)<KB 2023-12-17/15, art. 2, 051; Inwerkingtreding : 01-01-2024>
```

### limosa-royal-decree-2007-03-20 p-d4495f87122afadeb081cf88 (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Artikel 1.De volgende categorieën van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° De werknemers tewerkgesteld in de sector van het internationaal vervoer van personen of goederen, tenzij deze werknemers cabotageactiviteiten op het Belgisch grondgebied verrichten [1 in een andere sector dan het wegvervoer]1;
2° De werknemers die naar België worden gedetacheerd voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
3° De werknemers die als gespecialiseerde technici tewerkgesteld worden door een in het buitenland gevestigde werkgever en naar België komen om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hun werkgever geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits hun verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
4° De werknemers die naar België komen voor het bijwonen van wetenschappelijke congressen (...); <KB 2007-08-31/34, art. 1, 1°, 002; Inwerkingtreding : 01-04-2007>
5° De werknemers die naar België komen voor het bijwonen van vergaderingen in beperkte kring, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 1, 2°, 002; Inwerkingtreding : 01-04-2007>
6° De werknemers die door een overheidsdienst worden tewerkgesteld;
7° De werknemers die tewerkgesteld worden door een internationale instelling van publiek recht in België gevestigd en waarvan het statuut geregeld wordt door een in werking getreden verdrag;
8° De leden van een diplomatieke of consulaire zending;
9° De werknemers die in het buitenland verblijven, er tewerkgesteld worden door een in het buitenland gevestigde werkgever en die naar België komen om aan internationale sportwedstrijden deel te nemen evenals de scheidsrechters, begeleiders, officiële vertegenwoordigers, personeelsleden en alle andere personen geaccrediteerd en/of erkend door internationale of nationale sportfederaties, voorzover hun verblijf in het land, nodig voor deze activiteiten, de duur van de sportproef en hoogstens 3 maanden per kalenderjaar niet overschrijdt;
10° De artiesten met internationale faam evenals de begeleiders waarvan de aanwezigheid vereist is voor het schouwspel op voorwaarde dat hun verblijf in België, nodig voor deze activiteiten, niet meer dan 21 dagen per kwartaal bedraagt;
11° De vorsers en de leden van een wetenschappelijk team die in het buitenland verblijven en door een universiteit of een wetenschappelijke instelling gevestigd in het buitenland worden tewerkgesteld, die in België aan een wetenschappelijk programma in een onthaaluniversiteit of een wetenschappelijke instelling deelnemen, op voorwaarde dat hun verblijf, nodig voor deze activiteiten, niet meer dan 3 maanden per kalenderjaar bedraagt.
----------
(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>
```

### joint-subcommittees-royal-decree-1985-03-13 p-bb3918a86ed5971323250df1 (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Tekst
```

### joint-subcommittees-royal-decree-1985-03-13 p-9972530511d59e4ff1b0966e (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Artikel 1.De hiernavolgende paritaire subcomités worden opgericht, bevoegd voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers.
1. Paritair Subcomité voor de elektriciens : installatie en distributie, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het bouwbedrijf, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :
a) de uitsluitende of hoofdzakelijke uitvoering van elektrische en elektronische montage- en installatiewerken, ook op voertuigen en schepen, met huishoudelijke, commerciële, industriële of wetenschappelijke bestemming in de volgende voornaamste gebieden : verlichting, drijfkracht, verwarming, produktiematerieel, overbrenging en omvorming van stroom op lage, hoge en zeer hoge spanning, telefonie en signalisatie, explosiemotoren, radio, zwakstroom, telefonie en telegrafie;
b) de groothandel (met inbegrip van de import-export) of kleinhandel in elektrische en elektronische toestellen, zelfs indien zij die toestellen bewerken, afwerken, onderhouden, herstellen of plaatsen, uitgezonderd deze toestellen welke specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen, de elektrische en de elektronische kantoormachines;
c) de radio- en teledistributie;
d) het plaatsen en/of het herstellen van geluids-, beeld-, signalisatie- en belichtingsinstallaties;
e) de installatie van veiligheidsapparaten.
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
2. Paritair Subcomité voor het koetswerk, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw of het Paritair Comité voor het garagebedrijf, zich hoofdzakelijk bezighouden met :
a) de herstelling van plaatwerk en spuitwerk van het koetswerk van motorvoertuigen;
b) de ombouw, de herstelling of het rechten van chassis van al dan niet gemotoriseerde wegvoertuigen;
c) de constructie en de ombouw, in beperkte serie en buiten serie, van het koetswerk van al dan niet gemotoriseerde wegvoertuigen, van cabines, aanhangwagens en opleggers; onder beperkte serie en buiten serie moet begrepen worden de vervaardiging op niet-industriële basis.
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
3. Paritair Subcomité voor de edele metalen, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, zich hoofdzakelijk bezighouden met :
a) de fabricage van en de herstelling, onderhoud en/of handel (invoer, uitvoer, groot- en/of kleinhandel) van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;
b) het vergulden, verzilveren, rhodiëren van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;
c) het polijsten van horlogerieartikelen, juwelen, goud- en/of zilverwerk;
d) de fabricage en de herstelling van de medailles in alle metalen;
e) het graveren op edele metalen;
f) het zetten van edelstenen.
```

### joint-subcommittees-royal-decree-1985-03-13 p-8965a4b8e62645e9a98440ca (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
4. Paritair Subcomité voor de metaalhandel, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :
a) de groothandel (met inbegrip van de import-export) of de kleinhandel in de hieronder vermelde ontwerpen, zelfs indien zij deze voorwerpen en/of toestellen gewoonlijk bewerken, afwerken, onderhouden, herstellen of plaatsen, voor zover deze ondernemingen niet ressorteren onder het Paritair Subcomité voor de elektriciens : installatie en distributie of onder het Paritair Subcomité voor de edele metalen :
1° materieel voor de burgerlijke bouwkunde en/of voor intern transport,
2° fietsen,
3° landbouwmateriaal, met inbegrip van de landbouwtractoren,
4° elektrische en elektronische toestellen en materieel die specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen,
5° mechanische, elektrische of elektronische kantoormachines,
6° evenals elk ander voorwerp in metaal en/of mechanisch toestel;
b) de handel in kroonluchters;
c) de handel in sanitair en centrale verwarming zonder plaatsing;
d) de exploitatie, met inbegrip van de herstelling of het onderhoud van verkoopautomaten, biljarten en andere elektrische of elektronische spelen.
e) [1 het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen voor ondernemingen die vallen onder de bevoegdheid van het Paritair Subcomité voor de metaalhandel of voor in het buitenland gevestigde ondernemingen, die een zelfde activiteit uitoefenen zoals bepaald in dit punt, op voorwaarde dat deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit. Onder het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen wordt verstaan : het opslaan, het stouwen, het verzenden, het verpakken of herverpakken in kleinere eenheden, het merken of alle andere activiteiten gericht op de bewaring, de verkoop of de levering van goederen. Het paritair subcomité is niet bevoegd wanneer de onderneming hoofdzakelijk het vervoer voor rekening van derden verricht of wanneer zij valt onder de bevoegdheid van het Paritair Comité voor het havenbedrijf.]1
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
----------
(1)<KB 2012-10-24/12, art. 1, 008; Inwerkingtreding : 23-12-2012>
```

### pc124-cao-2014-06-12-travel-costs p-7b48f22c0e61087a1fe0bf73 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1er. La présente convention collective de
van toepassing op de werkgevers van de travail s'applique aux employeurs des entreprises
ondernemingen die onder het Paritair Comité voor ressortissant à la Commission paritaire de la cons-
het Bouwbedrijf ressorteren en op de arbeiders die truction et aux ouvriers qu'ils occupent.
zij tewerkstellen.
Onder "arbeiders" verstaat men, de arbeiders en ar- On entend par "ouvriers", les ouvriers et les
beidsters tewerkgesteld krachtens een arbeidsover- ouvrières occupés en vertu d'un contrat de travail
eenkomst voor werklieden, bedoeld in artikel 2 van d'ouvrier, visé à l'article 2 de la loi du 3 juillet 1978
de wet van 3 juli 1978 betreffende de arbeidsover- relative aux contrats de travail.
eenkomsten.
```

### pc124-cao-2014-06-12-travel-costs p-75dc61cd48a8faeac3eb6436 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § l Les travailleurs doivent effectuer le
.
moeten doen tussen hun woonplaats en de sociale déplacement entre leur domicile et le siège social ou
zetel of de plaats van tewerkstelling dienen te le lieu de travail par leurs propres moyens sauf si
gebeuren op eigen kracht uitgezonderd indien de l'employeur met un véhicule à disposition pour ces
werkgever voor deze verplaatsingen een voertuig ter déplacements.
beschikking stelt.
```

### pc124-cao-2014-06-12-travel-costs p-1e3e1c4b4a839d5e46623338 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais
die de arbeider daarvoor maakt. Deze tussenkomst supportés par l'ouvrier. Cette intervention prend la
omvat een terugbetaling van de reiskosten berekend forme d'un remboursement des frais de déplace-
op basis van de tarieven van het spoorwegvervoer ment, calculé sur la base des tarifs des chemins de
wanneer de arbeider zich op eigen kracht verplaatst. fer, lorsque l'ouvrier se déplace par ses propres
Ze wordt aangevuld met een mobiliteitsvergoeding moyens. Elle est complétée par une indemnité de
die de arbeider eveneens geniet wanneer hij zich mobilité, dont l'ouvrier bénéficie également lorsqu'il
verplaatst met een voertuig dat de werkgever ter be- se déplace avec un véhicule mis à disposition par
schikking stelt. l'employeur.
De arbeider die zich met de fiets verplaatst ontvangt Le travailleur qui se déplace à vélo reçoit une
een fietsvergoeding in plaats van een terugbetaling indemnité de déplacement à bicyclette au lieu d'un
van de reiskosten en de mobiliteitsvergoeding. remboursement des frais de déplacement et de
l'indemnité de mobilité.
Wanneer de werkgever voor de verplaatsingen een Lorsque l'employeur met un véhicule à disposition
voertuig ter beschikking stelt, genieten de arbeiders pour les déplacements, les travailleurs bénéficient
van een terugbetaling van de reiskosten zoals hierna du remboursement des frais de déplacement tel que
bepaald voor de eventuele verplaatsing tussen hun prévu ci-après pour leur déplacement éventuel entre
woonplaats en de opstapplaats en van de leur domicile et l'endroit de prise en charge, ainsi
mobiliteitsvergoeding over het ganse traject. Onder que de l'indemnité de mobilité pour la totalité du
opstapplaats wordt verstaan de op onder- trajet. L'endroit de prise en charge est l'endroit
```

### pc124-cao-2014-06-12-travel-costs p-6d16d0918e065840649fb6f5 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
nemingsniveau afgesproken plaats van waaruit en convenu au niveau de l'entreprise à partir duquel et
tot waar de arbeider gebruik maakt van het voertuig jusqu'où l'ouvrier peut utiliser le véhicule mis à
dat de werkgever ter beschikking stelt. disposition par l'employeur.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement — 1
```

### pc124-cao-2014-06-12-travel-costs p-0597d7b5821035a50f7fed70 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 3. Het bedrag van de tussenkomsten van de Article 3. Le montant des interventions de
werkgever wordt bepaald op basis van het aantal l'employeur est calculé sur la base du nombre réel
werkelijk afgelegde kilometers. De wijze en de de kilomètres parcourus. Le mode et les modalités
modaliteiten van de berekening van de werkelijk du calcul de la distance réellement parcourue sont
afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En
ondernemingsniveau vastgesteld. Voor cas de déplacements en train, la distance réellement
verplaatsingen met de trein geldt ais werkelijk parcourue sera toujours égale au nombre de
afgelegde afstand steeds het aantal kilometer kilomètres mentionné sur la carte-train ou sur le site
vermeld op de treinkaart of op de website van de web de la SNCB (distance à consulter via le module
NMBS (afstand te raadplegen via de 'module `zoek "Recherche billets & abonnements" sous "Titres de
biljetten en abonnementen' onder 'vervoersbewijzen' transport" sur www.belgianrail.be).
op www.beigianrail
Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de l'en-
ondernemingsniveau of bij betwisting wordt het treprise ou en cas de contestation, le nombre de
aantal te vergoeden kilometers bepaald met toepas- kilomètres à indemniser est alors déterminé à l'aide
sing van de routeplanner Mappy beschikbaar op het du calculateur d'itinéraires Mappy, disponible sur
internet (1-Mpeereeve.nuppy.t.)e). internet (http://www ,m_Lapny,tle
```

### pc124-cao-2014-06-12-travel-costs p-c31e6888f673350d891241db (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours dépasse
twee chauffeurs. 2 heures, il doit y avoir deux chauffeurs.
De chauffeur die in opdracht van de werkgever Le chauffeur qui, à la demande de l'employeur,
personeel naar de plaats van tewerkstelling vervoert conduit du personnel jusqu'au lieu de travail et/ou
en/of terug met een voertuig van de werkgever, retour avec un véhicule de l'employeur reçoit
ontvangt de mobiliteitsvergoeding chauffeur voor de l'indemnité de mobilité "chauffeur" pour le trajet
volledige rit, dus ook voor het traject dat hij alleen complet, donc également pour le trajet qu'il parcourt
rijdt. seul.
Tegemoetkoming in de reiskosten - CAO - 12/06/2014 - CCT - Intervention dané les frais de déplacement - 3
De bestuurder die geen personeel vervoert ontvangt Le chauffeur qui ne conduit pas de personnel reçoit
de mobiliteitsvergoeding passagier. l'indemnité "passager".
```

### pc124-cao-2014-06-12-travel-costs p-f91e917284f34772f988015d (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et de
mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 l'indemnité de mobilité visés aux articles 4 et 5 de la
van deze cao. De fietsvergoeding bedraagt € 0,22 présente CCT. L'indemnité de déplacement à
per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,22 par kilomètre
effectivement parcouru.
```

### pc124-cao-2014-06-12-travel-costs p-f48a2d0387d149e449c02f16 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 7. De patronale tussenkomst wordt, voor wat Article 7. L'intervention patronale est scindée pour
betreft zijn berekeningswijze, in twee delen gesplitst. sa comptabilisation en deux parties. La première
Het eerste deel betreft de normale verplaatsing tus- concerne le déplacement normal courant entre le
sen de woonplaats en de sociale zetel of de opstap- domicile et le siège social ou l'endroit de prise en
plaats. Het tweede deel betreft de ex-sedentaire ver- charge. La deuxième concerne le déplacement
plaatsing tot aan de werf. excédentaire jusqu'au chantier.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre
december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,
onbepaalde duur, met dien verstande dat deze ten étant entendu qu'elle peut être modifiée à tout
allen tijde kan worden aangepast aan de moment pour tenir compte des dispositions
bepalingen van andere cao's gesloten in het d'autres CCT conclues au sein de la Commission
Paritair Comité voor het Bouwbedrijf. paritaire de la construction. .
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par chaque partie
in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation doit être signifiée par lettre
aangetekend schrijven, gericht aan de Voorzitter recommandée au Président de la Commission
van het Paritair Comité voor het Bouwbedrijf. paritaire.
```

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Article 12.
```

### pc124-travel-cao-binding-2015-04-10 p-f75dff7ef885f5e110c7999e (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Intervention dans les frais de déplacement (Convention Tegemoetkoming in de reiskosten (Overeenkomst
enregistrée le 16 septembre 2014 sous le numéro 123377/CO/124) geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)
```

### pc124-travel-cao-binding-2015-04-10 p-3dd5dc2ffa780e7d52e631c4 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2015/12046] [C − 2015/12046]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à l’intervention gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
dans les frais de déplacement (1) de tegemoetkoming in de reiskosten (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-2014-06-12-travel-costs p-9c0feb78f18b845b6f432a69 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
ondertekenende partijen van deze overeenkomst, signataires de la présente convention, est déposé au
wordt neergelegd op de griffie van- de administratie greffe de l'administration des relations collectives de
van de collectieve arbeidsbetrekkingen van de travail du Service Public Fédéral Emploi, Travail et
Federale Overheidsdienst Werkgelegenheid, Arbeid Concertation sociale.
en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik Dans le cas où l'ouvrier utilise plusieurs moyens de
maakt van meerdere vervoermiddelen (trein, auto- transport (train, autobus, véhicule personnel, etc.)
bus, persoonlijk vervoermiddel, enz.), moet de pour son déplacement, l'intervention doit être
tegemoetkoming afzonderlijk berekend worden voor calculée séparément pour le trajet pour lequel
het traject dat de arbeider per trein aflegt (barema A) l'ouvrier utilise le train (barème A) et pour le trajet
en voor het traject dat hij met andere pour lequel il utilise autres moyens de transport
vervoermiddelen aflegt (barema B), en worden de (barème B), et les montants ainsi obtenus sont
aldus bekomen bedragen opgeteld. ensuite additionnés.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement —2
```

### pc124-cao-2014-06-12-travel-costs p-bec3c5dc9ce277027d7cfd9f (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 5. Voor zover de werkelijke totale afstand die Article 5. Pour autant que la distance totale réelle
per dag wordt afgelegd minstens 10 km bedraagt, is parcourue par jour est d'au moins 10 km, l'indemnité
de mobiliteitsvergoeding verschuldigd voor aile de mobilité est due pour tous les kilomètres
werkelijk afgelegde kilometers. réellement parcourus.
Voor de arbeiders die zich met de trein verplaatsen Pour les ouvriers qui se déplacent en train, le mon-
is het dagbedrag van de mobiliteitsvergoeding gelijk tant journalier de l'indemnité de mobilité est égal à
aan € 0,0870 vermenigvuldigd met het aantal € 0,0870 multiplié par le nombre de kilomètres men-
kilometers vermeld op de treinkaart of op de website tionné sur la carte-train ou sur le site web de la
van de NMBS. SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant de l'indemnité de
basisbedrag van de mobiliteitsvergoeding vastge- mobilité varie en fonction de la distance totale réelle-
steld in functie van de werkelijke totale afstand die ment parcourue par jour, conformément au tableau
per dag wordt afgelegd, overeenkomstig de hieron- ci-après. Le montant journalier de l'indemnité de mo-
der vermelde tabel. Het per dag verschuldigde be- bilité est obtenu en multipliant le montant de base
drag van de mobiliteitsvergoeding wordt bekomen par le nombre total de kilomètres réellement
door het basisbedrag te vermenigvuldigen met het parcourus.
totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
```

### pc124-cao-2014-06-12-travel-costs p-b1a9757e52a3e8c61431a4ed (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
per dag courue par jour
0 tot 59 km € 0,0516 0 à 59 km € 0,0516
60 tot 77 km € 0,0563 60 à 77 km € 0,0563
78 tot 103 km € 0,0583 78 à 103 km € 0,0583
104 tot 129 km € 0,0603 104 à 129 km € 0,0603
130 tot 155 km € 0,0644 130 à 155 km € 0,0644
156 tot 207 km € 0,0682 156 à 207 km € 0,0682
208 tot 259 km € 0,0703 208 à 259 km € 0,0703
260 km en meer € 0,0723 260 km et plus € 0,0723
De arbeider die personeel naar en van de L'ouvrier qui conduit du personnel jusqu'au et du lieu
werkplaats vervoert, buiten de werkuren met een de travail, en dehors des heures de travail, avec un
voertuig ter beschikking gesteld door de werkgever, véhicule mis à disposition par l'employeur, a droit, eu
'haeft, gelet op de afstanden die moeten worden égard aux distances à parcourir et aux frais particu-
afgelegd en de bijzondere onkosten eigen aan de liers exposés pour compte de l'employeur, à une in-
werkgever, recht ten titel van forfaitaire compensatie demnité corrigée de mobilité à titre de compensation
op een gecorrigeerde mobiliteitsvergoeding. Deze is forfaitaire. Celle-ci est égale à € 0,1316 par kilomètre
gelijk aan € 0,1316 per werkelijk afgelegde kilometer réellement parcouru dès le premier kilomètre. Les
vanaf de eerste kilometer. Bestaande défraiements de frais existants, au moins équiva-
onkostenvergoedingen die minstens gelijkwaardig lents, restent d'application.
zijn blijven van kracht.
```

### pc124-cao-2014-06-12-travel-costs p-c2ddd8d42ba98806af9fdeb3 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de
gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre.
Voor de arbeiders die zich met de trein verplaatsten Pour les ouvriers qui se déplacent en train, le
is het bedrag van de terugbetaling van de reiskosten montant du remboursement des frais de déplace-
opgenomen in barema A. Dit barema bepaalt het ment est repris dans le barème A. Ce barème déter-
wekelijks verschuldigd bedrag per afstand in mine le montant hebdomadaire dû pour la distance
kilometer, zoals vermeld op de treinkaart of op de en kilomètres mentionnée sur la carte-train ou sur le
website van de NMBS. site web de la SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant du remboursement
bedrag van de terugbetaling van de reiskosten opge- des frais de déplacement est repris dans le barème
nomen in barema B. Dit barema bepaalt het B. Ce barème détermine le montant hebdomadaire
wekelijks verschuldigd bedrag voor de werkelijke dû pour la distance totale réellement parcourue par
totale afstand die per dag wordt afgelegd. jour.
Bij elke wijziging van de tarieven van het spoorweg- A chaque modification des tarifs des chemins de fer,
,
vervoer wordt het bedrag van de terugbetaling van le montant du remboursement des frais de déplace-
de reiskosten vermeld in de barema's A en B aange- ment mentionné dans les barèmes A et B est
past. De nieuwe barema's maken telkens het voor- adapté. Les nouveaux barèmes feront à chaque fois
werp uit van een document dat, na akkoord van de l'objet d'un document qui, après accord des parties
```

### pc124-cao-2005-12-22-working-time p-13b09560f1ab1d8787bbded3 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Hoofdstuk 8 - Verlegging van de grenzen Chapitre 8 - Elargissement des limites de
van het begin en het einde van de arbeids- début et de fin de la journée de travail
dag
```

### pc124-cao-2005-12-22-working-time p-1de8b83df9bf153836d7bebf (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Artikel 55. §1. In afwijking op artikel 4 van de wet Article 55. § 1 e r . Par dérogation à l'article 4 de la
van 6 april 1960 betreffende de uitvoering van loi du 6 avril 1960 concernant l'exécution des
bouwwerken, worden de grenzen voor het begin travaux de construction, les limites de début et de
en het einde van de arbeidsdag voor de in artikel 1 fin de la journée de travail dans les entreprises
bedoelde ondernemingen, vastgesteld op 6 uur en visées à l'article 1 e r , sont fixées à 6 heures et à 19
19 uur. heures.
```

### pc124-cao-2005-12-22-working-time p-4722a4a5a9950d808c06d5d2 (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
§ 2. In afwijking van §1 worden de grenzen voor § 2. Par dérogation au § 1 e r , les limites de début et
het begin en einde van de arbeidsdag voor de de fin de la journée de travail dans les entreprises
ondernemingen van de bouwmaterialenhandel, du négoce des matériaux de construction, sont
vastgesteld, tijdens de période gaande van 1 april fixées, pendant la période allant du 1 er avril au 31
tôt en met 31 oktober op 5 uur en 19 u 30 uur voor octobre inclus, à 5 heures et 19 heures 30 pour les
de arbeiders die betrokken worden bij de levering ouvriers préposés à la livraison des matériaux de
van de bouwmaterialen. Deze regeling kan echter construction. Ce régime ne peut cependant être
maar ingaan indien de werkgever daaromtrent een appliqué que si l'employeur en a introduit la
aanvraag heeft ingediend bij het Paritair Comité demande auprès de la Commission paritaire de la
voor het Bouwbedrijf. Construction.
Hoofdstuk 9 - Slotbepalingen Chapitre 9 - Dispositions finales
```

### pc124-cao-2005-12-22-working-time p-c5c056a7dfb5d1b566f24184 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Artikel 56. De volgende bepalingen worden opge- Article 56. Les dispositions suivantes sont
heven op de datum van inwerkingtreding van deze abrogées à la date d'entrée en vigueur de cette
collectieve arbeidsovereenkomst: convention collective de travail:
• collectieve arbeidsovereenkomst van 6 de- • convention collective du travail du 6 décembre
cember 1973 betreffende de arbeidsduur, 1973 relative à la durée du travail,
• artikel 2 van de collectieve arbeidsovereen- • article 2 de la convention collective de travail
komst van 4 oktober 2001 tôt uitvoering van du 4 octobre 2001 portant exécution de
sommige bepalingen van het sectoraal ak- certaines dispositions de l'accord sectoriel
koord 2001-2004 van 5 april en 28 juni 2001, 2001-2002 des 5 avril et 28 juin 2001, conclu
gesloten in het Paritair Comité voor het Bouw- au sein de la Commission paritaire de la
bedrijf Construction.
CAO 22/12/2005 16 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### labour-act-2026-05-18 p-0e2672651bd0c1030ac0dcd7 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 18. Hoofdstuk 7 van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, dat de artikelen 27 en 28 bevat, wordt opgeheven.
Onderafdeling 4. - Wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-f3bbac31fd30bbde2ace9ece (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven.
```

### labour-act-2026-05-18 p-85e756603e1922d816b60b99 (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven.
Onderafdeling 5. - Wijziging van het koninklijk besluit van 30 mei 1960 getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-76ba830dd18525c1bbaad57c (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven.
Onderafdeling 6. - Wijziging van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-fe1d1ca5e81626ec3fc990c0 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 5. Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen.
Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft. <KBN5 23-10-1978, art. 24, § 1>
(De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen.) <KBN5 23-10-1978, art. 24, § 2.>
```

### pc124-cao-2005-12-22-working-time p-c603a1be3a8cc33ef0680fda (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
§ 2 In de in artikel 1 bedoelde ondememingen die § 2. Dans les entreprises visées à l'article 1 e r qui
een vakbondsafvaardiging hebben, is het akkoord ont une délégation syndicale, l'accord de la
van de meerderheid van de leden van de vak- majorité de la délégation syndicale est requis. La
bondsafvaardiging vereist. De afvaardiging be- délégation dispose d'un délai de 30 jours pour se
schikt over een termijn van 30 dagen om zich uit te prononcer sur l'introduction de ce régime de
spreken over de invoering van deze arbeidsrege- travail. Si la délégation syndicale ne réagit pas
ling. Reageert de vakbondsafvaardiging niet bin- dans ce délai, l'employeur peut appliquer le
nen deze termijn, dan mag de werkgever de rege- régime.
ling toepassen.
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Art. 51. De hiërarchie van de bronnen der verbintenissen in de arbeidsbetrekkingen tussen werkgevers en werknemers is als volgt vastgesteld :
1. de dwingende bepalingen van de wet;
2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
3. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomsten, wanneer de werkgever de overeenkomst ondertekend heeft of aangesloten is bij een organisatie die deze overeenkomsten heeft ondertekend, in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
d) de overeenkomsten gesloten buiten een paritair orgaan;
4. de geschreven individuele overeenkomst;
5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;
6. het arbeidsreglement;
7. de aanvullende bepalingen van de wet;
8. de mondelinge individuele overeenkomst;
9. het gebruik.
```

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Art. 51/1. [1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° Paritair comité: paritair comité of paritair subcomité:
2° Het oude paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren voor deze wijzigingen;
3° Het nieuwe paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren na deze wijzigingen;
§ 2. Wanneer de Koning de werkingssfeer van een paritair comité wijzigt of opheft of een paritair comité opricht op basis van de artikelen 35 tot 37, bepaalt hij, op eenparig advies van het oude paritair comité, de koninklijke besluiten inzake de loon- of arbeidsvoorwaarden in de schoot van het oude paritair comité, die van toepassing blijven na deze wijzigingen, alsook de werkgevers en werknemers die aan deze besluiten zijn onderworpen;
§ 3. Bij gebreke aan een eenparig advies van het oude paritair comité, uitgebracht vóór de inwerkingtreding van het op basis van de artikelen 35 tot 37 aangenomen koninklijk besluit, blijven de van het oude naar het nieuwe paritair comité overgegane werkgevers en werknemers onderworpen aan de op basis van de arbeidswetgeving aangenomen koninklijke besluiten tot vaststelling van loon- en arbeidsvoorwaarden binnen het oude paritair comité die op het ogenblik van de overgang op hen van toepassing zijn, totdat deze besluiten worden opgeheven of gewijzigd.]1
----------
(1)<Ingevoegd bij W 2022-12-26/27, art. 5, 034; Inwerkingtreding : 01-01-2023>
HOOFDSTUK V. _ TOEZICHT EN STRAFBEPALINGEN.
AFDELING I. _ TOEZICHT.
```

### pc124-cao-2011-07-01-working-time-organisation p-914bbe914c8d0e05377b1a87 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 2. Deze CAO heeft tot doel de volgende Article 2. Cette CCT a pour objet de modifier les
CAO's te wijzigen: CCT suivantes :
De CAO van 22 december 2005 betreffende de La CCT du 22 décembre 2005 relative à
arbeidstijdorganisatie; l'organisation du temps de travail;
De CAO van 29 september 2005 tot uitvoering La CCT du 29 septembre 2005 portant exécution
van artikel 26bis van de Arbeidswet van 16 de l'article 26bis de la loi du 16 mars 1971 sur le
maart 1971. travail.
```

### pc124-cao-2011-07-01-working-time-organisation p-919eccf3fff6dcfeb8e4deb9 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 3. Artikel 10, § 2 van de voormelde CAO van Article 3. L'article 10, § 2 de la CCT du 22
22 december 2005 wordt aangevuld met het décembre 2005 précitée, est complété avec l'alinéa
volgende lid: suivant:
"De invoering van deze arbeidsregeling is afhankelijk "L'introduction de ce régime de travail dépend de
van het naleven van de toepassingsmodaliteiten l'observation des modalités d'application telles que
zoals de vrijwilligheid voor de werknemer, de l'accord de l'ouvrier, l'application correcte des CCT
correcte toepassing van aile CAO's in het bedrijf, de dans l'entreprise, le règlement de la récupération ou
regeling inzake recuperatie of uitbetaling, de du paiement, l'information sur le suivi de l'AR 213 à
informatie over de opvolging KB 213 aan de la délégation syndicale."
syndicale afvaardig in g ."
```

### pc124-cao-2011-07-01-working-time-organisation p-09e1be44690f30373df69aa8 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 4. Artikel 4, 2 e lid van de voormelde CAO van Article 4. L'article 4, 2 ème alinéa de la CCT du 29
29 september 2005 wordt vervangen door de septembre 2005 est remplacé par les dispositions
volgende bepalingen: suivantes:
"Zijn niet begrepen in dit maximum van 130 uur per' "Ne sont pas comprises dans ce maximum de 130
jaar waarvoor de arbeider kan kiezen om af te zien heures par année que l'ouvrier peut choisir de ne
van inhaalrust, de uren gebaseerd op artikel 7 van pas récupérer, les heures fondées sur l'article 7 de
het KB nr. 213 van 26 september 1983. l'arrêté royal n° 213 du 26 septembre 1983.
Niettemin, wanneer de onderneming gebruik maakt Néanmoins, lorsque l'entreprise utilise l'article 7 de
van artikel 7 van het voormelde KB nr. 213, en de l'AR n° 213 précité et que l'ouvrier, outre l'application
arbeider, naast de toepassing van deze de ce régime de travail, dépasse également les
arbeidsregeling, ook overschrijdingen kent van de limites normales du temps de travail en application
normale arbeidsduurgrenzen in toepassing van de des articles 25 et/ou 26, §1 er, 3° de la loi du 16 mars
artikelen 25 en/of 26, §1, 3° van de Arbeidswet van 197.1 sur le travail, le nombre d'heures que l'ouvrier
Arbeidstijdorganisatie — CAO — 01/07/2011 — CCT — Organisation du temps de travail —1
r.ee.(Ze_effeeMeaVEÉZEMEUMMME:C;MBMEMZfrÉMNEZEMZEÉEMZMeZZ' .../AME.M.MŒOPZ, AMeng:
16 maart 1971, bedraagt het aantal uren waarvoor peut choisir de ne pas récupérer est égal à 180
de arbeider kan kiezen om af te zien van inhaalrust heures maximum par année.
maximaal 180 uur per jaar.
Flet blijft de vrije keuze van de arbeider om al dan L'ouvrier garde la liberté du choix pour la
niet af te zien van inhaalrust voor deze uren." récupération ou non de ces heures".
```

### pc124-cao-2011-07-01-working-time-organisation p-43ceea5405c0ffdf8ecfe1ac (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de tra-
treedt in werking op 1 januari 2011 en wordt vail entre en vigueur le l er janvier 2011 et est
gesloten voor onbepaalde duur. conclue pour une durée indéterminée.
e"A- d'aa-45:LS
Zij heeft dezelfde opzeggingsmodaliteiten ais à'e Ses dispositions de dénonciation sont identiques à
CAO's die ze wijzigt. celles des CCT qu'elle modifie.
Arbeidstijdorganisatie - CAO - 01/07/2011 - CCT - Organisation du temps de travail - 2
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-896125e6c9014f1f02b95eea (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Art. 6. Deze collectieve arbeidsovereenkomst vervangt de collec- Art. 6. La présente convention collective de travail remplace la
tieve arbeidsovereenkomst van 15 januari 2008 betreffende de uurlo- convention collective de travail du 15 janvier 2008 concernant les
nen, gesloten in het Paritair Subcomité voor de terugwinning van salaires horaires, conclue au sein de la Sous-commission paritaire pour
metalen, algemeen verbindend verklaard bij koninklijk besluit van la récupération de métaux, rendue obligatoire par arrêté royal le
7 december 2008 (Belgisch Staatsblad van 5 februari 2009). 7 décembre 2008 (Moniteur belge du 5 février 2009).
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-5ffed23d5deb421d037482e2 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Art. 7. Deze collectieve arbeidsovereenkomst heeft uitwerking met Art. 7. La présente convention collective de travail entre en vigueur
ingang van 1 januari 2012 en wordt gesloten voor onbepaalde duur. le 1er janvier 2012 et est conclue pour une durée indéterminée.
Zij kan door één van de partijen worden opgezegd mits een Elle peut être dénoncée par une des parties moyennant un préavis de
opzegging van drie maanden wordt betekend bij een ter post aangete- trois mois, notifié par lettre recommandée à la poste, adressée au
kende brief, gericht aan de voorzitter van het Paritair Subcomité voor président de la Sous-commission paritaire pour la récupération de
de terugwinning van metalen en aan de ondertekenende partijen. métaux, ainsi qu’à toutes les parties signataires.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 10 octobre 2012.
10 oktober 2012.
De Minister van Werk, La Ministre de l’Emploi,
Mevr. M. DE CONINCK Mme M. DE CONINCK
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2012 — 3382 [2012/205614] F. 2012 — 3382 [2012/205614]
10 OKTOBER 2012. — Koninklijk besluit waarbij algemeen verbin- 10 OCTOBRE 2012. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 1er juillet 2011, conclue au sein de la
1 juli 2011, gesloten in het Paritair Comité voor het bouwbedrijf, tot Commission paritaire de la construction, modifiant les conventions
wijziging van de collectieve arbeidsovereenkomsten betreffende collectives de travail relatives à l’organisation du temps de
de arbeidstijdorganisatie (1) travail (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-9d7f398e470e16ea93a019ef (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-b2ac88b994944e972242086f (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
67684 BELGISCH STAATSBLAD — 13.11.2012 — MONITEUR BELGE
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-1ca1c7aaf755574267429a59 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 1 juli 2011, gesloten du 1er juillet 2011, reprise en annexe, conclue au sein de la Commission
in het Paritair Comité voor het bouwbedrijf, tot wijziging van de paritaire de la construction, modifiant les conventions collectives de
collectieve arbeidsovereenkomsten betreffende de arbeidstijdorganisa- travail relatives à l’organisation du temps de travail.
tie.
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-5daf6a29bdcac9f6052b4145 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 10 oktober 2012. Donné à Bruxelles, le 10 octobre 2012.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
Mevr. M. DE CONINCK Mme M. DE CONINCK
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 1 juli 2011 Convention collective de travail du 1er juillet 2011
Wijziging van de collectieve arbeidsovereenkomsten betreffende de Modification des conventions collectives de travail relatives à l’organi-
arbeidstijdorganisatie (Overeenkomst geregistreerd op 27 juli 2011 sation du temps de travail (Convention enregistrée le 27 juillet 2011
onder het nummer 104948/CO/124) sous le numéro 104948/CO/124)
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-48bde2dd6b3a38eb4319c582 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. La présente convention collective de travail s’applique
op de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises ressortissant à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. compétence de la Commission paritaire de la construction.
In deze collectieve arbeidsovereenkomst verstaat men onder ″arbei- Dans la présente convention collective de travail, on entend par
ders″ : de arbeiders en arbeidsters. ″ouvriers″ : les ouvriers et les ouvrières.
```

### pc124-barema-b-2026-02-01 p-41f9bc2b728af4408dbd4550 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
1,0000 7,1500 0,0619* 0,1000* 0,1579
2,0000 14,3000 0,1238* 0,2000* 0,3158
3,0000 14,3000 0,1857* 0,3000* 0,4737
4,0000 14,3000 0,2476* 0,4000* 0,6316
5,0000 14,3000 0,3095* 0,5000* 0,7895
6,0000 14,3000 0,3714* 0,6000* 0,9474
7,0000 14,9000 0,4333* 0,7000* 1,1053
8,0000 15,5000 0,4952* 0,8000* 1,2632
```

### pc124-barema-b-2026-02-01 p-79957891e2a623ed46d076e8 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
9,0000 16,1500 0,5571* 0,9000* 1,4211
10,0000 16,8000 0,6190 1,0000 1,5790
11,0000 17,3500 0,6809 1,1000 1,7369
12,0000 17,9000 0,7428 1,2000 1,8948
13,0000 18,4500 0,8047 1,3000 2,0527
14,0000 19,0000 0,8666 1,4000 2,2106
15,0000 19,5000 0,9285 1,5000 2,3685
16,0000 20,0000 0,9904 1,6000 2,5264
17,0000 21,1000 1,0523 1,7000 2,6843
18,0000 22,2000 1,1142 1,8000 2,8422
19,0000 22,7500 1,1761 1,9000 3,0001
20,0000 23,3000 1,2380 2,0000 3,1580
21,0000 23,8000 1,2999 2,1000 3,3159
22,0000 24,3000 1,3618 2,2000 3,4738
23,0000 24,9000 1,4237 2,3000 3,6317
24,0000 25,5000 1,4856 2,4000 3,7896
25,0000 26,0000 1,5475 2,5000 3,9475
26,0000 26,5000 1,6094 2,6000 4,1054
27,0000 27,0000 1,6713 2,7000 4,2633
28,0000 27,5000 1,7332 2,8000 4,4212
```

### pc124-barema-b-2026-02-01 p-82bf36008540b385a5f796e3 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
29,0000 28,0000 1,7951 2,9000 4,5791
30,0000 28,5000 1,8570 3,0000 4,7370
31,0000 29,0000 1,9189 3,1000 4,8949
32,0000 29,5000 1,9808 3,2000 5,0528
33,0000 30,2500 2,0427 3,3000 5,2107
34,0000 31,0000 2,1046 3,4000 5,3686
35,0000 32,0000 2,1665 3,5000 5,5265
36,0000 33,0000 2,2284 3,6000 5,6844
37,0000 33,0000 2,2903 3,7000 5,8423
38,0000 33,0000 2,3522 3,8000 6,0002
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
```

### pc124-barema-b-2026-02-01 p-9bcba660b8f3d47691ad240b (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
39,0000 33,5000 2,4141 3,9000 6,1581
40,0000 34,0000 2,4760 4,0000 6,3160
41,0000 34,5000 2,5379 4,1000 6,4739
42,0000 35,0000 2,5998 4,2000 6,6318
43,0000 36,0000 2,6617 4,3000 6,7897
44,0000 37,0000 2,7236 4,4000 6,9476
45,0000 37,7500 2,7855 4,5000 7,1055
46,0000 38,5000 2,8474 4,6000 7,2634
47,0000 39,0000 2,9093 4,7000 7,4213
48,0000 39,5000 2,9712 4,8000 7,5792
49,0000 40,0000 3,0331 4,9000 7,7371
50,0000 40,5000 3,0950 5,0000 7,8950
51,0000 41,0000 3,1569 5,1000 8,0529
52,0000 41,5000 3,2188 5,2000 8,2108
53,0000 42,0000 3,2807 5,3000 8,3687
54,0000 42,5000 3,3426 5,4000 8,5266
55,0000 43,0000 3,4045 5,5000 8,6845
56,0000 43,5000 3,4664 5,6000 8,8424
```

### pc124-barema-b-2026-02-01 p-a9b4e5aecc6b478bdba86f78 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
57,0000 44,5000 3,5283 5,7000 9,0003
58,0000 45,5000 3,5902 5,8000 9,1582
59,0000 45,5000 3,6521 5,9000 9,3161
60,0000 45,5000 4,0560 6,3600 9,4740
61,0000 46,7500 4,1236 6,4660 9,6319
62,0000 48,0000 4,1912 6,5720 9,7898
63,0000 48,0000 4,2588 6,6780 9,9477
64,0000 48,0000 4,3264 6,7840 10,1056
65,0000 48,0000 4,3940 6,8900 10,2635
66,0000 48,0000 4,4616 6,9960 10,4214
67,0000 48,0000 4,5292 7,1020 10,5793
68,0000 48,0000 4,5968 7,2080 10,7372
69,0000 49,5000 4,6644 7,3140 10,8951
70,0000 51,0000 4,7320 7,4200 11,0530
71,0000 51,0000 4,7996 7,5260 11,2109
72,0000 51,0000 4,8672 7,6320 11,3688
73,0000 52,0000 4,9348 7,7380 11,5267
74,0000 53,0000 5,0024 7,8440 11,6846
75,0000 53,0000 5,0700 7,9500 11,8425
76,0000 53,0000 5,1376 8,0560 12,0004
```

### pc124-barema-b-2026-02-01 p-48f594680d0669478015a577 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
77,0000 54,5000 5,2052 8,1620 12,1583
78,0000 56,0000 5,4600 8,4630 12,3162
79,0000 56,0000 5,5300 8,5715 12,4741
80,0000 56,0000 5,6000 8,6800 12,6320
81,0000 57,5000 5,6700 8,7885 12,7899
82,0000 59,0000 5,7400 8,8970 12,9478
83,0000 59,0000 5,8100 9,0055 13,1057
84,0000 59,0000 5,8800 9,1140 13,2636
```

### pc124-barema-b-2026-02-01 p-ba363d14391a0769709a6175 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
85,0000 59,0000 5,9500 9,2225 13,4215
86,0000 59,0000 6,0200 9,3310 13,5794
87,0000 60,0000 6,0900 9,4395 13,7373
88,0000 61,0000 6,1600 9,5480 13,8952
89,0000 61,0000 6,2300 9,6565 14,0531
90,0000 61,0000 6,3000 9,7650 14,2110
91,0000 61,0000 6,3700 9,8735 14,3689
92,0000 61,0000 6,4400 9,9820 14,5268
93,0000 62,0000 6,5100 10,0905 14,6847
94,0000 63,0000 6,5800 10,1990 14,8426
95,0000 63,0000 6,6500 10,3075 15,0005
96,0000 63,0000 6,7200 10,4160 15,1584
97,0000 64,0000 6,7900 10,5245 15,3163
98,0000 65,0000 6,8600 10,6330 15,4742
99,0000 65,0000 6,9300 10,7415 15,6321
100,0000 65,0000 7,0000 10,8500 15,7900
101,0000 65,0000 7,0700 10,9585 15,9479
102,0000 65,0000 7,1400 11,0670 16,1058
103,0000 66,0000 7,2100 11,1755 16,2637
104,0000 67,0000 7,5296 11,5440 16,4216
```

### pc124-barema-b-2026-02-01 p-f3e75c22e84083708091b13a (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
105,0000 68,0000 7,6020 11,6550 16,5795
106,0000 69,0000 7,6744 11,7660 16,7374
107,0000 69,0000 7,7468 11,8770 16,8953
108,0000 69,0000 7,8192 11,9880 17,0532
109,0000 69,0000 7,8916 12,0990 17,2111
110,0000 69,0000 7,9640 12,2100 17,3690
111,0000 69,0000 8,0364 12,3210 17,5269
112,0000 69,0000 8,1088 12,4320 17,6848
113,0000 71,0000 8,1812 12,5430 17,8427
114,0000 73,0000 8,2536 12,6540 18,0006
115,0000 73,0000 8,3260 12,7650 18,1585
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
```

### pc124-barema-b-2026-02-01 p-954638b85775d01466dce50e (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
116,0000 73,0000 8,3984 12,8760 18,3164
117,0000 73,0000 8,4708 12,9870 18,4743
118,0000 73,0000 8,5432 13,0980 18,6322
119,0000 73,0000 8,6156 13,2090 18,7901
120,0000 73,0000 8,6880 13,3200 18,9480
121,0000 74,5000 8,7604 13,4310 19,1059
122,0000 76,0000 8,8328 13,5420 19,2638
123,0000 76,0000 8,9052 13,6530 19,4217
124,0000 76,0000 8,9776 13,7640 19,5796
125,0000 76,0000 9,0500 13,8750 19,7375
126,0000 76,0000 9,1224 13,9860 19,8954
127,0000 76,0000 9,1948 14,0970 20,0533
128,0000 76,0000 9,2672 14,2080 20,2112
129,0000 77,5000 9,3396 14,3190 20,3691
130,0000 79,0000 10,0490 15,1060 20,5270
131,0000 80,5000 10,1263 15,2222 20,6849
132,0000 82,0000 10,2036 15,3384 20,8428
```

### pc124-barema-b-2026-02-01 p-591cf406484acf078e008459 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
133,0000 82,0000 10,2809 15,4546 21,0007
134,0000 82,0000 10,3582 15,5708 21,1586
135,0000 82,0000 10,4355 15,6870 21,3165
136,0000 82,0000 10,5128 15,8032 21,4744
137,0000 82,0000 10,5901 15,9194 21,6323
138,0000 82,0000 10,6674 16,0356 21,7902
139,0000 83,5000 10,7447 16,1518 21,9481
140,0000 85,0000 10,8220 16,2680 22,1060
141,0000 85,0000 10,8993 16,3842 22,2639
142,0000 85,0000 10,9766 16,5004 22,4218
143,0000 85,0000 11,0539 16,6166 22,5797
144,0000 85,0000 11,1312 16,7328 22,7376
145,0000 85,0000 11,2085 16,8490 22,8955
146,0000 85,0000 11,2858 16,9652 23,0534
147,0000 86,5000 11,3631 17,0814 23,2113
148,0000 88,0000 11,4404 17,1976 23,3692
149,0000 88,0000 11,5177 17,3138 23,5271
150,0000 88,0000 11,5950 17,4300 23,6850
151,0000 88,0000 11,6723 17,5462 23,8429
152,0000 88,0000 11,7496 17,6624 24,0008
```

### pc124-barema-b-2026-02-01 p-673198e057bcd65bd5d3cbc9 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
153,0000 88,0000 11,8269 17,7786 24,1587
154,0000 88,0000 11,9042 17,8948 24,3166
155,0000 91,0000 11,9815 18,0110 24,4745
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
156,0000 94,0000 12,7608 18,8604 24,6324
157,0000 94,0000 12,8426 18,9813 24,7903
158,0000 94,0000 12,9244 19,1022 24,9482
159,0000 94,0000 13,0062 19,2231 25,1061
160,0000 94,0000 13,0880 19,3440 25,2640
```

### pc124-barema-b-2026-02-01 p-6c8d051bd67bc89e2621d178 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
161,0000 94,0000 13,1698 19,4649 25,4219
162,0000 94,0000 13,2516 19,5858 25,5798
163,0000 96,0000 13,3334 19,7067 25,7377
164,0000 98,0000 13,4152 19,8276 25,8956
165,0000 98,0000 13,4970 19,9485 26,0535
166,0000 98,0000 13,5788 20,0694 26,2114
167,0000 98,0000 13,6606 20,1903 26,3693
168,0000 98,0000 13,7424 20,3112 26,5272
169,0000 99,5000 13,8242 20,4321 26,6851
170,0000 101,0000 13,9060 20,5530 26,8430
171,0000 101,0000 13,9878 20,6739 27,0009
172,0000 101,0000 14,0696 20,7948 27,1588
173,0000 101,0000 14,1514 20,9157 27,3167
174,0000 101,0000 14,2332 21,0366 27,4746
175,0000 102,5000 14,3150 21,1575 27,6325
176,0000 104,0000 14,3968 21,2784 27,7904
177,0000 104,0000 14,4786 21,3993 27,9483
178,0000 104,0000 14,5604 21,5202 28,1062
179,0000 104,0000 14,6422 21,6411 28,2641
180,0000 104,0000 14,7240 21,7620 28,4220
```

### pc124-barema-b-2026-02-01 p-793f29a23ca0b6beb7460cdb (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
181,0000 104,0000 14,8058 21,8829 28,5799
182,0000 104,0000 14,8876 22,0038 28,7378
183,0000 105,5000 14,9694 22,1247 28,8957
184,0000 107,0000 15,0512 22,2456 29,0536
185,0000 107,0000 15,1330 22,3665 29,2115
186,0000 107,0000 15,2148 22,4874 29,3694
187,0000 107,0000 15,2966 22,6083 29,5273
188,0000 107,0000 15,3784 22,7292 29,6852
189,0000 107,0000 15,4602 22,8501 29,8431
190,0000 107,0000 15,5420 22,9710 30,0010
191,0000 108,5000 15,6238 23,0919 30,1589
192,0000 110,0000 15,7056 23,2128 30,3168
193,0000 110,0000 15,7874 23,3337 30,4747
194,0000 110,0000 15,8692 23,4546 30,6326
195,0000 110,0000 15,9510 23,5755 30,7905
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
```

### pc124-barema-b-2026-02-01 p-6574bb8cbbcff977c408477c (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
196,0000 110,0000 16,0328 23,6964 30,9484
197,0000 110,0000 16,1146 23,8173 31,1063
198,0000 110,0000 16,1964 23,9382 31,2642
199,0000 111,5000 16,2782 24,0591 31,4221
200,0000 113,0000 16,3600 24,1800 31,5800
201,0000 113,0000 16,4418 24,3009 31,7379
202,0000 113,0000 16,5236 24,4218 31,8958
203,0000 113,0000 16,6054 24,5427 32,0537
204,0000 113,0000 16,6872 24,6636 32,2116
205,0000 113,0000 16,7690 24,7845 32,3695
206,0000 113,0000 16,8508 24,9054 32,5274
207,0000 114,5000 16,9326 25,0263 32,6853
208,0000 116,0000 17,5552 25,7088 32,8432
```

### pc124-barema-b-2026-02-01 p-6edce93f855e1fdfea07fdec (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
209,0000 117,5000 17,6396 25,8324 33,0011
210,0000 119,0000 17,7240 25,9560 33,1590
211,0000 119,0000 17,8084 26,0796 33,3169
212,0000 119,0000 17,8928 26,2032 33,4748
213,0000 119,0000 17,9772 26,3268 33,6327
214,0000 119,0000 18,0616 26,4504 33,7906
215,0000 119,0000 18,1460 26,5740 33,9485
216,0000 119,0000 18,2304 26,6976 34,1064
217,0000 121,0000 18,3148 26,8212 34,2643
218,0000 123,0000 18,3992 26,9448 34,4222
219,0000 123,0000 18,4836 27,0684 34,5801
220,0000 123,0000 18,5680 27,1920 34,7380
221,0000 123,0000 18,6524 27,3156 34,8959
222,0000 123,0000 18,7368 27,4392 35,0538
223,0000 124,5000 18,8212 27,5628 35,2117
224,0000 126,0000 18,9056 27,6864 35,3696
225,0000 126,0000 18,9900 27,8100 35,5275
226,0000 126,0000 19,0744 27,9336 35,6854
227,0000 126,0000 19,1588 28,0572 35,8433
228,0000 126,0000 19,2432 28,1808 36,0012
```

### pc124-barema-b-2026-02-01 p-a97418fae241b67ae94f16ab (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
229,0000 126,0000 19,3276 28,3044 36,1591
230,0000 126,0000 19,4120 28,4280 36,3170
231,0000 127,5000 19,4964 28,5516 36,4749
232,0000 129,0000 19,5808 28,6752 36,6328
233,0000 129,0000 19,6652 28,7988 36,7907
234,0000 129,0000 19,7496 28,9224 36,9486
235,0000 129,0000 19,8340 29,0460 37,1065
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
236,0000 129,0000 19,9184 29,1696 37,2644
```

### pc124-barema-b-2026-02-01 p-6c80dcf120b61694b61a7f09 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
237,0000 129,0000 20,0028 29,2932 37,4223
238,0000 129,0000 20,0872 29,4168 37,5802
239,0000 130,5000 20,1716 29,5404 37,7381
240,0000 132,0000 20,2560 29,6640 37,8960
241,0000 132,0000 20,3404 29,7876 38,0539
242,0000 132,0000 20,4248 29,9112 38,2118
243,0000 132,0000 20,5092 30,0348 38,3697
244,0000 132,0000 20,5936 30,1584 38,5276
245,0000 133,5000 20,6780 30,2820 38,6855
246,0000 135,0000 20,7624 30,4056 38,8434
247,0000 135,0000 20,8468 30,5292 39,0013
248,0000 135,0000 20,9312 30,6528 39,1592
249,0000 135,0000 21,0156 30,7764 39,3171
250,0000 135,0000 21,1000 30,9000 39,4750
251,0000 135,0000 21,1844 31,0236 39,6329
252,0000 135,0000 21,2688 31,1472 39,7908
253,0000 136,5000 21,3532 31,2708 39,9487
254,0000 138,0000 21,4376 31,3944 40,1066
255,0000 138,0000 21,5220 31,5180 40,2645
256,0000 138,0000 21,6064 31,6416 40,4224
```

### pc124-barema-b-2026-02-01 p-bf08a80364551377f3d64ce0 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
257,0000 138,0000 21,6908 31,7652 40,5803
258,0000 138,0000 21,7752 31,8888 40,7382
259,0000 139,5000 21,8596 32,0124 40,8961
260,0000 141,0000 22,5680 32,7860 41,0540
261,0000 143,0000 22,6548 32,9121 41,2119
262,0000 145,0000 22,7416 33,0382 41,3698
263,0000 145,0000 22,8284 33,1643 41,5277
264,0000 145,0000 22,9152 33,2904 41,6856
265,0000 145,0000 23,0020 33,4165 41,8435
266,0000 145,0000 23,0888 33,5426 42,0014
267,0000 145,0000 23,1756 33,6687 42,1593
268,0000 145,0000 23,2624 33,7948 42,3172
269,0000 146,5000 23,3492 33,9209 42,4751
270,0000 148,0000 23,4360 34,0470 42,6330
271,0000 148,0000 23,5228 34,1731 42,7909
272,0000 148,0000 23,6096 34,2992 42,9488
273,0000 148,0000 23,6964 34,4253 43,1067
274,0000 148,0000 23,7832 34,5514 43,2646
275,0000 149,5000 23,8700 34,6775 43,4225
CONSTRUCTION/BOUW - PC/CP 124
```

### pc124-barema-b-2026-02-01 p-97c45b44e5d9cad22459afb5 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
276,0000 151,0000 23,9568 34,8036 43,5804
277,0000 151,0000 24,0436 34,9297 43,7383
278,0000 151,0000 24,1304 35,0558 43,8962
279,0000 151,0000 24,2172 35,1819 44,0541
280,0000 151,0000 24,3040 35,3080 44,2120
281,0000 151,0000 24,3908 35,4341 44,3699
282,0000 151,0000 24,4776 35,5602 44,5278
283,0000 152,5000 24,5644 35,6863 44,6857
284,0000 154,0000 24,6512 35,8124 44,8436
```

### pc124-barema-b-2026-02-01 p-ec913d022a68deec6a3f4a41 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
285,0000 154,0000 24,7380 35,9385 45,0015
286,0000 154,0000 24,8248 36,0646 45,1594
287,0000 154,0000 24,9116 36,1907 45,3173
288,0000 154,0000 24,9984 36,3168 45,4752
289,0000 154,0000 25,0852 36,4429 45,6331
290,0000 154,0000 25,1720 36,5690 45,7910
291,0000 154,0000 25,2588 36,6951 45,9489
292,0000 154,0000 25,3456 36,8212 46,1068
293,0000 154,0000 25,4324 36,9473 46,2647
294,0000 154,0000 25,5192 37,0734 46,4226
295,0000 154,0000 25,6060 37,1995 46,5805
296,0000 154,0000 25,6928 37,3256 46,7384
297,0000 154,0000 25,7796 37,4517 46,8963
298,0000 154,0000 25,8664 37,5778 47,0542
299,0000 154,0000 25,9532 37,7039 47,2121
300,0000 154,0000 26,0400 37,8300 47,3700
301,0000 154,0000 26,1268 37,9561 47,5279
302,0000 154,0000 26,2136 38,0822 47,6858
303,0000 154,0000 26,3004 38,2083 47,8437
304,0000 154,0000 26,3872 38,3344 48,0016
```

### pc124-barema-b-2026-02-01 p-b021eeb544e287aacd4e1067 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
305,0000 154,0000 26,4740 38,4605 48,1595
306,0000 154,0000 26,5608 38,5866 48,3174
307,0000 154,0000 26,6476 38,7127 48,4753
308,0000 154,0000 26,7344 38,8388 48,6332
309,0000 154,0000 26,8212 38,9649 48,7911
310,0000 154,0000 26,9080 39,0910 48,9490
311,0000 154,0000 26,9948 39,2171 49,1069
312,0000 154,0000 27,0816 39,3432 49,2648
313,0000 154,0000 27,1684 39,4693 49,4227
314,0000 154,0000 27,2552 39,5954 49,5806
315,0000 154,0000 27,3420 39,7215 49,7385
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
```

### pc124-barema-b-2026-02-01 p-8916542a499a0ed487181ae2 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
316,0000 154,0000 27,4288 39,8476 49,8964
317,0000 154,0000 27,5156 39,9737 50,0543
318,0000 154,0000 27,6024 40,0998 50,2122
319,0000 154,0000 27,6892 40,2259 50,3701
320,0000 154,0000 27,7760 40,3520 50,5280
321,0000 154,0000 27,8628 40,4781 50,6859
322,0000 154,0000 27,9496 40,6042 50,8438
323,0000 154,0000 28,0364 40,7303 51,0017
324,0000 154,0000 28,1232 40,8564 51,1596
325,0000 154,0000 28,2100 40,9825 51,3175
326,0000 154,0000 28,2968 41,1086 51,4754
327,0000 154,0000 28,3836 41,2347 51,6333
328,0000 154,0000 28,4704 41,3608 51,7912
329,0000 154,0000 28,5572 41,4869 51,9491
330,0000 154,0000 28,6440 41,6130 52,1070
331,0000 154,0000 28,7308 41,7391 52,2649
332,0000 154,0000 28,8176 41,8652 52,4228
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e44829585be2fbef060941d4 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 4. In afwijking op § 3 zijn de basisbedragen van de mobiliteitsvergoeding voor de arbeiders die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatsen naar de werf en voor wie geen collectief vervoer mogelijk is, als volgt vastgesteld :
Werkelijke totale afgelegde afstand per dag Mobiliteitsvergoeding per km heen en terug Distance totale réellement parcourue par jour Indemnité de mobilité par km aller et retour
0 tot 59 km 0,0650 EUR 0 à 59 km 0,0650 EUR
60 tot 77 km 0,0710 EUR 60 à 77 km 0,0710 EUR
78 tot 103 km 0,0735 EUR 78 à 103 km 0,0735 EUR
104 tot 129 km 0,0760 EUR 104 à 129 km 0,0760 EUR
130 tot 155 km 0,0812 EUR 130 à 155 km 0,0812 EUR
156 tot 207 km 0,0859 EUR 156 à 207 km 0,0859 EUR
208 tot 259 km 0,0886 EUR 208 à 259 km 0,0886 EUR
260 km en meer 0,0911 EUR 260 km et plus 0,0911 EUR
```

### pc124-travel-cao-2019-binding-2020-09-06 p-4aea565dda6372420894a8dd (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 5. In afwijking op §§ 3 en 4 heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
```

### pc124-travel-cao-binding-2024-09-01 p-f10d37be0057b8e753a4cd24 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (registratienummer : 156421/CO/124) te wijzigen.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-travel-cao-binding-2024-09-01 p-6891b8ffff0f71a68f016629 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 3. In artikel 5, § 4 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel :
Werkelijke totale afgelegde afstand per dag/
Distance totale réellement parcourue par jour Mobiliteitsvergoeding per km heen en terug/
Indemnité de mobilité par km aller et retour
0 tot/à 59 km 0,1000 EUR
60 tot/à 77 km 0,1060 EUR
78 tot/à 103 km 0,1085 EUR
104 tot/à 129 km 0,1110 EUR
130 tot/à 155 km 0,1162 EUR
156 tot/à 207 km 0,1209 EUR
208 tot/à 259 km 0,1236 EUR
260 km en meer/et plus 0,1261 EUR
```

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-travel-cao-2019-binding-2020-09-06 p-c40548867028329640005dea (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding "passagier" zoals bepaald in § 3.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-cced9b5fcab7ed9996a0ea7d (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,24 EUR per werkelijk afgelegde kilometer.
```

### pc124-cao-2009-10-08-working-time-amendment p-cbb77b635638f7e296100605 (context by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Artikel 2. Deze overeenkomst heeft tôt doel de CAO Article 2. La présente convention a pour objet de
van 22 december 2005 betreffende de modifier la CCT du 22 décembre 2005 relative à
arbeidstijdorganisatie te wijzigen. l'organisation du temps de travail.
```

### pc124-cao-2009-10-08-working-time-amendment p-185983b95ce1a685f9468f56 (cited by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Artikel 3. Artikel 54 van de voormelde CAO van 22 Article 3. L'article 54 de la CCT du 22 décembre
december 2005 wordt door volgende bepaling 2005 précitée est remplacé par la disposition
vervangen: suivante:
"Artikel 54. In akkoord met de arbeider en mits "Article 54. Avec l'accord de l'ouvrier et moyennant
machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la
Bouwbedrijf, mag er afgeweken worden van de Construction, il peut être dérogé au repos obligatoire
verplichte rust op zaterdag voor de arbeider die die du samedi pour l'ouvrier au service de la clientèle ce
dag ten dienste staat van het cliënteel in de jour dans les entreprises de négoce de matériaux de
ondernemingen voor de handel in bouwmaterialen. construction.
De aanvraag tôt machtiging moet worden ingediend La demande d'autorisation doit être introduite auprès
bij de voorzitter van het Paritair Comité voor het du président de la Commission paritaire de la
Bouwbedrijf door toedoen van een werkgeversorga- construction à l'intervention d'une organisation
nisatie die deze collectieve arbeidsovereenkomst patronale signataire de cette convention collective
heeft ondertekend of door de betrokken onderne- de travail ou directement par l'entreprise intéressée,
ming rechtstreeks bij middel van een bijzonder à l'aide d'un formulaire spécial.
formulier.
De werkman die op zaterdag wordt tewerkgesteld L'ouvrier occupé le samedi a droit à un repos
heeft recht op een inhaairust waarvan de duur gelijk compensatoire d'une durée équivalente aux heures
is aan de op zaterdag gepresteerde uren. De prestées le samedi. Ce repos compensatoire d'une
inhaairust van gelijke duur wordt toegekend hetzij op durée équivalente est octroyé soit un jour fixe dans
```

### pc124-cao-2009-10-08-working-time-amendment p-dcbce402e73e173f235012f8 (cited by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
een vaste dag in de loop van de volgende week, le courant de la semaine suivante soit, par tranches
hetzij, per schijf van 8 uur, in voile dagen op een de 8 heures, sous forme de journées complètes un
maandag." lundi."
```

### pc124-cao-2009-10-08-working-time-amendment p-7c3d1b2fc7316ae46e927bf6 (cited by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Artikel 4. Deze overeenkomst treedt in werking op Article 4. Cette convention entre en vigueur le 1 e r
1 oktober 2009. Zij heeft dezelfde geldigheidsduur octobre 2009. Elle a une durée identique et des
en dezelfde opzeggingsmodaliteiten als de modalités de préavis identiques à la convention
collectieve arbeidsovereenkomst die zij wijzigt. collective de travail qu'elle modifie.
Wijziging arbeidstijdorganisatie - CAO - 08/10/2009 - CCT - Modification organisation temps de travail - 1
```

### pc124-cao-2023-06-26-working-time-organisation p-85244ef82725765788e7f837 (context by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Artikel 4. Artikel 53bis van de cao van 22 Article 4. L'article 53bis de la CCT du 22 décembre
december 2005 (Arbeidstijdorganisatie), 2005 (Organisation du temps de travail), inséré
ingevoegd bij de cao van 12 juni 2014 par la CCTdu 12 juin 2014 (Modernisation du droit
(Modernisering van het arbeidsrecht en wijziging du travail et modification de différentes CCT
van verschillende CAO's over arbeidstijd- relatives à l'organisation du temps de travail dans
organisatie in de ondernemingen die ressorteren les entreprises qui ressortissent à la Commission
onder het Paritair Comité voor het Bouwbedrijf) paritaire de la construction), est remplacé par la
wordt vervangen door de volgende bepaling: disposition suivante:
"Artikel 53bis. Bij afwijking van artikel4,2° van de "Article 53bis. Par dérogation à l'article 4, 2° de la
wet van 6 april 1960 betreffende de uitvoering loi du 6 avril 1960 concernant l'exécution de
van bouwwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article I'" d'occuper des
zaterdag studenten te werk te stellen. Deze étudiants le samedi. Cette occupation s'effectue
tewerkstelling heeft plaats overeenkomstig de conformément aux règles relatives à l'occupation
regels betreffende de tewerkstelling van des étudiants, notamment en ce qui concerne la
studenten, meer bepaald met betrekking tot de réglementation de la sécurité. Une CCT distincte
veiligheidsreglementering. Een afzonderlijke CAO détermine les règles de procédure et les
regelt de procedureregels en de bijzondere modalités particulières relatives à cette
voorwaarden voor deze tewerkstelling." occupation."
ArtikelS. Artikel 54 van de cao van 22 december Article 5. L'article 54 de la CCT du 22 décembre
```

### pc124-cao-2023-06-26-working-time-organisation p-05855a55006c11c994b3134c (cited by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
2005 (Arbeidstijdorganisatie), vervangen bij de 2005 (Organisation du temps de travail), remplacé
cao van 8 oktober 2009 (Wijziging van de cao van par la CCT du 8 octobre 2009 (Modification de la
22 december 2005 betreffende de CCTdu 22 décembre 2005 relative à l'organisation
arbeidstijdorganisatie registratienummer du temps de travail - n° d'enregistrement
96322/CO/124) wordt aangevuld met het 96322/CO/124), est complété par l'alinéa
volgende lid: suivant:
"Via een specifieke machtiging kan ook "Moyennant une autorisation spécifique, il peut
afgeweken worden van de verplichte rust op aussi être dérogé au repos obligatoire du samedi
zaterdag voor levering van bouwmaterialen pour la livraison de matériaux de construction (à
(levering stortklaar beton uitgezonderd). De l'exception de la livraison de béton prêt à
specifieke machtiging wordt verleend via dezelfde l'emploi). L'autorisation spécifique est accordée
procedure en onder dezelfde voorwaarden als via la même procédure et aux mêmes conditions
voor de arbeiders die op zaterdag ten dienste que pour les ouvriers qui sont au service de la
staan van het cliënteel, zoals bepaald in het 2e en clientèle le samedi, comme le prévoit les alinéas 2
3e lid van dit artikel. De arbeiders die ten dienste et 3 de cet article. Les ouvriers qui sont au service
staan van het cliënteel op zaterdag en de la clientèle le samedi et qui sont occupés dans
tewerkgesteld in bedrijven, bedoeld in artikel l, des entreprises, visées à l'article l, qui livrent
die effectief op zaterdag leveren, moeten effectivement le samedi, doivent recevoir au
minimaal het loon van categorie II ontvangen." moins le salaire de la catégorie Il.''
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 2
```

### pc124-cao-2023-06-26-working-time-organisation p-149e2b740d8f833b8d880bba (context by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Hoofdstuk 4 - Wijziging van de cao van 11 Chapitre 4 - Modification à la CCTdu 11
september 2014 septembre 2014
```

### pc124-working-time-cao-binding-2010-06-13 p-23b8e09ba284f61f6ec9d16d (context by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Art. 3. Artikel 54 van de voormelde collectieve arbeidsovereenkomst van 22 december 2005 wordt door volgende bepaling vervangen :
"Art. 54. In akkoord met de arbeider en mits machtiging van het Paritair Comité voor het bouwbedrijf, mag er afgeweken worden van de verplichte rust op zaterdag voor de arbeider die die dag ten dienste staat van het cliënteel in de ondernemingen voor de handel in bouwmaterialen.
De aanvraag tot machtiging moet worden ingediend bij de voorzitter van het Paritair Comité voor het bouwbedrijf door toedoen van een werkgeversorganisatie die deze collectieve arbeidsovereenkomst heeft ondertekend of door de betrokken onderneming rechtstreeks bij middel van een bijzonder formulier.
De werkman die op zaterdag wordt tewerkgesteld heeft recht op een inhaalrust waarvan de duur gelijk is aan de op zaterdag gepresteerde uren. De inhaalrust van gelijke duur wordt toegekend hetzij op een vaste dag in de loop van de volgende week, hetzij, per schijf van 8 uur, in volle dagen op een maandag.".
```

### pc124-working-time-cao-binding-2010-06-13 p-322805a475836fc11b80d51f (cited by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Art. 4. Deze overeenkomst treedt in werking op 1 oktober 2009. Zij heeft dezelfde geldigheidsduur en dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 13 juni 2010.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
```

### pc124-working-time-cao-binding-2010-06-13 p-737de68523fec37119a5d17e (context by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2010-08-20&lg_txt=n&numac_search=2010202987 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 20 augustus 2010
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

### pc124-working-time-cao-binding-2010-06-13 p-2031ebc62fea449af640983d (cited by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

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
Inhoudstafel van 20 augustus 2010
Numac : 2010202987
2010202987
```

### pc124-working-time-cao-binding-2010-06-13 p-a835917f8a3f460e8d2d99c9 (context by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
13 JUNI 2010. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 8 oktober 2009, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 22 december 2005 betreffende de arbeidstijdorganisatie (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-cao-2023-06-26-working-time-organisation p-e7ddbc5d0e4d0221750d8750 (context by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Artikel 7. Een artikel 8bis wordt in Hoofdstuk 3 Article 7. Un article 8bis est ajouté dans le
(Specifieke bepalingen voor sectorintreders) van Chapitre 3 (Dispositions spécifiques pour les
de CAO van 12 mei 2022 entrants dans le secteur) de la CCTdu 12 mai 2022
Basisveiligheidsopleidingen toegevoegd. Dit - Formations à la sécurité de base. Cet article est
artikelluidt als volgt: libellé comme suit:
"Artikel 8bis. Voor de studenten die op zaterdag "Article 8bis. Pour les étudiants qui sont occupés
worden tewerkgesteld conform de regels bepaald le samedi conformément aux règles fixées par
door artikel 53bis van de CAO van 22 december l'article 53bis de la CCT du 22 décembre 2005 -
2005 Arbeidstijdorganisatie, moet de Organisation du temps de travail, la formation à la
basisveiligheidsopleiding gevolgd worden binnen sécurité de base doit être suivie par l'étudiant
de 5 werkdagen zoals door bepaald door het de dans les 5 jours de travail tels que déterminés par
arbeidsregime van deze student, onverminderd le régime de travail de cet étudiant, sans préjudice
de bepalingen van het 1<8 van 7 april 2023 des dispositions de l' AR du 7 avril 2023 (formation
(opleiding basisveiligheid tijdelijke en mobiele de base à la sécurité concernant les chantiers
bouwplaatsen)." temporaires et mobiles)."
Hoofdstuk 6 - Geldigheidsduur Chapitre 6 - Dispositions finales
```

### pc124-cao-2023-06-26-working-time-organisation p-d7e5b08b518595318aebcd1b (cited by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une durée
onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet
2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des
opgezegd met in achtneming van een parties, moyennant un préavis de six mois. La
opzeggingstermijn van zes maanden. De dénonciation est signifiée par lettre
opzegging wordt betekend bij aangetekend recommandée au Président de la Commission
schrijven, gericht aan de Voorzitter van het paritaire de la construction.
Paritair Comité voor het Bouwbedrijf.
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 3
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-7951e68d5925203bd4b7c35e (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 6. De interprofessionele organisaties die deze overeenkomst ondertekenen, verbinden zich ertoe jaarlijks na te gaan of de in artikel 3 van deze overeenkomst genoemde lijst met diensten en producten van ecologische aard moet worden aangevuld. Ze verbinden zich ertoe om de twee jaar te evalueren of die lijst inhoudelijk moet worden bijgewerkt.
Commentaar : de producten en diensten die zijn opgenomen in de in artikel 3 van deze overeenkomst genoemde lijst beantwoorden aan de huidige milieu-uitdagingen. Die lijst kan worden aangepast in het licht van eventuele ontwikkelingen. Zo zullen de sociale partners ieder jaar nagaan of er ecologische diensten en producten aan de lijst moeten worden toegevoegd. Verder zullen zij om de twee jaar een discussie ten gronde voeren over een eventuele aanpassing van de lijst aan nieuwe ecologische inzichten en beleidsontwikkelingen inzake ecologische innovatie.
Die evaluaties kunnen gebeuren onder meer op basis van voorstellen gedaan door de bevoegde overheden.
HOOFDSTUK IV. - Informatieverstrekking aan de werknemers
```

### nar-cao-98bis-binding-royal-decree p-6891c9f6ec69da4b5660810c (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Hebben de navolgende interprofessionele organisaties van werkgevers en werknemers :
- het Verbond van Belgis che Ondernemingen
- de nationale middenstandsorganisaties erkend overeenkomstig de wetten betreffende de organisatie van de Middenstand, gecoördineerd op 28 mei 1979
- de Boerenbond
- "la Fédération wallonne de l'Agriculture"
- de Unie van Socialprofitondernemingen
- het Algemeen Christelijk Vakverbond van België
- het Algemeen Belgisch Vakverbond
- de Algemene Centrale der Liberale Vakbonden van België
op 21 december 2010 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereenkomst gesloten.
```

### nar-cao-98-eco-cheques-coordinated p-8306d6562885e875a9aee640 (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Artikel 3
De werknemers kunnen met ecocheques alleen de producten of diensten van ecologische aard aankopen die expli-
ciet opgenomen zijn in de bij deze overeenkomst gevoegde lijst.
[“Artikel 4
De interprofessionele organisaties die deze overeenkomst ondertekenen, verbinden zich ertoe om de twee jaar, in
de even jaren, na te gaan of de in artikel 3 van deze overeenkomst genoemde lijst met diensten en producten van
ecologische aard moet worden bijgewerkt.”]1
[Commentaar
De producten en diensten die zijn opgenomen in de in artikel 3 van deze overeenkomst genoemde lijst beantwoor-
den aan de huidige milieu-uitdagingen. Die lijst kan worden aangepast in het licht van eventuele ontwikkelingen.
Zo zullen de sociale gesprekspartners een discussie ten gronde voeren over een eventuele aanpassing van de lijst
aan de nieuwe ecologische inzichten en de beleidsontwikkelingen inzake ecologische innovatie.
Met het oog op verbetering van de lijst, zal die evaluatie om de twee jaar, in de even jaren, plaatsvinden. Met de
eventueel aangepaste lijst zal zo rekening kunnen worden gehouden tijdens de tweejaarlijkse sectorale onderhan-
delingscycli.
Die evaluatie kan gebeuren op basis van voorstellen van de bevoegde overheden en andere concrete aanpassings-
voorstellen die voldoen aan de door de Nationale Arbeidsraad vastgestelde criteria en die rechtstreeks aan de
Nationale Arbeidsraad worden bezorgd uiterlijk op 30 juni van het jaar waarin de betreffende evaluatie plaatsvindt,
meer bepaald op 30 juni van elk even jaar.”]2
HOOFDSTUK IV - INFORMATIEVERSTREKKING AAN DE WERKNEMERS
```

### nar-cao-98-eco-cheques-coordinated p-c4ac6378a506c53a153dc4e8 (cited by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Artikel 5
Als de ecocheques voor het eerst aan de betrokken werknemers worden afgegeven, informeert de werkgever hen met
alle dienstige middelen over de inhoud van de in artikel 3 van deze overeenkomst genoemde lijst.
1 Aldus gewijzigd door collectieve arbeidsovereenkomst nr. 98 quinquies van 23 mei 2017 (artikel 1)
2 Wijziging van de commentaar (Beslissing van de Raad van 23 mei 2017).
cao 98/2. 15.07.2025
[Artikel 5 bis
Tegelijk met de hem bezorgde informatie wordt de werknemer die de werkgever verlaat in kennis gesteld van het
aantal ecocheques die hem moeten worden toegekend en van het ogenblik waarop die ecocheques hem effectief
zullen worden afgegeven.]3
HOOFDSTUK V - WIJZE VAN BEREKENING VAN HET AANTAL AAN DE WERKNEMERS TOE TE
KENNEN ECOCHEQUES
```

### rsz-royal-decree-1969 p-2a2eaf8e54e41145fe7ae473 (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 19quater.[1 § 1. Het voordeel toegekend onder de vorm van een ecocheque wordt als loon beschouwd.
Indien een ecocheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet van toepassing. [2 § 2 is echter wel toepasselijk op ecocheques die worden verleend ter vervanging of ter omzetting van maaltijdcheques die niet bijdrageplichtig voor de sociale zekerheid zijn.]2
§ 2. Opdat zij niet als loon worden beschouwd, moeten [8 elektronische ecocheques]8 terzelfder tijd aan alle volgende voorwaarden voldoen :
1° De toekenning van de ecocheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de ecocheque mag niet hoger zijn dan dat voorzien bij collectieve arbeidsovereenkomst in dezelfde onderneming;
Alle ecocheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;
2° De collectieve arbeidsovereenkomst of individuele overeenkomst bepaalt de hoogste nominale waarde van de echocheque, met een maximum van 10 euro per ecocheque, evenals de frequentie van toekenning ervan gedurende een kalenderjaar;
[3 [8 De elektronische ecocheques]8 worden geacht te zijn toegekend aan de werknemer op het moment waarop diens ecochequerekening wordt gecrediteerd. De ecochequerekening is een databank waarop voor een werknemer een aantal elektronische ecocheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [10 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco- en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]10.]3
3° De ecocheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal ecocheques, bedrag van de ecocheque) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Alle ecocheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouwd;
4° [8 ...]8
[8 ...]8
[3 [8 De elektronische ecocheque heeft een geldigheidsduur beperkt]8 tot 24 maanden te rekenen vanaf het ogenblik dat de elektronische ecocheque op de ecochequerekening wordt geplaatst en mag [8 ...]8 enkel worden gebruikt voor de aankoop van producten en diensten met een ecologisch karakter die zijn opgenomen in de lijst bij de collectieve arbeidsovereenkomst n° 98 gesloten in de Nationale Arbeidsraad.]3
[8 ...]8
[11 ...]11
[8 ...]8
[11 ...]11
[9 Binnen drie maanden na de vervaldatum van de ecocheques kan de werknemer de uitgever van de ecocheques een eenmalig aanvraag doen tot reactivering. De eerste reactiveringsaanvraag van de werknemer is gratis ongeacht het aantal ecocheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen worden onderworpen, ongeacht het aantal ecocheques waarop de aanvraag betrekking heeft, aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen. Gereactiveerde ecocheques hebben een geldigheidsduur van drie maanden. De uitgevers van de ecocheques moeten ervoor zorgen dat de reactiveringsprocedure wordt meegedeeld zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010. Bovendien moeten de betrokken werknemers, bij elke reactiveringsaanvraag, op de hoogte worden gebracht van de reactiveringsvoorwaarden zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010;]9
5° De ecocheques kunnen geheel noch gedeeltelijk voor geld omgeruild worden;
6° [8 Het totale bedrag van de door de werkgever toegekende ecocheques mag niet meer bedragen dan 250 euro per jaar en per werknemer. De Koning kan het bedrag van 250 euro aanpassen op basis van een unaniem advies van de Nationale Arbeidsraad;]8]1
[8 7° Het brutobedrag van de ecocheques in een elektronische vorm wordt vermeld op de afrekening, bedoeld in artikel 15, eerste lid, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
```

### rsz-royal-decree-1969 p-07b3d2990cf0800dbe7b6f71 (cited by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
8° Vóór het gebruik van de ecocheques in een elektronische vorm kan de werknemer het saldo en de geldigheidsduur nagaan van de ecocheques die hem werden toegekend en die nog niet gebruikt werden;
9° De ecocheques in een elektronische vorm kunnen enkel ter beschikking gesteld worden door een uitgever gezamenlijk erkend door de minister bevoegd voor Sociale Zaken, de minister bevoegd voor Werk, de minister bevoegd voor Zelfstandigen en de minister bevoegd voor Economische Zaken, zoals bepaald in bovenvermeld koninklijk besluit van 12 oktober 2010;
10° Het gebruik van de ecocheques in een elektronische vorm mag geen kosten voor de werknemer teweegbrengen, behalve in geval van diefstal of verlies onder de voorwaarden vast te stellen bij collectieve arbeidsovereenkomst op sectoraal of ondernemingsvlak, of in het arbeidsreglement wanneer [10 de toekenning van elektronische ecocheques]10 geregeld is door een individuele schriftelijke overeenkomst. In ieder geval kan de kost van de vervangende drager in geval van diefstal of verlies de nominale waarde van één maaltijdcheque niet overschrijden indien in de onderneming zowel elektronische maaltijdcheques als elektronische ecocheques worden toegekend. Indien in de onderneming echter enkel elektronische ecocheques worden toegekend, mag de kost van de vervangende drager niet meer bedragen dan 5 euro.]8
[8 Alle ecocheques in een elektronische vorm die niet voldoen aan alle in deze paragraaf opgesomde voorwaarden worden als loon beschouwd.
Ecocheques in een elektronische vorm, uitgegeven door een uitgever wiens erkenning werd ingetrokken of vervallen is overeenkomstig de bepalingen van bovenvermeld koninklijk besluit van 12 oktober 2010, blijven geldig tot de vervaldag van hun geldigheidsduur.]8
[3 § 3. [8 ...]8]3
----------
(1)<Ingevoegd bij KB 2009-04-14/40, art. 1, 143; Inwerkingtreding : 01-03-2009>
(2)<KB 2012-01-20/06, art. 2, 154; Inwerkingtreding : 01-10-2011>
(3)<KB 2015-12-16/16, art. 1, 181; Inwerkingtreding : 01-01-2016>
(4)<KB 2020-05-20/10, art. 4, 211; Inwerkingtreding : 01-03-2020>
(5)<W 2020-12-20/09, art. 56, 215; Inwerkingtreding : 30-12-2020>
(6)<KB 2020-12-22/17, art. 4, 216; Inwerkingtreding : 01-11-2020>
(7)<W 2021-12-27/01, art. 152, 225; Inwerkingtreding : 31-12-2021>
(8)<KB 2022-03-31/11, art. 1, 230; Inwerkingtreding : 01-01-2022>
(9)<KB 2022-11-22/01, art. 2, 235; Inwerkingtreding : 01-12-2022>
(10)<KB 2024-06-02/05, art. 3, 252; Inwerkingtreding : 01-07-2024>
(11)<W 2024-03-29/20, art. 7, 253; Inwerkingtreding : 01-07-2024>
```

### rsz-royal-decree-1969 p-24bfc322aa12f17f5075c825 (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 19quinquies.[1 § 1. Het voordeel toegekend onder de vorm van een consumptiecheque wordt als loon beschouwd.
Indien een consumptiecheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet van toepassing.
§ 2. Opdat zij niet als loon worden beschouwd, moeten consumptiecheques [2 afgeleverd op papieren drager of in een elektronische vorm]2 terzelfder tijd aan alle volgende voorwaarden voldoen :
1° De toekenning van de consumptiecheques moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de consumptiecheque mag niet hoger zijn dan dat voorzien bij collectieve arbeidsovereenkomst in dezelfde onderneming. Voor de openbare sector moet de toekenning van de consumptiecheque het voorwerp hebben uitgemaakt van een onderhandeling in het daarvoor bevoegde onderhandelingscomité.
Alle consumptiecheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, of die voor wat betreft de openbare sector niet werden onderhandeld in het onderhandelingscomité, worden als loon beschouwd;
2° De collectieve arbeidsovereenkomst of individuele overeenkomst of de reglementaire handeling die onderhandeld werd in het bevoegde onderhandelingscomité, bepaalt de hoogste nominale waarde van de consumptiecheque, met een maximum van 10 euro per consumptiecheque;
[2 2°/1 De consumptiecheques in elektronische vorm worden geacht te zijn toegekend aan de werknemer op het moment waarop diens consumptiechequerekening wordt gecrediteerd. De consumptiechequerekening is een databank waarop voor een werknemer een aantal elektronische consumptiecheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [10 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco- en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]10;]2
3° De consumptiecheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en [2 het totale bedrag aan consumptiecheques]2 voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Alle consumptiecheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouwd;
4° [2 Op de consumptiecheque op papieren drager staat duidelijk vermeld dat hij geldig is tot [3 31 december 2021]3. De consumptiecheque op papieren drager vermeld ook de datum waarop hij werd uitgereikt. Hij mag uitgereikt worden tot en met 31 december 2020. De consumptiecheque op papieren drager vermeld tevens dat hij slechts mag besteed worden :
a) [8 ter betaling van een eetmaal of voor de aankoop van verbruiksklare voeding, of;]8
b) [8 voor de aankoop van producten en diensten met een ecologisch karakter die zijn opgenomen in de lijst bij de collectieve arbeidsovereenkomst n° 98 gesloten in de Nationale Arbeidsraad.]8
c) [8 ...]8
[4 d) [8 ...]8]4
Alle consumptiecheques op papieren drager waar deze informatie niet op voorkomt, worden als loon beschouwd.
Indien de consumptiecheque een elektronische vorm heeft, is hij geldig tot [3 [4 31 december 2022]4]3. Hij mag uitgereikt worden tot en met 31 december 2020. De consumptiecheque in elektronische vorm mag enkel worden besteed in de inrichtingen of verenigingen vermeld in het eerste lid;]2
[3 De geldigheidsduur van de consumptiecheque op papieren drager waarop vermeld staat dat hij geldig is tot 7 juni 2021, wordt verlengd tot en met [4 31 december 2022]4.
In afwijking van het eerste en derde lid, mag de consumptiecheque, op papieren drager of in elektronische vorm, uitgereikt worden tot en met 30 juni 2021 in de sectoren die beslist hebben over de toekenning van een consumptiecheque na een financieringsbeslissing van de subsidiërende federale overheid of gefedereerde entiteit in de periode van 1 november 2020 tot en met 31 december 2020.]3
[4 De consumptiecheques op papieren drager, die geldig zijn tot en met 31 december 2021, worden verlengd tot en met 31 december 2022.]4
[7 Binnen drie maanden na de vervaldatum van de comsumptiecheques kan de werknemer de uitgever van de comsumptiecheques een eenmalig aanvraag doen tot reactivering. De eerste reactiveringsaanvraag van de werknemer is gratis ongeacht het aantal comsumptiecheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen worden onderworpen, ongeacht het aantal comsumptiecheques waarop de aanvraag betrekking heeft, aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen. Gereactiveerde comsumptiecheques hebben een geldigheidsduur van drie maanden. De uitgevers van de consumptiecheques moeten ervoor zorgen dat de reactiveringsprocedure wordt meegedeeld zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010. Bovendien moeten de betrokken werknemers, bij elke reactiveringsaanvraag, op de hoogte worden gebracht van reactiveringsvoorwaarden zoals bepaald in artikel 2, 15°, van bovenvermeld koninklijk besluit van 12 oktober 2010;]7
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-fa0dc80aa82c0bd75bc3888c (cited by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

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
Inhoudstafel van 13 juli 2009
Numac : 2009202707
2009202707
```

### pc124-cao-2005-12-22-working-time p-e5361f062f926b56d3ab0dac (context by lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232)

```text
§ 2. De arbeiders worden voorafgaandelijk, via § 2. Les ouvriers sont préalablement informés, par
aanplakking in de gebouwen van de onderneming la voie d'affichage dans les locaux de l'entreprise
of op de bouwplaatsen, ingelicht over het ou sur les chantiers, de l'horaire hebdomadaire de
wekelijkse uurrooster dat voortvloeit uit het gebruik travail résultant de l'utilisation du crédit visé à
van het bij artikel 16 of 30 bedoelde krediet. l'article 16 ou à l'article 30.
CAO 22/12/2005 13 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Afdeling 3. Naleving van de gemiddelde Section 3. Respect de la durée moyenne de travail
arbeidsduur
```

### pc124-cao-2005-12-22-working-time p-ac96c6fd42bc4b2bc5562810 (cited by lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8)

```text
Artikel 48. De gemiddelde wekelijkse arbeidsduur Article 48. La durée hebdomadaire moyenne de
van 40 uur moet worden nageleefd over een travail de 40 heures doit être respectée sur une
ononderbroken période van 12 maanden. période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze L'employeur détermine le début et la fin de cette
période in zijn toepassingsakte; indien hij dit période dans son acte d'application; à défaut, la
nalaat, wordt de période vastgesteld van 1 april tôt période est fixée du 1 e r avril au 31 mars de l'année
31 maart van het volgende jaar. suivante.
```

### pc124-cao-2005-12-22-working-time p-c32737637b3f1b2b4519b300 (cited by lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-e9907407-788a-417b-97f1-497f36eb6fc8)

```text
Artikel 49. De bijkomende uren van het bij artikel Article 49. Les heures complémentaires du crédit
16 of bij artikel 30 bedoelde weekkrediet worden hebdomadaire visé aux articles 16 ou 30 sont
betaald aan het normale tarief van het uurloon van rémunérées au taux normal du salaire horaire de
de betrokken arbeider. l'ouvrier concerné.
Het loon voor deze bijkomende uren wordt betaald La rémunération de ces heures complémentaires
op het ogenblik dat de in artikel 17 of 32, § 2 en 3 est payée au moment de l'octroi des jours com-
bedoelde volledige rustdagen worden toegekend. plets de repos visés aux articles 17 ou 32, § 2 et 3.
```

### pc124-cao-2005-12-22-working-time p-d6902bd5b1d8886d91a09b4d (context by lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232)

```text
artikel 49, §1, conformément à l'article 49 § 1 e r ,
• voegt de werkgever een kopie van de bij artikel • joint au décompte remis à l'ouvrier une copie
52 bedoelde maandelijkse prestatiestaat bij de de l'état mensuel des prestations visé à l'article
afrekening die hij de arbeider bezorgt. 52.
De bepalingen van lid 1 zijn opgesteld zonder Les dispositions de l'alinéa 1 e r sont établies sans
afbreuk te doen aan de wettelijke en réglementaire préjudice de l'application des dispositions légales
bepalingen betreffende de bescherming van het et réglementaires concernant la protection de la
loon van de werknemers en meer bepaald het rémunération des travailleurs, et en particulier les
koninklijk besluit van 18 januari 1984 betreffende dispositions de l'arrêté royal du 18 janvier 1984
de informatie van de werknemers over de staat relatif à l'information des travailleurs sur l'état de
van hun prestaties. leurs prestations.
CAO 22/12/2005 14 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-dbcdc2276a50940e23cfc77b (cited by lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Artikel 52. De werkgever houdt voor elke arbeider Article 52. L'employeur tient, pour chaque ouvrier
die valt onder de toepassing van een flexibele concerné par l'application d'un régime de travail
arbeidsregeling, georganiseerd overeenkomstig de flexible, organisé conformément aux dispositions
bepalingen van hoofdstukken 4 en 5 van deze des chapitres 4 et 5 de cette convention, un état
overeenkomst, een maandelijkse prestatiestaat bij mensuel des prestations comportant notamment
die de volgende vermeldingen bevat: les mentions suivantes:
• de identiteit van de werkgever; • l'identité de l'employeur;
• de identiteit van de werknemer; • l'identité du travailleur;
• het aantal tijdens de maand gepresteerde • le nombre d'heures complémentaires prestées
bijkomende uren; au cours du mois;
• het aantal tijdens de maand ingehaalde • le nombre d'heures complémentaires
bijkomende uren; récupérées au cours du mois;
• het saldo in te halen bijkomende uren; • le solde d'heures complémentaires à
récupérer;
• de data van de tijdens de maand toegekende • la date des jours de repos compensatoire
rustdagen; octroyés au cours du mois;
• de omstandigheden die de toekenning van de • les circonstances qui ont justifié l'octroi du
rustdagen rechtvaardigen. repos compensatoire.
Hoofdstuk 7 - Andere arbeidsregelingen Chapitre 7 - Autres régimes de travail
```

### pc124-cao-2005-12-22-working-time p-1cb175964a2c8a4ba378d5e7 (cited by lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Artikel 53. De in artikel 8 bedoelde wekelijkse Article 53. La répartition de la durée
arbeidsduur mag worden gespreid over de zes hebdomadaire des prestations de travail visée à
dagen van de week volgens een akkoord tussen l'article 8 peut s'effectuer sur les six jours de la
de werkgever en de vakbondsafvaardiging in de semaine de commun accord entre l'employeur et la
volgende gevallen: délégation syndicale dans les cas suivants:
• werken die worden beïnvloed door de getijden; • les travaux subissant l'influence des marées;
• werken die, wegens hun bijzondere aard, on- • les travaux qui, en raison de leur nature
derhevig zijn aan onderbrekingen van verschil- particulière, subissent des interruptions de
lende duur; durée variable;
• werken die worden uitgevoerd door gespeciali- • les travaux effectués par des équipes
seerde ploegen voor het onderhoud en de her- spécialisées chargées de procéder à l'entretien
stelling van bedrijfsmaterieel. et à la réparation du matériel d'entreprise.
Bij ontstentenis van een vakbondsafvaardiging kan A défaut d'une délégation syndicale, la répartition
de spreiding bedoeld in lid 1 gebeuren volgens een visée à l'alinéa 1 e r s'effectue de commun accord
akkoord tussen de werkgever en de arbeider. entre l'employeur et l'ouvrier.
```

### pc124-cao-2005-12-22-working-time p-5c90e93e41e1fa77bf18743b (cited by lk-e9907407-788a-417b-97f1-497f36eb6fc8)

```text
Artikel 50. Indien de inhaalrust niet kan worden Article 50. Lorsque le repos compensatoire ne
toegekend vôôr het einde van de arbeids- peut être octroyé avant la fin du contrat de travail,
overeenkomst moet het loon voor de bijkomende la rémunération des heures complémentaires doit
uren worden betaald, uiterlijk op de eerste être payée au plus tard au premier jour de paie qui
betaaldag die volgt op de datum waarop de suit la date à laquelle le contrat de travail a pris fin.
arbeidsovereenkomst eindigt.
Afdeling 4. Loondocumenten Section 4. Documents de paie
```

### pc124-cao-2005-12-22-working-time p-e5d66ea11cd43200b45c0dd7 (context by lk-e9907407-788a-417b-97f1-497f36eb6fc8)

```text
Artikel 51. Bij elke definitieve betaling van het Article 51. Lors de chaque règlement définitif de la
maandloon: rémunération du mois, l'employeur:
• vermeldt de werkgever in de afrekening voor • mentionne dans le décompte remis à l'ouvrier
de arbeider het aantal bijkomende uren waar- le nombre d'heures complémentaires pour
voor de betaling is uitgesteld overeenkomstig lequel la rémunération est différée
```

### pc124-cao-2005-12-22-working-time p-6a4a6acde2616fc0174c6872 (context by lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Artikel 54. In akkoord met de arbeider en mits Article 54. Avec l'accord de l'ouvrier et moyennant
machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la
Bouwbedrijf, mag er afgeweken worden van de Construction, il peut être dérogé au repos
verplichte rust op zaterdag voor de arbeider die die obligatoire du samedi pour l'ouvrier au service de
dag ten dienste staat van het cliënteel in de la clientèle ce jour dans les entreprises de négoce
ondernemingen voor de handel in bouwmaterialen. de matériaux de construction.
CAO 22/12/2005 15 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
De aanvraag tôt machtiging moet worden La demande d'autorisation doit être introduite
ingediend bij de voorzitter van net Paritair Comité auprès du président de la Commission paritaire de
voor net Bouwbedrijf door toedoen van een la construction à l'intervention d'une organisation
werkgeversorganisatie die deze collectieve patronale signataire de cette convention collective
arbeidsovereenkomst heeft ondertekend of door de de travail ou directement par l'entreprise
betrokken ondememing rechtstreeks bij middel van intéressée, à l'aide d'un formulaire spécial.
een bijzonder formulier.
De werkman die op zaterdag wordt tewerkgesteld L'ouvrier occupé le samedi a droit à un repos
heeft recht op een inhaalrust waarvan de duur compensatoire d'une durée équivalente aux
gelijk is aan de op zaterdag gepresteerde uren die heures prestées le samedi octroyée un jour fixe
op een vaste dag in de loop van de volgende week dans le courant de la semaine suivante.
wordt toegekend.
```

### pc124-cao-2005-12-22-working-time p-5e30c0204028d7a496562ce2 (context by lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
§ 2 De termijn voor de bekendmaking in geval van § 2. Le délai d'avertissement en cas de
wijziging van uurregeling moet ook in het arbeids- changement d'horaire de travail doit également
reglement van de onderneming worden opgeno- être repris dans le règlement de travail de
men. Behoudens uitzonderlijke situaties bedraagt l'entreprise. Sauf situations exceptionnelles, le
de termijn voor de bekendmaking ten minste 24 délai d'avertissement est d'au moins 24 heures à
uren vooraf. l'avance.
Hoofdstuk 2 - Gewoon arbeidsregime Chapitre 2 - Régime normal de travail
8 uren perdag 8 heures par jour
```

### fps-employment-posting-sheet-pc124-en p-719be04aa876464aca2df40d (context by lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Art. 49. The additional hours of the week credit referred to in Art.16 or Art.30 shall be paid at the
normal rate of the hourly wage of the worker concerned.
The wage for these additional hours will be paid at the moment the full rest days are granted.
4.4.7 Other work regimes
```

### fps-employment-posting-sheet-pc124-en p-aa030808effcd61b2fe65905 (cited by lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Art. 53. The weekly working hours specified in Article 8 should be spread over the 6 days of the week
according to an agreement between the employer and the Trade Union delegation in the following
cases:
• Work undergoing the influence of the tides;
• Work which, because of its special nature, is subject to interruptions of varying duration;
JC 124 29
Latest modification: 13/10/2026
• Work carried out by specialized teams for the maintenance and repair of company equipment.
In the absence of a Trade Union delegation, the spreading referred to in paragraph 1 shall be done
according to an agreement between the employer and the blue collar worker.
```

### fps-employment-posting-sheet-pc124-en p-fa00ea582478f59b5bb5fa7b (context by lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Art. 54. In agreement with the blue collar worker and by authorization of the Joint Bargaining
Committee for the Building Sector may be derogated from the compulsory rest on Saturday for the
blue collar worker who is on that day at the service of clients in the companies trading in building
materials.
The blue collar work who is employed on Saturday is entitled to a compensatory rest the duration of
which is equal to the hours worked on Saturday.
With a specific authorization, a derogation from the compulsory Saturday rest period is also possible
for the delivery of building materials (with the exception of the delivery of ready-mix concrete). This
specific authorization is granted through the same procedure and under the same conditions as for
the manual workers who are in customer service on Saturdays.
4.4.8 Pushing the limits of the beginning and end of the working day
```

### fps-employment-posting-sheet-pc124-fr p-6c8862c65affe5fb580432f6 (context by lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Art. 49. Les heures complémentaires ou crédit hebdomadaire visé aux articles 16 ou 30 sont
rémunérées au taux normal du salaire horaire de l'ouvrier concerné.
La rémunération de ces heures complémentaires est payée au moment de l'octroi des jours complets
de repos.
4.4.7 Autres régimes de travail
```

### fps-employment-posting-sheet-pc124-fr p-3cd47dc5842fea1640a2a858 (cited by lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Art. 53. La répartition de la durée hebdomadaire des prestations de travail visée à l'article 8 peut
s'effectuer sur les six jours de la semaine de commun accord entre l'employeur et la délégation
syndicale dans les cas suivants :
• les travaux subissant l'influence des marées ;
• les travaux qui, en raison de leur nature particulière, subissent des interruptions de durée
variable;
• les travaux effectués par des équipes spécialisées chargées de procéder à l'entretien et à la
réparation du matériel d'entreprise.
A défaut d'une délégation syndicale, la répartition visée à l'alinéa 1er s'effectue de commun accord
entre l'employeur et l'ouvrier.
CP 124 31
Dernière adaptation: 13/10/2026
```

### fps-employment-posting-sheet-pc124-fr p-9f7d8f191112eff5ba181e25 (context by lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Art. 54. Avec l'accord de l'ouvrier et moyennant l'autorisation de la Commission paritaire de la
construction, il peut être dérogé au repos obligatoire du samedi pour l'ouvrier au service de la clientèle
ce jour dans les entreprises de négoce de matériaux de construction
L'ouvrier occupé le samedi a droit à un repos compensatoire d'une durée équivalente aux heures
prestées le samedi.
4.4.8 Elargissement des limites de début et de fin de la journée de travail
```

### fps-employment-posting-sheet-pc124-nl p-fca7f5044707bba726897207 (context by lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Art. 49. De bijkomende uren van het bij artikel 16 of bij artikel 30 bedoelde weekkrediet worden betaald
aan het normale tarief van het uurloon van de betrokken arbeider.
Het loon voor deze bijkomende uren wordt betaald op het ogenblik dat de volledige rustdagen worden
toegekend.
4.4.7 Andere arbeidsregelingen
```

### fps-employment-posting-sheet-pc124-nl p-b0bf13452eb16c89cd3e5949 (cited by lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Art. 53.De in artikel 8 bedoelde wekelijkse arbeidsduur mag worden gespreid over de 6 dagen van de
week volgens een akkoord tussen de werkgever en de vakbondsafvaardiging in de volgende gevallen :
• werken die worden beïnvloed door de getijden;
• werken die, wegens hun bijzondere aard, onderhevig zijn aan onderbrekingen van
verschillende duur;
• werken die worden uitgevoerd door gespecialiseerde ploegen voor het onderhoud en de
herstelling van bedrijfsmaterieel.
Bij ontstentenis van een vakbondsafvaardiging kan de spreiding bedoeld in lid 1 gebeuren volgens een
akkoord tussen de werkgever en de arbeider.
```

### fps-employment-posting-sheet-pc124-nl p-9e1ab71150f28394ffd07f08 (context by lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Art. 54. In akkoord met de arbeider en mits machtiging van het Paritair Comité voor het bouwbedrijf,
mag er afgeweken worden van de verplichte rust op zaterdag voor de arbeider die die dag ten dienste
staat van het cliënteel in de ondernemingen voor de handel in bouwmaterialen.
De werkman die op zaterdag wordt tewerkgesteld heeft recht op een inhaalrust waarvan de duur gelijk
is aan de op zaterdag gepresteerde uren.
4.4.8 Verlegging van de grenzen van het begin en het einde van de arbeidsdag
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3c19fa6b233ff5f6544c93c9 (context by lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Art. 52. De werkgever houdt voor elke arbeider die valt onder de Art. 52. L’employeur tient, pour chaque ouvrier concerné par
toepassing van een flexibele arbeidsregeling, georganiseerd overeen- l’application d’un régime de travail flexible, organisé conformément
komstig de bepalingen van hoofdstukken IV en V van deze overeen- aux dispositions des chapitres IV et V de cette convention, un état
komst, een maandelijkse prestatiestaat bij die de volgende vermeldin- mensuel des prestations comportant notamment les mentions suivan-
gen bevat : tes :
— de identiteit van de werkgever; — l’identité de l’employeur;
— de identiteit van de werknemer; — l’identité du travailleur;
— het aantal tijdens de maand gepresteerde bijkomende uren; — le nombre d’heures complémentaires prestées au cours du mois;
— het aantal tijdens de maand ingehaalde bijkomende uren; — le nombre d’heures complémentaires récupérées au cours du
mois;
— het saldo in te halen bijkomende uren; — le solde d’heures complémentaires à récupérer;
— de data van de tijdens de maand toegekende rustdagen; — la date des jours de repos compensatoire octroyés au cours du
mois;
— de omstandigheden die de toekenning van de rustdagen recht- — les circonstances qui ont justifié l’octroi du repos compensatoire.
vaardigen.
HOOFDSTUK VII. — Andere arbeidsregelingen CHAPITRE VII. — Autres régimes de travail
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-73b58676f3c4ffe6aaa858a0 (cited by lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Art. 53. De in artikel 8 bedoelde wekelijkse arbeidsduur mag worden Art. 53. La répartition de la durée hebdomadaire des prestations de
gespreid over de zes dagen van de week volgens een akkoord tussen de travail visée à l’article 8 peut s’effectuer sur les six jours de la semaine
werkgever en de vakbondsafvaardiging in de volgende gevallen : de commun accord entre l’employeur et la délégation syndicale dans
les cas suivants :
— werken die worden beïnvloed door de getijden; — les travaux subissant l’influence des marées;
— werken die, wegens hun bijzondere aard, onderhevig zijn aan — les travaux qui, en raison de leur nature particulière, subissent des
onderbrekingen van verschillende duur; interruptions de durée variable;
— werken die worden uitgevoerd door gespecialiseerde ploegen — les travaux effectués par des équipes spécialisées chargées de
voor het onderhoud en de herstelling van bedrijfsmaterieel. procéder à l’entretien et à la réparation du matériel d’entreprise.
Bij ontstentenis van een vakbondsafvaardiging kan de spreiding A défaut d’une délégation syndicale, la répartition visée à l’alinéa 1er
bedoeld in lid 1 gebeuren volgens een akkoord tussen de werkgever en s’effectue de commun accord entre l’employeur et l’ouvrier.
de arbeider.
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72207
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-6ee3651e4ea4bb73486963ea (context by lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Art. 54. In akkoord met de arbeider en mits machtiging van het Art. 54. Avec l’accord de l’ouvrier et moyennant l’autorisation de la
Paritair Comité voor het bouwbedrijf, mag er afgeweken worden van Commission paritaire de la construction, il peut être dérogé au repos
de verplichte rust op zaterdag voor de arbeider die die dag ten dienste obligatoire du samedi pour l’ouvrier au service de la clientèle ce jour
staat van het cliënteel in de ondernemingen voor de handel in dans les entreprises de négoce de matériaux de construction.
bouwmaterialen.
De aanvraag tot machtiging moet worden ingediend bij de voorzitter La demande d’autorisation doit être introduite auprès du président
van het Paritair Comité voor het bouwbedrijf door toedoen van een de la Commission paritaire de la construction à l’intervention d’une
werkgeversorganisatie die deze collectieve arbeidsovereenkomst heeft organisation patronale signataire de cette convention collective de
ondertekend of door de betrokken onderneming rechtstreeks bij middel travail ou directement par l’entreprise intéressée, à l’aide d’un formu-
van een bijzonder formulier. laire spécial.
De werkman die op zaterdag wordt tewerkgesteld heeft recht op een L’ouvrier occupé le samedi a droit à un repos compensatoire d’une
inhaalrust waarvan de duur gelijk is aan de op zaterdag gepresteerde durée équivalente aux heures prestées le samedi octroyé un jour fixe
uren die op een vaste dag in de loop van de volgende week wordt dans le courant de la semaine suivante.
toegekend.
HOOFDSTUK VIII. — Verlegging van de grenzen CHAPITRE VIII. — Elargissement des limites de début
van het begin en het einde van de arbeidsdag et de fin de la journée de travail
```

### labour-act-1971 p-aed6f064a130d2550d5d5ae8 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 25. <KBN225 07-12-1983, art. 4> Om het hoofd te bieden aan een buitengewone vermeerdering van werk mogen de grenzen, vastgesteld bij of krachtens de bepalingen van deze afdeling, overschreden worden ingevolge een toelating verleend door de door de Koning aangewezen ambtenaar, mits akkoord van de vakbondsafvaardiging van de onderneming wanneer er een bestaat.
```

### labour-act-1971 p-51ce779de9f4a93954cf8def (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 25bis.[1 § 1. Op initiatief van de werknemer en met zijn akkoord kunnen de grenzen vastgesteld door of krachtens deze afdeling worden overschreden met maximum [2 360 uren]2 per kalenderjaar. Deze overschrijding is slechts mogelijk in de mate dat de werkgever deze uren wenst te laten presteren.
[2 ...]2.
§ 2. [2 Het akkoord van de werknemer wordt uitdrukkelijk, voorafgaand, schriftelijk en voor een bepaalde duur van een jaar vastgesteld. Het akkoord wordt telkens stilzwijgend verlengd voor een nieuwe periode van een jaar. Het akkoord kan te allen tijde door elke partij schriftelijk worden opgezegd mits naleving van een opzeggingstermijn van een maand die ingaat de dag na de opzegging.
De werkgever kan de werknemer niet verplichten dergelijk akkoord te aanvaarden noch hem onderwerpen aan een nadelige behandeling omwille van zijn weigering om dergelijk akkoord te aanvaarden]2.]1
[2 § 3. Het overloon bepaald bij artikel 29, § 1, is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1.
§ 4. Dit artikel is niet van toepassing op de werknemers die hun arbeidsprestaties verminderen in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen.
Een deeltijdse werknemer, buiten het kader van hoofdstuk IV, afdeling 5, van de voormelde herstelwet van 22 januari 1985, kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst als bedoeld in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Het tweede lid geldt niet voor deeltijdse werknemers die op de datum van bekendmaking in het Belgisch Staatsblad van de wet van 18 mei 2026 houdende wijzigingen met betrekking tot de regeling van de vrijwillige overuren en van het Sociaal Strafwetboek verbonden waren door een akkoord als bedoeld in dit artikel met de desbetreffende werkgever.]2
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 4, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2026-05-18/09, art. 2, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 26. <KBN225 07-12-1983,art. 5> § 1. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen door de werknemers van de onderneming overschreden worden voor het verrichten van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;
3° arbeid die door een onvoorziene noodzakelijkheid wordt vereist mits het voorafgaande akkoord van de vakbondsafvaardiging van de onderneming of indien men in de onmogelijkheid is om het akkoord te vragen, mits mededeling achteraf; de door de Koning aangewezen ambtenaar wordt in beide gevallen op de hoogte gebracht.
§ 2. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen worden overschreden voor de uitvoering voor rekening van een derde van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel.
§ 3. De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-25f9b0ff362a185c4190da2a (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 7. De Rijksdienst voor Sociale Zekerheid bezorgt jaarlijks, uiterlijk op 1 juni, aan de ministers van Werk, Sociale Zaken en Financiën een verslag met betrekking tot het gebruik van de vrijwillige overuren, zoals bedoeld in artikel 25bis van de Arbeidswet van 16 maart 1971, in het voorafgaande kalenderjaar.
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-c9752298e6496306b6c58778 (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 8. Dit hoofdstuk heeft uitwerking met ingang van 1 april 2026, met uitzondering van artikel 7 dat in werking treedt op 1 januari 2027.
Het akkoord van de werknemer dat vóór 1 april 2026 werd gegeven om vrijwillige overuren te presteren voor een periode die afloopt na die datum, blijft geldig als akkoord om vrijwillige overuren te presteren onder de toepassing van de regels die gelden vanaf die datum, tot het verstrijken van de geldigheidsduur ervan.
Het akkoord van de werknemer om vrijwillige overuren te presteren dat voor een duur van zes maanden werd gegeven in de periode van 1 april 2026 tot en met de dag voorafgaand aan de bekendmaking van deze wet in het Belgisch Staatsblad, is geldig als akkoord om vrijwillige overuren te presteren onder de toepassing van de regels die gelden vanaf 1 april 2026, tot het verstrijken van de geldigheidsduur ervan.
HOOFDSTUK 3. - Wijzigingen van het Sociaal Strafwetboek
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-c1a57754649aa12425fd8167 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 9. In artikel 153, eerste lid, 1°, van het Sociaal Strafwetboek, worden de woorden "een werknemer of" opgeheven.
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-c5a0e00693e5bd052c361646 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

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
Dossiernummer : 2026051809
Naar boven
Naar boven
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-abe38a8be61fbd4d86700f45 (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Titel
2026201466
18 MEI 2026. - Wet houdende wijzigingen met betrekking tot de regeling van de vrijwillige overuren en van het Sociaal Strafwetboek
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 1 juni 2026
Nummer: 2026201466
bladzijde: 29768
Dossiernummer: 2026-05-18/09
Inwerkingtreding : 11 juni 2026
Deze tekst heeft de volgende teksten gewijzigd:
1971031602 2015205102 2010A09589
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-6491765f99fa656867a79d08 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (context by lk-fc876204-834e-4308-a492-f7c53de4dfde; excerpt; retrieve the complete passage with source.passages)

```text
Art. 20bis.<W 1985-01-22/30, art. 76, 002> (§ 1. [1 De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.]1
Het arbeidsreglement en, in voorkomend geval, de collectieve arbeidsovereenkomst vermelden ten minste :
1° [1 De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld. Van deze referteperiode van een kalenderjaar of van een andere vastgestelde periode van twaalf opeenvolgende maanden, kan niet worden afgeweken, noch bij arbeidsreglement, noch bij collectieve arbeidsovereenkomst;]1
2° het aantal uren dat beneden of boven de dagelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
3° het aantal uren dat beneden of boven de wekelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden.
De nieuwe uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1994-12-21/31, art. 78, 011; Inwerkingtreding : 02-01-1995>
§ 2. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomsten voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten komen als arbeidsduur in aanmerking voor de berekening van de arbeidsduur die over een jaar moet worden nageleefd.
§ 3. Bij de berekening van de jaarlijkse arbeidsduur wordt geen rekening gehouden met de overschrijdingen van de bij artikel 19 vastgestelde grenzen die voortvloeien uit de toepassing van artikel 26, § 1, 1° en 2°.
(§ 4. Het aantal arbeidsuren dat over een jaar moet worden gepresteerd kan ten belope van 65 uren per kalenderjaar worden overschreden in geval van toepassing van de artikelen 25 en 26, § 1, 3°.
Deze overschrijding kan enkel toegestaan worden door een in het paritair comité gesloten collectieve arbeidsovereenkomst, wanneer het niet mogelijk is om over te gaan tot bijkomende aanwervingen.) <W 1993-06-10/32, art. 10, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>
Art. 20bis/1. [1 § 1. Het arbeidsreglement, kan toestaan dat de dagelijkse grens van de arbeidsduur van een voltijdse werknemer op 9 en een half uur wordt gebracht indien hij zijn normale voltijdse prestaties verricht gedurende vier dagen per week. Indien de normale voltijdse arbeidsprestaties georganiseerd zijn op een manier waarbij de effectieve wekelijkse arbeidsduur 38 uren te boven gaat met een maximum van 40 uren, kan uitsluitend een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, toestaan dat voormelde dagelijkse grens gebracht wordt op een aantal uren gelijk aan de effectieve wekelijkse arbeidsduur gedeeld door vier voor de werknemer die zijn normale voltijdse prestaties verricht gedurende vier dagen per week.
De afwijking op de dagelijkse grens van de arbeidsduur bedoeld in het eerste lid kan slechts worden toegepast na het voorafgaandelijke schriftelijke verzoek van de werknemer en na het sluiten van de overeenkomst bedoeld in het vierde lid. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Het verzoek van de werknemer, bedoeld in het tweede lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Nadien moet het door de werkgever worden bewaard gedurende een periode van 5 jaar te rekenen vanaf het einde van de periode waarop het betrekking heeft.
Na akkoord van de werkgever bepaalt een overeenkomst tussen werkgever en werknemer de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid die tijdens de arbeidsregeling, bedoeld in dit artikel, van toepassing zijn. De overeenkomst vermeldt eveneens de begin- en einddatum van de periode gedurende dewelke de arbeidsregeling, bedoeld in dit artikel, wordt toegepast zonder de maximale duur van zes maanden bedoeld in het tweede lid te overschrijden. Deze overeenkomst wordt schriftelijk gesloten, ten laatste op het ogenblik waarop de werknemer begint te werken in de arbeidsregeling die op grond van dit artikel wordt ingevoerd.
Een afschrift van de overeenkomst bedoeld in het vierde lid wordt overgemaakt aan de werknemer. Wanneer het Comité voor preventie en bescherming op het werk, of, bij ontstentenis daarvan, de vakbondsafvaardiging, hierom verzoekt, wordt hen eveneens een afschrift van deze overeenkomst overgemaakt.
De overeenkomst, bedoeld in het vierde lid, of een afschrift ervan, moet zich, gedurende de periode waarop ze betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet ze gedurende een periode van 5 jaar worden bewaard, te rekenen vanaf de 
[... 332 more characters]
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-c3741880a08baa1469c4a2ee (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 20ter. [1 § 1. Een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, of het arbeidsreglement kan de invoering toelaten van een glijdend uurrooster dat de overschrijding van de bij artikel 19 vastgestelde grenzen toestaat.
Het glijdend uurrooster bevat vaste periodes waarbinnen de werknemer verplicht aanwezig en ter beschikking van de werkgever moet zijn in de zin van artikel 19 en variabele periodes waarbinnen de werknemer zelf het begin en het einde van zijn werkdag en van zijn pauzes kiest, zonder afbreuk te doen aan een effectieve arbeidsorganisatie.
§ 2. De collectieve arbeidsovereenkomst of, in voorkomend geval, het arbeidsreglement vermelden minstens :
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de referteperiode die drie kalendermaanden bedraagt tenzij de collectieve arbeidsovereenkomst of het arbeidsreglement een andere duur bepaalt zonder evenwel een jaar te mogen overschrijden;
2° de uren van verplichte aanwezigheid van de werknemer in de onderneming, hierna genoemd de stamtijd;
3° de uren van de variabele periodes, hierna genoemd glijtijd, waarbinnen de werknemer zelf zijn aankomst, vertrek en pauzes bepaalt. De dagelijkse arbeidsduur kan negen uur niet overschrijden;
4° het aantal uren dat kan worden gepresteerd onder of boven de grens van de gemiddelde wekelijkse arbeidsduur vastgelegd in de onderneming zonder dat de wekelijkse arbeidsduur 45 uren mag overschrijden;
5° het aantal uren dat meer of minder werd gepresteerd dan de gemiddelde wekelijkse arbeidsduur en dat op het einde van de referteperiode het voorwerp kan uitmaken van een overdracht, zonder dat dit aantal hoger mag zijn dan twaalf uren.
De twaalf uren bedoeld in de bepaling onder 5° kunnen worden verhoogd bij collectieve arbeidsovereenkomst.
§ 3. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gelden als arbeidsduur voor de berekening van de arbeidsduur die moet worden gerespecteerd binnen de referteperiode; deze dagen worden gelijkgesteld rekening houdend met de gemiddelde dagelijkse arbeidsduur vermeld in het arbeidsreglement;
§ 4. De grenzen vastgesteld in § 2, 3° en 4°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26.
Als de werknemer op het einde van de referteperiode meer of minder uren heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur als gevolg van het zich voordoen van een geval van overmacht die de werknemer verhindert om tijdens een deel van de referteperiode te werken, zal de recuperatie van deze uren kunnen gebeuren binnen de drie maanden die volgen op het einde van de referteperiode.
§ 5. Bij de toepassing van een glijdend uurrooster voorziet de werkgever in een systeem van tijdsopvolging dat voor elke betrokken werknemer volgende gegevens bevat :
- de identiteit van de werknemer;
- per dag de duur van zijn arbeidsprestaties;
- en wanneer het een deeltijdse werknemer met een vast werkrooster betreft, het begin en einde van zijn prestaties alsook zijn rustpauzes.
Het systeem van tijdsopvolging houdt deze gegevens bij gedurende de lopende referteperiode en kan worden geconsulteerd door elke werknemer die wordt tewerkgesteld op basis van een glijdend rooster, evenals door de ambtenaar aangewezen door de Koning.
De gegevens die opgetekend worden door het systeem van tijdsopvolging moeten bewaard worden gedurende een periode van vijf jaar na afloop van de dag waarop de gegevens betrekking hebben.
De werkgever zorgt ervoor dat de werknemer kennis kan nemen van het precieze aantal uren dat hij binnen de referteperiode bedoeld in § 2, 1°, op basis van een glijdend rooster, meer of minder heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur van het glijdend rooster.]1
----------
```

### labour-act-1971 p-ee216fdfa4c29a5937de6588 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 20quater. [1 § 1. Het arbeidsreglement kan voorzien dat, op voorafgaandelijk schriftelijk verzoek van de voltijdse werknemer en na het sluiten van de overeenkomst, bedoeld in het tweede lid, 2°, volgens de voorschriften bepaald in paragraaf 5, een wisselend week-regime kan worden toegepast waarbij de bij artikel 19 vastgestelde grenzen worden overschreden. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Voor de toepassing van dit artikel wordt verstaan onder:
1° wisselend weekregime: een arbeidsregeling georganiseerd volgens een cyclus die is gespreid over een periode van twee opeenvolgende weken waarbij de prestaties in de eerste week worden gecompenseerd door de prestaties in de tweede week, teneinde de normale wekelijkse arbeidsduur gemiddeld na te leven. In afwijking hierop kan tijdens het 3de trimester een cyclus zich spreiden over een periode van vier opeenvolgende weken tijdens dewelke de normale wekelijkse arbeidsduur gemiddeld moet worden nageleefd;
2° cyclus: de opeenvolging van dagelijkse werkroosters in een vaste volgorde die bepaald wordt in een schriftelijke overeenkomst tussen de werkgever en werknemer en waarvan de prestaties zich situeren binnen het kader dat voor de toepassing van het wisselend weekregime is vastgesteld in het arbeidsreglement;
3° week: een periode van zeven opeenvolgende dagen, die zich niet noodzakelijk uitstrekt van maandag tot en met zondag.
§ 2. In afwijking van paragraaf 1, tweede lid, 1°, en ten gevolge van een onvoorziene gebeurtenis in hoofde van de werknemer, kunnen de partijen overeenkomen dat de cyclus zich uitstrekt over een periode van vier opeenvolgende weken. In dergelijk geval zal de normale wekelijkse arbeidsduur gemiddeld nageleefd moeten worden tijdens deze cyclus van vier weken. Deze afwijking dient het voorwerp uit te maken van een geschreven en gemotiveerd verzoek vanwege de werknemer waarin de onvoorzienbare gebeurtenis in diens hoofde opgenomen is en van een schriftelijke overeenkomst tussen de werkgever en de werknemer die als bijlage gaat bij de overeenkomst bedoeld in paragraaf 1, tweede lid, 2°. Deze overeenkomst vermeldt de overeengekomen cyclus gespreid over een periode van vier opeenvolgende weken, alsook de periode gedurende welke deze van toepassing is en moet uiterlijk worden afgesloten op het ogenblik dat de werknemer begint te werken in het kader van deze afwijking.
§ 3. Het arbeidsreglement vermeldt minstens het volgende:
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;
2° de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
3° het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
4° de minimale en maximale dagelijkse arbeidsduur, zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
5° de minimale en maximale wekelijkse arbeidsduur, zonder dat de arbeidsduur per week vijfenveertig uren mag overschrijden.
§ 4. De werkgever die weigert in te gaan op het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, moet deze weigering schriftelijk motiveren en binnen de maand aan de werknemer bezorgen.
§ 5. Indien de werkgever ingaat op het verzoek van de werknemer, wordt de schriftelijke overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, uiterlijk gesloten op het tijdstip waarop de werknemer de arbeidsprestaties binnen de in het kader van het wisselend weekregime overeengekomen cyclus aanvangt. Deze overeenkomst vermeldt eveneens de begin- en einddatum van de periode gedurende dewelke het wisselend weekregime wordt toegepast, zonder de maximale duur van zes maanden, bedoeld in paragraaf 1, eerste lid, te overschrijden.
Bij toepassing van een wisselend weekregime moet bovendien op elk tijdstip kunnen worden vastgesteld wanneer de cyclus begint.
De werknemer heeft het recht om het wisselend weekregime vroegtijdig stop te zetten ten einde zijn oorspronkelijke arbeidsregeling te hervatten, mits hij de werkgever hiervan twee weken voor de start van een nieuwe cyclus op de hoogte brengt.
§ 6. Het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet het door de werkgever worden bewaard gedurende vijf jaar te rekenen vanaf het einde van de periode waarop het betrekking heeft.
Een afschrift van de overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, wordt overgemaakt aan de werknemer. Wanneer het Comité voor preventie en bescherming op het werk, of, bij ontstentenis daarvan, de vakbondsafvaardiging, hierom verzoekt, wordt hen eveneens een afschrift van deze overeenkomst overgemaakt.
De overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, of een afschrift ervan, moet zich, gedurende de periode waarop zij betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet ze gedurende vijf jaar worden bewaard, te rekenen vanaf de erin vermelde einddatum.
Indien de partijen overeengekomen zijn om een aangepast weekregime toe te passen als bedoeld in paragraaf 2, moet de overeenkomst bedoeld in paragraaf 2 of een afschrift ervan, zich bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd in uitvoering van artikel 15 van voormelde wet van 8 april 1965 gedurende de hele periode tijdens dewelke deze van toepassing is. Nadien moet zij gedurende een jaar worden bewaard, te rekenen vanaf de dag waarop de erin opgenomen uurroosters niet langer van toepassing zijn.
```

### labour-act-1971 p-8cbac2e29f3698bfaeef673f (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
§ 7. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten gelden als arbeidsduur voor de berekening van de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus.
§ 8. De grenzen vastgesteld in paragraaf 3, 4° en 5°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26.
De toepassing van artikel 25bis is enkel toegelaten in de weken waarin een overschrijding van de normale wekelijkse arbeidsduur is voorzien in toepassing van dit artikel.
§ 9. Het verzoek van de werknemer bedoeld in paragraaf 1, eerste lid, kan geen aanleiding geven tot een nadelige behandeling vanwege de werkgever.
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in paragraaf 1, eerste lid, behalve om redenen die vreemd zijn aan dit verzoek.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-b58b64eeb717814fbde42e44 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 21. <W 1989-12-22/31, art. 189, 006; Inwerkingtreding : 09-01-1990> De duur van elke werkperiode mag niet korter zijn dan drie uren. Deze duur kan gewijzigd worden door de Koning of door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
Onverminderd de bepalingen van het eerste lid, kan de Koning voorwaarden stellen aan de verdeling van prestaties in verschillende werkperiodes tijdens eenzelfde dag.
```

### flexi-job-act-2015-11-16 p-f1c160fcdf42a9afa201be99 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 31.De [1 91 uren]1 als bedoeld in [1 artikel 26bis, § 2bis, eerste lid]1, van de arbeidswet van 16 maart 1971, die op vraag van de werknemer niet moeten worden ingehaald, worden verhoogd tot 300 uren per kalenderjaar bij de werkgevers of, in geval van uitzendarbeid, bij de gebruikers van wie de activiteit ressorteert onder het paritair comité voor het hotelbedrijf (PC 302).
Zij worden verhoogd tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die in elke plaats van uitbating gebruik maken van het geregistreerd kassasysteem als bedoeld in het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen, en die dit kassasysteem overeenkomstig dat besluit hebben aangegeven bij de belastingadministratie.
----------
(1)<W 2016-08-03/17, art. 25, 003; Inwerkingtreding : 01-01-2016>
```

### flexi-job-act-2015-11-16 p-df8bf2bbf90f3a6131585f5e (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 31/1.[1 De [2 360 uren]2 bedoeld in artikel 25bis, § 1, eerste lid, van de arbeidswet van 16 maart 1971 worden verhoogd tot [2 450 uren]2 bij de werkgevers of, in geval van uitzendarbeid, bij de gebruikers van wie de activiteit ressorteert onder het Paritair Comité voor het hotelbedrijf (PC 302), die in elke plaats van uitbating gebruik maken van het geregistreerd kassasysteem als bedoeld in het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen, en die dit kassasysteem overeenkomstig dat besluit hebben aangegeven bij de belastingadministratie.]1
----------
(1)<Ingevoegd bij W 2018-01-15/02, art. 49, 007; Inwerkingtreding : 15-02-2018>
(2)<W 2026-05-18/09, art. 4, 018; Inwerkingtreding : 01-04-2026>
```

### flexi-job-act-2015-11-16 p-777b6cbeaf69a9d8960a0eaa (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 32.
<Opgeheven bij W 2026-05-18/09, art. 5, 018; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### labour-act-1971 p-02f08231cffd1fe35e64f302 (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 27.<W 1998-12-04/31, art. 6, 019; Inwerkingtreding : 27-12-1998> § 1. Behoudens in de bij de artikelen 22, 2°, en 26, § 1, 1° en 2°, en § 2 bedoelde gevallen mag de arbeidsduur nooit meer dan elf uren per dag noch vijftig uren per week overschrijden, zelfs niet bij de gelijktijdige toepassing van verschillende bepalingen.
§ 2. Wanneer arbeid wordt verricht in toepassing van artikel 22, 2°, is de arbeidsduur evenwel steeds begrensd tot twaalf uren per dag en tot vijftig uren per week. De wekelijkse arbeidsduur kan op zesenvijftig uren worden gebracht wanneer de dagelijkse arbeidsduur acht uren niet overschrijdt. Deze dagelijkse en wekelijkse grenzen kunnen worden overschreden in geval van toepassing van artikel 26, § 1, 1° en 2°, en § 2.
§ 3. De Koning kan de overschrijving van de in §§ 1 en 2 voorziene grens van vijftig uren toestaan in de bedrijfstakken, de categorieën van ondernemingen of de takken van ondernemingen waarin deze grens niet kan worden toegepast, behoudens wanneer de werknemer tewerkgesteld wordt in het kader van een arbeidsregeling bedoeld in artikel 38, § 4.
§ 4. De afwijkingen bedoeld in de artikelen 22, 1° en 2°, 23 en 24 zijn niet van toepassing op de nachtarbeiders wanneer hun werk bijzondere risico's met zich meebrengt of belangrijke lichamelijke of geestelijke spanningen. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.
Deze bijzondere risico's of belangrijke lichamelijke of geestelijke spanningen worden gedefinieerd door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst of bij ontstentenis van een dergelijke collectieve arbeidsovereenkomst, door de Koning. Deze collectieve arbeidsovereenkomst of, bij ontstentenis ervan, de Koning, kan bepaalde van deze afwijkingen geheel of gedeeltelijk toepasselijk verklaren op de nachtarbeiders, bedoeld in het eerste lid.
[1 § 5. De toepassing van de toegestane afwijkingen door deze wet doet geen afbreuk aan de bepalingen van de richtlijn 2003/88/EG van het Europees Parlement en de Raad van 4 november 2003 betreffende een aantal aspecten van de organisatie van de arbeidstijd.]1
----------
(1)<W 2017-03-05/03, art. 6, 038; Inwerkingtreding : 01-02-2017>
```

### labour-act-1971 p-0eee8e198ce7f5e34d6a54a9 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 28. § 1. De maximumgrenzen van de arbeidsduur bepaald door of krachtens de bepalingen van deze afdeling, mogen worden ingekort ingevolge een algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 2. In de bedrijven of bedrijfstakken waar ongezonde, gevaarlijke of lastige arbeid wordt verricht, kan de Koning de arbeidsduur, zo nodig geleidelijk, onder bepaalde voorwaarden of voor bepaalde categorieën van werknemers, tot (minder dan 40 uren) per week verminderen. <W 20-07-1978, art. 1>
§ 3. De verkortingen van de arbeidsduur die uit de toepassing van deze wet voortvloeien, mogen in geen geval loonsverlaging tot gevolg hebben.
(§ 4. Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst (gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités) die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard.) <KBN225 7-12-1983, art. 8> <W 1985-01-22/30, art. 82, 002>
```

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-1457fc4996abf1e76d9c1b92 (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 29.<KBN225 07-12-1983, art. 9> § 1. Overwerk wordt betaald tegen een bedrag dat ten minste 50 pct. hoger is dan het gewone loon. Deze vermeerdering bedraagt 100 pct. voor overwerk op zondag of op de rustdagen toegekend krachtens de wetgeving op de betaalde feestdagen.
§ 2. (Voor de toepassing van dit artikel wordt als overwerk aangemerkt, arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28.
In afwijking van het eerste lid wordt de arbeid verricht met naleving van de voorwaarden en de grenzen die van toepassing zijn op een arbeidsregeling bedoeld bij de artikelen 20, [2 20bis, 20bis/1, 20ter, 20quater,]2 22, 1° en 2°, en 23, niet als overwerk aangemerkt.) <W 1985-01-22/30,art. 83, 002>
(§ 3. De Koning kan sommige prestaties van deeltijds tewerkgestelde werknemers, die de bij de vorige paragraaf vastgestelde grenzen niet bereiken, met overwerk gelijkstellen.) <W 1989-12-22/31, art. 183, 006; Inwerkingtreding : 09-01-1990>
(§ 4. Een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités kan toelaten dat de krachtens § 1 verschuldigde toeslag in bijkomende inhaalrust wordt omgezet.
In het kader van dergelijke overeenkomst geeft elk uur overwerk, dat met een toeslag van 50 % moet worden betaald, recht op ten minste een half uur inhaalrust, terwijl elk uur overwerk, dat met een toeslag van 100 % wordt betaald, recht geeft op ten minste één uur inhaalrust.) <W 1993-06-10/32, art. 12, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 69, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2022-10-03/06, art. 9, 047; Inwerkingtreding : 20-11-2022>
Afdeling 3. - Arbeidstijdregeling voor jeugdige werknemers.
```

### labour-act-1971 p-fdb0b025ce4eb15762f41169 (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 30. Voor de toepassing van deze afdeling wordt verstaan onder :
1° feestdagen : de feestdagen vastgesteld met toepassing van de wetgeving op de betaalde feestdagen;
2° overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31, alsmede de arbeid die als overwerk wordt aangemerkt overeenkomstig artikel 29, § 2, ongeacht of de jeugdige werknemer al dan niet onder de toepassing van afdeling II valt.
(3° Arbeidsduur : de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers.) <W 1995-03-21/32, art. 6, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld met:
1° werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° werkgevers: de personen die de onder 1°, genoemde personen tewerkstellen;
3° een bedrijfstak: de groepen van werkgevers en met werkgevers gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
4° een bedrijf: de inrichtingen van de werkgevers en met werkgevers gelijkgestelde personen, die een activiteit buiten het bedrijfsleven uitoefenen.
----------
(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-5da024104fd972fcea367939 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 43bis. <ingevoegd bij W 1995-04-03/44, art. 7, 014; Inwerkingtreding : 15-05-1995> De werkneemsters voor wie één van de in de artikelen 42 of 43 bedoelde maatregelen genomen werden en die bevallen zijn moeten zo vlug mogelijk en uiterlijk acht dagen na het hervatten van het werk, een geneeskundig onderzoek ondergaan.
Naar aanleiding van dit geneeskundig onderzoek kan de geneesheer voorstellen dat één van de in de artikelen 42 of 43 bedoelde maatregelen wordt toegepast, wanneer hij vaststelt dat er nog steeds een risico is voor de veiligheid of de gezondheid van de betrokken werkneemster.
De Koning bepaalt de voorwaarden en de nadere regels, voor de toepassing van dit artikel.
```

### labour-act-1971 p-cfefbe4c84cc587e828a584e (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 44. Zwangere werkneemsters mogen geen overwerk in de zin van artikel 29, § 2, verrichten.
De Koning kan de bepalingen van hoofdstuk III, afdeling 2, die de arbeidsduur betreffen, toepasselijk verklaren op de zwangere werkneemsters die niet onder die bepalingen vallen.
```

### labour-act-1971 p-203d21970c6b22301ebedd20 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 45. (opgeheven) <W 1995-04-03/44, art. 8, 014; Inwerkingtreding : 15-05-1995>
HOOFDSTUK IVbis. [1 - Bescherming van de werkneemster en de werknemer die een vruchtbaarheidsbehandeling of een programma van medisch begeleide voortplanting volgt.]1
----------
(1)<Ingevoegd bij W 2024-03-24/09, art. 2, 048; Inwerkingtreding : 28-04-2024>
```

### labour-act-1971 p-8a5e742519652ba0b24b6d24 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 38bis.<Ingevoegd bij W 1997-02-17/47, art. 3, 017; Inwerkingtreding : 08-04-1998> Het is verboden arbeid te doen of te laten verrichten buiten de arbeidstijd vastgesteld in het arbeidsreglement of in het bericht bedoeld in artikel 14, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen bij toepassing van artikel 25 van deze wet [3 of in de overeenkomst bedoeld in artikel 20quater, van deze wet]3 [2 of buiten de stamtijd en glijtijd in geval van toepassing van artikel 20ter]2.
Het eerste lid is niet van toepassing :
1° in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° in geval van dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de normale arbeidsuren onontbeerlijk is;
3° in geval van arbeid die door een onvoorziene noodzakelijkheid wordt vereist, mits de bij artikel 26, § 1, 3°, bedoelde procedure wordt gerespecteerd;
4° voor het uitvoeren van werken van inventarissen en balansen op voorwaarde dat er per werknemer en per kalenderjaar niet meer dan zeven dagen wordt gewerkt;
5° in ondernemingen voor scheepsherstellingen en -onderhoud;
6° voor het uitvoeren van werken van vervoer, laden en lossen;
7° in geval van toepassing van de afwijking bedoeld bij artikel 24, § 2, van deze wet;
[1 8° in geval van de overschrijding van de grenzen van de arbeidsduur in toepassing van artikel 25bis.]1
----------
(1)<W 2017-03-05/03, art. 7, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2017-03-05/03, art. 70, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2022-10-03/06, art. 7, 047; Inwerkingtreding : 20-11-2022>
Afdeling VI. - <Ingevoegd bij W 1997-02-17/47, art. 6; Inwerkingtreding : 08-04-1998> Rusttijden.
```

### labour-act-1971 p-8dd885806e7bf645e3bb084c (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 38ter. <Ingevoegd bij W 1997-02-17/47, art. 6; Inwerkingtreding : 08-04-1998> § 1. De werknemers (...) hebben in elk tijdvak van vierentwintig uur tussen de beëindiging en de hervatting van de arbeid recht op ten minste elf opeenvolgende uren rust. <W 1998-12-04/31, art. 8, 1°, 019; Inwerkingtreding : 27-12-1998>
§ 2. Van het in § 1 bepaalde recht kan worden afgeweken :
1° in de gevallen bedoeld bij artikel 26;
2° voor werkzaamheden die gekenmerkt worden door opgesplitste werkperiodes;
3° in geval van continu-arbeid of van arbeid in opeenvolgende ploegen en uitsluitend in het geval van wisseling van ploegen; het is evenwel verboden om een werknemer in twee opeenvolgende ploegen tewerk te stellen;
4° in de gevallen bedoeld bij een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
(§ 3. De duur van de rusttijd toegekend krachtens § 1 komt bovenop de zondagsrust bedoeld in artikel 11 of bovenop de inhaalrust bedoeld in artikel 16 zodanig dat de werknemer geniet van een werkonderbreking van vijfendertig opeenvolgende uren.
Er kan worden afgeweken van hetgeen bepaald is door het eerste lid, in de gevallen bedoeld in § 2.
In afwijking van het eerste lid kunnen de werknemers tewerkgesteld aan werken van vervoer, hetzij een werkonderbreking overeenkomstig het eerste lid, hetzij een werkonderbreking van zeventig opeenvolgende uren gedurende een periode van twee weken genieten. Deze periode van twee weken kan bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst worden verlengd, op voorwaarde dat de werkonderbreking in dezelfde verhouding wordt verlengd.) <W 1998-12-04/31, art. 8, 2°, 019; Inwerkingtreding : 27-12-1998>
Afdeling 7. - (Pauzes). <Ingevoegd bij W 1998-12-04/31, art. 9; Inwerkingtreding : 27-12-1998>
```

### labour-act-1971 p-0f2c99baac6e50da0355314b (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 38quater. <Ingevoegd bij W 1998-12-04/31, art. 9; Inwerkingtreding : 27-12-1998> § 1. De werknemers mogen niet zonder onderbreking werken gedurende meer dan zes uren.
De bepalingen van dit artikel doen geen afbreuk aan de toepassing van artikel 34.
§ 2. Wanneer de arbeidstijd zes uren overschrijdt, wordt aan de werknemer een pauze toegekend. De duur en de nadere regelen voor toekenning van deze pauze worden vastgesteld bij collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités of door de Koning voor de werkgevers die niet onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
§ 3. Bij ontstentenis van een collectieve arbeidsovereenkomst gesloten in toepassing van § 2 of van een koninklijk besluit, wordt aan de werknemer minstens een kwartier pauze toegekend ten laatste op het ogenblik waarop de duur der prestaties 6 uren bereikt.
§ 4. Er kan worden afgeweken van de verplichtingen opgelegd door de bepalingen van dit artikel in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval.
HOOFDSTUK IV. - Moederschapsbescherming.
```

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 26bis.<KBN 07-12-1983, art. 6> (§ 1. De overschrijdingen bedoeld in de artikelen 22, 1° en 2°, 23, 24, 25, en 26, § 1, 3°, en § 2, zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt.
Die bepaling is eveneens van toepassing op de overschrijdingen begaan in strijd met de bepalingen van deze wet of van andere wetsbepalingen.
De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :
- door de Koning;
- door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- of bij ontstentenis, door het arbeidsreglement (....) <W 1996-07-26/32, art. 38, 015; Inwerkingtreding : onbepaald >
(Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.) <W 1998-12-04/31, art. 5, 1°, 019; Inwerkingtreding : 27-12-1998>
In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement.
Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°.
De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de rustdagen toegekend met toepassing van artikel 29, § 4, van deze wet, gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid.
[1 Achtste lid opgeheven.]1
Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen.) <W 1994-12-21/31, art. 79, 011; Inwerkingtreding : 02-01-1995>
[1 § 1bis. [2 In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
[3 ...]3.]2]1
§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen.
§ 2bis. [1 Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.
De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is.
Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning. In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Bij de toepassing van deze procedures, zal bijzondere aandacht besteed worden aan de werkgelegenheid, de gezondheid en veiligheid van de werknemers en de kwaliteit van de arbeid.]1
§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd). <W 1985-01-22/30, art. 80, 002>
```

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-486dd6ab912ed2a5e57e6811 (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 18. De rusttijdregeling wordt bij verordening vastgesteld :
1° voor de door het Rijk beheerde bedrijven;
2° voor de spoor- en buurtspoorwegbedrijven; deze verordeningen behoeven goedkeuring van de Minister tot wiens bevoegdheid het Verkeerswezen behoort.
Afdeling 2. - Arbeidsduur.
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 19. De arbeidsduur van de werknemers mag niet meer belopen dan acht uren per dag of 40 uren per week.
Onder arbeidsduur wordt verstaan : de tijd gedurende welke het personeel ter beschikking is van de werkgever.
Op verzoek van het bevoegde Paritair Comité, kan de Koning de tijd bepalen gedurende welke het personeel ter beschikking van de werkgever is, ten aanzien van :
1° de vervoerondernemingen;
2° de werknemers tewerkgesteld aan vervoerwerken;
3° de werknemers tewerkgesteld aan werken die hoofdzakelijk bij tussenpozen worden verricht.
Ten aanzien van de werknemers van de zeevaartondernemingen en van de ondernemingen van vervoer langs de binnenwateren, kan de Koning, op voorstel van het bevoegde Paritair Comité, de modaliteiten van toepassing in het bepaalde in het eerste lid bepalen.
De arbeidsduur van de werknemers tewerkgesteld in de mijnen, groeven en graverijen, bevat de tijd die normaal nodig is om af te dalen naar de plaats van het werk en om ervan terug naar boven te komen of om ervan terug af te dalen.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 5.De nietigheid van de dienstbetrekking kan niet worden ingeroepen:
1° tegen jeugdige werknemers;
2° tegen andere dan jeugdige werknemers, wanneer arbeid wordt verricht:
a) ingevolge een dienstbetrekking nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
b) in speelzalen;
[1 3° tegen werknemers die zich prostitueren.]1
----------
(1)<W 2022-02-21/06, art. 6, 045; Inwerkingtreding : 31-03-2022>
HOOFDSTUK II. - Verbod om arbeid te verrichten.
Afdeling 1. <L 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> _ Kinderarbeid.
Onderafdeling 1. - Definities.
```

### pc124-cao-2005-12-22-working-time p-01ba7b6a12d3087cc7c7d0ba (cited by lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
artikel 40, paragraaf 2, overhandigt de werkgever l'article 40, paragraphe 2, l'employeur communique
elke arbeider een kopie van de behoorlijk ingevul- à chacun de ses ouvriers une copie de l'acte
de toetredingsakte. d'adhésion dûment complété.
De werkgever bezorgt zijn arbeiders tevens de L'employeur met également à la disposition de ses
tekst van het deel van deze collectieve arbeids- ouvriers le texte de la partie de la présente
overeenkomst dat betrekking heeft op de organisa- convention collective de travail qui se rapporte à
tie van de regeling waartoe de onderneming wenst l'organisation du régime auquel l'entreprise sou-
toe te treden. haite adhérer.
```

### pc124-cao-2005-12-22-working-time p-c53ebad1717a1858902885b9 (cited by lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
§ 2. Gedurende 8 dagen vanaf de bij Hd 1 bedoel- § 2. Pendant 8 jours à dater de la communication
de overhandiging, houdt de werkgever een register visée à l'alinéa 1 e r , l'employeur tient à la
ter beschikking van de arbeiders waarin ze hun disposition des ouvriers un registre où ceux-ci
opmerkingen kunnen optekenen. peuvent consigner leurs observations.
Gedurende deze termijn van 8 dagen kan de ar- Pendant ce même délai de 8 jours, l'ouvrier ou son
beider of zijn vertegenwoordiger eveneens zijn représentant peut également communiquer les
opmerkingen meedelen aan het districtshoofd van observations au chef de district de l'Inspection des
de Inspectie der Sociale Wetten van de plaats lois sociales du lieu d'établissement de l'entreprise.
waar de onderneming gevestigd is. De naam van Le nom de l'ouvrier ne peut être ni communiqué, ni
de arbeider mag niet meegedeeld of ruchtbaar divulgué.
gemaakt worden.
```

### pc124-cao-2005-12-22-working-time p-b911134c2289928506339b79 (cited by lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
§ 3. Na afloop van de bij paragraaf 2 bedoelde § 3. Au terme du délai de 8 jours visé au
termijn van 8 dagen: paragraphe 2, l'employeur:
• tekent en dagtekent de werkgever de toetre- • signe et date l'acte d'adhésion;
dingsakte;
CAO 22/12/2005 11 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
• stuurt de werkgever deze toetredingsakte • communique cet acte d'adhésion ainsi que le
evenals het bij hetzelfde lid bedoelde register registre d'observations, visé au même alinéa,
met opmerkingen naar de Voorzitter van het au Président de la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf. construction.
De bij lid 1 bedoelde documenten worden in twee La communication des documents visés à l'alinéa
exemplaren verstuurd waarbij de kopie door de 1 e r se fait en double exemplaire, la copie étant
werkgever voor eensluidend met het origineel is certifiée conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2005-12-22-working-time p-8c773676840b4835506e28fe (cited by lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
Artikel 42. § 1. In de ondernemingen bedoeld bij Article 42. § 1 e r . Pour les entreprises visées à
```

### pc124-cao-2005-12-22-working-time p-3209e39e5276e8fa2f40dc0f (context by lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
Artikel 43. § 1. Voor de ondernemingen bedoeld in Article 43. § 1 e r . Pour les entreprises visées à
```

### pc124-cao-2005-12-22-working-time p-d5ababe5f83bce3283636483 (context by lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
§ 4. De werkgever voegt bij zijn toetredings- § 4. L'employeur joint à son formulaire d'adhésion
formulier een document dat de verschillende uur- un document comportant les différents horaires de
roosters bevat die in toepassing van de sectorale travail susceptibles d'être appliqués dans
regeling van de flexibele arbeidsweek in de onder- l'entreprise.
neming kunnen worden toegepast.
```

### pc124-cao-2005-12-22-working-time p-084acffcfe1b269ad170f585 (cited by lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
§ 2. De ondernemingen die geen vakbondsafvaar- § 2. Les entreprises qui n'ont pas de délégation
diging hebben en op 30 juni van het aan de toetre- syndicale et qui occupent moins de 50 travailleurs,
ding voorafgaande jaar minder dan 50 aan de déclarés à l'O.N.S.S. au 30 juin de l'année qui
R.S.Z. aangegeven werknemers tewerkstellen, précède celle de l'adhésion, utilisent le formulaire
gebruiken het ad hoc-toetredingsformulier met het d'adhésion ad hoc intitulé "acte d'adhésion".
opschrift "toetredingsakte"
```

### pc124-cao-2005-12-22-working-time p-b0d2593af847ed46c9083ad6 (context by lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift "collec- d'adhésion ad hoc intitulé "convention collective
tieve toetredingsovereenkomst" d'adhésion
```

