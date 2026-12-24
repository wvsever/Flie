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
  "seconds": 15.1,
  "detail": "run by the remote factory executor at 20ee02a0698d842403edfbfb8eaebe507c23b270"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.2,
  "detail": "run by the remote factory executor at 20ee02a0698d842403edfbfb8eaebe507c23b270"
 }
]
```

## lk-b9f52ff1-9433-4230-af34-ef4c5945fe34

- inputSha256: `6daea04b91141768c3ac7d434746d3a79a7e873842698bc729c40ec072bfc47a`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-38e43ef97449a22d00ab782e (context), pc124-cao-2005-12-22-working-time/p-1849c5baf5d6db235754f039 (cited), pc124-cao-2005-12-22-working-time/p-54ec1d8e8e9b75c45aece36f (context), pc124-cao-2005-12-22-working-time/p-cf7c66e1a3dbc376f16d5cdb (cited), pc124-cao-2005-12-22-working-time/p-d86577e0f8f7fcf818ce6c9e (context), pc124-cao-2005-12-22-working-time/p-d9f099b91c976447a678d7f0 (context), pc124-cao-2005-12-22-working-time/p-e2db08d34282da7902190d11 (cited), pc124-cao-2005-12-22-working-time/p-d050abf11ea8d4ea91c1eae8 (context), pc124-cao-2005-12-22-working-time/p-3ba15eca58d433cf80044346 (cited), pc124-cao-2005-12-22-working-time/p-54cefeb0979dbce8e3a684c4 (context), pc124-cao-2005-12-22-working-time/p-c9f442b0abdf03a5b4927ceb (cited), pc124-cao-2005-12-22-working-time/p-a1d4109a1c083e9bbf7cac51 (context), pc124-cao-2005-12-22-working-time/p-6b2e66618321392ca760a658 (cited), pc124-cao-2005-12-22-working-time/p-d9c290d7377fcd5f6a5c021c (cited), pc124-cao-2005-12-22-working-time/p-66f7e95f05c931c4d4ca0790 (cited), pc124-cao-2005-12-22-working-time/p-a232d4e72596bde805b2a7f4 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9f52ff1-9433-4230-af34-ef4c5945fe34","kind":"reference","title":"PC 124 working-time CAO 2005 annex: model adhesion agreement and act to the 9-hour-day flexible week, including monthly sending of performance statements to the Fund","actor":{"text":"PC 124 undertaking adhering to the sector flexible week (9 hours a day) by collective adhesion agreement or, for small undertakings without union delegation, by adhesion act.","evidenceIds":["e1","e3","e13","e16"]},"action":{"text":"The model forms record the regime (weekly time up to +5 hours; at most one extra hour a day above the normal daily time; 40-hour average kept only through paid rest days; extra hours paid when the rest is granted) and the employer's undertakings not to apply the statutory flexible week of art. 20bis Labour Act, to draw up monthly performance statements and send them every month to the construction workers' Fund (Fonds voor Bestaanszekerheid), and to provide supporting information on the Fund's request so it can check the rest days.","evidenceIds":["e4","e5","e6","e7","e9","e10","e11","e14","e15"]},"conditions":[{"text":"Sent in duplicate (original and certified copy) for approval by the restricted committee; the collective agreement is signed by the representative unions; the act is only for undertakings under 50 workers without delegation.","evidenceIds":["e1","e2","e3","e16"]}],"timing":[{"text":"12-month reference period stated in the form; validity at least one, possibly two, 12-month application periods.","evidenceIds":["e8","e12"]}],"quantities":[{"text":"+5 hours a week; +1 hour a day.","evidenceIds":["e4","e5","e15"]}],"limitations":["Research package rq-e4ff7df2c21778288b7252d8e79cad91. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","The model forms are annexes to the CAO (layout extraction, single-column Dutch text). A model form restates the CAO and is not an independent legal source; where it adds an element not found in the CAO body (noted below) that element's status is uncertain.","The monthly sending of performance statements to the Fund matches art. 22 of the CAO (Fund sets deadlines and modalities, not read here; Fund now Constructiv). Not every assigned form passage is quoted: the 9-hour act's rest-day and payment wording repeats the agreement. Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1849c5baf5d6db235754f039","quote":"Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1849c5baf5d6db235754f039","quote":"dubbel exemplaar (origineel en een door de werkgever voor eensluidend verklaarde kopie),"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf7c66e1a3dbc376f16d5cdb","quote":"Deze overeenkomst moet worden ondertekend door een vertegenwoordiger van elk van de vakorganisaties die"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e2db08d34282da7902190d11","quote":"1. Mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 5 uur worden"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e2db08d34282da7902190d11","quote":"ten belope van maximum één bijkomend uur per dag4."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e2db08d34282da7902190d11","quote":"3. Wordt de gemiddelde wekelijkse arbeidsduur van 40 uur op jaarbasis nageleefd door"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e2db08d34282da7902190d11","quote":"Het loon voor de bijkomende uren wordt betaald op het ogenblik dat de inhaalrust wordt"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-3ba15eca58d433cf80044346","quote":"Artikel 7. De période van 12 maanden waarbinnen de gemiddelde wekelijkse arbeidsduur"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9f442b0abdf03a5b4927ceb","quote":"1. de wettelijke regeling van de flexibele arbeidsweek (art. 20bis van de wet van 16/03/1971)"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9f442b0abdf03a5b4927ceb","quote":"3. de maandelijkse prestatiestaten6 op te maken en elke maand op te sturen naar het Fonds"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9f442b0abdf03a5b4927ceb","quote":"4. op vraag van het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6b2e66618321392ca760a658","quote":"tweede toepassingsperiode van 12 maanden kan worden toegepast"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d9c290d7377fcd5f6a5c021c","quote":"• In toepassing van de sectorale regeling van de flexibele arbeidsweek"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d9c290d7377fcd5f6a5c021c","quote":"nageleefd doortoekenning van betaalde rustdagen."},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-66f7e95f05c931c4d4ca0790","quote":"D.w.z. één uur meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur."},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d9c290d7377fcd5f6a5c021c","quote":"Dit model van toetredingsakte kan slechts worden gebruikt door de bouwondernemingen die minder dan 50"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e17"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10, Art. 1, Art. 5, Art. 7, Art. 9."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-dc71afc9-dcf8-4124-b83e-682be982db41

- inputSha256: `619c0879009af1e511c0496ce7d3dc91bc1dc5673636cb9f71ade63bb986748c`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-b153d12455d58d2ada9e42d9 (context), pc124-cao-2005-12-22-working-time/p-6c388900dec589d2c7826aa3 (cited), pc124-cao-2005-12-22-working-time/p-8f4ee4c3eddcd42a66f77c33 (context), pc124-cao-2005-12-22-working-time/p-63d3123d63bc90c984f5ded3 (cited), pc124-cao-2005-12-22-working-time/p-48b823c28ee12ee5dd86147b (cited), pc124-cao-2005-12-22-working-time/p-ff4fab2d9dc9040a3b4f4f8e (context), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (context), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (cited), pc124-cao-2005-12-22-working-time/p-ea9a12fc8486400494fa0966 (context), pc124-cao-2005-12-22-working-time/p-8afbcd50ed5009305b0cc396 (context), pc124-cao-2005-12-22-working-time/p-cf2f751f43d0143cd8c7a445 (cited), pc124-cao-2005-12-22-working-time/p-754ec217d2a1f4ba5a2c3ba9 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-6659d7a48c2b2e4415c92d90 (context), pc124-cao-2005-12-22-working-time/p-8d43180c1e291ba7b813dab0 (cited), pc124-cao-2005-12-22-working-time/p-0a89fd782f07537666431001 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc71afc9-dcf8-4124-b83e-682be982db41","kind":"threshold","title":"PC 124 working-time CAO 2005 arts. 13 and 16: sector flexible week — weekly time up to 5 hours above 40, at most 1 extra hour a day Monday to Friday","actor":{"text":"Employer of a PC 124 undertaking that has joined the sector flexible-week regime (9 hours a day) under chapter 6 of the CAO.","evidenceIds":["e5","e13"]},"action":{"text":"May adapt the normal weekly working time (40 hours, art. 8) to production needs by increasing it by at most 5 hours; the weekly credit of extra hours is used Monday to Friday, at most 1 hour a day above the daily working time in the work rules. The regime's stated purpose (art. 13) is to reduce temporary-unemployment days and overtime through flexible schedules; this purpose is not a condition of its use.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"Applies only after the employer has joined the sector regime under chapter 6; using it implies giving up the general flexible-week regime of art. 20bis Labour Act for the application period (art. 15).","evidenceIds":["e13","e14"]},{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e18","e19","e20"]}],"timing":[{"text":"CAO in force 1 January 2006.","evidenceIds":["e15"]}],"quantities":[{"text":"Normal week 40 hours over Monday to Friday; credit up to +5 hours a week, at most +1 hour a day.","evidenceIds":["e8","e10","e12","e16","e17"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Arts. 8, 15 and 20 (e12-e14) are context passages. The extra hours are compensated by rest days (separate proposition) and paid at the normal hourly rate when the rest is granted (art. 49, not in the package). Evidence e16-e17 quotes the French-language model adhesion act(s) annexed to the CAO (single-column pages), not the Dutch column.","LR5 improvement 2026-12-11: added the scope of art. 5 (passage p-4cbccd595557cf3aa1728443, context): the provisions of the agreement apply only to the art. 1 workers employed full-time. Art. 5 covers all provisions of the agreement and is not changed by the archived amending agreements of 8 October 2009, 12 June 2014 and 26 June 2023.","LR5 improvement 2026-12-11: the art. 13 objective moved from the conditions to the action, as a statement of purpose rather than a prerequisite.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That decree is not archived and was not read, so binding force beyond the signatory organisations and their members remains unverified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6c388900dec589d2c7826aa3","quote":"Artikel 13. De sectorale regeling van de flexibele"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6c388900dec589d2c7826aa3","quote":"vermindering van het aantal dagen tijdelijke werk-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6c388900dec589d2c7826aa3","quote":"loosheid en de beperking van de overuren, door"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6c388900dec589d2c7826aa3","quote":"een flexibele aanpassing van de uurregelingen."},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"regeling van de flexibele arbeidsweek mag de"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"werkgever de bij artikel 8 bedoelde wekelijkse"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"productie door deze wekelijkse duur met maximum"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"5 uur te verhogen"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"uren wordt gebruikt in de loop van maandag tôt"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"vrijdag, ten beloop van maximaal 1 uur per dag ten"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"opzichte van de in het arbeidsreglement voorziene"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"vastgesteld op 40 uren en is verdeeld over de"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"sectorale regeling is toegetreden volgens de pro-"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-63d3123d63bc90c984f5ded3","quote":"wordt gedaan van de toepassing van de in artikel"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8d43180c1e291ba7b813dab0","quote":"augmentée à concurrence d'un nombre maximum de 5 heures."},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8d43180c1e291ba7b813dab0","quote":"complémentaire par jour au maximum5."},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e21"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 13, Art. 16, Art. 8, Art. 20, Art. 15, Art. 58, Art. 10, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f7267aaa-4d51-433a-84a9-945468ee851d

- inputSha256: `f970c95afdf0db662130814b3e32fe9e84cb03871e1b1ffd5f25fb807c74f031`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-8d43180c1e291ba7b813dab0 (context), pc124-cao-2005-12-22-working-time/p-0a89fd782f07537666431001 (cited), pc124-cao-2005-12-22-working-time/p-d874513d79c7468c0ea331da (context), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (context), pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (cited), pc124-cao-2005-12-22-working-time/p-5c90e93e41e1fa77bf18743b (cited), pc124-cao-2005-12-22-working-time/p-e5d66ea11cd43200b45c0dd7 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7267aaa-4d51-433a-84a9-945468ee851d","kind":"financial","title":"PC 124 sectoral flexible week: extra hours paid at the normal hourly rate when the rest days are granted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-0a89fd782f07537666431001","quote":"Les heures complémentaires sont rémunérées au taux normal du salaire"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-0a89fd782f07537666431001","quote":"horaire de l'ouvrier concerné. La rémunération de ces heures"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"est payée au moment de l'octroi des jours com-"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"être payée au plus tard au premier jour de paie qui"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"Article 49. Les heures complémentaires du crédit"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"hebdomadaire visé aux articles 16 ou 30 sont"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"rémunérées au taux normal du salaire horaire de"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"plets de repos visés aux articles 17 ou 32, § 2 et 3."},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"actor":{"text":"PC 124 employer applying the sectoral flexible-week regime.","evidenceIds":["e1"]},"action":{"text":"Pays the extra hours of the weekly credit at the worker's normal hourly rate, at the time the full compensatory rest days are granted (art. 49; the annexed model form repeats it). Art. 49 covers the weekly credit of art. 16 (flexible week) and of art. 30 (10-hours-a-day regime), with rest days under art. 17 or art. 32 §§ 2-3.","evidenceIds":["e5","e6","e7","e8","e1","e2","e3"]},"conditions":[{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"If the rest cannot be granted before the employment contract ends, the extra hours are paid at the latest on the first pay day after the end of the contract (operative Art. 50, context).","evidenceIds":["e4"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. No royal decree making it generally binding is among the archived sources (searched docs/legal-knowledge/generated/sources/ for decrees naming this agreement), so its binding status beyond the signatory organisations and their members was not verified.","Later PC 124 agreements archived in the repository amend this CAO (12 June 2014 and 26 June 2023, notably Art. 53bis and Art. 54); whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","Only the beginning of the payment sentence is in the assigned passage; Art. 49 and Art. 50 are outside this package and cited as context. No overtime premium is stated for these extra hours; this is not a statement about overtime under the Labour Act.","The operative rule is art. 49 of the main 2005 agreement (passage p-c32737637b3f1b2b4519b300), now quoted; the annexed model form (e1-e2) repeats it. Proposition lk-e9907407-788a-417b-97f1-497f36eb6fc8 covers art. 50 (payment at the latest on the first pay day after the contract ends), which is the exception stated here, and should be read together with this one.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","LR5 improvement 2026-12-11: added the scope of art. 5 (passage p-4cbccd595557cf3aa1728443, context): the provisions of the agreement apply only to the art. 1 workers employed full-time. Art. 5 covers all provisions of the agreement and is not changed by the archived amending agreements of 8 October 2009, 12 June 2014 and 26 June 2023.","LR5 improvement 2026-12-11: art. 49 quoted as the primary evidence (it also covers the 10-hours-a-day credit of art. 30), and the cross-reference to lk-e9907407 corrected to art. 50.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That decree is not archived and was not read, so binding force beyond the signatory organisations and their members remains unverified."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10, Art. 49, Art. 50, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3642b7cf-be2f-4b7a-af7c-c09294afad29

- inputSha256: `41fbace4678d75c77715c8061448c8d3fd2f4e5a81998603b7c443a1d90b98c3`
- dependencyDigests: `{}`
- passages: pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-898952e792fb026a51b9d2c7 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e73b13cfd96eeeb6f8c4bba6 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-57200b9ccafdb4d5dc6ab68c (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e4ddcc05045f1f43fe4ef40f (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-b6db89496f98da9b83db858d (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-87219bd53a58b6fc85c2ecfa (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-4559eda960173cb7f0cdb102 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-206e94735a37712e7e019199 (context), pc124-cao-2019-02-14-stamps/p-3394423aebe19728bd0da889 (context), pc124-cao-2019-02-14-stamps/p-09f29ea23ef097b3738792f7 (cited), pc124-cao-2019-02-14-stamps/p-66e26472dc0a3b144dce0a0c (cited), pc124-cao-2019-02-14-stamps/p-7e97273d9b6875796b1c1dc1 (cited), pc124-cao-2019-02-14-stamps/p-1687a4f55f54c881ed9763ce (context), pc124-cao-2019-02-14-stamps/p-aa7fe89b8fc30ba3f2df7fd7 (cited), pc124-cao-2019-02-14-stamps/p-9d63293b9d4e6ce0dfc6d6d8 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e9a21578915f7b5af45d0d58 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-47f50c9971774ba4fd72f2c4 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-fc784ce7de3cc8dd1b9a553d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3642b7cf-be2f-4b7a-af7c-c09294afad29","kind":"deadline","title":"PC 124 stamp contributions: paid quarterly by the last day of the month after the quarter; 10% surcharge and late interest","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e73b13cfd96eeeb6f8c4bba6","quote":"Artikel 7. De in de artikelen 2 en 3 bedoelde Article 7. Les cotisations visées aux articles 2 et 3"},{"id":"e2","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e73b13cfd96eeeb6f8c4bba6","quote":"plus tard le dernier jour du mois qui suit le"},{"id":"e3","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e73b13cfd96eeeb6f8c4bba6","quote":"exclusivement par versement ou virement au crédit"},{"id":"e4","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e73b13cfd96eeeb6f8c4bba6","quote":"in de loop van de 3e maand van elk kwartaal aan de chaque trimestre aux employeurs visés à"},{"id":"e5","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e73b13cfd96eeeb6f8c4bba6","quote":"inningsorganisme geldt ais betalingsdatum. perception."},{"id":"e6","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-57200b9ccafdb4d5dc6ab68c","quote":"l'employeur d'une majoration de cotisation de 10%"},{"id":"e7","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-57200b9ccafdb4d5dc6ab68c","quote":"verwijlintrest is verschuldigd vanaf het verstrijken des cotisations."},{"id":"e8","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e4ddcc05045f1f43fe4ef40f","quote":"Artikel 9. De erkende sociale secretariaten van Article 9. Les secrétariats sociaux agréés des"},{"id":"e9","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e4ddcc05045f1f43fe4ef40f","quote":"werkgevers beschikken over een termijn van 20 employeurs disposent d'un délai de 20 jours"},{"id":"e10","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e4ddcc05045f1f43fe4ef40f","quote":"werkdagen vanaf het verstrijken van de in artikel 7, ouvrables à partir de l'expiration du délai fixé à"},{"id":"e11","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e4ddcc05045f1f43fe4ef40f","quote":"die zij binnen die termijn van hun aangeslotenen ont reçus de leurs affiliés dans ce délai."},{"id":"e12","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-4559eda960173cb7f0cdb102","quote":"tewerkstellingen van personen met een s'applique pas aux occupations des personnes"},{"id":"e13","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-4559eda960173cb7f0cdb102","quote":"avec un contrat d'occupation d'étudiants, visé au"},{"id":"e14","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-09f29ea23ef097b3738792f7","quote":"Artikel 2. Artikel 1, § 2 van de voormelde cao van Article 2. L'article 1er, §2 de la CCT précitée du 12"},{"id":"e15","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"valorisatie van de weerverletzegels zijn niet van l'émission et la valorisation des timbres"},{"id":"e16","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"toepassing op buitenlandse werkgevers en op de intempéries ne s'appliquent pas aux employeurs"},{"id":"e17","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"valorisatie van de getrouwheidszegels zijn evenwel l'émission et la valorisation des timbres fidélité ne"},{"id":"e18","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"gevestigd in één van de Lidstaten van de établi dans l'un des États membres de l'Union"},{"id":"e19","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"de periode van tewerkstelling in België, reeds bénéficient déjà, pour la période de leur"},{"id":"e20","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-aa7fe89b8fc30ba3f2df7fd7","quote":"geldt slechts onder voorbehoud dat de Inspectie sous réserve que l'Inspection pour le Contrôle des"},{"id":"e21","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er"},{"id":"e22","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er\n2019. janvier 2019."},{"id":"e23","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-47f50c9971774ba4fd72f2c4","quote":"treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les"}],"actor":{"text":"PC 124 employers and temporary work agencies owing fidelity and bad-weather stamp contributions.","evidenceIds":["e1"]},"action":{"text":"Must pay the contributions quarterly to the collection body by the last day of the month following the quarter, only by deposit or transfer to its account using the transfer form it sends during the third month of each quarter; the payment date is the date of crediting to the collection body's account.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Late payment gives rise to a 10% contribution surcharge and late-payment interest at the social security rate from the end of the payment period until payment.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Approved social secretariats of employers have 20 working days from the expiry of the Art. 7 period to pass on to the collection body the contributions they received from their affiliated employers within that period (Art. 9); for contributions paid in time through such a secretariat the date credited to the collection body may therefore fall after the Art. 7 deadline. Art. 9 does not state how this affects the Art. 8 surcharge; not determined here.","evidenceIds":["e8","e9","e10","e11"]},{"text":"Art. 1 § 1: the agreement does not apply to persons employed under a student employment contract (Title VII of the Act of 3 July 1978), so no contributions under Art. 7 are owed for that employment.","evidenceIds":["e12","e13"]},{"text":"From 1 January 2019 (Art. 1 § 2 as replaced by the PC 124 agreement of 14 February 2019): the provisions on payment of contributions and on the issue and valuation of bad-weather stamps do not apply to foreign employers and the workers they employ temporarily in Belgium.","evidenceIds":["e14","e15","e16","e21"]},{"text":"From 1 January 2019 (same paragraph): the provisions on payment of contributions and on the issue and valuation of fidelity stamps do not apply to a foreign employer established in an EU Member State, and the workers it employs temporarily in Belgium, where those workers already receive for their period of work in Belgium benefits comparable to fidelity stamps; under Art. 1 § 3 the collection body's finding that the provisions do not apply holds only subject to the Social Law Inspection not finding that no comparable premium is paid.","evidenceIds":["e14","e17","e18","e19","e20","e21"]}],"timing":[{"text":"Last day of the month following each quarter; payment date = date credited.","evidenceIds":["e2","e5"]}],"quantities":[{"text":"Late surcharge 10% of the amount due, plus interest.","evidenceIds":["e6"]}],"limitations":["Research package rq-df8bc8d1cbc9990a572981b67c22188f. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 September 2013 on fidelity and bad-weather stamps, in force 1 September 2013 for an indefinite period; made generally binding by the royal decree of 28 April 2014 archived as pc124-stamps-cao-binding-2014-04-28 (Belgian Official Gazette of 19 August 2014; Art. 1 read). Article 1 § 2 was replaced and § 3 added by the archived PC 124 CAO of 14 February 2019, in force 1 January 2019 and made generally binding by the royal decree of 23 June 2019 archived as pc124-stamps-cao-binding-2019-06-23 (Belgian Official Gazette of 11 July 2019; Art. 1 read); any later amendment of the articles cited was not verified. The contribution rates (9.12% and 2.10% in Art. 2-3) may have been changed by later agreements; not verified.","Art. 8 (p-57200b9ccafdb4d5dc6ab68c) is outside the assigned passages and cited as context. Art. 6 (p-898952e792fb026a51b9d2c7) charges the non-profit association Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels (PDOK) / Office patronal d'organisation et de contrôle des régimes de sécurité d'existence (OPOC) with collection on behalf of the Fund; current collection practice and payment channels may differ; not verified.","LR5 improvement 2026-12-11: Art. 9 (p-e4ddcc05045f1f43fe4ef40f), the 20-working-day period for approved social secretariats, added as an exception, so that the crediting-date rule is read together with the secretariat period; its effect on the Art. 8 surcharge is left unknown.","LR5 improvement 2026-12-11: the student-contract exclusion of Art. 1 § 1 (p-4559eda960173cb7f0cdb102) and the foreign-employer exclusions of Art. 1 § 2 as replaced from 1 January 2019 by Art. 2 of the PC 124 agreement of 14 February 2019, with the Art. 1 § 3 Inspection reservation, added as exceptions, with the same evidence as companion records lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab and lk-125c40eb-b386-405a-9584-104d13e65065. Before 1 January 2019 the original Art. 1 § 2 (p-206e94735a37712e7e019199, p-7c2331d36f16420c62f5465e) excluded from the payment provisions an EU-established foreign employer whose workers already received benefits equivalent to both bad-weather and fidelity stamps; that earlier version is not quoted here. The flexi-job exclusion of uncertain binding status is recorded in lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab and not repeated here.","LR5 improvement 2026-12-11: the stale note that the collection body of Art. 6 was not re-read replaced by its identity as named in Art. 6.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e22","e23"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 3, Art. 4, Art. 7, Art. 8, Art. 9, Art. 1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9a4b9d71-d7be-4442-a816-9feda8d5a654

- inputSha256: `2281a010ead6a6bd16cb7c614476ad1131f07144b2076699cbec9100a63c4f9c`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-09-11-student-saturday-work/p-c04d81409493c53a50f6ece7 (context), pc124-cao-2014-09-11-student-saturday-work/p-7501ccc4566278d7b99bb676 (cited), pc124-cao-2014-09-11-student-saturday-work/p-140dbe4cb05ef28e3466cd5e (context), pc124-cao-2023-06-26-working-time-organisation/p-c5a96c0153c34f6189fde5f2 (context), pc124-cao-2023-06-26-working-time-organisation/p-85244ef82725765788e7f837 (cited), pc124-cao-2023-06-26-working-time-organisation/p-05855a55006c11c994b3134c (context), pc124-cao-2014-09-11-student-saturday-work/p-189c3f2443bd948b13928702 (context), pc124-cao-2014-09-11-student-saturday-work/p-737caa05983cc18140f14dab (cited), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (context), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9a4b9d71-d7be-4442-a816-9feda8d5a654","kind":"obligation","title":"PC 124 student Saturday work (CAO 11 September 2014 art. 4): employer informs the PC 124 chair in writing, copy to the union delegation","actor":{"text":"PC 124 employer that wishes to employ students on Saturdays under art. 53bis of the working-time CAO of 22 December 2005 (a derogation from art. 4, 2° of the Act of 6 April 1960 on the execution of construction works).","evidenceIds":["e1","e2","e5"]},"action":{"text":"Informs the chair of the Joint Committee for Construction in writing; a copy of the letter goes to the union delegation where the company has one.","evidenceIds":["e2","e3","e4"]},"timing":[{"text":"The CAO entered into force on 1 September 2014 for an indefinite period; the agreement sets no deadline for the letter beyond it being a prior formality (chapter heading 'Voorafgaande formaliteiten').","evidenceIds":["e6","e1"]}],"limitations":["Research package rq-740985462c882963dc6b25eb20f984af (batch P1-039).","Source is the deposited PC 124 collective agreement of 11 September 2014 (123592/CO/124), a collective agreement, not legislation; no royal decree declaring it generally binding is archived in the repo, so binding force for non-member employers is unverified. Art. 8 (context): indefinite duration, in force 1 September 2014, terminable with six months' notice. The PC 124 agreement of 26 June 2023 (181723/CO/124, in force 1 July 2023) replaced art. 53bis of the CAO of 22 December 2005 (dropping the reference to students following construction education) and added art. 8bis on basic safety training; check for later changes.","Students remain subject to the general rules on student employment (contract, Dimona, student quota) and youth protection, which are not covered here.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"Artikel 4. De in artikel 1 van deze Article 4. L'employeur visé à l'article 1 er de"},{"id":"e2","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"22 december 2005 is ertoe gehouden de d'en informer par écrit le Président de la"},{"id":"e3","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"Bouwbedrijf schriftelijk hiervan op de hoogte te copie de ce courrier est également"},{"id":"e4","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"bezorgd aan de syndicale afvaardiging wanneer celle-ci existe dans l'entreprise."},{"id":"e5","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article I'\" d'occuper des"},{"id":"e6","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"september 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet\n2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des"},{"id":"e8","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le\nseptember 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e7","e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 4, Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a8218031-50cb-4526-a771-1e9c6f7c786a

- inputSha256: `0acbbb3a7fd3038ced6e336d3ede5b7d7950ef26dc55c75294cbf596d8321582`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-09-11-student-saturday-work/p-7501ccc4566278d7b99bb676 (context), pc124-cao-2014-09-11-student-saturday-work/p-140dbe4cb05ef28e3466cd5e (cited), pc124-cao-2014-09-11-student-saturday-work/p-cf18eb95d7fe5f774b8531f3 (cited), pc124-cao-2014-09-11-student-saturday-work/p-189c3f2443bd948b13928702 (context), pc124-cao-2023-06-26-working-time-organisation/p-2a3a71b513e730ef08f43759 (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (cited), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited), pc124-cao-2014-09-11-student-saturday-work/p-737caa05983cc18140f14dab (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-a8218031-50cb-4526-a771-1e9c6f7c786a","kind":"prohibition","title":"PC 124 student Saturday work (CAO 11 September 2014 art. 5): no activities forbidden for young workers under the royal decree of 3 May 1999","actor":{"text":"PC 124 employer employing students on Saturdays.","evidenceIds":["e1","e2"]},"action":{"text":"May not employ students on activities that are not allowed under the well-being code (royal decree of 3 May 1999 on the protection of young people at work).","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Context: art. 6 requires a risk analysis based on the job description (toolbox meeting) before the first employment, evidenced by a document signed by the student.","evidenceIds":["e5"]}],"timing":[{"text":"Since 1 July 2023, art. 8bis of the basic safety training CAO of 12 May 2022 (inserted by art. 7 of the agreement of 26 June 2023) requires Saturday students to follow basic safety training within the 5 working days as determined by the student's work regime, without prejudice to the royal decree of 7 April 2023; art. 8bis inserted in this CAO by art. 6 of the same agreement only states that this chapter does not affect those basic safety training rules.","evidenceIds":["e6"]}],"limitations":["Research package rq-740985462c882963dc6b25eb20f984af (batch P1-039).","Source is the deposited PC 124 collective agreement of 11 September 2014 (123592/CO/124), a collective agreement, not legislation; no royal decree declaring it generally binding is archived in the repo, so binding force for non-member employers is unverified. Art. 8 (context): indefinite duration, in force 1 September 2014, terminable with six months' notice. The PC 124 agreement of 26 June 2023 (181723/CO/124, in force 1 July 2023) replaced art. 53bis of the CAO of 22 December 2005 (dropping the reference to students following construction education) and added art. 8bis on basic safety training; check for later changes.","The CAO only refers to the royal decree of 3 May 1999, which is itself not archived; its rules are now in book X title 3 of the Code on well-being at work, archived as wellbeing-at-work-code-2017 (see the follow-up below).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Follow-up 2026-12-09: the royal decree of 3 May 1999 is not archived, but the provisions that took its place, book X title 3 (young people at work) of the Code on well-being at work, are archived as wellbeing-at-work-code-2017 (Justel consolidated text updated to 3 June 2026) and arts. X.3-2 and X.3-8 to X.3-11/1 were read; that title 3 reproduces the 1999 decree was not verified against the decree. The Code confirms that there is a list of forbidden work for young people at work, a term that includes student-workers under a student employment contract (art. X.3-2, 1°, e)): art. X.3-8 (p-99eee061294d1ca3cbfbc025) forbids work regarded as dangerous and in any case the agents, processes, works and places of annex X.3-1. A reviewer should note that the ban is not absolute for students: art. X.3-11 (p-62176f84d4d93e814357c1a1, as replaced from 30 June 2019) lifts it for student-workers who are at least 18, follow a course of study matching the work, where the employer takes the prevention measures of art. X.3-10, § 1, 3° and 4° and first asks the opinion of the committee and the prevention adviser, and art. X.3-11/1 forbids student-workers to operate motorised handling equipment, with a conditional exception from 18 for a platform truck or pallet truck. Annex X.3-1 itself was not read. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-140dbe4cb05ef28e3466cd5e","quote":"Artikel 5. Volgens de geldende veiligheidsre- Article 5. Conformément aux réglementations"},{"id":"e2","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-140dbe4cb05ef28e3466cd5e","quote":"glementering mogen studenten niet worden en vigueur en matière de sécurité, les étudiants"},{"id":"e3","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-140dbe4cb05ef28e3466cd5e","quote":"tewerkgesteld aan niet-toegestane activiteiten ne peuvent pas être occupé à des activités non"},{"id":"e4","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-140dbe4cb05ef28e3466cd5e","quote":"bescherming van jongeren op het werk). des jeunes au travail)."},{"id":"e5","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-cf18eb95d7fe5f774b8531f3","quote":"Artikel 6. V66r de eerste tewerkstelling wordt Article 6. Avant la première occupation, une"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"de 5 werkdagen zoals door bepaald door het de dans les 5 jours de travail tels que déterminés par"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet\n2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des"},{"id":"e8","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le\nseptember 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e7","e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 5, Art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d6d2ae58-4d1d-4c9f-8282-304368beccba

- inputSha256: `c23fd7e853fef52e96f3902d0aa7f1301357aa3deb326923e0d4be3c93e0e8f3`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-09-11-student-saturday-work/p-cf18eb95d7fe5f774b8531f3 (context), pc124-cao-2014-09-11-student-saturday-work/p-189c3f2443bd948b13928702 (cited), pc124-cao-2014-09-11-student-saturday-work/p-737caa05983cc18140f14dab (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d6d2ae58-4d1d-4c9f-8282-304368beccba","kind":"prohibition","title":"PC 124 student Saturday work (CAO 11 September 2014 art. 7): no students on a Saturday when economic temporary unemployment applies in that week or the next","actor":{"text":"PC 124 employer employing students on Saturdays.","evidenceIds":["e1"]},"action":{"text":"Must not employ students on a Saturday when there is effective temporary unemployment for economic reasons.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"The relevant period is the week of that Saturday and the following week ('in de week van en volgend op die zaterdag').","evidenceIds":["e4"]}],"limitations":["Research package rq-740985462c882963dc6b25eb20f984af (batch P1-039).","Source is the deposited PC 124 collective agreement of 11 September 2014 (123592/CO/124), a collective agreement, not legislation; no royal decree declaring it generally binding is archived in the repo, so binding force for non-member employers is unverified. Art. 8 (context): indefinite duration, in force 1 September 2014, terminable with six months' notice. The PC 124 agreement of 26 June 2023 (181723/CO/124, in force 1 July 2023) replaced art. 53bis of the CAO of 22 December 2005 (dropping the reference to students following construction education) and added art. 8bis on basic safety training; check for later changes.","The text does not say whether the economic unemployment must concern the same workers, the same site or any worker of the company; read literally it refers to effective economic temporary unemployment in the company. Interpretation unverified.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-189c3f2443bd948b13928702","quote":"Artikel 7. Studenten mogen niet worden Article 7. Les étudiants ne peuvent pas être"},{"id":"e2","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-189c3f2443bd948b13928702","quote":"tewerkgesteld op zaterdag wanneer er occupés le samedi lorsqu'il y a du chômage"},{"id":"e3","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-189c3f2443bd948b13928702","quote":"effectieve tijdelijke werkloosheid wegens temporaire effectif pour cause économique"},{"id":"e4","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-189c3f2443bd948b13928702","quote":"economische reden is in de week van en durant la semaine et celle qui suit ce samedi."},{"id":"e5","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le\nseptember 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-09-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-946a6365-1058-49c3-a086-cb79f17fd260

- inputSha256: `cd8b0fa72fbe1fea45672939adece65827c33d0c7a4d8efee1733ac01ff7299e`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-02-14-stamps/p-7e97273d9b6875796b1c1dc1 (context), pc124-cao-2019-02-14-stamps/p-1687a4f55f54c881ed9763ce (cited), pc124-cao-2019-02-14-stamps/p-aa7fe89b8fc30ba3f2df7fd7 (cited), pc124-cao-2019-02-14-stamps/p-9d63293b9d4e6ce0dfc6d6d8 (cited), pc124-cao-2019-02-14-stamps/p-09f29ea23ef097b3738792f7 (context), pc124-cao-2019-02-14-stamps/p-66e26472dc0a3b144dce0a0c (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-946a6365-1058-49c3-a086-cb79f17fd260","kind":"obligation","title":"PC 124 stamps: the collection body assesses whether a foreign scheme is comparable; finding subject to inspectorate findings (CAO 14 February 2019 art. 3)","actor":{"text":"Foreign employer established in an EU Member State that posts workers to Belgium in PC 124 activities and invokes a scheme comparable to the fidelity stamps, and the collection body.","evidenceIds":["e1","e2","e8"]},"action":{"text":"The collection body judges whether the scheme is comparable and communicates its findings to the foreign employer; on request the employer provides the necessary additional information.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The assessment concerns the fidelity-stamp exemption of art. 1 § 2 of the 2013 CAO as replaced by art. 2 of this CAO: the provisions on contributions and on issuing and valuing fidelity stamps do not apply to a foreign employer established in an EU Member State, and to the workers it temporarily employs in Belgium, when those workers already receive, for their period of employment in Belgium, benefits comparable to the fidelity stamps.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"A finding that the fidelity-stamp contribution provisions do not apply holds only as long as the Social Laws Inspectorate makes no findings showing that the employer does not in fact pay a comparable premium.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-38a404d93d62da4f2b3ca7e81434bffb (batch P1-039).","Source is the deposited PC 124 collective agreement of 14 February 2019 (151099/CO/124) with the registry's erratum. It was declared generally binding by royal decree of 23 June 2019 (archived as pc124-stamps-cao-binding-2019-06-23, Belgian Official Gazette table of contents of 11 July 2019), which reproduces the agreement. Art. 4 (context): in force 1 January 2019, same duration and termination as the CAO of 12 September 2013 it amends (indefinite). Later amendments of the 2013 stamps CAO after 2019 were not searched.","No deadline or form for the assessment or the additional information is set in the passage.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","LR5 improvement 2026-12-12: actor narrowed and a condition added from art. 2 (art. 1 § 2 of the 2013 CAO as replaced): the fidelity-stamp exemption that the comparability finding concerns exists only for a foreign employer established in an EU Member State. Art. 3 itself does not restrict who may invoke a comparable scheme; it is an inference that a finding cannot exempt a non-EU employer. Negative scenario: an employer established outside the EU that invokes a comparable home-country premium gets no fidelity-stamp exemption under art. 1 § 2, so the contribution and stamp provisions are not displaced by this assessment."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-1687a4f55f54c881ed9763ce","quote":"Wanneer een buitenlandse werkgever een Lorsque un employeur étranger invoque un régime"},{"id":"e2","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-1687a4f55f54c881ed9763ce","quote":"vergelijkbare regeling inroept, beoordeelt het comparable, l'organisme de perception"},{"id":"e3","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-aa7fe89b8fc30ba3f2df7fd7","quote":"niet vergelijkbaar is overeenkomstig het non conformément à l'alinéa précédent, et"},{"id":"e4","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-aa7fe89b8fc30ba3f2df7fd7","quote":"voorgaande lid, en deelt zijn bevindingen mee aan communique ses constatations à l'employeur"},{"id":"e5","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-aa7fe89b8fc30ba3f2df7fd7","quote":"bezorgt de buitenlandse werkgever aan het fournit des informations nécessaires"},{"id":"e6","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-aa7fe89b8fc30ba3f2df7fd7","quote":"geldt slechts onder voorbehoud dat de Inspectie sous réserve que l'Inspection pour le Contrôle des"},{"id":"e7","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-aa7fe89b8fc30ba3f2df7fd7","quote":"toch geen vergelijkbare premie betaalt.\" tout pas de prime comparable.\""},{"id":"e8","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"gevestigd in één van de Lidstaten van de établi dans l'un des États membres de l'Union"},{"id":"e9","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"voordelen genieten, die vergelijkbaar zijn met de occupation, d'avantages comparables aux timbres"},{"id":"e10","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er\n2019. janvier 2019."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 3, Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3

- inputSha256: `e140b4848438364b4ed7bdf383271ef0f315ebd4b7e0d7e3255e07168aa7336c`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (cited), pc124-cao-2019-09-30-travel/p-3c723f2d0ab71b83977b92d4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3","kind":"amendment","title":"PC 124 travel CAO 2019 art. 12 §§ 1-3: in force 1 December 2019 for an indefinite period, replaces the CAO of 12 June 2014; arts. 1 and 10 from 1 January 2019","actor":{"text":"Parties to the PC 124 travel-cost agreement of 30 September 2019 and the employers and workers it covers.","evidenceIds":["e1"]},"action":{"text":"The agreement enters into force on 1 December 2019 for an indefinite period, may be adapted to other PC 124 agreements, and replaces the travel-cost CAO of 12 June 2014 (123377/CO/124).","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"Arts. 1 (scope incl. dual-learning youth) and 10 (mobility day) take effect from 1 January 2019; art. 5 § 5 has a deferred effect (separate proposition).","evidenceIds":["e5"]}],"timing":[{"text":"Termination by any party with six months' notice by registered letter to the PC 124 chair.","evidenceIds":["e3"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. A royal decree of 6 September 2020 making it generally binding is archived (pc124-travel-cao-2019-binding-2020-09-06) but was not read for this proposition. Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026); check for later amendments and indexation.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-6e8c6c669f9a0f79208290ac","quote":"artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 12."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-940116fc-c2fe-44fd-b947-c654e43af560

- inputSha256: `9e98aaa004466ccf6c3fe2922d8ba614f01f3200af52030b39925f2a3f778b18`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-4ecb9ec4a302af2a5bdaebec (cited), pc124-cao-2019-09-30-travel/p-52cfe2e7cc6b5001e5b36441 (cited), pc124-cao-2019-09-30-travel/p-8262e0ee12922336ba6a91dc (context), pc124-cao-2019-09-30-travel/p-046873c5553234bdf81b9b70 (cited), pc124-cao-2019-09-30-travel/p-1da68a93dc586a20c53ab09c (cited), pc124-cao-2019-09-30-travel/p-c2ba45ddbf2eeb0f0158a3b2 (cited), pc124-cao-2019-09-30-travel/p-3ee22c1f441bc55334569a5b (context), pc124-cao-2026-02-05-travel/p-a371ed733b548acf050c5e94 (context), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (cited), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-940116fc-c2fe-44fd-b947-c654e43af560","kind":"obligation","title":"PC 124 travel CAO 2019 art. 2: employer contributes to home-work travel by reimbursing travel costs and paying a mobility allowance, also when it provides a vehicle","actor":{"text":"PC 124 employers and their blue-collar workers (art. 1; mobility allowance provisions also cover young people in dual learning).","evidenceIds":["e9"]},"action":{"text":"Workers travel between home and the registered office or workplace by their own means unless the employer provides a vehicle; the employer must contribute to the worker's costs by reimbursing travel costs calculated on railway tariffs when the worker travels by own means, supplemented by a mobility allowance that is also due when travelling in an employer-provided vehicle. From 1 January 2026 art. 1 also provides that trips to and from places where planned winter training is given give rise to these contributions (travel-cost reimbursement and mobility allowance) under the agreement's rules and conditions (amending agreement of 5 February 2026, 198496/CO/124, art. 3; its generally binding decree is not archived).","evidenceIds":["e1","e2","e3","e4","e5","e6","e10","e11","e12"]},"conditions":[{"text":"With an employer vehicle, the worker receives travel-cost reimbursement for any trip between home and the agreed pick-up point and the mobility allowance for the whole route; the pick-up point is agreed at company level.","evidenceIds":["e8"]}],"exceptions":[{"text":"A worker travelling by bicycle receives a bicycle allowance instead of travel-cost reimbursement and mobility allowance.","evidenceIds":["e7"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. A royal decree of 6 September 2020 making it generally binding is archived (pc124-travel-cao-2019-binding-2020-09-06) but was not read for this proposition. Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026); check for later amendments and indexation.","Related older reading: existing propositions on the 2011 working-conditions CAO (e.g. lk-23236fa4-f425-4b38-80bf-a78114252b06) describe the predecessor rules; this proposition reflects the 2019 text.","LR5 improvement 2026-12-11: added the extension of art. 1 to trips to and from planned winter training, from 1 January 2026 (198496/CO/124 arts. 3 and 6).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4ecb9ec4a302af2a5bdaebec","quote":"Tegemoetkoming in de Intervention dans les frais de"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-046873c5553234bdf81b9b70","quote":"Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § 1er. Les travailleurs doivent effectuer le"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-046873c5553234bdf81b9b70","quote":"gebeuren op eigen kracht uitgezonderd indien de si l'employeur met un véhicule à disposition pour"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1da68a93dc586a20c53ab09c","quote":"§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1da68a93dc586a20c53ab09c","quote":"berekend op basis van de tarieven van het déplacement, calculé sur la base des tarifs des"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1da68a93dc586a20c53ab09c","quote":"een mobiliteitsvergoeding die de arbeider indemnité de mobilité, dont l'ouvrier bénéficie"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1da68a93dc586a20c53ab09c","quote":"De arbeider die zich met de fiets verplaatst Le travailleur qui se déplace à vélo reçoit une"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-c2ba45ddbf2eeb0f0158a3b2","quote":"het ganse traject. Onder opstapplaats wordt du trajet. L'endroit de prise en charge est l'endroit"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-52cfe2e7cc6b5001e5b36441","quote":"Artikel 1. Deze cao is van toepassing op de Article 1er• Cette CCT s'applique aux employeurs"},{"id":"e10","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"Artikel3. Artikel 1 van de voormelde collectieve Article 3. L'article 1er de la convention collective"},{"id":"e11","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"geprogrammeerde winteropleidingen worden formations hivernales planifiées sont"},{"id":"e12","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026. 1er janvier 2026."},{"id":"e13","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026. 1er janvier 2026."},{"id":"e14","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e13","e14"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 6, the agreement, Art. 1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c065dfa8-d7d3-4033-aba4-daff86430744

- inputSha256: `dc162d8b0d68f2d578b97fc58f8913b5a76aa1e3abc0aebfb1b33a448fcfee46`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-b0370f71ff5bf31e05189b19 (context), pc124-cao-2019-09-30-travel/p-b58ae6a35eb29b7e06bee24b (cited), pc124-cao-2019-09-30-travel/p-1afff080f2d15a104b222dca (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c065dfa8-d7d3-4033-aba4-daff86430744","kind":"obligation","title":"PC 124 travel CAO 2019 art. 9: mobility allowance on the payslip and a monthly written per-day kilometre detail, unless the worker or union delegation dispenses","actor":{"text":"PC 124 employer paying the mobility allowance.","evidenceIds":["e1","e2"]},"action":{"text":"States the mobility allowance amount on the payslip and gives the worker each month a written detail listing per day the actual kilometres (per the art. 3 method applied) and the amount granted, together with the payslip.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"The worker individually or the union delegation collectively can dispense the employer from the monthly detail; existing company-level arrangements on the distance calculation method are not affected.","evidenceIds":["e5","e6","e7"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. A royal decree of 6 September 2020 making it generally binding is archived (pc124-travel-cao-2019-binding-2020-09-06) but was not read for this proposition. Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026); check for later amendments and indexation.","Differs from the quarterly detail in the 2011 working-conditions CAO (existing proposition lk-94d596fb-056f-43bc-9cf3-7ff96b214452), which may have been superseded by the 2014 and 2019 travel-cost agreements; check which rule applies to the period concerned.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"Het detail vermeldt per dag het aantal werkelijk Le détail comprend par jour le nombre réel de"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"samen met de loonfiche afgegeven. délivré en même temps que la fiche de salaire."},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"De arbeider individueel of de syndicale L'ouvrier individuellement ou la délégation"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"afvaardiging collectief kunnen de werkgever syndicale collectivement peuvent dispenser"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"Er wordt geen afbreuk gedaan aan de bestaande Aucune modification n'est apportée aux"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 9."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c

- inputSha256: `17622c6c3cb89a287788aa1b0a824204094ebb082a2ce0032fe0df5ee8f74a19`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-c2ba45ddbf2eeb0f0158a3b2 (context), pc124-cao-2019-09-30-travel/p-3ee22c1f441bc55334569a5b (cited), pc124-cao-2019-09-30-travel/p-222b8229f807b0af64a20df2 (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c","kind":"definition","title":"PC 124 travel CAO 2019 art. 3: allowances based on actual kilometres; method agreed at company level, train-card distance for rail, Google Maps on dispute","actor":{"text":"PC 124 employer calculating travel-cost reimbursement and mobility allowance.","evidenceIds":["e1"]},"action":{"text":"The amounts are calculated on the actual number of kilometres travelled; the method and arrangements for measuring the distance are set in consultation at company level.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"For train travel the actual distance is always the number of kilometres on the train card or the NMBS/SNCB website.","evidenceIds":["e4"]}],"exceptions":[{"text":"If no method is set at company level, or in case of dispute, the kilometres are determined with the Google Maps route planner, taking account of the route actually travelled.","evidenceIds":["e5","e6","e7"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. A royal decree of 6 September 2020 making it generally binding is archived (pc124-travel-cao-2019-binding-2020-09-06) but was not read for this proposition. Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026); check for later amendments and indexation.","Flie mileage features must not assume a single calculation method; the company-level method governs, with the Google Maps fallback only absent agreement or on dispute.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"Artikel 3. Het bedrag van de tussenkomsten van Article 3. Le montant des interventions de"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"aantal werkelijk afgelegde kilometers. De wijze en de kilomètres parcourus. Le mode et les modalités"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"afgelegde afstand steeds het aantal kilometer nombre de kilomètres mentionné sur la carte-train"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"toepassing van de routeplanner Google Maps l'aide du calculateur d'itinéraires Google Maps,"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"worden met het reëel afgelegde traject. compte du trajet réellement parcouru."},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-626f9514-9255-4ffa-bcc1-726b7479ea6b

- inputSha256: `5f7c621cbe421302f4d56185eed7b0213ba998a555759690917920ec1b12421c`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-travel/p-f42b2432d458aa550b1caf99 (cited), pc124-cao-2023-06-26-travel/p-c0c94abef20616faad8ff87c (context), pc124-cao-2023-06-26-travel/p-67358ca5d03f89bd103065c0 (cited), pc124-cao-2023-06-26-travel/p-8a6f3caa73d093cb06cb5991 (cited), pc124-cao-2023-06-26-travel/p-63d2a114ab4a458129ee08e7 (context), pc124-cao-2019-09-30-travel/p-43f9ce0dcb244d3b48eab490 (context), pc124-cao-2019-09-30-travel/p-64e5cffe60d8112a01a355a9 (cited), pc124-cao-2019-09-30-travel/p-614438400750d4ea88618e54 (context), pc124-cao-2023-06-26-travel/p-e5851a9e49adc33f11df431f (context), pc124-cao-2023-06-26-travel/p-b0402e8414bda4cacbce3074 (cited), pc124-cao-2019-09-30-travel/p-fc1636ff40310e1a9f2150de (context), pc124-cao-2019-09-30-travel/p-4819a2ab68bd4209906f1bc3 (cited), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-626f9514-9255-4ffa-bcc1-726b7479ea6b","kind":"financial","title":"PC 124 mobility allowance base amounts for a worker travelling alone to the site in a company vehicle (CAO 26 June 2023, from 1 September 2023)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-f42b2432d458aa550b1caf99","quote":"CAO van 26 juni 2023"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"Artikel3. In artikelS, § 4 van de voormelde cao van"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"mobiliteitsvergoeding voor de arbeider die op"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"vraag van de werkgever met een bedrijfsvoertuig"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"zich alleen verplaatst naar de werf en voor wie"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"geen collectiefvervoer mogelijk is, vervangen door"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"a tot 59 km € 0,1000"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"60 tot 77 km € 0,1060"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"78 tot 103 km € 0,1085"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-8a6f3caa73d093cb06cb5991","quote":"104 tot 129 km € 0,1110"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-8a6f3caa73d093cb06cb5991","quote":"130 tot 155 km € 0,1162"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-8a6f3caa73d093cb06cb5991","quote":"156 tot 207 km € 0,1209"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-8a6f3caa73d093cb06cb5991","quote":"208 tot 259 km € 0,1236"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-8a6f3caa73d093cb06cb5991","quote":"260 km en meer € 0,1261"},{"id":"e15","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-64e5cffe60d8112a01a355a9","quote":"basis bed rag te vermenigvuldigen met het totaal"},{"id":"e16","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"Artikel 6. Deze cao treedt in werking op 1"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"opzegmodaliteiten als de voormelde cao van 30"},{"id":"e18","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4819a2ab68bd4209906f1bc3","quote":"afstand die per dag wordt afgelegd minstens 10 km"},{"id":"e19","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4819a2ab68bd4209906f1bc3","quote":"bedraagt, is de mobiliteitsvergoeding verschuldigd"},{"id":"e20","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"Artikel 6. Deze cao treedt in werking op 1 Article 6. La présente CCT entre en vigueur le\nseptember 2023. 1er septembre 2023."},{"id":"e21","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"}],"actor":{"text":"PC 124 employer of a worker who, at the employer's request, travels alone to the site with a company vehicle and for whom collective transport is not possible.","evidenceIds":["e3","e4","e5","e6"]},"action":{"text":"Pays the mobility allowance using the replaced table of base amounts in art. 5 § 4 of the travel-cost CAO of 30 September 2019.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"Band chosen by the actual total distance travelled per day (outward and return); the daily amount is the base amount multiplied by the total kilometres actually travelled (rule of the 2019 CAO).","evidenceIds":["e7","e14","e15"]},{"text":"The mobility allowance is due only if the actual total distance travelled per day is at least 10 km; it is then due for all kilometres actually travelled (art. 5 § 1 of the 2019 CAO, not amended in 2023). The first band of the table (0 to 59 km) therefore only pays from 10 km per day.","evidenceIds":["e18","e19"]}],"timing":[{"text":"Applies from 1 September 2023; same validity and notice terms as the 2019 CAO it amends.","evidenceIds":["e16","e17"]}],"quantities":[{"text":"Base amount per km (outward and return) by actual total daily distance: 0-59 km EUR 0.1000; 60-77 km EUR 0.1060; 78-103 km EUR 0.1085; 104-129 km EUR 0.1110; 130-155 km EUR 0.1162; 156-207 km EUR 0.1209; 208-259 km EUR 0.1236; 260 km and more EUR 0.1261.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-d1350639728522e18d84143ddce8e7eb (passages p-f42b2432d458aa550b1caf99, p-67358ca5d03f89bd103065c0, p-b0402e8414bda4cacbce3074). Rows from 104 km onwards are on the next extracted passage p-8a6f3caa73d093cb06cb5991 (context).","Table geometry checked: each extracted line holds one band with the Dutch amount and the identical French amount; the first band reads \"a tot 59 km\" in the extraction, an OCR error for \"0 tot 59 km\" (the 2019 table reads \"o tot 59 km\").","These are 2023 base amounts. The CAO of 5 February 2026 (198496/CO/124) amends arts. 1, 6 and 10 of the 2019 CAO but, as read, not art. 5 § 4; later indexation or replacement of these base amounts by other agreements was not verified. Do not use as current rates without checking.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 30 September 2019 (156421/CO/124) was declared generally binding by royal decree of 6 September 2020 (archived as pc124-travel-cao-2019-binding-2020-09-06, Official Gazette 7 October 2020) and the amending CAO of 26 June 2023 (181686/CO/124) was declared generally binding by royal decree of 1 September 2024 (archived as pc124-travel-cao-binding-2024-09-01, Official Gazette 7 January 2025); the Gazette annex of the latter confirms the table, including the first band 0 to 59 km. Evidence quotes come from the deposited copy, not from the Gazette text; the date from which the generally binding effect runs was not analysed.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e20","e21"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of the agreement, Art. 2, Art. 6, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4

- inputSha256: `2f0254cd646ebdd167abedbe21f6f3373b3a3fee87d536ae60c101c0b57a6574`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-travel/p-63d2a114ab4a458129ee08e7 (context), pc124-cao-2023-06-26-travel/p-e5851a9e49adc33f11df431f (cited), pc124-cao-2023-06-26-travel/p-b0402e8414bda4cacbce3074 (cited), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (cited), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-cao-2019-09-30-travel/p-b58ae6a35eb29b7e06bee24b (context), pc124-cao-2019-09-30-travel/p-1afff080f2d15a104b222dca (cited), pc124-cao-2019-09-30-travel/p-c88d93ec392b712f2f892b8f (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4","kind":"threshold","title":"PC 124 mobility day: one day off after a yearly mobility allowance for 30,000 km (from 1 September 2023), lowered to 28,500 km from 1 January 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"ArtikelS. Artikell0, le lid van de voormelde cao"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"De arbeider die op jaarbasis (januari-december)"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"30.000 km of meer, heeft recht op een"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"akkoord met de werkgever.\""},{"id":"e5","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"Artikel 6. Deze cao treedt in werking op 1"},{"id":"e6","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-b408f177a0c7fc3829e14a26","quote":"Artikel 5. Artikel 10, 1e lid van de voormelde"},{"id":"e7","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-b408f177a0c7fc3829e14a26","quote":"voor in totaal 28.500 km of meer, heeft recht op"},{"id":"e8","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-b408f177a0c7fc3829e14a26","quote":"een \"mobiliteitsdag\", op te nemen in onderling"},{"id":"e9","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026."},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"De werkgever betaalt voor de \"mobiliteitsdag\" het"},{"id":"e11","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"normaal loon, berekend conform het KB van 18"},{"id":"e12","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"de werkgever opgenomen uiterlijk op 31 maart"},{"id":"e13","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"verschuldigd indien de \"mobiliteitsdag\" effectief"},{"id":"e14","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"voor in totaa143.000 km of meer, heeft recht op een"},{"id":"e15","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026. 1er janvier 2026."},{"id":"e16","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"Artikel 6. Deze cao treedt in werking op 1 Article 6. La présente CCT entre en vigueur le\nseptember 2023. 1er septembre 2023."},{"id":"e17","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"}],"actor":{"text":"PC 124 worker who, over a calendar year (January-December), receives a mobility allowance for the threshold number of kilometres or more.","evidenceIds":["e2","e3","e7"]},"action":{"text":"Is entitled to one \"mobility day\", taken by mutual agreement with the employer; the employer pays the normal wage for it (unchanged second paragraph of art. 10 of the 2019 CAO).","evidenceIds":["e3","e4","e8","e10","e11"]},"conditions":[{"text":"The normal wage is due only if the mobility day is actually taken; it is taken by agreement at the latest on 31 March of the following year (2019 CAO, art. 10, not amended by the passages read).","evidenceIds":["e12","e13"]}],"timing":[{"text":"30,000 km threshold from 1 September 2023 (2023 amendment of art. 10, first paragraph).","evidenceIds":["e1","e5"]},{"text":"28,500 km threshold from 1 January 2026 (2026 amendment of the same paragraph).","evidenceIds":["e6","e9"]}],"quantities":[{"text":"Threshold: 30,000 km per calendar year (from 1 September 2023); 28,500 km per calendar year (from 1 January 2026). The original 2019 wording used 43,000 km (context; OCR \"totaa143.000\").","evidenceIds":["e3","e7","e14"]}],"limitations":["Research packages rq-d1350639728522e18d84143ddce8e7eb (p-e5851a9e49adc33f11df431f) and rq-9a8ae15894fef6bcaab9384b3947c926 (p-b408f177a0c7fc3829e14a26, p-d8aa833bce7307c9268be136). Context from the 2019 CAO, art. 10 (p-1afff080f2d15a104b222dca).","How the 30,000 km threshold applies to calendar year 2023 (amendment effective 1 September 2023) and the transition between thresholds were not resolved in the text.","For Flie this matters if mobility-allowance kilometres are totalled per worker per calendar year (E3 mileage data); the payroll provider remains responsible for the allowance.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 30 September 2019 (156421/CO/124) was declared generally binding by royal decree of 6 September 2020 (archived as pc124-travel-cao-2019-binding-2020-09-06, Official Gazette 7 October 2020) and the amending CAO of 26 June 2023 (181686/CO/124) was declared generally binding by royal decree of 1 September 2024 (archived as pc124-travel-cao-binding-2024-09-01, Official Gazette 7 January 2025); for the amending CAO of 5 February 2026 (198496/CO/124) no royal decree declaring it generally binding is archived in the repository, so its binding force for non-signatory employers was not verified. Evidence quotes come from the deposited copy, not from the Gazette text; the date from which the generally binding effect runs was not analysed.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e15","e16","e17"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 5, Art. 6, Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47

- inputSha256: `1e9d01359fbf44468b1f8d6e22e9901630cf166dc3a0114bfe42a4b60df3108e`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-02-05-travel/p-a371ed733b548acf050c5e94 (context), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (cited), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47","kind":"obligation","title":"PC 124 travel to and from scheduled winter training gives rise to travel-cost reimbursement and mobility allowance (CAO 5 February 2026, from 1 January 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"(registratienummer: 156421/CO/124) te"},{"id":"e2","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"Artikel3. Artikel 1 van de voormelde collectieve"},{"id":"e3","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"\"De verplaatsingen van en naar de plaats waar"},{"id":"e4","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"geprogrammeerde winteropleidingen worden"},{"id":"e5","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"gegeven, geven aanleiding tot tussenkomsten"},{"id":"e6","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"(terugbetaling reiskosten en mobiliteits-"},{"id":"e7","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"vergoeding) overeenkomstig de regels en"},{"id":"e8","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"voorwaarden zoals bepaald in deze collectieve"},{"id":"e9","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026."},{"id":"e10","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"De geldigheidsduur en opzegmodaliteiten van"},{"id":"e11","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026. 1er janvier 2026."}],"actor":{"text":"PC 124 employer of a worker travelling to and from the place where scheduled winter training (geprogrammeerde winteropleidingen) is given.","evidenceIds":["e3","e4"]},"action":{"text":"Grants the travel-cost reimbursement and the mobility allowance for those journeys under the rules and conditions of the travel-cost CAO of 30 September 2019 (new fourth paragraph of its art. 1).","evidenceIds":["e1","e2","e5","e6","e7","e8"]},"timing":[{"text":"In force from 1 January 2026; validity and notice terms identical to the 2019 CAO it amends.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-9a8ae15894fef6bcaab9384b3947c926 (p-5b1e1b74edfb9dc667719693, p-d8aa833bce7307c9268be136).","The CAO does not define \"scheduled winter training\" in the passages read; whether the employer or a sector fund bears the final cost was not checked.","For Flie, journeys to winter training would need to be recorded as mobility-allowance trips even though no site work is done.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. For the amending CAO of 5 February 2026 (198496/CO/124) no royal decree declaring it generally binding is archived in the repository, so its binding force for non-signatory employers was not verified. The supplementary unemployment allowance CAO of the same date cited as context (199120/CO/124) was declared generally binding by royal decree of 22 October 2026 (archived as pc124-supplementary-unemployment-cao-binding-2026-10-22).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Context, not a condition of the travel entitlement (not quoted here): under the supplementary unemployment allowance CAO of the same date, construction allowances paid during scheduled winter training do not reduce the 60 credit days (art. 5 § 2); that rule belongs to another agreement and has its own source and binding decree.","Initial review: the inserted paragraph is passive ('geven aanleiding tot tussenkomsten ... overeenkomstig de regels en voorwaarden zoals bepaald in deze collectieve arbeidsovereenkomst') and names no payer. That the employer pays follows, according to both reviewers, from arts. 2 § 2 to 5 of the 2019 travel CAO, which are not cited in this record; the action text therefore rests on the 2019 rules by reference only. Art. 6, second paragraph of the amending agreement delays only art. 4 (bicycle allowance) to 1 October 2026; art. 3, the subject here, applies from 1 January 2026 as stated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57

- inputSha256: `bc38a41171bc73585e5aae65127ea714a243999f2b6fc7e61262776451e75ad6`
- dependencyDigests: `{}`
- passages: pc124-rest-days-royal-decree-2026-10-04/p-fb6cfbba8e82775e172e72df (context), pc124-rest-days-royal-decree-2026-10-04/p-5c8e927e8d44c2f263a7c481 (cited), pc124-rest-days-royal-decree-2026-10-04/p-7567f7fff5b516714df6d0d8 (context), pc124-rest-days-royal-decree-2026-10-04/p-0048867f2c5b98303ed8e078 (context), pc124-rest-days-royal-decree-2026-10-04/p-827331443ac378eeec1ae4e7 (cited), pc124-rest-days-royal-decree-2026-10-04/p-145d096e0144318fa6bec905 (cited), pc124-rest-days-royal-decree-2026-10-04/p-d8c2dd6136c5b4474ae5be2d (cited), pc124-rest-days-royal-decree-2026-10-04/p-9bb84bbb7e549e934f60179a (context), pc124-rest-days-royal-decree-2026-10-04/p-7adbcee6995b6d9e21951c54 (context), pc124-rest-days-royal-decree-2026-10-04/p-3a1e9859aebb5ac68ef1f9ea (cited), pc124-rest-days-royal-decree-2026-10-04/p-2cb61fb4cb8322cd1ec056c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57","kind":"obligation","title":"PC 124 statutory rest days 2027 and 2028 (royal decree of 4 October 2026): 2-5 and 12 November and 24 December 2027; 4-7 January, 26 May and 30 October 2028","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-5c8e927e8d44c2f263a7c481","quote":"4 OKTOBER 2026. - Koninklijk besluit tot vaststelling van de rustdagen als vermindering van de arbeidsduur"},{"id":"e2","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-5c8e927e8d44c2f263a7c481","quote":"Publicatie: 13 oktober 2026"},{"id":"e3","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-5c8e927e8d44c2f263a7c481","quote":"Inwerkingtreding : 23 oktober 2026"},{"id":"e4","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-827331443ac378eeec1ae4e7","quote":"Dit besluit is van toepassing op de werkgevers die onder het Paritair"},{"id":"e5","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-145d096e0144318fa6bec905","quote":"hebben in 2027 recht op zes rustdagen, als volgt vastgesteld:\n- 2 november 2027;\n- 3 november 2027;\n- 4 november 2027;\n- 5 november 2027;\n- 12 november 2027;\n- 24 december 2027."},{"id":"e6","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-d8c2dd6136c5b4474ae5be2d","quote":"hebben in 2028 recht op zes rustdagen, als volgt vastgesteld:\n- 4 januari 2028;\n- 5 januari 2028;\n- 6 januari 2028;\n- 7 januari 2028;\n- 26 mei 2028;\n- 30 oktober 2028."},{"id":"e7","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-3a1e9859aebb5ac68ef1f9ea","quote":"artikel 2, zesde lid, ingevoegd bij de wet van 12 augustus 2000;"},{"id":"e8","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-3a1e9859aebb5ac68ef1f9ea","quote":"van 2 juli 2026;"},{"id":"e9","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-3a1e9859aebb5ac68ef1f9ea","quote":"van de rol werd afgevoerd op 28 augustus 2026"},{"id":"e10","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-5c8e927e8d44c2f263a7c481","quote":"Inwerkingtreding : 23 oktober 2026"}],"actor":{"text":"Employers within Joint Committee 124 and the manual workers they employ.","evidenceIds":["e4"]},"action":{"text":"Grant six statutory rest days in 2027 and six in 2028 on the dates fixed by the decree.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"Fixed under art. 2, sixth paragraph, of royal decree no. 213 after the advice of Joint Committee 124 of 2 July 2026; the request for the Council of State's advice was removed from the roll on 28 August 2026.","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"2027: 2, 3, 4, 5 and 12 November and 24 December 2027.","evidenceIds":["e5"]},{"text":"2028: 4, 5, 6 and 7 January, 26 May and 30 October 2028.","evidenceIds":["e6"]},{"text":"Published 13 October 2026, in force 23 October 2026.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Six rest days in each of 2027 and 2028.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-67f2d897ddd2ff2e8a73cdc89b679e08 (assigned passage p-5c8e927e8d44c2f263a7c481, the title and publication block). Arts. 1-3 (p-827331443ac378eeec1ae4e7, p-145d096e0144318fa6bec905, p-d8c2dd6136c5b4474ae5be2d) and the preamble (p-3a1e9859aebb5ac68ef1f9ea) are context passages of the same source.","Royal decree (legislation) taken under art. 2, sixth paragraph, of royal decree no. 213; no general-binding step is needed. Archived from Justel (consolidated HTML). This is a new stand-alone decree for 2027-2028, not an amendment of the royal decree of 18 May 2022; no amendment was found in the archived consolidation. Weekdays are not stated in the decree and were not derived here.","Statutory basis: royal decree no. 213 of 26 September 1983 (archived as royal-decree-213-1983), art. 2: for every year after 2000 the workers have six rest days and the King fixes their dates after the joint committee's advice; these rest days are assimilated with working days for social security. Arts. 3-4 of the same decree (a ban with two exceptions, where Sunday work is allowed by art. 12 of the Labour Act or for customer service at building-material traders, and compensatory rest within six weeks) refer literally only to the 1987-1992 dates; whether they cover these days is an open question (see lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1), and Social Penal Code art. 156 assumes a ban. Art. 5 suspends the contract with a flat daily wage equal to the unemployment benefit plus Constructiv's supplement, paid by Constructiv. Those articles are batch P1-045's material and were read here only as context.","The collective (CAO) rest days for 2027-2028 are set by a separate PC 124 CAO of 2 July 2026 (archived as pc124-cao-2026-07-02-rest-days, not read here and outside this package); whether that CAO has been made generally binding was not checked. A 2027 or 2028 calendar needs both sets.","For Flie: candidate entries for the 2027 and 2028 PC 124 sector calendar of statutory rest days, applying to all PC 124 manual workers regardless of region.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-23","evidenceIds":["e10"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 1, Art. 2, Art. 3, Art. 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-19c1db3b-6189-4221-94b5-e61f5046f56e

- inputSha256: `8c186ae51e08c8ed9cdac5499efef527cfd230394a4d035e1a8533956d351336`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-da070d52527e8f0f112e3eb7 (context), pc124-training-employment-cao-2021-12-16/p-054a5e0c9242b579be43934f (cited), pc124-training-employment-cao-2021-12-16/p-cabef91df7cc445049761c0b (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-cao-2023-06-26-training-employment/p-9e70c505d1ebf27a9aeb4366 (cited), pc124-cao-2023-06-26-training-employment/p-56375bf9e2c1c74657e012ea (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-f1930fb10f29455c308e3452 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-296626c037ed8c1874779e40 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-4871786a48bdade4c227f496 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-0bf86f4b71cd13b9acd83447 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-5a0fc4c9de80002889a0f837 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-f382171b5dd06a4d658b1a6d (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-0cec7e6ea5293a74fbfb2751 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-31ae32217acf978e6150811a (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-841b83823a283ac2bbdc41f9 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19c1db3b-6189-4221-94b5-e61f5046f56e","kind":"obligation","title":"PC 124 training CAO 2021 art. 41 (historical, 2021-2022, with art. 75 survival for mentor tracks concluded in that period): employer keeps the master-mentor at the same workplace as the worker and replaces a mentor absent for six continuous weeks (Dutch text) or more than six weeks (French text), informing Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"De werkgever ziet erop toe dat de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"meester-mentor op dezelfde arbeidsplaats wordt"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"tewerkgesteld als de arbeider waarvoor hij instaat."},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"De werkgever moet de meester-mentor die"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"gedurende een aaneengesloten periode van zes"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"weken afwezig is, vervangen en Constructiv erover"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"Artikel 48, § 2 moet als volgt verbeterd wor-"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"riode van meer dan zes weken afwezig is"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-296626c037ed8c1874779e40","quote":"De werkgever moet de meester-mentor die gedurende een aaneengesloten periode van zes weken afwezig is, vervangen en Constructiv erover inlichten."},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-5a0fc4c9de80002889a0f837","quote":"(Convention enregistrée le 8 mars 2022 sous le numéro 170940/CO/124)"},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-31ae32217acf978e6150811a","quote":"L'employeur est tenu de remplacer le maître-mentor qui est absent de l'entreprise pendant une période continue de plus de six semaines et d'en informer Constructiv."},{"id":"e17","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e18","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e22","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"looptijd van de overeenkomsten die tijdens de in"},{"id":"e23","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"lid 1 vastgestelde geldigheidsperiode werden"},{"id":"e24","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e25","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."}],"actor":{"text":"PC 124 employer running a master-mentor track.","evidenceIds":["e1","e4"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022, and under art. 75 for the duration of master-mentor agreements concluded in that period): Ensures that the master-mentor works at the same workplace as the worker in his charge, and replaces a master-mentor who is absent for a continuous period of six weeks (Dutch text; the French text reads more than six weeks, see timing) and informs Constructiv.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e17"]},"timing":[{"text":"Replacement duty triggered by a continuous absence of six weeks (Dutch text, deposited and Gazette); the French text, deposited and Gazette, reads more than six weeks. The registry's erratum to the 2023 successor agreement corrected the equivalent Dutch art. 48 § 2 to 'meer dan zes weken', matching the French. Agreement in force 1 September 2021 to 31 December 2022.","evidenceIds":["e5","e6","e7","e8","e9","e14","e16"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. The French Gazette text reproduces the same agreement as annex 1 with the same registration. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e10","e11","e12","e13","e15","e19","e20","e21"]},{"text":"Art. 75, second paragraph: for master-mentor tracks concluded from 1 September 2021 to 31 December 2022 the agreement keeps its effect for the duration of the track, also after 31 December 2022.","evidenceIds":["e17","e22","e23","e24","e25"]}],"quantities":[{"text":"Six weeks of continuous absence (Dutch text) or more than six weeks of continuous absence (French text); both Gazette texts keep the difference, so the boundary is open.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-054a5e0c9242b579be43934f (art. 41).","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr) was read on 9 December 2026 for art. 41 only; it differs from the deposited French column editorially ('six semaines' for '6 semaines').","Language difference: the Dutch text says 'gedurende een aaneengesloten periode van zes weken afwezig', the French text 'pendant une période continue de plus de 6 semaines'. The threshold (six weeks or more than six weeks) is therefore ambiguous in this text; both readings are recorded. The registry's erratum printed on page 1 of the archived 2023 successor agreement (pc124-cao-2023-06-26-training-employment, 181689/CO/124) corrects the Dutch art. 48 § 2 of that agreement to 'meer dan zes weken', so the French reading was kept for the successor; whether the same applies to this 2021 text was not settled: both Gazette annexes of the royal decree of 7 October 2022 keep the difference (see the Gazette limitation below). Language difference in a historical text; documentation only.","Successor 2023 rule: existing proposition lk-980b24a1-2a8e-4202-8cee-cfe65f348610 (art. 48 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, planning could warn when a mentor and the mentored worker are planned on different sites, and absence records could show a mentor absent for more than six weeks (French reading; the Dutch reading is six weeks); the replacement and notice to Constructiv remain the employer's own steps.","Gazette annexes (evidence e14 and e16): annex 1 to the royal decree of 7 October 2022 reproduces the Dutch art. 41 with 'gedurende een aaneengesloten periode van zes weken', as in the deposited Dutch column, and the French annex 1 (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, passage p-31ae32217acf978e6150811a, read 9 December 2026) keeps 'pendant une période continue de plus de six semaines', as in the deposited French column. Both languages of the Official Gazette therefore keep the difference; the publication does not settle it. The French Gazette text writes 'maîtrementor' without a hyphen in the first sentence; quotes keep it. The difference stays documentation only (row 32 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d).","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Reading note: art. 41 holds two duties of the same employer (same workplace; replacement and notice after an absence). One article and one actor, so the record is kept as one historical proposition; if the successor art. 48 proposition (lk-980b24a1-2a8e-4202-8cee-cfe65f348610) is split, this record can follow.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e18"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"UNKNOWN","note":"The agreement ended on 31 December 2022, so no new track could be concluded under it from 1 January 2023. For tracks concluded before, the rule continued for their duration (see transitional); the source gives no single end date."},"verifiedOn":"2026-12-24","transitional":[{"text":"Art. 75, second paragraph: the agreement keeps its effect for the duration of the agreements concluded from 1 September 2021 to 31 December 2022 under Title II and chapter 5 of Title III (master-mentor tracks). This rule therefore continued after 31 December 2022 for such a track, for its duration (12 months from the annex, art. 38 para. 1).","evidenceIds":["e17","e22","e23","e24","e25"]}]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-cao-2005-12-22-working-time p-38e43ef97449a22d00ab782e (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
toegepast.
• Een kopie van het bij punt 2.5. bedoelde document i.v.m. de verschillende
uurregelingen die in de ondememing toepasbaarzijn in uitvoering van de
sectorale regeling van de 10 uren per dag.
Ik bevestig op mijn eer dat deze verklaring getrouw en volledig is.
Opgemaaktte , op
(Handtekening en identiteit van de werkgever of zijn afgevaardigde).
;
CAO. van 22 december 2005 - Arbeidstijdorganisatie.
9
' Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties
werkgeversorç van de bouwsector of bij het Fonds voor
Bestaanszekerheid van de Werklieden uit het Bouwbedrijf.
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 9 UREN PER PAG - FLEXIBELE
ARBEIDSWEEK1
2
Collectieve toetredingsovereenkomst van van
de onderneming
```

