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
  "seconds": 9.2,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.9,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 }
]
```

## lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12

- inputSha256: `0405c6791c3267b098cb667aaf02a0bc399c7428c1dfe324a7edde99306c6034`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-1c9e5442543f368f5fad8425 (context), pc124-cao-2005-12-22-working-time/p-2e56c354bf1d27a5207b4c4c (cited), pc124-cao-2005-12-22-working-time/p-0d2f65d91e5ca0c669ef5122 (context), pc124-cao-2005-12-22-working-time/p-8ead7829c1b19643e692a34b (context), pc124-cao-2005-12-22-working-time/p-491c64f5ab751b917871e70c (cited), pc124-cao-2005-12-22-working-time/p-a20fc9ad7ae77bdaffa6e630 (cited), pc124-cao-2005-12-22-working-time/p-c48c7e928a9dda4ad258b6cb (context), pc124-cao-2005-12-22-working-time/p-14791ddea49229c8a78465ae (cited), pc124-cao-2005-12-22-working-time/p-1f79b9ef684a895991786326 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-7f91a79682ca0a0caf4dd2b9 (context), pc124-cao-2005-12-22-working-time/p-92827e4fef6b1243f03a6eb6 (cited), pc124-cao-2005-12-22-working-time/p-829c3af4cb3e2e90fe57dde8 (context), pc124-cao-2005-12-22-working-time/p-80a71aaa840cbd68dfb3dad1 (context), pc124-cao-2005-12-22-working-time/p-b86231c5b42aec4efa9d70cb (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (cited), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (cited), pc124-cao-2005-12-22-working-time/p-54991d22ac6b49efed965e34 (context), pc124-cao-2005-12-22-working-time/p-85e1ff983ebe350eaf48ef56 (cited), pc124-cao-2005-12-22-working-time/p-bd1c4091ef3c8f16ee1e6d27 (context), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-8e000a28c493bd99444e71f2 (context), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (cited), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12","kind":"threshold","title":"PC 124 working-time CAO 2005 arts. 29-30: sector 10-hour-day regime — weekly time up to 10 hours more or less than 40, at most 2 hours a day more or less","actor":{"text":"Employer of a PC 124 undertaking that has joined the sector 10-hours-a-day regime under chapter 6, in respect of its manual workers (arbeiders and arbeidsters) only: the agreement applies to the employers and the manual workers of the undertakings under the Joint Committee for the construction industry (art. 1), so the regime does not extend to its white-collar staff.","evidenceIds":["e1","e2","e8","e18"]},"action":{"text":"May adapt the 40-hour weekly working time (art. 8) of its manual workers to production needs by increasing or decreasing it by at most 10 hours; the weekly credit is used Monday to Friday with at most 2 hours a day more or less than the daily working time in the work rules.","evidenceIds":["e2","e3","e4","e5","e6","e7","e18"]},"conditions":[{"text":"Only after joining the sector regime (art. 35), which follows the chapter 6 procedure: the adhesion is for a period of one to two application periods of 12 months (art. 39), and the Restricted Committee of PC 124 decides on the requests for approval of the adhesion deeds and agreements (art. 44). The procedure itself is not covered by this record.","evidenceIds":["e8","e19","e20"]},{"text":"When the 40-hour average is kept through shorter schedules, the minimum daily working time is 6 hours (art. 32 § 1, context).","evidenceIds":["e9","e11"]},{"text":"The workers concerned by a regime of chapter 5 (which includes arts. 29-30) must be employed under an open-ended contract or a contract for a clearly defined work (art. 36).","evidenceIds":["e12","e13","e16"]},{"text":"During the application of such a regime the undertaking must commit itself to maintain its employment level during the application period (art. 38).","evidenceIds":["e14","e15","e17"]}],"timing":[{"text":"CAO in force 1 January 2006.","evidenceIds":["e10"]}],"quantities":[{"text":"Weekly time up to 10 hours more or less than the weekly working time; up to 2 hours a day more or less than the daily working time in the work rules; a daily minimum of 6 hours in shorter schedules. These are maxima, not fixed amounts.","evidenceIds":["e4","e7","e9"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Arts. 30 § 1 (in the same passage), 32 § 1 and 35 are cited; arts. 32 § 1 and 35 are context passages. Art. 30 § 2 keeps availability time (art. 4) unaffected; not covered. Evidence e11 quotes the French-language model adhesion act(s) annexed to the CAO (single-column pages), not the Dutch column.","Merged from lk-b56a2de0-16ba-4801-89d3-55f963a84f4c (posting-sheet guidance): the English sheet words the 10 hours and 2 hours as fixed increases or reductions, while the French and Dutch sheets and the agreement state both as maxima ('maximum 10 uur', 'maximaal 2 uur per dag'); the English wording is a translation looseness. The posting sheet (guidance, not law; Dutch version, section 4.4) reports the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006) for the CAO of 22 December 2005 (78810) and the royal decree of 25 December 2023 (Gazette of 23 January 2024) for the CAO of 26 June 2023 (181723); these references were not verified against decrees and do not change the finding above that no binding decree is archived.","Arts. 36 and 38 stand in chapter 6 (common provisions for the flexible work regimes) and apply expressly to 'een in hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde arbeidsregeling'; arts. 29-30 are in chapter 5 ('10 uren per dag', art. 29 quoting 'regeling van de 10 uren per dag'), so both are conditions recorded above. Not covered by this record: the rest of chapter 6 (art. 37 on guaranteed pay during incapacity, art. 39 on the adhesion period of one to two application periods, and arts. 40-47 on the adhesion procedure), and art. 30 § 2.","LR5 improvement 2026-12-10: the actor and action now say that the regime concerns manual workers of PC 124 undertakings (art. 1), the quantities are worded as maxima, and the accession condition names the adhesion period (art. 39) and the Restricted Committee's approval (art. 44); the rest of the adhesion procedure (arts. 40-47) is still not covered. Whether the agreement is generally binding beyond its signatories stays unverified (see the first limitation)."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"Artikel 29. Door de toepassing van de sectorale"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"regeling van de 10 uren per dag mag de werkgever"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"de bij artikel 8 bedoelde wekelijkse arbeidsduur"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"door deze wekelijkse duur met maximum 10 uur te"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"verhogen of te verminderen."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"de loop van maandag tôt vrijdag, ten beloop van"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"maximaal 2 uur per dag meer of minder ten"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-491c64f5ab751b917871e70c","quote":"sectorale regeling is toegetreden volgens de"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-14791ddea49229c8a78465ae","quote":"korter zijn dan 6 uur"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-92827e4fef6b1243f03a6eb6","quote":"d'horaires de travail d'une durée inférieure (durée minimale par jour de 6"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"hoofdstuk 5 bedoelde arbeidsregeling, moeten"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"komst voor onbepaalde tijd of een arbeidsovereen-"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"Tijdens de toepassing van een in"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"dememing zich ertoe verbinden het tewerkstel-"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"komst voor een duidelijk omschreven werk."},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"lingspeil in de onderneming te behouden geduren-"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-85e1ff983ebe350eaf48ef56","quote":"van toepassing op de werkgevers en de arbeiders"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-27762598926a4a6086a1fe8e","quote":"die minimum 1 en maximum 2 toepassingsperio-"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b329a3d546e3e5d554a6434c","quote":"verlengd. Dit Comité beslist"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"relationships":[{"type":"MERGED_FROM","target":"lk-b56a2de0-16ba-4801-89d3-55f963a84f4c","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"The duplicate stated the 10 hours a week and 2 hours a day (Monday to Friday) regime of arts. 29-30 from the FPS Employment posting sheets (guidance); this record states it from the deposited agreement and also carries the accession condition (art. 35) and the daily minimum of 6 hours. The duplicate's remaining content (40-hour average kept by shorter schedules and/or paid rest days) is in lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e21"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 29, Art. 35, Art. 8, Art. 58, Art. 10, Art. 36, Art. 38, Art. 1, Art. 39, Art. 44."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32

- inputSha256: `ba05f99e47d92bf1d58f31d60eca79316e6b9b7e951e70c6847e5b637c79d39c`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-0d2f65d91e5ca0c669ef5122 (context), pc124-cao-2005-12-22-working-time/p-50003317ddbf674965c9323d (cited), pc124-cao-2005-12-22-working-time/p-c48c7e928a9dda4ad258b6cb (context), pc124-cao-2005-12-22-working-time/p-14791ddea49229c8a78465ae (context), pc124-cao-2005-12-22-working-time/p-1f79b9ef684a895991786326 (cited), pc124-cao-2005-12-22-working-time/p-0267d4f6bffa953ca58ff160 (cited), pc124-cao-2005-12-22-working-time/p-e8b398d1d3b6873df952c511 (cited), pc124-cao-2005-12-22-working-time/p-7f1539fb58d4fa60da3219b3 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32","kind":"obligation","title":"PC 124 working-time CAO 2005 arts. 31-33: 10-hour-day regime — 40-hour average kept by shorter schedules and/or one paid rest day per 8 extra hours on a normal working day","actor":{"text":"Employer applying the PC 124 sector 10-hours-a-day regime.","evidenceIds":["e1","e3"]},"action":{"text":"Keeps the 40-hour weekly average by schedules shorter than 40 hours and/or full paid rest days; where rest days are used, one rest day per 8 extra hours, granted as soon as bad-weather days or a period of lack of work occur that would otherwise have justified temporary unemployment.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"The rest day must coincide with a day on which the worker would normally have worked.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"Full rest days at other times only if the 65-hour internal limit (art. 26bis Labour Act) is reached or the qualifying days are insufficient before the end of the 12-month period (art. 32 § 3, context).","evidenceIds":["e12"]}],"timing":[{"text":"Within the 12-month period of art. 48; CAO in force 1 January 2006.","evidenceIds":["e6","e13"]}],"quantities":[{"text":"One rest day per 8 extra hours.","evidenceIds":["e5"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Arts. 31 and 32 § 3 are context passages. Art. 34 keeps the 130-hour internal limit of the CAO of 29 September 2005 (not read); that CAO was repealed from 1 January 2014 by art. 14, § 3, of the archived CAO of 12 June 2014, which sets its own art. 26bis limits, so the reference in art. 34 is outdated. The 65 hours is the wording of this 2005 agreement: the current text of art. 26bis of the Labour Act in the saved copy (source labour-act-1971) sets the internal limit of § 1bis at 143 hours since 1 February 2017 and keeps 65 hours only in § 3 for the cases of arts. 25 and 26 § 2, so which limit applies to this regime today was not checked."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-50003317ddbf674965c9323d","quote":"• door het invoeren van uurregelingen met een"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-50003317ddbf674965c9323d","quote":"• en/of door de toekenning van betaalde volledi-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"§ 2. Wanneer de in artikel 8 vastgestelde wekelijk-"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"rustdagen, gebeurt de compensatie naar rato van"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"één rustdag per acht gepresteerde bijkomende"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"den, bedoeld in artikel 48, zodra:"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"één of meerdere dagen slecht weer voor-"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"zich een période van gebrek aan werk"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e8b398d1d3b6873df952c511","quote":"Artikel 33. De bij artikel 32, §2 bedoelde inhaalrust"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e8b398d1d3b6873df952c511","quote":"moet samenvallen met een dag waarop de"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e8b398d1d3b6873df952c511","quote":"arbeider normaal zou hebben gewerkt indien deze"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-0267d4f6bffa953ca58ff160","quote":"• de interne limiet van 65 uren, bedoeld in artikel"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"relationships":[{"type":"MERGED_FROM","target":"lk-b56a2de0-16ba-4801-89d3-55f963a84f4c","evidenceIds":["e1","e2","e3","e4","e5"],"note":"The duplicate stated that the 40-hour week of art. 8 is kept by shorter schedules and/or full paid rest days (arts. 31 to 33) from the FPS Employment posting sheets (guidance); this record states it from the deposited agreement, with the rest-day rules and the 12-month period. The 10 hours a week and 2 hours a day regime of the duplicate is in lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e14"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 31, Art. 8, Art. 33, Art. 58."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356

- inputSha256: `367cecde0be51fc613e91d6c249712800a09ae89e3366b3efe0b6a2125ec8c1d`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-491c64f5ab751b917871e70c (context), pc124-cao-2005-12-22-working-time/p-a20fc9ad7ae77bdaffa6e630 (cited), pc124-cao-2005-12-22-working-time/p-80a71aaa840cbd68dfb3dad1 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356","kind":"obligation","title":"PC 124 working-time CAO 2005 art. 36: workers in the flexible-week or 10-hour regime must have an open-ended or clearly-defined-work contract","actor":{"text":"Employer applying the sector flexible week (chapter 4, section 2) or the 10-hours-a-day regime (chapter 5).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Workers concerned by these regimes must be employed under a contract of indefinite duration or a contract for clearly defined work.","evidenceIds":["e3","e4","e5","e6"]},"conditions":[{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"CAO in force 1 January 2006.","evidenceIds":["e7"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Read literally, fixed-term contract workers may not be included in these regimes; consequences of breach are not stated. Art. 37 (guaranteed wage on incapacity equal to one fifth of the weekly wage) is a context passage not covered.","LR5 improvement 2026-12-11: added the scope of art. 5 (passage p-4cbccd595557cf3aa1728443, context): the provisions of the agreement apply only to the art. 1 workers employed full-time. Art. 5 covers all provisions of the agreement and is not changed by the archived amending agreements of 8 October 2009, 12 June 2014 and 26 June 2023.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That decree is not archived and was not read, so binding force beyond the signatory organisations and their members remains unverified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"Artikel 36. De arbeiders die betrokken zijn bij de"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"toepassing van een in hoofdstuk 4, afdeling 2, of"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"hoofdstuk 5 bedoelde arbeidsregeling, moeten"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"worden tewerkgesteld met een arbeidsovereen-"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"komst voor onbepaalde tijd of een arbeidsovereen-"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"komst voor een duidelijk omschreven werk."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 36, Art. 58, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-78b32839-97d6-4c50-be07-5c8e21325ea1

- inputSha256: `6d03c755bc7f21e1821f3be354223fb1cb7f2280a3631e0acfee2400f2aca315`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-b86231c5b42aec4efa9d70cb (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (cited), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78b32839-97d6-4c50-be07-5c8e21325ea1","kind":"obligation","title":"PC 124 working-time CAO 2005 art. 38: the undertaking maintains its employment level while applying the flexible-week or 10-hour regime","actor":{"text":"PC 124 undertaking applying the sector flexible week or the 10-hours-a-day regime.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must undertake to maintain the level of employment in the undertaking during the application period.","evidenceIds":["e4","e5","e6"]},"timing":[{"text":"During the application period; CAO in force 1 January 2006.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","\"Employment level\" (tewerkstellingspeil) is not defined in the passage, nor the reference date or sanction; the model adhesion forms repeat this commitment."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"Artikel 38. Tijdens de toepassing van een in"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"arbeidsregeling, moet de in artikel 1 bedoelde on-"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"dememing zich ertoe verbinden het tewerkstel-"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"lingspeil in de onderneming te behouden geduren-"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"de de toepassingsperiode."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 38, Art. 58."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d445b94b-bfe1-4c69-9563-b626e44319d0

- inputSha256: `cb322a589dfb9395ce39fcc75a279e6ad5c904cefb2fed2f446bef23c770470c`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (cited), pc124-cao-2005-12-22-working-time/p-084acffcfe1b269ad170f585 (cited), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (cited), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (context), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-7f91a79682ca0a0caf4dd2b9 (context), pc124-cao-2005-12-22-working-time/p-92827e4fef6b1243f03a6eb6 (cited), pc124-cao-2005-12-22-working-time/p-829c3af4cb3e2e90fe57dde8 (context), pc124-cao-2005-12-22-working-time/p-6659d7a48c2b2e4415c92d90 (context), pc124-cao-2005-12-22-working-time/p-8d43180c1e291ba7b813dab0 (cited), pc124-cao-2005-12-22-working-time/p-0a89fd782f07537666431001 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d445b94b-bfe1-4c69-9563-b626e44319d0","kind":"obligation","title":"PC 124 working-time CAO 2005 art. 40: adhesion form — \"toetredingsakte\" for undertakings without union delegation and under 50 RSZ-declared workers, otherwise a collective adhesion agreement","actor":{"text":"Employer joining a PC 124 sector flexible working regime (flexible week or 10 hours a day).","evidenceIds":["e10"]},"action":{"text":"Uses the \"toetredingsakte\" (adhesion act) form if the undertaking has no union delegation and employed fewer than 50 workers declared to RSZ on 30 June of the year before adhesion; other undertakings use the \"collectieve toetredingsovereenkomst\" (collective adhesion agreement).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e12","e13","e14"]},"conditions":[{"text":"The employer attaches a document with the various schedules that may be applied under the sector regime (art. 40 § 4, context).","evidenceIds":["e9"]}],"timing":[{"text":"Headcount measured on 30 June of the year preceding adhesion; CAO in force 1 January 2006.","evidenceIds":["e2","e11"]}],"quantities":[{"text":"Fewer than 50 RSZ-declared workers.","evidenceIds":["e3","e4","e13"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Arts. 40 §§ 1, 3, 4 are context passages. The model forms in the annex count both manual workers and white-collar staff (\"arbeiders en bedienden\") in the 50 threshold. Evidence e12-e14 quotes the French-language model adhesion act(s) annexed to the CAO (single-column pages), not the Dutch column."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"§ 2. De ondernemingen die geen vakbondsafvaar-"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"diging hebben en op 30 juni van het aan de toetre-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"ding voorafgaande jaar minder dan 50 aan de"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"R.S.Z. aangegeven werknemers tewerkstellen,"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"gebruiken het ad hoc-toetredingsformulier met het"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"opschrift \"toetredingsakte\""},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b0d2593af847ed46c9083ad6","quote":"§ 3. De andere ondernemingen gebruiken het ad"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b0d2593af847ed46c9083ad6","quote":"tieve toetredingsovereenkomst\""},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d5ababe5f83bce3283636483","quote":"formulier een document dat de verschillende uur-"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-15d624a7b82bc7bb327799d3","quote":"regeling toetreedt gebruikt, afhankelijk van het"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-92827e4fef6b1243f03a6eb6","quote":"Ce modèle d'acte d'adhésion ne peut être utilisé que par les entreprises de construction n'ayant pas de"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-92827e4fef6b1243f03a6eb6","quote":"délégation syndicale et occupant moins de 50 travailleurs au 30 juin de l'année qui précède celle de l'adhésion."},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8d43180c1e291ba7b813dab0","quote":"Ce modèle d'acte d'adhésion ne peut être utilisé que par les entreprises de construction n'ayant pas de"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 40, Art. 58, Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99

- inputSha256: `c08abb1e3b525d259509503b72f2e30ae7cb9953e7b40326fe3b87490b7ff4ae`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-01ba7b6a12d3087cc7c7d0ba (cited), pc124-cao-2005-12-22-working-time/p-c53ebad1717a1858902885b9 (cited), pc124-cao-2005-12-22-working-time/p-b911134c2289928506339b79 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (cited), pc124-cao-2005-12-22-working-time/p-3209e39e5276e8fa2f40dc0f (context), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-084acffcfe1b269ad170f585 (cited), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99","kind":"obligation","title":"PC 124 working-time CAO 2005 art. 42 § 2: 8-day observations register for workers and possible anonymous remarks to the Social Laws Inspection","actor":{"text":"Employer of an undertaking using the \"toetredingsakte\" (acte d'adhésion) route: no union delegation and fewer than 50 workers declared to the RSZ/ONSS on 30 June of the year before the adhesion (art. 40 § 2).","evidenceIds":["e13","e14","e15","e16","e11","e9"]},"action":{"text":"After handing each worker a copy of the completed adhesion act, keeps for 8 days a register in which workers can record observations; during those 8 days a worker or representative may also send observations to the district head of the Social Laws Inspection, and the worker's name may not be disclosed.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"timing":[{"text":"8 days from the handing-over; afterwards the employer signs and dates the act and sends it with the register to the chair of the joint committee (art. 42 § 3, context).","evidenceIds":["e1","e5","e10"]},{"text":"CAO in force 1 January 2006.","evidenceIds":["e12"]}],"quantities":[{"text":"8 days.","evidenceIds":["e1"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Arts. 42 §§ 1 and 3 are context passages. The inspection service name has since changed (now the FPS Employment control services); not verified.","LR5 improvement 2026-12-11: the actor now cites art. 40 § 2 (passage p-084acffcfe1b269ad170f585) and states its 30 June reference date for the RSZ/ONSS headcount.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That decree is not archived and was not read, so binding force beyond the signatory organisations and their members remains unverified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"§ 2. Gedurende 8 dagen vanaf de bij Hd 1 bedoel-"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"de overhandiging, houdt de werkgever een register"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"ter beschikking van de arbeiders waarin ze hun"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"opmerkingen kunnen optekenen."},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"Gedurende deze termijn van 8 dagen kan de ar-"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"opmerkingen meedelen aan het districtshoofd van"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"de Inspectie der Sociale Wetten van de plaats"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"de arbeider mag niet meegedeeld of ruchtbaar"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-01ba7b6a12d3087cc7c7d0ba","quote":"elke arbeider een kopie van de behoorlijk ingevul-"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b911134c2289928506339b79","quote":"• tekent en dagtekent de werkgever de toetre-"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c773676840b4835506e28fe","quote":"Artikel 42. § 1. In de ondernemingen bedoeld bij"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"§ 2. De ondernemingen die geen vakbondsafvaar-"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"ding voorafgaande jaar minder dan 50 aan de"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"syndicale et qui occupent moins de 50 travailleurs,"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"déclarés à l'O.N.S.S. au 30 juin de l'année qui"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e17"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 40, Art. 42, Art. 58."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09

- inputSha256: `4288a9de041d5f1fef4e1312cfc7dc43b3c5acb714f2f2017e78a1ff93854b86`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (context), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (cited), pc124-cao-2005-12-22-working-time/p-a3dc2c4bcb7313d4faed831d (context), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (context), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (cited), pc124-cao-2005-12-22-working-time/p-13557efdf521117ee6a05f38 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09","kind":"deadline","title":"PC 124 working-time CAO 2005 arts. 45-46: restricted committee decides within 6 (+2) weeks; employer informed within 8 days; silence means approval","actor":{"text":"Employer that submitted an adhesion act or collective adhesion agreement to the PC 124 restricted committee; the chair of the joint committee.","evidenceIds":["e1","e6"]},"action":{"text":"The chair informs the employer of the restricted committee's decision within 8 days. Without a decision within the art. 45 period the adhesion is deemed approved; after a reasoned refusal within that period it cannot be regarded as made under this CAO.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"timing":[{"text":"The committee decides unanimously within six weeks from receipt of the complete file by the chair, extendable by two weeks on a member's reasoned request (art. 45, context).","evidenceIds":["e10","e11","e12"]},{"text":"CAO in force 1 January 2006.","evidenceIds":["e13"]}],"quantities":[{"text":"8 days; 6 weeks, plus 2 weeks if extended.","evidenceIds":["e2","e11","e12"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Art. 45 (e10-e12) is a context passage; the CAO of 12 June 2014 does not amend arts. 45-46: its own arts. 10-11 set an identically worded approval procedure (six weeks, plus two; notice within 8 days; silence means approval) for adhesions under that 2014 CAO (raising the art. 26bis limits), before the same restricted committee of art. 44 of the 2005 CAO. Flie should treat a sector regime as applicable only from the date the company records, not infer approval."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"Artikel 46. De Voorzitter van het Paritair comité"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"brengt de werkgever binnen 8 dagen op de hoogte"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"van de beslissing van het beperkt comité."},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"Indien binnen de in artikel 45 bedoelde termijn"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"geen beslissing wordt genomen, wordt de toetre-"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"dingsovereenkomst of -akte als goedgekeurd be-"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"In geval van een gemotiveerde weigering tôt goed-"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"kan de toetredingsovereenkomst of -akte niet wor-"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"den beschouwd als opgesteld in uitvoering van"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"van de aanwezige leden, binnen een termijn van"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"zes weken vanaf de datum waarop de Voorzitter"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"zes weken met twee weken worden verlengd. De"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e14"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 46, Art. 45, Art. 58."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232

- inputSha256: `f81d8517e4f4016cb453b19dd8a63892c729371f8aa4d4cba6537015ad7fcbf7`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-e5361f062f926b56d3ab0dac (context), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (cited), pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (context), pc124-cao-2005-12-22-working-time/p-d6902bd5b1d8886d91a09b4d (context), pc124-cao-2005-12-22-working-time/p-dbcdc2276a50940e23cfc77b (cited), pc124-cao-2005-12-22-working-time/p-1cb175964a2c8a4ba378d5e7 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232","kind":"definition","title":"PC 124 working-time CAO 2005 art. 48: 40-hour average over an uninterrupted 12-month period, by default 1 April to 31 March","actor":{"text":"Employer applying a PC 124 sector flexible regime (chapter 6 common provisions).","evidenceIds":["e8"]},"action":{"text":"The average weekly working time of 40 hours must be respected over an uninterrupted period of 12 months, whose start and end the employer sets in its adhesion (application) act; failing that, the period runs from 1 April to 31 March of the following year.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"Default reference period 1 April - 31 March; CAO in force 1 January 2006.","evidenceIds":["e6","e7","e9"]}],"quantities":[{"text":"40 hours average over 12 months.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Evidence e8 (art. 52, monthly performance statement for workers in a flexible regime) is a context passage outside the package; art. 52 itself (identity, extra hours worked, recovered and balance, rest-day dates and reasons) is relevant to Flie but belongs to another batch and is not proposed here.","LR5 improvement 2026-12-11: added the scope of art. 5 (passage p-4cbccd595557cf3aa1728443, context): the provisions of the agreement apply only to the art. 1 workers employed full-time. Art. 5 covers all provisions of the agreement and is not changed by the archived amending agreements of 8 October 2009, 12 June 2014 and 26 June 2023.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That decree is not archived and was not read, so binding force beyond the signatory organisations and their members remains unverified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"Artikel 48. De gemiddelde wekelijkse arbeidsduur"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"van 40 uur moet worden nageleefd over een"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"ononderbroken période van 12 maanden."},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"De werkgever bepaalt begin en einde van deze"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"période in zijn toepassingsakte; indien hij dit"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"nalaat, wordt de période vastgesteld van 1 april tôt"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"31 maart van het volgende jaar."},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-dbcdc2276a50940e23cfc77b","quote":"die valt onder de toepassing van een flexibele"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 48, Art. 52, Art. 58, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9408cb62-ece6-4817-b360-74149f2fa0da

- inputSha256: `94d4a79bc83e8853e5bf0277dc09075e0638514dfd9cd899737f308533e1e3c1`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-f0e8a44a011b49a422cf011f (context), fps-employment-posting-sheet-pc124-en/p-453e541c5ea228bed0a9d6d6 (cited), fps-employment-posting-sheet-pc124-en/p-583fee2be53e569af42e5c0c (cited), fps-employment-posting-sheet-pc124-en/p-f83f5e647cffb7f5041aec3d (cited), fps-employment-posting-sheet-pc124-en/p-dfd9a2b9f2ed8378dd703d34 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (cited), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (cited), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (cited), pc124-cao-2005-12-22-working-time/p-ea9a12fc8486400494fa0966 (context), pc124-cao-2005-12-22-working-time/p-849202d769a2bd0bd21c1405 (cited), fps-employment-posting-sheet-pc124-en/p-719be04aa876464aca2df40d (context), fps-employment-posting-sheet-pc124-en/p-aa030808effcd61b2fe65905 (cited), fps-employment-posting-sheet-pc124-en/p-fa00ea582478f59b5bb5fa7b (cited), pc124-cao-2005-12-22-working-time/p-dbcdc2276a50940e23cfc77b (context), pc124-cao-2005-12-22-working-time/p-1cb175964a2c8a4ba378d5e7 (cited), pc124-cao-2005-12-22-working-time/p-6a4a6acde2616fc0174c6872 (context), pc124-cao-2023-06-26-working-time-organisation/p-c5a96c0153c34f6189fde5f2 (context), pc124-cao-2023-06-26-working-time-organisation/p-85244ef82725765788e7f837 (cited), pc124-cao-2023-06-26-working-time-organisation/p-05855a55006c11c994b3134c (cited), pc124-cao-2014-09-11-student-saturday-work/p-c04d81409493c53a50f6ece7 (context), pc124-cao-2014-09-11-student-saturday-work/p-7501ccc4566278d7b99bb676 (cited), pc124-cao-2014-09-11-student-saturday-work/p-140dbe4cb05ef28e3466cd5e (context), pc124-cao-2009-10-08-working-time-amendment/p-cbb77b635638f7e296100605 (context), pc124-cao-2009-10-08-working-time-amendment/p-185983b95ce1a685f9468f56 (cited), pc124-cao-2009-10-08-working-time-amendment/p-dcbce402e73e173f235012f8 (cited), pc124-cao-2009-10-08-working-time-amendment/p-7c3d1b2fc7316ae46e927bf6 (cited), pc124-cao-2023-06-26-working-time-organisation/p-149e2b740d8f833b8d880bba (context), fps-employment-posting-sheet-pc124-en/p-d73ecbc01be3663b81e7fd2f (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (context), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2014-09-11-student-saturday-work/p-189c3f2443bd948b13928702 (context), pc124-cao-2014-09-11-student-saturday-work/p-737caa05983cc18140f14dab (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9408cb62-ece6-4817-b360-74149f2fa0da","kind":"definition","title":"PC 124 working-time organisation CLA (78810): applies to full-time manual workers; normal week of 40 hours over Monday to Friday with compulsory rest on Saturday and Sunday, subject to the derogations of arts. 53 (six-day spread), 53bis (students on Saturday) and 54 (Saturday work in building-materials trade) and to Saturday work of up to 96 hours a year under royal decree no. 213 art. 7 § 2","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-453e541c5ea228bed0a9d6d6","quote":"Art. 5. The provisions of this Agreement shall apply to blue collar workers who are full-time employed."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f83f5e647cffb7f5041aec3d","quote":"Art. 8. The normal working week is 40 hours and is spread over the first five days of the week with"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-583fee2be53e569af42e5c0c","quote":"Art. 6. In compliance with the applicable procedures, the employer may adapt the production time, the"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"travail est fixée à 40 heures et est répartie sur les"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"obligatoire le samedi et le dimanche."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-fae96c201b46df57eaa899fc","quote":"applicables, l'employeur peut adapter le temps de"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-849202d769a2bd0bd21c1405","quote":"1965 sur le règlement de travail."},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"délai d'avertissement est d'au moins 24 heures à"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-aa030808effcd61b2fe65905","quote":"Art. 53. The weekly working hours specified in Article 8 should be spread over the 6 days of the week"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"l'article 8 peut s'effectuer sur les six jours de la"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"• les travaux subissant l'influence des marées;"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"• les travaux qui, en raison de leur nature"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"spécialisées chargées de procéder à l'entretien"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"A défaut d'une délégation syndicale, la répartition"},{"id":"e16","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"\"Article 53bis. Par dérogation à l'article 4, 2° de la"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"étudiants le samedi. Cette occupation s'effectue"},{"id":"e18","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"d'en informer par écrit le Président de la"},{"id":"e19","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"\"Article 54. Avec l'accord de l'ouvrier et moyennant"},{"id":"e20","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"du samedi pour l'ouvrier au service de la clientèle ce"},{"id":"e21","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"jour dans les entreprises de négoce de matériaux de"},{"id":"e22","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"compensatoire d'une durée équivalente aux heures"},{"id":"e23","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-dcbce402e73e173f235012f8","quote":"le courant de la semaine suivante soit, par tranches"},{"id":"e24","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"aussi être dérogé au repos obligatoire du samedi"},{"id":"e25","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"l'exception de la livraison de béton prêt à"},{"id":"e26","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"minimaal het loon van categorie II ontvangen."},{"id":"e27","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fa00ea582478f59b5bb5fa7b","quote":"Art. 54. In agreement with the blue collar worker and by authorization of the Joint Bargaining"},{"id":"e28","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2"},{"id":"e29","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider."},{"id":"e30","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"De gevallen waarin op zaterdag kan gewerkt worden, zijn :"},{"id":"e31","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;"},{"id":"e32","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;"},{"id":"e33","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"de werken die om technische redenen niet combineerbaar zijn met andere activiteiten."},{"id":"e34","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging."},{"id":"e35","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag"},{"id":"e36","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever."},{"id":"e37","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"staan van het cliënteel op zaterdag en"},{"id":"e38","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"de la clientèle le samedi et qui sont occupés dans"},{"id":"e39","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"effectivement le samedi, doivent recevoir au"},{"id":"e40","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet\n2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des"},{"id":"e41","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e42","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le\nseptember 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"},{"id":"e43","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"1 oktober 2009. Zij heeft dezelfde geldigheidsduur octobre 2009. Elle a une durée identique et des"},{"id":"e44","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>"}],"actor":{"text":"Employers of full-time PC 124 manual workers.","evidenceIds":["e1","e4"]},"action":{"text":"The working-time organisation CLA applies to full-time manual workers; the normal working week is 40 hours spread over the first five days of the week with compulsory rest on Saturday and Sunday.","evidenceIds":["e1","e2","e4","e5","e6"]},"exceptions":[{"text":"Art. 53: the 40-hour week may be spread over the six days of the week by agreement between the employer and the union delegation (without a union delegation, between the employer and the worker) for work influenced by the tides, work that by its nature is subject to interruptions of varying duration, and work by specialised teams maintaining and repairing company equipment.","evidenceIds":["e10","e11","e12","e13","e14","e15"]},{"text":"Art. 53bis (inserted by CLA 123050 and replaced by CLA 181723 from 1 July 2023): by derogation from art. 4, 2° of the Act of 6 April 1960, students may be employed on Saturday under the rules on student employment; a separate CLA (11 September 2014) sets the procedure, including written notice to the chairman of Joint Committee 124.","evidenceIds":["e16","e17","e18"]},{"text":"Art. 54 (as replaced by CLA 96322 from 1 October 2009 and supplemented by CLA 181723): with the worker's agreement and the Joint Committee's authorisation, compulsory Saturday rest may be derogated from for a worker serving customers that day in a building-materials trading firm; the worker gets compensatory rest of equal duration, on a fixed day in the following week or in full days of 8 hours on a Monday. By specific authorisation the same applies to Saturday delivery of building materials (not ready-mixed concrete); workers who serve customers on Saturday and are employed in firms that actually deliver on Saturday get at least the category II wage.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e27","e37","e38","e39"]},{"text":"Art. 6-7: in compliance with the applicable procedures the employer may adapt production time, working time and schedules to fluctuations in activity; schedule changes are made under the Act of 8 April 1965 on work rules, with a notice period stated in the work rules of at least 24 hours save exceptional situations.","evidenceIds":["e3","e7","e8","e9"]},{"text":"Royal decree no. 213 of 26 September 1983, art. 7 § 2 (legislation outside this CLA): by derogation from the Saturday-work ban of art. 4, 2° of the Act of 6 April 1960, work may be done on Saturday in PC 124 firms for 96 hours per calendar year per manual worker, only for work that cannot be done at any other time, work where simultaneous construction and other activities at the same place create a risk to the safety or health of workers or third parties, and work that for technical reasons cannot be combined with other activities. It needs the agreement of the majority of the union delegation (without a delegation, a protocol of accession), carries a 50% wage supplement per Saturday hour, and is always voluntary, recorded in a written agreement signed by worker and employer at the latest when the work starts. The full rule, including compensatory rest and the accession procedure, is recorded in lk-de12268b-a577-454e-9707-0dfe146fd270.","evidenceIds":["e28","e29","e30","e31","e32","e33","e34","e35","e36"]}],"limitations":["Research package rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-583fee2be53e569af42e5c0c, p-f83f5e647cffb7f5041aec3d.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Working-time organisation CLA of 22 December 2005 (78810), amended by CLAs of 8 October 2009 (96322) and 26 June 2023 (181723), as summarised on the sheet.","The 38-hour annual average (via rest days) is covered by lk-68bff9be-2200-4e42-b2a7-06fc1e98d246 (batch P1-035, FR); the EN statement in p-7a8c3d24f71275b4942f1c09 says the same and is not repeated. EN p-f83f5e647cffb7f5041aec3d and p-583fee2be53e569af42e5c0c are context.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-11: the deposited CLA of 22 December 2005 (78810/CO/124, pc124-cao-2005-12-22-working-time) is now cited for arts. 5, 6, 7 and 8, with the derogations of arts. 53, 53bis and 54 from the deposited amending CLAs of 8 October 2009 (96322, pc124-cao-2009-10-08-working-time-amendment) and 26 June 2023 (181723, pc124-cao-2023-06-26-working-time-organisation) and the student CLA of 11 September 2014 (123592, pc124-cao-2014-09-11-student-saturday-work). Two independent reviews (package lp-f81bf31a3c3471a1617eaa29) found the Saturday-rest statement without these derogations would flag lawful work. The art. 6 permission, formerly listed as a condition, is now recorded with art. 7 as an adjustment the CLA allows. The other regimes of the same CLA change the daily or weekly hours, not the Saturday rest: 9 hours a day under royal decree no. 213 art. 7 (art. 9), the sectoral flexible week (arts. 13-28, lk-b18f1288-1abf-4994-9411-b8616a268719, lk-dc71afc9-dcf8-4124-b83e-682be982db41), the 10-hour day (arts. 29-35, lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12). Art. 54 and art. 53bis are also recorded in lk-beeeaf8e-832c-4e0d-afe2-508c519f9396, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0 and lk-fa755712-94ea-4aa6-a70c-e3400a200bcf. The royal decree of 24 September 2006 declaring CLA 78810 generally binding was not read.","LR5 improvement 2026-12-11 (second, package lp-59074c0295acc0f843683f16): added the Saturday-work derogation of royal decree no. 213 art. 7 § 2 (archived Justel consolidated text, royal-decree-213-1983 p-20dca576856104e5d0c74265; 96 hours per the Justel note of the Act of 23 April 2015 art. 18, in force 27 April 2015) as an exception, and corrected art. 54: the category II wage is for workers who serve customers on Saturday in firms that actually deliver on Saturday, not for all workers of those firms. The earlier limitation that the other regimes change only daily or weekly hours holds for the CLA's own chapters (art. 9 implements art. 7 of the decree for the 9-hour day) but not for art. 7 § 2 of the decree, which permits Saturday work directly. No graph edge is added here: the exception record lk-de12268b-a577-454e-9707-0dfe146fd270 would carry an EXCEPTION_TO edge to this record, and that record is outside this package."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e40","e41","e42","e43","e44"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 4, Art. 5, Art. 8, Art. 6, Art. 7, Art. 53, Art. 3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e9907407-788a-417b-97f1-497f36eb6fc8

- inputSha256: `3103dee4293b7b36b9db6dbf6c7bc90cb27f53f58018583d4e6b249d2b2e2d3d`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (cited), pc124-cao-2005-12-22-working-time/p-5c90e93e41e1fa77bf18743b (cited), pc124-cao-2005-12-22-working-time/p-e5d66ea11cd43200b45c0dd7 (context), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9907407-788a-417b-97f1-497f36eb6fc8","kind":"deadline","title":"PC 124 working-time CAO 2005 art. 50: unrecovered extra hours paid at the latest on the first pay day after the contract ends","actor":{"text":"Employer of a worker under a PC 124 sector flexible regime whose contract ends with a balance of extra hours.","evidenceIds":["e1","e2","e7"]},"action":{"text":"If compensatory rest cannot be granted before the end of the employment contract, the wage for the extra hours must be paid at the latest on the first pay day after the contract ends.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Normally (art. 49, context) the extra hours of the weekly credit are paid at the normal hourly rate when the full rest days are granted.","evidenceIds":["e7","e8","e9"]},{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"At the latest the first pay day after the end date of the contract; CAO in force 1 January 2006.","evidenceIds":["e4","e5","e6","e10"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Art. 49 (e7-e9) is a context passage. Whether the payment is at the normal rate or with an overtime premium at contract end is not stated in art. 50; art. 49 suggests the normal rate.","LR5 improvement 2026-12-11: added the scope of art. 5 (passage p-4cbccd595557cf3aa1728443, context): the provisions of the agreement apply only to the art. 1 workers employed full-time. Art. 5 covers all provisions of the agreement and is not changed by the archived amending agreements of 8 October 2009, 12 June 2014 and 26 June 2023.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That decree is not archived and was not read, so binding force beyond the signatory organisations and their members remains unverified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"Artikel 50. Indien de inhaalrust niet kan worden"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"toegekend vôôr het einde van de arbeids-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"overeenkomst moet het loon voor de bijkomende"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"uren worden betaald, uiterlijk op de eerste"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"betaaldag die volgt op de datum waarop de"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"arbeidsovereenkomst eindigt."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"16 of bij artikel 30 bedoelde weekkrediet worden"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"betaald aan het normale tarief van het uurloon van"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"op het ogenblik dat de in artikel 17 of 32, § 2 en 3"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e14"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 49, Art. 58, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ec2e9579-63cc-4886-8a11-073f70136469

- inputSha256: `54d70324a777a9fbfe72cc89f7c41232699be09e0a791fcb73d767f65fbec133`
- dependencyDigests: `{"lk-9408cb62-ece6-4817-b360-74149f2fa0da": "94d4a79bc83e8853e5bf0277dc09075e0638514dfd9cd899737f308533e1e3c1"}`
- passages: pc124-cao-2005-12-22-working-time/p-dbcdc2276a50940e23cfc77b (context), pc124-cao-2005-12-22-working-time/p-1cb175964a2c8a4ba378d5e7 (cited), pc124-cao-2005-12-22-working-time/p-6a4a6acde2616fc0174c6872 (context), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (context), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (cited), pc124-cao-2005-12-22-working-time/p-ea9a12fc8486400494fa0966 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), fps-employment-posting-sheet-pc124-en/p-719be04aa876464aca2df40d (context), fps-employment-posting-sheet-pc124-en/p-aa030808effcd61b2fe65905 (cited), fps-employment-posting-sheet-pc124-en/p-fa00ea582478f59b5bb5fa7b (context), fps-employment-posting-sheet-pc124-fr/p-6c8862c65affe5fb580432f6 (context), fps-employment-posting-sheet-pc124-fr/p-3cd47dc5842fea1640a2a858 (cited), fps-employment-posting-sheet-pc124-fr/p-9f7d8f191112eff5ba181e25 (context), fps-employment-posting-sheet-pc124-nl/p-fca7f5044707bba726897207 (context), fps-employment-posting-sheet-pc124-nl/p-b0bf13452eb16c89cd3e5949 (cited), fps-employment-posting-sheet-pc124-nl/p-9e1ab71150f28394ffd07f08 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec2e9579-63cc-4886-8a11-073f70136469","kind":"exception","title":"PC 124 working-time CAO 2005 art. 53: the 40-hour week of art. 8 may be spread over six days, by agreement with the union delegation (or, without one, with the worker), for tide-dependent work, work with interruptions of varying duration and maintenance teams for company equipment","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"Artikel 53. De in artikel 8 bedoelde wekelijkse"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"arbeidsduur mag worden gespreid over de zes"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"dagen van de week volgens een akkoord tussen"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"de werkgever en de vakbondsafvaardiging in de"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"• werken die worden beïnvloed door de getijden;"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"• les travaux qui, en raison de leur nature"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"particulière, subissent des interruptions de"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"spécialisées chargées de procéder à l'entretien"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"et à la réparation du matériel d'entreprise."},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"Bij ontstentenis van een vakbondsafvaardiging kan"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"de spreiding bedoeld in lid 1 gebeuren volgens een"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"akkoord tussen de werkgever en de arbeider."},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"l'article 8 peut s'effectuer sur les six jours de la"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"• les travaux subissant l'influence des marées;"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"entre l'employeur et l'ouvrier."},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"Artikel 8. De normale wekelijkse arbeidsduur is"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"vastgesteld op 40 uren en is verdeeld over de"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"op zaterdag en op zondag."},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"gesloten voor een onbepaalde tijd."},{"id":"e22","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-aa030808effcd61b2fe65905","quote":"Art. 53. The weekly working hours specified in Article 8 should be spread over the 6 days of the week"},{"id":"e23","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-aa030808effcd61b2fe65905","quote":"• Work undergoing the influence of the tides;"},{"id":"e24","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-aa030808effcd61b2fe65905","quote":"In the absence of a Trade Union delegation, the spreading referred to in paragraph 1 shall be done"},{"id":"e25","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-3cd47dc5842fea1640a2a858","quote":"Art. 53. La répartition de la durée hebdomadaire des prestations de travail visée à l'article 8 peut"},{"id":"e26","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-b0bf13452eb16c89cd3e5949","quote":"Art. 53.De in artikel 8 bedoelde wekelijkse arbeidsduur mag worden gespreid over de 6 dagen van de"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"actor":{"text":"Employer within Joint Committee 124 for its full-time manual workers doing one of the listed kinds of work, together with the union delegation or, where there is none, the worker concerned.","evidenceIds":["e3","e4","e10","e12","e19"]},"action":{"text":"May spread the weekly working time of art. 8 (40 hours over the first five days of the week, with compulsory rest on Saturday and Sunday) over the six days of the week, by agreement between the employer and the union delegation; this is a possibility ('mag worden gespreid', 'peut s'effectuer'), not a duty.","evidenceIds":["e1","e2","e3","e4","e13","e16","e17","e18","e22","e25","e26"]},"conditions":[{"text":"Only in the following cases: works influenced by the tides; works that, by their particular nature, are subject to interruptions of varying duration; works carried out by specialised teams for the maintenance and repair of company equipment (art. 53, first paragraph).","evidenceIds":["e5","e6","e7","e8","e9","e14","e23"]},{"text":"Agreement between the employer and the union delegation; in the absence of a union delegation, the spreading is done by agreement between the employer and the worker (art. 53, second paragraph).","evidenceIds":["e3","e4","e10","e11","e12","e15","e24"]},{"text":"The CAO applies to the workers referred to in its art. 1 who are employed full-time (art. 5).","evidenceIds":["e19"]}],"timing":[{"text":"The CAO of 22 December 2005 entered into force on 1 January 2006 and is concluded for an indefinite period (art. 58).","evidenceIds":["e20","e21"]}],"quantities":[{"text":"Six days of the week instead of the first five; the weekly working time spread is the 40 hours of art. 8.","evidenceIds":["e2","e13","e17"]}],"limitations":["Split on 11 December 2026 from lk-e11cb0c4-2797-40af-99f6-90beb350cc67, which joined art. 53 with the Saturday-work derogation of art. 54. Art. 54 (as replaced on 8 October 2009 and completed on 26 June 2023) is stated in lk-beeeaf8e-832c-4e0d-afe2-508c519f9396 and lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0 and is not repeated here.","Primary source: the deposited bilingual PC 124 collective agreement of 22 December 2005 on the organisation of working time (78810/CO/124, source pc124-cao-2005-12-22-working-time, art. 53, passage p-1cb175964a2c8a4ba378d5e7). The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of one extracted line. The FPS Employment posting sheets for joint committee 124 (EN, FR, NL; guidance, not law) are cited as secondary evidence only. The English sheet says the hours 'should be spread', which is a translation error: the agreement and the French and Dutch sheets say 'mag worden gespreid' / 'peut s'effectuer' (may be spread).","No later amendment of art. 53 was found in the archived PC 124 working-time agreements of 8 October 2009 (replaces art. 54), 12 June 2014 (inserts art. 53bis), 11 September 2014 (implements art. 53bis) and 26 June 2023 (amends art. 53bis, completes art. 54) (search of 11 December 2026); whether the 2005 agreement has been terminated was not verified.","A sectoral collective agreement is not legislation. The archived FPS Employment posting sheet (guidance) reports the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006) declaring this agreement generally binding; that decree is not archived and was not read, so the date from which art. 53 binds employers that are not members of a signatory organisation is not verified here (see the general rules of arts. 19, 26 and 32 of the Act of 5 December 1968, source collective-agreements-act-1968).","Interplay not resolved: the Act of 6 April 1960 on the execution of construction works (source construction-works-act-1960) forbids the works it covers on Saturdays (art. 4, 2°, p-986609faabbe7913c762783c) and keeps derogations in the laws and decrees on working time and rest days, with notice to the Minister unless the regime is in the work rules (art. 5, p-fe1d1ca5e81626ec3fc990c0). Art. 53, unlike art. 53bis of the same agreement, does not refer to that Act. Whether a six-day spread under art. 53 lets works covered by the 1960 Act be carried out on a Saturday, and under which notice or work-rules requirement, is not stated in the texts read and stays unknown.","Not stated in the text: the form of the agreement with the union delegation or the worker, whether it must be written or in the work rules, how the 40 hours are divided over the six days, and any Saturday wage supplement. Art. 53 does not itself fix a daily limit.","Flie records hours and schedules only; it approves no regime and computes no pay. Research proposition, not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-11: created as the atomic art. 53 successor of lk-e11cb0c4-2797-40af-99f6-90beb350cc67 (package lp-859b96d9a38bf9765cb9e049, ATOMICITY and AUTHORITY findings of both reviews); the deposited agreement is now the primary evidence, with the original's posting-sheet evidence kept as secondary."],"relationships":[{"type":"SUPERSEDES","target":"lk-e11cb0c4-2797-40af-99f6-90beb350cc67","evidenceIds":["e1","e2","e22","e25","e26"],"note":"Atomic successor for the art. 53 part of the compound original (its evidence e1-e3, e7, e8, from the same article); the art. 54 part is already stated in lk-beeeaf8e-832c-4e0d-afe2-508c519f9396 and lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0."},{"type":"EXCEPTION_TO","target":"lk-9408cb62-ece6-4817-b360-74149f2fa0da","evidenceIds":["e1","e2","e16","e17","e18"],"note":"Art. 53 lets 'de in artikel 8 bedoelde wekelijkse arbeidsduur' be spread over six days; the target states art. 8 (40 hours over the first five days, Saturday and Sunday rest)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e27"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 53, Art. 8, Art. 5, Art. 58."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d

- inputSha256: `99b58ae7e03bf65941e8db514d93a783a93d1fc3ff3b7d76215bce13b47dd7c8`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-849202d769a2bd0bd21c1405 (cited), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (cited), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (context), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time/p-54991d22ac6b49efed965e34 (context), pc124-cao-2005-12-22-working-time/p-85e1ff983ebe350eaf48ef56 (cited), pc124-cao-2005-12-22-working-time/p-bd1c4091ef3c8f16ee1e6d27 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d","kind":"obligation","title":"PC 124 working-time CAO 2005 art. 7 § 2: at least 24 hours' notice of a change of work schedule, stated in the work rules","actor":{"text":"Employer of a PC 124 undertaking changing the work schedules applied in the undertaking to full-time manual workers (CAO art. 5); part-time workers are outside this CAO rule.","evidenceIds":["e8","e7","e10"]},"action":{"text":"Must include the notice period for a change of work schedule in the work rules (arbeidsreglement); the notice period is at least 24 hours in advance.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Schedule changes otherwise follow the Work Rules Act of 8 April 1965, subject to the CAO's specific provisions (art. 7 § 1, context).","evidenceIds":["e7"]}],"exceptions":[{"text":"Exceptional situations (uitzonderlijke situaties), not defined in the passage.","evidenceIds":["e4"]}],"timing":[{"text":"Notice at least 24 hours before the change; CAO in force 1 January 2006.","evidenceIds":["e5","e6","e9"]}],"quantities":[{"text":"24 hours.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Art. 7 § 1 (e7) is a context passage. For a worker screen this supports, at most, an office-side warning when a published schedule is changed less than 24 hours ahead; the company decides what is exceptional.","LR5 improvement 2026-12-11: scope. Art. 5 of the CAO (e10) makes its provisions apply only to the art. 1 workers employed full time (\"werknemers die voltijds zijn tewerkgesteld\"); part-time workers fall outside this CAO rule.","LR5 improvement 2026-12-11: the archived FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-nl, guidance only, last changed 13 October 2026, section 4.4, passage p-1f1f4f0674cc2537d0a4b3e0) lists the CAO of 22 December 2005 (78810) with a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006) and the amending CAO of 26 June 2023 (181723) with a royal decree of 25 December 2023 (Gazette 23 January 2024). Those royal decrees are not archived and were not read, so general binding force of the CAO of 22 December 2005 stays unverified; the posting sheet is guidance, not proof."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"§ 2 De termijn voor de bekendmaking in geval van"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"wijziging van uurregeling moet ook in het arbeids-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"reglement van de onderneming worden opgeno-"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"men. Behoudens uitzonderlijke situaties bedraagt"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"de termijn voor de bekendmaking ten minste 24"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"uren vooraf."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-849202d769a2bd0bd21c1405","quote":"gelingen van de onderneming doorgevoerd over-"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-85e1ff983ebe350eaf48ef56","quote":"van toepassing op de werkgevers en de arbeiders"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 1, Art. 58, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-beeeaf8e-832c-4e0d-afe2-508c519f9396

- inputSha256: `db978071a6f7c0abddb8d951fd942686e87f20f5f3c30cbe38949cb22895e592`
- dependencyDigests: `{}`
- passages: pc124-cao-2009-10-08-working-time-amendment/p-cbb77b635638f7e296100605 (context), pc124-cao-2009-10-08-working-time-amendment/p-185983b95ce1a685f9468f56 (cited), pc124-cao-2009-10-08-working-time-amendment/p-dcbce402e73e173f235012f8 (cited), pc124-cao-2009-10-08-working-time-amendment/p-7c3d1b2fc7316ae46e927bf6 (cited), pc124-cao-2023-06-26-working-time-organisation/p-85244ef82725765788e7f837 (context), pc124-cao-2023-06-26-working-time-organisation/p-05855a55006c11c994b3134c (cited), pc124-cao-2023-06-26-working-time-organisation/p-149e2b740d8f833b8d880bba (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-working-time-cao-binding-2010-06-13/p-23b8e09ba284f61f6ec9d16d (context), pc124-working-time-cao-binding-2010-06-13/p-322805a475836fc11b80d51f (cited), pc124-working-time-cao-binding-2010-06-13/p-737de68523fec37119a5d17e (context), pc124-working-time-cao-binding-2010-06-13/p-2031ebc62fea449af640983d (cited), pc124-working-time-cao-binding-2010-06-13/p-a835917f8a3f460e8d2d99c9 (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (context), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-beeeaf8e-832c-4e0d-afe2-508c519f9396","kind":"exception","title":"PC 124 working-time CAO 2005 art. 54 as replaced from 1 October 2009: Saturday customer service in building-materials trade with worker consent and Joint Committee authorisation; equal compensatory rest on a fixed day the next week or in 8-hour blocks as full days on a Monday","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"Artikel 3. Artikel 54 van de voormelde CAO van 22"},{"id":"e2","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"december 2005 wordt door volgende bepaling"},{"id":"e3","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"\"Artikel 54. In akkoord met de arbeider en mits"},{"id":"e4","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"machtiging van het Paritair Comité voor het"},{"id":"e5","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"Bouwbedrijf, mag er afgeweken worden van de"},{"id":"e6","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"verplichte rust op zaterdag voor de arbeider die die"},{"id":"e7","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"dag ten dienste staat van het cliënteel in de"},{"id":"e8","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"ondernemingen voor de handel in bouwmaterialen."},{"id":"e9","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"De aanvraag tôt machtiging moet worden ingediend"},{"id":"e10","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"bij de voorzitter van het Paritair Comité voor het"},{"id":"e11","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"Bouwbedrijf door toedoen van een werkgeversorga-"},{"id":"e12","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"heeft ondertekend of door de betrokken onderne-"},{"id":"e13","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"ming rechtstreeks bij middel van een bijzonder"},{"id":"e14","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"De werkman die op zaterdag wordt tewerkgesteld"},{"id":"e15","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"heeft recht op een inhaairust waarvan de duur gelijk"},{"id":"e16","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"is aan de op zaterdag gepresteerde uren. De"},{"id":"e17","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"inhaairust van gelijke duur wordt toegekend hetzij op"},{"id":"e18","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-dcbce402e73e173f235012f8","quote":"een vaste dag in de loop van de volgende week,"},{"id":"e19","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-dcbce402e73e173f235012f8","quote":"hetzij, per schijf van 8 uur, in voile dagen op een"},{"id":"e20","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-dcbce402e73e173f235012f8","quote":"maandag.\""},{"id":"e21","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"Artikel 4. Deze overeenkomst treedt in werking op"},{"id":"e22","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"1 oktober 2009. Zij heeft dezelfde geldigheidsduur"},{"id":"e23","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"en dezelfde opzeggingsmodaliteiten als de"},{"id":"e24","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"96322/CO/124) wordt aangevuld met het"},{"id":"e25","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"zaterdag voor levering van bouwmaterialen"},{"id":"e26","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"staan van het cliënteel, zoals bepaald in het 2e en"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"de bekendmaking ervan terugwerken."},{"id":"e30","sourceId":"pc124-working-time-cao-binding-2010-06-13","passageId":"p-322805a475836fc11b80d51f","quote":"Deze overeenkomst treedt in werking op 1 oktober 2009."},{"id":"e31","sourceId":"pc124-working-time-cao-binding-2010-06-13","passageId":"p-2031ebc62fea449af640983d","quote":"Inhoudstafel van 20 augustus 2010"},{"id":"e32","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"die effectief op zaterdag leveren,"},{"id":"e33","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"minimaal het loon van categorie II ontvangen."},{"id":"e34","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet\n2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des"},{"id":"e35","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"1 oktober 2009. Zij heeft dezelfde geldigheidsduur octobre 2009. Elle a une durée identique et des"},{"id":"e36","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"},{"id":"e37","sourceId":"pc124-working-time-cao-binding-2010-06-13","passageId":"p-322805a475836fc11b80d51f","quote":"Art. 4. Deze overeenkomst treedt in werking op 1 oktober 2009. Zij heeft dezelfde geldigheidsduur en dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt."}],"actor":{"text":"Undertaking trading in building materials within Joint Committee 124 and its manual worker who serves customers on Saturday.","evidenceIds":["e6","e7","e8"]},"action":{"text":"May derogate from the compulsory Saturday rest for that worker, in agreement with the worker and with authorisation of the Joint Committee for construction; the worker employed on Saturday is entitled to compensatory rest equal in duration to the hours worked on Saturday (art. 54 of the CAO of 22 December 2005 as replaced by art. 3 of the CAO of 8 October 2009).","evidenceIds":["e1","e2","e3","e4","e5","e6","e14","e15","e16"]},"conditions":[{"text":"Agreement of the worker and authorisation of the Joint Committee for construction (first paragraph).","evidenceIds":["e3","e4"]},{"text":"The request for authorisation is submitted to the chair of the Joint Committee, through an employers' organisation that signed the collective agreement or directly by the undertaking concerned, on a special form (second paragraph).","evidenceIds":["e9","e10","e11","e12","e13"]},{"text":"Context: since 1 July 2023 a further paragraph added by the CAO of 26 June 2023 allows, by specific authorisation under the same procedure and conditions (second and third paragraphs of this article), Saturday delivery of building materials; the same paragraph also requires that the workers serving customers on Saturday in the undertakings concerned (art. 1) that actually deliver on Saturday receive at least the category II wage. That wage floor therefore reaches workers of this proposition (those serving customers on Saturday) when their undertaking actually delivers on Saturday; see proposition lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0.","evidenceIds":["e24","e25","e26","e32","e33"]}],"timing":[{"text":"The compensatory rest of equal duration is granted either on a fixed day in the course of the following week or, per block of 8 hours, in full days on a Monday (third paragraph).","evidenceIds":["e17","e18","e19","e20"]},{"text":"The replacing agreement entered into force on 1 October 2009 and has the same period of validity and the same notice terms as the agreement it amends.","evidenceIds":["e21","e22","e23"]},{"text":"General binding effect: a decree declaring an agreement generally binding takes effect from the agreement's entry into force, but never more than one year before the decree's publication (Act of 5 December 1968 art. 32). The royal decree of 13 June 2010 was published on 20 August 2010 and the agreement entered into force on 1 October 2009, less than one year earlier, so the replaced art. 54 is generally binding from 1 October 2009.","evidenceIds":["e27","e28","e29","e30","e31"]}],"quantities":[{"text":"Compensatory rest equal to the hours worked on Saturday; the Monday option is counted per block of 8 hours.","evidenceIds":["e15","e16","e19"]}],"limitations":["Source is the deposited bilingual PC 124 collective agreement of 8 October 2009 (96322/CO/124, deposited 22 October 2009, registered 10 December 2009), which only replaces art. 54 of the CAO of 22 December 2005 on the organisation of working time (78810/CO/124, source pc124-cao-2005-12-22-working-time). The original 2005 wording is kept as a historical record in proposition lk-292aa63b-f3f3-44cf-910e-240daf39896e; compared with it, the first two paragraphs are the same in substance and the third paragraph adds the alternative of taking the compensatory rest per block of 8 hours as full days on a Monday.","A sectoral collective agreement is not legislation. The royal decree of 13 June 2010 declaring this agreement generally binding (Belgian Official Gazette 20 August 2010) is now archived with the agreement annexed (source pc124-working-time-cao-binding-2010-06-13); the annexed Dutch text of art. 54 matches the wording described here. The decree names no start date of its own, so art. 32 of the Act of 5 December 1968 on collective labour agreements (source collective-agreements-act-1968; proposition lk-3c96b801-afdb-44a2-b792-8c48a0704b56): a decree declaring an agreement generally binding takes effect from the date on which the agreement enters into force, but can never reach back more than one year before the decree's publication. Published on 20 August 2010 for an agreement in force on 1 October 2009, the decree therefore takes effect from 1 October 2009 (see timing). Before or without a decree, the organisations that concluded the agreement and their member employers are bound from the agreement's own entry into force (art. 19 of the Act), and other employers in the committee's remit only by the clauses on individual employment relations, unless a written clause in the individual contract departs from them, from fifteen days after the Gazette notice of deposit (art. 26; the notice dates are not archived). For the amended CAO of 22 December 2005 itself no binding royal decree is archived; the archived FPS Employment posting sheet for joint committee 124 (guidance, not law; section 4.4, Dutch version) reports the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006) for the CAO of 22 December 2005 (78810) and the royal decree of 25 December 2023 (Gazette of 23 January 2024) for the CAO of 26 June 2023 (181723); these references were not verified against the decrees.","The CAO of 26 June 2023 (181723/CO/124, source pc124-cao-2023-06-26-working-time-organisation, art. 5, in force 1 July 2023) supplements this article with a paragraph on Saturday delivery of building materials (ready-mixed concrete excepted) and a category II minimum wage; that paragraph is the subject of proposition lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0 and is cited here as context only. No later amendment of art. 54 was found in the repository (research date 8 December 2026); whether the 2005 CAO has been terminated was not verified.","Only for customer service in undertakings trading in building materials, not for construction sites in general. The form and the Joint Committee's decision practice were not read. How the 8-hour blocks are composed when the Saturday hours are not a multiple of 8, and who chooses between the two ways of granting the rest, is not stated in the text.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (\"tôt\" for \"tot\", \"inhaairust\" for \"inhaalrust\", \"voile\" for \"volle\"). Check the original PDF visually before relying on the wording.","Flie records hours and schedules only; it computes no pay and approves no regime. Research proposition, not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e34","e35","e36","e37"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 4, Art. 3, Art. 32, the agreement."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3

- inputSha256: `626d53ac84a386e695957c44efc4c6e5876d914edde58e7b9bd14a565a25959b`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-b226cfbdc65b440951ee4527 (context), fps-employment-posting-sheet-pc124-en/p-b4947b76065dcd2c8b7536c4 (cited), fps-employment-posting-sheet-pc124-en/p-6e51a45a0940e34c0a9c2c08 (context), fps-employment-posting-sheet-pc124-fr/p-56247a2ebd751fdcb452070c (context), fps-employment-posting-sheet-pc124-fr/p-c35d50a498a60e1e7bbb00c6 (cited), fps-employment-posting-sheet-pc124-fr/p-e9028d8bb747903c5ec59c85 (context), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), fps-employment-posting-sheet-pc124-en/p-28515294c67895ae608f94b3 (cited), fps-employment-posting-sheet-pc124-en/p-da8e1e632877f43541dca2b3 (cited), fps-employment-posting-sheet-pc124-fr/p-2d49c0ced609616351d8ab96 (context), fps-employment-posting-sheet-pc124-fr/p-dc807e46c9af2adbd467f22a (cited), fps-employment-posting-sheet-pc124-fr/p-e72561bcb6bb98560d00da61 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-87219bd53a58b6fc85c2ecfa (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-4559eda960173cb7f0cdb102 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-206e94735a37712e7e019199 (context), pc124-cao-2019-02-14-stamps/p-3394423aebe19728bd0da889 (context), pc124-cao-2019-02-14-stamps/p-09f29ea23ef097b3738792f7 (cited), pc124-cao-2019-02-14-stamps/p-66e26472dc0a3b144dce0a0c (cited), pc124-cao-2019-02-14-stamps/p-7e97273d9b6875796b1c1dc1 (cited), pc124-cao-2019-02-14-stamps/p-1687a4f55f54c881ed9763ce (cited), pc124-cao-2019-02-14-stamps/p-aa7fe89b8fc30ba3f2df7fd7 (cited), pc124-cao-2019-02-14-stamps/p-9d63293b9d4e6ce0dfc6d6d8 (cited), fps-employment-posting-sheet-pc124-en/p-b641a094bbf258fd4fb1f27c (cited), fps-employment-posting-sheet-pc124-en/p-4881192e1ddfe08b6ea02b3c (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-09ce2ace8ac3091c69eb5092 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-68b84edbd3256fabbaeca251 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-f7274968af4976245b559960 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e9a21578915f7b5af45d0d58 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-47f50c9971774ba4fd72f2c4 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-fc784ce7de3cc8dd1b9a553d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3","kind":"deadline","title":"PC 124 employers not subject to DmfA: register with OPOC before work starts and file a special contribution declaration by the last day of the month after each quarter","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b4947b76065dcd2c8b7536c4","quote":"§ 2. When the employer and the worker to whom this agreement applies are not subject to the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b4947b76065dcd2c8b7536c4","quote":"Therefore, this employer must register at this body before the starting date of the work to be"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b4947b76065dcd2c8b7536c4","quote":"the body referred to in Article 6 no later than the last day of the month following each calendar quarter"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-c35d50a498a60e1e7bbb00c6","quote":"À cet effet, l'employeur est tenu de se faire immatriculer auprès de cet organisme avant la date du"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-c35d50a498a60e1e7bbb00c6","quote":"le dernier jour du mois qui suit chaque trimestre civil auquel la déclaration se rapporte, à l'organisme"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-28515294c67895ae608f94b3","quote":"This CLA is not applicable to people employed with a student employment contract."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dc807e46c9af2adbd467f22a","quote":"contrat d'occupation d'étudiants, visé au Titre VII de la loi du 3 juillet 1978 relative aux contrats de"},{"id":"e8","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-4559eda960173cb7f0cdb102","quote":"tewerkstellingen van personen met een s'applique pas aux occupations des personnes"},{"id":"e9","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-4559eda960173cb7f0cdb102","quote":"avec un contrat d'occupation d'étudiants, visé au"},{"id":"e10","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-09f29ea23ef097b3738792f7","quote":"Artikel 2. Artikel 1, § 2 van de voormelde cao van Article 2. L'article 1er, §2 de la CCT précitée du 12"},{"id":"e11","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"valorisatie van de weerverletzegels zijn niet van l'émission et la valorisation des timbres"},{"id":"e12","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"toepassing op buitenlandse werkgevers en op de intempéries ne s'appliquent pas aux employeurs"},{"id":"e13","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"valorisatie van de getrouwheidszegels zijn evenwel l'émission et la valorisation des timbres fidélité ne"},{"id":"e14","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"gevestigd in één van de Lidstaten van de établi dans l'un des États membres de l'Union"},{"id":"e15","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"de periode van tewerkstelling in België, reeds bénéficient déjà, pour la période de leur"},{"id":"e16","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-aa7fe89b8fc30ba3f2df7fd7","quote":"geldt slechts onder voorbehoud dat de Inspectie sous réserve que l'Inspection pour le Contrôle des"},{"id":"e17","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er"},{"id":"e18","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-1687a4f55f54c881ed9763ce","quote":"Een buitenlandse werkgever voldoet automatlsch Un employeur étranger satisfait à l'obligation"},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da8e1e632877f43541dca2b3","quote":"valuation of the fidelity stamps, however, do not apply to foreign employers located in one of the"},{"id":"e20","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b641a094bbf258fd4fb1f27c","quote":"stamps do not apply to foreign employers, nor to the workers they temporarily post to Belgium."},{"id":"e21","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-4881192e1ddfe08b6ea02b3c","quote":"§3. Foreign employers are required to register with the collecting body defined in Article 6. Foreign"},{"id":"e22","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-68b84edbd3256fabbaeca251","quote":"deze werkgever zich bij dit organisme laten l'employeur est tenu de se faire immatriculer"},{"id":"e23","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er\n2019. janvier 2019."},{"id":"e24","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-47f50c9971774ba4fd72f2c4","quote":"treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les"}],"actor":{"text":"An employer (typically a foreign posting employer) that, with its PC 124 workers, is not subject to the quarterly DmfA declaration.","evidenceIds":["e1"]},"action":{"text":"Must register with OPOC/PDOK before the start of works within PC 124 and file a special declaration justifying the contributions, calculated on the gross salary shown on it. A foreign employer is separately required by art. 1 § 3 to register with the same body, which a Limosa declaration naming construction meets automatically; whether that also meets the art. 4 § 2 registration before the works start is not stated.","evidenceIds":["e1","e2","e4","e22","e18","e21"]},"exceptions":[{"text":"Art. 1 § 1: the agreement does not apply to persons employed under a student employment contract (Title VII of the Act of 3 July 1978 on employment contracts), so no special declaration or contribution under art. 4 § 2 is due for that employment. Negative scenario: a student employed under such a contract is left out of the gross pay on the special declaration.","evidenceIds":["e6","e7","e8","e9"]},{"text":"From 1 January 2019 (art. 1 § 2 as replaced by art. 2 of the PC 124 agreement of 14 February 2019): the provisions of the agreement on the payment of the contributions and the issue and valuation of the bad-weather stamps do not apply to foreign employers and the workers they employ temporarily in Belgium. Reading (inference, not stated in art. 4 § 2 itself): a foreign employer's special declaration and contribution under art. 4 § 2 therefore do not cover the art. 3 bad-weather contribution. Negative scenario: a foreign posting employer owes no bad-weather stamp contribution for its posted PC 124 workers.","evidenceIds":["e10","e11","e12","e17","e20"]},{"text":"From 1 January 2019 (same paragraph): the provisions on the payment of the contributions and the issue and valuation of the fidelity stamps do not apply to a foreign employer established in an EU Member State, and the workers it employs temporarily in Belgium, where those workers already receive for their period of work in Belgium benefits comparable to fidelity stamps (a bonus on top of normal pay such as an end-of-year bonus or 13th month; not holiday or posting allowances). Under art. 1 § 3 the collection body assesses an invoked comparable scheme, and its finding that these provisions do not apply holds only subject to the Social Law Inspection not finding that no comparable bonus is paid. Reading (inference): such an employer then owes no fidelity contribution through the art. 4 § 2 special declaration; whether a special declaration is still expected from it is not stated. Negative scenario: an EU-established posting employer whose comparable 13th-month scheme OPOC has accepted pays no fidelity stamp contribution for its posted workers.","evidenceIds":["e10","e13","e14","e15","e16","e17","e19"]}],"timing":[{"text":"Register before the start date of the works; file the special declaration no later than the last day of the month following each calendar quarter.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Fidelity stamps CLA of 12 September 2013 (117345), amended by CLA of 14 February 2019 (151099), as summarised on the sheet. The collecting body of article 6 is OPOC/PDOK (Employers' Office for the Organisation and Control of Welfare Schemes).","Art. 1 § 3 (added from 1 January 2019) requires a foreign employer to register with the collection body of art. 6 and treats that obligation as met automatically by a Limosa declaration naming 'construction' and answering the comparable-bonus question. Whether that Limosa registration also satisfies the art. 4 § 2 registration before the start of the works is not stated in either text and is left unknown; the EU comparable-bonus exemption is recorded under exceptions.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-11: added the exclusions of the fidelity stamps agreement as exceptions, with negative scenarios: the student employment contract exclusion of art. 1 § 1 (EN sheet p-28515294c67895ae608f94b3, FR sheet p-dc807e46c9af2adbd467f22a, deposited agreement 117345 p-4559eda960173cb7f0cdb102; unchanged by amendment 151099), and the foreign-employer exclusions of art. 1 § 2 as replaced from 1 January 2019 by art. 2 of the agreement of 14 February 2019 (p-09f29ea23ef097b3738792f7, p-66e26472dc0a3b144dce0a0c, p-7e97273d9b6875796b1c1dc1, in force under its art. 4, p-9d63293b9d4e6ce0dfc6d6d8; EN sheet p-da8e1e632877f43541dca2b3, p-b641a094bbf258fd4fb1f27c) with the art. 1 § 3 Inspection reservation (p-aa7fe89b8fc30ba3f2df7fd7), using the same evidence as lk-3642b7cf-be2f-4b7a-af7c-c09294afad29 and lk-d3319921-0c1f-48c2-86fe-a0f882072aff. That these exclusions reach art. 4 § 2 is a reading of 'the provisions concerning the payment of the contributions', not an express statement. The original art. 1 § 2 in force before 1 January 2019 is not quoted here.","LR5 improvement 2026-12-11: the stale note that the Limosa registration and the EU comparable-bonus exemption were not explained replaced by the art. 1 § 3 registration rule (EN sheet p-4881192e1ddfe08b6ea02b3c, agreement of 14 February 2019 art. 3, p-1687a4f55f54c881ed9763ce), with its link to the art. 4 § 2 registration left unknown. Art. 4 § 2 checked against the deposited agreement 117345 (p-68b84edbd3256fabbaeca251, quote e22), which matches the sheet; the agreement was declared generally binding by royal decree of 28 April 2014 (pc124-stamps-cao-binding-2014-04-28) and the 2019 amendment by royal decree of 23 June 2019 (pc124-stamps-cao-binding-2019-06-23). Later amendments after the sheet of 13/10/2026 were not searched. The deposited agreement is extracted as interleaved Dutch/French columns, so quotes e8-e18 and e22 mix both languages exactly as the archive extracts them."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e23","e24"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 3, Art. 4, Art. 1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c

- inputSha256: `d32c77063567e575a06b765241c2a8a49a7e398c17b8ce315a247a4c04634956`
- dependencyDigests: `{}`
- passages: pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-4559eda960173cb7f0cdb102 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-206e94735a37712e7e019199 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-7c2331d36f16420c62f5465e (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-cc1d96d38dc79a178d98b200 (context), pc124-cao-2019-02-14-stamps/p-3394423aebe19728bd0da889 (context), pc124-cao-2019-02-14-stamps/p-09f29ea23ef097b3738792f7 (cited), pc124-cao-2019-02-14-stamps/p-66e26472dc0a3b144dce0a0c (cited), pc124-cao-2019-02-14-stamps/p-7e97273d9b6875796b1c1dc1 (cited), pc124-cao-2019-02-14-stamps/p-1687a4f55f54c881ed9763ce (cited), pc124-cao-2019-02-14-stamps/p-aa7fe89b8fc30ba3f2df7fd7 (context), pc124-cao-2019-02-14-stamps/p-9d63293b9d4e6ce0dfc6d6d8 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e9a21578915f7b5af45d0d58 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-47f50c9971774ba4fd72f2c4 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-fc784ce7de3cc8dd1b9a553d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c","kind":"obligation","title":"PC 124 stamps for posted workers: part of the Belgian conditions a foreign construction employer must respect, with an exemption for comparable home-country premiums","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-206e94735a37712e7e019199","quote":"en weerverletzegels bedoeld bij deze overeen- conditions de travail et de salaire que doit"},{"id":"e2","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-206e94735a37712e7e019199","quote":"Belgié gedetacheerde werknemers tewerkstelt en relève de la compétence de la Commission"},{"id":"e3","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-7c2331d36f16420c62f5465e","quote":"De buitenlandse werkgever is gehouden zich in te L'employeur étranger est tenu de s'inscrire auprès"},{"id":"e4","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-09f29ea23ef097b3738792f7","quote":"Artikel 2. Artikel 1, § 2 van de voormelde cao van Article 2. L'article 1er, §2 de la CCT précitée du 12"},{"id":"e5","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"valorisatie van de getrouwheidszegels zijn evenwel l'émission et la valorisation des timbres fidélité ne"},{"id":"e6","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"voordelen genieten, die vergelijkbaar zijn met de occupation, d'avantages comparables aux timbres"},{"id":"e7","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"premie te betalen (eindejaarspremie, kerstpremie d'année\"ou 13e mois). En général, il s'agit d'une"},{"id":"e8","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"maandwedde. Niet bedoeld zijn vergoedingen met des travailleurs et les indemnités de détachement"},{"id":"e9","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"valorisatie van de weerverletzegels zijn niet van l'émission et la valorisation des timbres"},{"id":"e10","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"toepassing op buitenlandse werkgevers en op de intempéries ne s'appliquent pas aux employeurs"},{"id":"e11","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"algemene Belgische wettelijke bepalingen die de reste tenu de respecter les dispositions légales"},{"id":"e12","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-1687a4f55f54c881ed9763ce","quote":"Een buitenlandse werkgever voldoet automatlsch Un employeur étranger satisfait à l'obligation"},{"id":"e13","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-1687a4f55f54c881ed9763ce","quote":"aan de arbeider een premie betaald wordt die répond également à la question de savoir si une"},{"id":"e14","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er"},{"id":"e15","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er\n2019. janvier 2019."},{"id":"e16","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-47f50c9971774ba4fd72f2c4","quote":"treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les"}],"actor":{"text":"Foreign employers whose activity falls under PC 124 and who employ workers posted to Belgium.","evidenceIds":["e1","e2"]},"action":{"text":"Fidelity and bad-weather stamps form part of the Belgian working and wage conditions such employers must respect; the foreign employer must register with the collection body (already under the 2013 text) and since 1 January 2019 meets that obligation by filing a Limosa declaration that states 'construction' and answers whether a premium comparable to the fidelity stamp is paid.","evidenceIds":["e1","e2","e3","e4","e12","e13","e14"]},"exceptions":[{"text":"Since 1 January 2019: the fidelity-stamp contribution and stamp provisions do not apply to an EU-established employer whose temporarily posted workers already receive comparable benefits, meaning a home-country premium on top of normal pay (end-of-year premium or 13th month, roughly one month's wage); holiday pay and posting allowances do not count.","evidenceIds":["e5","e6","e7","e8"]},{"text":"Since 1 January 2019: the bad-weather stamp provisions do not apply to foreign employers and their temporarily posted workers, but the employer remains bound by Belgian statutory rules guaranteeing a full daily wage when a working day is interrupted by bad weather.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"The 2019 replacement of Art. 1 § 2 and the new § 3 apply from 1 January 2019.","evidenceIds":["e4","e14"]}],"limitations":["Research package rq-df8bc8d1cbc9990a572981b67c22188f. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 September 2013 on fidelity and bad-weather stamps, in force 1 September 2013 for an indefinite period; made generally binding by the royal decree of 28 April 2014 archived as pc124-stamps-cao-binding-2014-04-28 (Belgian Official Gazette of 19 August 2014; Art. 1 read). Article 1 § 2 was replaced and § 3 added by the archived PC 124 CAO of 14 February 2019, in force 1 January 2019 and made generally binding by the royal decree of 23 June 2019 archived as pc124-stamps-cao-binding-2019-06-23 (Belgian Official Gazette of 11 July 2019; Art. 1 read); any later amendment of the articles cited was not verified. The contribution rates (9.12% and 2.10% in Art. 2-3) may have been changed by later agreements; not verified.","Before 2019 the 2013 text exempted EU employers only where benefits equivalent to both stamps existed and required registration through a form on the Limosa website. The 2019 passages are outside the assigned package and cited as context. Existing proposition lk-5549988b-fb42-4db1-8934-4b460a0652b0 (Limosa guidance on the fidelity-stamp-equivalent question) is related. Whether the collection body accepts a given home-country regime is decided by that body (2019 Art. 3) and is not covered.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e15","e16"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 3, Art. 4, Art. 1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39

- inputSha256: `cc4daaee596ad1fcc406d2115f8d9c7fd815eb6aa6c85dae3300124a0e53f88f`
- dependencyDigests: `{}`
- passages: pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-1ef41c6bbcd5b0a7d417d581 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-ec04cd92792c0a37d686fd24 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-a53ae21f60efea458caa6e72 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-6d40a2ca2c7dfa47ef546b82 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-2b7d06506ac1239a240bde21 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-c3dd5a8375a28c03ad157055 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e9a21578915f7b5af45d0d58 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-47f50c9971774ba4fd72f2c4 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-fc784ce7de3cc8dd1b9a553d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39","kind":"obligation","title":"PC 124 stamps: for workers posted to Belgium the stamp document goes to the foreign employer, who must hand it to the workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-ec04cd92792c0a37d686fd24","quote":"Article 14. Par dérogation à l'article précédent,"},{"id":"e2","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-a53ae21f60efea458caa6e72","quote":"naar Belgié werden gedetacheerd in dienst van"},{"id":"e3","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-a53ae21f60efea458caa6e72","quote":"1' alinéa est envoyé à l'employeur ou à son"},{"id":"e4","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-a53ae21f60efea458caa6e72","quote":"Belgique sont tenus de remettre le document aux"},{"id":"e5","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-a53ae21f60efea458caa6e72","quote":"ouvriers concernés au plus tard à la date indiquée"},{"id":"e6","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-1ef41c6bbcd5b0a7d417d581","quote":"2° 29 april volgend op het einde van het in artikel 2° le 29 avril suivant la fin de l'exercice fixé à"},{"id":"e7","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-2b7d06506ac1239a240bde21","quote":"10 31 oktober volgend op het einde van het in 10 le 31 octobre suivant la fin de l'exercice fixé à"},{"id":"e8","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-47f50c9971774ba4fd72f2c4","quote":"treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les"}],"actor":{"text":"Foreign employers (or their representatives in Belgium) of blue-collar workers posted to Belgium during the stamp year.","evidenceIds":["e2"]},"action":{"text":"By derogation from the general rule, the stamp document is sent to the foreign employer or its representative in Belgium, who must hand it to the workers concerned no later than the date set in Art. 13 for sending the documents.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"No later than the Art. 13 date: for fidelity stamps 31 October after the end of the stamp year (1 July - 30 June), for bad-weather stamps 29 April after the end of the stamp year (calendar year).","evidenceIds":["e5","e6","e7"]}],"limitations":["Research package rq-df8bc8d1cbc9990a572981b67c22188f. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 September 2013 on fidelity and bad-weather stamps, in force 1 September 2013 for an indefinite period; made generally binding by the royal decree of 28 April 2014 archived as pc124-stamps-cao-binding-2014-04-28 (Belgian Official Gazette of 19 August 2014; Art. 1 read). Article 1 § 2 was replaced and § 3 added by the archived PC 124 CAO of 14 February 2019, in force 1 January 2019 and made generally binding by the royal decree of 23 June 2019 archived as pc124-stamps-cao-binding-2019-06-23 (Belgian Official Gazette of 11 July 2019; Art. 1 read); any later amendment of the articles cited was not verified. The contribution rates (9.12% and 2.10% in Art. 2-3) may have been changed by later agreements; not verified.","Since 2019 the bad-weather stamp provisions no longer apply to foreign employers and the fidelity provisions are disapplied where a comparable premium is paid (2019 amendment). The Art. 13 dates are quoted from p-2b7d06506ac1239a240bde21 and p-1ef41c6bbcd5b0a7d417d581 (context, outside the package; in the extraction the list marker 1° reads '10'); the stamp years are defined in Art. 11 (read, not cited). The 2019 exemption for fidelity stamps concerns employers established in an EU member state.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 14, Art. 11, Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c04bf0f5-75ac-45ea-b58e-a18a073c3092

- inputSha256: `a65d2cf80efd4e5ff211bb25621b263007c7b3bdcd60ee483d08a9a00f07a6c9`
- dependencyDigests: `{}`
- passages: pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-fac020676ab1e47bab2a969e (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-eba264ac26e15e54d8017a3b (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-899aa20b7d039fd3d00875f0 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-22e8117ab476a7242836c248 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-057cf4107e1ce7828284160a (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e9a21578915f7b5af45d0d58 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-47f50c9971774ba4fd72f2c4 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-fc784ce7de3cc8dd1b9a553d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c04bf0f5-75ac-45ea-b58e-a18a073c3092","kind":"deadline","title":"PC 124 stamps: worker's steps when the stamp document is not received because of the employer's default or bankruptcy","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-eba264ac26e15e54d8017a3b","quote":"demande à son employeur de régulariser"},{"id":"e2","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-eba264ac26e15e54d8017a3b","quote":"régularisation, introduit une plainte auprès de"},{"id":"e3","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-eba264ac26e15e54d8017a3b","quote":"mis, six mois après les dates fixées à l'article 14,"},{"id":"e4","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-eba264ac26e15e54d8017a3b","quote":"d'introduire une requête au Fonds de sécurité"},{"id":"e5","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-899aa20b7d039fd3d00875f0","quote":"à l'ouvrier un document dit \"contentieux\""},{"id":"e6","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-22e8117ab476a7242836c248","quote":"due à la faillite de l'employeur, l'ouvrier introduit"},{"id":"e7","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-22e8117ab476a7242836c248","quote":"construction dans les quarante-cinq jours à dater"},{"id":"e8","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-22e8117ab476a7242836c248","quote":"du jugement déclaratif de la faillite."},{"id":"e9","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-47f50c9971774ba4fd72f2c4","quote":"treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les"}],"actor":{"text":"PC 124 blue-collar workers who have not received their stamp document.","evidenceIds":["e1","e6"]},"action":{"text":"If caused by the employer's default: ask the employer to regularise immediately and, failing that, complain to the Social Law Inspection; if still without the document six months after the set dates, apply to the FBZ for its supplementary intervention, which issues a 'contentieux' document if the request is founded. If caused by the employer's bankruptcy: lodge the stamp claim directly with the FBZ within 45 days of the bankruptcy judgment.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"timing":[{"text":"FBZ request: after six months from the Art. 14 dates; bankruptcy claim: within 45 days of the bankruptcy judgment.","evidenceIds":["e3","e7","e8"]}],"limitations":["Research package rq-df8bc8d1cbc9990a572981b67c22188f. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 September 2013 on fidelity and bad-weather stamps, in force 1 September 2013 for an indefinite period; made generally binding by the royal decree of 28 April 2014 archived as pc124-stamps-cao-binding-2014-04-28 (Belgian Official Gazette of 19 August 2014; Art. 1 read). Article 1 § 2 was replaced and § 3 added by the archived PC 124 CAO of 14 February 2019, in force 1 January 2019 and made generally binding by the royal decree of 23 June 2019 archived as pc124-stamps-cao-binding-2019-06-23 (Belgian Official Gazette of 11 July 2019; Art. 1 read); any later amendment of the articles cited was not verified. The contribution rates (9.12% and 2.10% in Art. 2-3) may have been changed by later agreements; not verified.","The text refers to the 'Art. 14' dates although the dates appear in Art. 13; this was not resolved. Passage p-899aa20b7d039fd3d00875f0 is outside the assigned passages and cited as context. Possible relevance to Flie: this concerns the worker's recourse, not an employer obligation.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 16, Art. 17."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2735bb1c-3c81-4de3-ace1-32452d976540

- inputSha256: `4e2cc7bb3be2eb3cfae6e0e7b00971c4cbcd459bcd7e312cf797bab71c7a7978`
- dependencyDigests: `{}`
- passages: pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-a0ac0d9e8a9b0ba3c39fd1b0 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-0a9a894e8480564bd766f427 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e9a21578915f7b5af45d0d58 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-47f50c9971774ba4fd72f2c4 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-fc784ce7de3cc8dd1b9a553d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2735bb1c-3c81-4de3-ace1-32452d976540","kind":"obligation","title":"PC 124 stamps: employers and temporary work agencies must follow the collection body's instructions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-0a9a894e8480564bd766f427","quote":"Artikel 24. De in artikel 1 bedoelde werkgevers en Article 24. Les employeurs et les agences"},{"id":"e2","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-0a9a894e8480564bd766f427","quote":"d'intérim visés à l'article ler sont tenus de se"},{"id":"e3","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-0a9a894e8480564bd766f427","quote":"conformer aux instructions diffusées par"},{"id":"e4","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-47f50c9971774ba4fd72f2c4","quote":"treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les"}],"actor":{"text":"Employers and temporary work agencies covered by the PC 124 stamps agreement.","evidenceIds":["e1","e2"]},"action":{"text":"Must comply with the instructions issued by the collection body (Art. 6) in implementation of the agreement.","evidenceIds":["e2","e3"]},"limitations":["Research package rq-df8bc8d1cbc9990a572981b67c22188f. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 September 2013 on fidelity and bad-weather stamps, in force 1 September 2013 for an indefinite period; made generally binding by the royal decree of 28 April 2014 archived as pc124-stamps-cao-binding-2014-04-28 (Belgian Official Gazette of 19 August 2014; Art. 1 read). Article 1 § 2 was replaced and § 3 added by the archived PC 124 CAO of 14 February 2019, in force 1 January 2019 and made generally binding by the royal decree of 23 June 2019 archived as pc124-stamps-cao-binding-2019-06-23 (Belgian Official Gazette of 11 July 2019; Art. 1 read); any later amendment of the articles cited was not verified. The contribution rates (9.12% and 2.10% in Art. 2-3) may have been changed by later agreements; not verified.","The content of those instructions is not in the archived source and was not researched.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 24."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-125c40eb-b386-405a-9584-104d13e65065

- inputSha256: `1c08ed20a8f8a5effd56097e97bb56a0ef6b8ca3b9b0d7d15efda88f7084b7c2`
- dependencyDigests: `{}`
- passages: pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-09ce2ace8ac3091c69eb5092 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-68b84edbd3256fabbaeca251 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-f7274968af4976245b559960 (context), pc124-cao-2019-02-14-stamps/p-3394423aebe19728bd0da889 (context), pc124-cao-2019-02-14-stamps/p-09f29ea23ef097b3738792f7 (cited), pc124-cao-2019-02-14-stamps/p-66e26472dc0a3b144dce0a0c (cited), pc124-cao-2019-02-14-stamps/p-7e97273d9b6875796b1c1dc1 (cited), pc124-cao-2019-02-14-stamps/p-1687a4f55f54c881ed9763ce (context), pc124-cao-2019-02-14-stamps/p-aa7fe89b8fc30ba3f2df7fd7 (cited), pc124-cao-2019-02-14-stamps/p-9d63293b9d4e6ce0dfc6d6d8 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-87219bd53a58b6fc85c2ecfa (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-4559eda960173cb7f0cdb102 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-206e94735a37712e7e019199 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e9a21578915f7b5af45d0d58 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-47f50c9971774ba4fd72f2c4 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-fc784ce7de3cc8dd1b9a553d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-125c40eb-b386-405a-9584-104d13e65065","kind":"deadline","title":"PC 124 stamps: employers outside the quarterly DmfA must register before works start and file a special declaration by the end of the month after each quarter","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-68b84edbd3256fabbaeca251","quote":"onderworpen zijn aan de driemaandelijkse DMFA- soumis à la déclaration DMFA trimestrielle, les"},{"id":"e2","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-68b84edbd3256fabbaeca251","quote":"op een bijzondere aangiftestaat te bezorgen aan sur une déclaration spéciale à faire parvenir à"},{"id":"e3","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-68b84edbd3256fabbaeca251","quote":"inschrijven voor de aanvangsdatum van de uit te auprès de cet organisme avant la date du début"},{"id":"e4","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-68b84edbd3256fabbaeca251","quote":"bijdragen moet uiterlijk de laatste dag van de dernier jour du mois qui suit chaque trimestre civil"},{"id":"e5","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-09f29ea23ef097b3738792f7","quote":"Artikel 2. Artikel 1, § 2 van de voormelde cao van Article 2. L'article 1er, §2 de la CCT précitée du 12"},{"id":"e6","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"valorisatie van de weerverletzegels zijn niet van l'émission et la valorisation des timbres"},{"id":"e7","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"toepassing op buitenlandse werkgevers en op de intempéries ne s'appliquent pas aux employeurs"},{"id":"e8","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"valorisatie van de getrouwheidszegels zijn evenwel l'émission et la valorisation des timbres fidélité ne"},{"id":"e9","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"gevestigd in één van de Lidstaten van de établi dans l'un des États membres de l'Union"},{"id":"e10","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"de periode van tewerkstelling in België, reeds bénéficient déjà, pour la période de leur"},{"id":"e11","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-aa7fe89b8fc30ba3f2df7fd7","quote":"geldt slechts onder voorbehoud dat de Inspectie sous réserve que l'Inspection pour le Contrôle des"},{"id":"e12","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er"},{"id":"e13","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-4559eda960173cb7f0cdb102","quote":"tewerkstellingen van personen met een s'applique pas aux occupations des personnes"},{"id":"e14","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-4559eda960173cb7f0cdb102","quote":"arbeidsovereenkomst voor studenten, bedoeld in avec un contrat d'occupation d'étudiants, visé au"},{"id":"e15","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er\n2019. janvier 2019."},{"id":"e16","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-47f50c9971774ba4fd72f2c4","quote":"treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les"}],"actor":{"text":"PC 124 employers and workers covered by the stamps agreement who are not subject to the quarterly DmfA declaration.","evidenceIds":["e1"]},"action":{"text":"The employer must register with the collection body (Art. 6) before the start of the PC 124 works; the contributions are calculated on the gross pay stated in a special declaration that must reach the collection body by the last day of the month following each calendar quarter.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Art. 1 § 1: the agreement does not apply to persons employed under a student employment contract (Title VII of the Act of 3 July 1978 on employment contracts), so neither the registration nor the special declaration of Art. 4 § 2 covers that employment. Negative scenario: a student employed under a student employment contract by a PC 124 employer outside the quarterly DmfA is not included in the special declaration's gross pay base.","evidenceIds":["e13","e14"]},{"text":"From 1 January 2019 (Art. 1 § 2 as replaced by the PC 124 agreement of 14 February 2019): the provisions on payment of contributions and on the issue and valuation of bad-weather stamps do not apply to foreign employers and the workers they employ temporarily in Belgium.","evidenceIds":["e5","e6","e7","e12"]},{"text":"From 1 January 2019 (same paragraph): the provisions on payment of contributions and on the issue and valuation of fidelity stamps do not apply to a foreign employer established in an EU Member State, and the workers it employs temporarily in Belgium, where those workers already receive for their period of work in Belgium benefits comparable to fidelity stamps; under Art. 1 § 3 the collection body's finding that the provisions do not apply holds only subject to the Social Law Inspection not finding that no comparable premium is paid.","evidenceIds":["e5","e8","e9","e10","e11","e12"]}],"timing":[{"text":"Registration before the start date of the works; special declaration by the last day of the month after each calendar quarter.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-df8bc8d1cbc9990a572981b67c22188f. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 September 2013 on fidelity and bad-weather stamps, in force 1 September 2013 for an indefinite period; made generally binding by the royal decree of 28 April 2014 archived as pc124-stamps-cao-binding-2014-04-28 (Belgian Official Gazette of 19 August 2014; Art. 1 read). Article 1 § 2 was replaced and § 3 added by the archived PC 124 CAO of 14 February 2019, in force 1 January 2019 and made generally binding by the royal decree of 23 June 2019 archived as pc124-stamps-cao-binding-2019-06-23 (Belgian Official Gazette of 11 July 2019; Art. 1 read); any later amendment of the articles cited was not verified. The contribution rates (9.12% and 2.10% in Art. 2-3) may have been changed by later agreements; not verified.","Which employers are outside the DmfA (for example certain foreign employers) is not determined by this passage; for foreign employers the 2019 amendment provides automatic registration through Limosa (see the posted-workers proposition in this batch).","LR5 improvement 2026-12-11: the foreign-employer exclusions of Art. 1 § 2 as replaced from 1 January 2019 (archived pc124-cao-2019-02-14-stamps, Art. 2 and 4) added as exceptions, so the registration and special-declaration rule of Art. 4 § 2 is read with them; the Limosa route of Art. 1 § 3 stays in the limitation above.","LR5 improvement 2026-12-11: the student employment contract exclusion of Art. 1 § 1 of the deposited agreement 117345 (p-4559eda960173cb7f0cdb102, evidence e13 and e14) added as an exception with a negative scenario. Amendment 151099 (pc124-cao-2019-02-14-stamps, Art. 2 and 3, p-09f29ea23ef097b3738792f7 and p-1687a4f55f54c881ed9763ce) replaces only Art. 1 § 2 and adds § 3, so § 1 and its exclusion stay unchanged. The deposited agreement is extracted as two interleaved Dutch/French columns, so quotes e13 and e14 mix both languages exactly as the archive extracts them.","LR5 improvement 2026-12-11: from 1 September 2013 to 31 December 2018 the original Art. 1 § 2 (p-206e94735a37712e7e019199, p-7c2331d36f16420c62f5465e) applied instead of the 2019 wording: the provisions on payment of contributions and on the issue and valuation of the stamps did not apply to a foreign employer established in an EU Member State, and the workers it employed temporarily in Belgium, where those workers already received benefits equivalent to both the bad-weather and the fidelity stamps under the schemes of the employer's country of establishment; the foreign employer had to register with the Art. 6 collection body through the form on the Limosa website or obtained from that body, stating whether an equivalent scheme applied. That earlier version is not quoted here; the exceptions above state the wording from 1 January 2019.","LR5 improvement 2026-12-11: lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3 states the same Art. 4 § 2 registration and special-declaration rule from the FPS Employment posting sheet (guidance) with the deposited agreement as supporting evidence; this record states it from the deposited agreement. No typed relationship is added because neither record depends on, defines or makes an exception to the other.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e15","e16"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 3, Art. 4, Art. 1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fd548e1d-ba45-4533-8685-b737b49715e9

- inputSha256: `ef46cae17bbc0256bc90e4c173634c1f651198f0e95091020e82f90f2def8e0e`
- dependencyDigests: `{}`
- passages: pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-68b84edbd3256fabbaeca251 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-f7274968af4976245b559960 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-898952e792fb026a51b9d2c7 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e9a21578915f7b5af45d0d58 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-47f50c9971774ba4fd72f2c4 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-fc784ce7de3cc8dd1b9a553d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd548e1d-ba45-4533-8685-b737b49715e9","kind":"obligation","title":"PC 124 stamps: collection body calculates contributions ex officio when declarations are missing, incomplete or incorrect","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-f7274968af4976245b559960","quote":"Artikel 5. Bij ontstentenis van een DMFA-aangifte Article 5. En l'absence de déclaration DMFA ou de"},{"id":"e2","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-f7274968af4976245b559960","quote":"deze aangiften niet volledig of niet correct werden incomplète ou inexacte, l'organisme de perception"},{"id":"e3","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-f7274968af4976245b559960","quote":"l'employeur, qui est tenu de les lui fournir, tous les"},{"id":"e4","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-47f50c9971774ba4fd72f2c4","quote":"treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les"}],"actor":{"text":"The collection body for PC 124 stamp contributions.","evidenceIds":["e1","e2"]},"action":{"text":"Where the DmfA or special declaration is missing, incomplete or incorrect, it calculates the contributions due ex officio from the data it holds or after obtaining information from the employer, who is obliged to provide it.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"No declaration, or an incomplete or incorrect one.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-df8bc8d1cbc9990a572981b67c22188f. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 September 2013 on fidelity and bad-weather stamps, in force 1 September 2013 for an indefinite period; made generally binding by the royal decree of 28 April 2014 archived as pc124-stamps-cao-binding-2014-04-28 (Belgian Official Gazette of 19 August 2014; Art. 1 read). Article 1 § 2 was replaced and § 3 added by the archived PC 124 CAO of 14 February 2019, in force 1 January 2019 and made generally binding by the royal decree of 23 June 2019 archived as pc124-stamps-cao-binding-2019-06-23 (Belgian Official Gazette of 11 July 2019; Art. 1 read); any later amendment of the articles cited was not verified. The contribution rates (9.12% and 2.10% in Art. 2-3) may have been changed by later agreements; not verified.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### pc124-cao-2005-12-22-working-time p-0d2f65d91e5ca0c669ef5122 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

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

### pc124-cao-2005-12-22-working-time p-491c64f5ab751b917871e70c (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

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

### pc124-cao-2005-12-22-working-time p-a20fc9ad7ae77bdaffa6e630 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

```text
Artikel 36. De arbeiders die betrokken zijn bij de Article 36. Les ouvriers concernés par l'application
toepassing van een in hoofdstuk 4, afdeling 2, of d'un régime de travail visé au chapitre 4, section 2
hoofdstuk 5 bedoelde arbeidsregeling, moeten ou chapitre 5 doivent être occupés dans le cadre
worden tewerkgesteld met een arbeidsovereen- d'un contrat de travail à durée indéterminée ou
komst voor onbepaalde tijd of een arbeidsovereen- d'un contrat de travail pour un travail nettement
komst voor een duidelijk omschreven werk. défini.
```

### pc124-cao-2005-12-22-working-time p-c48c7e928a9dda4ad258b6cb (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Artikel 32. § 1. Wanneer de in artikel 8 vastgestel- Article 32. § 1 e r . Lorsque le respect de la durée
de wekelijkse duur wordt nageleefd door het invoe- hebdomadaire fixée à l'article 8 est réalisé par
ren van uurregelingen van kortere duur dan de in l'introduction d'horaires d'une durée inférieure à la
```

### pc124-cao-2005-12-22-working-time p-14791ddea49229c8a78465ae (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
artikel 8 van deze overeenkomst voorgeschreven durée fixée à l'article 8 de la présente convention,
duur, mag de minimale dagelijkse arbeidsduur niet la durée minimale de travail par jour ne peut être
korter zijn dan 6 uur inférieure à 6 heures.
```

### pc124-cao-2005-12-22-working-time p-1f79b9ef684a895991786326 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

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

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-d445b94b-bfe1-4c69-9563-b626e44319d0, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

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

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-d445b94b-bfe1-4c69-9563-b626e44319d0, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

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

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-d445b94b-bfe1-4c69-9563-b626e44319d0, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time p-7f91a79682ca0a0caf4dd2b9 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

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

### pc124-cao-2005-12-22-working-time p-92827e4fef6b1243f03a6eb6 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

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

### pc124-cao-2005-12-22-working-time p-829c3af4cb3e2e90fe57dde8 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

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

### pc124-cao-2005-12-22-working-time p-80a71aaa840cbd68dfb3dad1 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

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

### pc124-cao-2005-12-22-working-time p-27762598926a4a6086a1fe8e (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-78b32839-97d6-4c50-be07-5c8e21325ea1, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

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

### pc124-cao-2005-12-22-working-time p-54991d22ac6b49efed965e34 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 22 december 2005 CCT du 22 décembre 2005
Arbeidstijdorganisatie Organisation du temps de travail
Hoofdstuk 1 - Algemene beginselen Chapitre 1 - Principes généraux
```