### pc124-cao-2005-12-22-working-time p-1849c5baf5d6db235754f039 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verklaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time p-54ec1d8e8e9b75c45aece36f (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 1. Deze collectieve toetredingsovereenkomst wordt gesloten tussen:
• De ondernemina:
- Woonplaats of sociale zetel:
- Postcode: Gemeente:
- Telefoon:
- Inschrijvingsnummer R.S.Z.:
- Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni van
het aan detoetreding voorafgaande jaar:
- Vertegenwoordigd door:
(naam enfunctie)
• en de volgende representatieve vakorganisaties3
- De A.C.V. Bouwen Industrie, vertegenwoordigd door:
(naam en functie)
- De Algemene Centrale, vertegenwoordigd door:
(naam enfunctie)
- De A.C.L.V.B., vertegenwoordigd door:
(naam en functie)
1
C A O . van 22 december 2005 - Arbeidstijdorganisatie.
' Datum waarop de toetredingsovereenkomst in de onderneming wordt ondertekend.
```

### pc124-cao-2005-12-22-working-time p-cf7c66e1a3dbc376f16d5cdb (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Deze overeenkomst moet worden ondertekend door een vertegenwoordiger van elk van de vakorganisaties die
zitting hebben in het Paritair Comité voor het Bouwbedrijf en die vertegenwoordigd zijn in de
vakbondsafvaardiging van de onderneming. Bij ontstentenis van een vakbondsafvaardiging moet de
overeenkomst worden ondertekend door een vertegenwoordiger van minstens 2 vakorganisaties die zitting
hebben in het Paritair Comité voor het Bouwbedrijf en die het meest representatief zijn voor het
arbeiderspersoneel van de onderneming.
```

### pc124-cao-2005-12-22-working-time p-d86577e0f8f7fcf818ce6c9e (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst is van toepassing op de onderneming
bedoeld in artikel 1 en op de arbeiders die zij tewerkstelt.
```

### pc124-cao-2005-12-22-working-time p-d9f099b91c976447a678d7f0 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 4. De werkgever zal de regeling bedoeld in artikel 3 van deze overeenkomst
toepassen met inachtneming van de bepalingen van voormelde C.A.O. van 22 december
2005.
```

### pc124-cao-2005-12-22-working-time p-e2db08d34282da7902190d11 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 5. In toepassing van de sectorale regeling van de flexibele arbeidsweek:
1. Mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 5 uur worden
verhoogd.
2. Wordt het weekkrediet aan bijkomende uren gebruikt in de loop van maandag tôt vrijdag,
ten belope van maximum één bijkomend uur per dag4.
3. Wordt de gemiddelde wekelijkse arbeidsduur van 40 uur op jaarbasis nageleefd door
toekenning van betaalde rustdagen.
4. Worden de rustdagen toegekend zodra één of meerdere dagen of perioden van slecht
weer of gebrek aan werk voorkomen die, indien er geen rustdagen waren geweest, de
tijdelijke werkloosheid van de arbeiders waarop de regeling van toepassing is, zou
hebben gerechtvaardigd.
5. Worden de bijkomende uren betaald aan het normale uurloon van de betrokken arbeider.
Het loon voor de bijkomende uren wordt betaald op het ogenblik dat de inhaalrust wordt
toegekend.
```

### pc124-cao-2005-12-22-working-time p-d050abf11ea8d4ea91c1eae8 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 6. De verschillende uurregelingen die in toepassing van de sectorale regeling van de
flexibele arbeidsweek in de onderneming kunnen worden toegepast, zijn in een document
opgenomen dat wordt toegevoegd aan deze overeenkomst. Dit document vermeldt
eveneens de normale uurregelingen die in de onderneming van toepassing zijn.
```