### pc124-cao-2005-12-22-working-time p-85e1ff983ebe350eaf48ef56 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 e r . La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers
van de ondememingen die onder de bevoegdheid des entreprises qui ressortissent à la Commission
van het Paritair Comité voor het Bouwbedrijf paritaire de la construction. Par "ouvriers", on
ressorteren. Onder "arbeiders" wordt verstaan, de entend les ouvriers et les ouvrières.
arbeiders en de arbeidsters.
```

### pc124-cao-2005-12-22-working-time p-bd1c4091ef3c8f16ee1e6d27 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. Cette convention collective de travail a
heeft tôt doel de bepalingen van de arbeidswet van pour objet de compléter les dispositions de la loi du
16 maart 1971 aan te vullen door de voomaamste 16 mars 1971 sur le travail en coordonnant,
bepalingen over de arbeidstijdorganisatie die in het actualisant et en modifiant les principales
Paritair Comité voor het Bouwbedrijf zijn overeen- dispositions relatives à l'organisation du temps de
gekomen, te coôrdineren, te actualiseren en te travail convenues au sein de la Commission
wijzigen. paritaire de la construction.
```

### pc124-cao-2005-12-22-working-time p-15d624a7b82bc7bb327799d3 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-d445b94b-bfe1-4c69-9563-b626e44319d0, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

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