### pc124-cao-2005-12-22-working-time p-3ba15eca58d433cf80044346 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 7. De période van 12 maanden waarbinnen de gemiddelde wekelijkse arbeidsduur
5
van 40 uur moet worden nageleefd, loopt van tôt .
```

### pc124-cao-2005-12-22-working-time p-54cefeb0979dbce8e3a684c4 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 8. Deze toetredingsovereenkomst wordt, na goedkeuring door het Beperkt Comité
van het Paritair Comité, samen met de in artikel 6 bedoelde bijlage, bij het arbeidsreglement
van de onderneming gevoegd.
```

### pc124-cao-2005-12-22-working-time p-c9f442b0abdf03a5b4927ceb (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 9. De werkgever verbindt zich ertoe:
1. de wettelijke regeling van de flexibele arbeidsweek (art. 20bis van de wet van 16/03/1971)
niet toe te passen tijdens de geldigheidsduur van deze toetredingsovereenkomst;
2. het tewerkstellingspeil in de onderneming te behouden tijdens de geldigheidsduur van
deze toetredingsovereenkomst;
3. de maandelijkse prestatiestaten6 op te maken en elke maand op te sturen naar het Fonds
voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf;
4. op vraag van het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
bijkomende inlichtingen en bewijsstukken overte maken waardoor het Fonds de
toekenning van de inhaalrust kan controleren.
4
D.w.z. één uur meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur.
b
Indien geen andere période wordt gekozen, moet de période gaande van 1 april tôt 31 maart van het volgende
jaar worden ingevuld.
Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties van de bouwsector of bij het Fonds voor
Bestaanszekerheid van de Werklieden uit het Bouwbedrijf.
```

### pc124-cao-2005-12-22-working-time p-a1d4109a1c083e9bbf7cac51 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 10. Deze toetredingsovereenkomst treedt in werking op en
7
verstrijkt op
Deze overeenkomst is gesloten onder voorbehoud van goedkeuring door het Beperkt Comité
van het Paritair Comité voor het Bouwbedrijf.
De ondertekenende partijen:
• Voor de ondememinq:
(naam)
(functie)
(handtekening)
• Voor elk van de vakorqanisaties:
(naam)
. (functie)
... (handtekening)
(naam)
. (functie)
... (handtekening)
(naam)
. (functie)
... (handtekening)
```