### pc124-cao-2005-12-22-working-time p-50003317ddbf674965c9323d (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Artikel 31. Het naleven van de in artikel 8 van Article 31. Le respect de la durée hebdomadaire
deze overeenkomst vastgestelde wekelijkse ar- fixée à l'article 8 de cette convention s'opère:
beidsduur geschiedt:
• door het invoeren van uurregelingen met een • par l'introduction d'horaires de travail d'une
duur die korter is dan de in artikel 8 vastge- durée inférieure à la durée hebdomadaire fixée
stelde wekelijkse duur, à l'article 8,
• en/of door de toekenning van betaalde volledi- et/ou par l'octroi de jours complets de repos
ge rustdagen. rémunérés
```

### pc124-cao-2005-12-22-working-time p-0267d4f6bffa953ca58ff160 (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
§ 3. De rust mag slechts in volledige rustdagen op § 3. Le repos ne peut être octroyé sous forme de
andere ogenblikken dan bedoeld in paragraaf 2 journées complètes à d'autres moments que ceux
worden toegekend wanneer: visés au paragraphe 2 que dans les cas où:
• de interne limiet van 65 uren, bedoeld in artikel • la limite interne de 65 heures visée à l'article
26bis van de arbeidswet van 16 maart 1971, 26bis de la loi du 16 mars 1971 sur le travail
werd bereikt; est atteinte;
• de dagen of périodes die in paragrafen 1 en 2 • les journées ou périodes déterminées par les
worden bepaald, onvoldoende zijn om het sal- paragraphes 1 er et 2 sont insuffisantes pour
do van bijkomende uren weg te werken vôôr résorber le solde d'heures complémentaires
het einde van de ononderbroken période van avant la fin de la période ininterrompue de 12
12 maanden, bedoeld in artikel 48. mois visée à l'article 48.
```