### pc124-cao-2005-12-22-working-time p-6b2e66618321392ca760a658 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
' De geldigheid van de toetredingsovereenkomst moet zo worden vastgesteld dat de regeling tenminste
gedurende de bij artikel 7 bedoelde toepassingsperiode van 12 maanden kan worden toegepast De
geldigheidsduur van de toetredingsovereenkomst kan ook zo worden vastgesteld dat de regeling gedurende een
tweede toepassingsperiode van 12 maanden kan worden toegepast
z>
PARITAIR COMITE VOOR HET BOUWBEDRUF
TOETREDINGSAKTE 1TOT DE SECTORALE REGELING VAN 9
UREN PER DAG - FLEXIBELE ARBEIDSWEEK2
Toetredingsakte van van de onderneming
Deze toetredingsakte moet behoorlijk ingevuld, gedateerd en ondertekend, in twee
exemplaren (origineel en een door de werkgever voor eensluidend verklaarde kopie), voor
goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, worden
verstuurd naar:
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
1. Identificatie van de werkqever
Naam en voomaam of firmanaam:
Woonplaats of sociale zetel: Straat
```

### pc124-cao-2005-12-22-working-time p-d9c290d7377fcd5f6a5c021c (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Postcode: Gemeente:
Telefoon:
Identiteit van de werkgever4:
Functie:
Inschrijvingsnummer R.S.Z.:
Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni
van het jaar voorafgaand aan de toetreding:
2. Invoerinq van de sectorale regeling van de flexibele arbeidsweek
2.1. Ingevoerde regeling
• In toepassing van de sectorale regeling van de flexibele arbeidsweek
mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 5
uur worden verhoogd.
• Het weekkrediet aan bijkomende uren wordt gebruikt in de loop van
maandag tôt vrijdag, ten belope van maximum één bijkomend uur per
dag 5 .
• De gemiddelde wekelijkse arbeidsduur van 40 uur wordt op jaarbasis
nageleefd doortoekenning van betaalde rustdagen.
Dit model van toetredingsakte kan slechts worden gebruikt door de bouwondernemingen die minder dan 50
werknemers tewerkstellen op 30 juni van het aan de toetreding voorafgaande jaar en die geen
vakbondsafvaardiging hebben.
```

### pc124-cao-2005-12-22-working-time p-66f7e95f05c931c4d4ca0790 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
l CAO. van 22 december 2005 - arbeidstijdorganisatie
3
Datum waarop de toetredingsakte in de onderneming wordt getekend.
4
Of van zijn afgevaardigde. De identiteit die hier wordt vermeld, moet overeenstemmen met die van de
ondertekenaar op het einde van het formulier.
5
D.w.z. één uur meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur.
2.2. Vaststellinq van de période voor het naleven van de gemiddelde wekeliikse
arbeidsduur
De période van 12 maanden waarbinnen de gemiddelde wekelijkse
arbeidsduur van 40 uur moet worden nageleefd, loopt van
6
tôt .
2.3. Toekenning inhaalrust
De rustdagen worden toegekend zodra één of meerdere dagen of perioden
van slecht weer of gebrek aan werk voorkomen die, indien er geen rustdagen
waren geweest, de tijdelijke werkloosheid van de arbeiders waarop de
regeling van toepassing is, zou hebben gerechtvaardigd.
2.4. Betaling van het loon voor de bijkomende uren
```

### pc124-cao-2005-12-22-working-time p-a232d4e72596bde805b2a7f4 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
De bijkomende uren worden betaald aan het normale uurloon van de
betrokken arbeider. Het loon voor de bijkomende uren wordt betaald op het
ogenblik dat de inhaalrust wordt toegekend.
2.5. Altematieve uurregelingen
De verschillende uurregelingen die in toepassing van de sectorale regeling
van de flexibele arbeidsweek in de ondememing kunnen worden toegepast,
zijn opgenomen in een document dat aan deze akte wordt toegevoegd en
samen met de akte bij het arbeidsreglement wordt gevoegd.
3. Geldigheidsduur van de toetredingsakte:
7
Deze toetredingsakte is geldig van tôt .
Ze is opgesteld onder voorbehoud van goedkeuring door het Beperkt Comité van het
Paritair Comité voor het Bouwbedrijf.
4. Bijkomende verklaringen
4.1. De ondergetekende bevestigt:
• dat er in de ondememing geen vakbondsafvaardiging bestaat;
• dat de raadplegingsprocedure van de arbeiders van de ondememing werd
nageleefd overeenkomstig de bepalingen van artikel 42 van de C.A.O. van
22 december2005.
4.2. De onderqetekende verbindt zich ertoe:
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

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

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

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

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time p-b153d12455d58d2ada9e42d9 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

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

### pc124-cao-2005-12-22-working-time p-6c388900dec589d2c7826aa3 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 13. De sectorale regeling van de flexibele Article 13. Le régime sectoriel de la semaine de
arbeidsweek die door deze collectieve arbeids- travail flexible a pour objectifs de réduire le nombre
overeenkomst wordt geregeld, beoogt de de journées de chômage temporaire et de limiter le
vermindering van het aantal dagen tijdelijke werk- recours aux heures supplémentaires, en
loosheid en de beperking van de overuren, door aménageant les horaires de travail sur une base
een flexibele aanpassing van de uurregelingen. flexible.
```

### pc124-cao-2005-12-22-working-time p-8f4ee4c3eddcd42a66f77c33 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 14. De sectorale regeling van de flexibele Article 14. Le régime sectoriel de la semaine de
arbeidsweek is een alternatief voor de regeling die travail flexible est une alternative au régime
door artikel 20bis van de arbeidswet van 16 maart organisé par l'article 20bis de la loi du 16 mars
1971 wordt georganiseerd. 1971 sur le travail.
```

### pc124-cao-2005-12-22-working-time p-63d3123d63bc90c984f5ded3 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 15. De toepassing van de sectorale Article 15. L'utilisation du régime sectoriel de la
regeling van de flexibele arbeidsweek impliceert semaine de travail flexible entraîne renonciation,
dat gedurende de toepassingsperiode afstand durant la période d'application, à l'application du
wordt gedaan van de toepassing van de in artikel régime général visé à l'article 12.
12 bedoelde algemene regeling.
Onderafdeling 2 Biikomende uren Sous-section 2. Les heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-48b823c28ee12ee5dd86147b (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 16. Door de toepassing van de sectorale Article 16. L'application du régime sectoriel de la
regeling van de flexibele arbeidsweek mag de semaine de travail flexible permet à l'employeur
werkgever de bij artikel 8 bedoelde wekelijkse d'adapter la durée hebdomadaire de travail visée à
arbeidsduur aanpassen aan de behoeften van de l'article 8 aux besoins de la production, en
productie door deze wekelijkse duur met maximum augmentant cette durée hebdomadaire à
5 uur te verhogen concurrence d'un nombre maximum de 5 heures.
Het in lid 1 bedoelde weekkrediet aan bijkomende Le crédit hebdomadaire d'heures complémentaires
uren wordt gebruikt in de loop van maandag tôt visé à l'alinéa 1 e r est utilisé au cours des journées
vrijdag, ten beloop van maximaal 1 uur per dag ten du lundi au vendredi à raison d'une heure par jour
opzichte van de in het arbeidsreglement voorziene au maximum par rapport à la durée journalière de
dagelijkse arbeidsduur. travail inscrite dans le règlement de travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-ff4fab2d9dc9040a3b4f4f8e (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 17. § 1. De naleving van de bij artikel 8 Article 17. § 1 e r . Le respect de la durée
bedoelde wekelijkse duur gebeurt door de hebdomadaire fixée à l'article 8 s'opère par l'octroi
toekenning van volledige betaalde rustdagen. de jours complets de repos rémunérés.
```

### pc124-cao-2005-12-22-working-time p-5e30c0204028d7a496562ce2 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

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

### pc124-cao-2005-12-22-working-time p-5b4bec81a6f29b54a9e07fb5 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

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

### pc124-cao-2005-12-22-working-time p-ea9a12fc8486400494fa0966 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 9. Overeenkomstig artikel 7 van koninklijk Article 9. Conformément à l'article 7 de l'arrêté
besluit nr 213 van 26 september 1983 kan de da- royal n° 213 du 26 septembre 1983, la durée du
gelijkse arbeidsduur worden vastgesteld op 9 uren. travail peut être portée à 9 heures par jour.
```

### pc124-cao-2005-12-22-working-time p-8afbcd50ed5009305b0cc396 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
artikel 3 van de collectieve arbeidsovereenkomst de la convention collective de travail du 29
van 29 september 2005 ter uitvoering van artikel septembre 2005 portant exécution de l'article 26bis
26bis van de arbeidswet van 16 maart 1971. de la loi du 16 mars 1971 sur le travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Onderafdelinci 3. ToepassinQsvoorwaarden Sous-section 3. Conditions d'application du régime
```

### pc124-cao-2005-12-22-working-time p-cf2f751f43d0143cd8c7a445 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 20. Het sectoraal stelsel van de flexibele Article 20. Le régime sectoriel de la semaine de
werkweek is van toepassing in de ondernemingen travail flexible est applicable dans les entreprises
bedoeld in artikel 1, nadat de werkgever tôt de visées à l'article 1 e r , après que l'employeur ait
sectorale regeling is toegetreden volgens de pro- adhéré au régime sectoriel conformément aux
cédures en regels van hoofdstuk 6. procédures et modalités déterminées par le
chapitre 6.
```

### pc124-cao-2005-12-22-working-time p-754ec217d2a1f4ba5a2c3ba9 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 21. De toetreding tôt de sectorale regeling Article 21. L'adhésion du régime sectoriel de la
van de flexibele arbeidsweek houdt in dat de semaine de travail flexible comporte l'engagement
werkgever er zich toe verbindt de contrôle- de l'employeur de respecter les procédures de
procédures op de compensatie van het bij artikel contrôle de la compensation du crédit d'heures
16 bedoelde urenkrediet en de toekenning van het visé à l'article 16 et de l'octroi de l'avantage
bij artikel 24 bedoelde specifiek voordeel, na te spécifique visé à l'article 24.
leven.
Onderafdelinq 4. Regels voor het toezicht op de Sous-section 4. Modalités de contrôle de la
compensatie van de biikomende uren compensation des heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-6659d7a48c2b2e4415c92d90 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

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

### pc124-cao-2005-12-22-working-time p-8d43180c1e291ba7b813dab0 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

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

### pc124-cao-2005-12-22-working-time p-0a89fd782f07537666431001 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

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

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-d874513d79c7468c0ea331da (context by lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
complémentaires est payée au moment de l'octroi des jours de repos.
2.5. Horaires de travail alternatifs
Les différents horaires de travail applicables dans l'entreprise en exécution du
régime sectoriel de la semaine de travail flexible sont mentionnés dans un
document annexé au présent acte d'adhésion, l'ensemble étant joint au
règlement de travail de l'entreprise.
Durée de validité de l'acte d'adhésion
Le présent acte d'adhésion est valable du au
Cet acte est établi sous réserve de son approbation par le Comité restreint de la
Commission paritaire de la construction.
4. Déclarations de l'employeur
4.1. Le soussigné atteste :
• qu'il n'y a pas de délégation syndicale dans l'entreprise;
• que la procédure de consultation des ouvriers de l'entreprise a été
appliquée conformément aux dispositions de l'article 42 de la convention
collective de travail du 22 décembre 2005.
4.2. Le soussigné s'engage:
• à appliquer le régime sectoriel de la semaine de travail flexible
conformément aux dispositions de la convention collective de travail
applicable en la matière 8;
```

### pc124-cao-2005-12-22-working-time p-ac96c6fd42bc4b2bc5562810 (context by lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 48. De gemiddelde wekelijkse arbeidsduur Article 48. La durée hebdomadaire moyenne de
van 40 uur moet worden nageleefd over een travail de 40 heures doit être respectée sur une
ononderbroken période van 12 maanden. période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze L'employeur détermine le début et la fin de cette
période in zijn toepassingsakte; indien hij dit période dans son acte d'application; à défaut, la
nalaat, wordt de période vastgesteld van 1 april tôt période est fixée du 1 e r avril au 31 mars de l'année
31 maart van het volgende jaar. suivante.
```

### pc124-cao-2005-12-22-working-time p-c32737637b3f1b2b4519b300 (cited by lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 49. De bijkomende uren van het bij artikel Article 49. Les heures complémentaires du crédit
16 of bij artikel 30 bedoelde weekkrediet worden hebdomadaire visé aux articles 16 ou 30 sont
betaald aan het normale tarief van het uurloon van rémunérées au taux normal du salaire horaire de
de betrokken arbeider. l'ouvrier concerné.
Het loon voor deze bijkomende uren wordt betaald La rémunération de ces heures complémentaires
op het ogenblik dat de in artikel 17 of 32, § 2 en 3 est payée au moment de l'octroi des jours com-
bedoelde volledige rustdagen worden toegekend. plets de repos visés aux articles 17 ou 32, § 2 et 3.
```