### pc124-cao-2005-12-22-working-time p-e8b398d1d3b6873df952c511 (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Artikel 33. De bij artikel 32, §2 bedoelde inhaalrust Article 33. Le repos compensatoire visé à l'article
moet samenvallen met een dag waarop de 32, § 2 doit coïncider avec un jour durant lequel
arbeider normaal zou hebben gewerkt indien deze l'ouvrier aurait normalement travaillé si cet ouvrier
arbeider geen inhaalrust overeenkomstig de n'avait pas bénéficié conformément aux
bepalingen van dit artikel 32 had genoten. dispositions de cet article 32 du repos
compensatoire.
```

### pc124-cao-2005-12-22-working-time p-7f1539fb58d4fa60da3219b3 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Artikel 34. De bepaling van artikel 32, §3 doet Article 34. La disposition de l'article 32, § 3 ne
geen afbreuk aan de toepassing van de regel van porte pas préjudice à l'application de la règle de la
de interne grens van 130 uren, vastgesteld bij limite interne des 130 heures déterminée par
```

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (cited by lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356, lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-084acffcfe1b269ad170f585 (cited by lk-d445b94b-bfe1-4c69-9563-b626e44319d0, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
§ 2. De ondernemingen die geen vakbondsafvaar- § 2. Les entreprises qui n'ont pas de délégation
diging hebben en op 30 juni van het aan de toetre- syndicale et qui occupent moins de 50 travailleurs,
ding voorafgaande jaar minder dan 50 aan de déclarés à l'O.N.S.S. au 30 juin de l'année qui
R.S.Z. aangegeven werknemers tewerkstellen, précède celle de l'adhésion, utilisent le formulaire
gebruiken het ad hoc-toetredingsformulier met het d'adhésion ad hoc intitulé "acte d'adhésion".
opschrift "toetredingsakte"
```

### pc124-cao-2005-12-22-working-time p-b0d2593af847ed46c9083ad6 (cited by lk-d445b94b-bfe1-4c69-9563-b626e44319d0, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift "collec- d'adhésion ad hoc intitulé "convention collective
tieve toetredingsovereenkomst" d'adhésion
```

### pc124-cao-2005-12-22-working-time p-d5ababe5f83bce3283636483 (cited by lk-d445b94b-bfe1-4c69-9563-b626e44319d0, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
§ 4. De werkgever voegt bij zijn toetredings- § 4. L'employeur joint à son formulaire d'adhésion
formulier een document dat de verschillende uur- un document comportant les différents horaires de
roosters bevat die in toepassing van de sectorale travail susceptibles d'être appliqués dans
regeling van de flexibele arbeidsweek in de onder- l'entreprise.
neming kunnen worden toegepast.
```

### pc124-cao-2005-12-22-working-time p-8c773676840b4835506e28fe (cited by lk-d445b94b-bfe1-4c69-9563-b626e44319d0, lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
Artikel 42. § 1. In de ondernemingen bedoeld bij Article 42. § 1 e r . Pour les entreprises visées à
```

### pc124-cao-2005-12-22-working-time p-6659d7a48c2b2e4415c92d90 (context by lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
La durée de validité de la convention d'adhésion doit être fixée de manière à permettre au moins
l'application du régime pendant la période d'application de 12 mois visée à l'article 7 de la présente
convention. La durée de validité de la convention d'adhésion peut être fixée de manière à permettre
l'application du régime pendant une deuxième période d'application de 12 mois
COMMISSION PARITAIRE DE LA CONSTRUCTION
ACTE D'ADHESION1 AU REGIME SECTORIEL DES 9 HEURES PAR
JOUR - SEMAINE DE TRAVAIL FLEXIBLE2
3
Acte d'adhésion du de l'entreprise
Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire
(original et copie certifiée conforme par l'employeur), pour approbation par le Comité restreint
de la Commission paritaire de la construction, au :
Président de la Commission paritaire de la construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 BRUXELLES
1. Identification de l'employeur
Nom et prénom ou raison sociale:
Domicile ou siège social: Rue
Code postal: Commune:
```

### pc124-cao-2005-12-22-working-time p-8d43180c1e291ba7b813dab0 (cited by lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
Téléphone:
Identité de l'employeur4:
Fonction:
Numéro d'immatriculation à l'O.N.S.S.:
Nombre de travailleurs (ouvriers et employés) déclarés à l'O.N.S.S. (au 30 juin de
l'année précédant celle de l'adhésion):
2. Introduction du régime sectoriel de la semaine de travail flexible
2.1. Régime applicable
• En application du régime sectoriel de la semaine de travail flexible, la
durée hebdomadaire normale de travail de 40 heures peut être
augmentée à concurrence d'un nombre maximum de 5 heures.
• Le crédit hebdomadaire d'heures complémentaires est utilisé au cours
des journées du lundi au vendredi, à raison d'une heure
complémentaire par jour au maximum5.
• La durée hebdomadaire moyenne de travail de 40 heures est
respectée sur une base annuelle par l'octroi de jours de repos
1
Ce modèle d'acte d'adhésion ne peut être utilisé que par les entreprises de construction n'ayant pas de
délégation syndicale et occupant moins de 50 travailleurs au 30 juin de l'année qui précède celle de l'adhésion.
•^ C.C.T du 22 décembre 2005 - organisation du temps de travail.
```

### pc124-cao-2005-12-22-working-time p-0a89fd782f07537666431001 (context by lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
' Date de la signature de l'acte d'adhésion dans l'entreprise.
4
Ou de son délégué L'identité mentionnée ici doit correspondre à celle du signataire figurant à la fin du
formulaire
' C.-à-d. une heure de plus que la durée journalière normale de travail inscrite dans le règlement de travail.
rémunères.
2.2. Détermination de la période pour le respect de la durée hebdomadaire
moyenne de travail
La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne
de travail de 40 heures doit être respectée s'étend du
6
au
2.3. Octroi du repos compensatoire
Les jours de repos sont octroyés dès que surviennent une journée ou une
période d'intempéries ou de manque de travail qui, à défaut de repos, auraient
justifié la mise en chômage temporaire des ouvriers concernés par
l'application du régime.
2.4. Paiement de la rémunération des heures complémentaires
Les heures complémentaires sont rémunérées au taux normal du salaire
horaire de l'ouvrier concerné. La rémunération de ces heures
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

### pc124-cao-2005-12-22-working-time p-3209e39e5276e8fa2f40dc0f (context by lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99)

```text
Artikel 43. § 1. Voor de ondernemingen bedoeld in Article 43. § 1 e r . Pour les entreprises visées à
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

### pc124-cao-2005-12-22-working-time p-dbcdc2276a50940e23cfc77b (cited by lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-ec2e9579-63cc-4886-8a11-073f70136469)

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

### pc124-cao-2005-12-22-working-time p-1cb175964a2c8a4ba378d5e7 (cited by lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-ec2e9579-63cc-4886-8a11-073f70136469)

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

### fps-employment-posting-sheet-pc124-en p-f0e8a44a011b49a422cf011f (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
case-posting-belgium/minimum-paid
4.4 Working hours organization
CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)
amended by the CLA of 8 October 2009 (96322) (R.D.13/06/2010 - B.O.G.20/08/2010)
amended by the CLA of26 June 2023 (181723) (R.D. 25/12/2023 -B.O.G. 23/01/2024)
(Art. 54 is amended by CLA 96322 and CLA 181723)
4.4.1 General principles
```

### fps-employment-posting-sheet-pc124-en p-453e541c5ea228bed0a9d6d6 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 5. The provisions of this Agreement shall apply to blue collar workers who are full-time employed.
```

### fps-employment-posting-sheet-pc124-en p-583fee2be53e569af42e5c0c (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 6. In compliance with the applicable procedures, the employer may adapt the production time, the
working hours and the schedules used in the company to the changes in the activity of the company.
4.4.2 Normal work regime 8 hours per day
```

### fps-employment-posting-sheet-pc124-en p-f83f5e647cffb7f5041aec3d (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 8. The normal working week is 40 hours and is spread over the first five days of the week with
compulsory rest on Saturday and Sunday.
4.4.3 9 hours per day – implementation
```

### fps-employment-posting-sheet-pc124-en p-dfd9a2b9f2ed8378dd703d34 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 7 of the R.D. No 213
```

### pc124-cao-2005-12-22-working-time p-5e30c0204028d7a496562ce2 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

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

### pc124-cao-2005-12-22-working-time p-5b4bec81a6f29b54a9e07fb5 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-ec2e9579-63cc-4886-8a11-073f70136469, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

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

### pc124-cao-2005-12-22-working-time p-ea9a12fc8486400494fa0966 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Artikel 9. Overeenkomstig artikel 7 van koninklijk Article 9. Conformément à l'article 7 de l'arrêté
besluit nr 213 van 26 september 1983 kan de da- royal n° 213 du 26 septembre 1983, la durée du
gelijkse arbeidsduur worden vastgesteld op 9 uren. travail peut être portée à 9 heures par jour.
```

### pc124-cao-2005-12-22-working-time p-849202d769a2bd0bd21c1405 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 7. § 1. Onder voorbehoud van de bijzonde- Article 7. § 1 e r . Sous réserve des dispositions
re bepalingen van deze collectieve arbeids- particulières prévues dans cette convention
overeenkomst worden de wijzigingen in de uurre- collective de travail, les modifications aux horaires
gelingen van de onderneming doorgevoerd over- de travail applicables dans l'entreprise s'effectuent
eenkomstig de wet van 8 april 1965 tôt instelling conformément aux dispositions de la loi du 8 avril
van de arbeidsreglementen. 1965 sur le règlement de travail.
```

### fps-employment-posting-sheet-pc124-en p-719be04aa876464aca2df40d (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-ec2e9579-63cc-4886-8a11-073f70136469)

```text
Art. 49. The additional hours of the week credit referred to in Art.16 or Art.30 shall be paid at the
normal rate of the hourly wage of the worker concerned.
The wage for these additional hours will be paid at the moment the full rest days are granted.
4.4.7 Other work regimes
```

### fps-employment-posting-sheet-pc124-en p-aa030808effcd61b2fe65905 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-ec2e9579-63cc-4886-8a11-073f70136469)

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

### fps-employment-posting-sheet-pc124-en p-fa00ea582478f59b5bb5fa7b (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-ec2e9579-63cc-4886-8a11-073f70136469)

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

### pc124-cao-2005-12-22-working-time p-6a4a6acde2616fc0174c6872 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-ec2e9579-63cc-4886-8a11-073f70136469)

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

### pc124-cao-2023-06-26-working-time-organisation p-c5a96c0153c34f6189fde5f2 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
II het sectoraal akkoord van 26 juni 2023, Il de l'accord sectoriel du 26 juin 2023,
II de arbeidswet van 16 maart 1971, Il de la loi du 16 mars 1971 sur le travail,
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 1
41 de wet van 17 maart 1987 en de collectieve 41 de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe arbeids- relatives à l'instauration de nouveaux régimes
regelingen in de ondernemingen. de travail dans les entreprises.
Hoofdstuk 3 - Wijzigingen van de cao van Chapitre 3 - Modifications à la CCTdu 22
22 december 2005 décembre 2005
```

### pc124-cao-2023-06-26-working-time-organisation p-85244ef82725765788e7f837 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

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

### pc124-cao-2023-06-26-working-time-organisation p-05855a55006c11c994b3134c (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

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

### pc124-cao-2014-09-11-student-saturday-work p-c04d81409493c53a50f6ece7 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
• het sectoraal akkoord van 10 april 2014, • de l'accord sectoriel du 10 avril 2014,
• de arbeidswet van 16 maart 1971, • de la loi du 16 mars 1971 sur le travail,
• de wet van 17 maart 1987 en de collectieve • de la loi du 17 mars 1987 et de la
arbeidsovereenkomst nr. 42 van 2 juni 1987 convention collective de travail n° 42 du 2
betreffende de invoering van nieuwe juin 1987 relatives à l'instauration de
arbeidsregelingen in de ondernemingen, nouveaux régimes de travail dans les
entreprises,
• het koninklijk besluit van 3 mei 1999 • de l'arrêté royal du 3 mai 1999 relatif à la
betreffende de bescherming van de protection des jeunes au travail,
jongeren op het werk,
• de CAO van 22 december 2005 betreffende • de la CCT du 22 décembre 2005 relative à
de arbeidstijdorganisatie (registratienummer l'organisation du temps de travail (n°
78810/C0/124); d'enregistrement 78810/C0/124);
• de CAO van 12 juni 2014 — modernisering • de la CCT du 12 juin 2014 — modernisation
van het arbeidsrecht (registratienummer du droit du travail (n° d'enregistrement
Studentenarbeid op zaterdag — CAO — 11/09/2014 — CCT — Travail des étudiants le samedi - 1
/C0/124). /C0/124).
Hoofdstuk 3. Voorafgaande formaliteiten Chapitre 3. Formalités préalables
```

### pc124-cao-2014-09-11-student-saturday-work p-7501ccc4566278d7b99bb676 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 4. De in artikel 1 van deze Article 4. L'employeur visé à l'article 1 er de
overeenkomst bedoelde werkgever die cette convention qui souhaite occuper des
studenten op zaterdag wenst tewerk te stellen étudiants le samedi conformément à l'article
overeenkomstig artikel 53bis van de CAO van 53bis de la CCT du 22 décembre 2005 est tenu
22 december 2005 is ertoe gehouden de d'en informer par écrit le Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction. Une
Bouwbedrijf schriftelijk hiervan op de hoogte te copie de ce courrier est également
brengen. Een kopie van deze brief wordt ook communiquée à la délégation syndicale lorsque
bezorgd aan de syndicale afvaardiging wanneer celle-ci existe dans l'entreprise.
die bestaat in het bedrijf.
Hoofdstuk 4. Veiligheidsregels Chapitre 4. Règles en matière de
sécurité
```

### pc124-cao-2014-09-11-student-saturday-work p-140dbe4cb05ef28e3466cd5e (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 5. Volgens de geldende veiligheidsre- Article 5. Conformément aux réglementations
glementering mogen studenten niet worden en vigueur en matière de sécurité, les étudiants
tewerkgesteld aan niet-toegestane activiteiten ne peuvent pas être occupé à des activités non
op basis van de Codex Welzijn (koninklijk autorisées sur la base du code du bien-être
besluit van 3 mei 1999 betreffende de (arrêté royal du 3 mai 1999 relatif à la protection
bescherming van jongeren op het werk). des jeunes au travail).
```

### pc124-cao-2009-10-08-working-time-amendment p-cbb77b635638f7e296100605 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Artikel 2. Deze overeenkomst heeft tôt doel de CAO Article 2. La présente convention a pour objet de
van 22 december 2005 betreffende de modifier la CCT du 22 décembre 2005 relative à
arbeidstijdorganisatie te wijzigen. l'organisation du temps de travail.
```

### pc124-cao-2009-10-08-working-time-amendment p-185983b95ce1a685f9468f56 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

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

### pc124-cao-2009-10-08-working-time-amendment p-dcbce402e73e173f235012f8 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
een vaste dag in de loop van de volgende week, le courant de la semaine suivante soit, par tranches
hetzij, per schijf van 8 uur, in voile dagen op een de 8 heures, sous forme de journées complètes un
maandag." lundi."
```

### pc124-cao-2009-10-08-working-time-amendment p-7c3d1b2fc7316ae46e927bf6 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Artikel 4. Deze overeenkomst treedt in werking op Article 4. Cette convention entre en vigueur le 1 e r
1 oktober 2009. Zij heeft dezelfde geldigheidsduur octobre 2009. Elle a une durée identique et des
en dezelfde opzeggingsmodaliteiten als de modalités de préavis identiques à la convention
collectieve arbeidsovereenkomst die zij wijzigt. collective de travail qu'elle modifie.
Wijziging arbeidstijdorganisatie - CAO - 08/10/2009 - CCT - Modification organisation temps de travail - 1
```

### pc124-cao-2023-06-26-working-time-organisation p-149e2b740d8f833b8d880bba (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Hoofdstuk 4 - Wijziging van de cao van 11 Chapitre 4 - Modification à la CCTdu 11
september 2014 septembre 2014
```

### fps-employment-posting-sheet-pc124-en p-d73ecbc01be3663b81e7fd2f (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 55. § 1. In derogation of the Article 4 of the Act of 6 April 1960 on the execution of building
activities, the limits for the beginning and end of the working day for companies, is set at 6 a.m. and 7
p.m.
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da; excerpt; retrieve the complete passage with source.passages)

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

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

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

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### pc124-cao-2023-06-26-working-time-organisation p-e7ddbc5d0e4d0221750d8750 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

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

### pc124-cao-2023-06-26-working-time-organisation p-d7e5b08b518595318aebcd1b (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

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

### pc124-cao-2014-09-11-student-saturday-work p-189c3f2443bd948b13928702 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 7. Studenten mogen niet worden Article 7. Les étudiants ne peuvent pas être
tewerkgesteld op zaterdag wanneer er occupés le samedi lorsqu'il y a du chômage
effectieve tijdelijke werkloosheid wegens temporaire effectif pour cause économique
economische reden is in de week van en durant la semaine et celle qui suit ce samedi.
volgend op die zaterdag.
Hoofdstuk 5 — Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-09-11-student-saturday-work p-737caa05983cc18140f14dab (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le
september 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée
worden opgezegd met inachtneming van een par l'une des parties, moyennant un préavis de
opzeggingstermijn van zes maanden. De six mois, signifié par lettre recommandée au
opzegging wordt betekend bij aangetekend Président de la Commission paritaire de la
schrijven, gericht aan de Voorzitter van het construction.
Paritair Comité voor het Bouwbedrijf.
Studentenarbeid op zaterdag — CAO — 11/09/2014 — CCT — Travail des étudiants le samedi - 2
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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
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

### collective-agreements-act-1968 p-eda07039b3a7c3ce65c89b6d (context by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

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
Dossiernummer : 1968120501
Naar boven
Naar boven
```

### collective-agreements-act-1968 p-0ce0a2af631d6b3b043b734b (cited by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Titel
1968120503
5 DECEMBER 1968. - Wet betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. (NOTA : Raadpleging van vroegere versies vanaf 20-10-1984 en tekstbijwerking tot 27-01-2023)
Publicatie: 15 januari 1969
Nummer: 1968120503
bladzijde: 267
Dossiernummer: 1968-12-05/01
Inwerkingtreding : 15 juli 1969
Erratum :Publicatie van 4 maart 1969, nummer 1968120509, ERRATUM
33 gearchiveerde versies
7896 uitvoeringbesluiten
```

### collective-agreements-act-1968 p-8506a55283c4d0b9a3f7fc13 (context by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Inhoudstafel
HOOFDSTUK I. _ INLEIDENDE BEPALINGEN.
```

### fps-employment-posting-sheet-pc124-en p-b226cfbdc65b440951ee4527 (context by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3)

```text
Art. 4. § 1. The contributions referred to in Article 2 are calculated on the total gross salary of the
workers and temporary staff members mentioned on the quarterly DMFA declaration.
```

### fps-employment-posting-sheet-pc124-en p-b4947b76065dcd2c8b7536c4 (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3)

```text
§ 2. When the employer and the worker to whom this agreement applies are not subject to the
quarterly DMFA declaration, the contributions referred to in Articles 2 and 3 are calculated on the
gross salary mentioned on a special declaration to be returned to the body referred to in Article 6.
Therefore, this employer must register at this body before the starting date of the work to be
performed which falls within the field of competence of the Joint Committee for the construction
sector. The special declaration justifying the amount of the contributions to be paid must be filed with
the body referred to in Article 6 no later than the last day of the month following each calendar quarter
to which the declaration relates.
JC 124 12
Latest modification: 13/10/2026
2.2.1.3 Administrative provisions
```

### fps-employment-posting-sheet-pc124-en p-6e51a45a0940e34c0a9c2c08 (context by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3)

```text
Art. 10. The collecting body (the non-profit making organisation called Employers’ Office for the
Organization and Supervision of the Welfare schemes (Office Patronal d'Organisation et de Contrôle
des Régimes de Sécurité d'Existence /Patronale Dienst voor Organisatie en Kontrole van de
Bestaanszekerheidsstelsels – OPOC/PDOK)) is responsible for providing the documents containing the
stamps to which workers are entitled and for which contributions were paid by their employer, in
accordance with chapter II of this agreement, for all quarters of the year of service in question. The
stamps, in accordance with Article 2, amount to 9% of the wages for the allocation of bad-weather
stamps.
```

### fps-employment-posting-sheet-pc124-fr p-56247a2ebd751fdcb452070c (context by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3)

```text
Art. 2. Les entreprises et les agences d'intérim visées à l'article 1 er sont redevables au Fonds de
sécurité d'existence des ouvriers de la construction d'une cotisation globale de 9,12% dont 9% sont
destinés à l'octroi de timbres fidélité à leurs ouvriers et 0,12% à couvrir les frais de gestion.
Art.4. § 1. Les cotisations visées à l’article 2 sont calculées sur la base des rémunérations brutes à
100% des ouvriers et intérimaires, figurant sur la déclaration DMFA trimestrielle.
```

### fps-employment-posting-sheet-pc124-fr p-c35d50a498a60e1e7bbb00c6 (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3)

```text
§2. Lorsque l'employeur et l'ouvrier auxquels la présente convention est applicable ne sont pas
soumis à la déclaration DMFA trimestrielle, les cotisations visées aux articles 2 et 3 sont calculées sur
la base de la rémunération brute mentionnée sur une déclaration spéciale à faire parvenir à
l'organisme visé à l'article 6 (l’Association sans but lucratif "Office patronal d'organisation et de
contrôle des régimes de sécurité d'existence" (en abrégé OPOC)).
À cet effet, l'employeur est tenu de se faire immatriculer auprès de cet organisme avant la date du
début des travaux à réaliser, relevant de la compétence de la Commission paritaire de la construction.
La déclaration spéciale justificative du montant des cotisations dues doit être transmise, au plus tard
le dernier jour du mois qui suit chaque trimestre civil auquel la déclaration se rapporte, à l'organisme
visé à l'article 6.
2.2.1.3 Dispositions d'ordre administratif
```

### fps-employment-posting-sheet-pc124-fr p-e9028d8bb747903c5ec59c85 (context by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3)

```text
Art. 10. L'organisme de perception (l'association sans but lucratif "Office patronal d'organisation et de
contrôle des régimes de sécurité d'existence" (en abrégé OPOC)) est chargé de produire les
documents contenant les timbres qui sont dus aux ouvriers et pour lesquels leur employeur a versé
les cotisations dues en application du chapitre II de la présente convention pour tous les trimestres de
l'exercice concerné.
Les timbres représentent, conformément à l’article 2, 9% de la rémunération pour l'octroi des timbres
intempéries.
```

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### fps-employment-posting-sheet-pc124-en p-28515294c67895ae608f94b3 (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3)

```text
Article 1. § 1. This CLA also applies to temporary workers employed by a company referred to in
paragraph 1 and to the temporary work agencies supplying them.
In accordance with the provision of Article12 of the Act of 24 July 1987 on temporary employment and
the supply of workers for a user, this agreement also applies to temporary workers employed by a
company referred to in paragraph 1 and to the temporary work agencies supplying them.
This CLA is not applicable to people employed with a student employment contract.
```

### fps-employment-posting-sheet-pc124-en p-da8e1e632877f43541dca2b3 (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3)

```text
§ 2. In accordance with Article 5 of the Act of 5 March 2002 implementing Directive 96/71/EC of the
European Parliament and of the Council of 16 December 1996 concerning the posting of workers in
JC 124 11
Latest modification: 13/10/2026
the framework of the provision of services and establishing a simplified system of social
documentation for undertakings posting workers to Belgium, the fidelity stamps and bad-weather
stamps referred to in this agreement are part of the salary and working conditions to be complied with
by any foreign employer posting workers to Belgium and whose activity falls within the competence of
the Joint Committee for the construction sector
The provisions of this agreement concerning the payment of the contributions and the allocation and
valuation of the fidelity stamps, however, do not apply to foreign employers located in one of the
Member States of the European Union, nor to the workers they temporarily post to Belgium if these
workers are already receiving benefits for their period of employment in Belgium, which are
comparable to the fidelity stamps.
A similar arrangement to the fidelity stamps implies that the employer, pursuant to the rules he is
subject to in his/her country, is obliged to pay a bonus on top of the normal wage (end-of-year bonus,
Christmas bonus or 13th month). Usually this bonus is granted every year and the amount
corresponds approximately to one month's salary. This does not concern allowances with regard to
the workers' annual holidays, nor secondment allowances. The provisions of this agreement
concerning the payment of the contributions and the allocation and valuation of the bad-weather
```

### fps-employment-posting-sheet-pc124-fr p-2d49c0ced609616351d8ab96 (context by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3)

```text
Art. 15. La présente convention collective de travail entre en vigueur le 1 er juillet 2014. Elle est conclue
pour une durée indéterminée
CP 124 11
Dernière adaptation: 13/10/2026
2.2 Primes/Indemnités
2.2.1 Timbres fidélité
CCT du 12 septembre 2013 (117345) (A.R. 28/04/2014 - M.B. 19/08/2014)
modifiée par la CCT du 14 février 2019 (151099) (A.R. 23/06/2019 –M.B. 11/07/2019)
Art.1§2 est modifié par la CCT 151099
Art.1§3 est ajouté par la CCT 151099
2.2.1.1 Champ d'application
```

### fps-employment-posting-sheet-pc124-fr p-dc807e46c9af2adbd467f22a (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3)

```text
Article 1er. § 1. La présente convention s'applique également aux intérimaires occupés chez une
entreprise visée à l'alinéa1er, et aux agences d'intérim qui les mettent à disposition.
Conformément à la disposition de l'article 12 de la loi du 24 juillet 1987 sur le travail temporaire, le
travail intérimaire et la mise de travailleurs à la disposition d'utilisateurs, cette convention s'applique
également aux intérimaires occupés chez une entreprise visée à l'alinéa 1, et aux agences d'intérim
qui les mettent à disposition.
La présente convention collective de travail ne s'applique pas aux occupations des personnes avec un
contrat d'occupation d'étudiants, visé au Titre VII de la loi du 3 juillet 1978 relative aux contrats de
travail.
```

### fps-employment-posting-sheet-pc124-fr p-e72561bcb6bb98560d00da61 (context by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3)

```text
§ 2. Conformément à l'article 5 de la loi du 5 mars 2002 transposant la directive 96/71/CE du
Parlement européen et du Conseil du 16 décembre 1996 concernant le détachement de travailleurs
effectué dans le cadre d'une prestation de services et instaurant un régime simplifié pour la tenue de
documents sociaux par les entreprises qui détachent des travailleurs en Belgique, les timbres fidélité
et les timbres intempéries visés par la présente convention appartiennent aux conditions de travail et
de salaire que doit respecter un employeur étranger qui occupe des travailleurs étrangers en Belgique
et dont l'activité relève de la compétence de la Commission paritaire de la construction.
Les dispositions de la présente convention concernant le paiement des cotisations et l'émission et la
valorisation des timbres fidélité ne s'appliquent toutefois pas à l'employeur étranger établi dans l'un
des Etats membres de l'Union européenne et aux ouvriers qu'il occupe temporairement en Belgique,
lorsque ces ouvriers bénéficient déjà, pour la période de leur occupation, d'avantages comparables
aux timbres fidélité.
Un régime comparable aux timbres fidélité implique que l'employeur est tenu, en application des
régimes en vigueur dans son pays, de payer en plus du salaire normal, une prime (prime de fin
d'année, prime de Noël ou 13ème mois). En général, il s'agit d'une prime qui est octroyée chaque
année et dont le montant correspond environ à un mois de salaire. Les indemnités relatives aux
vacances annuelles des travailleurs et les indemnités de détachement ne sont pas visées.
Les dispositions de la présente convention concernant le paiement des cotisations et l'émission et la
valorisation des timbres intempéries ne s'appliquent pas aux employeurs étrangers et aux ouvriers
qu'ils occupent temporairement en Belgique. L'employeur étranger reste tenu de respecter les
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-87219bd53a58b6fc85c2ecfa (context by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3, lk-125c40eb-b386-405a-9584-104d13e65065)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereen- Article 1 er. § 1 e. La présente convention collective
komst is van toepassing op de werkgevers en de de travail s'applique aux employeurs et ouvriers
arbeiders van de ondernemingen die onder de des entreprises relevant de la compétence de la
bevoegdheid van het Paritair Comité voor het Commission paritaire de la Construction.
Bouwbedrijf ressorteren.
Onder "arbeiders" wordt verstaan, de arbeiders en On entend par "ouvriers", les ouvriers et les
de arbeidsters. ouvrières.
Deze overeenkomst is eveneens van toepassing La présente convention s'applique également aux
op de uitzendkrachten tewerkgesteld bij een intérimaires occupés chez une entreprise visée à
onderneming bedoeld in het le lid, en op het l'alinéa l&, et aux agences d'intérim qui les mettent
uitzendkantoor dat hen ter beschikking stelt. à disposition.
In overeenstemming met de bepaling van artikel 12 Conformément à la disposition de l'article 12 de la
van de wet van 24 juli 1987 betreffende de tijdelijke loi du 24 juillet 1987 sur le travail temporaire, le
arbeid, de uitzendarbeid en het ter beschikking travail intérimaire et la mise de travailleurs à la
stellen van werknemers ten behoeve van disposition d'utilisateurs, cette convention
gebruikers, is deze overeenkomst eveneens van s'applique également aux intérimaires occupés
toepassing op de uitzendkrachten tewerkgesteld bij chez une entreprise visée à l'alinéa 1, et aux
een onderneming bedoeld in het le lid, en op het agences d'intérim qui les mettent à disposition.
uitzendkantoor dat hen ter beschikking stelt.
Deze CAO is niet van toepassing op de La présente convention collective de travail ne
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-4559eda960173cb7f0cdb102 (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3, lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c, lk-125c40eb-b386-405a-9584-104d13e65065)

```text
tewerkstellingen van personen met een s'applique pas aux occupations des personnes
arbeidsovereenkomst voor studenten, bedoeld in avec un contrat d'occupation d'étudiants, visé au
Titel VII van de wet van 3 juli 1978 betreffende de Titre VII de la loi du 3 juillet 1978 relative aux
arbeidsovereenkomsten. contrats de travail.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-206e94735a37712e7e019199 (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3, lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c, lk-125c40eb-b386-405a-9584-104d13e65065)

```text
§ 2. In overeenstemming met artikel 5 van de wet § 2. Conformément à l'article 5 de la loi du
van 5 maart 2002 tot omzetting van de richtlijn 5 mars 2002 transposant la directive 96/71/CE du
961711EG van het Europees Parlement en de Raad Parlement européen et du Conseil du
van 16 december 1996 betreffende de 16 décembre 1996 concernant le détachement de
terbeschikkingstelling van werknemers met het oog travailleurs effectué dans le cadre d'une prestation
op het verrichten van diensten, en tot invoering van de services et instaurant un régime simplifié pour
een vereenvoudigd stelsel betreffende het la tenue de documents sociaux par les entreprises
bijhouden van sociale documenten door qui détachent des travailleurs en Belgique, les
ondernemingen die in Belgié werknemers ter timbres fidélité et les timbres intempéries visés par
beschikking stellen, maken de getrouwheidszegels la présente convention appartiennent aux
en weerverletzegels bedoeld bij deze overeen- conditions de travail et de salaire que doit
Getrouwheids en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 1
-
komst deel uit van de arbeids- en loonvoorwaarden respecter un employeur étranger qui occupe des
na te leven door een buitenlandse werkgever die in travailleurs étrangers en Belgique et dont l'activité
Belgié gedetacheerde werknemers tewerkstelt en relève de la compétence de la Commission
wiens activiteit onder de bevoegdheid van het paritaire de la Construction.
Paritair Comité voor het Bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
```

### pc124-cao-2019-02-14-stamps p-3394423aebe19728bd0da889 (context by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3, lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c, lk-125c40eb-b386-405a-9584-104d13e65065)

```text
Artikel 1. Deze CAO is van toepassing op de Article 1er. La présente CCT est applicable aux
werkgevers en de arbeiders van de employeurs et aux ouvriers des entreprises qui
ondernemingen die behoren tot het Paritair Comité ressortissent à la Commission paritaire de la
voor het Bouwbedrijf. Construction.
Onder arbeiders wordt verstaan de arbeiders en de Par ouvriers, on entend les ouvriers et les
arbeidsters. ouvrières.
Deze cao heeft tot doel de cao van 12 september La présente CCT a pour but de modifier la CCT du
2013 betreffende de toekenning van 12 septembre 2013 relative à l'octroi des timbres
getrouwheidszegels en weerverletzegels fidélité et des timbres intempéries (numéro
(registratienummer: 117345/CO/124000) te d'enregistrement: 117345/CO/124000) afin de
wijzigen ten einde te bepalen dat buitenlandse déterminer que des employeurs étrangers satisfont
werkgevers door het verrichten van de Limosa- automatiquement à leur obligation de s'inscrire à
aangifte automatisch voldoen aan hun I'OPOC en faisant la déclaration Limosa.
inschrijvingsplicht bij POOK.
Hoofdstuk 2 ~ Wijzigende bepaling Chapitre 2 - Disposition modificative
```

### pc124-cao-2019-02-14-stamps p-09f29ea23ef097b3738792f7 (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3, lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c, lk-125c40eb-b386-405a-9584-104d13e65065)

```text
Artikel 2. Artikel 1, § 2 van de voormelde cao van Article 2. L'article 1er, §2 de la CCT précitée du 12
12 september 2013 wordt vervangen door de septembre 2013, est remplacés par les
volgende bepalingen: dispositions suivantes:
U§ 2. In overeenstemming met artikel 5 van de wet "§ 2. Conformément à l'article 5 de la loi du
van 5 maart 2002 tot omzetting van de richtlijn 5 mars 2002 transposant la directive 96/71/CE du
96/71/EG van het Europees Parlement en de Raad Parlement européen et du Conseil du
van 16 december 1996 betreffende de 16 décembre 1996 concernant le détachement de
terbeschikkingstelling van werknemers met het oog travailleurs effectué dans le cadre d'une prestation
op het verrichten van diensten, en tot invoering van de services et instaurant un régime simplifié pour
een vereenvoudigd stelsel betreffende het la tenue de documents sociaux par les entreprises
bijhouden van sociale documenten door qui détachent des travailleurs en Belgique, les
ondernemingen die in België werknemers ter timbres fidélité et les timbres intempéries visés par
beschikking stellen, maken de getrouwheidszegels la présente convention appartiennent aux
en weerverletzegels bedoeld bij deze overeen- conditions de travail et de salaire que doit
komst deel uit van de arbeids- en loonvoorwaarden respecter un employeur étranger qui occupe des
na te leven door een buitenlandse werkgever die in travailleurs étrangers en Belgique et dont l'activité
België gedetacheerde werknemers tewerkstelt en relève de la compétence de la Commission
wiens activiteit onder de bevoegdheid van het paritaire de la Construction.
Paritair Comité voor het Bouwbedrijf ressorteert.
Zegels buitenlandse werkgever -- CAO - 14.02.2019 - CCT - Timbres employeur étranger - 1
```

### pc124-cao-2019-02-14-stamps p-66e26472dc0a3b144dce0a0c (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3, lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c, lk-125c40eb-b386-405a-9584-104d13e65065)

```text
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
valorisatie van de getrouwheidszegels zijn evenwel l'émission et la valorisation des timbres fidélité ne
niet van toepassing op de buitenlandse werkgever s'appliquent toutefois pas à l'employeur étranger
gevestigd in één van de Lidstaten van de établi dans l'un des États membres de l'Union
Europese Unie, en op de arbeiders die zij tijdelijk in européenne et aux ouvriers qu'il occupe
België tewerkstellen, wanneer deze arbeiders, voor temporairement en Belgique, lorsque ces ouvriers
de periode van tewerkstelling in België, reeds bénéficient déjà, pour la période de leur
voordelen genieten, die vergelijkbaar zijn met de occupation, d'avantages comparables aux timbres
getrouwheidszegels. fidélité.
Een vergelijkbare regeling aan de Un régime comparable aux timbres fidélité
getrouwheidszegels houdt in dat de werkgever, in implique que l'employeur est tenu, en application
toepassing van de regelingen van kracht in zijn des régimes en vigueur dans son pays, de payer
land, verplicht is om bovenop het normale loon een en plus du salaire normal, une prime (prime de fin
Ir-
premie te betalen (eindejaarspremie, kerstpremie d'année"ou 13e mois). En général, il s'agit d'une
of 13e maand). Gewoonlijk gaat het om een premie prime qui est octroyée chaque année et dont le
die jaarlijks wordt toegekend en waarvan het montant correspond environ à un mois de salaire.
bedrag ongeveer overeenstemt met een Les indemnités relatives aux vacances annuelles
maandwedde. Niet bedoeld zijn vergoedingen met des travailleurs et les indemnités de détachement
```

### pc124-cao-2019-02-14-stamps p-7e97273d9b6875796b1c1dc1 (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3, lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c, lk-125c40eb-b386-405a-9584-104d13e65065)

```text
betrekking tot de jaarlijkse vakantie van de ne sont pas visées.
werknemer en detacheringsvergoedingen. II pC.IMC de Noé.C=
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
valorisatie van de weerverletzegels zijn niet van l'émission et la valorisation des timbres
toepassing op buitenlandse werkgevers en op de intempéries ne s'appliquent pas aux employeurs
arbeiders die zij tijdelijk in België tewerkstellen. De étrangers et aux ouvriers qu'ils occupent
buitenlandse werkgever blijft wel gehouden de temporairement en Belgique. L'employeur étranqer
algemene Belgische wettelijke bepalingen die de reste tenu de respecter les dispositions légales
toekenning van een volledig gewaarborgd dagloon générales belges qui assurent l'octroi d'un salaire
garanderen bij onderbreking van de arbeidsdag journalier garanti de manière complète en cas
wegens weerverlet.'te 't..e."'\')(2.C \-c:cel'l .
II d'interruption d'une journée de travail suite à des
intempéries."
```

### pc124-cao-2019-02-14-stamps p-1687a4f55f54c881ed9763ce (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3, lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c, lk-125c40eb-b386-405a-9584-104d13e65065)

```text
Artikel 3. Artikelivan de voormelde cao van 12 Article 3. L'article 1er de la CCT précitée du 12
september 2013 wordt aangevuld met een § 3 die septembre 2013, est complété avec un § 3 rédigé
als volgt luidt: comme suit:
"Een buitenlandse werkgever is gehouden zich in "Un employeur étranger est tenu de s'inscrire
te schrijven bij het in artikel 6 bedoelde auprès de l'organisme de perception visé à l'article
inningsorganisme. 6.
Een buitenlandse werkgever voldoet automatlsch Un employeur étranger satisfait à l'obligation
aan voormelde verplichting door het verrichten van précitée par le biais de la déclaration Limosa, en
de Limosa-aangifte, in toepassing van Hoofdstuk 8 application du Chapitre 8 du Titre IV de la Loi-
van Titel IV van de Programmawet (I) van 27 programme (I) du 27 décembre 2006, dans
december 2006, waarin "bouw" is aangeduid als laquelle il indique que la "construction" est la
aard van de diensten verricht in het kader van de nature des services effectués dans le cadre du
detachering in België en de vraag beantwoord is of détachement en Belgique et dans laquelle il
aan de arbeider een premie betaald wordt die répond également à la question de savoir si une
vergelijkbaar is met het in deze cao bedoelde prime comparable à l'avantage du timbre fidélité
voordeel van de getrouwheidszegel. visé par la présente CCT est versée à l'ouvrier.
Zegels buitenlandse werkgever -- CAO -14.02.2019 - CCT - Timbres employeur étranger - 2
Wanneer een buitenlandse werkgever een Lorsque un employeur étranger invoque un régime
vergelijkbare regeling inroept, beoordeelt het comparable, l'organisme de perception
voormelde inningsorganisme of die regeling al dan susmentionné juge si le régime est équivalent ou
```

### pc124-cao-2019-02-14-stamps p-aa7fe89b8fc30ba3f2df7fd7 (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3, lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c, lk-125c40eb-b386-405a-9584-104d13e65065)

```text
niet vergelijkbaar is overeenkomstig het non conformément à l'alinéa précédent, et
voorgaande lid, en deelt zijn bevindingen mee aan communique ses constatations à l'employeur
de buitenlandse werkgever. In voorkomend geval étranger. Le cas échéant, l'employeur étranger
bezorgt de buitenlandse werkgever aan het fournit des informations nécessaires
voormelde inningsorganisme, op verzoek van deze complémentaires à l'organisme de perception
laatste, de nodige bijkomende inlichtingen. susmentionné, à la demande de ce dernier.
De bevinding van het voormelde inningsorganisme La constatation de l'organisme de perception
dat de bepalingen van deze overeenkomst over de susmentionné que les dispositions de la présente
betaling van de bijdragen en de uitgifte en de convention concernant le paiement des cotisations
valorisatie van de getrouwheidszegels niet van et l'émission et la valorisation des timbres fidélité
toepassing zijn op een buitenlandse werkgever, ne s'appliquent pas à un employeur étranger, vaut
geldt slechts onder voorbehoud dat de Inspectie sous réserve que l'Inspection pour le Contrôle des
Toezicht Sociale Wetten geen vaststellingen doet lois sociales n'émette pas de constatations selon
waaruit zou blijken dat die buitenlandse werkgever lesquelles cet employeur étranger ne verse malgré
toch geen vergelijkbare premie betaalt." tout pas de prime comparable."
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2019-02-14-stamps p-9d63293b9d4e6ce0dfc6d6d8 (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3, lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c, lk-125c40eb-b386-405a-9584-104d13e65065)

```text
Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er
2019. janvier 2019.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 12 dénonciation sont identiques à celles de la CCT
september 2013 die zij wijzigt. précitée du 12 septembre 2013 qu'elle modifie.
Zegels buitenlandse werkgever -- CAO -14.02.2019 - CCT - Timbres employeur étranger - 3
```

### fps-employment-posting-sheet-pc124-en p-b641a094bbf258fd4fb1f27c (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3)

```text
stamps do not apply to foreign employers, nor to the workers they temporarily post to Belgium.
```

### fps-employment-posting-sheet-pc124-en p-4881192e1ddfe08b6ea02b3c (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3)

```text
§3. Foreign employers are required to register with the collecting body defined in Article 6. Foreign
employers automatically satisfy the aforementioned obligation by submitting the Limosa declaration,
pursuant to Chapter 8 of Title IV of the Programme act (I) of 27 December 2006, which refers to
'construction' as the nature of the services provided as part of the secondment in Belgium and
answers the question whether the worker is paid a bonus comparable to the fidelity stamp benefit
referred to in this collective labour agreement.
When the foreign employer invokes a similar arrangement, the aforementioned collecting body will
assess whether or not this arrangement is comparable in accordance with the previous paragraph and
will report its findings to the foreign employer. If necessary, the foreign employer will provide the
aforementioned collecting body with all necessary information at the latter's request. The finding of
the aforementioned collecting body that the provisions of this agreement on the payment of the
contributions and the allocation and valuation of the fidelity stamps do not apply to a foreign
employer, is only valid provided the Inspection unit ‘Control of Social Legislation’ finds no evidence
that shows that this foreign employer does not pay a comparable bonus after all.
2.2.1.2 Contributions intended to allocate the stamps
Art.2. The companies which are competent under Article 1 and the temporary work agencies must pay
to the Welfare Fund for the Construction Workers a global contribution of 9.12 %, 9 % of which is
intended to allocate the fidelity stamps to their workers while the remaining 0.12 % is intended to
cover the management costs.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-09ce2ace8ac3091c69eb5092 (context by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3, lk-125c40eb-b386-405a-9584-104d13e65065)

```text
weerverletzegel, hetzij de getrouwheidszegel al
uitgegeven heeft.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-68b84edbd3256fabbaeca251 (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3, lk-125c40eb-b386-405a-9584-104d13e65065, lk-fd548e1d-ba45-4533-8685-b737b49715e9)

```text
§ 2. Wanneer de werkgever en de arbeider waarop §2. Lorsque l'employeur et l'ouvrier auxquels la
deze overeenkomst van toepassing is niet présente convention est applicable ne sont pas
onderworpen zijn aan de driemaandelijkse DMFA- soumis à la déclaration DMFA trimestrielle, les
aangifte, worden de in artikel 2 en 3 bedoelde bij- cotisations visées aux articles 2 et 3 sont calculées
dragen berekend op de brutobezoldiging vermeld sur la base de la rémunération brute mentionnée
op een bijzondere aangiftestaat te bezorgen aan sur une déclaration spéciale à faire parvenir à
het in artikel 6 bedoelde organisme. Daartoe moet l'organisme visé à l'article 6. À cet effet,
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 3
deze werkgever zich bij dit organisme laten l'employeur est tenu de se faire immatriculer
inschrijven voor de aanvangsdatum van de uit te auprès de cet organisme avant la date du début
voeren werken die onder het bevoegdheidsgebied des travaux à réaliser, relevant de la compétence
van het Paritair Comité voor het Bouwbedrijf res- de la Commission paritaire de la construction. La
sorteren. De bijzondere aangifte met de verant- déclaration spéciale justificative du montant des
woording van het bedrag van de verschuldigde cotisations dues doit être transmise, au plus tard le
bijdragen moet uiterlijk de laatste dag van de dernier jour du mois qui suit chaque trimestre civil
maand na elk kalenderkwartaal waarop de aangifte auquel la déclaration se rapporte, à l'organisme
betrekking heeft bij het in artikel 6 bedoelde visé à l'article 6.
organisme ingediend worden.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-f7274968af4976245b559960 (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3, lk-125c40eb-b386-405a-9584-104d13e65065, lk-fd548e1d-ba45-4533-8685-b737b49715e9)

```text
Artikel 5. Bij ontstentenis van een DMFA-aangifte Article 5. En l'absence de déclaration DMFA ou de
of van een bijzondere aangiftestaat, of wanneer déclaration spéciale, ou en cas de déclaration
deze aangiften niet volledig of niet correct werden incomplète ou inexacte, l'organisme de perception
ingevuld, berekent het in artikel 6 bedoelde in- visé à l'article 6 établit d'office le décompte des
ningsorganisme van rechtswege het bedrag van de cotisations dues sur la base des éléments dont il
verschuldigde bijdragen op basis van de gegevens dispose ou après avoir obtenu auprès de
waarover het beschikt of nadat het aile daartoe l'employeur, qui est tenu de les lui fournir, tous les
nuttig geachte inlichtingen heeft ingewonnen bij de renseignements qu'il juge utiles à cette fin.
werkgever, die verplicht is deze te verstrekken.
Hoofdstuk 3- Inning en invordering van de Chapitre 3- Perception et recouvrement
voor de toekenning van de zegels des cotisations destinées à l'octroi des
bestemde bijdragen timbres
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-e9a21578915f7b5af45d0d58 (context by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3, lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c, lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39, lk-c04bf0f5-75ac-45ea-b58e-a18a073c3092, lk-2735bb1c-3c81-4de3-ace1-32452d976540, lk-125c40eb-b386-405a-9584-104d13e65065, lk-fd548e1d-ba45-4533-8685-b737b49715e9)

```text
Artikel 25. De Patronale Dienst voor Organisatie Article 25. Dans les conditions prévues à l'article
en Kontrole van de Bestaanszekerheidsstelsels, 23 des statuts du Fonds de sécurité d'existence
vereniging zonder winstbejag, is onder de bij artikel des ouvriers de la construction, l'Office patronal
23 van de statuten van het Fonds voor d'organisation et de contrôle des régimes de
Bestaanszekerheid van de Werklieden uit het sécurité d'existence, association sans but lucratif,
Bouwbedrijf gestelde voorwaarden, belast met de est chargé de l'organisation administrative,
administratieve, boekhoudkundige en financiôle comptable et financière des opérations résultant de
organisatie van de verrichtingen welke voortvloeien l'application de la présente convention collective
uit de toepassing van deze collectieve de travail.
arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde Il se fait notamment remettre par les organismes
betalingsinstellingen, de nodige rechtvaardigings- de paiement visés à l'article 21 les états justificatifs
staten met het oog op de toekenning van de nécessaires en vue de leur faire attribuer les
bedragen die deze instellingen nodig hebben om sommes dont ces organismes ont besoin pour faire
hun verplichtingen na te komen. face à leurs obligations.
Hoofdstuk 8 — Geldigheidsduur Chapitre 8 — Durée de validité
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-47f50c9971774ba4fd72f2c4 (cited by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3, lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c, lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39, lk-c04bf0f5-75ac-45ea-b58e-a18a073c3092, lk-2735bb1c-3c81-4de3-ace1-32452d976540, lk-125c40eb-b386-405a-9584-104d13e65065, lk-fd548e1d-ba45-4533-8685-b737b49715e9)

```text
Artikel 24. Deze collectieve arbeidsovereenkomst Article 24. La présente convention collective de
treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les
bepalingen over het opmaken en verzenden van nouvelles dispositions concernant l'élaboration et
de documenten van de zegels zijn van toepassing l'envoi des documents des timbres s'appliquent à
voor elke uitgifte van zegels vanaf die datum, ook toutes les émissions de timbres à partir de cette
met betrekking tot voorbije dienstjaren. date, y compris celles relatives aux exercices
précédents.
Deze overeenkomst vervangt de collectieve La présente convention remplace la convention
arbeidsovereenkomst van 13 september 2007 collective de travail du 13 septembre 2007 relative
betreffende de toekenning van getrouwheidszegels à l'octroi des timbres fidélité et intempéries
en weerverletzegels (registratienummer: (numéro d'enregistrement: 87528/C0/1240000).
87528/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée,
dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peut, en tout temps, être
aangepast aan bepalingen van andere in het mise en concordance avec les dispositions
Paritair Comité voor het Bouwbedrijf gesloten d'autres conventions collectives de travail conclues
collectieve arbeidsovereenkomsten. au sein de la Commission paritaire de la
construction.
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 9
cI
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-fc784ce7de3cc8dd1b9a553d (context by lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3, lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c, lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39, lk-c04bf0f5-75ac-45ea-b58e-a18a073c3092, lk-2735bb1c-3c81-4de3-ace1-32452d976540, lk-125c40eb-b386-405a-9584-104d13e65065, lk-fd548e1d-ba45-4533-8685-b737b49715e9)

```text
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties,
in achtneming van een opzeggingstermijn van 2 moyennant un préavis de deux ans. La
jaar. De opzegging wordt betekend bij dénonciation est signifiée par lettre recommandée,
aangetekend schrijven, gericht aan de Voorzitter adressée au président de la Commission paritaire
van het Paritair Comité voor het Bouwbedrijf. de la Construction.
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 10
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-7c2331d36f16420c62f5465e (cited by lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c)

```text
valorisatie van de zegels zijn evenwel niet van l'émission et la valorisation des timbres ne
toepassing op de buitenlandse werkgever s'appliquent toutefois pas à l'employeur étranger
gevestigd in één van de Lidstaten van de établi dans l'un des États membres de l'Union
Europese Unie, en op de arbeiders die zij tijdelijk in européenne et aux ouvriers occupés
Belgié tewerkstellen, wanneer deze arbeiders, voor temporairement en Belgique, lorsque ces ouvriers
de periode van tewerkstelling in Belgiô, reeds bénéficient déjà, pour la période de leur
voordelen genieten, die vergelijkbaar zijn met de occupation, d'avantages équivalents aux timbres
weerverlet- en de getrouwheidszegels, in intempéries et fidélité, en application des régimes
toepassing van de regelingen waaraan hun auxquels leur employeur est soumis dans le pays
werkgever in zijn land van vestiging is où il est établi.
onderworpen,
De buitenlandse werkgever is gehouden zich in te L'employeur étranger est tenu de s'inscrire auprès
schrijven bij het in artikel 6 bedoelde de l'organisme de perception visé à l'article 6 au
inningsorganisme via het aanmeldingsformulier moyen du formulaire de déclaration disponible sur
beschikbaar op de Limosa-website (rubriek 'andere le site web Limosa (rubrique "autres obligations à
verplichtingen waaraan moet voldaan worden') of remplir") ou pouvant être obtenu auprès de
te verkrijgen bij het voormelde inningsorganisme. l'organisme de perception. Sur ce formulaire,
De werkgever duidt in het formulier aan of een l'employeur indique si un régime équivalent
vergelijkbare regeling al dan niet van toepassing is. s'applique ou non. Il fournit, le cas échéant, toutes
Hij bezorgt, in voorkomend geval, aile nodige les informations nécessaires à l'organisme de
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-cc1d96d38dc79a178d98b200 (context by lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c)

```text
inlichtingen aan het voormelde inningsorganisme. perception susmentionné.
Wanneer de buitenlandse werkgever een Lorsque l'employeur étranger sollicite un régime
vergelijkbare regeling inroept, beoordeelt het équivalent, l'organisme de perception
voormelde inningsorganisme of die regeling al dan susmentionné juge si le régime est équivalent ou
niet vergelijkbaar is. Het deelt zijn bevindingen non. Il communique ses constatations à
mee aan de buitenlandse werkgever die slechts l'employeur étranger, lesquelles valent uniquement
gelden onder voorbehoud dat de Inspectie sous réserve que l'Inspection pour le Contrôle des
Toezicht Sociale Wetten geen vaststellingen doet lois sociales n'émette pas de constatations selon
waaruit zou blijken dat zijn arbeiders niet het lesquelles ses ouvriers ne reçoivent pas l'avantage
voordeel ontvangen waarop zij recht hebben. auquel ils ont droit.
Hoofdstuk 2- Bijdragen bestemd voor de Chapitre 2- Cotisations destinées à
toekenning van zegels l'octroi des timbres
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-1ef41c6bbcd5b0a7d417d581 (cited by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
artikel 11, 2e lid, 1°, vastgestelde dienstjaar, l'article 11, alinéa 2, 10, s'il s'agit du timbre
ais het de getrouwheidszegel betreft; fidélité;
2° 29 april volgend op het einde van het in artikel 2° le 29 avril suivant la fin de l'exercice fixé à
11, 2e lid, 2°, vastgestelde dienstjaar, ais het l'article 11, alinéa 2, 2°, s'il s'agit du timbre
de weerverletzegel betreft. intempéries.
Het voormelde inningsorganisme stuurt tegelijk het L'organisme de perception précité envoie en
in artikel 10, 3e lid bedoelde overzichtsdocument même temps à l'employeur le document de
aan de werkgever. synthèse visé à l'article 10, alinéa 3.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-ec04cd92792c0a37d686fd24 (cited by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Article 14. Par dérogation à l'article précédent,
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-a53ae21f60efea458caa6e72 (cited by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Artikel 14. Voor de arbeiders die in het dienstjaar
pour les ouvriers qui, au cours de l'exercice, ont
naar Belgié werden gedetacheerd in dienst van
été détachés en Belgique au service d'un
een buitenlandse werkgever, wordt, in afwijking op
employeur étranger, le document visé à l'article 10,
het vorige artikel, het in artikel 10, le lid bedoelde
1' alinéa est envoyé à l'employeur ou à son
document aan de werkgever of diens
représentant en Belgique.
vertegenwoordiger in Belgié opgestuurd.
De buitenlandse werkgever of diens L'employeur étranger ou son représentant en
vertegenwoordiger in Belgié zijn gehouden het Belgique sont tenus de remettre le document aux
document aan de betrokken arbeiders te ouvriers concernés au plus tard à la date indiquée
overhandigen uiterlijk op het in vorig artikel
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 6
ci
vermelde data. à l'article qui précède.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-6d40a2ca2c7dfa47ef546b82 (context by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Article 15. Si l'ouvrier n'a pas reçu son document
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-2b7d06506ac1239a240bde21 (cited by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
artikel 10, le lid bedoelde document op en stuurt
plus tard:
het naar de arbeider, uiterlijk op:.
10 31 oktober volgend op het einde van het in 10 le 31 octobre suivant la fin de l'exercice fixé à
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-c3dd5a8375a28c03ad157055 (context by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Artikel 13. Op het einde van het dienstjaar maakt
perception visé à l'article 6 établit le document visé
het in artikel 6 bedoelde inningsorganisme het in
à l'article 10, 1 "alinéa et l'envoie à l'ouvrier, au
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-fac020676ab1e47bab2a969e (context by lk-c04bf0f5-75ac-45ea-b58e-a18a073c3092)

```text
Article 16. Si la non-réception du document est
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-eba264ac26e15e54d8017a3b (cited by lk-c04bf0f5-75ac-45ea-b58e-a18a073c3092)

```text
Artikel 16. Indien het niet ontvangen van het
due à la défaillance de l'employeur, l'ouvrier
document te wijten is aan het in gebreke blijven
demande à son employeur de régulariser
van de werkgever, verzoekt de arbeider zijn
immédiatement la situation et, en l'absence d'une
werkgever om de situatie onmiddellijk te
régularisation, introduit une plainte auprès de
regulariseren en dient, bij het uitblijven van een
l'Inspection pour le Contrôle des lois sociales.
regularisatie, klacht in bij de Inspectie Toezicht
Sociale Wetten.
Indien de arbeider zes maand na de in artikel 14 Si, malgré ces démarches, l'ouvrier n'a pas été
vastgestelde data, in weerwil van de gedane mis, six mois après les dates fixées à l'article 14,
stappen nog niet in het bezit werd gesteld van zijn en possession de son document, il lui incombe
document, behoort hij een verzoekschrift in te d'introduire une requête au Fonds de sécurité
dienen bij het Fonds voor Bestaanszekerheid van d'existence des ouvriers de la construction en vue
de Werklieden uit het Bouwbedrijf met het oog op d'obtenir l'intervention supplétive dudit fonds, en
de aanvullende tussenkomst van dit fonds. Bij dit joignant à sa requête toutes les indications
verzoekschrift voegt hij aile nodige inlichtingen in nécessaires concernant la plainte déposée à
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-899aa20b7d039fd3d00875f0 (cited by lk-c04bf0f5-75ac-45ea-b58e-a18a073c3092)

```text
verband met de ten laste van zijn werkgever charge de son employeur.
ingediende klacht.
Ais het verzoek gegrond is, levert het Fonds voor Si la requête est fondée, le Fonds de sécurité
Bestaanszekerheid van de Werklieden uit het d'existence des ouvriers de la construction délivre
Bouwbedrijf de arbeider een zogeheten à l'ouvrier un document dit "contentieux"
"geschillendocument" af die overeenstemt met de correspondant à la valeur du timbre mérité.
waarde van de verdiende zegel.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-22e8117ab476a7242836c248 (cited by lk-c04bf0f5-75ac-45ea-b58e-a18a073c3092)

```text
Artikel 17. Als het niet ontvangen van het Article 17. Si la non-réception du document est
document te wijten is aan het faillissement van de due à la faillite de l'employeur, l'ouvrier introduit
werkgever, dan dient de arbeider zijn directement sa créance pour timbres auprès du
schuldvordering voor zegels rechtstreeks in bij het Fonds de sécurité d'existence des ouvriers de la
Fonds voor Bestaanszekerheid van de Werklieden construction dans les quarante-cinq jours à dater
uit het Bouwbedrijf binnen vijfenveertig dagen na du jugement déclaratif de la faillite.
het vonnis waarin het faillissement werd
uitgesproken.
Ais de schuldvordering bewezen is, overhandigt Si la créance est prouvée, le Fonds de sécurité
het Fonds voor Bestaanszekerheid van de d'existence des ouvriers de la construction délivre
Werklieden uit het Bouwbedrijf aan de arbeider à l'ouvrier un document dit "contentieux"
een zogeheten "geschillendocument" welke correspondant à la valeur du timbre mérité.
overeenstemt met de waarde van de verdiende
zegel.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-057cf4107e1ce7828284160a (context by lk-c04bf0f5-75ac-45ea-b58e-a18a073c3092)

```text
Article 18. Si la non-réception du document est
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-a0ac0d9e8a9b0ba3c39fd1b0 (context by lk-2735bb1c-3c81-4de3-ace1-32452d976540)

```text
artikel 17 afgeleverde zegels gebeurt uiterlijk één conformément à l'article 17 se fait au plus tard un
jaar na de datum van de uitspraak van het an après la date du jugement déclaratif de la
faillissement. faillite.
Hoofdstuk 7 — Algemene bepalingen Chapitre 7 — Dispositions générales
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-0a9a894e8480564bd766f427 (cited by lk-2735bb1c-3c81-4de3-ace1-32452d976540)

```text
Artikel 24. De in artikel 1 bedoelde werkgevers en Article 24. Les employeurs et les agences
uitzendkantoren dienen de richtlijnen na te leven d'intérim visés à l'article ler sont tenus de se
die door het in artikel 6 bedoelde inningsorganisme conformer aux instructions diffusées par
worden verspreid in uitvoering van deze collectieve l'organisme de perception visé à l'article 6 en
arbeidsovereenkomst. exécution de la présente convention collective de
travail.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-898952e792fb026a51b9d2c7 (context by lk-fd548e1d-ba45-4533-8685-b737b49715e9)

```text
Artikel 6. Conform artikel 20 van zijn statuten, Article 6. Conformément à l'article 20 de ses
belast het Fonds voor Bestaanszekerheid van de statuts, le Fonds de sécurité d'existence des
Werklieden uit het Bouwbedrijf de vereniging ouvriers de la construction charge l'association
zonder winstbejag "Patronale Dienst voor sans but lucratif "Office patronal d'organisation et
Organisatie en Kontrole van de Bestaans- de contrôle des régimes de sécurité d'existence"
zekerheidsstelsels" (afgekort P.D.O.K.) waarvan (en abrégé OPOC), prévu par l'article 23 des
sprake in artikel 23 van bovengenoemde statuten, statuts précités, des opérations de perception et de
met de inning en invordering van de bij de artikelen recouvrement des cotisations visées aux articles 2
2 en 3 beoogde bijdragen. et 3.
```