### pc124-cao-2005-12-22-working-time p-5c90e93e41e1fa77bf18743b (cited by lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 50. Indien de inhaalrust niet kan worden Article 50. Lorsque le repos compensatoire ne
toegekend vôôr het einde van de arbeids- peut être octroyé avant la fin du contrat de travail,
overeenkomst moet het loon voor de bijkomende la rémunération des heures complémentaires doit
uren worden betaald, uiterlijk op de eerste être payée au plus tard au premier jour de paie qui
betaaldag die volgt op de datum waarop de suit la date à laquelle le contrat de travail a pris fin.
arbeidsovereenkomst eindigt.
Afdeling 4. Loondocumenten Section 4. Documents de paie
```

### pc124-cao-2005-12-22-working-time p-e5d66ea11cd43200b45c0dd7 (context by lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 51. Bij elke definitieve betaling van het Article 51. Lors de chaque règlement définitif de la
maandloon: rémunération du mois, l'employeur:
• vermeldt de werkgever in de afrekening voor • mentionne dans le décompte remis à l'ouvrier
de arbeider het aantal bijkomende uren waar- le nombre d'heures complémentaires pour
voor de betaling is uitgesteld overeenkomstig lequel la rémunération est différée
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-898952e792fb026a51b9d2c7 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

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

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-e73b13cfd96eeeb6f8c4bba6 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 7. De in de artikelen 2 en 3 bedoelde Article 7. Les cotisations visées aux articles 2 et 3
bijdragen moeten driemaandelijks en uiterlijk op de doivent être versées trimestriellement à
laatste dag van de maand die volgt op het kwartaal l'organisme de perception prévu par l'article 6 au
worden gestort bij het in artikel 6 bedoelde plus tard le dernier jour du mois qui suit le
inningsorganisme. trimestre.
De betaling van de bijdragen mag uitsluitend ge- Le paiement des cotisations doit être effectué
schieden via storting of overschrijving op het credit exclusivement par versement ou virement au crédit
van de financiêle rekening van het inningsorganis- du compte financier de l'organisme de perception,
me, waarbij gebruik moet worden gemaakt van het en utilisant le bulletin de virement que l'organisme
overschrijvingsformulier dat het inningsorganisme de perception envoie dans le courant du 3e mois
in de loop van de 3e maand van elk kwartaal aan de chaque trimestre aux employeurs visés à
de in artikel 1 bedoelde werkgevers toestuurt. De l'article 1'. La date du paiement est celle de
datum van inschrijving op de rekening van het l'inscription au compte de l'organisme de
inningsorganisme geldt ais betalingsdatum. perception.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-57200b9ccafdb4d5dc6ab68c (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 8. De bijdragen die niet werden betaald Article 8. Les cotisations non payées dans le délai
binnen de door artikel 7 vastgestelde termijn geven fixé par l'article 7 donnent lieu au paiement par
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 4
aanleiding tot de betaling door de werkgever van l'employeur d'une majoration de cotisation de 10%
een bijdrageverhoging met 10 % van het verschul- du montant dû et d'un intérêt de retard dont le taux
digde bedrag en een verwijlintrest waarvan het est celui prévu pour les cotisations de sécurité
percentage overeenstemt met wat is bepaald voor sociale en application de la loi du 27 juin 1969
de sociale zekerheidsbijdragen in toepassing van révisant l'arrêté-loi du 28 décembre 1944,
de wet van 27 juni 1969 houdende herziening van concernant la sécurité sociale des travailleurs.
de besluitwet van 28 december 1944 betreffende L'intérêt de retard est dû à partir de l'expiration du
de maatschappelijke zekerheid der arbeiders. De délai fixé par l'article 7, jusqu'au jour du paiement
verwijlintrest is verschuldigd vanaf het verstrijken des cotisations.
van de door artikel 7 vastgestelde termijn, tot op de
dag waarop de bijdragen werden betaald.
De bijdrageverhogingen en de verwijlintresten Les majorations de cotisation et les intérêts de
worden door het in artikel 6 bedoelde inningsorga- retard sont perçus pour le compte du Fonds de
nisme geïnd voor rekening van het Fonds voor sécurité d'existence des ouvriers de la construction
Bestaanszekerheid van de Werklieden uit het par l'organisme de perception visé à l'article 6.
Bouwbedrijf.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-e4ddcc05045f1f43fe4ef40f (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 9. De erkende sociale secretariaten van Article 9. Les secrétariats sociaux agréés des
werkgevers beschikken over een termijn van 20 employeurs disposent d'un délai de 20 jours
werkdagen vanaf het verstrijken van de in artikel 7, ouvrables à partir de l'expiration du délai fixé à
bedoelde termijn om aan het in artikel 6 bedoelde l'article 7, pour faire parvenir à l'organisme de
inningsorganisme de bijdragen te laten geworden perception visé à l'article 6, les cotisations qu'ils
die zij binnen die termijn van hun aangeslotenen ont reçus de leurs affiliés dans ce délai.
hebben bekomen.
Hoofdstuk 4 — Administratieve bepalingen Chapitre 4— Dispositions d'ordre
administratif
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-b6db89496f98da9b83db858d (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Article 10. L'organisme de perception visé à
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-87219bd53a58b6fc85c2ecfa (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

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

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-4559eda960173cb7f0cdb102 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
tewerkstellingen van personen met een s'applique pas aux occupations des personnes
arbeidsovereenkomst voor studenten, bedoeld in avec un contrat d'occupation d'étudiants, visé au
Titel VII van de wet van 3 juli 1978 betreffende de Titre VII de la loi du 3 juillet 1978 relative aux
arbeidsovereenkomsten. contrats de travail.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-206e94735a37712e7e019199 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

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

### pc124-cao-2019-02-14-stamps p-3394423aebe19728bd0da889 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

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

### pc124-cao-2019-02-14-stamps p-09f29ea23ef097b3738792f7 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29, lk-946a6365-1058-49c3-a086-cb79f17fd260)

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

### pc124-cao-2019-02-14-stamps p-66e26472dc0a3b144dce0a0c (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29, lk-946a6365-1058-49c3-a086-cb79f17fd260)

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

### pc124-cao-2019-02-14-stamps p-7e97273d9b6875796b1c1dc1 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29, lk-946a6365-1058-49c3-a086-cb79f17fd260)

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

### pc124-cao-2019-02-14-stamps p-1687a4f55f54c881ed9763ce (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29, lk-946a6365-1058-49c3-a086-cb79f17fd260)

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

### pc124-cao-2019-02-14-stamps p-aa7fe89b8fc30ba3f2df7fd7 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29, lk-946a6365-1058-49c3-a086-cb79f17fd260)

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

### pc124-cao-2019-02-14-stamps p-9d63293b9d4e6ce0dfc6d6d8 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29, lk-946a6365-1058-49c3-a086-cb79f17fd260)

```text
Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er
2019. janvier 2019.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 12 dénonciation sont identiques à celles de la CCT
september 2013 die zij wijzigt. précitée du 12 septembre 2013 qu'elle modifie.
Zegels buitenlandse werkgever -- CAO -14.02.2019 - CCT - Timbres employeur étranger - 3
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-e9a21578915f7b5af45d0d58 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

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

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-47f50c9971774ba4fd72f2c4 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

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

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-fc784ce7de3cc8dd1b9a553d (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties,
in achtneming van een opzeggingstermijn van 2 moyennant un préavis de deux ans. La
jaar. De opzegging wordt betekend bij dénonciation est signifiée par lettre recommandée,
aangetekend schrijven, gericht aan de Voorzitter adressée au président de la Commission paritaire
van het Paritair Comité voor het Bouwbedrijf. de la Construction.
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 10
```

### pc124-cao-2014-09-11-student-saturday-work p-c04d81409493c53a50f6ece7 (context by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654)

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

### pc124-cao-2014-09-11-student-saturday-work p-7501ccc4566278d7b99bb676 (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a)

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

### pc124-cao-2014-09-11-student-saturday-work p-140dbe4cb05ef28e3466cd5e (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a)

```text
Artikel 5. Volgens de geldende veiligheidsre- Article 5. Conformément aux réglementations
glementering mogen studenten niet worden en vigueur en matière de sécurité, les étudiants
tewerkgesteld aan niet-toegestane activiteiten ne peuvent pas être occupé à des activités non
op basis van de Codex Welzijn (koninklijk autorisées sur la base du code du bien-être
besluit van 3 mei 1999 betreffende de (arrêté royal du 3 mai 1999 relatif à la protection
bescherming van jongeren op het werk). des jeunes au travail).
```

### pc124-cao-2023-06-26-working-time-organisation p-c5a96c0153c34f6189fde5f2 (context by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654)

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

### pc124-cao-2023-06-26-working-time-organisation p-85244ef82725765788e7f837 (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654)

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

### pc124-cao-2023-06-26-working-time-organisation p-05855a55006c11c994b3134c (context by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654)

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

### pc124-cao-2014-09-11-student-saturday-work p-189c3f2443bd948b13928702 (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba)

```text
Artikel 7. Studenten mogen niet worden Article 7. Les étudiants ne peuvent pas être
tewerkgesteld op zaterdag wanneer er occupés le samedi lorsqu'il y a du chômage
effectieve tijdelijke werkloosheid wegens temporaire effectif pour cause économique
economische reden is in de week van en durant la semaine et celle qui suit ce samedi.
volgend op die zaterdag.
Hoofdstuk 5 — Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-09-11-student-saturday-work p-737caa05983cc18140f14dab (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba)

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

### pc124-cao-2023-06-26-working-time-organisation p-e7ddbc5d0e4d0221750d8750 (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a)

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

### pc124-cao-2023-06-26-working-time-organisation p-d7e5b08b518595318aebcd1b (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a)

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

### pc124-cao-2014-09-11-student-saturday-work p-cf18eb95d7fe5f774b8531f3 (cited by lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba)

```text
Artikel 6. V66r de eerste tewerkstelling wordt Article 6. Avant la première occupation, une
een risicoanalyse uitgevoerd op basis van de analyse des risques basée sur la description de
functiebeschrijving (toolboxmeeting). Het la fonction (toolbox meeting) est effectuée.
uitvoeren van deze risicoanalyse wordt L'accomplissement de cette analyse des
bewezen door een document ondertekend door risques est attesté par un document signé par
de student. l'étudiant.
```

### pc124-cao-2023-06-26-working-time-organisation p-2a3a71b513e730ef08f43759 (context by lk-a8218031-50cb-4526-a771-1e9c6f7c786a)

```text
Artikel 6. Een artikel 8bis wordt op het einde van Article 6. Un article 8bis est ajouté à la fin du
Hoofdstuk 4 (Veiligheidsregels) van de cao van 11 Chapitre 4 (Règles en matière de sécurité) de la
september 2014 - Studentenarbeid op zaterdag in CCT du 11 septembre 2014 - Travail des étudiants
de ondernemingen die ressorteren onder het le samedi dans les entreprises qui ressortissent à
Paritair Comité voor het Bouwbedrijf ingevoegd. la Commission paritaire de la construction. Cet
Dit artikelluidt als volgt: article est libellé comme suit:
"Artikel 8bis. De bepalingen van dit hoofdstuk "Article 8bis. Les dispositions de ce chapitre ne
doen geen afbreuk aan de bepalingen over de portent pas préjudice aux règles relatives aux
basisveiligheidsopleidingen bepaald door de CAO formations à la sécurité de base qui sont fixées par
van 12 mei 2022 en door het KB van 7 april 2023 la CCT du 12 mai 2022 et par l' AR du 7 avril 2023
(opleiding basisveiligheid tijdelijke en mobiele (formation de base à la sécurité concernant les
bouwplaatsen)." chantiers temporaires et mobiles)."
Hoofdstuk 5 - Wijzigingen aan de cao van Chapitre 5 - Modification à la CCT du 12 mai
12 mei 2022 2022
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Article 12.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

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

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-3c723f2d0ab71b83977b92d4 (context by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3)

```text
§4. In afwijking van §1 heeft de bepaling van artikel §4. Par dérogation au 1er alinéa, la disposition de
5, §5, slechts uitwerking op het ogenblik van de l'article 5, § 5, ne prend effet qu'à l'entrée en
inwerkingtreding van het koninklijk besluit waarbij vigueur de l'arrêté royal par lequel la limite de
het grensbedrag van de mobiliteitsvergoeding,
l'allocation de mobilité prévue par l'AR du 28
bepaald in het KB van 28 november 1969 tot
uitvoering van de wet van 27 juni 1969 tot novembre 1969 pris en exécution de la loi du 27
herziening van de besluitwet van 28 december juin 1969 révisant l'arrêté-loi du 28 décembre 1944
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 6
1944 betreffende de maatschappelijke zekerheid concernant la sécurité sociale des travailleurs, est
der arbeiders, minimaal wordt verhoogd tot € portée au minimum à 0,1579 euro.
0,1579.
Jusqu'à l'entrée en vigueur de l'arrêté royal par
Tot het ogenblik van de inwerkingtreding van het
koninklijk besluit waarbij het grensbedrag van de lequella limite de l'allocation de mobilité prévue par
mobiliteitsvergoeding, bepaald in het KB van 28 l'AR du 28 novembre 1969 portant exécution de la
november 1969 tot uitvoering van de wet van 27 loi du 27 juin 1969 révisant l'arrêté-loi du 28
juni 1969 tot herziening van de besluitwet van 28 décembre 1944 concernant la sécurité sociale des
december 1944 betreffende de maatschappelijke travailleurs, est portée au minimum à 0,1579 euro,
zekerheid der arbeiders, minimaal wordt verhoogd les dispositions suivantes restent d'application:
```

### pc124-cao-2019-09-30-travel p-4ecb9ec4a302af2a5bdaebec (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
lJeerltigging-Dépôt: 18/10/2019
Regi!' Enregistr.: 16/01/2020
N°: 156,421/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 30 september 2019 ceT du 30 septembre 2019
Tegemoetkoming in de Intervention dans les frais de
reiskosten déplacement
```

### pc124-cao-2019-09-30-travel p-52cfe2e7cc6b5001e5b36441 (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
Artikel 1. Deze cao is van toepassing op de Article 1er• Cette CCT s'applique aux employeurs
werkgevers van de ondernemingen die onder het des entreprises ressortissant à la Commission
Paritair Comité voor het Bouwbedrijf ressorteren paritaire de la construction et aux ouvriers qu'ils
en op de arbeiders die zij tewerkstellen. occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les
arbeidsters tewerkgesteld krachtens een ouvrières occupés en vertu d'un contrat de travail
arbeidsovereenkomst voor werklieden, bedoeld in d'ouvrier, visé à l'article 2 de la loi du 3 juillet 1978
```

### pc124-cao-2019-09-30-travel p-8262e0ee12922336ba6a91dc (context by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
artikel 2 van de wet van 3 juli 1978 betreffende de relative aux contrats de travail.
arbeidsovereenkomsten.
De bepalingen van deze cao betreffende de Les dispositions de cette CCT relatives à l'octroi
toekenning van een mobiliteitsvergoeding zijn d'une indemnité de mobilité sont également
eveneens van toepassing op de jongeren d'application aux jeunes occupés avec un contrat
tewerkgesteld met een overeenkomst in een dans le cadre d'un régime d'alternance.
stelsel van duaalleren.
```

### pc124-cao-2019-09-30-travel p-046873c5553234bdf81b9b70 (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § 1er. Les travailleurs doivent effectuer le
moeten doen tussen hun woonplaats en de sociale déplacement entre leur domicile et le siège social
zetel of de plaats van tewerkstelling dienen te ou le lieu de travail par leurs propres moyens sauf
gebeuren op eigen kracht uitgezonderd indien de si l'employeur met un véhicule à disposition pour
werkgever voor deze verplaatsingen een voertuig ces déplacements.
ter beschikking stelt.
```

### pc124-cao-2019-09-30-travel p-1da68a93dc586a20c53ab09c (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais
die de arbeider daarvoor maakt. Deze tussenkomst supportés par l'ouvrier. Cette intervention prend la
omvat een terugbetaling van de reiskosten forme d'un remboursement des frais de
berekend op basis van de tarieven van het déplacement, calculé sur la base des tarifs des
spoorwegvervoer wanneer de arbeider zich op chemins de fer, lorsque l'ouvrier se déplace par ses
eigen kracht verplaatst. Ze wordt aangevuld met propres moyens. Elle est complétée par une
een mobiliteitsvergoeding die de arbeider indemnité de mobilité, dont l'ouvrier bénéficie
eveneens geniet wanneer hij zich verplaatst met également lorsqu'il se déplace avec un véhicule
een voertuig dat de werkgever ter beschikking stelt. mis à disposition par l'employeur.
De arbeider die zich met de fiets verplaatst Le travailleur qui se déplace à vélo reçoit une
ontvangt een fietsvergoeding in plaats van een indemnité de déplacement à bicyclette au lieu d'un
terugbetaling van de reiskosten en de remboursement des frais de déplacement et de
mobiliteitsvergoeding. l'indemnité de mobilité.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 1
Wanneer de werkgever voor de verplaatsingen een Lorsque l'employeur met un véhicule à disposition
voertuig ter beschikking stelt, genieten de pour les déplacements, les travailleurs bénéficient
arbeiders van een terugbetaling van de reiskosten du remboursement des frais de déplacement tel
zoals hierna bepaald voor de eventuele que prévu ci-après pour leur déplacement éventuel
verplaatsing tussen hun woonplaats en de entre leur domicile et l'endroit de prise en charge,
opstapplaats en van de mobiliteitsvergoeding over ainsi que de l'indemnité de mobilité pour la totalité
```

### pc124-cao-2019-09-30-travel p-c2ba45ddbf2eeb0f0158a3b2 (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
het ganse traject. Onder opstapplaats wordt du trajet. L'endroit de prise en charge est l'endroit
verstaan de op ondernemingsniveau afgesproken convenu au niveau de l'entreprise à partir duquel et
plaats van waaruit en tot waar de arbeider gebruik jusqu'où l'ouvrier peut utiliser le véhicule mis à
maakt van het voertuig dat de werkgever ter disposition par l'employeur.
beschikking stelt.
```

### pc124-cao-2019-09-30-travel p-3ee22c1f441bc55334569a5b (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
Artikel 3. Het bedrag van de tussenkomsten van Article 3. Le montant des interventions de
de werkgever wordt bepaald op basis van het l'employeur est calculé sur la base du nombre réel
aantal werkelijk afgelegde kilometers. De wijze en de kilomètres parcourus. Le mode et les modalités
de modaliteiten van de berekening van de werkelijk du calcul de la distance réellement parcourue sont
afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En
ondernemingsniveau vastgesteld. Voor cas de déplacements en train, la distance
verplaatsingen met de trein geldt als werkelijk réellement parcourue sera toujours égale au
afgelegde afstand steeds het aantal kilometer nombre de kilomètres mentionné sur la carte-train
vermeld op de treinkaart of op de website van de ou sur le site web de la SNCB (distance à consulter
NMBS (afstand te raadplegen via de module "welk via le module "Quel titre de transport me convient
biljet of abonnement past bij mij?" onder "Biljetten le mieux?" sous "Billets & abonnements" sur
en abonnementen" op www.belgiantrain.be). www.belgiantrain.be ).
Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de
ondernemingsniveau of bij betwisting wordt het l'entreprise ou en cas de contestation, le nombre
aantal te vergoeden kilometers bepaald met de kilomètres à indemniser est alors déterminé à
toepassing van de routeplanner Google Maps l'aide du calculateur d'itinéraires Google Maps,
beschikbaar op het internet disponible sur internet
(https://www.google.be/maps). Bij het gebruik van (https://www.google.be/maps). Lors de l'usage de
deze routeplanner moet rekening gehouden ce calculateur d'itinéraires, il y a lieu de tenir
worden met het reëel afgelegde traject. compte du trajet réellement parcouru.
```

### pc124-cao-2026-02-05-travel p-a371ed733b548acf050c5e94 (context by lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47)

```text
Artikel 1. Deze collectieve arbeidsovereen- Article 1e,. La présente convention collective de
komst is van toepassing op de werkgevers van travail s'applique aux employeurs des
de ondernemingen die ressorteren onder het entreprises ressortissant à la Commission
Paritair Comité voor het Bouwbedrijf en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les
arbeidsters tewerkgesteld krachtens een ouvrières occupés en vertu d'un contrat de
arbeidsovereenkomst voor werklieden, bedoeld travail d'ouvrier, visé à l'article 2 de la loi du 3
in artikel2 van de wet van 3 juli 1978 betreffende juillet 1978 relative aux contrats de travail.
de arbeidsovereenkomsten.
```

### pc124-cao-2026-02-05-travel p-5b1e1b74edfb9dc667719693 (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47)

```text
Artikel 2. Deze collectieve arbeidsovereen- Article 2. La présente convention collective de
kornst heeft tot doel de collectieve arbeids- travail a pour but de modifier la convention
overeenkomst van 30 september 2019 collective de travail du 30 septembre 2019
betreffende de tegemoetkoming in de reiskosten relative à l'intervention dans les frais de
(registratienummer: 156421/CO/124) te déplacement (numéro d'enregistrement
wijzigen. 156421/CO/124).
Hootdstuk 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artikel3. Artikel 1 van de voormelde collectieve Article 3. L'article 1er de la convention collective
arbeidsovereenkomst van 30 september 2019 de travail précitée du 30 septembre 2019 relative
betreffende de tegemoetkoming in de à l'intervention dans les frais de déplacement,
reiskosten, wordt aangevuld met een 4 lid, dat
e
est complété par un 4ième alinéa, rédigé comme
als volgt luidt: suit:
"De verplaatsingen van en naar de plaats waar "Les déplacements de et vers les lieux où des
geprogrammeerde winteropleidingen worden formations hivernales planifiées sont
gegeven, geven aanleiding tot tussenkomsten dispensées, donnent lieu aux interventions
(terugbetaling reiskosten en mobiliteits- (remboursement des frais de déplacement et
vergoeding) overeenkomstig de regels en indemnité de mobilité) conformément aux
voorwaarden zoals bepaald in deze collectieve règles et conditions fixées par la présente
```

### pc124-cao-2026-02-05-travel p-06bbf511c15d67ac256e6d15 (context by lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47)

```text
arbeidsovereen komst." convention collective de travail."
Mobiliteit - cao - 05/02/2026 CCT- Mobilité - 1
Artikel4. Artikel6 van de voormelde collectieve Article 4. L'article 6 de la la convention
arbeidsovereenkomst van 30 september 2019 collective de travail précitée du
betreffende de tegemoetkoming in de 30 septembre 2019 relative à l'intervention dans
reiskosten, zoals gewijzigd door de collectieve les frais de déplacement, tel que modifié par la
arbeidsovereenkomst van 26 juni 2023 convention collective de travail du 26 juin 2023
(registratienummer: 181686/CO/124), wordt (numéro d'enregistrement: 181686/CO/124),
vervangen door de volgende bepalingen: est remplacé par les dispositions suivantes:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo
verplaatst, ontvangt een fietsvergoeding in reçoit une indemnité de déplacement à
plaats van de terugbetaling van de reiskosten en bicyclette au lieu d'un remboursement des frais
de mobiliteitsvergoeding bedoeld in de artikelen de déplacement et de l'indemnité de mobilité
4 en 5 van deze collectieve arbeidsovereen- visés aux articles 4 et 5 de cette convention
komst. De fietsvergoeding bedraagt 0,32 euro collective de travail. L'indemnité de déplace-
per werkelijk afgelegde kilometer. ment à bicyclette s'élève à 0,32 euros par
kilomètre effectivement parcouru.
ln afwijldng op het vorige lid is het bedrag van de Par dérogation à l'alinéa précédent, le montant
fietsvergoeding gelijk aan het bedrag per de l'indemnité de déplacement à bicyclette est
kilometer bepaald overeenkomstig artikel 6 van égal au montant par kilomètre fixé
```

### pc124-cao-2026-02-05-travel p-b408f177a0c7fc3829e14a26 (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4, lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47)

```text
Artikel 5. Artikel 10, 1e lid van de voormelde Article 5. L'article 10, alinéa 1 de la convention
collectieve arbeidsovereenkomst van collective de travail précitée du
30 september 2019 betreffende de 30 septembre 2019 relative à l'intervention dans
tegemoetkoming in de reiskosten, zoals les frais de déplacement, tel que modifié par la
gewijzigd door de collectieve arbeids- convention collective de travail du 26 juin 2023
overeenkomst van 26 juni 2023 (registratie- (numéro d'enregistrement: 181686/CO/124),
nummer: 181686/CO/124), wordt vervangen est remplacé par la disposition suivante:
door de volgende bepaling:
"De arbeider die op jaarbasis (jan uari- "L'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité
voor in totaal 28.500 km of meer, heeft recht op pour un total de 28.500 km ou plus, a droit à un
een "mobiliteitsdag", op te nemen in onderling «jour mobilité », à prendre en accord avec
akkoord met de werkgever." l'employeur."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-02-05-travel p-d8aa833bce7307c9268be136 (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4, lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47)

```text
Artikel 6. Deze collectieve arbeidsovereen- Article 6. La présente CCT entre en vigueur le
komst treedt in werking op 1 januari 2026. 1er janvier 2026.
ln afwijking op het vorige lid, treedt artikel4 van Par dérogation à l'alinéa précédent, l'article 4 de
deze collectieve arbeidsovereenkomst in la présente convention collective de travail entre
werking op 1 oktober 2026. en vigueur le t " octobre 2026.
Mobiliteit - cao - 05/02/2026 - CCT- Mobilité 2
De geldigheidsduur en opzegmodaliteiten van La durée de validité et les modalités de
deze collectieve arbeidsovereenkomst zijn dénonciation de la présente convention
dezelfde als deze van de voormelde collectieve collective de travail sont identiques à celles de
arbeidsovereenkomst van 30 september 2019 la convention collective de travail précitée du
betreffende de tegemoetkoming in de reiskosten 30 septembre 2019 relative à l'intervention dans
die zij wijzigt. les frais de déplacement qu'elle modifie.
Mobiliteit - cao - 05/02/2026 - CCT - Mobilité - 3
```

### pc124-cao-2019-09-30-travel p-b0370f71ff5bf31e05189b19 (context by lk-c065dfa8-d7d3-4033-aba4-daff86430744)

```text
Artikel 8. Het betalen van de mobiliteitsvergoeding Article 8. Le paiement de l'indemnité de mobilité a
gebeurt tezelfdertijd als de terugbetaling van de lieu en même temps que le remboursement des
prijs van de reiskosten, die op die wijze wordt frais de déplacement, celui-ci étant ainsi complété.
aangevuld.
```

### pc124-cao-2019-09-30-travel p-b58ae6a35eb29b7e06bee24b (cited by lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant
van de mobiliteitsvergoeding. de l'indemnité de mobilité.
De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail
schriftelijk detail af te geven aan de arbeider. écrit à l'ouvrier.
Het detail vermeldt per dag het aantal werkelijk Le détail comprend par jour le nombre réel de
afgelegde kilometers volgens de berekeningswijze kilomètres parcourus selon le mode de calcul
die de werkgever toepast conform artikel 3 van appliqué par l'employeur conformément à l'article 3
deze cao, en het toegekende bedrag. Het wordt de cette CCT et le montant octroyé. Le détail est
samen met de loonfiche afgegeven. délivré en même temps que la fiche de salaire.
De arbeider individueel of de syndicale L'ouvrier individuellement ou la délégation
afvaardiging collectief kunnen de werkgever syndicale collectivement peuvent dispenser
vrijstellen van deze verplichting. l'employeur de cette obligation.
Er wordt geen afbreuk gedaan aan de bestaande Aucune modification n'est apportée aux
regelingen op ondernemingsniveau met betrekking dispositions existantes au niveau de l'entreprise et
tot de wijze en de modaliteiten van de berekening relatives au mode et modalités de calcul de la
van de werkelijk afgelegde afstand. distance réellement parcourue.
```

### pc124-cao-2019-09-30-travel p-1afff080f2d15a104b222dca (cited by lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Artikel 10. De arbeider die op jaarbasis (januari- Article 10. l'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité pour
voor in totaa143.000 km of meer, heeft recht op een un total de 43.000 km ou plus, a droit à un « jour
"mobiliteitsdag", op te nemen in onderling akkoord mobilité », à prendre en accord avec l'employeur.
met de werkgever.
De werkgever betaalt voor de "mobiliteitsdag" het L'employeur paie le salaire normal pour le « jour
normaal loon, berekend conform het KB van 18 mobilité », calculé conformément à l'AR du 18 avril
april 1974 tot bepaling van de algemene wijze van 1974 déterminant les modalités générales
uitvoering van de wet van 4 januari 1974 d'exécution de la loi du 4 janvier 1974 relative aux
betreffende de feestdagen. jours fériés.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 5
De "mobiliteitsdag" wordt in onderling akkoord met Le {(jour mobilité» est prise en accord avec
de werkgever opgenomen uiterlijk op 31 maart l'employeur au plus tard le 31 mars suivant l'année
volgend op het jaar waarop de "mobiliteitsdag" à laquelle se rapporte le {(jour mobilté ».
betrekking heeft.
De werkgever is het normaal loon enkel L'employeur ne doit le salaire normal que si le
verschuldigd indien de "mobiliteitsdag" effectief {(jour mobilité» est effectivement pris. II ne doit
wordt opgenomen. Hij moet het loon voor die dag pas verser de salaire pour ce jour si l'ouvrier ne
niet uitbetalen indien de arbeider de prend pas le {(jour mobilité» ou s'il n'a pas pu le
"mobiliteitsdag" niet opneemt of niet heeft kunnen prendre en raison d'une suspension ou de la
```

### pc124-cao-2019-09-30-travel p-222b8229f807b0af64a20df2 (context by lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de
gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre.
Voor de arbeiders die zich met de trein Pour les ouvriers qui se déplacent en train, le
verplaatsten is het bedrag van de terugbetaling van montant du remboursement des frais de
de reiskosten opgenomen in barema A. Dit barema déplacement est repris dans le barème A. Ce
bepaalt het wekelijks verschuldigd bedrag per barème détermine le montant hebdomadaire dû
afstand in kilometer, zoals vermeld op de treinkaart pour la distance en kilomètres mentionnée sur la
of op de website van de NMBS. carte-train ou sur le site web de la SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant du
bedrag van de terugbetaling van de reiskosten remboursement des frais de déplacement est
opgenomen in barema B. Dit barema bepaalt het repris dans le barème B. Ce barème détermine le
wekelijks verschuldigd bedrag voor de werkelijke montant hebdomadaire dû pour la distance totale
totale afstand die per dag wordt afgelegd. réellement parcourue par jour.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 2
Bij elke wIJziging van de tarieven van het A chaque modification des tarifs des chemins de
spoorwegvervoer wordt het bedrag van de fer, le montant du remboursement des frais de
terugbetaling van de reiskosten vermeld in de déplacement mentionné dans les barèmes A et B
barema's A en B aangepast. De nieuwe barema's est adapté. Les nouveaux barèmes feront à
maken telkens het voorwerp uit van een document chaque fois l'objet d'un document qui, après accord
```

### pc124-cao-2023-06-26-travel p-f42b2432d458aa550b1caf99 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Neerlegging-Dépôt: 24/07/2023
Regis!. -Enregistr.: 21/08/2023
N": 181686/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 26 juni 2023 CCT du 26 juin 2023
Wijziging van de cao van 30 Modification de la CCT du 30
september 2019 betreffende de septembre 2019 relative à
tegemoetkoming in de reiskosten l'intervention dans les frais de
déplacement
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er - Champ d'application
```

### pc124-cao-2023-06-26-travel p-c0c94abef20616faad8ff87c (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Artikel 1. Deze cao is van toepassing op de werk- Article 1er• La présente convention collective de
gevers van de ondernemingen die ressorteren travail s'applique aux employeurs des entreprises
onder het Paritair Comité voor het Bouwbedrijf en ressortissant à la Commission paritaire de la
op de arbeiders die zij tewerkstellen. Construction et aux ouvriers qu'ils occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les
arbeidsters tewerkgesteld krachtens een arbeids- ouvrières occupés en vertu d'un contrat de travail
overeenkomst voor werklieden, bedoeld in artikel d'ouvrier, visé à l'article 2 de la loi du 3 juillet 1978
2 van de wet van 3 juli 1978 betreffende de relative aux contrats de travail.
arbeidsovereenkomsten.
```

### pc124-cao-2023-06-26-travel p-67358ca5d03f89bd103065c0 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Artikel 2. Deze cao heeft tot doel de cao van 30 Article 2. La présente CCTa pour but de modifier la
september 2019 betreffende de tegemoetkoming CCT du 30 septembre 2019 relative à l'intervention
in de reiskosten (registratienummer: dans les frais de déplacement (numéro
156421/CO/124) te wijzigen. d'enregistrement: 156421/CO/124).
Hoofdstuk 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artikel3. In artikelS, § 4 van de voormelde cao van Article 3. Dans l'article S, § 4 de la CCT précitée du
30 september 2019 betreffende de 30 septembre 2019 relative à l'intervention dans
tegemoetkoming in de reiskosten, wordt de tabel les frais de déplacement, le tableau reprenant les
met de basisbedragen van de montants de base de l'indemnité de mobilité pour
mobiliteitsvergoeding voor de arbeider die op l'ouvrier qui, à la demande de l'employeur, se rend
vraag van de werkgever met een bedrijfsvoertuig seul au chantier avec un véhicule de l'entreprise et
zich alleen verplaatst naar de werf en voor wie pour qui un transport collectif n'est pas possible,
geen collectiefvervoer mogelijk is, vervangen door est remplacé par le tableau suivant:
de volgende tabel:
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
per dag courue par jour
a tot 59 km € 0,1000 a à 59 km € 0,1000
60 tot 77 km € 0,1060 60 à 77 km € 0,1060
78 tot 103 km € 0,1085 78 à 103 km € 0,1085
```

### pc124-cao-2023-06-26-travel p-8a6f3caa73d093cb06cb5991 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
104 tot 129 km € 0,1110 104 à 129 km € 0,1110
130 tot 155 km € 0,1162 130 à 155 km € 0,1162
Mobiliteit - cao - 26/06/2023 - CCT - Mobilité - 1
156 tot 207 km € 0,1209 156 à 207 km € 0,1209
208 tot 259 km € 0,1236 208 à 259 km € 0,1236
260 km en meer € 0,1261 260 km et plus € 0,1261
```

### pc124-cao-2023-06-26-travel p-63d2a114ab4a458129ee08e7 (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Artikel 4. Artikel 6 van de voormelde cao van 30 Article 4. L'article 6 de la la CCT précitée du
september 2019 betreffende de tegemoetkoming 30 septembre 2019 relative à l'intervention dans
in de reiskosten, wordt vervangen door de les frais de déplacement, est remplacé par la
volgende bepaling: disposition suivante:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et
mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5
5 van deze cao. Het bedrag van de fietsvergoeding de cette CCT. Le montant de l'indemnité de
per werkelijk afgemegde kilometer is gelijk aan het déplacement à bicyclette par kilomètre
bedrag per kilometer bepaald overeenkomstig effectivement parcouru est égale au montant par
```

### pc124-cao-2019-09-30-travel p-43f9ce0dcb244d3b48eab490 (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
§ 2. Voor de arbeiders die zich met de trein § 2. Pour les ouvriers qui se déplacent en train, le
verplaatsen is het dagbedrag van de montant journalier de l'indemnité de mobilité est
mobiliteitsvergoeding gelijk aan € 0,0870 égal à € 0,0870 multiplié par le nombre de
vermenigvuldigd met het aantal kilometers vermeld kilomètres mentionné sur la carte-train ou sur le
op de treinkaart of op de website van de NMBS. site web de la SNCB.
```

### pc124-cao-2019-09-30-travel p-64e5cffe60d8112a01a355a9 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
§ 3. Voor de arbeiders die zich op eigen kracht met § 3. Pour les ouvriers qui utilisent un autre moyen
een ander vervoermiddel dan de trein verplaatsen de transport que le train, le montant de base de
is het basisbedrag van de mobiliteitsvergoeding l'indemnité de mobilité varie en fonction de la
vastgesteld in functie van de werkelijke totale distance totale réellement parcourue par jour,
afstand die per dag wordt afgelegd, conformément au tableau ci-après. Le montant
overeenkomstig de hieronder vermelde tabel. Het journalier de l'indemnité de mobilité est obtenu en
per dag verschuldigde bedrag van de multipliant le montant de base par le nombre total
mobiliteitsvergoeding wordt bekomen door het de kilomètres réellement parcourus.
basis bed rag te vermenigvuldigen met het totaal
aantal werkelijk afgelegde kilometers.
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
perdag courue par jour
o tot 59 km € 0,0619 o à 59 km € 0,0619
60 tot 77 km € 0,0676 60à 77 km € 0,0676
78 tot 103 km € 0,0700 78à103km € 0,0700
104 tot 129 km € 0,0724 104 à 129 km € 0,0724
130 tot 155 km € 0,0773 130 à 155 km € 0,0773
156 tot 207 km € 0,0818 156 à 207 km € 0,0818
208 tot 259 km € 0,0844 208 à 259 km € 0,0844
```

### pc124-cao-2019-09-30-travel p-614438400750d4ea88618e54 (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
260 km en meer € 0,0868 260 km et plus € 0,0868
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 3
```

### pc124-cao-2023-06-26-travel p-e5851a9e49adc33f11df431f (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
artikel 6 van de cao nr. 164 betreffende de kilomètre fixé conformément à l'article 6 de la CCT
tegemoetkoming van de werkgever voor de n° 164, conclu par le Conseil national du Travaille
verplaatsingen per fiets van de werknemer tussen 24 janvier 2023, concernant l'intervention de
zijn woonplaats en zijn plaats van tewerkstelling, l'employeur pour les déplacements effectués à
gesloten op 24 januari 2023 in de Nationale vélo par le travailleur entre son domicile et son lieu
Arbeidsraad." de travail."
ArtikelS. Artikell0, le lid van de voormelde cao Article 5. L'article 10, alinéa 1 de la la CCT précitée
van 30 september 2019 betreffende de du 30 septembre 2019 relative à l'intervention
tegemoetkoming in de reiskosten, wordt dans les frais de déplacement, est remplacé par la
vervangen door de volgende bepaling: disposition suivante:
"De arbeider die op jaarbasis (januari-december) "L'ouvrier qui sur base annuelle (janvier-
een mobiliteitsvergoeding ontvangt voor in totaal décembre) reçoit une indemnité de mobilité pour
30.000 km of meer, heeft recht op een un total de 30.000 km ou plus, a droit à un « jour
"mobiliteitsdag", op te nemen in onderling mobilité », à prendre en accord avec l'employeur."
akkoord met de werkgever."
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2023-06-26-travel p-b0402e8414bda4cacbce3074 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Artikel 6. Deze cao treedt in werking op 1 Article 6. La présente CCT entre en vigueur le
september 2023. 1er septembre 2023.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 30 dénonciation sont identiques à celles de la CCT
september 2019 betreffende de tegemoetkoming précitée du 30 septembre 2019 relative à
in de reiskosten die zij wijzigt. l'intervention dans les frais de déplacement qu'elle
modifie.
Mobiliteit - cao - 26/06/2023 - CCT - Mobilité - 2
```

### pc124-cao-2019-09-30-travel p-fc1636ff40310e1a9f2150de (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
dat, na akkoord van de ondertekenende partijen des parties signataires de cette CCT, est déposé
van deze cao, wordt neergelegd op de griffie van au greffe de l'administration des relations
de administratie van de collectieve collectives de travail du Service Public Fédéral
arbeidsbetrekkingen van de Federale Emploi, Travail et Concertation sociale.
Overheidsdienst Werkgelegenheid, Arbeid en
SociaalOverleg.
Ingeval de arbeider voor zijn verplaatsing gebruik Dans le cas où l'ouvrier utilise plusieurs moyens de
maakt van meerdere vervoermiddelen (trein, transport (train, autobus, véhicule personnel, etc.)
autobus, persoonlijk vervoermiddel, enz.), moet de pour son déplacement, l'intervention doit être
tegemoetkoming afzonderlijk berekend worden calculée séparément pour le trajet pour lequel
voor het traject dat de arbeider per trein aflegt l'ouvrier utilise le train (barème A) et pour le trajet
(barema A) en voor het traject dat hij met andere pour lequel il utilise autres moyens de transport
vervoermiddelen aflegt (barema B), en worden de (barème B), et les montants ainsi obtenus sont
aldus bekomen bedragen opgeteld. ensuite additionnés.
```

### pc124-cao-2019-09-30-travel p-4819a2ab68bd4209906f1bc3 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Artikel 5. § 1. Voor zover de werkelijke totale Article 5. § 1er. Pour autant que la distance totale
afstand die per dag wordt afgelegd minstens 10 km réelle parcourue par jour est d'au moins 10 km,
bedraagt, is de mobiliteitsvergoeding verschuldigd l'indemnité de mobilité est due pour tous les
voor alle werkelijk afgelegde kilometers. kilomètres réellement parcourus.
```

### pc124-cao-2026-02-05-travel p-3de8125b7bcca19d74ec9788 (context by lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
de collectieve arbeidsovereenkomst nr. 164 conformément à l'article 6 de la convention
betreffende de tegemoetkoming van de collective de travail n° 164, conclu par le Conseil
werkgever voor de verplaatsingen per fiets van national du Travail le 24 janvier 2023,
de werknemer tussen zijn woonplaats en zijn concernant l'intervention de l'employeur pour
plaats van tewerkstelling, gesloten op 24 januari les déplacements effectués à vélo par le
2023 in de Nationale Arbeidsraad, wanneer dit travailleur entre son domicile et son lieu de
bedrag hoger zou zijn dan het in vorige lid travail, si ce montant serait supérieur au
bepaalde bedrag." montantfixé à l'alinéa précédent."
```

### pc124-cao-2019-09-30-travel p-c88d93ec392b712f2f892b8f (context by lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
opnemen ingevolge schorsing of beëindiging van rupture de son contrat.
de overeenkomst.
```

### pc124-rest-days-royal-decree-2026-10-04 p-fb6cfbba8e82775e172e72df (context by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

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
Dossiernummer : 2026100402
Naar boven
Naar boven
```

### pc124-rest-days-royal-decree-2026-10-04 p-5c8e927e8d44c2f263a7c481 (cited by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Titel
2026202275
4 OKTOBER 2026. - Koninklijk besluit tot vaststelling van de rustdagen als vermindering van de arbeidsduur, toegekend aan de werklieden tewerkgesteld door de werkgevers die onder het Paritair Comité voor het bouwbedrijf (PC 124) ressorteren
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 13 oktober 2026
Nummer: 2026202275
bladzijde: 54670
Dossiernummer: 2026-10-04/02
Inwerkingtreding : 23 oktober 2026
```

### pc124-rest-days-royal-decree-2026-10-04 p-7567f7fff5b516714df6d0d8 (context by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Inhoudstafel
```

### pc124-rest-days-royal-decree-2026-10-04 p-0048867f2c5b98303ed8e078 (context by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Tekst
```

### pc124-rest-days-royal-decree-2026-10-04 p-827331443ac378eeec1ae4e7 (cited by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de werklieden die ze tewerkstellen.
```

### pc124-rest-days-royal-decree-2026-10-04 p-145d096e0144318fa6bec905 (cited by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Art. 2. De werklieden, bedoeld in artikel 1, hebben in 2027 recht op zes rustdagen, als volgt vastgesteld:
- 2 november 2027;
- 3 november 2027;
- 4 november 2027;
- 5 november 2027;
- 12 november 2027;
- 24 december 2027.
```

### pc124-rest-days-royal-decree-2026-10-04 p-d8c2dd6136c5b4474ae5be2d (cited by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Art. 3. De werklieden, bedoeld in artikel 1, hebben in 2028 recht op zes rustdagen, als volgt vastgesteld:
- 4 januari 2028;
- 5 januari 2028;
- 6 januari 2028;
- 7 januari 2028;
- 26 mei 2028;
- 30 oktober 2028.
```

### pc124-rest-days-royal-decree-2026-10-04 p-9bb84bbb7e549e934f60179a (context by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Art. 4. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Koninklijk besluit nr. 213 van 26 september 1983,
Belgisch Staatsblad van 7 oktober 1983.
Wet van 12 augustus 2000,
Belgisch Staatsblad van 31 augustus 2000.
```

### pc124-rest-days-royal-decree-2026-10-04 p-7adbcee6995b6d9e21951c54 (context by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Handtekening
Gegeven te Brussel, 4 oktober 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
```

### pc124-rest-days-royal-decree-2026-10-04 p-3a1e9859aebb5ac68ef1f9ea (cited by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren, artikel 2, zesde lid, ingevoegd bij de wet van 12 augustus 2000;
Gelet op het advies van het Paritair Comité voor het bouwbedrijf van 2 juli 2026;
Gelet op de adviesaanvraag binnen dertig dagen, die op 27 augustus 2026 bij de Raad van State is ingediend, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Overwegende dat de adviesaanvraag, ingeschreven op de rol van de afdeling Wetgeving van de Raad van State onder het nummer 80.003/1/V, van de rol werd afgevoerd op 28 augustus 2026, overeenkomstig artikel 84, § 5, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk en de Minister van Sociale Zaken,
Hebben Wij besloten en besluiten Wij :
```

### pc124-rest-days-royal-decree-2026-10-04 p-2cb61fb4cb8322cd1ec056c1 (context by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2026/10/04/2026202275/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-training-employment-cao-2021-12-16 p-da070d52527e8f0f112e3eb7 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Artikel 40. De meester-mentor is verplicht alle Article 40. Le maître-mentor est tenu de
noodzakelijke initiatieven te nemen voor de développer toutes les actions nécessaires à la
praktische en theoretische opleiding van de formation pratique et théorique de l'ouvrier dont il
arbeider waarvoor hij instaat. a la responsabilité.
```

### pc124-training-employment-cao-2021-12-16 p-054a5e0c9242b579be43934f (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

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

### pc124-training-employment-cao-2021-12-16 p-cabef91df7cc445049761c0b (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Artikel 42. §1. Ten laatste binnen de 30 dagen Article 42. §1er• Une annexe au contrat de travail
vanaf het begin van het mentortraject wordt een est établie au plus tard dans les 30 jours du début
bijlage bij de arbeidsovereenkomst opgemaakt. du trajet d'accompagnement. Cette annexe est
Deze bijlage wordt door de werkgever, de arbeider signée par l'employeur, l'ouvrier et Constructiv.
en Constructiv ondertekend.
```

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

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

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

