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
  "seconds": 22.6,
  "detail": "run by the remote factory executor at a912bbdfaa9ebf3913dcfb859dd8cbf3eacfb193"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at a912bbdfaa9ebf3913dcfb859dd8cbf3eacfb193"
 }
]
```

## lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d

- inputSha256: `62aa4acaa83669b406ff9324f21214ba3a9c4c713b3f19fa3fc62512f9232bb4`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-d2868f06c25eb3f900be961d (context), fps-employment-posting-sheet-pc124-en/p-f713545b5b1871805a26fa26 (cited), fps-employment-posting-sheet-pc124-en/p-f7e1aa2f4aacb1961feeb337 (context), pc124-cao-2014-06-12-worker-categories/p-3e7cdf1ddc1ea52ae0cf3913 (context), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (cited), pc124-cao-2014-06-12-worker-categories/p-0b3f3f55c4cf977d0fece055 (context), pc124-worker-categories-cao-binding-2015-04-10/p-b99871078c21f47b7dc24b1d (context), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (context), fps-employment-posting-sheet-pc124-en/p-0f121f79560c13055d43ef34 (cited), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d","kind":"obligation","title":"PC 124 worker categories (agreement 123570, art. 12): only the employer assesses the degree of professionalism of each worker he employs and sets the corresponding wage on the basis of the scale, binding from 1 July 2014","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f713545b5b1871805a26fa26","quote":"Art. 12. Only the employer shall assess the degree of professionalism of each worker he employs. The"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f713545b5b1871805a26fa26","quote":"employer shall also determine the corresponding wages on the basis of the scale of the control"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-f7c24ccf32523a0794b6c081","quote":"Article 12. Il appartient au seul employeur d'appré-"},{"id":"e4","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-0fc211e347dba439be36ab2a","quote":"Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f121f79560c13055d43ef34","quote":"Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period."},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employer of PC 124 manual workers.","evidenceIds":["e1","e4"]},"action":{"text":"Only the employer assesses the degree of professionalism of each worker he employs and sets the corresponding wage on the basis of the scale of the agreement.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Job classification agreement in effect from 1 July 2014 for an indefinite period.","evidenceIds":["e5","e6"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex, art. 12 included. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 123570 therefore binds generally from its start on 1 July 2014 (this reader's application of art. 32).","evidenceIds":["e7","e8","e9","e10","e11","e4","e12","e13"]}],"limitations":["Split from lk-123d339b-82fa-437d-aedb-84ce656e4e37 (improvement of the review package lp-c4307d20e1e561083232f4e0). The original record held the art. 11 task list, art. 11bis and art. 12 of the PC 124 worker-categories agreement as one bundle; it stays unchanged as history and its review binds only that original.","Primary source: the agreement of 12 June 2014 on worker categories (123570/CO/124, source pc124-cao-2014-06-12-worker-categories), made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015, source pc124-worker-categories-cao-binding-2015-04-10, which reproduces the agreement as annex), and, for art. 11bis, the amending agreement 172483/CO/124 and its binding decree of 14 October 2022 (Gazette of 22 December 2022). The FPS Employment posting sheets (guidance, not law) are secondary context only.","Under art. 32 of the Act of 5 December 1968 the effective dates of general binding force are this reader's application of the Act to the dates in the decrees, for the reviewer to confirm. Amendments after 2022 were not searched for. Research proposition only: not legal advice, no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","The record states that the employer alone assesses and sets the wage; it does not state how disputes about the assessment are handled (not addressed in the cited passages).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-123d339b-82fa-437d-aedb-84ce656e4e37","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor for the art. 12 competence rule (only the employer assesses professionalism and sets the wage)."}]}
```

## lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0

- inputSha256: `fff17ae6c50e2cba45ba829e5a9abf51739642a113bf2d0bb46dc5d009ffa092`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-4d7d1d9797b3e0ed7cefedb7 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-85809bdb7d406f58fe05f6a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-90c779544b3dee3c80f784c6 (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-17104f53c206fbaf2713a53e (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-22999a4469bac289f2390aff (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ad5c41d5de691f84b0cb7a60 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0","kind":"financial","title":"PC 124 foreman (meestergast) minimum wage premium","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-85809bdb7d406f58fe05f6a6","quote":"De arbeider die blijk geeft van zijn vakbekwaamheid en de functie van meestergast uitoefent, heeft recht op een uurloon dat ten minste 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-85809bdb7d406f58fe05f6a6","quote":"de verantwoordelijkheid op zich nemen voor de goede uitvoering van de werken die door het onder zijn gezag gestelde personeel worden verricht."},{"id":"e3","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e4","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e5","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e6","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-4962b864d41cbe12267d8ccc","quote":"20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e11","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-17104f53c206fbaf2713a53e","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849"},{"id":"e13","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-13d771029f473ad6c454af37","quote":"onder het nummer 155214/CO/124)"},{"id":"e14","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e15","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."}],"actor":{"text":"A PC 124 worker who shows professional skill and performs the function of foreman (meestergast).","evidenceIds":["e1"]},"action":{"text":"Is entitled to an hourly wage at least 20% above the category IV wage.","evidenceIds":["e1"]},"conditions":[{"text":"Skill is assessed against qualities expected of a foreman, including organising and coordinating crews, solving execution problems and taking responsibility for work by staff under his authority.","evidenceIds":["e2"]}],"timing":[{"text":"Historical: this 2011 text was replaced from 1 July 2014. Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014. In that decree, art. 13 of the binding text keeps the foreman at least 20% above the category IV wage.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10"]},{"text":"The amendment of 30 September 2019 to the worker-categories agreement (155214/CO/124), in force 1 September 2019, was made generally binding by the royal decree of 6 March 2020 (Belgian Official Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5 (category I A), so it leaves art. 13 (foreman at least 20% above the category IV wage) unchanged.","evidenceIds":["e11","e12","e13","e14","e15"]}],"quantities":[{"text":"At least 20% above category IV hourly wage.","evidenceIds":["e1"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Art. 20 of this agreement was replaced from 1 July 2014; the same rule continues word for word as art. 13 of agreement 123570/CO/124, generally binding from 1 July 2014 and untouched by its amendments of 2019, 2020 and 2022 (see timing) [corrected LR5 2026-12-11; earlier text: very likely amended or replaced, current version not verified].","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapters 3, 4 and 9 of this agreement (arts. 5 to 13, 20 and 21) were replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on worker categories (pc124-cao-2014-06-12-worker-categories, 123570/CO/124, art. 15; deposited text, binding decree not verified, later amended by pc124-cao-2019-09-30-worker-categories-amendment). This proposition therefore records the 2011 wording as history; whether the replacing text repeats the rule was not compared in this check.","Follow-up 2026-12-09: the 2011 wording is history, but the rule continues unchanged as art. 13 of 123570 [corrected LR5 2026-12-11; earlier text: historical text only; do not use as the current rule]. The current text is art. 13 of the PC 124 worker-categories agreement of 12 June 2014 (pc124-cao-2014-06-12-worker-categories), which keeps the foreman at least 20% above category IV: lk-97bd6450-8ae7-420f-bd35-e9bff2754e74 and lk-510c865b-c1e9-480f-b076-0cf8d9f5900f; current hourly amounts (guidance) in lk-9cf39851-dd75-45ad-a20b-92193a11f351. No royal decree making the worker-categories agreement of 12 June 2014 (123570/CO/124) or its amendments of 30 September 2019, 9 January 2020 and 20 January 2022 generally binding is archived; the FPS Employment posting sheet (guidance; for 123570 also the minimum-wage database) gives royal decrees of 10 April 2015, 6 March 2020, 22 June 2020 and 14 October 2022, not verified from the decrees. The amendments change only arts. 5 and 6 and add art. 11bis.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the point left open above: the statements in the earlier lines that the binding decree was 'not verified' and that 'no royal decree making the worker-categories agreement of 12 June 2014 (123570/CO/124) or its amendments ... is archived' are superseded for 123570, 157427 and 172483. A timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added; art. 13 of the binding text keeps the foreman at least 20% above the category IV wage, so the rule recorded here continued in generally binding form after 1 July 2014. The effective date is this reader's application of art. 32 to the dates in the decree, for the reviewer to confirm. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. [Corrected 2026-12-10: the royal decree binding 155214 is now archived; see the follow-up of 2026-12-10.] Amendments after 2022 were not searched for.","Follow-up 2026-12-10: the royal decree of 6 March 2020 making the worker-categories amendment of 30 September 2019 (155214/CO/124) generally binding is now archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020, pages 33849 and 33850) and was read, which settles the last point left open above; a timing entry quoting it was added. The amendment only adds to art. 5 (category I A) workers hired after an individual vocational training (IBO, FPIe, PFI): at least the category II wage after 6 months and category II A within 24 months at the same employer (recorded in lk-8c17c6ec-6ecd-452f-be3b-7c299b071967; the indent was replaced by the amendment of 9 January 2020, binding decree of 22 June 2020). It does not touch art. 13. All royal decrees binding 123570 and its three amendments (10 April 2015, 6 March 2020, 22 June 2020, 14 October 2022) are now archived; by art. 32 of the Act of 5 December 1968 the 2019 amendment binds from 1 September 2019, less than a year before its Gazette publication (this reader's application, for the reviewer to confirm).","LR5 improvement 2026-12-11: the stale and contradictory limitations were aligned with the timing entries: art. 13 of agreement 123570/CO/124 in the Gazette annex of 29 April 2015 (e8) repeats the 2011 rule (foreman at least 20% above the category IV wage), generally binding from 1 July 2014; the amendments 155214, 157427 and 172483 (all binding decrees archived) change only arts. 5 and 6 and add art. 11bis, so the rule in the actor, action and quantities is the rule in force. The 'not verified' statements in the second-reader check of 2026-12-08 and the follow-up of 2026-12-09 are superseded as stated in the update of 2026-12-09.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-33d17f42-06f7-4089-a4cc-99aaca8bf209

- inputSha256: `f1a49974bfcc402ef7ea15f6b0fb027ac0486ceb23a3122fbdfdc89ba5d31e6f`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-a33c5a0540da3c6601520d67 (context), pc124-cao-2011-10-13-conditions/p-63d566f513e3286a09301489 (cited), pc124-cao-2011-10-13-conditions/p-fc77b9ad1279c86dde911ccf (context), pc124-cao-2014-06-12-worker-categories/p-eb71579dab24306c596eab3f (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (cited), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-33d17f42-06f7-4089-a4cc-99aaca8bf209","kind":"financial","title":"PC 124 team leader (ploegbaas/chef d'équipe): at least 10% above own category wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-63d566f513e3286a09301489","quote":"Le chef d'équipe est celui qui est aidé de plusieurs"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-63d566f513e3286a09301489","quote":"sant d'au moins 10% celui correspondant à sa propre"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-63d566f513e3286a09301489","quote":"salaire conventionnel de l'ouvrier de la qualification"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-63d566f513e3286a09301489","quote":"professionnelle la plus élevée, majoré de 10%."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"Le chef d'équipe est celui qui est aidé de plusieurs"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"sant d'au moins 10% celui correspondant à sa propre"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"professionnelle la plus élevée, majoré de 10%."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"cipation manuelle."},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e13","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 blue-collar team leader: a worker helped by several workers who supervises work requiring his own manual participation.","evidenceIds":["e1","e5","e8"]},"action":{"text":"Is entitled to an hourly wage at least 10% above the wage for his own professional qualification.","evidenceIds":["e2","e6"]},"conditions":[{"text":"When the team has workers of different qualifications, the team leader's wage may not be lower than the conventional wage of the highest qualification in the team plus 10%.","evidenceIds":["e3","e4","e7"]}],"timing":[{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15"]}],"quantities":[{"text":"At least +10%.","evidenceIds":["e2","e4","e6","e7"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4 and rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. From 1 July 2014 its chapters 2, 5-8 were replaced by the 12 June 2014 wage-scales agreement, chapters 3, 4 and 9 by the 12 June 2014 worker-categories agreement and chapter 15 by the 12 June 2014 travel-cost agreement (all archived). PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period; it replaced chapters 3, 4 and 9 of the 2011 agreement. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); the binding decrees of its amendments (6 March 2020, 22 June 2020 and 14 October 2022) are archived too, and none of the amendments touches art. 14 [corrected LR5 2026-12-11; earlier text: later replacement was not verified].","The foreman (meestergast, at least 20% above category IV) is covered by existing proposition lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0. Possible relevance to Flie: a team-leader role in planning does not by itself establish the sectoral team-leader status.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The effective date (1 July 2014) is this reader's application of art. 32 to the dates in the decree, for the reviewer to confirm. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. [Corrected LR5 2026-12-11: the royal decree of 6 March 2020 binding the amendment of 30 September 2019 (155214) is archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5.] Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the stale notes were corrected. All four royal decrees binding 123570 and its amendments are archived (10 April 2015, 6 March 2020, 22 June 2020, 14 October 2022); the amendments change only art. 5 (155214, 157427), art. 6 and add art. 11bis (172483), so art. 14 (team leader at least 10% above the wage of his category) is unchanged. Art. 14 is also in the Gazette annex of 29 April 2015 (p-84506925f001df52996d2eb0, not quoted here).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11

- inputSha256: `bbabf4429a29a4b094a1f2a3eadc5439a5ee01200b49949b532422dbc15364cd`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-d839e7c2edddee3bafef8f7d (context), pc124-cao-2011-10-13-conditions/p-f11cc6629cceb4b3786db3c8 (cited), pc124-cao-2011-10-13-conditions/p-4edf397b2ed8c413f5ac613b (cited), pc124-cao-2011-10-13-conditions/p-059ff60975efac927b35cc80 (cited), pc124-cao-2011-10-13-conditions/p-673ecefdd10aa02f08382ee5 (context), pc124-cao-2011-10-13-conditions/p-3f85f47c66c24b91a7a0b6b2 (context), pc124-cao-2011-10-13-conditions/p-7c4296cc60e5c5d07cb8d749 (cited), pc124-cao-2011-10-13-conditions/p-277fe6d490c8b20243106362 (context), pc124-cao-2011-10-13-conditions/p-bf37263c5a070647126622bd (context), pc124-cao-2011-10-13-conditions/p-857149795cfe569f168147c7 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2011-10-13-conditions/p-d1e2aa396eeac74dfa6d3d23 (context), pc124-cao-2011-10-13-conditions/p-d46be5e39404138ca48880dd (cited), pc124-cao-2011-10-13-conditions/p-67c3598c414a0f595ec91698 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-e2e8b457c1ae1751f7cca34f (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-7a5ef7877bc1f9e45de50333 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6606ba3411b9e510e733ee83 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11","kind":"financial","title":"PC 124 unhealthy-work supplements (list A; 2011 agreement art. 23 A, same wording as art. 3 A of agreement 123049/CO/124 from 1 July 2014): torch, spray painting, sandblasting, cement, wood impregnation, tunnels, ovens, cesspits","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f11cc6629cceb4b3786db3c8","quote":"A. Lijst der ongezonde werken A. Liste des travaux insalubres"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f11cc6629cceb4b3786db3c8","quote":"métaux ayant été peint, galvanisés ou plombés ... 10"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f11cc6629cceb4b3786db3c8","quote":"Reinigen met zandstralen 10 Nettoyage au jet de sable 10"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f11cc6629cceb4b3786db3c8","quote":"werken alleen maar verschuldigd voor de tijd waarin"},{"id":"e5","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-4edf397b2ed8c413f5ac613b","quote":"continue pendant au moins 1 heure d'affilée 10"},{"id":"e6","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-4edf397b2ed8c413f5ac613b","quote":"molen 12,5 nière 12,5"},{"id":"e7","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-4edf397b2ed8c413f5ac613b","quote":"duits nocifs et/ou façonnage des bois ainsi traités 15"},{"id":"e8","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-4edf397b2ed8c413f5ac613b","quote":"kers. ouvriers-couvreurs."},{"id":"e9","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-4edf397b2ed8c413f5ac613b","quote":"Réparation de chaudières (briques réfractaires) ... 25"},{"id":"e10","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-4edf397b2ed8c413f5ac613b","quote":"Werken in ingebruik zijnde tunnels 25 Travaux dans les tunnels en service 25"},{"id":"e11","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"van riolen in gebouwen 25 désobstruction d'égouts dans les bâtiments 25"},{"id":"e12","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"het cementgum 50 travail au cement-gum à l'extérieur 50"},{"id":"e13","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"mentgum 100 gum à l'intérieur 100"},{"id":"e14","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"bijslagen niet leiden tot een totaal bedrag dat 50%"},{"id":"e15","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"sible entre les travaux énumérés dans un même arti-"},{"id":"e16","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f11cc6629cceb4b3786db3c8","quote":"sont en contact direct avec ces produits 10"},{"id":"e17","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f11cc6629cceb4b3786db3c8","quote":"Het werk met pistool in de stukadoorwerken 10"},{"id":"e18","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-4edf397b2ed8c413f5ac613b","quote":"Graven van putten en tunnels met de kaphamer .. 25"},{"id":"e19","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"des suies, des gaz, de matières corrosives, d'acides,"},{"id":"e20","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"ce; nettoyage et réparation de fours industriels dans"},{"id":"e21","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f11cc6629cceb4b3786db3c8","quote":"Article 23. Comme pour l'article 22, c'est en raison"},{"id":"e22","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"Les pourcentages indiqués doivent être calculés sur"},{"id":"e23","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"le salaire conventionnel et ne doivent être payés"},{"id":"e24","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"ment de salaire total supérieur à 50% du salaire nor-"},{"id":"e25","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e26","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e27","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e28","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e29","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e30","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e31","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e33","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e34","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d46be5e39404138ca48880dd","quote":"Artikel 35. Deze CAO treedt in werking op 1 januari"},{"id":"e35","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens"},{"id":"e36","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"de ce genre de prestations que les suppléments de salaires indiqués ne de bijzondere aard van deze werken alleen maar verschuldigd voor de"},{"id":"e37","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"sont dus que pour le temps pendant lequel les travaux en cause sont tijd waarin bedoelde werken worden uitgevoerd."},{"id":"e38","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"A. Liste des travaux insalubres A. Lijst der ongezonde werken"},{"id":"e39","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"peints, galvanisés ou plombés .................................................................. 10 geschilderde, gegalvaniseerde of verloodde metalen .......................... 10"},{"id":"e40","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Travaux de peinture au pistolet et de vaporisation ......................... 10 Pistoolschilderwerken en verstuivingwerken .................................. 10"},{"id":"e41","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Travail au pistolet dans les travaux de plafonnage ......................... 10 Het werk met pistool in de stukadoorwerken ................................. 10"},{"id":"e42","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Nettoyage au jet de sable ...................................................................... 10 Reinigen met zandstralen ...................................................................... 10"},{"id":"e43","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Travail effectué par les ouvriers affectés à l’épandage à la lance de Werk uitgeoefend door arbeiders die met de spuit koolwaterstof-"},{"id":"e44","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"sous pression ou qui sont en contact direct avec ces produits .......... 10 onder druk spreiden, of die rechtstreeks in contact komen met die"},{"id":"e45","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"pendant au moins 1 heure d’affilée ......................................................... 10 broken wordt gewerkt ............................................................................... 10"},{"id":"e46","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Vidage des sacs de ciment dans la bétonnière ............................... 12,5 Het uitgieten van zakken cement in de betonmolen .................... 12,5"},{"id":"e47","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"spéciales et que l’ouvrier est sérieusement exposé aux poussières de en de arbeider ernstig blootgesteld is aan stuivend cement ........... 12,5"},{"id":"e48","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"ouvriers plafonneurs ............................................................................... 12,5 ders stukadoors ........................................................................................ 12,5"},{"id":"e49","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"façonnage des bois ainsi traités ............................................................... 15 en/of bewerking van het aldus behandelde hout ................................... 15"},{"id":"e50","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Réparation de chaudières (briques réfractaires) ............................... 25 Herstelling van stookketels (vuurvaste stenen) ................................ 25"},{"id":"e51","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Travaux de creusage au marteau-pic de puits ou tunnels .............. 25 Graven van putten en tunnels met de kaphamer ............................ 25"},{"id":"e52","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Travaux dans les tunnels en service .................................................... 25 Werken in ingebruik zijnde tunnels .................................................... 25"},{"id":"e53","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Travaux pour l’exécution desquels l’ouvrier est sérieusement exposé Werken bij de uitvoering waarvan de arbeider op ernstige wijze"},{"id":"e54","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"usines, des gaz, de matières corrosives, d’acides, des poussières dans bestralingen, moerassen, slijk, roet, gassen, bijtende stoffen, zuren,"},{"id":"e55","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"les locaux fermés; travaux de désobstruction d’égouts dans les bâti- stof in gesloten lokalen; werken voor ontstopping van riolen in"},{"id":"e56","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"ments ............................................................................................................. 25 gebouwen ..................................................................................................... 25"},{"id":"e57","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Nettoyage et réparation d’anciennes fosses d’aisance; nettoyage et Reinigen en herstellen van oude beerputten; reinigen en herstellen"},{"id":"e58","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"émanations nocives; travail au cement-gum à l’extérieur .................. 50 het buitenwerk met het cementgum ....................................................... 50"},{"id":"e59","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Goudronnage de fosses d’aisance; travail au cement-gum à l’inté- Het teren van beerputten, het binnenwerk met het cement-"},{"id":"e60","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"rieur ............................................................................................................. 100 gum ............................................................................................................ 100"},{"id":"e61","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Ce supplément de salaire n’est pas applicable aux ouvriers- Deze loonbijslag is niet toepasselijk op de dakdekkers."},{"id":"e62","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e63","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e64","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 blue-collar workers performing the unhealthy works in list A of Art. 23 of the 2011 working-conditions agreement (list A of art. 3 of agreement 123049/CO/124 from 1 July 2014, same wording).","evidenceIds":["e1","e38"]},"action":{"text":"Are entitled, only for the time the works are actually performed, to a supplement of: 10% for torch or electric-arc work on painted, galvanised or leaded metal, spray painting and atomising, spray-gun work in plastering, sandblasting, spreading liquid hydrocarbon products (tar or bitumen) under pressure or direct contact with them, and disc-cutter work done continuously for at least 1 hour; 12.5% for emptying cement bags into the mixer, handling loose cement without special installations with serious exposure to cement dust, and major plaster-stripping work by plasterers; 15% for impregnating wood with harmful products and/or working wood so treated; 25% for boiler repairs (refractory bricks), digging wells or tunnels with a pick hammer, work in tunnels in service, and work with serious exposure to decomposing organic matter, fire, water, radioactive radiation, swamps, mud, soot, gases, corrosive matter, acids or dust in closed rooms, including unblocking sewers in buildings; 50% for cleaning and repairing old cesspits, cleaning and repairing industrial ovens giving off harmful emissions, and outdoor cement-gum work; 100% for tarring cesspits and indoor cement-gum work.","evidenceIds":["e2","e3","e4","e5","e6","e7","e9","e10","e11","e12","e13","e16","e17","e18","e19","e20","e39","e40","e41","e42","e43","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53","e54","e55","e56","e57","e58","e59","e60","e35","e36","e37"]},"conditions":[{"text":"Due only for the time during which the works are actually performed.","evidenceIds":["e4","e35","e36","e37"]},{"text":"Cumulation with Art. 22 supplements is possible in some cases, not within the same article, and capped at 50% of the normal wage. From 1 July 2014 the same rule is art. 4 of agreement 123049/CO/124 (quoted in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031).","evidenceIds":["e14","e15"]}],"exceptions":[{"text":"The wood-impregnation supplement does not apply to roofers.","evidenceIds":["e7","e8","e61"]}],"timing":[{"text":"Art. 23 A of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its art. 3 A repeats the rule with the same wording, works and percentages. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e34","e25","e26","e27","e28","e29","e30","e31","e32","e33","e63","e62","e64"]}],"quantities":[{"text":"10%, 12.5%, 15%, 25%, 50% or 100% depending on the work; disc grinder: at least 1 hour continuous.","evidenceIds":["e2","e5","e6","e7","e9","e12","e13"]},{"text":"Base of the percentages: art. 23 does not state it. Art. 22, to which art. 23 refers ('Comme pour l'article 22') for the rule that supplements are due only for the time worked, says its own percentages are calculated on the conventional wage (salaire conventionnel / regelingsloon); applying that base to the art. 23 list is an inference the text does not state. The art. 24 cumulation cap is expressed as 50% of the normal wage (salaire normal).","evidenceIds":["e21","e22","e23","e24"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. Chapter 10 (Art. 22-24) was replaced from 1 July 2014 by art. 8 of agreement 123049/CO/124 of 12 June 2014, whose art. 3 A repeats list A with the same wording (see timing).","The action paraphrases every row of list A as read in the 2011 text; exact row wording governs. Passages p-f11cc6629cceb4b3786db3c8, p-059ff60975efac927b35cc80, p-7c4296cc60e5c5d07cb8d749 and p-857149795cfe569f168147c7 (art. 22) are outside the assigned passages and cited as context.","[Currency question settled by the LR5 improvement of 2026-12-11 (agreement 123049/CO/124 and its binding royal decree now archived and read); text kept for history.] LR5 improvement 2026-12-11: currency. The FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026) lists the CLA of 13 October 2011 (106851) only for its arts. 1-3, 11 and 35 (passages p-13785ee87444126e867574d8 and p-f2ad57b0bf83df9a11db3621) and attributes the wage allowances for special work, including the list of unhealthy activities (its art. 3) and the 50% cumulation cap (its art. 4), to the 'CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)', which it says comes into effect on 1 July 2014 (passages p-f2ad57b0bf83df9a11db3621, p-26408cc76ead80c6c0ca28d1, p-83a96805d70870efa39b588b and p-d462fa77aca15a4ce58f3444). That agreement and its binding royal decree of 10 April 2015 (Belgian Official Gazette 6 May 2015) are not archived and were not read. The archived 12 June 2014 agreements replace chapters 2 to 9, 11 and 14 to 17 of the 2011 agreement, not chapter 10. Whether agreement 123049 replaced chapter 10 from 1 July 2014, and with what wording, is therefore unknown, and so is whether the 2011 text stated here is the version in force. The sheet's English list shows the same rows and rates, but guidance does not establish the binding wording.","LR5 improvement 2026-12-11: the action now covers every row of list A (spray-gun work in plastering, pick-hammer digging, acids and industrial ovens were missing), and a quantity states what the text says and does not say about the base of the percentages (art. 22 conventional wage; art. 24 normal wage). Formal review cleared because it bound the previous digest.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","LR5 improvement 2026-12-11: currency settled from the archived binding text (second improvement of the day). The royal decree of 10 April 2015 (Gazette of 6 May 2015, second edition) makes agreement 123049/CO/124 generally binding; its art. 8 replaces chapters X, XII and XIII of the 2011 agreement from 1 July 2014, and its art. 3 A repeats every row of list A recorded here with the same percentage, the time-only rule and the roofer exclusion for wood impregnation (compared with the Gazette annex and the deposited text). 2014 quotations, a timing entry and legalValidity (2011-01-01, open-ended; schema 1.2.0) were added; the 2011 text is history until 30 June 2014 and the same rule applies from 1 July 2014. The cumulation rule in its 2014 wording is quoted in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031 and not repeated. The 2014 text, like the 2011 text, states no base for the list A percentages (the quantity on the base stays as it is). The effective date under art. 32 of the Act of 5 December 1968 is this reader's application. No later amendment of agreement 123049 was found in the archive.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e34","e63","e62","e64","e32","e33"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is art. 3 A of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as art. 3 A of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64

- inputSha256: `7546ed2be30200600ca6c8f5ecd0c9126d7ef8e045372faf29a48ce659de0bbf`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-4edf397b2ed8c413f5ac613b (context), pc124-cao-2011-10-13-conditions/p-059ff60975efac927b35cc80 (cited), pc124-cao-2011-10-13-conditions/p-673ecefdd10aa02f08382ee5 (cited), pc124-cao-2011-10-13-conditions/p-3f85f47c66c24b91a7a0b6b2 (context), pc124-cao-2011-10-13-conditions/p-7c4296cc60e5c5d07cb8d749 (cited), pc124-cao-2011-10-13-conditions/p-277fe6d490c8b20243106362 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2011-10-13-conditions/p-d1e2aa396eeac74dfa6d3d23 (context), pc124-cao-2011-10-13-conditions/p-d46be5e39404138ca48880dd (cited), pc124-cao-2011-10-13-conditions/p-67c3598c414a0f595ec91698 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-e2e8b457c1ae1751f7cca34f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-7a5ef7877bc1f9e45de50333 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6606ba3411b9e510e733ee83 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c0f9d22cc19a38477e939f5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64","kind":"financial","title":"PC 124 arduous-work supplements (list B; 2011 agreement art. 23 B, same wording as art. 3 B of agreement 123049/CO/124 from 1 July 2014): insulation, concrete breakers, joint blowing, road asphalting, thermal lance","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"B. Lijst der hinderlijke of lastige werken B. Liste des travaux incommodes ou pénibles"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"gebruiken 5 de verre en vrac 5"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"heiblok of de pneumatische hamer 10 du marteau pneumatique 10"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-673ecefdd10aa02f08382ee5","quote":"Soufflage des joints de pavage par air comprimé . 10"},{"id":"e5","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-673ecefdd10aa02f08382ee5","quote":"de walsbestuurders 10 les cylindreurs 10"},{"id":"e6","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-673ecefdd10aa02f08382ee5","quote":"- buiten 25 - à l'air libre 25"},{"id":"e7","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-673ecefdd10aa02f08382ee5","quote":"- binnen 50 - à l'intérieur 50"},{"id":"e8","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"bijslagen niet leiden tot een totaal bedrag dat 50%"},{"id":"e9","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"sible entre les travaux énumérés dans un même arti-"},{"id":"e10","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"alleen maar verschuldigd voor de tijd waarin bedoel-"},{"id":"e11","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e13","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e14","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e15","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e16","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e17","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e20","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d46be5e39404138ca48880dd","quote":"Artikel 35. Deze CAO treedt in werking op 1 januari"},{"id":"e21","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"B. Liste des travaux incommodes ou pénibles B. Lijst der hinderlijke of lastige werken"},{"id":"e22","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travail des ouvriers calorifugeurs employant l’ouate de verre en Werk van de kalorifugeurs wanneer zij los glaswol gebruiken ...... 5"},{"id":"e23","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Maniement du brise-béton, de la dame mécanique ou du marteau Het hanteren van de betonbreker, het mechanische heiblok of de"},{"id":"e24","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"pneumatique ................................................................................................ 10 pneumatische hamer .................................................................................. 10"},{"id":"e25","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Soufflage des joints de pavage par air comprimé ............................ 10 Uitblazen van bestratingsvoegen met samengeperste lucht ......... 10"},{"id":"e26","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux d’asphaltage des routes : pour les conducteurs de la Aanleggen van wegenasfalt : voor de bestuurders van de afwerk-"},{"id":"e27","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"finisseuse, les latteurs, les ratisseurs et les cylindreurs ....................... 10 machine, de aanstampers, de harkers en de walsbestuurders ........... 10"},{"id":"e28","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travail à la lance thermique : Werken met een thermische lans :"},{"id":"e29","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"- à l’air libre ............................................................................................. 25 - buiten ...................................................................................................... 25"},{"id":"e30","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- à l’intérieur ............................................................................................ 50 - binnen ..................................................................................................... 50"},{"id":"e31","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e32","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e33","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 blue-collar workers performing the arduous works in list B of Art. 23 of the 2011 working-conditions agreement (list B of art. 3 of agreement 123049/CO/124 from 1 July 2014, same wording).","evidenceIds":["e1","e21"]},"action":{"text":"Are entitled, for the time spent on those works, to a supplement of 5% for insulation workers using loose glass wool; 10% for operating a concrete breaker, mechanical rammer or pneumatic hammer, blowing paving joints with compressed air and for road-asphalting crews (finisher drivers, screeders, rakers, roller drivers); 25% outdoors and 50% indoors for thermal-lance work.","evidenceIds":["e2","e3","e4","e5","e6","e7","e10","e22","e23","e24","e25","e26","e27","e28","e29","e30"]},"conditions":[{"text":"Cumulation of supplements is possible only in some cases and not between works listed in the same article: two Art. 23 supplements (lists A and B) cannot be cumulated with each other, while an Art. 23 supplement can in some cases be cumulated with an Art. 22 supplement; the total is capped at 50% of the normal wage. From 1 July 2014 the same rule is art. 4 of agreement 123049/CO/124, where lists A and B are both in art. 3 (quoted in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031).","evidenceIds":["e8","e9"]}],"timing":[{"text":"Art. 23 B of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its art. 3 B repeats the rule with the same wording, works and percentages. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e20","e11","e12","e13","e14","e15","e16","e17","e18","e19","e32","e31","e33"]}],"quantities":[{"text":"5%, 10%, 25% (thermal lance outdoors) or 50% (indoors).","evidenceIds":["e2","e3","e6","e7"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. Chapter 10 (Art. 22-24) was replaced from 1 July 2014 by art. 8 of agreement 123049/CO/124 of 12 June 2014, whose art. 3 B repeats list B with the same wording (see timing).","Roofing 4%, paving 10%, pneumatic drill or breaker of at least 15 kg 15%, lime soil stabilisation 25% and compressed-air work are in existing proposition lk-4126323b-c74e-4de9-aa44-f19ca53a404e and are not repeated. How the 10% for a breaker or pneumatic hammer relates to the 15% row for tools of at least 15 kg was not analysed.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","The printed Art. 23 table gives bare numbers under the heading for the supplement; that they are percentages of the normal wage is inferred from Art. 24 (cumulation capped at 50% of the normal wage); the text read does not state the base of the percentage in terms. The supplement applies only for the time the works are actually carried out (Art. 24, last paragraph, evidence e10).","LR5 improvement 2026-12-11: currency settled from the archived binding text. The stale statement that later amendment or replacement 'was not verified' is replaced: the royal decree of 10 April 2015 (Gazette of 6 May 2015, second edition) makes agreement 123049/CO/124 generally binding; its art. 8 replaces chapters X, XII and XIII of the 2011 agreement from 1 July 2014, and its art. 3 B repeats every list B row recorded here with the same percentage (compared with the Gazette annex and the deposited text). 2014 quotations, a timing entry and legalValidity (2011-01-01, open-ended) were added; the 2011 text is history until 30 June 2014 and the same rule applies from 1 July 2014. The time-only rule and the cumulation rule in their 2014 wording are quoted in lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11 (art. 3) and lk-0ffcc0dc-3590-432a-ba7c-a409b4974031 (art. 4) and are not repeated. The effective date under art. 32 of the Act of 5 December 1968 is this reader's application. Formal review cleared because it bound the previous digest.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e20","e32","e31","e33","e18","e19"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is art. 3 B of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as art. 3 B of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-c262bc5d-131c-4f9a-beb4-cc456398b539

- inputSha256: `905bbb8c4c288aed69c8b5faffda3e6562e6100fbfa17d9783e4d370bbad3bc2`
- dependencyDigests: `{"lk-00bdb5bb-4c66-4473-995d-4ae635f6144b": "a5ba28137966279c092dc09685a64fca90e1a1a39f4d9375205e67563072c296", "lk-0745d4b2-4a64-4082-a7e4-e1139f45080e": "829ef03b1339d4c3a7e707dcbb3e42feb172f6c542469ebd335be4f838c3f47c", "lk-94810186-055a-4d8a-a7c7-746f658d6a32": "97922d05eccac0dddc60fa67b4f1383500ace90b6df29bc715037f7725e9428d"}`
- passages: social-security-act-1969/p-b0d297c1dd06f51a184825ca (context), social-security-act-1969/p-a8b14b157371f09d0516f504 (cited), social-security-act-1969/p-cc097c730202681e7bde402c (context), social-security-act-1969/p-b5837831c730289f5e058f5b (context), social-security-act-1969/p-559b6ef63bb67b0fb5541810 (cited), social-security-act-1969/p-4d4abcb6c44a7d59ff4c1d85 (context), social-security-principles-act-1981/p-06b89f17a6307951b405bd32 (context), social-security-principles-act-1981/p-ad8c4ad75043c7a378639488 (cited), social-security-principles-act-1981/p-b887e2b013bf7a148b829bc9 (cited), social-security-principles-act-1981/p-860b323202ab71e1337e612e (context), social-security-principles-act-1981/p-72683a7678a26b353292b6ef (context), social-security-principles-act-1981/p-55fc8a3e786fbe58d706d3a7 (cited), social-security-principles-act-1981/p-9ff1001e8a92d80c756ea288 (context), decree-law-1944-12-28-social-security-workers-fr/p-12b2555e2867fd05ad9698a0 (context), decree-law-1944-12-28-social-security-workers-fr/p-cf85679bcf39073977dd561e (cited), decree-law-1944-12-28-social-security-workers-fr/p-0ab24d4b209466e0e18d27b6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c262bc5d-131c-4f9a-beb4-cc456398b539","kind":"obligation","title":"Employer withholds the employee contribution at each wage payment and pays it to RSZ quarterly (art. 23)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"De bijdrage van de werknemer wordt door de werkgever bij iedere betaling van het loon ingehouden."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"Deze is aan de Rijksdienst voor maatschappelijke zekerheid die bijdrage verschuldigd, samen met de zijne."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"Die bijdragen moet de werkgever binnen de door de Koning vastgestelde termijnen, om de drie maanden aan gezegde Rijksdienst overmaken"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"De Koning kan de werkgevers of bepaalde categorie"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"om de drie maanden aan gezegde Rijksdienst overmaken, onder voorbehoud van het bepaalde bij"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"wordt slechts jaarlijks op de door de Koning bepaalde datum gestort."},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"De Koning kan echter de driemaandelijkse betaling van het geheel of van een deel van dit gedeelte voorschrijven:"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"a) voor alle werkgevers, na advies van de Nationale Arbeidsraad;"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"b) voor bepaalde bedrijfssectoren op voorstel van de betrokken paritaire comit"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-559b6ef63bb67b0fb5541810","quote":"van het bedrag van zijn loon, bestemd voor de jaarlijkse vakantie van de werknemers"},{"id":"e11","sourceId":"social-security-principles-act-1981","passageId":"p-ad8c4ad75043c7a378639488","quote":"pct. van hun loon, bestemd voor de (wettelijke vakantie) van de handarbeiders. Een gedeelte van (10,27) pct. begrepen in deze bijdrage wordt slechts jaarlijks gestort in de loop van het jaar dat volgt op het vakantiedienstjaar op de datum vastgesteld door de Koning en volgens de modaliteiten die Hij bepaalt."},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-ad8c4ad75043c7a378639488","quote":"Het bijdragepercentage van 16,27 pct., bedoeld in de eerste zin, wordt vervangen als volgt :"},{"id":"e13","sourceId":"social-security-principles-act-1981","passageId":"p-b887e2b013bf7a148b829bc9","quote":"- 15,84 pct. vanaf het 1ste kwartaal 2018.]26"},{"id":"e14","sourceId":"social-security-principles-act-1981","passageId":"p-55fc8a3e786fbe58d706d3a7","quote":"(26)<KB 2015-06-07/03, art. 1, 109; Inwerkingtreding : 01-04-2015>"},{"id":"e15","sourceId":"social-security-principles-act-1981","passageId":"p-b887e2b013bf7a148b829bc9","quote":"De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad de in het eerste lid bedoelde bijdragevoet verminderen op de door Hem bepaalde wijze"},{"id":"e16","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"Une part de 10,27 p.c. comprise dans la cotisation de 16,27 p.c. vis"},{"id":"e17","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"n'est versée à l'Office national de sécurité sociale qu'annuellement, et ce dans le cours de l'année qui suit l'exercice de vacances, à la date fixée par le Roi."},{"id":"e18","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"§ 2. Par dérogation au § 1er, le pourcentage de 16,27 p.c. est toutefois:"},{"id":"e19","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"b) de 10,27 p.c. ou de 8,27 p.c. dans le cas visé à l'article 65, § 1er, des lois relatives aux vacances annuelles des travailleurs salariés coordonnées le 28 juin 1971"},{"id":"e20","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"c) de 6 p.c. dans le cas visé à l'article 65, § 2, desdites lois relatives aux vacances annuelles, relatif aux employeurs devant cotiser au Fonds de sécurité d'existence des ouvriers de la construction;"},{"id":"e21","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"d) de 16,10 p.c. à partir du second trimestre 2015; 15,92 p.c. à partir du 1er trimestre 2016; 15,88 p.c. à partir du 1er trimestre 2017; 15,84 p.c. à partir du 1er trimestre 2018."},{"id":"e22","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"§ 3. Le Roi peut, par arrêté délibéré en Conseil des ministres, réduire le taux des cotisations visées aux § § 1er et 2, selon les modalités qu'Il détermine."},{"id":"e23","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"(1)<L 2023-11-05/04, art. 13, 069; En vigueur : 01-04-2015>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Withholds the employee's contribution at every payment of wages and owes it to RSZ together with its own contribution.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The King may oblige (categories of) employers to pay part of the contributions as an advance before the quarterly due date.","evidenceIds":["e4"]}],"exceptions":[{"text":"Historical wording, art. 23, § 3, of the 1969 Act (percentages as set in 1977): a part (8.75 pct.) of the employer contribution of art. 17, § 2, 1°, f) (14.75 pct., intended for the annual holidays of the employees, in the employer contributions for the employment of a manual worker) is paid only yearly, on the date set by the King. The King may nevertheless prescribe quarterly payment of all or part of that part for all employers, after advice of the National Labour Council, or for certain sectors on a proposal of the joint committees concerned. The 8.75 and 14.75 pct. figures are superseded by art. 38, § 3, 8°, of the Act of 29 June 1981 (next exception); any royal decree prescribing quarterly payment is unknown here.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"Rule in force, art. 38, § 3, 8°, of the Act of 29 June 1981: the employer contribution for the statutory holidays of manual workers (and of persons covered for artistic performances or works) is 16.27 pct. of their wage, replaced stepwise from the second quarter of 2015 and set at 15.84 pct. from the first quarter of 2018 (inserted by the royal decree of 7 June 2015, in force 1 April 2015). A part of 10.27 pct. included in this contribution is paid only yearly, in the course of the year following the holiday service year, on the date and under the modalities set by the King. The King may, by decree deliberated in the Council of Ministers and under the conditions of the same point, reduce the rate; no such decree is archived. The yearly payment date is unknown: it was not found in the archived royal decree of 28 November 1969 and no other archived instrument states it. For construction employers that pay into the subsistence fund, art. 65, § 2, of the annual holidays laws lets the King disapply part of the 10.27 pct. (see lk-94810186-055a-4d8a-a7c7-746f658d6a32 and the next exception).","evidenceIds":["e11","e12","e13","e14","e15"]},{"text":"Rule in force for construction employers, art. 3 of the decree-law of 28 December 1944 (French consolidated text; article replaced by the Act of 5 November 2023, art. 13, with effect from 1 April 2015): § 1 restates that a part of 10.27 p.c. included in the 16.27 p.c. contribution of art. 38, § 3, 8°, of the Act of 29 June 1981 is paid to RSZ only yearly, in the course of the year following the holiday service year, on the date set by the King. By derogation, § 2 sets the 16.27 p.c. percentage at: (c) 6 p.c. 'dans le cas visé à l'article 65, § 2' of the coordinated annual holidays laws, for employers that must contribute to the subsistence fund of construction workers (Fonds de sécurité d'existence des ouvriers de la construction); (b) 10.27 or 8.27 p.c. in the case of art. 65, § 1, of those laws, depending on the allocation given to the contribution paid to the subsistence fund; (d) 16.10 p.c. from the second quarter of 2015, 15.92 p.c. from the first quarter of 2016, 15.88 p.c. from the first quarter of 2017 and 15.84 p.c. from the first quarter of 2018. Point (a) (8.27 p.c. where a part of 8 p.c. is paid to another body) was read but not recorded. § 3 lets the King, by decree deliberated in the Council of Ministers, reduce the rates of §§ 1 and 2. The 6 p.c. applies only 'dans le cas visé à l'article 65, § 2', that is, where the King has used his power under art. 65, § 2; no archived royal decree shows that he has, so whether a PC 124 employer pays 6 p.c. instead of 15.84 p.c. is unknown here. How § 2, c), and § 2, d), combine (whether the stepwise reduction of d) also applies in the case of c)) is not stated in the text and is not decided here.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23"]}],"timing":[{"text":"Contributions are transferred to RSZ every three months, within the terms set by the King, subject to § 3 (see exceptions); the due dates and monthly advances are set in arts. 34 and 34bis of the royal decree of 28 November 1969 (see relationships).","evidenceIds":["e3","e5"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026). Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The implementing royal decrees are not part of this source. The due dates and advances of art. 34 and the PC 124 advances of art. 34bis of the royal decree of 28 November 1969 are recorded in lk-00bdb5bb-4c66-4473-995d-4ae635f6144b and lk-0745d4b2-4a64-4082-a7e4-e1139f45080e; that decree, searched for the yearly payment date of the holiday-contribution part, does not state it.","LR5 improvement 2026-12-11: added the § 3 exception (yearly payment of part of the annual-holiday contribution for manual workers) and qualified the quarterly timing with the reservation in § 2. The percentages in art. 17 and art. 23, § 3, are historical wording of the consolidated text (amended by the royal decree of 9 March 1977); the current rates are in art. 38, § 3, 8°, of the Act of 29 June 1981 (see the next line).","LR5 improvement 2026-12-11 (re-review): the earlier statement that the current rates, including those in the Act of 29 June 1981, and the royal decree of 28 November 1969 are not archived was wrong. Added the rule in force from art. 38, § 3, 8°, of the Act of 29 June 1981 (social-security-principles-act-1981, p-ad8c4ad75043c7a378639488 and p-b887e2b013bf7a148b829bc9, annotation 26 in p-55fc8a3e786fbe58d706d3a7): 15.84 pct. from the first quarter of 2018, of which 10.27 pct. is paid yearly in the year after the holiday service year; the 1969 figures are kept as historical wording. The yearly payment date stays unknown. Added DEPENDS_ON relationships to the art. 34 and art. 34bis royal-decree propositions. The 2001 to 2003 annotations on the 16.27 and 10.27 figures and the COVID-19 conditions and reduced percentages (5.57 and 0.00 pct.) of the King's reduction power in the same point were read but not recorded as claims; only the power itself is noted.","LR5 improvement 2026-12-11 (second re-review): added the construction-employer exception of art. 3 of the decree-law of 28 December 1944 (decree-law-1944-12-28-social-security-workers-fr, p-cf85679bcf39073977dd561e, French consolidated text; article replaced by the Act of 5 November 2023, art. 13, with effect from 1 April 2015): the yearly payment of the 10.27 p.c. part (§ 1), the 6 p.c. rate in the art. 65, § 2, case for employers contributing to the construction subsistence fund (§ 2, c)), the art. 65, § 1, rates (§ 2, b)), the stepwise rates to 15.84 p.c. (§ 2, d)) and the King's reduction power (§ 3), with a DEPENDS_ON link to lk-94810186-055a-4d8a-a7c7-746f658d6a32. The royal decree using art. 65, § 2, is not archived, so whether the 6 p.c. applies to a given construction employer stays unknown; the Dutch text of the decree-law was not obtained.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from decree-law-1944-12-28-social-security-workers-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-00bdb5bb-4c66-4473-995d-4ae635f6144b","evidenceIds":["e3","e4"],"note":"Art. 23, § 2, leaves the quarterly terms ('binnen de door de Koning vastgestelde termijnen') and the advances to the King; art. 34 of the royal decree of 28 November 1969 (target) sets the four due dates, the monthly advances and the date of the balance."},{"type":"DEPENDS_ON","target":"lk-0745d4b2-4a64-4082-a7e4-e1139f45080e","evidenceIds":["e4"],"note":"The advance power of art. 23, § 2 ('De Koning kan de werkgevers of bepaalde categorie[e]n van werkgevers verplichten'), is used for PC 124 construction employers by art. 34bis of the royal decree of 28 November 1969 (target), 'In afwijking van artikel 34'."},{"type":"DEPENDS_ON","target":"lk-94810186-055a-4d8a-a7c7-746f658d6a32","evidenceIds":["e20"],"note":"Art. 3, § 2, c), of the decree-law of 28 December 1944 sets 6 p.c. only 'dans le cas visé à l'article 65, § 2' of the annual holidays laws; the target records that art. 65, § 2, power of the King for employers contributing to the construction workers' subsistence fund and, in its quantities, the same art. 3, § 2, c), rate."}]}
```

## lk-cb7e2891-6887-4608-8c4d-09d70f2db3af

- inputSha256: `bb28407e43250c81b118901d8cc3b5ad19b920a142d5d8d80e26b58cfc86bd54`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-1451bf3bdfa57e2783cc87ec (context), fps-employment-posting-sheet-pc124-en/p-e5eb778782f9f6537dd20f24 (cited), fps-employment-posting-sheet-pc124-en/p-96761786145ddd590996d53a (context), pc124-cao-2014-06-12-worker-categories/p-2ecfcfdbc0f61a3e6a642827 (context), pc124-cao-2014-06-12-worker-categories/p-5949c77240f8785fc55561c2 (cited), pc124-cao-2014-06-12-worker-categories/p-58cee29776f0a9f979466860 (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-58984f4370748d1aac169c9d (context), pc124-worker-categories-cao-binding-2015-04-10/p-3dfae0d117c38193d269bd3f (cited), pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-e32b843d513904262b4b26ab (context), fps-employment-posting-sheet-pc124-nl/p-b8cb2c3db9302475c07b874e (cited), fps-employment-posting-sheet-pc124-nl/p-b1bf62a76edab3db64df4fe8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cb7e2891-6887-4608-8c4d-09d70f2db3af","kind":"definition","title":"PC 124 category I: very simple work and starters without a construction diploma; employer evaluates after nine months at the latest and raises to at least category IA if positive","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"• the workers responsible for the implementation of very simple work, such as cleaning-up the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"• the workers who begin their working life without having obtained a construction diploma after"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"framework of an industrial apprenticeship or an alternating work-linked training. For these"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"workers, the employer shall assess and report after nine months, the degree of"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"professionalism and increase, in case of positive evaluation, the wage to at least those of"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"de werkgever uiterlijk na 9 maanden de graad van"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"triel et l'apprentissage construction. Après 9 mois"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"tout au plus, l'employeur évalue le degré de com-"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"het industrieel leerlingenwezen en de elterneren-"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"gunstige evaluatie, het loon tot minimaal dat van"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e13","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e14","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e16","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-3dfae0d117c38193d269bd3f","quote":"deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-b8cb2c3db9302475c07b874e","quote":"arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad van beroepsbekwaamheid"},{"id":"e20","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-b8cb2c3db9302475c07b874e","quote":"het kader van het industrieel leerlingenwezen en de alternerende bouwopleiding. Voor deze"}],"actor":{"text":"Employer of a PC 124 manual worker in category I.","evidenceIds":["e1","e2"]},"action":{"text":"Category I covers workers doing very simple work requiring no specialisation (site and hut cleaning, moving equipment and materials) and starters without a construction diploma after full-time education or who successfully followed training under the industrial apprenticeship and the alternating construction training; for these starters the employer must evaluate the degree of professional competence after nine months at the latest and, if the evaluation is positive, raise the wage to at least that of category IA.","evidenceIds":["e1","e2","e3","e5","e6","e7","e8","e9","e10","e19","e20"]},"timing":[{"text":"Evaluation after nine months at the latest (agreement art. 4: 'uiterlijk na 9 maanden', 'Après 9 mois tout au plus'). The English sheet says 'assess and report after nine months'; the agreement has no fixed moment and no duty to report.","evidenceIds":["e4","e6","e7","e8","e19"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]}],"limitations":["Research package rq-71b508a05695838280846127844d2d4f (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Job classification CLA of 12 June 2014 (123570) as amended in 2019, 2020 and 2022 according to the sheet.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Second-reader check 2026-12-08: no claim changed at that time. The French sheet version of art. 4 (FR p-c32d97e660dd26c6bf353a71) differs from the English sheet text on three points: the evaluation is due 'après 9 mois tout au plus' (after nine months at most, a latest date and not a fixed moment); it says the employer 'évalue' and has no equivalent of 'and report'; and the second training route is 'l'apprentissage industriel et l'apprentissage construction' where the English says 'industrial apprenticeship or an alternating work-linked training'.","Text update 2026-12-08: checked against the deposited text of agreement 123570/CO/124 (pc124-cao-2014-06-12-worker-categories). Art. 4 agrees with the French sheet on all three points, in Dutch and French: nine months is a latest date, the employer evaluates (no 'report'), and the training route is the industrial apprenticeship and the alternating construction training ('alternerende bouwopleiding', 'apprentissage construction'). The claim and title were corrected; the English sheet wording is kept only as the sheet's reading. Still open: this is the 2014 text; the archived 2019 amendment (pc124-cao-2019-09-30-worker-categories-amendment) changes art. 5 only; for the 2020 and 2022 amendments see the second text update; the binding royal decree is not in the copy.","Text update 2026-12-08 (second): the 2020 and 2022 amending agreements are now archived and were read. Neither touches the subject of this proposition: The agreement of 9 January 2020 (157427/CO/124, pc124-cao-2020-01-09-worker-categories-amendment) replaces only the last indent of art. 5 (category IA, workers hired after an individual vocational training), and the agreement of 20 January 2022 (172483/CO/124, pc124-cao-2022-01-20-worker-categories-amendment) replaces only the asbestos indent of art. 6 and adds art. 11bis. Art. 4 (category I) is unchanged by the 2019, 2020 and 2022 amendments; no claim changed. Still open: the binding royal decrees are not in the copies; amendments after 2022 were not searched for.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, Dutch and French in two columns) and was read. It settles the point left open in the text updates of 8 December ('the binding royal decree is not in the copy'): agreement 123570 is generally binding from 1 July 2014, and the Gazette annex contains art. 4 (evaluation after nine months at the latest: 'uiterlijk na 9 maanden', 'Après 9 mois tout au plus') as read here. A timing entry with quotes from the decree and art. 32 of the Act of 5 December 1968 was added. The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. The decrees binding the amendments of 9 January 2020 and 20 January 2022 are archived as pc124-worker-categories-amendment-cao-binding-2020-06-22 and pc124-worker-categories-amendment-cao-binding-2022-10-14; neither amendment touches the subject of this proposition. Still open: the royal decree binding the amendment of 30 September 2019 (155214; 6 March 2020 according to the posting sheet) is not archived; amendments after 2022 were not searched for.","Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, art. 4, passage p-b8cb2c3db9302475c07b874e) is now archived and was read. It reads as the agreement and the French sheet on the three points noted on 8 December: 'uiterlijk na 9 maanden' (a latest date), the employer 'evalueert' (no duty to report) and 'het industrieel leerlingenwezen en de alternerende bouwopleiding'; the English sheet is the only version that differs. The royal decree of 6 March 2020 binding the amendment of 30 September 2019 (155214) is now archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020) and was read: its art. 3 only adds an indent to art. 5 (category IA) and does not touch art. 4; the point left open on 9 December is settled. Still open: amendments after 2022 were not searched for.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-cdffb593-366c-409e-911e-eeb19ccc4d3f

- inputSha256: `03e6f494eacf71b2162c65a16ecefa090479b1f9ba638fe6f31c3a056be68902`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-f6ea749d90d316010203ffb0 (context), pc124-cao-2011-10-13-conditions/p-f58a2035c307a5ee432ba00d (cited), pc124-cao-2011-10-13-conditions/p-29f822022c4dcec698463269 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2011-10-13-conditions/p-d1e2aa396eeac74dfa6d3d23 (context), pc124-cao-2011-10-13-conditions/p-d46be5e39404138ca48880dd (cited), pc124-cao-2011-10-13-conditions/p-67c3598c414a0f595ec91698 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-b60663d7928a689521a7070c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cdffb593-366c-409e-911e-eeb19ccc4d3f","kind":"financial","title":"PC 124 night hours 22:00-06:00 paid at 125% with a half-hour meal break without loss of pay; tidal works 115% (2011 art. 28; same wording as art. 7 of agreement 123049/CO/124 from 1 July 2014)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f58a2035c307a5ee432ba00d","quote":"Les heures prestées la nuit entre 22 et 6"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f58a2035c307a5ee432ba00d","quote":"heures sont payées à raison de 125% du salaire."},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f58a2035c307a5ee432ba00d","quote":"re d'interruption du travail sans perte de rémunéra-"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f58a2035c307a5ee432ba00d","quote":"Pour les travaux subissant l'influence des marées"},{"id":"e5","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f58a2035c307a5ee432ba00d","quote":"les heures prestées le matin entre 6 et 7 heures et"},{"id":"e6","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f58a2035c307a5ee432ba00d","quote":"les heures prestées le soir, entre 18 et 22 heures"},{"id":"e7","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f58a2035c307a5ee432ba00d","quote":"sont payées à raison de 115% du salaire."},{"id":"e8","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f58a2035c307a5ee432ba00d","quote":"Cette disposition ne peut toutefois pas entraîner la"},{"id":"e9","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e10","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e11","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e12","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e13","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e14","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e15","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d46be5e39404138ca48880dd","quote":"Artikel 35. Deze CAO treedt in werking op 1 januari"},{"id":"e19","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"raison de 125 p.c. du salaire. betaald tegen 125 pct. van het loon."},{"id":"e20","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"Dans ce cas également, il est accordé une demi-heure d’interruption In dit geval wordt er eveneens een half uur dienstonderbreking voor"},{"id":"e21","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"du travail sans perte de rémunération, destinée à la prise d’un repas. schafttijd toegekend, zonder loonverlies."},{"id":"e22","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"Pour les travaux subissant l’influence des marées (tels que les travaux Voor de werken die de invloed van de getijden ondergaan (zoals"},{"id":"e23","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"aux digues et aux brise-lames), les heures prestées le matin entre 6 et werken aan dijken en golfbrekers), worden de ’s ochtends tussen 6 en"},{"id":"e24","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"7 heures et les heures prestées le soir, entre 18 et 22 heures sont payées 7 uur en ’s avonds tussen 18 en 22 uur gepresteerde uren betaald tegen"},{"id":"e25","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"à raison de 115 p.c. du salaire. 115 pct. van het loon."},{"id":"e26","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"Art. 7. Les heures prestées la nuit entre 22 et 6 heures sont payées à Art. 7. ’s Nachts gepresteerde uren tussen 22 en 6 uur worden"},{"id":"e27","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"Cette disposition ne peut toutefois pas entraîner la réduction de ce Deze bepaling mag echter niet tot gevolg hebben dat het bedrag"},{"id":"e28","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"propres à l’entreprise. beschikkingen eigen aan de onderneming, toekende."},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e30","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employers and blue-collar workers performing work outside normal daily hours.","evidenceIds":["e1","e26"]},"action":{"text":"Hours worked at night between 22:00 and 06:00 are paid at 125% of the wage, with a half-hour meal break without loss of pay; for works subject to tides (e.g. dikes and breakwaters), hours between 06:00 and 07:00 and between 18:00 and 22:00 are paid at 115%.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e26","e19","e20","e21","e22","e23","e24","e25"]},"exceptions":[{"text":"The provision may not reduce what the employer already granted under company-specific arrangements.","evidenceIds":["e8","e27","e28"]}],"timing":[{"text":"Art. 28 (chapter XIII) of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its art. 7 repeats the rule with the same wording, hours and percentages. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e18","e9","e10","e11","e12","e13","e14","e15","e16","e17","e30","e29","e31"]}],"quantities":[{"text":"Night 22:00-06:00: 125%; tidal works 06:00-07:00 and 18:00-22:00: 115%; half-hour paid meal break at night.","evidenceIds":["e1","e2","e3","e5","e6","e7"]}],"limitations":["Research package rq-f7b17e987c6a548bd78575f693042ea8. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. From 1 July 2014 its chapters 2, 5-8 were replaced by the 12 June 2014 wage-scales agreement, chapters 3, 4 and 9 by the 12 June 2014 worker-categories agreement and chapter 15 by the 12 June 2014 travel-cost agreement (all archived). Chapter 13 (Art. 28) was replaced from 1 July 2014 by art. 8 of the 12 June 2014 wage-supplements agreement (123049/CO/124, archived), whose art. 7 repeats it with the same wording (see timing).","Shift work in successive teams (Art. 26-27: 110%/110%/125% by time of day and a paid half-hour break with three shifts; arts. 5-6 of agreement 123049/CO/124 from 1 July 2014, same wording) is outside this package and not proposed here. Night work is also restricted by the Labour Act of 16 March 1971; those limits are not covered. The night-work ban of Art. 4, 1° of the Act of 6 April 1960 on construction work was repealed from 1 June 2026 by art. 19 of the Act of 18 May 2026 (sources construction-works-act-1960 and labour-act-2026-05-18).","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","LR5 improvement 2026-12-11: currency corrected from the archived binding text. The limitation said chapter 13 (Art. 28) was not replaced in 2014; the royal decree of 10 April 2015 (Gazette of 6 May 2015, second edition) makes agreement 123049/CO/124 generally binding, and its art. 8 replaces chapters X, XII and XIII of the 2011 agreement from 1 July 2014; its art. 7 repeats Art. 28 word for word (night 22:00-06:00 at 125% with a half-hour meal break without loss of pay, tidal works 06:00-07:00 and 18:00-22:00 at 115%, no reduction of company arrangements). 2014 quotations, a timing entry and legalValidity (2011-01-01, open-ended; schema 1.2.0) were added; the 2011 text is history until 30 June 2014 and the same rule applies from 1 July 2014. The effective date under art. 32 of the Act of 5 December 1968 is this reader's application. No later amendment of agreement 123049 was found in the archive. Formal review cleared because it bound the previous digest.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): related sub-sector rule, cross-reference only. Art. 10 of the PC 124 agreement of 26 June 2006 on new work regimes in certain undertakings (80435/CO/124; its scope covers undertakings producing and/or delivering ready-mixed concrete), made generally binding by the royal decree of 18 May 2008 (pc124-ready-mixed-work-regimes-cao-binding-2008-05-18, passage p-cccc1acf11550cebf4167fb7), grants its own supplements for early, late and night work under those regimes; its content is not restated here. Neither text says how it relates to the 125% night rule of art. 7 of agreement 123049/CO/124 (2011 Art. 28); that relation was not analysed and stays unknown.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e18","e30","e29","e31","e16","e17"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is art. 7 of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as art. 7 of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09

- inputSha256: `3b22bc800b4c096e7a5cd7c9fd1109f17cecbdfbe01db3a8e1c830af0827bafb`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-260fefe7b37975f05dfcb867 (cited), pc124-cao-2011-10-13-conditions/p-dbdbf67a4dc461a13f79b000 (cited), pc124-cao-2011-10-13-conditions/p-5e7c493c57440a8a6299238d (cited), pc124-cao-2011-10-13-conditions/p-e52c3f4d3317dfed09b0e9f1 (cited), pc124-cao-2011-10-13-conditions/p-bf37263c5a070647126622bd (cited), pc124-cao-2011-10-13-conditions/p-857149795cfe569f168147c7 (cited), pc124-cao-2011-10-13-conditions/p-d839e7c2edddee3bafef8f7d (context), pc124-cao-2011-10-13-conditions/p-3f85f47c66c24b91a7a0b6b2 (context), pc124-cao-2011-10-13-conditions/p-7c4296cc60e5c5d07cb8d749 (cited), pc124-cao-2011-10-13-conditions/p-277fe6d490c8b20243106362 (context), pc124-cao-2011-10-13-conditions/p-63d566f513e3286a09301489 (context), pc124-cao-2011-10-13-conditions/p-fc77b9ad1279c86dde911ccf (cited), pc124-cao-2011-10-13-conditions/p-d1e2aa396eeac74dfa6d3d23 (context), pc124-cao-2011-10-13-conditions/p-d46be5e39404138ca48880dd (cited), pc124-cao-2011-10-13-conditions/p-67c3598c414a0f595ec91698 (context), fps-employment-posting-sheet-pc124-en/p-7dea1eff90987b8f87f8804f (context), fps-employment-posting-sheet-pc124-en/p-f2ad57b0bf83df9a11db3621 (cited), fps-employment-posting-sheet-pc124-en/p-ab2d696b6c32661e6a9302ee (context), fps-employment-posting-sheet-pc124-en/p-580b3607063b82a16b0b9547 (context), fps-employment-posting-sheet-pc124-en/p-d462fa77aca15a4ce58f3444 (cited), fps-employment-posting-sheet-pc124-en/p-ebd8c5efc7ba1245654f3f0d (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-2014-06-12-board-lodging/p-cf93a8d426df4a629ab9b45f (context), pc124-cao-2014-06-12-board-lodging/p-698215664c3a50b2aa2e7747 (cited), pc124-cao-2014-06-12-travel-costs/p-e2915084e2999628771dc720 (context), pc124-cao-2014-06-12-travel-costs/p-898cb4f327f3aeec17cd45a1 (cited), pc124-cao-2014-06-12-travel-costs/p-cb953e0223bae1ca12747afc (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-33a8a433b17da8ccb8efe4e3 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-b43fada2203d1ffa2198c653 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-f28ab27064dec2a14d508d13 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-b5a540f7fc67f963490559fc (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c08e612312e2041214b4815 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09","kind":"financial","title":"PC 124 special-works wage supplements (2011 agreement 106851, Art. 22-24, from 1 January 2011; same wording as arts. 2-4 of agreement 123049/CO/124 from 1 July 2014): tunnels, rock work, spires, chimney repairs, church cocks, cooling towers, gutters; not compensation for danger","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-dbdbf67a4dc461a13f79b000","quote":"ming, is gewaarborgd 10 du Travail 10"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-dbdbf67a4dc461a13f79b000","quote":"Het werk aan de topmachine 15 Travail à la toupie 15"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-dbdbf67a4dc461a13f79b000","quote":"Bouwen en herstellen van torenspitsen 25 Construction et réparation de flèches de tours 25"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-5e7c493c57440a8a6299238d","quote":"m hoogte in de ruimte 25 partir de 15 mètres de vide 25"},{"id":"e5","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"Herstellingen van fabrieksschoorstenen 50 Réparations de cheminées d'usine 50"},{"id":"e6","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"Pose, enlèvement et entretien de coqs d'église .. 100"},{"id":"e7","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"lend raam 100 lettes 100"},{"id":"e8","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"- werken op een hoogte van 25 tot 40 m 10 - travaux à hauteur de 25 à 40 mètres 10"},{"id":"e9","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"- werken op een hoogte van 80 m en hoger 40 - travaux à hauteur de 80 mètres et plus 40"},{"id":"e10","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"Alleen voor stukadoorswerk: werken aan dakgoten, Pour le métier de plafonnage seulement: travail aux"},{"id":"e11","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"Werken in de dakgoten zijn uitgesloten. Les travaux exécutés dans les corniches sont exclus."},{"id":"e12","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"den op het regelingsloon en hoeven slechts uitbe- le salaire conventionnel et ne doivent être payés"},{"id":"e13","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"die aan deze werken besteed worden. vaux."},{"id":"e14","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"bijslagen niet leiden tot een totaal bedrag dat 50%"},{"id":"e15","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"sible entre les travaux énumérés dans un même arti-"},{"id":"e16","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-fc77b9ad1279c86dde911ccf","quote":"De in dit artikel bedoelde loonbijslagen zijn dus niet Les suppléments de salaires prévus au présent arti-"},{"id":"e17","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-fc77b9ad1279c86dde911ccf","quote":"bestemd tot compenseren van het gevaar dat even- cle ne sont pas destinés à compenser le danger qu'il"},{"id":"e18","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-260fefe7b37975f05dfcb867","quote":"rekenen hebben met spanningen of emoties verbon- tes ou des émotions résultant de circonstances sor-"},{"id":"e19","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"op hangladders, hangende loopplanken, hangbrug- corniches, sur échelles, passerelles, ponts et écha-"},{"id":"e20","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"Voor de schilders: het werk aan dakgoten met behulp Pour les peintres: le travail aux corniches à l'aide"},{"id":"e21","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"bij genoemde dakgoot zich ten minste 15 m boven de dite corniche se trouvant à minimum 15 mètres du"},{"id":"e22","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"Voor de loodgieters-zinkbewerkers alleen: werken Pour les plombiers-zingueurs seulement: travaux aux"},{"id":"e23","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"aan dakgoten in de ruimte en meer dan 15 m hoog corniches au-dessus du vide et à plus de 15 mètres"},{"id":"e24","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d46be5e39404138ca48880dd","quote":"Artikel 35. Deze CAO treedt in werking op 1 januari"},{"id":"e25","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f2ad57b0bf83df9a11db3621","quote":"CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)"},{"id":"e26","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f2ad57b0bf83df9a11db3621","quote":"2.2.7.4 Wage allowances for special work"},{"id":"e27","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period"},{"id":"e28","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"Moreover, merging of the wage allowances may not lead to a total amount that exceeds 50% of the"},{"id":"e29","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124)."},{"id":"e30","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"en vervangt de hoofdstukken 3, 4 en 9 van de CAO"},{"id":"e31","sourceId":"pc124-cao-2014-06-12-board-lodging","passageId":"p-698215664c3a50b2aa2e7747","quote":"en vervangt de hoofdstukken 11, 14, 16 en 17 van de"},{"id":"e32","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"2014 en vervangt hoofdstuk 15 van de CAO van 13"},{"id":"e33","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e34","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e35","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e36","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e37","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e38","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e39","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e40","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e41","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e42","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Travaux en galeries : travaux de percement jusqu’à l’achèvement des Werken in galerijen: doorboringswerken tot bij de voltooiing van de"},{"id":"e43","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Travail ........................................................................................................... 10 ming, is gewaarborgd ................................................................................ 10"},{"id":"e44","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Préposés aux machines enripant des roches lorsque le travail doit être Bedienaars van rots-ripmachines als het werk in moeilijke omstan-"},{"id":"e45","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"d’exécution dangereuses) .......................................................................... 10 werkomstandigheden) ............................................................................... 10"},{"id":"e46","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"Travail à la toupie ................................................................................... 15 Het werk aan de topmachine ............................................................... 15"},{"id":"e47","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"Construction et réparation de flèches de tours ................................. 25 Bouwen en herstellen van torenspitsen .............................................. 25"},{"id":"e48","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Travaux effectués par les ″peigneurs de rochers″ à partir de 15 mètres Werken uitgevoerd door de ″rotskammers″ vanaf 15 meter hoogte in"},{"id":"e49","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"de vide .......................................................................................................... 25 de ruimte ...................................................................................................... 25"},{"id":"e50","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Réparations de cheminées d’usine ...................................................... 50 Herstellingen van fabrieksschoorstenen ............................................. 50"},{"id":"e51","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"est la réparation de cheminées d’usine, à l’exclusion de ceux travaillant zijn in het herstellen van fabrieksschoorstenen met uitzondering van"},{"id":"e52","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"au sol. hen die op de grond tewerkgesteld zijn."},{"id":"e53","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Pose, enlèvement et entretien de coqs d’église ............................... 100 Plaatsen, wegnemen en onderhouden van torenhanen ............... 100"},{"id":"e54","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Pose et réparations de couvertures sur châssis à molettes ........... 100 Plaatsen en herstellingen van dakbekledingen op rollend"},{"id":"e55","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"raam ........................................................................................................... 100"},{"id":"e56","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Construction de réfrigérants en béton monolithe : Bouwen van koeltorens in monolietbeton :"},{"id":"e57","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10"},{"id":"e58","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40"},{"id":"e59","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour le métier de plafonnage seulement : travail aux corniches, sur Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders,"},{"id":"e60","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"échelles, passerelles, ponts et échafaudages suspendus ...................... 10 hangende loopplanken, hangbruggen en hangsteigers ....................... 10"},{"id":"e61","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour les peintres : le travail aux corniches à l’aide de l’échelle à Voor de schilders : het werk aan dakgoten met behulp van de"},{"id":"e62","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"crochet dite ″échelle à corniche″, la dite corniche se trouvant à haakladders, ″dakgootladder″ genaamd waarbij genoemde dakgoot"},{"id":"e63","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"minimum 15 mètres du sol ....................................................................... 10 zich ten minste 15 meter boven de grond bevindt .............................. 10"},{"id":"e64","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour les plombiers-zingueurs seulement : travaux aux corniches Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in"},{"id":"e65","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"au-dessus du vide et à plus de 15 mètres de hauteur pour autant de ruimte en meer dan 15 meter hoog voorzover de arbeiders zich"},{"id":"e66","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"que les ouvriers se trouvent sur des échelles suspendues, bevinden op hangladders, hangende loopplanken, hangbruggen of"},{"id":"e67","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"des passerelles suspendues, des ponts suspendus ou des échafaudages hangsteigers ................................................................................................. 10"},{"id":"e68","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"Les travaux exécutés dans les corniches sont exclus. Werken in de dakgoten zijn uitgesloten."},{"id":"e69","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e70","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e71","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 blue-collar workers performing the special works listed in Art. 22 of the 2011 working-conditions agreement (art. 2 of agreement 123049/CO/124 from 1 July 2014, same wording).","evidenceIds":["e1","e2"]},"action":{"text":"Under Art. 22 of the 2011 agreement and, from 1 July 2014, art. 2 of agreement 123049/CO/124 (same wording), are entitled, for the hours spent on those works, to a supplement calculated on the conventional wage, including: tunnel boring until provisional lighting, ventilation and safety are in place 10%; rock-ripping machines in difficult conditions 10%; spindle moulder (toupie) 15%; building and repairing spires 25%; 'rock combers' from 15 m above a void 25%; repairs of factory chimneys by specialised workers 50%; placing, removing and maintaining church cocks 100%; roofs on rolling frames 100%; monolithic concrete cooling towers 10% (25-40 m) up to 40% (80 m and more); and three separate 10% gutter rows: plasterers only, work at gutters on suspended ladders, walkways, bridges and scaffolds (no height stated); painters, work at gutters using the hook ladder called 'gutter ladder' where the gutter is at least 15 m above the ground; plumbers-zinc workers only, work at gutters above the void and more than 15 m high where the workers are on suspended ladders, walkways, bridges or scaffolds.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e12","e13","e19","e20","e21","e22","e23","e42","e43","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53","e54","e55","e56","e57","e58","e59","e60","e61","e62","e63","e64","e65","e66","e67"]},"conditions":[{"text":"Art. 22 states that the employer remains responsible for safety at work and that these supplements are not intended to compensate any danger in performing the work; they are paid because the workers face strain or emotions arising from out-of-the-ordinary circumstances. Art. 2 of agreement 123049/CO/124 keeps these sentences from 1 July 2014 (quoted in lk-ee114bef-2619-46df-b06d-c72364bead7c).","evidenceIds":["e16","e17","e18"]},{"text":"Paid only to workers working at the stated heights and only for the hours spent on those works. Same rule in art. 2 of agreement 123049/CO/124 from 1 July 2014 (quoted in lk-ee114bef-2619-46df-b06d-c72364bead7c).","evidenceIds":["e12","e13"]},{"text":"Supplements of Art. 22 and Art. 23 may be cumulated in some cases, but not between works listed in the same article, and the total may not exceed 50% of the normal wage (Art. 24). From 1 July 2014 the same rule is art. 4 of agreement 123049/CO/124 for the supplements of its arts. 2 and 3 (quoted, with the reading of 'same article', in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031).","evidenceIds":["e14","e15"]}],"exceptions":[{"text":"Work inside the gutters is excluded from the gutter supplements; the supplements for erecting and dismantling scaffolding more than 15 m above the void and for work on gutters from suspended ladders do not apply to work done by roofers. Both sentences are repeated in art. 2 of agreement 123049/CO/124 from 1 July 2014 (the roofer exclusion is quoted in lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490).","evidenceIds":["e11","e68"]}],"timing":[{"text":"Art. 22-24 of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its arts. 2 to 4 repeat the rule with the same wording, works and percentages. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. The FOD WASO posting sheet (guidance) attributes the same supplements and the 50% cap to that agreement. The other archived 12 June 2014 agreements replace, from 1 July 2014, chapters 2, 5, 6, 7 and 8 (wage scales), 3, 4 and 9 (worker categories), 11, 14, 16 and 17 (various working conditions) and 15 (travel costs) of the 2011 agreement; chapter 10 is replaced by agreement 123049. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e70","e69","e71"]}],"quantities":[{"text":"Percentages between 10% and 100% depending on the work; cumulation cap 50% of the normal wage.","evidenceIds":["e1","e2","e3","e6","e14"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. Chapter 10 (Art. 22-24) was replaced from 1 July 2014 by art. 8 of agreement 123049/CO/124 of 12 June 2014, whose arts. 2-4 repeat it with the same wording (see timing and the LR5 improvement of 2026-12-11, third).","[Last sentence stale, corrected by the LR5 improvement of 2026-12-11 (re-review): the cumulation rule (2011 Art. 24; art. 4 of agreement 123049/CO/124) is recorded in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031; text kept for history.] Supplements for trenches, demolition of unstable buildings, refineries and nuclear hot zones, factory chimney construction, high-rise shell work and scaffolding are in existing proposition lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490 (2011 decree text) and are not repeated. The list is summarised: the source contains further rows (e.g. spire coverings, dome roofing) and exact row conditions must be read in the source before use. Art. 24 (p-7c4296cc60e5c5d07cb8d749) is outside the assigned packages and cited as context; it was not found in any existing proposition.","LR5 improvement 2026-12-11: title and actor no longer call these 'dangerous-work' supplements, since Art. 22 states that they do not compensate danger (purpose added as a condition); the merged gutter row split into the three Art. 22 rows (plasterers, painters, plumbers-zinc workers) with their own conditions.","[Currency question settled by the LR5 improvement of 2026-12-11 (agreement 123049/CO/124 and its binding royal decree now archived and read); text kept for history.] LR5 improvement 2026-12-11: currency. The FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026) attributes the wage allowances for special work, including this list (its art. 2) and the 50% cumulation cap (its art. 4), to the 'CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)', which it says comes into effect on 1 July 2014 (passages p-f2ad57b0bf83df9a11db3621, p-ab2d696b6c32661e6a9302ee and p-d462fa77aca15a4ce58f3444). That agreement and its binding royal decree are not archived and were not read. Whether agreement 123049 replaced chapter 10 of the 2011 agreement from 1 July 2014, and with what wording, is therefore unknown, and so is whether the 2011 text stated here is the version in force. The sheet's English list shows the same rows read here (e.g. passage p-3efeb48d26eea251dd724289), but guidance does not establish the binding wording. Same limitation as companion lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11. The church-cock row now reads 'placing, removing and maintaining' as in the source (e6).","[Currency question settled by the LR5 improvement of 2026-12-11 (agreement 123049/CO/124 and its binding royal decree now archived and read); text kept for history.] LR5 improvement 2026-12-11 (second): the title and the first condition rest on the 2011 wording of Art. 22, which says the supplements are not intended to compensate danger: 'De in dit artikel bedoelde loonbijslagen zijn dus niet' / 'bestemd tot compenseren van het gevaar dat even-' (e16, e17, passage p-fc77b9ad1279c86dde911ccf). The posting sheet's summary of agreement 123049 (Art. 2, passage p-ab2d696b6c32661e6a9302ee; guidance, not law) keeps only the justification 'since the blue collar workers are confronted to tensions or emotions' and does not reproduce that sentence. Whether the sentence is in the wording in force depends on the unread agreement 123049 (currency limitation above) and stays unknown; re-read its Art. 2 when it is archived.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","[Currency question settled by the LR5 improvement of 2026-12-11 (agreement 123049/CO/124 and its binding royal decree now archived and read); text kept for history.] LR5 improvement 2026-12-11: currency made explicit. Title, actor and action are now framed as the 2011 text; a timing entry, legalValidity (entry into force 1 January 2011 known, application until unknown), coverage of dependencies (UNKNOWN) and an unresolved reference to the missing agreement 123049/CO/124 and its binding royal decree record that the wording in force from 1 July 2014 is unknown. The sheet passages are now cited as evidence (guidance, not law). The replacement clauses of the four archived 12 June 2014 agreements (pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6, pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc, pc124-cao-2014-06-12-board-lodging p-698215664c3a50b2aa2e7747, pc124-cao-2014-06-12-travel-costs p-898cb4f327f3aeec17cd45a1) were checked: together they replace chapters 2-9, 11 and 14-17 of the 2011 agreement, not chapter 10; this is cited in the timing entry but does not settle currency. The source itself is still missing: the record must not be used as the current rate list, and Flie must not compute these supplements as validated amounts.","LR5 improvement 2026-12-11 (third): currency settled from the archived binding text. The royal decree of 10 April 2015 (pc124-wage-supplements-cao-binding-2015-04-10, Belgian Official Gazette of 6 May 2015, second edition, pp. 24699-24703) makes agreement 123049/CO/124 of 12 June 2014 generally binding and reproduces it; its art. 8 puts it in force on 1 July 2014 for an indefinite period and replaces chapters X, XII and XIII of the 2011 agreement. Its arts. 2-4 repeat Art. 22-24 of the 2011 agreement word for word apart from the article numbers and OCR (compared with the Gazette annex and the deposited text pc124-cao-2014-06-12-wage-supplements), including every row and condition recorded here and the sentence that the supplements do not compensate danger, so the 2011 text is history until 30 June 2014 and the same rule applies from 1 July 2014. The 2014 rows recorded here were added as quotations; the 2014 wording of the general rules (time only, conventional wage, purpose) is quoted in lk-ee114bef-2619-46df-b06d-c72364bead7c, that of the cumulation rule in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031 and that of the trench, demolition, refinery, chimney-building, shell-work, scaffolding and roofer rows in lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, and they are not repeated here. legalValidity.applicationUntil is now OPEN_ENDED, coverage.dependencies records the check, and the unresolved reference to the missing agreement was removed because the source is archived. The effective date under art. 32 of the Act of 5 December 1968 is this reader's application (publication 6 May 2015). No later amendment of agreement 123049 was found in the archive. The record is still research: Flie must not compute these supplements as validated amounts.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e24","e70","e69","e71","e40","e41"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is arts. 2 to 4 of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"coverage":{"dependencies":{"status":"PARTIAL","justification":"Agreement 123049/CO/124 and its binding royal decree of 10 April 2015 (Gazette of 6 May 2015) were read: arts. 2-4 repeat Art. 22-24 and art. 8 replaces chapter X from 1 July 2014. Amendments of agreement 123049 outside the archive were not searched.","passageIds":["p-aad22f4b428cc007967513b0","p-29b88c4a09599f34b1290995","p-d7fb04535dfe3b853a1fb17b","p-6c0f9d22cc19a38477e939f5","p-0bdd4ed71d11f396d4bbc92d"]}},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as arts. 2 to 4 of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-d8834d9f-1065-4251-bc28-88b037e5f2a0

- inputSha256: `0357cd21312fef69fdabd0552d6ce56bbf874c4be60ebd248a5af7a382531fc2`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-176325024dd1390703c07732 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-54b25dbd55c9d19a80c164ce (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b510aee7af0fca0ca9be736f (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (context), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-66cde40cb009c8bfec8c7e1c (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-17104f53c206fbaf2713a53e (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-22999a4469bac289f2390aff (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ad5c41d5de691f84b0cb7a60 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-0da39344a29de0f7ba4b84e5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d8834d9f-1065-4251-bc28-88b037e5f2a0","kind":"threshold","title":"PC 124 category IV wage for operators of listed machines of at least 50 hp (2011 wording, art. 10; continued from 1 July 2014 as art. 9 of 123570/CO/124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-54b25dbd55c9d19a80c164ce","quote":"Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid kennelijk hoger ligt dan die van de arbeiders van categorie III."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-54b25dbd55c9d19a80c164ce","quote":"De arbeiders die de onderstaande machines besturen, dienen evenwel, wanneer de machines een vermogen ontwikkelen van minstens 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij minstens twee jaar praktijk hebben"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-54b25dbd55c9d19a80c164ce","quote":"- torenkranen met een minimumcapaciteit van 50 ton/meter;"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-54b25dbd55c9d19a80c164ce","quote":"- hydraulische bediende lepelexcavatoren en graafmachines, op rupsbanden of op vrachtwagen gemonteerd;"},{"id":"e5","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e6","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"50 PK, het loon van de arbeider van categorie IV te krijgen, als zij"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e13","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e14","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-17104f53c206fbaf2713a53e","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849"},{"id":"e15","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-13d771029f473ad6c454af37","quote":"onder het nummer 155214/CO/124)"},{"id":"e16","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e17","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."},{"id":"e18","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-54b25dbd55c9d19a80c164ce","quote":"a) in de ruwbouwondernemingen kan het aantal arbeiders van de categorie IV de verhouding van"},{"id":"e19","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b510aee7af0fca0ca9be736f","quote":"b) in de dakbedekkingsondernemingen kan het aantal arbeiders van de categorie IV de verhouding van"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"a) in de ruwbouwondernemingen kan het aantal arbeiders van de"}],"actor":{"text":"PC 124 workers operating the civil-engineering machines listed in art. 10 (2011 numbering). The machine-operator sentence is placed inside point a) of art. 10 (structural-work companies, 'ruwbouwondernemingen'), before point b) (roofing companies); the 2014 text (art. 9) keeps the same placement. Whether the 50 hp rule also applies to operators in other PC 124 undertakings is not settled by the text.","evidenceIds":["e2","e18","e19","e20"]},"action":{"text":"Must receive the category IV wage when the machine develops at least 50 hp and they have at least two years' practice (one year after successfully completing courses at a centre for civil-engineering machine operators recognised by the construction training fund). The text grants this 'evenwel' (nevertheless): it does not depend on the general category IV criterion of skill clearly higher than category III.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The machine develops at least 50 hp and the operator has at least two years' practice (reduced to one year after successful recognised training).","evidenceIds":["e2"]},{"text":"The machine is one of those listed in art. 10; the list includes, among others, tower cranes of at least 50 tonne-metres and hydraulic excavators on tracks or trucks.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Historical: this 2011 text was replaced from 1 July 2014. Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014. In that decree, art. 9 of the binding text keeps the category IV wage for operators of the listed machines of at least 50 hp.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]},{"text":"The amendment of 30 September 2019 to the worker-categories agreement (155214/CO/124), in force 1 September 2019, was made generally binding by the royal decree of 6 March 2020 (Belgian Official Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5 (category I A), so it leaves art. 9 (category IV wage for operators of the listed machines of at least 50 hp) unchanged.","evidenceIds":["e13","e14","e15","e16","e17"]}],"quantities":[{"text":"At least 50 hp; at least two years' practice; tower cranes at least 50 t/m.","evidenceIds":["e2","e3"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Historical wording: chapters 3, 4 and 9 of this agreement (arts. 5 to 13, 20 and 21) were replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on worker categories (123570/CO/124, art. 15), generally binding by the royal decree of 10 April 2015 (see timing). The current text is art. 9 of that agreement: lk-97bd6450-8ae7-420f-bd35-e9bff2754e74. Do not use this record as the current rule.","The machine list continues beyond the assigned passage; read the full Art. 10.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Binding status (consolidated from the second-reader notes of 8, 9 and 10 December 2026, whose open points were later settled): the royal decrees binding 123570/CO/124 (10 April 2015, Gazette of 29 April 2015, pc124-worker-categories-cao-binding-2015-04-10) and its amendments of 30 September 2019 (155214: 6 March 2020, Gazette of 13 May 2020, pc124-cao-binding-2020-03-06-worker-categories-155214), 9 January 2020 (157427: 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and 20 January 2022 (172483: 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived and were read. The amendments change only arts. 5 and 6 and add art. 11bis; none touches art. 9. The amendment 155214 only adds to art. 5 (category I A) workers hired after an individual vocational training (lk-8c17c6ec-6ecd-452f-be3b-7c299b071967). The effective dates (1 July 2014; 1 September 2019) are applications of art. 32 of the Act of 5 December 1968, confirmed in the review of 2026-12-10. Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the general category IV criterion (skill clearly higher than category III, e1) was listed as a condition alongside the machine rule, which made it a cumulative prerequisite; the text gives operators of the listed machines of at least 50 hp the category IV wage 'evenwel' (nevertheless), so it was removed from the conditions and the action now states the machine entitlement on its own. The title now marks the 2011 wording and where the rule sits now. The superseded limitation lines of 8 and 9 December 2026 ('very likely amended or replaced', 'binding decree not verified', 'no royal decree ... is archived') and the 2026-12-09/10 follow-ups were consolidated into the binding-status line above; their history stays in the second-opinion reports and in git.","LR5 improvement 2026-12-11: the actor stated the 50 hp rule for all PC 124 machine operators; in both the 2011 art. 10 and the 2014 art. 9 the sentence sits inside point a) on structural-work companies, before point b). The actor now states this placement, quoted, and that the text does not settle whether the rule is limited to structural-work companies. The current record lk-97bd6450-8ae7-420f-bd35-e9bff2754e74 is outside this package and was not changed.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-e6c17041-c675-454d-a202-c4d5122f36b8

- inputSha256: `27f72adedf359a2de7d544ef983dd174cac19072072e2d7d411b6b6bfdf58eb8`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-57a3981b8a3fa0ab127feb5b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f873fcda1d69ae500b49e940 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-176325024dd1390703c07732 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b9e32635c48d9dbfaa44adcd (context), pc124-worker-categories-cao-binding-2015-04-10/p-7f1d17a2c7c0ae515dcf59c8 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-f0d4151a0fc2f7ae704f606d (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-17104f53c206fbaf2713a53e (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-22999a4469bac289f2390aff (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ad5c41d5de691f84b0cb7a60 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-54b25dbd55c9d19a80c164ce (context), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6c17041-c675-454d-a202-c4d5122f36b8","kind":"definition","title":"PC 124 wage category II A: three alternative routes (2011 wording, art. 8; continued from 1 July 2014 as art. 7 of 123570/CO/124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f873fcda1d69ae500b49e940","quote":"Tot de categorie II A behoren de arbeiders bedoeld in artikel 7 die naar het oordeel van de werkgever blijk geven van een meer dan gemiddelde bekwaamheid."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f873fcda1d69ae500b49e940","quote":"worden de arbeiders zoals bedoeld in artikel 7 beschouwd als arbeiders van de categorie II A."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f873fcda1d69ae500b49e940","quote":"De chauffeurs van bedrijfsvoertuigen met een laadvermogen van minder dan 18 ton worden beschouwd als arbeiders van de categorie II A."},{"id":"e4","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e5","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e6","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"minder dan 18 ton worden beschouwd als arbeiders van de catego-"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e13","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-17104f53c206fbaf2713a53e","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849"},{"id":"e14","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-13d771029f473ad6c454af37","quote":"onder het nummer 155214/CO/124)"},{"id":"e15","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e16","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-176325024dd1390703c07732","quote":"De bestuurders van de andere vrachtvvagens worden eveneens gelijkgesteld met arbeiders van de categorie III als zij tenminste 3 jaren ervaring hebben."},{"id":"e18","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"De bestuurders van de andere vrachtwagens worden"},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"eveneens gelijkgesteld met arbeiders van de categorie III als zij ten"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."}],"actor":{"text":"PC 124 blue-collar workers of category II (art. 7, 2011 numbering) and drivers of commercial vehicles with a load capacity under 18 tonnes.","evidenceIds":["e1","e3"]},"action":{"text":"Are classified in category II A by any one of three alternative routes (any one suffices; they are not cumulative): (a) category II workers who, in the employer's judgement, show above-average skill; (b) category II workers in marble-working undertakings and undertakings cutting white and blue stone, treated as category II A without that judgement; (c) drivers of commercial vehicles with a load capacity under 18 tonnes, treated as category II A.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Route (c) is limited by the next article (2011 art. 9, last paragraph; art. 8 of the 2014 worker-categories agreement 123570/CO/124 as made binding by the royal decree of 10 April 2015): drivers of the other lorries ('andere vrachtwagens', that is lorries below the 18 tonnes payload that art. 9 assimilates to category III) are also assimilated to category III workers when they have at least 3 years' experience. A lorry driver under 18 tonnes is therefore category II A only until reaching 3 years' experience. The same rule is recorded in lk-ef249b10-115b-424c-9502-a48d47669865 and lk-849c8580-7c9d-4845-a986-e24a5e657d3e. Whether every commercial vehicle ('bedrijfsvoertuig') under 18 tonnes, such as a van, is a lorry ('vrachtwagen') in this sense is not settled by the text.","evidenceIds":["e17","e18","e19","e20"]}],"timing":[{"text":"Historical: this 2011 text was replaced from 1 July 2014. Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014. In that decree, art. 7 of the binding text keeps drivers under 18 tonnes payload in category II A.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11"]},{"text":"The amendment of 30 September 2019 to the worker-categories agreement (155214/CO/124), in force 1 September 2019, was made generally binding by the royal decree of 6 March 2020 (Belgian Official Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5 (category I A), so it leaves art. 7 (category II A, including drivers under 18 tonnes payload) unchanged.","evidenceIds":["e12","e13","e14","e15","e16"]}],"quantities":[{"text":"Load capacity under 18 tonnes.","evidenceIds":["e3"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Historical wording: chapters 3, 4 and 9 of this agreement (arts. 5 to 13, 20 and 21) were replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on worker categories (123570/CO/124, art. 15), generally binding by the royal decree of 10 April 2015 (see timing). Its art. 7 repeats the three routes, referring to art. 6 instead of art. 7 for category II (e9 for the drivers' route): lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30 and lk-97bd6450-8ae7-420f-bd35-e9bff2754e74. Do not use this record as the current rule.","Later classification reforms (PC 124 function classification) were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapters 3, 4 and 9 of this agreement (arts. 5 to 13, 20 and 21) were replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on worker categories (pc124-cao-2014-06-12-worker-categories, 123570/CO/124, art. 15; deposited text, binding decree not verified, later amended by pc124-cao-2019-09-30-worker-categories-amendment). This proposition therefore records the 2011 wording as history; whether the replacing text repeats the rule was not compared in this check. [Superseded on the binding status: the binding royal decree of 10 April 2015 is archived and was read; see the update of 2026-12-09.]","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current text is art. 7 of the PC 124 worker-categories agreement of 12 June 2014 (category II workers of above-average ability in the employer's judgement; category II workers in marble and stone-cutting firms; drivers under 18 tonnes payload): lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30 (posting-sheet guidance; on 9 December 2026 compared with art. 7 of the deposited text, which reads the same) and lk-97bd6450-8ae7-420f-bd35-e9bff2754e74 (drivers); asbestos workers' route to II A under the 2022 amendment in lk-69851fdc-ced9-456e-86f0-5c1685dc143d and lk-123d339b-82fa-437d-aedb-84ce656e4e37. No royal decree making the worker-categories agreement of 12 June 2014 (123570/CO/124) or its amendments of 30 September 2019, 9 January 2020 and 20 January 2022 generally binding is archived; the FPS Employment posting sheet (guidance; for 123570 also the minimum-wage database) gives royal decrees of 10 April 2015, 6 March 2020, 22 June 2020 and 14 October 2022, not verified from the decrees. The amendments change only arts. 5 and 6 and add art. 11bis. [Superseded on the binding status: all royal decrees binding 123570 and its three amendments are now archived and were read; see the update of 2026-12-09 and the follow-up of 2026-12-10.]","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the point left open above: the statements in the earlier lines that the binding decree was 'not verified' and that 'no royal decree making the worker-categories agreement of 12 June 2014 (123570/CO/124) or its amendments ... is archived' are superseded for 123570, 157427 and 172483. A timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added; art. 7 of the binding text keeps drivers under 18 tonnes payload in category II A, so the rule recorded here continued in generally binding form after 1 July 2014. The effective date is this reader's application of art. 32 to the dates in the decree, for the reviewer to confirm. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. [Corrected 2026-12-10: the royal decree binding 155214 is now archived; see the follow-up of 2026-12-10.] Amendments after 2022 were not searched for.","Follow-up 2026-12-10: the royal decree of 6 March 2020 making the worker-categories amendment of 30 September 2019 (155214/CO/124) generally binding is now archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020, pages 33849 and 33850) and was read, which settles the last point left open above; a timing entry quoting it was added. The amendment only adds to art. 5 (category I A) workers hired after an individual vocational training (IBO, FPIe, PFI): at least the category II wage after 6 months and category II A within 24 months at the same employer (recorded in lk-8c17c6ec-6ecd-452f-be3b-7c299b071967; the indent was replaced by the amendment of 9 January 2020, binding decree of 22 June 2020). It does not touch art. 7. It does add a second route into category II A for those trainees (within 24 months); the amendment of 20 January 2022 (172483, binding decree of 14 October 2022) adds another for asbestos workers with the personal certificate (lk-69851fdc-ced9-456e-86f0-5c1685dc143d); neither changes the category II A wording recorded here. All royal decrees binding 123570 and its three amendments (10 April 2015, 6 March 2020, 22 June 2020, 14 October 2022) are now archived; by art. 32 of the Act of 5 December 1968 the 2019 amendment binds from 1 September 2019, less than a year before its Gazette publication (this reader's application, for the reviewer to confirm).","LR5 improvement 2026-12-11: the three alternative routes into category II A (employer's judgement of above-average skill; category II workers in marble and stone-cutting firms; drivers of commercial vehicles under 18 tonnes) were recorded as the action plus two conditions, which the record format reads as cumulative prerequisites; they are now stated as alternatives in the action and the conditions are empty. The actor was limited to category II workers, which does not hold for the drivers' route (art. 8, third paragraph, has no reference to art. 7); it now names both. The title marks the 2011 wording and numbering. Later routes into II A added by amendments (trainees after IBO/FPIe/PFI, asbestos workers) are noted in the follow-up of 2026-12-10 and are not part of this record.","LR5 improvement 2026-12-11: both initial reviewers found that route (c) (drivers under 18 tonnes in category II A) was stated without its counter-rule. 2011 art. 9, last paragraph, and art. 8 of the binding 2014 text assimilate drivers of the other lorries to category III once they have at least 3 years' experience; this was added as an exception quoting both texts, with cross-references to lk-ef249b10 and lk-849c8580, and the open point whether 'bedrijfsvoertuig' is wider than 'vrachtwagen'. The 2026-12-08 and 2026-12-09 lines that call the binding decree unverified or unarchived are now marked superseded in place.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-e9100432-4505-45e0-8f68-dbe1270807b8

- inputSha256: `6a868bfbc7624f296f3dd7973a3cca80ea62a1cb0f9e28aea73b8ee7b981fa52`
- dependencyDigests: `{"lk-69851fdc-ced9-456e-86f0-5c1685dc143d": "c324198a311bf28190c5a113cde97ec0c30dddf0c0e001006edb8518d409e392"}`
- passages: fps-employment-posting-sheet-pc124-en/p-1d5b285dd64e15ecd5b38c1c (context), fps-employment-posting-sheet-pc124-en/p-d2868f06c25eb3f900be961d (cited), fps-employment-posting-sheet-pc124-en/p-f713545b5b1871805a26fa26 (context), pc124-cao-2022-01-20-worker-categories-amendment/p-5d3c72d6230f9f5f9e269a01 (context), pc124-cao-2022-01-20-worker-categories-amendment/p-9275227a0b851ddee03343ee (cited), pc124-cao-2022-01-20-worker-categories-amendment/p-30efff3526f54986a3bf4401 (cited), pc124-cao-2022-01-20-worker-categories-amendment/p-6d62e17a1c752ed7f0b250e7 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-6ea26f519e1685aa3a5966e0 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-24216094460bde8cffb9b40e (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-f55e6a8b622e2d2ada6db90b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9100432-4505-45e0-8f68-dbe1270807b8","kind":"definition","title":"PC 124 worker categories (agreement 123570, art. 11bis, added by agreement 172483): the provisions on the division into categories of workers engaged in the demolition and/or removal of asbestos or asbestos-containing materials also apply to workers engaged in the processing and removal of weakly-bound asbestos waste, from 1 December 2021","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d2868f06c25eb3f900be961d","quote":"Art.11bis. The provisions concerning the division into categories for workers engaged in the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d2868f06c25eb3f900be961d","quote":"engaged in the processing and removal of weakly-bound asbestos waste."},{"id":"e3","sourceId":"pc124-cao-2022-01-20-worker-categories-amendment","passageId":"p-9275227a0b851ddee03343ee","quote":"précitée est complété avec un article 11 bis rédigé"},{"id":"e4","sourceId":"pc124-cao-2022-01-20-worker-categories-amendment","passageId":"p-9275227a0b851ddee03343ee","quote":"verwerking en het afvoeren van zwak gebonden"},{"id":"e5","sourceId":"pc124-cao-2022-01-20-worker-categories-amendment","passageId":"p-30efff3526f54986a3bf4401","quote":"1 december 2021. 1er décembre 2021."},{"id":"e6","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"Art. 11bis. De bepalingen over de indeling in categorieën wat betreft"},{"id":"e7","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e8","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-24216094460bde8cffb9b40e","quote":"9 mei 2022 onder het nummer 172483/CO/124)"},{"id":"e10","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employer of PC 124 manual workers active in the processing and removal of weakly-bound asbestos waste.","evidenceIds":["e3","e4"]},"action":{"text":"Classifies those workers under the category provisions that apply to workers engaged in the demolition and/or removal of asbestos or asbestos-containing materials (art. 11bis, added to chapter 2 of 123570 by art. 4 of agreement 172483 of 20 January 2022).","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"The extension relies on the asbestos categorisation of agreement 123570 (see lk-69851fdc-ced9-456e-86f0-5c1685dc143d); that categorisation is not described here.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Art. 11bis applies from 1 December 2021, the date on which agreement 172483 enters into force (its art. 5).","evidenceIds":["e3","e5","e10"]},{"text":"Binding force: agreement 172483/CO/124 was made generally binding by the royal decree of 14 October 2022 (Gazette of 22 December 2022), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 172483 starts on 1 December 2021, more than a year before 22 December 2022, so art. 11bis binds generally from 22 December 2021 at the earliest.","evidenceIds":["e7","e8","e9","e10","e6","e11","e12"]}],"limitations":["Split from lk-123d339b-82fa-437d-aedb-84ce656e4e37 (improvement of the review package lp-c4307d20e1e561083232f4e0). The original record held the art. 11 task list, art. 11bis and art. 12 of the PC 124 worker-categories agreement as one bundle; it stays unchanged as history and its review binds only that original.","Primary source: the agreement of 12 June 2014 on worker categories (123570/CO/124, source pc124-cao-2014-06-12-worker-categories), made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015, source pc124-worker-categories-cao-binding-2015-04-10, which reproduces the agreement as annex), and, for art. 11bis, the amending agreement 172483/CO/124 and its binding decree of 14 October 2022 (Gazette of 22 December 2022). The FPS Employment posting sheets (guidance, not law) are secondary context only.","Under art. 32 of the Act of 5 December 1968 the effective dates of general binding force are this reader's application of the Act to the dates in the decrees, for the reviewer to confirm. Amendments after 2022 were not searched for. Research proposition only: not legal advice, no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","Open point: the position of employers for 1 to 21 December 2021 is left open. Art. 26 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-a697d61c3b1144682431b98f) also makes the individual clauses of an agreement concluded in a joint committee binding on other employers and workers within its scope, unless the individual contract contains a contrary written clause, from fifteen days after the publication referred to in art. 25; that publication date was not read. The asbestos categorisation that art. 11bis extends is the asbestos indent of art. 6 (category II) as replaced by art. 3 of agreement 172483; those rules are not described here.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-123d339b-82fa-437d-aedb-84ce656e4e37","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor for the art. 11bis extension to weakly-bound asbestos waste; it has its own agreement, start date and binding decree."},{"type":"DEPENDS_ON","target":"lk-69851fdc-ced9-456e-86f0-5c1685dc143d","evidenceIds":["e3","e4"],"note":"Art. 11bis extends the asbestos categorisation of agreement 123570 (category II asbestos workers); that categorisation is the subject of the target proposition."}]}
```

## lk-ee114bef-2619-46df-b06d-c72364bead7c

- inputSha256: `52791963d4e8cc1f5db59af111b09f269aae958ad101778ccb2efe1b4f3cb231`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-90c779544b3dee3c80f784c6 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-c3ef18a6eb5e9f1dd163031b (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-e534c30dabedefad43d0c96b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-98289d18cea630c10b4f5fc9 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f2508cdd54ddf66605b8e6a5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-33a8a433b17da8ccb8efe4e3 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-b43fada2203d1ffa2198c653 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-f28ab27064dec2a14d508d13 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-6c08e612312e2041214b4815 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee114bef-2619-46df-b06d-c72364bead7c","kind":"financial","title":"PC 124 special-works wage supplements paid only for time spent, on the conventional wage (2011 art. 22; art. 2 of agreement 123049/CO/124 from 1 July 2014)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c3ef18a6eb5e9f1dd163031b","quote":"is de werkgever verantwoordelijk voor de arbeidsveiligheid."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c3ef18a6eb5e9f1dd163031b","quote":"Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd waarin de arbeiders bezig zijn met de hierna nader omschreven werken :"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-98289d18cea630c10b4f5fc9","quote":"De aangeduide percentages moeten berekend worden op het regelingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die werken op de verschillende aangeduide hoogten en voor de uren die aan deze werken besteed worden."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c3ef18a6eb5e9f1dd163031b","quote":"De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot compenseren van het gevaar"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e6","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e7","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e8","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e9","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e10","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e11","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e12","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-33a8a433b17da8ccb8efe4e3","quote":"lité d’assurer la sécurité du travail incombe à l’employeur. ver verantwoordelijk voor de arbeidsveiligheid."},{"id":"e16","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-33a8a433b17da8ccb8efe4e3","quote":"Les suppléments de salaires prévus au présent article ne sont pas De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot"},{"id":"e17","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-33a8a433b17da8ccb8efe4e3","quote":"destinés à compenser le danger qu’il y aurait à effectuer les prestations compenseren van het gevaar dat eventueel bestaat bij de uitvoering van"},{"id":"e18","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"En conséquence, ces suppléments de salaires sont uniquement dus Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd"},{"id":"e19","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"Les pourcentages indiqués doivent être calculés sur le salaire De aangeduide percentages moeten berekend worden op het rege-"},{"id":"e20","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"conventionnel et ne doivent être payés qu’aux seuls ouvriers travaillant lingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die"},{"id":"e21","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"aux diverses hauteurs citées et pour les heures consacrées à ces travaux. werken op de verschillende aangeduide hoogten en voor de uren die"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employers whose workers perform the special works listed in Art. 22 of the 2011 agreement (art. 2 of agreement 123049/CO/124 from 1 July 2014).","evidenceIds":["e2"]},"action":{"text":"Must pay the listed percentage wage supplements, calculated on the regulated (conventional) wage, only for the hours actually spent on those works. The article states that the employer remains responsible for work safety and that the supplements are not intended to compensate any danger in performing the work.","evidenceIds":["e2","e3","e1","e4","e18","e19","e20","e21","e15","e16","e17"]},"conditions":[{"text":"The height-related percentages are paid only to the workers working at the stated heights, for the hours spent on those works.","evidenceIds":["e3","e19","e20","e21"]}],"timing":[{"text":"Art. 22 of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its art. 2 repeats the rule with the same wording. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e23","e22","e24"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter X (arts. 22-24) was replaced from 1 July 2014 by art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), whose art. 2 repeats these sentences with the same wording (see timing).","Requires hour-level recording of time per task type to compute; this proposition does not authorise automatic payroll calculation.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: currency settled from the archived binding text: art. 2 of agreement 123049/CO/124, generally binding by the royal decree of 10 April 2015 (Gazette of 6 May 2015, second edition), repeats from 1 July 2014 the employer's responsibility for safety, the statement that the supplements do not compensate danger, the time-only rule and the calculation on the conventional wage ('regelingsloon') for the hours spent at the stated heights; quoted and dated by a timing entry and legalValidity. The safety and no-danger-compensation statement was moved from the conditions into the action, since it is context, not a prerequisite; the condition now records the height rule. The cumulation rule (art. 24 of the 2011 agreement, art. 4 of agreement 123049: not within the same article, total at most 50% of the normal wage) is in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031 and is not repeated here. The effective date under art. 32 of the Act of 5 December 1968 is this reader's application.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e5","e23","e22","e24","e13","e14"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is art. 2 of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as art. 2 of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-ef249b10-115b-424c-9502-a48d47669865

- inputSha256: `da1fe2ed1ed5b902bf20896abd7494bc3e31e1ca66c09a78744652575bba6b5a`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-e5fcf6d48d2a7c74efde7579 (context), pc124-cao-2011-10-13-conditions/p-d3936c8a1bdd2e370c1b1b37 (cited), pc124-cao-2011-10-13-conditions/p-f1e6c10349f3f1f41e70674e (cited), pc124-cao-2011-10-13-conditions/p-87499f1d8f7595fc555fdee2 (context), pc124-cao-2014-06-12-worker-categories/p-3acc66e2a51a845db13ece8e (context), pc124-cao-2014-06-12-worker-categories/p-816e27f930a336af4d77439a (cited), pc124-cao-2014-06-12-worker-categories/p-7207cce3b408a1f752c3ca3c (cited), pc124-cao-2014-06-12-worker-categories/p-329bf2281c057d8c08e6b249 (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-17104f53c206fbaf2713a53e (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-22999a4469bac289f2390aff (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ad5c41d5de691f84b0cb7a60 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ef249b10-115b-424c-9502-a48d47669865","kind":"definition","title":"PC 124 lorry drivers: 18 tonnes or more payload, or 3 years' experience, assimilated to category III","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d3936c8a1bdd2e370c1b1b37","quote":"Les chauffeurs de véhicules automobiles de 18 ton-"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d3936c8a1bdd2e370c1b1b37","quote":"nes et plus de charge utile sont assimilés à des ou-"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f1e6c10349f3f1f41e70674e","quote":"camions sont également assimilés à des ouvriers de"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f1e6c10349f3f1f41e70674e","quote":"ais zij ten minste 3 jaren ervaring hebben."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-816e27f930a336af4d77439a","quote":"Les chauffeurs de véhicules automobiles de 18 ton-"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"camions sont également assimilés à des ouvriers de"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"als zij ten minste 3 jaren ervaring hebben."},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e16","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-17104f53c206fbaf2713a53e","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849"},{"id":"e17","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-13d771029f473ad6c454af37","quote":"onder het nummer 155214/CO/124)"},{"id":"e18","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e19","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"Les chauffeurs de véhicules automobiles de 18 tonnes et plus de"},{"id":"e21","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."}],"actor":{"text":"Blue-collar drivers of motor vehicles employed by PC 124 employers.","evidenceIds":["e1","e5"]},"action":{"text":"Drivers of motor vehicles with a payload of 18 tonnes or more are assimilated to category III; drivers of other lorries are also assimilated to category III if they have at least 3 years' experience.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e20","e21"]},"conditions":[{"text":"For drivers of other lorries: at least 3 years' experience.","evidenceIds":["e4","e7"]}],"timing":[{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]},{"text":"The amendment of 30 September 2019 to the worker-categories agreement (155214/CO/124), in force 1 September 2019, was made generally binding by the royal decree of 6 March 2020 (Belgian Official Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5 (category I A), so it leaves the drivers' rule (art. 8, category III, of the 2014 agreement) unchanged.","evidenceIds":["e15","e16","e17","e18","e19"]}],"quantities":[{"text":"Payload threshold 18 tonnes; experience threshold 3 years.","evidenceIds":["e2","e4","e7"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4 and rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. From 1 July 2014 its chapters 2, 5-8 were replaced by the 12 June 2014 wage-scales agreement, chapters 3, 4 and 9 by the 12 June 2014 worker-categories agreement and chapter 15 by the 12 June 2014 travel-cost agreement (all archived). PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period; it replaced chapters 3, 4 and 9 of the 2011 agreement. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); later replacement was not verified.","Drivers of commercial vehicles under 18 tonnes payload are category II A (existing proposition lk-e6c17041-c675-454d-a202-c4d5122f36b8, from the 2011 royal decree text). Whether 'lorry' (vrachtwagen/camion) has a narrower meaning than 'commercial vehicle' was not analysed. The minimum hourly wages for each category are set by the wage-scale agreements and are not part of this proposition.","The 18-tonne sentence is in passages outside the assigned packages (2011 p-d3936c8a1bdd2e370c1b1b37, 2014 p-816e27f930a336af4d77439a) and is cited as context.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The effective date (1 July 2014) is this reader's application of art. 32 to the dates in the decree, for the reviewer to confirm. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. [Corrected 2026-12-11: the royal decree binding the amendment of 30 September 2019 is now archived; see the LR5 improvement line.] Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the royal decree of 6 March 2020 (Gazette of 13 May 2020) making the amendment of 30 September 2019 (155214/CO/124) generally binding is archived as pc124-cao-binding-2020-03-06-worker-categories-155214 and was read; its art. 3 only amends art. 5 (category I A), so it does not touch the drivers' rule, and a timing entry quoting it was added. The action now also cites the generally binding wording in the annex to the royal decree of 10 April 2015 (p-e66567acab60cdc8a8565a3b, French and Dutch in two columns, so only contiguous fragments are quoted). The stale 'Still open' sentence was replaced.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fps-employment-posting-sheet-pc124-en p-d2868f06c25eb3f900be961d (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 11. The degree of professionalism of the blue collar workers who perform certain tasks or
functions specific to the work with ready-mixed concrete.
The activities and functions of the blue collar workers engaged in preparing or transporting the ready-
mixed concrete and in maintenance shall be paid at the rate that suits their qualification.
JC 124 10
Latest modification: 13/10/2026
Art.11bis. The provisions concerning the division into categories for workers engaged in the
demolition and/or removal of asbestos or materials containing asbestos also apply to workers
engaged in the processing and removal of weakly-bound asbestos waste.
2.1.3 Assessment of professional competence
```

### fps-employment-posting-sheet-pc124-en p-f713545b5b1871805a26fa26 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 12. Only the employer shall assess the degree of professionalism of each worker he employs. The
employer shall also determine the corresponding wages on the basis of the scale of the control
wages.
2.1.4 Lower managerial staff
2.1.4.1 The foremen.
```

### fps-employment-posting-sheet-pc124-en p-f7e1aa2f4aacb1961feeb337 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 13. The blue collar worker demonstrating his competence and executing his function as a
foreman.
This competence will be assessed in the light of the qualities that may normally be expected of a
worker who has been designated as a "foreman", in particular:
• technical and practical knowledge necessary for organizing, conducting and co-ordinating the
activities of various working teams;
• taking into account the guidelines received from his superior and being capable to solve
personally the thereof resulting implementation difficulties;
• taking the responsibility for the appropriate execution of the work carried out by the personnel
under his authority.
2.1.4.2 The team-leaders
```

### pc124-cao-2014-06-12-worker-categories p-3e7cdf1ddc1ea52ae0cf3913 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
mecanicien, mecanicien elektricien, mecanicien mécanicien électricien, mécanicien diéséliste;
dieselist;
leidinggevend personeel: zie artikel 13. - personnel de maîtrise: voir article 13.
c) schippermotoristen: categorie IV (cf. aanvullende c) motoristes bateliers: catégories IV (cf. avenant
overeenkomst baggerwerken). dragage).
Hoofdstuk 3- Beoordeling van de Chapitre 3- Appréciation du degré de
beroepsbekwaamheid qualification
```

### pc124-cao-2014-06-12-worker-categories p-f7c24ccf32523a0794b6c081 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 12. Alleen de werkgever oordeelt de graad Article 12. Il appartient au seul employeur d'appré-
van beroepsbekwaamheid van ieder bij hem in dienst cier le degré de qualification professionnelle de cha-
zijnde arbeider. De werkgever bepaalt ook het hier- que ouvrier qu'il occupe. C'est également l'employeur
mee overeenstemmende loon op grond van de qui fixe la rémunération correspondante d'après les
schaal der regelingslonen. taux du barème conventionnel.
Hoofdstuk 4- Lager leidinggevend Chapitre 4- Personnel subalterne de
personeel maîtrise
```

### pc124-cao-2014-06-12-worker-categories p-0b3f3f55c4cf977d0fece055 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 13. De meestergasten Article 13. Les contremaîtres
De arbeider die blijk geeft van zijn vakbekwaamheid L'ouvrier qui justifie de sa capacité professionnelle et
en de functie van meestergast uitoefent, heeft recht exerce la fonction de contremaître a droit à un salaire
op een uurloon dat ten minste 20% hoger ligt dan het horaire dépassant d'au moins 20% le salaire de l'ou-
loon van de arbeider van de categorie IV. vrier de la catégorie IV.
Deze vakbekwaamheid wordt beoordeeld in het licht Cette capacité professionnelle est appréciée par ré-
van de kwaliteiten die normaliter van een ais "mees- férence aux qualités pouvant être normalement at-
tergast" aangeduide arbeider mogen yen/vacht wor- tendues de l'ouvrier dénommé "contremaître", et no-
den, inzonderheid: tamment:
- technische en praktische kennis nodig voor het - connaissances techniques et pratiques nécessai-
organiseren, het leiden en coôrdineren van het res pour organiser, diriger et coordonner le travail
werk van verschillende arbeidersploegen; de plusieurs équipes d'ouvriers;
rekening houdend met de vanwege zijn chef ont- compte tenu des directives reçues de son supé-
vangen richtlijnen in staat zijn om persoonlijk de rieur, être en mesure de résoudre personnelle-
daaruit voortvloeiende uitvoeringsmoeilijkheden ment les difficultés d'exécution qui en résultent;
op te lossen;
de verantwoordelijkheid op zich nemen voor de assumer la responsabilité de la bonne exécution
goede uitvoering van de werken die door het on- des ouvrages réalisés par le personnel placé sous
der zijn gezag gestelde personeel worden ver- son autorité.
richt.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b99871078c21f47b7dc24b1d (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
d’obtenir l’attestation visée, passent automatiquement dans la catégo- automatisch over naar categorie IV;
rie IV;
- catégorie IV : chauffeur de bulldozer, grutier, doseur, dispatcher, - categorie IV : chauffeur bulldozer, kraanmachinist, doseerder,
laborantin qualifié avec un certificat reconnu en connaissance de base dispatcher, geschoolde laborant met een erkend certificaat in de
de la technologie du béton; basiskennis in de betontechnologie;
- personnel de maîtrise : voir l’article 13; - leidinggevend personeel: zie artikel 13;
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23733
b) ouvriers occupés à l’entretien : b) arbeiders voor het onderhoud :
- catégorie III au moins (à déterminer par l’entreprise, selon les - minstens categorie III (te bepalen door de onderneming naar gelang
capacités) : mécanicien débutant, graisseur; de bekwaamheid) : beginnend mecanicien, invetter;
- catégorie IV : mécanicien, mécanicien général; - categorie IV : mecanicien, algemeen mecanicien;
- catégorie IV au moins (à déterminer par l’entreprise, selon les - minstens categorie IV (te bepalen door de onderneming naar gelang
capacités) : mécanicien bivalent, mécanicien électricien, mécanicien de bekwaamheid) : bivalent mecanicien, mecanicien elektricien, meca-
diéséliste; nicien dieselist;
- personnel de maîtrise : voir article 13; - leidinggevend personeel: zie artikel 13;
c) motoristes bateliers : catégorie IV (cf. avenant dragage). c) schippermotoristen : categorie IV (cf. aanvullende overeenkomst
baggerwerken).
CHAPITRE III. — Appréciation du degré de qualification HOOFDSTUK III. — Beoordeling van de beroepsbekwaamheid
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### pc124-worker-categories-cao-binding-2015-04-10 p-4962b864d41cbe12267d8ccc (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Art. 13. Les contremaîtres. Art. 13. De meestergasten.
L’ouvrier qui justifie de sa capacité professionnelle et exerce la De arbeider die blijk geeft van zijn vakbekwaamheid en de functie
fonction de contremaître a droit à un salaire horaire dépassant d’au van meestergast uitoefent, heeft recht op een uurloon dat ten minste
moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV.
Cette capacité professionnelle est appréciée par référence aux Deze vakbekwaamheid wordt beoordeeld in het licht van de
qualités pouvant être normalement attendues de l’ouvrier dénommé kwaliteiten die normaliter van een als ″meestergast″ aangeduide
″contremaître″, et notamment : arbeider mogen verwacht worden, inzonderheid :
- connaissances techniques et pratiques nécessaires pour organiser, - technische en praktische kennis nodig voor het organiseren, het
diriger et coordonner le travail de plusieurs équipes d’ouvriers; leiden en coördineren van het werk van verschillende arbeiders-
ploegen;
- compte tenu des directives reçues de son supérieur, être en mesure - rekening houdend met de vanwege zijn chef ontvangen richtlijnen
de résoudre personnellement les difficultés d’exécution qui en résultent; in staat zijn om persoonlijk de daaruit voortvloeiende uitvoeringsmoei-
lijkheden op te lossen;
- assumer la responsabilité de la bonne exécution des ouvrages - de verantwoordelijkheid op zich nemen voor de goede uitvoering
réalisés par le personnel placé sous son autorité. van de werken die door het onder zijn gezag gestelde personeel worden
verricht.
```

### fps-employment-posting-sheet-pc124-en p-0f121f79560c13055d43ef34 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various
workers and who supervises the activities, which normally shall be pursued manually.
2.1.5 Validity
Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period.
2.2 Bonuses/Allocations
2.2.1 Fidelity stamps
CLA of 12 September 2013 (117345), (R.D.28/04/2014 - B.O.G.19/08/2014)
amended by the CLA of 14 February 2019 (151099) (R.D.23/06/2019 – B.O.G.11/07/2019)
Art.1§2 is amended by CLA 151099
```

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 14. De ploegbazen Article 14. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen wordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger Iigt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde bon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le
.
en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de
van 13 oktober 2011 betreffende de la CCT du 13 octobre 2011 relative aux conditions de
arbeidsvoorwaarden (registratienummer: 106851/C0/ travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aarigetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Pàritair Comité voor het Bouwbedrijf.
Arbeiderscategorien - CAO - 12/06/2014 - CCT - Catégories d'ouvriers -10
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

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
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-e9100432-4505-45e0-8f68-dbe1270807b8, lk-ee114bef-2619-46df-b06d-c72364bead7c, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-e9100432-4505-45e0-8f68-dbe1270807b8, lk-ee114bef-2619-46df-b06d-c72364bead7c, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-e9100432-4505-45e0-8f68-dbe1270807b8, lk-ee114bef-2619-46df-b06d-c72364bead7c, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-4d7d1d9797b3e0ed7cefedb7 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Art. 19. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet 3 juli 1978 op de arbeidsovereenkomsten, wordt per 1 januari 2011 als volgt vastgesteld, ongeacht de periode van tewerkstelling :
- voor de studenten die een bouwopleiding volgen : 9,018 EUR;
- voor de overige studenten : 8,273 EUR.
Deze uurlonen worden ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- basisbedrag : het bedrag geldig op 1 januari 2011;
- het nieuwe indexcijfer : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- het aanvangsindexcijfer : 112,10.
HOOFDSTUK IX. - Lager leidinggevend personeel
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-85809bdb7d406f58fe05f6a6 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Art. 20. De meestergasten
De arbeider die blijk geeft van zijn vakbekwaamheid en de functie van meestergast uitoefent, heeft recht op een uurloon dat ten minste 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV.
Deze vakbekwaamheid wordt beoordeeld in het licht van de kwaliteiten die normaliter van een als "meestergast" aangeduide arbeider mogen verwacht worden, inzonderheid :
- technische en praktische kennis nodig voor het organiseren, het leiden en coôrdineren van het werk van verschillende arbeidersploegen;
- rekening houdend met de vanwege zijn chef ontvangen richtlijnen in staat zijn om persoonlijk de daaruit voortvloeiende uitvoeringsmoeilijkheden op te lossen;
- de verantwoordelijkheid op zich nemen voor de goede uitvoering van de werken die door het onder zijn gezag gestelde personeel worden verricht.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-90c779544b3dee3c80f784c6 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 21. De ploegbazen
Onder ploegbaas wordt verstaan de arbeider die geholpen wordt door verschillende arbeiders en die toezicht houdt op de uit te voeren werken waarbij hij handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat tenminste 10 pct. hoger ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaamheid.
Wanneer het een ploegbaas betreft die aan het hoofd staat van een ploeg bestaande uit arbeiders met verschillende beroepsbekwaamheden dan mag het aan deze ploegbaas verschuldigde loon niet lager liggen dan het regelingsloon van de arbeider met de hoogste beroepsbekwaamheid, verhoogd met 10 pct.
HOOFDSTUK X. - Loonbijslagen voor bijzondere werken
I. Werken bij de uitvoering waarvan de arbeiders gevoelens van onzekerheid, vrees, onrust, kunnen ondervinden, in weerwil van de getroffen veiligheidsmaatregelen.
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-96e003066a128ab2a4de4261 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten Art. 7bis. Les coûts de formation, de déplacement, d’examen et
en administratieve kosten van de opleidingen en de bijkomende administratifs des formations et des formations complémentaires
opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra- d’aptitude professionnelle des chauffeurs (code 95), doivent être
gen worden door de werkgever.″. supportés par l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-627ec4fcdbb885d3c86f02c3 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. Degene die deze opleiding in 2019 heeft gevolgd, kan le 1er septembre 2019. Celui qui a suivi cette formation en 2019 peut
een aanvraag tot terugbetaling vanaf 1 oktober indienen. introduire une demande de remboursement du coût à partir du
1er octobre.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende diverse arbeidsvoorwaarden die zij wijzigt. relative aux conditions de travail diverses qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/201008] [2020/201008]
6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend 6 MARS 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 30 sep- collective de travail du 30 septembre 2019, conclue au sein de la
tember 2019, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-9a63ae6a49cbc3c1df1ce297 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-17104f53c206fbaf2713a53e (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende diverse arbeidsvoorwaarden (Overeenkomst geregis- relative aux conditions de travail diverses (Convention enregistrée le
treerd op 14 november 2019 onder het nummer 155211/CO/124) 14 novembre 2019 sous le numéro 155211/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-22999a4469bac289f2390aff (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ba8afcf862e55dadc8dc80f5 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 30 september 2019, du 30 septembre 2019, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van Commission paritaire de la construction, modifiant la convention
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de collective de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
33850 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-13d771029f473ad6c454af37 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 6 maart 2020. Donné à Bruxelles, le 6 mars 2020.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscatego-rieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 14 novem-
14 november 2019 onder het nummer 155214/CO/124) bre 2019 sous le numéro 155214/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ad5c41d5de691f84b0cb7a60 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-a76bfce169f3edcfbba54941 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Elle a pour but de modifier la convention collective de travail
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de du 12 juin 2014 relative aux catégories d’ouvriers (numéro d’enregis-
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- trement : 123570/CO/124).
gen.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-97e942f67aa2d19acfc56197 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve Art. 3. L’article 5 (catégorie I A) de la convention collective de travail
arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiderscatego- précitée du 12 juin 2014 relative aux catégories d’ouvriers, est complété
rieën wordt aangevuld met het volgende streepje : par le tiret suivant :
″- de arbeiders die aangeworven worden na het voltooien van een ″- les ouvriers engagés après avoir terminé une ″individuele beroep-
″individuele beroepsopleiding″ (IBO via VDAB), een ″formation pro- sopleiding″ (IBO via VDAB), une ″formation professionnelle indivi-
fessionnelle individuelle en entreprise″ (FPIe via Bruxelles Formation) duelle en entreprise″ (FPIe via Bruxelles Formation) et un ″Plan
en een ″Plan Formation-Insertion″ (PFI via FOREM). Na 6 maanden Formation-Insertion″ (PFI via le FOREM). Après 6 mois, leur salaire
bedraagt hun loon minimaal dat van categorie II. Binnen een periode s’élève à au moins celui de la catégorie II. Dans une période de
van maximum 24 maanden vanaf de aanwerving, gaan zij over naar maximum 24 mois à compter de l’embauche, ils passent à la catégorie
categorie II A (zelfde werkgever). Naar het oordeel van de werkgever II A (même employeur). Cette période de 24 mois peut être réduite à
kan de periode van 24 maanden verminderd worden.″. l’appréciation de l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-0fea81d1ee1ffa7ef86d4108 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. le 1er septembre 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
```

### pc124-cao-2011-10-13-conditions p-a33c5a0540da3c6601520d67 (context by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
richt.
```

### pc124-cao-2011-10-13-conditions p-63d566f513e3286a09301489 (cited by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 21. De ploegbazen Article 21. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen vvordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger ligt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde loon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 10— Loonbijslagen voor Chapitre 10— Suppléments de salaire pour
bijzondere werken travaux spéciaux
I. Werken bij de uitvoering waarvan de arbeiders ge- I. Travaux pour l'exécution desquels les ouvriers sont
voelens van onzekerheid, vrees, onrust, kunnen on- exposés à éprouver des sentiments d'insécurité,
dervinden, in weerwil van de getroffen veiligheids- d'appréhension, d'inquiétude, en dépit des mesures
maatregelen. de sécurité prises.
```

### pc124-cao-2011-10-13-conditions p-fc77b9ad1279c86dde911ccf (cited by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 22. Onverminderd de dwingende bepalingen Article 22. Sans préjudice des dispositions impéra-
van het Algemeen Reglement voor de Arbeidsbe- tives du Règlement Général pour la Protection du
scherming, de codex over het welzijn op het werk en Travail, du Codex sur le bien-être au travail et de la
de welzijnswet van 4 augustus 1996 en haar uitvoe- loi du 4 août 1996 sur le bien-être et ses arrêtés
ringsbesluiten, die verplichtingen opleggen aan de d'exécution, qui imposent des obligations aux ou-
arbeiders, is de werkgever verantwoordelijk voor de vriers, la responsabilité d'assurer la sécurité du tra-
arbeidsveiligheid. vail incombe à l'employeur.
Hierbij wordt hij bijgestaan door de dienst voor be- En cela il est aidé par le service de prévention et de
scherming en preventie op het werk en door de vak- protection au travail et, s'il y en a une, par la déléga-
bondsaivaardiging, indien er één is. tion syndicale.
De in dit artikel bedoelde loonbijslagen zijn dus niet Les suppléments de salaires prévus au présent arti-
bestemd tot compenseren van het gevaar dat even- cle ne sont pas destinés à compenser le danger qu'il
tueel bestaat bij de uitvoering van de betrokken pres- y aurait à effectuer les prestations en cause.
tati es .
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 14
Aile voorzorgsmaatregelen en aangepaste maatrege- En effet, toutes précautions et mesures appropriées
len moeten immers steeds getroffen zijn om de uit- doivent toujours être prises pour que le travail puisse
voering van het werk mogelijk te maken in omstan- s'effectuer dans les conditions de sécurité et de pro-
digheden die voldoende veiligheid en bescherming tection suffisante.
waarborgen.
```

### pc124-cao-2014-06-12-worker-categories p-eb71579dab24306c596eab3f (context by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers —9
...feede/e" ..efeilier.e.e.OEMffeeffffeeleMeNgWeee,
SY ./.4.ffeeffle Me:Z.7 /Are
```

### pc124-cao-2011-10-13-conditions p-d839e7c2edddee3bafef8f7d (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 17
cf
Ongezonde, hinderlijke of lastige werken Il. Travaux insalubres, incommodes ou pénibles
```

### pc124-cao-2011-10-13-conditions p-f11cc6629cceb4b3786db3c8 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11)

```text
Artikel 23. Zoals voor artikel 22 zijn de aangegeven Article 23. Comme pour l'article 22, c'est en raison
loonbijslagen wegens de bijzondere aard van deze de la nature spéciale de ce genre de prestations que
werken alleen maar verschuldigd voor de tijd waarin les suppléments de salaires indiqués ne sont dus
bedoelde werken worden uitgevoerd. que pour le temps pendant lequel les travaux en cau-
se sont réellement effectués.
A. Lijst der ongezonde werken A. Liste des travaux insalubres
Toe te kennen loonbijslag Supplément de salaire à accorder
Werken met de steekvlam met gas of met elektrische Travail au chalumeau à gaz ou à l'arc électrique sur
boogvlam op geschilderde, gegalvaniseerde of ver- métaux ayant été peint, galvanisés ou plombés ... 10
loodde metalen 10
Pistoolschilderwerken en verstuivingwerken 10 Travaux de peinture au pistolet et de vaporisa-
tion 10
Het werk met pistool in de stukadoorwerken 10 Travail au pistolet dans les travaux de plafon-
nage 10
Reinigen met zandstralen 10 Nettoyage au jet de sable 10
Werk uitgeoefend door arbeiders die met de spuit Travail effectué par les ouvriers affectés à l'épanda-
koolwaterstofhoudende producten (teer of bitumen) ge à la lance de produits hydrocarbonés (goudron ou
in de vorm van vloeistof en onder druk spreiden, of bitume) sous forme liquide et sous pression ou qui
die rechtstreeks in contact komen met die producten sont en contact direct avec ces produits 10
10
```

### pc124-cao-2011-10-13-conditions p-4edf397b2ed8c413f5ac613b (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Flet werken met een snijschijf ais tertminste 1 uur Travail à la disqueuse si le travail est fait de manière
lang ononderbroken wordt gewerkt 10 continue pendant au moins 1 heure d'affilée 10
Flet uitgieten van zakken cement in de beton- Vidage des sacs de ciment dans la béton-
molen 12,5 nière 12,5
Behandeling van los cernent wanneer er geen spe- Manipulation du ciment en vrac lorsqu'il n'y a pas
ciale installaties zijn en de arbeider ernstig bloot- d'installations spéciales et que l'ouvrier est sérieuse-
gesteld is aan stuivend cement 12,5 ment exposé aux poussières de ciment 12,5
Belangrijke schraapwerkzaamheden op stukadoors- Travaux importants de décapage de plafonnage ef-
werken door arbeiders stukadoors 12,5 fectués par des ouvriers plafonneurs 12,5
Impregneren van hout door bevochtiging met scha- Imprégnation des bois par trempage avec des pro-
delijke producten en/of bewerking van het aldus be- duits nocifs et/ou façonnage des bois ainsi traités 15
handelde hout 15
Deze loonbijslag is niet toepasselijk op de dakdek- Ce supplément de salaire n'est pas applicable aux
kers. ouvriers-couvreurs.
Herstelling van stookketels (vuurvaste stenen) 25 Réparation de chaudières (briques réfractaires) ... 25
Graven van putten en tunnels met de kaphamer .. 25 Travaux de creusage au marteau-pic de puits ou
tunnels 25
Werken in ingebruik zijnde tunnels 25 Travaux dans les tunnels en service 25
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 18
Werken bij de uitvoering waarvan de arbeider op ern- Travaux pour l'exécution desquels l'ouvrier est sé-
```

### pc124-cao-2011-10-13-conditions p-059ff60975efac927b35cc80 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
stige wijze blootgesteld is aan aanrakingen met in rieusement exposé au contact de matières organi-
ontbinding verkerende organische stoffen, aan de uit- ques en décomposition, à l'influence du feu, de l'eau,
werkselen van vuur, water, radioactieve bestralingen, des radiations radioactives, des marais de la boue,
moerassen, slijk, roet, gassen, bijtende stoffen, zu- des suies, des gaz, de matières corrosives, d'acides,
ren, stof in gesloten lokalen; werken voor ontstopping des poussières dans les locaux fermés; travaux de
van riolen in gebouwen 25 désobstruction d'égouts dans les bâtiments 25
Reinigen en herstellen van oude beerputten; reinigen Nettoyage et réparation d'anciennes fosses d'aisan-
en herstellen van nijverheidsovens, wanneer deze ce; nettoyage et réparation de fours industriels dans
schadelijke gassen uitwasemen; het buitenwerk met le cas où se dégageraient des émanations nocives;
het cementgum 50 travail au cement-gum à l'extérieur 50
Het teren van beerputten, het binnenwerk met het ce- Goudronnage de fosses d'aisance; travail au cernent-
mentgum 100 gum à l'intérieur 100
B. Lijst der hinderlijke of lastige werken B. Liste des travaux incommodes ou pénibles
Toe te kennen loonbijslag Supplément de salaire à accorder
Werkzaamheden van arbeiders belast met werken Travaux des ouvriers chargés effectivement des tra-
van effectieve dakbedekking 4 vaux de couverture 4
Werk van de kalorifugeurs wanneer zij los glaswol Travail des ouvriers calorifugeurs employant l'ouate
gebruiken 5 de verre en vrac 5
Flet hanteren van de betonbreker, het mechanische Maniement du brise-béton, de la dame mécanique ou
heiblok of de pneumatische hamer 10 du marteau pneumatique 10
```

### pc124-cao-2011-10-13-conditions p-673ecefdd10aa02f08382ee5 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Bedienen van een pneumatische boorhamer of be- Maniement du marteau pneumatique perforateur ou
tonbreker van minstens 15 kilo 15 brise béton d'au moins 15 kilos 15
Bestratingwerken 10 Travaux de pavage 10
Uitblazen van bestratingsvoegen met samengeperste Soufflage des joints de pavage par air comprimé . 10
lucht 10
Aanleggen van wegenasfalt: voor de bestuurders van Travaux d'asphaltage des routes: pour les conduc-
de afwerkmachine, de aanstampers, de harkers en teurs de la finisseuse, les latteurs, les ratisseurs et
de walsbestuurders 10 les cylindreurs 10
Grondstabilisatiewerken met kalk met inbegrip van Travaux de stabilisation de sol à la chaux, y compris
de chauffeurs doorlopend tewerkgesteld op een der- les chauffeurs occupés en permanence sur ce genre
gelijke bouwplaats 25 de chantiers 25
Het werken met een thermische lans: Travail à la lance thermique:
- buiten 25 - à l'air libre 25
- binnen 50 - à l'intérieur 50
Werken in samengeperste lucht: Travail dans l'air comprimé:
Druk van: Pression de:
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 19
é
0 tot 1.250 g/cm2 50 0 à 1.250 g/cm2 50
1.251 tot 2.000 g/cm2 100 1.251 à 2.000 g/cm2 100
```

### pc124-cao-2011-10-13-conditions p-3f85f47c66c24b91a7a0b6b2 (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
2.001 tot 2.500 g/cm2 200 2.001 à 2.500 g/cm2 200
2.501 tot 3.000 g/cm2 300 2.501 à 3.000 g/cm2 300
De volgende prestaties worden van de arbeiders ge- Les prestations réclamées des ouvriers sont les sui-
vraagd: vantes:
Druk van: Pression de:
0 tot 1.250 g/cm2: 3 ploegen van 8 uur 0 à 1.250 g/cm2: 3 équipes de 8 heures
1.251 tot 2.000 g/cm2: 4 ploegen van 6 uur 1.251 à 2.000 g/cm2: 4 équipes de 6 heures
2.001 tot 2.500 g/cm2: 6 ploegen van 4 uur 2.001 à 2.500 g/cm2: 6 équipes de 4 heures
2.501 tot 3.000 g/cm2: 8 ploegen van 3 uur 2.501 à 3.000 g/cm2: 8 équipes de 3 heures
Voor de werken waarbij men zich bedient van bonen Pour les travaux où l'on se sert de bottes ou de cuis-
of dijlaarzen, moeten deze door de werkgever ver- sardes, celles-ci doivent être fournies par l'em-
schaft worden. ployeur.
Samenvoeging van de loonbijslagen voor bijzon- III. Cumul des suppléments de salaires pour travaux
dere werken spéciaux
```

### pc124-cao-2011-10-13-conditions p-7c4296cc60e5c5d07cb8d749 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 24. In bepaalde gevallen kan men Article 24. Dans certains cas les suppléments de sa-
. de loonbij-
slagen bepaald bij de artikelen 22 en 23 samenvoe- laires prévus aux articles 22 et 23 peuvent être cu-
gen. mulés.
Het samenvoegen van de bijslagen is evenwel niet Toutefois, le cumul des suppléments n'est pas pos-
mogelijk voor de in eenzelfde artikel vermelde wer- sible entre les travaux énumérés dans un même arti-
ken. Bovendien mag de samenvoeging van de loon- cle. De plus, le cumul ne peut conduire à un supplé-
bijslagen niet leiden tot een totaal bedrag dat 50% ment de salaire total supérieur à 50% du salaire nor-
van het normale loon overschrijdt. mal.
Net ais bij de artikelen 22 en 23 zijn deze loonbijsla- Comme pour les articles 22 et 23, c'est en raison de
gen, wegens de bijzondere aard van deze werken, la nature spéciale de ce genre de prestations que
alleen maar verschuldigd voor de tijd waarin bedoel- ces suppléments de salaire sont uniquement dus
de werken inderdaad worden uitgevoerd. pour le temps pendant lequel les travaux en cause
sont réellement effectués.
Hoofdstuk 11 — Beschermingskleding Chapitre 11 — Vêtements de protection
```

### pc124-cao-2011-10-13-conditions p-277fe6d490c8b20243106362 (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 25. De werkgevers zijn verplicht bescher- Article 25. Les employeurs sont tenus de fournir des
mingskledij tegen regen en koude ter beschikking te vêtements de protection contre la pluie et le froid aux
stellen van de arbeiders die aan dergelijk weer zijn ouvriers soumis à de semblables intempéries. Les
blootgesteld. De kledij moet de bescherming geven vêtements doivent offrir la protection telle que déter-
zoals bepaald in het ARAB, de codex over het welzijn minée dans le RGPT, le codex sur le bien-être au
op het werk en de welzijnswet van 4 augustus 1996 travail et la loi du 4 août 1996 sur le bien-être et ses
en haar uitvoeringsbesluiten. arrêtés d'exécution.
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail —20
d
Hoofdstuk 12— Arbeid in opeenvolgende Chapitre 12 — Travail en équipes successives
ploegen
```

### pc124-cao-2011-10-13-conditions p-bf37263c5a070647126622bd (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
d
- werken op een hoogte van 60 tot 80 m 30 - travaux à hauteur de 60 à 80 mètres 30
- werken op een hoogte van 80 m en hoger 40 - travaux à hauteur de 80 mètres et plus 40
De hoogte wordt altijd berekend van de funderings- La hauteur est toujours calculée à partir du radier
plaat at
In de hoogte uitgevoerde ruwbouvvvverken (toren- en Travaux de gros oeuvre (immeubles-tours et buil-
flatgebouwen), wanneer degene die deze werken uit- dings) effectués en hauteur, si celui qui les exécute
voert zich rechtstreeks in de ruimte bevindt: se trouve directement au-dessus du vide:
- werken op een hoogte van 25 tot 40 m 10 - travaux à hauteur de 25 à 40 mètres 10
- werken op een hoogte van 40 tot 60 m 20 - travaux à hauteur de 40 à 60 mètres 20
- werken op een hoogte van 60 tot 80 m 30 - travaux à hauteur de 60 à 80 mètres 30
- werken op een hoogte van 80 m en hoger 40 - travaux à hauteur de 80 mètres et plus 40
Het oprichten en het afbreken van steigers: Le placement et l'enlèvement d'échafaudages:
- meer dan 10m in de ruimte 10 - au-dessus de 10 mètres de vide 10
- meer dan 15 m in de ruimte 25 - au-dessus de 15 mètres de vide 25
Alleen voor stukadoorswerk: werken aan dakgoten, Pour le métier de plafonnage seulement: travail aux
op hangladders, hangende loopplanken, hangbrug- corniches, sur échelles, passerelles, ponts et écha-
gen en hangsteigers 10 faudages suspendus 10
Voor de schilders: het werk aan dakgoten met behulp Pour les peintres: le travail aux corniches à l'aide
van de haakladders, "dakgootladder" genaamd waar- de l'échelle à crochet dite "échelle à corniche", la
```

### pc124-cao-2011-10-13-conditions p-857149795cfe569f168147c7 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
bij genoemde dakgoot zich ten minste 15 m boven de dite corniche se trouvant à minimum 15 mètres du
grond bevindt 10 sol . 10
Voor de loodgieters-zinkbewerkers alleen: werken Pour les plombiers-zingueurs seulement: travaux aux
aan dakgoten in de ruimte en meer dan 15 m hoog corniches au-dessus du vide et à plus de 15 mètres
voorzover de arbeiders zich bevinden op hanglad- de hauteur pour autant que les ouvriers se trouvent
ders, hangende loopplanken, hangbruggen of hang- sur des échelles suspendues, des passerelles sus-
steigers 10 pendues, des ponts suspendus ou des échafaudages
suspendus 10
Werken in de dakgoten zijn uitgesloten. Les travaux exécutés dans les corniches sont exclus.
De loonbijslagen voor het oprichten en het afbreken Les suppléments de salaires pour le placement et
van steigers nneer dan 15 m in de ruimte en voor l'enlèvement d'échafaudages au-dessus de 15 mè-
werken aan dakgoten op hangladders, hangende tres de vide et pour le travail aux corniches, sur
loopplanken, hangbruggen en hangsteigers zijn niet échelles, passerelles, ponts et échafaudages sus-
van toepassing voor de werken uitgevoerd door de pendus ne sont pas applicables aux travaux exé-
dakdekkers. cutés par des ouvriers couvreurs.
De aangeduide percentages moeten berekend wor- Les pourcentages indiqués doivent être calculés sur
den op het regelingsloon en hoeven slechts uitbe- le salaire conventionnel et ne doivent être payés
taald te worden aan de arbeiders die werken op de qu'aux seuls ouvriers travaillant aux diverses hau-
verschillende aangeduide hoogten en voor de uren teurs citées et pour les heures consacrées à ces tra-
die aan deze werken besteed worden. vaux.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-ae0c654c1f1a29d990439f52 (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 10. A l’article 14 de la convention collective de travail du Art. 10. In artikel 14 van de collectieve arbeidsovereenkomst van
25 juin 2009 - Octroi d’une prime à la formation, la date du 25 juni 2009 - Toekenning van een opleidingspremie, wordt datum
31 décembre 2013 est remplacée par ″31 décembre 2017″. 31 december 2013 door ″31 december 2017″ vervangen.
CHAPITRE V. — Dispositions finales HOOFDSTUK V. — Slotbepalingen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-aad22f4b428cc007967513b0 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 11. Cette convention collective de travail est conclue pour une Art. 11. Deze collectieve arbeidsovereenkomst wordt gesloten voor
durée déterminée. Elle entre en vigueur le 1er janvier 2014 et expire le een bepaalde duur. Ze treedt in werking op 1 januari 2014 en verstrijkt
31 décembre 2017. op 31 december 2017.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/200998] [2015/200998]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux suppléments gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
de salaires (1) de loontoeslagen (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-903b1e9eb15ce8d0a59f77f6 (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-99bd15ab06a6e7227a7487f4 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699
CHAPITRE IV. — Convention collective de travail du 25 juin 2009 HOOFDSTUK IV. — Collectieve arbeidsovereenkomst van 25 juni 2009
Octroi d’une prime à la formation Toekenning van een opleidingspremie
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-07dc62f8c19c9365ba773406 (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014,
paritaire de la construction, relative aux suppléments de salaires. gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
loontoeslagen.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-29b88c4a09599f34b1290995 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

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
Suppléments de salaires Loontoeslagen
(Convention enregistrée le 19 août 2014 (Overeenkomst geregistreerd op 19 augustus 2014
sous le numéro 123049/CO/124) onder het nummer 123049/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-3a06133e552139c674bdb00f (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
24700 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
CHAPITRE II. — Suppléments de salaire pour travaux spéciaux HOOFDSTUK II. — Loonbijslagen voor bijzondere werken
I. Travaux pour l’exécution desquels les ouvriers sont exposés à I. Werken bij de uitvoering waarvan de arbeiders gevoelens van
éprouver des sentiments d’insécurité, d’appréhension, d’inquiétude, onzekerheid, vrees, onrust, kunnen ondervinden, in weerwil van de
en dépit des mesures de sécurité prises getroffen veiligheidsmaatregelen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-4e02ea4cd78163852cdb8e4c (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 7. Les heures prestées la nuit entre 22 et 6 heures sont payées à Art. 7. ’s Nachts gepresteerde uren tussen 22 en 6 uur worden
raison de 125 p.c. du salaire. betaald tegen 125 pct. van het loon.
Dans ce cas également, il est accordé une demi-heure d’interruption In dit geval wordt er eveneens een half uur dienstonderbreking voor
du travail sans perte de rémunération, destinée à la prise d’un repas. schafttijd toegekend, zonder loonverlies.
Pour les travaux subissant l’influence des marées (tels que les travaux Voor de werken die de invloed van de getijden ondergaan (zoals
aux digues et aux brise-lames), les heures prestées le matin entre 6 et werken aan dijken en golfbrekers), worden de ’s ochtends tussen 6 en
7 heures et les heures prestées le soir, entre 18 et 22 heures sont payées 7 uur en ’s avonds tussen 18 en 22 uur gepresteerde uren betaald tegen
à raison de 115 p.c. du salaire. 115 pct. van het loon.
Cette disposition ne peut toutefois pas entraîner la réduction de ce Deze bepaling mag echter niet tot gevolg hebben dat het bedrag
que l’employeur octroyait jusqu’ici en application de dispositions vermindert van hetgeen de werkgever tot hiertoe in het kader van de
propres à l’entreprise. beschikkingen eigen aan de onderneming, toekende.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-d7fb04535dfe3b853a1fb17b (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres X, XII et XIII de la convention 1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer: 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2015/12066] [C − 2015/12066]
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-fd58d9118fc006509f5857f0 (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à la modernisa- gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
tion du droit du travail et la modification de différentes conven- de modernisering van het arbeidsrecht en wijziging van verschil-
tions collectives de travail relatives à l’organisation du temps de lende collectieve arbeidsovereenkomsten over arbeidstijdorganisa-
travail dans les entreprises qui ressortissent à la Commission tie in de ondernemingen die ressorteren onder het Paritair Comité
paritaire de la construction (1) voor het bouwbedrijf (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-2011-10-13-conditions p-d1e2aa396eeac74dfa6d3d23 (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 34. De werkgever neemt de kosten op zich Article 34. L'employeur prend à sa charge les frais
die verbonden zijn aan de persoonlijke kaart voor het liés à la carte personnelle pour l'utilisation du tachy-
gebruik van de tachograaf. Indien de betrokken ar- graphe. Si l'ouvrier concerné quitte volontairement
beider binnen de 5 jaar de onderneming verlaat of l'entreprise ou est licencié pour motif grave dans les
ontslagen wordt om dringende redenen, dan dient hij 5 ans, il doit alors rembourser une partie de ces frais
een deel van deze kost (pro rata temporis) terug te à l'employeur (proportionnellement au temps écoulé).
betalen.
Hoofdstuk 18 — Geldigheidsduur Chapitre 18 — Durée de validité
```

### pc124-cao-2011-10-13-conditions p-d46be5e39404138ca48880dd (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 35. Deze CAO treedt in werking op 1 januari Article 35. La présente CCT entre en vigueur le
2011 en vervangt de CAO van 21 juni 2007 betref- 1 er janvier 2011 et remplace la CCT du 21 juin 2007
fende de arbeidsvoorwaarden en de cao van 13 relative aux conditions de travail et la CCT du 13
oktober 2011 betreffende de arbeidsvoorwaarden, octobre 2011 relative aux conditions de travail,
geldig van 1 januari 2009 tot 31 december 2010. valable du 1 janvier 2009 au 31 décembre 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT con-
voor het Bouwbedrijf gesloten CAO's. clues au sein de la Commission Paritaire de la Cons-
truction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij aangete- gnifiée par lettre recommandée, adressée au Prési-
kend schrijven, gericht aan de Voorzitter van het Pa- dent de la Commission Paritaire de la Construction.
ritair Comité voor het Bouwbedrijf.
```

### pc124-cao-2011-10-13-conditions p-67c3598c414a0f595ec91698 (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 36. In afwijking op artikel 35, 1 ste lid heeft Article 36. Par dérogation à l'article 35, 1 er alinéa,
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 28
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-167b1a9f743ac0ebbba20037 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
au-dessus du vide et à plus de 15 mètres de hauteur pour autant de ruimte en meer dan 15 meter hoog voorzover de arbeiders zich
que les ouvriers se trouvent sur des échelles suspendues, bevinden op hangladders, hangende loopplanken, hangbruggen of
des passerelles suspendues, des ponts suspendus ou des échafaudages hangsteigers ................................................................................................. 10
suspendus ..................................................................................................... 10
Les travaux exécutés dans les corniches sont exclus. Werken in de dakgoten zijn uitgesloten.
Les suppléments de salaires pour le placement et l’enlèvement De loonbijslagen voor het oprichten en het afbreken van steigers
d’échafaudages au-dessus de 15 mètres de vide et pour le travail aux meer dan 15 meter in de ruimte en voor werken aan dakgoten op
corniches, sur échelles, passerelles, ponts et échafaudages suspendus ne hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn
sont pas applicables aux travaux exécutés par des ouvriers couvreurs. niet van toepassing voor de werken uitgevoerd door de dakdekkers.
Les pourcentages indiqués doivent être calculés sur le salaire De aangeduide percentages moeten berekend worden op het rege-
conventionnel et ne doivent être payés qu’aux seuls ouvriers travaillant lingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die
aux diverses hauteurs citées et pour les heures consacrées à ces travaux. werken op de verschillende aangeduide hoogten en voor de uren die
aan deze werken besteed worden.
II. Travaux insalubres, incommodes ou pénibles II. Ongezonde, hinderlijke of lastige werken
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-66bcf6b3bc44746783360b19 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens
de ce genre de prestations que les suppléments de salaires indiqués ne de bijzondere aard van deze werken alleen maar verschuldigd voor de
sont dus que pour le temps pendant lequel les travaux en cause sont tijd waarin bedoelde werken worden uitgevoerd.
réellement effectués.
A. Liste des travaux insalubres A. Lijst der ongezonde werken
Supplément de salaire à accorder p.c. Toe te kennen loonbijslag pct.
Travail au chalumeau à gaz ou à l’arc électrique sur métaux ayant été Werken met de steekvlam met gas of met elektrische boogvlam op
peints, galvanisés ou plombés .................................................................. 10 geschilderde, gegalvaniseerde of verloodde metalen .......................... 10
Travaux de peinture au pistolet et de vaporisation ......................... 10 Pistoolschilderwerken en verstuivingwerken .................................. 10
Travail au pistolet dans les travaux de plafonnage ......................... 10 Het werk met pistool in de stukadoorwerken ................................. 10
Nettoyage au jet de sable ...................................................................... 10 Reinigen met zandstralen ...................................................................... 10
Travail effectué par les ouvriers affectés à l’épandage à la lance de Werk uitgeoefend door arbeiders die met de spuit koolwaterstof-
produits hydrocarbonés (goudron ou bitume) sous forme liquide et houdende producten (teer of bitumen) in de vorm van vloeistof en
sous pression ou qui sont en contact direct avec ces produits .......... 10 onder druk spreiden, of die rechtstreeks in contact komen met die
producten ..................................................................................................... 10
Travail à la disqueuse si le travail est fait de manière continue Het werken met een snijschijf als tenminste 1 uur lang ononder-
pendant au moins 1 heure d’affilée ......................................................... 10 broken wordt gewerkt ............................................................................... 10
Vidage des sacs de ciment dans la bétonnière ............................... 12,5 Het uitgieten van zakken cement in de betonmolen .................... 12,5
Manipulation du ciment en vrac lorsqu’il n’y a pas d’installations Behandeling van los cement wanneer er geen speciale installaties zijn
spéciales et que l’ouvrier est sérieusement exposé aux poussières de en de arbeider ernstig blootgesteld is aan stuivend cement ........... 12,5
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-e2e8b457c1ae1751f7cca34f (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
ciment ........................................................................................................ 12,5
24702 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
Travaux importants de décapage de plafonnage effectués par des Belangrijke schraapwerkzaamheden op stukadoorswerken door arbei-
ouvriers plafonneurs ............................................................................... 12,5 ders stukadoors ........................................................................................ 12,5
Imprégnation des bois par trempage avec des produits nocifs et/ou Impregneren van hout door bevochtiging met schadelijke producten
façonnage des bois ainsi traités ............................................................... 15 en/of bewerking van het aldus behandelde hout ................................... 15
Ce supplément de salaire n’est pas applicable aux ouvriers- Deze loonbijslag is niet toepasselijk op de dakdekkers.
couvreurs.
Réparation de chaudières (briques réfractaires) ............................... 25 Herstelling van stookketels (vuurvaste stenen) ................................ 25
Travaux de creusage au marteau-pic de puits ou tunnels .............. 25 Graven van putten en tunnels met de kaphamer ............................ 25
Travaux dans les tunnels en service .................................................... 25 Werken in ingebruik zijnde tunnels .................................................... 25
Travaux pour l’exécution desquels l’ouvrier est sérieusement exposé Werken bij de uitvoering waarvan de arbeider op ernstige wijze
au contact de matières organiques en décomposition, à l’influence du blootgesteld is aan aanrakingen met in ontbinding verkerende organi-
feu, de l’eau, des radiations radioactives, des marais, de la boue, des sche stoffen, aan de uitwerkselen van vuur, water, radioactieve
usines, des gaz, de matières corrosives, d’acides, des poussières dans bestralingen, moerassen, slijk, roet, gassen, bijtende stoffen, zuren,
les locaux fermés; travaux de désobstruction d’égouts dans les bâti- stof in gesloten lokalen; werken voor ontstopping van riolen in
ments ............................................................................................................. 25 gebouwen ..................................................................................................... 25
Nettoyage et réparation d’anciennes fosses d’aisance; nettoyage et Reinigen en herstellen van oude beerputten; reinigen en herstellen
réparation de fours industriels dans le cas où se dégageraient des van nijverheidsovens, wanneer deze schadelijke gassen uitwasemen;
émanations nocives; travail au cement-gum à l’extérieur .................. 50 het buitenwerk met het cementgum ....................................................... 50
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-7a5ef7877bc1f9e45de50333 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Goudronnage de fosses d’aisance; travail au cement-gum à l’inté- Het teren van beerputten, het binnenwerk met het cement-
rieur ............................................................................................................. 100 gum ............................................................................................................ 100
B. Liste des travaux incommodes ou pénibles B. Lijst der hinderlijke of lastige werken
Supplément de salaires à accorder p.c. Toe te kennen loonbijslag pct.
Travaux des ouvriers chargés effectivement des travaux de couver- Werkzaamheden van arbeiders belast met werken van effectieve
ture .................................................................................................................. 4 dakbedekking ................................................................................................ 4
Travail des ouvriers calorifugeurs employant l’ouate de verre en Werk van de kalorifugeurs wanneer zij los glaswol gebruiken ...... 5
vrac .................................................................................................................. 5
Maniement du brise-béton, de la dame mécanique ou du marteau Het hanteren van de betonbreker, het mechanische heiblok of de
pneumatique ................................................................................................ 10 pneumatische hamer .................................................................................. 10
Maniement du marteau pneumatique perforateur ou brise béton d’au Bedienen van een pneumatische boorhamer of betonbreker van
moins 15 kilos .............................................................................................. 15 minstens 15 kilo .......................................................................................... 15
Travaux de pavage ................................................................................. 10 Bestratingwerken .................................................................................... 10
Soufflage des joints de pavage par air comprimé ............................ 10 Uitblazen van bestratingsvoegen met samengeperste lucht ......... 10
Travaux d’asphaltage des routes : pour les conducteurs de la Aanleggen van wegenasfalt : voor de bestuurders van de afwerk-
finisseuse, les latteurs, les ratisseurs et les cylindreurs ....................... 10 machine, de aanstampers, de harkers en de walsbestuurders ........... 10
Travaux de stabilisation de sol à la chaux, y compris les chauffeurs Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs
occupés en permanence sur ce genre de chantiers .............................. 25 doorlopend tewerkgesteld op een dergelijke bouwplaats .................. 25
Travail à la lance thermique : Werken met een thermische lans :
- à l’air libre ............................................................................................. 25 - buiten ...................................................................................................... 25
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6606ba3411b9e510e733ee83 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
- à l’intérieur ............................................................................................ 50 - binnen ..................................................................................................... 50
Travail dans l’air comprimé : Werken in samengeperste lucht :
Pression de : Druk van :
2
- 0 à 1 250 g/cm .................................................................................... 50 - 0 tot 1 250 g/cm2 .................................................................................. 50
2
- 1 251 à 2 000 g/cm ........................................................................... 100 - 1 251 tot 2 000 g/cm2 ......................................................................... 100
- 2 001 à 2 500 g/cm2 ........................................................................... 200 - 2 001 tot 2 500 g/cm2 ......................................................................... 200
2
- 2 501 à 3 000 g/cm ........................................................................... 300 - 2 501 tot 3 000 g/cm2 ......................................................................... 300
Les prestations réclamées des ouvriers sont les suivantes : De volgende prestaties worden van de arbeiders gevraagd :
Pression de : Druk van :
- 0 à 1 250 g/cm2 : 3 équipes de 8 heures; - 0 tot 1 250 g/cm2 : 3 ploegen van 8 uur;
- 1 251 à 2 000 g/cm2 : 4 équipes de 6 heures; - 1 251 tot 2 000 g/cm2 : 4 ploegen van 6 uur;
2
- 2 001 à 2 500 g/cm : 6 équipes de 4 heures; - 2 001 tot 2 500 g/cm2 : 6 ploegen van 4 uur;
- 2 501 à 3 000 g/cm2 : 8 équipes de 3 heures; - 2 501 tot 3 000 g/cm2 : 8 ploegen van 3 uur.
Pour les travaux où l’on se sert de bottes ou de cuissardes, celles-ci Voor de werken waarbij men zich bedient van botten of dijlaarzen,
doivent être fournies par l’employeur. moeten deze door de werkgever verschaft worden.
III. Cumul des suppléments de salaires pour travaux spéciaux III. Samenvoeging van de loonbijslagen voor bijzondere werken
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2e0e9c2149be74c81b5839dc (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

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
Inhoudstafel van 11 oktober 2012
Numac : 2012012040
2012012040
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-d48b0ff3e2349efc67b77c9a (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f570259461c14d93bcf677e9 (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6c0f9d22cc19a38477e939f5 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Art. 4. Dans certains cas les suppléments de salaires prévus aux Art. 4. In bepaalde gevallen kan men de loonbijslagen bepaald bij de
articles 2 et 3 peuvent être cumulés. artikelen 2 en 3 samenvoegen.
Toutefois, le cumul des suppléments n’est pas possible entre les Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de
travaux énumérés dans un même article. De plus, le cumul ne peut in eenzelfde artikel vermelde werken. Bovendien mag de samenvoe-
conduire à un supplément de salaire total supérieur à 50 p.c. du salaire ging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct.
normal. van het normale loon overschrijdt.
Comme pour les articles 2 et 3, c’est en raison de la nature spéciale de Net als bij de artikelen 2 en 3 zijn deze loonbijslagen, wegens de
ce genre de prestations que ces suppléments de salaire sont uniquement bijzondere aard van deze werken, alleen maar verschuldigd voor de tijd
dus pour le temps pendant lequel les travaux en cause sont réellement waarin bedoelde werken inderdaad worden uitgevoerd.
effectués.
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24703
CHAPITRE III. — Travail en équipes successives HOOFDSTUK III. — Arbeid in opeenvolgende ploegen
```

### social-security-act-1969 p-b0d297c1dd06f51a184825ca (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 22quater.<ingevoegd bijW 2008-12-22/32, art. 71; Inwerkingtreding : 01-01-2009> [1 Wanneer een sociaal controleur, inspecteur of een officier van gerechtelijke politie]1 vaststelt dat een werkgever de onmiddellijke aangifte van tewerkstelling bedoeld bij het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, voor een bepaalde werknemer niet heeft gedaan, brengt hij de Rijksdienst voor sociale zekerheid daarvan in kennis, volgens de nadere regels bepaald door de Rijksdienst.
Op deze basis bepaalt de Rijksdienst voor sociale zekerheid ambtshalve, in de vorm van een rechtzetting, het bedrag van een solidariteitsbijdrage berekend op een forfaitaire basis gelijk aan het drievoud van de basisbijdragen op het gemiddeld minimum maandinkomen bedoeld in artikel 3, eerste lid, van de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 houdende wijziging en coördinatie van de collectieve arbeidsovereenkomsten nr. 21 van 15 mei 1975 en nr. 23 van 25 juli 1975 betreffende de waarborg van een gemiddeld minimum maandinkomen.
Het aldus berekend bedrag mag niet kleiner zijn dan 2 500 euro. Dit bedrag is gekoppeld aan het gezondheidsindexcijfer van de maand september 2008 (111,15).
In afwijking van het tweede lid, moet de werkgever die de materiële onmogelijkheid om de voltijdse arbeidsprestaties uit te voeren inroept, de elementen overleggen die het mogelijk maken de door de werknemer werkelijk uitgevoerde prestaties vast te stellen. Het bedrag van de solidariteitsbijdrage wordt dan verhoudingsgewijs verminderd.
Het bedrag van de solidariteitsbijdrage wordt verminderd met de bijdragen verschuldigd voor de daadwerkelijk aangegeven prestaties van de betrokken werknemer.
Dit bedrag moet worden aangerekend op het kwartaal tijdens hetwelk de prestaties van de werknemer werden vastgesteld.
Het bedrag van de aldus vastgestelde schuldvordering wordt aan de werkgever meegedeeld per aangetekende brief.
----------
(1)<W 2009-12-23/04, art. 63, 039; Inwerkingtreding : 01-01-2010>
```

### social-security-act-1969 p-a8b14b157371f09d0516f504 (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 23. § 1.De bijdrage van de werknemer wordt door de werkgever bij iedere betaling van het loon ingehouden.
Deze is aan de Rijksdienst voor maatschappelijke zekerheid die bijdrage verschuldigd, samen met de zijne.
§ 2. Die bijdragen moet de werkgever binnen de door de Koning vastgestelde termijnen, om de drie maanden aan gezegde Rijksdienst overmaken, onder voorbehoud van het bepaalde bij § 3. (De Koning kan de werkgevers of bepaalde categorieën van werkgevers verplichten een deel van de verschuldigde bijdragen, op een door Hem te bepalen wijze, als voorschot te storten vóór de driemaandelijkse vervaldag. De modaliteiten van berekening van het voorschot kunnen verschillen volgens de categorie waartoe de werkgevers behoren of volgens hun activiteit.) <W 1989-07-06/30, art. 20, 003; Inwerkingtreding : 01-04-1990>
§ 3.(Een gedeelte van (8,75 pct.) begrepen in de bij letter f, 1°, van § 2 van artikel 17 bedoelde bijdrage van (14,75 pct.) wordt slechts jaarlijks op de door de Koning bepaalde datum gestort. <M.B. 9-03-1977, art. 2>
De Koning kan echter de driemaandelijkse betaling van het geheel of van een deel van dit gedeelte voorschrijven:
a) voor alle werkgevers, na advies van de Nationale Arbeidsraad;
b) voor bepaalde bedrijfssectoren op voorstel van de betrokken paritaire comités.) <W 26-03-1970, art. 23>
```

### social-security-act-1969 p-cc097c730202681e7bde402c (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 24. De door de werkgevers voor het nakomen van hun verplichtingen jegens de Rijksdienst voor maatschappelijke zekerheid aan te wenden wijze van betaling wordt bij koninklijk besluit vastgesteld.
```

### social-security-act-1969 p-b5837831c730289f5e058f5b (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 17. De bijdragevoeten en de grenzen ten belope waarvan het loon van de werknemer in aanmerking komt voor de berekening ervan, worden vastgesteld op de volgende wijze:
§ 1. Ten aanzien van de werknemersbijdrage:
1° indien het een handarbeider betreft:
a)(5,75 pct. van het bedrag van zijn loon bestemd voor de rust- en overlevingspensioenregeling voor werknemers; deze bijdragevoet wordt vanaf 1 juli 1970 op 6 pct. gebracht) <W 23-12-1969, art. 2, 1°>
b)(1,10 pct. van zijn tot (34 500) F per maand begrensd loon, bestemd voor de regeling van de verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen). Op deze grens van (34 500) F wordt vanaf (1 januari 1980), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 16-07-1974, art. 1, 1°> <W 08-08-1980, art. 124>
c)(1,20 pct. van het bedrag van zijn loon, begrensd tot (34 500) frank per maand, bestemd voor de regeling ter zake van arbeidsvoorziening en werkloosheid. Op deze grens van (34 500) frank wordt vanaf (1 januari 1981), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 24-12-1974, art. 2, 2°> <KB 24-12-1980, art. 1, 1° en 3°>
d)(1,80 pct. van het bedrag van zijn loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging) <W 20-12-1974, art. 51, 1°>
2° indien het een hoofdarbeider betreft:
a)(5,75 pct. van het bedrag van zijn tot (34 500) frank per maand begrensd loon, bestemd voor de rust- en overlevingspensioenregeling voor werknemers.) <KB 24-12-1980, art. 1, 2° en 3°>
Deze bijdragevoet wordt op 6 pct. gebracht vanaf 1 juli 1975. Op deze grens van (34 500) frank wordt vanaf (1 januari 1981), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 24-12-1974, art. 2, 3°> <KB 24-12-1980, art. 1, 2° en 3°>
b)(0,70 pct. van zijn tot (34 500) F per maand begrensd loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen). Op deze grens van (34 500) F wordt vanaf (1 januari 1980), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 16-07-1974, art. 1, 2°> <W 08-08-1980, art. 124>
c)(1,20 pct. van het bedrag van zijn loon, begrensd tot (34 500) frank per maand, bestemd voor de regeling ter zake van arbeidsvoorziening en werkloosheid. Op deze grens van (34 500) F wordt vanaf (1 januari 1981), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit. <W 24-12-1974, art. 2, 5°> <KB 24-12-1980, art. 1, 1° en 3°>
d)(1,80 pct. van het bedrag van zijn loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging)). <W 20-12-1974, art. 51, 2°>
§ 2. Ten aanzien van de werkgeversbijdrage:
1° voor de tewerkstelling van een handarbeider:
a)(7,50 pct. van het bedrag van zijn loon bestemd voor de rust- en overlevingspensioenregeling voor werknemers; deze bijdragevoet wordt vanaf 1 juli 1970 op 8 pct. gebracht) <W 23-12-1969, art. 4, 1°>
b)(1,80 pct. van zijn tot (34 500) F per maand begrensd loon, bestemd voor de regeling van de verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen). Op deze grens van (34 500) F wordt, vanaf (1 januari 1980), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 16-07-1974, art. 1, 3°> <W 08-08-1980, art. 124>
c)(1,70 pct. van het bedrag van zijn loon, begrensd tot (34 500) frank per maand, bestemd voor de regeling ter zake van arbeidsvoorziening en werkloosheid. Op deze grens van (34 500) F wordt vanaf (1 januari 1981), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 24-12-1974, art. 2, 7°> <KB 24-12-1980, art. 1, 1° en 3°>
d)(3,75 pct. van het bedrag van zijn loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging)) <W 20-12-1974, art. 51, 3°>
e)(7,75 pct. van het bedrag van zijn loon, bestemd voor de regeling van de kinderbijslag voor werknemers;) (...) <W 05-01-1976, art. 107> <KBN131 30-12-1982, art. 11>
```

### social-security-act-1969 p-559b6ef63bb67b0fb5541810 (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
f)(14,75 pct.) van het bedrag van zijn loon, bestemd voor de jaarlijkse vakantie van de werknemers <KB 09-03-1977, art. 1>
2° voor de tewerkstelling van een hoofdarbeider:
a)(8 pct. van het bedrag van zijn tot (34 500) frank per maand begrensd loon, bestemd voor de rust- en overlevingspensioenregeling voor werknemers. Op deze grens van (34 500) frank wordt vanaf (1 januari 1981), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld bij een in Ministerraad overlegd besluit.) <W 24-12-1974, art. 2, 9°> <KB 24-12-1980, art. 1, 2° en 3°>
b)(1,80 pct. van zijn tot (34 500) F per maand begrensd loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen). Op deze grens van (34 500) F wordt, vanaf (1 januari 1980), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 16-07-1974, art. 1, 5°> <W 08-08-1980, art. 124>
c)(1,70 pct. van het bedrag van zijn loon, begrensd tot (34 500) frank per maand, bestemd voor de regeling ter zake van arbeidsvoorziening en werkloosheid. Op deze grens van (34 500) F wordt vanaf (1 januari 1981) op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 24-12-1974, art. 2, 11°> <KB 24-12-1980, art. 1, 1° en 3°>
d)(3,75 pct. van het bedrag van zijn loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging)) <W 20-12-1974, art. 51, 4°>
e)(7,72 pct. van het bedrag van zijn loon, bestemd voor de regeling van de kinderbijslag voor werknemers;) (...) <W 05-01-1976, art. 107> <KBN131 30-12-1982, art. 11>
De bijdrage van de werkgever wordt berekend op het geheel van de voor elke categorie van werknemers uitbetaalde lonen.
§ 3. Voor de inning van de bijdragen verschuldigd voor de handarbeiders en bestemd voor de rust- en overlevingspensioenregeling, kan de Koning, ten vroegste met ingang van 1 januari 1974, een loongrens invoeren welke gelijk is aan degene die op dat ogenblik van kracht is voor de hoofdarbeiders. Deze grens kan jaarlijks door de Koning worden aangepast, rekening houdend met de evolutie van de werkelijke lonen.
§ 4. De Koning kan bij een in Ministerraad overlegd besluit en na het advies van de Nationale Arbeidsraad te hebben ingewonnen, de grenzen van 16 375 frank en 27 075 frank vastgesteld in de artikelen 15 en 17, eenmaken door de eerste van deze grenzen te brengen tot het bedrag van de tweede.
Wanneer de Koning gebruik maakt van deze macht kan Hij, door hetzelfde besluit, de percentages verminderen, van de bijdragen die op de aldus verhoogde grens worden berekend) <W 24-12-1974, art. 2, 13°>
(§ 5. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de werkgevers van de sectoren die gelegenheidswerknemers tewerkstellen in de zin van de uitvoeringsbesluiten van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die onderworpen zijn aan het geheel der regelingen als bedoeld in artikel 21, § 1, van de wet van 29 juni 1981 en voor de categorieën werknemers die Hij bepaalt, volledig of gedeeltelijk vrijstellen van één of meerdere bijdragen bedoeld bij § 2, 1°, van dit artikel.) <W 2007-04-27/35, art. 43, 031; Inwerkingtreding : 01-04-2007>
```

### social-security-act-1969 p-4d4abcb6c44a7d59ff4c1d85 (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 18. De bijdragen worden berekend zonder dat rekening wordt gehouden met frankgedeelten van minder dan vijftig centiemen.
Frankgedeelten van vijftig centiemen of meer worden voor één frank gerekend.
De afronding op een frank naar boven of naar beneden geschiedt op het gezamenlijk te storten bedrag.
Afdeling 2. - Verdeling.
```

### social-security-principles-act-1981 p-06b89f17a6307951b405bd32 (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 38.<KBN96 28-09-1982, art. 1>
§ 1.
De sociale zekerheidsbijdragen worden berekend op grond van het volledig loon van de werknemer, bedoeld bij artikel 23.
[60 De bijdragen bedoeld in artikel 38, § 3, 1° of 2° of 3°, en § 3bis, zijn niet verschuldigd op het deel van het basisloon dat een grensbedrag per kwartaal overschrijdt. Dit grensbedrag wordt verhoogd met 2 % voor elke verhoging van de loongrenzen bedoeld in artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, ten gevolge van de koppeling aan de index zoals bedoeld in artikel 2, § 2, derde lid, van voornoemde wet van 20 december 1999, met ingang van het kwartaal dat volgt op het kwartaal waarin deze loongrenzen verhoogd worden of, indien deze verhoging samenvalt met het begin van een kwartaal, met ingang van dat kwartaal.
De Koning bepaalt, bij een in Ministerraad overlegd besluit, wat wordt begrepen onder het begrip basisloon en legt eveneens het grensbedrag vast.
In geval voornoemde overschrijding een gevolg is van meerdere tewerkstellingen, zoals bepaald in artikel 2, eerste lid, 1°, van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen, bij eenzelfde werkgever, wordt het grensbedrag evenredig verdeeld over de tewerkstellingen volgens de verhouding van het basisloon van de tewerkstelling in het kwartaal en het totale basisloon van al de tewerkstellingen van de werknemer samen over het kwartaal.]60
[63 De bepalingen van het tweede tot en met vierde lid zijn niet van toepassing op het loon van betaalde sportbeoefenaars of beroepswielrenners tewerkgesteld door de werkgevers bedoeld in artikel 353bis/16 van de programmawet (I) van 24 december 2002.]63
§ 2.
De bijdragevoeten van de werknemersbijdragen worden vastgesteld als volgt :
1° (7,5 pct.) van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) rust- en overlevingspensioenregeling van de werknemers; (Voor mijnwerkers en ermee gelijkgestelden tewerkgesteld in de ondergrond van de mijnen of steengroeven met ondergrondse winning wordt deze bijdragevoet op 8,50 pct. gebracht;) <KBN214. 30-9-1983, art. 1, 1°> <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald > <W 2002-12-24/31, art. 153, 052; Inwerkingtreding : 01-01-2003>
2° 1,15 pct. van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen); (Voor mijnwerkers en ermee gelijkgestelden wordt deze bijdragevoet op 0,15 pct. gebracht;) <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald > <W 2002-12-24/31, art. 153, 052; Inwerkingtreding : 01-01-2003>
3° 0,87 pct. van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) regeling inzake arbeidsvoorziening en werkloosheid; <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald >
4° (3,55 pct.) van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging). <W 1992-06-26/30, art. 11, 023; Inwerkingtreding : 01-07-1992> <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald >
(5° 1,00 pct. van het bedrag van het loon van de werknemers onderworpen aan de regeling van de invaliditeitspensioenen voor de mijnwerkers en ermee gelijkgestelden;) <W 2002-12-24/31, art. 153, 052; Inwerkingtreding : 01-01-2003>
§ 3.
De bijdragevoeten van de werkgeversbijdragen worden vastgesteld als volgt :
1° [22 Een basiswerkgeversbijdrage van 24,92 % is verschuldigd voor alle werknemers met uitzondering van de werknemers bedoeld in de bepalingen onder 2° en 3° hieronder.
Voor de categorieën van werknemers voor wie de toepassing van de wet beperkt is op basis van artikel 2, § 1, 2° van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt de verschuldigde werkgeversbijdrage berekend door voor elke niet toepasselijke regeling de overeenkomstige bijdragevoet opgesomd in de bepaling onder 4° hieronder af te trekken.]22
2° [22 Voor de werknemers die tewerkgesteld zijn door een private persoon die een instelling voor onderwijs, een dienst voor school- en beroepsoriëntering of een psycho-medisch-sociaal centrum inricht en die niet met eigen middelen worden betaald, of die deel uitmaken van het academisch personeel van een universiteit, of die tewerkgesteld zijn door het Rijk, de Gemeenschappen, de Gewesten, alsmede de instellingen van openbaar nut en de autonome overheidsbedrijven die er van afhangen, met uitzondering van de autonome overheidsbedrijven bedoeld in artikel 1, § 4, van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, is een basiswerkgeversbijdrage van 24,82 % verschuldigd.
Indien zij evenwel vallen onder de toepassing van de artikelen 7, 8, 9 of 11 tot 14 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en zij vastbenoemd zijn of in sta-tutair verband werken, is een basiswerkgeversbijdrage verschuldigd van 17,82 % .
```

### social-security-principles-act-1981 p-ad8c4ad75043c7a378639488 (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Hetzelfde percentage is van toepassing voor de personen die voldoen aan de voorwaarden van artikel 4 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
Voor de categorieën van werknemers voor wie de toepassing van de wet beperkt is op basis van artikel 2, § 1, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt de verschuldigde werkgeversbijdrage berekend door voor elke niet toepasselijke regeling de overeenkomstige bijdragevoet opgesomd in de bepaling onder 4° hieronder af te trekken;]22
3° [22 Voor de werknemers die tewerkgesteld zijn door de provinciale en plaatselijke besturen die [34 ...]34, is een ba-siswerkgeversbijdrage van 23,07 % verschuldigd.
Voor de categorieën van werknemers voor wie de toepassing van de wet beperkt is op basis van artikel 2, § 1, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt de verschuldigde werkgeversbijdrage berekend door voor elke niet toepasselijke regeling de overeenkomstige bijdragevoet opgesomd in de bepaling onder 4° hieronder af te trekken;]22
4° [22 Voor de toepassing van de bepalingen onder 1°, 2° en 3° in fine worden de overeenkomstige bijdragevoeten als volgt bepaald :
Pensioenen : 8,86 %
ZIV-uitkeringen : 2,35 %
Werkloosheid : 1,46 %
Gezondheidszorg : 3,80 %
Beroepsziekten : 1,00 %
Arbeidsongevallen : 0,30 %;]22
5° [34 0,17 % van het bedrag van het loon van de werknemer bestemd voor de regeling van de beroepsziekten in de overheidssector; deze bijdrage bedoeld bij artikel 56, 3°, van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, gecoördineerd op 3 juni 1970, is verschuldigd door elke werkgever bedoeld bij artikel 1, § 1, derde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De door het eerste lid bedoelde werkgeversbijdrage is niet verschuldigd voor de personen, bedoeld bij de artikelen 17 en 17bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]34
6° [22 ...]22;
7° [22 ...]22;
8° wat de handarbeiders (en de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken) betreft, (16,27) pct. van hun loon, bestemd voor de (wettelijke vakantie) van de handarbeiders. Een gedeelte van (10,27) pct. begrepen in deze bijdrage wordt slechts jaarlijks gestort in de loop van het jaar dat volgt op het vakantiedienstjaar op de datum vastgesteld door de Koning en volgens de modaliteiten die Hij bepaalt. <W 2001-05-22/36, art. 9, 050; Inwerkingtreding : 01-01-2001> <KB 2001-06-10/58, art. 9, 052; Inwerkingtreding : 01-01-2003> <W 2002-12-04/31, art. 174, 058; Inwerkingtreding : 01-07-2003>
[26 Het bijdragepercentage van 16,27 pct., bedoeld in de eerste zin, wordt vervangen als volgt :
- 16,10 pct. vanaf het 2de kwartaal 2015;
- 15,92 pct. vanaf het 1ste kwartaal 2016;
- 15,88 pct. vanaf het 1ste kwartaal 2017;
```

### social-security-principles-act-1981 p-b887e2b013bf7a148b829bc9 (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
- 15,84 pct. vanaf het 1ste kwartaal 2018.]26
[11 De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad de in het eerste lid bedoelde bijdragevoet verminderen op de door Hem bepaalde wijze [49 mits aan de volgende cumulatieve voorwaarden is voldaan:
1° de totale nominale waarde van de maatregelen die zijn aangemeld als beperkt steunbedrag in de zin van de mededeling van de Commissie van 19 maart 2020 betreffende de tijdelijke kaderregeling inzake staatssteun ter ondersteuning van de economie vanwege de huidige COVID-19-uitbraak, laatstelijk gewijzigd op 28 januari 2021, onder het algemene plafond van 1,8 miljoen euro per onderneming blijft;
2° de onderneming is op 31 december 2019 geen "onderneming in moeilijkheden" in de zin van artikel 2, punt 18, van Verordening (EU) nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard.]49.]11
[49 In afwijking van paragraaf 3, 2°, kan de vervanging van het bijdragepercentage worden toegekend aan micro- of kleine ondernemingen in de zin van bijlage I bij Verordening (EU) nr. 651/2014 van de Commissie van 17 juni 2014 die op 31 december 2019 reeds in moeilijkheden verkeerden, op voorwaarde dat zij niet het voorwerp uitmaken van een collectieve insolventieprocedure overeenkomstig boek XX van het Wetboek van economisch recht en geen reddingssteun hebben ontvangen waarvoor de lening niet is terugbetaald of de garantie niet is vrijgegeven tegen 15 juni 2021, noch herstructureringssteun waarvoor het plan niet is voltooid tegen 15 juni 2021.
Voor de werkgevers voor wie de toepassing van het derde lid leidt tot een vermindering van de bijdragen met een bedrag dat, opgeteld bij de bedragen van de maatregelen die reeds zijn aangemeld als beperkt steunbedrag in de zin van de mededeling van de Commissie van 19 maart 2020, gelijk is aan of groter is dan het algemene plafond bedoeld in het derde lid, 1°, worden de percentages van 5,57 p. c. en 0,00 p.c. verhoogd tot respectievelijk 15,84 p.c. en 10,27 p.c. voor de beloningen die, indien de in het eerste en tweede lid bedoelde bijdragepercentages waren toegepast, hoger zouden liggen dan de loonmassa waarvan is uitgegaan voor de berekening van het algemene maximum van 1,8 miljoen euro.
De krachtens het vorige lid verschuldigde bedragen worden aan de Rijksdienst betaald uiterlijk op de dertigste dag na de bekendmaking in het Belgisch Staatsblad van de wet van 23 november 2021 houdende wijziging van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voorvloeit, gecoördineerd op 3 juni 1970 en tot wijziging van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.]49
9° [12 1,60 procent van het bedrag van het loon van de werknemer; deze bijdrage is verschuldigd door elke werkgever met betrekking tot de werknemers voor wie hij onder de toepassing van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971, valt [13 , met uitzondering van :
1° de gesubsidieerde contractuelen bedoeld in hoofdstuk II van titel III van de programmawet van 30 december 1988;
2° de gesubsidieerde contractuelen bedoeld in het koninklijk besluit nr. 474 van 28 oktober 1986 tot opzetting van een stelsel van door de Staat gesubsidieerde contractuelen bij sommige plaatselijke besturen;
3° de contractuele werknemers ter vervanging van ambtenaren die genieten van de onderbreking van de beroepsloopbaan ingevoerd door de artikelen 99 tot 107 van de herstelwet van 22 januari 1985 houdende sociale bepalingen;
4° de contractuele werknemers bedoeld in artikel 9, § 1, artikel 10quater, § 1, en artikel 12, § 1, van de wet van 10 april 1995 betreffende de herverdeling van de arbeid in de openbare sector;
5° de contractuele werknemers tewerkgesteld ter vervanging van de personeelsleden bedoeld in artikel 4 van de wet van 19 juli 2012 betreffende de vierdagenweek en het halftijds werken vanaf 50 of 55 jaar in de openbare sector;
6° de werknemers tewerkgesteld met toepassing van artikel 60, § 7, van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn.]13
Van deze bijdrage zijn vrijgesteld de werkgevers die gemiddeld minder dan 10 werknemers tewerkstelden gedurende een te bepalen referteperiode
Deze referteperiode en de wijze waarop het gemiddelde van de tijdens deze referteperiode tewerkgestelde werknemers wordt berekend, worden bepaald door de Koning.
Evenmin is de bijdrage van 1,60 procent van het bedrag van het loon van de werknemers, verschuldigd door de Fondsen voor bestaanszekerheid die, vóór 30 september 1983, lonen uitbetaalden als derde betalers in toepassing van artikel 43 van de wet van 27 juni 1969 en die het voordeel, voorzien in artikel 35 van de wet van 29 juni 1981, niet genoten.
De opbrengst van de bijdrage van 1,60 procent wordt aangewend voor de financiering van de regelingen van het Globaal Beheer, bedoeld in artikel 21, § 2.
Voor de toepassing van dit punt van het huidige lid, wordt onder werknemers verstaan de werknemers verbonden door een arbeidsovereenkomst alsmede de erkende leerlingen en de werknemers die uitsluitend aan de sector der geneeskundige verzorging onderworpen zijn. Bij het bepalen van het aantal werknemers dienen ook begrepen te worden de werknemers wiens arbeid geschorst is om een wettige oorzaak overeenkomstig de bepalingen van titel I, hoofdstuk III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, met uitzondering van de werknemers in volledige beroepsloopbaanonderbreking.
10° 1,00 procent van het bedrag van het loon van de werknemers onderworpen aan de regeling van de invaliditeitspensioenen voor de mijnwerkers en ermee gelijkgestelden.
```

### social-security-principles-act-1981 p-860b323202ab71e1337e612e (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
[22 11° 1,40 % van het bedrag van het loon van de werknemer; deze bijzondere bijdrage is verschuldigd door elke werkgever voor de werknemers die beantwoorden aan de criteria van de bepaling onder 2°, lid 2.]22
Met uitzondering van 9° bepaalt de Koning voor de toepassing van lid 1 wat onder " werknemers " wordt verstaan.]12
[18 ...]18
(§ 3bis.
(Er wordt een loonmatigingsbijdrage ingevoerd die gelijk is aan de som van 5,67 % van het bedrag van het loon van de werknemer en 5,67 % van het bedrag van de [31 verschuldigde basiswerkgeversbijdrage]31.) <W 1988-12-30/31, art. 12, 014; Inwerkingtreding : 01-01-1989>
[31 Het percentage verkregen overeenkomstig het eerste lid wordt verhoogd met 0,40 pct. indien de werknemer [45 die niet valt onder categorie 1 of categorie 3 zoals bepaald bij artikel 330 van de programmawet (I) van 24 december 2002]45 onder de toepassing valt van de wetten op de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971.]31
[45 Voor de categorieën 1 en 3 zoals bepaald in artikel 330 van de programmawet (I) van 24 december 2002 wordt de loonmatigingsbijdrage vastgesteld op de som van 4,27 % van het bedrag van het loon van de werknemer en 4,27 % van het bedrag van de verschuldigde basiswerkgeversbijdrage vanaf 1 januari 2018.]45
(De loonmatigingsbijdrage is verschuldigd door elke werkgever met betrekking tot de werknemers op wie één van de onder § 2, 1° tot 4°, vermelde bijdragen van toepassing is, met uitsluiting evenwel van de werknemers of personeelsleden die rechtstreeks ten laste van de Rijksbegroting worden bezoldigd. De Koning kan bij in Ministerraad overlegd besluit, en na advies van het Beheerscomité van de Rijksdienst voor Sociale Zekerheid, ook andere werknemers uitsluiten onder de voorwaarden die Hij bepaalt of in bijzondere berekeningsmodaliteiten voorzien van de bijdrage die door de werkgevers voor bepaalde werknemers verschuldigd is.) <W 1988-12-30/31, art. 13, 014; Inwerkingtreding : 01-01-1989>
(In afwijking van het [45 vierde]45 lid, is de loonmatigingsbijdrage eveneens verschuldigd door de universitaire instellingen bedoeld in artikel 25 van de wet van 27 juli 1971 op de financiering en de controle van de universitaire instellingen, en door de instellingen bedoeld in artikel 46 van dezelfde wet, voor al hun personeelsleden.
(De Koning stelt, bij in Ministerraad overlegd besluit en, na advies van het Beheerscomité van de Rijksdienst voor Sociale Zekerheid, de bijzondere berekeningsmodaliteiten van de loonmatigingsbijdrage vast, verschuldigd aan de Rijksdienst voor Sociale Zekerheid voor het personeel bedoeld in het vorige lid.)) <W 1988-12-30/31, art. 14, 014; Inwerkingtreding : 01-01-1989> <KBN501 1986-12-31/48, art. 2, 011>
De loonmatigingsbijdrage is eveneens verschuldigd door [20 HR Rail]20 voor haar personeelsleden die niet beoogd worden bij het vorige lid. <KB 2004-10-18/32, art. 23, 062 ; Inwerkingtreding : 01-01-2005>
(De opbrengst van de loonmatigingsbijdrage wordt aangewend voor de financiering van de regelingen van het Globaal Beheer, bedoeld in artikel 21, § 2.) <KB 1997-08-08/42, art. 10, 037; Inwerkingtreding : 01-07-1997>
(Voor de aangeslotenen bij de Rijksdienst voor sociale zekerheid van de provinciale en plaatselijke overheidsdiensten worden onder de verschuldigde werkgeversbijdragen eveneens begrepen [23 ...]23 de bijdrage voor beroepsziekten, bedoeld bij artikel 18bis van [23 het koninklijk besluit van 25 oktober 1985, tot uitvoering van hoofdstuk I, sectie 1, van de wet van 1 augustus 1985 houdende sociale bepalingen]23.) <W 1989-07-06/30, art. 6, 016; Inwerkingtreding : 01-01-1987>
[31 Voor de toepassing van deze paragraaf worden de bijdrage als bedoeld in § 3, eerste lid, 9°, en de bijdrage voor de sluiting van ondernemingen toegevoegd aan de basiswerkgeversbijdrage.]31 [45 Het verminderde percentage als bedoeld in het derde lid is niet van toepassing op deze bijdragen.]45
[23 ...]23.
(...) <Lid opgeheveben bij W 2001-07-19/38, art. 12, 051; Inwerkingtreding : 28-07-2001>
(§ 3ter.
[16 A.]16 (Met ingang van 1 januari 1989 wordt een bijzondere bijdrage ingevoerd, die gelijk is aan (8,86) pct. en berekend wordt op alle stortingen die door de werkgevers worden verricht om aan hun personeelsleden of aan hun rechtverkrijgende(n) buitenwettelijke voordelen inzake ouderdom of vroegtijdige dood te verlenen. <W 1992-06-26/30, art. 57, 023; Inwerkingtreding : 01-07-1992>
Worden van de inningsgrondslag van de bijzondere bijdrage van [17 8,86 pct]17 uitgesloten :
1° het persoonlijk aandeel dat door de werknemer wordt betaald voor de samenstelling van buitenwettelijke voordelen inzake ouderdom of vroegtijdige dood;
```

### social-security-principles-act-1981 p-72683a7678a26b353292b6ef (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
De Koning past, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid bedoelde bedrag van 4000 euro aan overeenkomstig het door Hem bepaalde indexmechanisme.
Een voorlopige geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 59 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
Een definitieve geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 60 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
B. De geconsolideerde bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid op trimestriële basis geïnd.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de berekening, aangifte en inning van de bijzondere geconsolideerde loonmatigingsbijdrage bepalen.
C. De bepalingen van het algemene stelstel van de sociale zekerheid voor werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake de betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst, zijn op dit hoofdstuk van toepassing.
D. De opbrengst van de geconsolideerde bijzondere loonmatigingsbijdrage wordt door de voormelde Rijksdienst overgemaakt aan het RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders. ]62
[48 § 3unvicies. De werkgever is een bijzondere bijdrage van 16,5 % verschuldigd op het bedrag van de coronapremie bedoeld in artikel 19quinquies, § 4, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, toegekend vanaf 1 augustus 2021.
[55 De werkgever is een bijzondere bijdrage van 16,5 % verschuldigd op het bedrag van de koopkrachtpremie bedoeld in artikel 19quinquies, § 5, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]55
De bijdragen worden door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdragen wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft de aangiften met verant-woording van de bijdragen, de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor sociale zekerheid, zijn van toepassing.]48
(§ 4. De Koning kan bij een in Ministerraad overlegd besluit dat ten vroegste uitwerking heeft met ingang van 1 april 1984, de bijdragen en de bijdragevoeten bedoeld in artikel 2 van de besluitwet van 10 januari 1945 betreffende de maatschappelijke zekerheid van de mijnwerkers en ermee gelijkgestelden, en het artikel 3 van de besluitwet van 7 februari 1945 betreffende de maatschappelijke zekerheid der zeelieden ter koopvaardij, wijzigen.) <KBN287 1984-03-31/39, art. 4, 002>
(NOTA: bij arrest nr.152/2019 van 24-10-2019 (B.St. 14-11-2019, p.105647), heeft het Grondwettelijk Hof artikel 38, § 3septdecies, tweede en derde lid, zoals aangevuld bij artikel 66 van de programmawet van 25 december 2017, in zoverre de vrijstellingen van de bijdrage die erin worden beoogd, niet van toepassing zijn op de werknemers die in een mechanisme van volledige vrijstelling van prestaties zijn gestapt met toepassing van een individuele of collectieve arbeidsovereenkomst die tussen 28 september 2017 en 29 december 2017 is gesloten.
----------
(1)<W 2009-06-17/01, art. 55, 084; Inwerkingtreding : 01-01-2009>
(10)<W 2013-12-26/08, art. 95, 101; Inwerkingtreding : 01-01-2014>
(11)<W 2013-12-26/08, art. 105, 101; Inwerkingtreding : 01-01-2014>
(12)<W 2009-12-30/01, art. 89, 086; Inwerkingtreding : 10-01-2010>
(13)<W 2014-04-24/44, art. 2, 104; Inwerkingtreding : 01-01-2014>
```

### social-security-principles-act-1981 p-55fc8a3e786fbe58d706d3a7 (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
(14)<W 2014-05-15/35, art. 73, 105; Inwerkingtreding : 01-01-2014>
(15)<W 2009-12-23/04, art. 105, 087; Inwerkingtreding : 01-01-2010>
(16)<W 2011-04-14/06, art. 93, 091; Inwerkingtreding : 06-05-2011>
(17)<W 2011-12-28/01, art. 78, 092; Inwerkingtreding : 01-01-2012>
(18)<W 2012-03-29/08, art. 53, 094; Inwerkingtreding : 01-01-2012; Opheffing : 31-12-2012>
(19)<W 2012-06-22/02, art. 24, 095; Inwerkingtreding : 01-01-2012; Opheffing : 01-01-2016>
(20)<W 2012-06-22/02, art. 26, 095; Inwerkingtreding : 01-01-2016; zie ook art 27, L2>
(21)<W 2012-12-27/06, art. 64, 096; Inwerkingtreding : 01-01-2012>
(22)<W 2014-04-25/77, art. 53, 106; Inwerkingtreding : 01-01-2015>
(23)<W 2014-04-25/77, art. 54, 106; Inwerkingtreding : 01-01-2015>
(24)<W 2014-04-25/77, art. 57, 106; Inwerkingtreding : 01-01-2015>
(25)<KB 2015-05-26/08, art. 1, 108; Inwerkingtreding : 01-01-2016>
(26)<KB 2015-06-07/03, art. 1, 109; Inwerkingtreding : 01-04-2015>
(27)<W 2015-07-20/13, art. 13, 112; Inwerkingtreding : 01-09-2015>
(28)<W 2015-07-20/13, art. 14, 112; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 15>
(29)<W 2015-07-20/13, art. 16, 112; Inwerkingtreding : 01-09-2015>
(30)<W 2015-11-16/05, art. 16, 113; Inwerkingtreding : 01-12-2015>
(31)<W 2015-12-26/04, art. 17, 114; Inwerkingtreding : 01-04-2016>
(32)<W 2012-12-27/06, art. 66, 096; Inwerkingtreding : 01-01-2017>
(33)<W 2016-05-16/01, art. 26, 117; Inwerkingtreding : 01-04-2016>
```

### social-security-principles-act-1981 p-9ff1001e8a92d80c756ea288 (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
(34)<W 2016-07-10/03, art. 36, 120; Inwerkingtreding : 01-01-2017>
(35)<W 2017-09-30/01, art. 2, 125; Inwerkingtreding : 01-01-2017>
(36)<W 2017-09-30/01, art. 5, 125; Inwerkingtreding : 01-01-2019>
(37)<W 2017-12-25/01, art. 27, 126; Inwerkingtreding : 01-01-2018>
(38)<W 2017-12-25/01, art. 28, 126; Inwerkingtreding : 01-01-2018>
(39)<W 2017-12-25/01, art. 42, 126; Inwerkingtreding : 01-01-2018>
(40)<W 2017-12-25/01, art. 66, 126; Inwerkingtreding : 01-01-2018>
(41)<W 2018-03-30/32, art. 22, 128; Inwerkingtreding : 01-01-2018>
(42)<W 2018-12-21/49, art. 66, 131; Inwerkingtreding : 01-01-2019>
(43)<W 2019-03-17/05, art. 22, 132; Inwerkingtreding : 01-03-2019>
(44)<W 2019-03-17/06, art. 11, 133; Inwerkingtreding : 01-03-2019>
(45)<W 2015-12-26/04, art. 19, 114; Inwerkingtreding : 01-01-2018>
(46)<W 2019-04-07/06, art. 21, 134; Inwerkingtreding : 29-04-2019>
(47)<W 2019-05-26/09, art. 3, 135; Inwerkingtreding : 17-06-2019> <W 2019-05-07/07, art. 10, 136; Inwerkingtreding : 01-04-2019>
(48)<W 2021-07-18/03, art. 56, 139; Inwerkingtreding : 01-08-2021>
(49)<W 2021-11-23/02, art. 7, 140; Inwerkingtreding : 15-06-2021>
(50)<W 2021-11-25/05, art. 34, 141; Inwerkingtreding : 01-10-2021>
(51)<W 2022-11-28/03, art. 1, 143; Inwerkingtreding : 01-01-2023>
(52)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
(53)<W 2022-12-26/01, art. 144, 145; Inwerkingtreding : 01-01-2023>
```

### decree-law-1944-12-28-social-security-workers-fr p-12b2555e2867fd05ad9698a0 (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 2. (abrogé) <L 27-06-1969, art. 50, 1°>
```

### decree-law-1944-12-28-social-security-workers-fr p-cf85679bcf39073977dd561e (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 3.[1 § 1er. Une part de 10,27 p.c. comprise dans la cotisation de 16,27 p.c. visée par l'article 38, § 3, 8°, de la loi du 29 juin 1981 établissant les principes généraux de la sécurité sociale des travailleurs salariés, n'est versée à l'Office national de sécurité sociale qu'annuellement, et ce dans le cours de l'année qui suit l'exercice de vacances, à la date fixée par le Roi. Toutefois, le Roi peut, sur proposition de la commission paritaire compétente, prévoir d'autres modalités de versement pour une part de 8 p.c. comprise dans ces 10,27 p.c.
Il peut aussi, sur proposition de la commission paritaire compétente, décider que cette part de 8 p.c. de la cotisation sera versée à un organisme autre que l'Office national de sécurité sociale.
La cotisation de 16,27 p.c. susvisée est versée directement par l'employeur à la Caisse nationale de vacances pour l'industrie diamantaire pour ce qui concerne les travailleurs de l'industrie et du commerce du diamant.
§ 2. Par dérogation au § 1er, le pourcentage de 16,27 p.c. est toutefois:
a) de 8,27 p.c. lorsqu'une part de 8 p.c. est versée par l'employeur à un organisme autre que l'Office national de sécurité sociale conformément à un autre arrêté royal pris en exécution de l'article 3, § 1er, alinéa 2;
b) de 10,27 p.c. ou de 8,27 p.c. dans le cas visé à l'article 65, § 1er, des lois relatives aux vacances annuelles des travailleurs salariés coordonnées le 28 juin 1971, suivant l'affectation donnée selon cet article, à la cotisation versée au Fonds de sécurité d'existence;
c) de 6 p.c. dans le cas visé à l'article 65, § 2, desdites lois relatives aux vacances annuelles, relatif aux employeurs devant cotiser au Fonds de sécurité d'existence des ouvriers de la construction;
d) de 16,10 p.c. à partir du second trimestre 2015; 15,92 p.c. à partir du 1er trimestre 2016; 15,88 p.c. à partir du 1er trimestre 2017; 15,84 p.c. à partir du 1er trimestre 2018.
§ 3. Le Roi peut, par arrêté délibéré en Conseil des ministres, réduire le taux des cotisations visées aux § § 1er et 2, selon les modalités qu'Il détermine.]1
----------
(1)<L 2023-11-05/04, art. 13, 069; En vigueur : 01-04-2015>
```

### decree-law-1944-12-28-social-security-workers-fr p-0ab24d4b209466e0e18d27b6 (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 4.
<Abrogé par L 2023-11-05/04, art. 14, 069; En vigueur : 01-04-2015>
```

### fps-employment-posting-sheet-pc124-en p-1451bf3bdfa57e2783cc87ec (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 3. A supplementary agreement regulates certain working conditions of the blue collar workers
employed on board the dredging equipment and of the blue collar workers who are employed after the
construction of the dikes, with the exception of those employed in the preparation of the landfill and
the raising of the dikes.
Another supplementary agreement regulates certain working conditions of the blue collar workers
employed in the concrete mills that produce and supply ready-mixed concrete to third parties.
For the cases not envisaged by these supplementary agreements, the current CLA applies.
2.1.2.2 Category I
```

### fps-employment-posting-sheet-pc124-en p-e5eb778782f9f6537dd20f24 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 4: Belong to the category I:
• the workers responsible for the implementation of very simple work, such as cleaning-up the
construction site, cleaning the buildings and of the site hut, as well as activities for which no
specialization is required, such as for moving equipment and materials;
• the workers who begin their working life without having obtained a construction diploma after
full-time education, as well as those who have completed training successfully within the
framework of an industrial apprenticeship or an alternating work-linked training. For these
workers, the employer shall assess and report after nine months, the degree of
professionalism and increase, in case of positive evaluation, the wage to at least those of
Class I A.
2.1.2.3 Category I A
```

### fps-employment-posting-sheet-pc124-en p-96761786145ddd590996d53a (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 5. Belong to the category I A:
• the blue collar workers referred to in Article 4, who demonstrate in the opinion of the employer
more than average ability;
• the blue collar workers who begin their working life and who have obtained a construction
diploma at the end of their full time education. After 6 months their wage amounts minimum
to that of the category II. Within a period of maximum 24 months from the recruitment, they
pass over to the category II A (same employer).The period of 24 months may be reduced by
the employer if the blue collar worker deserves so in his opinion.
JC 124 8
Latest modification: 13/10/2026
• The blue collar workers recruited after completion of an "individuele beroepsopleiding"
(vocational training - IBO via VDAB), a "formation professionnelle individuelle en entreprise"
(individual vocational training in companies - FPle via Bruxelles Formation) and a "Plan
Formation-Insertion" (PFI via FOREM) or an “Individuelle Berufsausbildung im Unternehmen”
(IBU via ADG).
After six months their wage amounts minimum to that of the category II. Within a maximum period of
24 months from recruitment, they shall move to category II A (same employer). At the discretion of the
employer, the period of 24 months can be reduced.
2.1.2.4 Category II
```

### pc124-cao-2014-06-12-worker-categories p-2ecfcfdbc0f61a3e6a642827 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Artikel 3. Een aanvullende overeenkomst regelt be- Article 3. Une convention complémentaire régit cer-
paalde arbeidsvoorwaarden van de aan boord van taines des conditions de travail des ouvriers occupés
het baggermaterieel tewerkgestelde arbeiders, als- à bord du matériel de dragage, ainsi que des ouvriers
mede van de arbeiders die na het aanleggen van de occupés à la déverse après confection des digues, à
deen op het stort zijn tewerkgesteld, met uitzonde- l'exclusion de ceux occupés à la préparation de la
ring van diegenen die tewerkgesteld zijn aan de voor- déverse et au surhaussement des digues.
bereiding van het stort en aan het ophogen van de
dijken.
Een andere aanvullende overeenkomst regelt be- Une autre convention complémentaire régit certaines
paalde arbeidsvoorwaarden van de arbeiders tewerk- des conditions de travail des ouvriers occupés dans
gesteld in de betoncentrales die stortklaar beton pro- les centrales à béton qui produisent et fournissent du
duceren en leveren aan derden. béton préparé à des tiers.
Voor de bij deze aanvullende overeenkonnsten niet Les cas non visés par ces conventions complémen-
beoogde gevallen, geldt de huidige CAO. taires tombent sous l'application de la présente con-
vention collective de travail.
Arbeiderscategorien — CAO — 12/06/2014— CCT — Catégories d'ouvriers — 1
Hoofdstuk 2 — Categorieén van arbeiders: Chapitre 2 — Catégories d'ouvriers:
definities définitions
```

### pc124-cao-2014-06-12-worker-categories p-5949c77240f8785fc55561c2 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Artikel 4. Categorie I Article 4. Catégorie I
Tot de categorie I behoren de arbeiders: Appartiennent à la catégorie I:
de arbeiders die instaan voor de uitvoering van les ouvriers qui sont chargés de l'exécution de tra-
zeer eenvoudige werken, zoals de opruiming van vaux très simples, tels que le déblai du chantier,
de bouwplaats, het reinigen van de gebouwen en le nettoyage des bâtiments et des baraques, ainsi
van de keet, alsmede de uitvoering van werken que de l'exécution de travaux ne nécessitant au-
waarvoor geen enkele specialisatie vereist is, zo- cune spécialisation, tels que la manutention du
als voor het verplaatsen van materieel en materi- matériel et des matériaux;
alen;
de arbeiders die hun beroepsloopbaan beginnen les ouvriers qui entament leur carrière profession-
en die geen bouwdiploma na voltijds onderwijs nelle et qui ne disposent pas d'un diplôme cons-
hebben behaeld, alsook diegenen die een oplei- truction après avoir suivi l'enseignement à temps
ding gevolgd hebben met vrucht in het kader van plein, ainsi que ceux qui ont suivi avec fruit une
het industrieel leerlingenwezen en de elterneren- formation dans le cadre de l'apprentissage indus-
de bouwopleiding. Voor deze arbeiders evalueert triel et l'apprentissage construction. Après 9 mois
de werkgever uiterlijk na 9 maanden de graad van tout au plus, l'employeur évalue le degré de com-
beroepsbekwaamheid en verhoogt, in geval van pétence professionnelle qu'ont atteint ces ouvriers
gunstige evaluatie, het loon tot minimaal dat van et augmente leur salaire dans le cas d'une éva-
categorie I A. luation positive, jusqu'au moins celui de la catégo-
rie I A.
```

### pc124-cao-2014-06-12-worker-categories p-58cee29776f0a9f979466860 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Artikel 5. Categorie I A Article 5. Catégorie I A
Tot de categorie I A behoren: Appartiennent à la catégorie I A:
- de arbeiders bedoeld in artikel 4 die naar het oor- - les ouvriers visés à l'article 4 qui selon l'apprécia-
deel van de werkgever blijk geven van een meer tion de l'employeur ont une aptitude supérieure à
dan gemiddelde bekwaamheid; la moyenne;
de arbeiders die hun beroepsloopbaan beginnen les ouvriers qui entament leur carrière profes-
en die een bouwdiploma na voltijds onderwijs sionnelle et qui ont décroché un diplôme cons-
'hebben behaald. Na 6 maanden bedraagt hun truction après avoir suivi l'enseignement à temps
loon minimaal dat van categorie II. Binnen een plein. Après 6 mois, leur salaire s'élève à au
periode van maximum 24 maanden vanaf de aan- moins celui de la catégorie II. Dans une période
werving, gaan zij over naar categorie II A (zelfde de maximum 24 mois à compter de l'embauche,
werkgever). Naar het oordeel van de werkgever ils passent à la catégorie II A (même employeur).
kan de periode van 24 maanden verminderd wor- Cette période de 24 mois peut être réduite à l'ap-
den. préciation de l'employeur.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-58984f4370748d1aac169c9d (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 3. Une convention complémentaire régit certaines des condi- Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoor-
tions de travail des ouvriers occupés à bord du matériel de dragage, waarden van de aan boord van het baggermaterieel tewerkgestelde
ainsi que des ouvriers occupés à la déverse après confection des digues, arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken
à l’exclusion de ceux occupés à la préparation de la déverse et au op het stort zijn tewerkgesteld, met uitzondering van diegenen die
surhaussement des digues. tewerkgesteld zijn aan de voorbereiding van het stort en aan het
ophogen van de dijken.
Une autre convention complémentaire régit certaines des conditions Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoor-
de travail des ouvriers occupés dans les centrales à béton qui waarden van de arbeiders tewerkgesteld in de betoncentrales die
produisent et fournissent du béton préparé à des tiers. stortklaar beton produceren en leveren aan derden.
Les cas non visés par ces conventions complémentaires tombent sous Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen,
l’application de la présente convention collective de travail. geldt de huidige collectieve arbeidsovereenkomst.
CHAPITRE II. — Catégories d’ouvriers : définitions HOOFDSTUK II. — Categorieën van arbeiders : definities
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3dfae0d117c38193d269bd3f (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 4. Catégorie I. Art. 4. Categorie I.
Appartiennent à la catégorie I : Tot de categorie I behoren :
- les ouvriers qui sont chargés de l’exécution de travaux très simples, - de arbeiders die instaan voor de uitvoering van zeer eenvoudige
tels que le déblai du chantier, le nettoyage des bâtiments et des werken, zoals de opruiming van de bouwplaats, het reinigen van de
baraques, ainsi que de l’exécution de travaux ne nécessitant aucune gebouwen en van de keet, alsmede de uitvoering van werken waarvoor
spécialisation, tels que la manutention du matériel et des matériaux; geen enkele specialisatie vereist is, zoals voor het verplaatsen van
materieel en materialen;
- les ouvriers qui entament leur carrière professionnelle et qui ne - de arbeiders die hun beroepsloopbaan beginnen en die geen
disposent pas d’un diplôme construction après avoir suivi l’enseigne- bouwdiploma na voltijds onderwijs hebben behaald, alsook diegenen
ment à temps plein, ainsi que ceux qui ont suivi avec fruit une die een opleiding gevolgd hebben met vrucht in het kader van het
formation dans le cadre de l’apprentissage industriel et l’apprentissage industrieel leerlingenwezen en de alternerende bouwopleiding. Voor
construction. Après 9 mois tout au plus, l’employeur évalue le degré de deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad
compétence professionnelle qu’ont atteint ces ouvriers et augmente leur van beroepsbekwaamheid en verhoogt, in geval van gunstige evaluatie,
salaire dans le cas d’une évaluation positive, jusqu’au moins celui de la het loon tot minimaal dat van categorie I A.
catégorie I A.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-bcf32a6264ab20ddcd18d31a (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 5. Catégorie I A. Art. 5. Categorie I A.
Appartiennent à la catégorie I A : Tot de categorie I A behoren :
- les ouvriers visés à l’article 4 qui selon l’appréciation de l’employeur - de arbeiders bedoeld in artikel 4 die naar het oordeel van de
ont une aptitude supérieure à la moyenne; werkgever blijk geven van een meer dan gemiddelde bekwaamheid;
- les ouvriers qui entament leur carrière professionnelle et qui ont - de arbeiders die hun beroepsloopbaan beginnen en die een
décroché un diplôme construction après avoir suivi l’enseignement à bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden
temps plein. Après 6 mois, leur salaire s’élève à au moins celui de la bedraagt hun loon minimaal dat van categorie II. Binnen een periode
catégorie II. Dans une période de maximum 24 mois à compter de van maximum 24 maanden vanaf de aanwerving, gaan zij over naar
l’embauche, ils passent à la catégorie II A (même employeur). Cette categorie II A (zelfde werkgever). Naar het oordeel van de werkgever
période de 24 mois peut être réduite à l’appréciation de l’employeur. kan de periode van 24 maanden verminderd worden.
```

### fps-employment-posting-sheet-pc124-nl p-e32b843d513904262b4b26ab (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden
bepaald in deze CAO ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen,
zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die
in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### fps-employment-posting-sheet-pc124-nl p-b8cb2c3db9302475c07b874e (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het
baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de
dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de
voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders
tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige CAO.
2.1.2.2 Categorie I
Art.4. Tot de categorie I behoren:
• de arbeiders die instaan voor de uitvoering van zeer eenvoudige werken, zoals de opruiming
van de bouwplaats, het reinigen van de gebouwen en van de keet, alsmede de uitvoering van
werken waarvoor geen enkele specialisatie vereist is, zoals voor het verplaatsen van materieel
en materialen;
• de arbeiders die hun beroepsloopbaan beginnen en die geen bouwdiploma na voltijds
onderwijs hebben behaald, alsook diegenen die een opleiding gevolgd hebben met vrucht in
het kader van het industrieel leerlingenwezen en de alternerende bouwopleiding. Voor deze
arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad van beroepsbekwaamheid
en verhoogt, in geval van gunstige evaluatie, het loon tot minimaal dat van categorie I A.
PC 124 8
Laatste aanpassing: 13/10/2026
```

### fps-employment-posting-sheet-pc124-nl p-b1bf62a76edab3db64df4fe8 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
2.1.2.3 Categorie I A
```

### pc124-cao-2011-10-13-conditions p-f6ea749d90d316010203ffb0 (context by lk-cdffb593-366c-409e-911e-eeb19ccc4d3f)

```text
Artikel 27. Wanneer in drie opeenvolgende ploegen Article 27. Lorsque le travail est organisé en trois
gewerkt wordt krijgt elke ploeg een halfuur dienston- équipes successives, il est accordé à chaque équipe
derbreking voor schafttijd, waarvoor het normale loon une demi-heure d'interruption du travail rémunérée
wordt uitbetaald. au salaire normal, destinée à la prise d'un repas.
Hoofdstuk 13— Arbeidsprestaties buiten de Chapitre 13— Prestations en dehors des
gebruikelijke daguren limites journalières normales
```

### pc124-cao-2011-10-13-conditions p-f58a2035c307a5ee432ba00d (cited by lk-cdffb593-366c-409e-911e-eeb19ccc4d3f)

```text
Artikel 28. 's Nachts gepresteerde uren tussen 22 en Article 28. Les heures prestées la nuit entre 22 et 6
6 uur worden betaald tegen 125% van het loon. heures sont payées à raison de 125% du salaire.
In dit geval wordt er eveneens een half uur dienston- Dans ce cas également, il est accordé une demi-heu-
derbreking voor schafttijd toegekend, zonder loonver- re d'interruption du travail sans perte de rémunéra-
lies. tion, destinée à la prise d'un repas.
Voor de werken die de invloed van de getijden onder- Pour les travaux subissant l'influence des marées
gaan (zoals werken aan dijken en golfbrekers), wor- (tels que les travaux aux digues et aux brise-lames),
den de 's ochtends tussen 6 en 7 uur en 's avonds les heures prestées le matin entre 6 et 7 heures et
tussen 18 en 22 uur gepresteerde uren betaald tegen les heures prestées le soir, entre 18 et 22 heures
115% van het loon. sont payées à raison de 115% du salaire.
Deze bepaling mag echter niet tot gevolg hebben dat Cette disposition ne peut toutefois pas entraîner la
het bedrag vermindert van hetgeen de werkgever tot réduction de ce que l'employeur octroyait jusqu'ici en
hiertoe in het kader van de beschikkingen eigen aan application de dispositions propres à l'entreprise.
de onderneming, toekende.
Hoofdstuk 14 — Gereedschap Chapitre 14 — Outils
```

### pc124-cao-2011-10-13-conditions p-29f822022c4dcec698463269 (context by lk-cdffb593-366c-409e-911e-eeb19ccc4d3f)

```text
Artikel 29. Article 29.
A. Vergoeding voor slijtage aan gereedschap A. Indemnité pour usure d'outils
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 21
1° Een vergoeding voor slijtage aan gereedschap ten 10 Une indemnité pour usure d'outils de € 0,04
belope van € 0,04 per uur werkelijke arbeid, dient l'heure de travail effectif est due aux ouvriers mar-
uitgekeerd te worden aan de marmerbewerkers en briers et tailleurs de pierre en possession des outils
steenhouwers, die in het bezit zijn van het ge- figurant respectivement sur les listes qui les concer-
reedschap, vermeld in de lijsten die op hen betrek- nent.
king hebben.
2° Een vergoeding voor slijtage aan gereedschap ten 20 Une indemnité pour usure d'outils de € 0,04
belope van € 0,04 per uur werkelijke arbeid dient l'heure de travail effectif est due aux ouvriers menui-
uitgekeerd te worden aan de schrijnwerkers, timmer- siers, charpentiers et escaliéteurs, occupés dans les
lieden en trapmakers, werkzaam in een schrijnwer- entreprises de menuiserie, en possession des outils
kerij, en in het bezit van het gereedschap, vermeld in figurant respectivement sur les listes qui les concer-
de lijsten die op hen betrekking hebben. nent.
3° Een vergoeding wegens slijtage aan gereedschap 3° Une indemnité pour usure d'outils de € 0,04
ten belope van € 0,04 per uur werkelijke arbeid dient l'heure de travail effectif est due aux ouvriers plom-
uitgekeerd te worden aan de loodgieters-zink- biers-zingueurs en possession des outils, en bon
bewerkers die in het bezit zijn van het in goede staat état, figurant sur la liste qui les concerne.
verkerende gereedschap, vermeld in de lijst die op
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-b60663d7928a689521a7070c (context by lk-cdffb593-366c-409e-911e-eeb19ccc4d3f)

```text
Art. 6. Lorsque le travail est organisé en trois équipes successives, il Art. 6. Wanneer in drie opeenvolgende ploegen gewerkt wordt
est accordé à chaque équipe une demi-heure d’interruption du travail krijgt elke ploeg een halfuur dienstonderbreking voor schafttijd,
rémunérée au salaire normal, destinée à la prise d’un repas. waarvoor het normale loon wordt uitbetaald.
CHAPITRE IV HOOFDSTUK IV
Prestations en dehors des limites journalières normales Arbeidsprestaties buiten de gebruikelijke daguren
```

### pc124-cao-2011-10-13-conditions p-260fefe7b37975f05dfcb867 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Het blijft niettemin waar dat het, wegens de bijzon- Il n'en reste pas moins qu'en raison des caractéris-
dere omstandigheden waarin bepaalde taken moeten tiques propres à l'exécution de certaines tâches, il
uitgevoerd worden, gerechtvaardigd is hiervoor een soit justifié d'y attacher un supplément de salaire par-
loonbijslag uit te keren aangezien de arbeiders af te ce que les ouvriers ont à compter avec des contrain-
rekenen hebben met spanningen of emoties verbon- tes ou des émotions résultant de circonstances sor-
den aan buitengewone omstandigheden. tant de l'ordinaire.
Deze loonbijslagen zijn bijgevolg enkel verschuldigd En conséquence, ces suppléments de salaires sont
over de tijd waarin de arbeiders bezig zijn met de uniquement dus pour le temps pendant lequel les ou-
hierna nader omschreven werken: vriers sont occupés à des travaux tels qu'ils se trou-
vent détaillés ci-après:
Toe te kennen loonbijslag Supplément de salaire à accorder
Herstelling van leidaken (natuurlijke of kunstmatige) Réparation de couvertures en ardoises (naturelles ou
of pannendaken op normaal dakwerk gelegen op artificielles) ou en tuiles sur des toitures normales si-
minimum 20 m hoogte wanneer er kroonlijsten ont- tuées à un niveau minimum de 20 mètres au-dessus
breken 10 du sol, quand il n'y a pas de corniche de base 10
Schilderen van metalen gebinten en pylonen op een Peinture de charpentes métalliques et de pylônes à
minimum van 15 m hoogte 10 une hauteur de 15 mètres au minimum 10
Werken met continu glijbekisting op m'inder dan 25 m Travaux avec coffrage glissant continu à moins de 25
hoogte 10 mètres de hauteur 10
Rioleringswerken en andere leidingen uitgevoerd in Travaux d'égouts et autres canalisations exécutés en
```

### pc124-cao-2011-10-13-conditions p-dbdbf67a4dc461a13f79b000 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
nauwe sleuven met een diepte van ten minste 1,70 m tranchées étroites d'au moins 1,70 mètres de profon-
10 deur 10
Werken in galerijen: doorboringswerken tot bij de vol- Travaux en galeries: travaux de percement jusqu'à
tooiing van de voorlopige verlichtings- en ventilatie- l'achèvement des installations provisoires d'éclairage
installaties en tot dat de veiligheid, overeenkomstig et de ventilation et que soit assurée la sécurité con-
het algemeen reglement voor de arbeidsbescher- formément au Règlement Général pour la Protection
ming, is gewaarborgd 10 du Travail 10
Bedienaars van rots-ripmachines ais het werk in Préposés aux machines enripant des roches lorsque
moeilijke omstandigheden moet worden uitgevoerd le travail doit être exécuté dans des conditions diffi-
(rotsachtig talud en gevaarlijke werkomstandigheden) ciles (talus rocheux et conditions d'exécution dange-
10 reuses) 10
Het werk aan de topmachine 15 Travail à la toupie 15
Nieuwe bekledingen van torenspitsen en koepelda- Revêtements neufs de flèches de tours et dômes . 25
ken 25
Bouwen en herstellen van torenspitsen 25 Construction et réparation de flèches de tours 25
Slopingswerken aan gebouwen die in wankele toe- Travaux de démolition des immeubles dont la stabi-
stand verkeren 25 lité est compromise 25
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 15
Werken in de omheining of aan gebouwen van in Travaux dans l'enceinte ou aux bâtiments des raffi-
werking zijnde petroleumraffinaderijen (onder "om- neries de pétrole en activité (on entend par "enceinte
```

### pc124-cao-2011-10-13-conditions p-5e7c493c57440a8a6299238d (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
heining van petroleumraffinaderijen" wordt verstaan des raffineries de pétrole" le lieu où il y a danger et
de plaats waar gevaar bestaat of waar speciale voor- où des précautions spéciales sont imposées en rai-
zorgsmaatregelen wegens gevaar opgelegd zijn), en son de ce danger) et travaux dans la zone chaude
werken in de warme zone van kerncentrales 25 d'une centrale nucléaire 25
Gezien de installaties van de petroleumraffinaderijen Etant donné que les installations des raffineries de
en kemcentrales verschillen van streek tot streek, pétrole et des centrales nucléaires sont différentes
wordt overeengekomen dat de verschillende interpre- de région à région, il est convenu que les différentes
tatiemogelijkheden, die eventueel kunnen opreen possibilités d'interprétation susceptibles de surgir en-
tussen de plaatselijke werknemers- en werkgeversor- tre les organisations locales de travailleurs et des
ganisaties, samen door dezen dienen onderzocht. employeurs devront être examinées en commun par
Gevraagd wordt de bijslag van 25% als een maxi- celles-ci Il est demandé de considérer ce supplé-
mum te beschouwen. ln ieder geval kan deze bijslag ment de 25% comme un maximum. En aucun cas, le
nooit minder dan 15% bedragen. Bij ontstentenis van supplément ne pourra être inférieur à 15%. A défaut
een plaatselijk interpretatievergelijk wordt de normale d'un accord d'interprétation sur le plan local, la procé-
verzoeningsprocedure ingesteld op verzoek van de dure de conciliation normale est instaurée à la de-
meest gerede partij. mande de la partie la plus diligente.
Werken uitgevoerd door de "rotskammers" vanaf 15 Travaux effectués par les "peigneurs de rochers" à
m hoogte in de ruimte 25 partir de 15 mètres de vide 25
Bouwen van fabrieksschoorstenen 40 Construction de cheminées d'usine 40
Deze loonbijslag is toegekend aan de arbeiders die Ce supplément de salaire est accordé aux ouvriers
```

### pc124-cao-2011-10-13-conditions p-e52c3f4d3317dfed09b0e9f1 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
gespecialiseerd zijn in de bouw van fabrieksschoor- dont la spécialité est la construction de cheminées
stenen met uitzondering van hen die op de grond te- d'usine, à l'exclusion de ceux travaillant au soL
werkgesteld zijn.
Herstellingen in opzoeking uitgevoerd aan de bekle- Réparations en recherche effectuées aux revête-
ding van torenspitsen en koepels 50 ments de flèches de tours et dômes 50
Vernieuwing van dakbedekkingen van torenspitsen Renouvellement des couvertures de flèches de tours
en koepels, wanneer er kroonlijsten ontbreken 50 et dômes, lorsqu'il n'y a pas de corniche de base . 50
Herstellingen van fabrieksschoorstenen 50 Réparations de cheminées d'usine 50
Deze loonbijslag is toegekend aan de arbeiders die Ce supplément de salaire est accordé aux ouvriers
gespecialiseerd zijn in het herstellen van fabrieks- dont la spécialité est la réparation de cheminées
schoorstenen met uitzondering van hen die op de d'usine, à l'exclusion de ceux travaillant au soL
grond tewerkgesteld zijn.
Plaatsen, wegnemen en onderhouden van torenha- Pose, enlèvement et entretien de coqs d'église .. 100
nen 100
Plaatsen en herstellingen van dakbekledingen op ro- Pose et réparations de couvertures sur châssis à mo-
lend raam 100 lettes 100
Bouwen van koeltorens in monolietbeton: Construction de réfrigérants en béton monolithe:
- werken op een hoogte van 25 tot 40 m 10 - travaux à hauteur de 25 à 40 mètres 10
- werken op een hoogte van 40 tot 60 m 20 - travaux à hauteur de 40 à 60 mètres 20
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 16
```

### fps-employment-posting-sheet-pc124-en p-7dea1eff90987b8f87f8804f (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 3. A supplementary agreement regulates certain working conditions of the blue collar workers
employed on board the dredging equipment and of the blue collar workers who are employed after the
construction of the dikes, with the exception of those employed in the preparation of the landfill and
the raising of the dikes.
JC 124 17
Latest modification: 13/10/2026
Another supplementary agreement regulates certain working conditions of the blue collar workers
employed in the concrete mills that produce and supply ready-mixed concrete to third parties.
For the cases not envisaged by these supplementary agreements, the current CLA applies
2.2.7.2 Categories of blue collar workers
```

### fps-employment-posting-sheet-pc124-en p-f2ad57b0bf83df9a11db3621 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 11. In carpentry and joinery companies, the skilled blue collar workers are entitled to a wage
supplement, according to the appreciation of the employer. This allowance is calculated based on the
wages of a blue collar worker of the category III and the employer determines the amount of the wage
allowance.
The so-called "first millers" however, may be entitled to allowances of at least 10% that are calculated
based on the wage of the worker of category III.
2.2.7.3 Validity
Art.35. This CLA comes into effect on 1 January 2011 and is concluded for an indefinite period
CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)
2.2.7.4 Wage allowances for special work
Activities during the execution of which the blue collar workers may experience feelings of uncertainty,
fear, unrest, in spite of the affected security measures
```

### fps-employment-posting-sheet-pc124-en p-ab2d696b6c32661e6a9302ee (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 2 Due to the particular circumstances in which certain tasks have to be performed, it is justified to
pay a wage allowance for this, since the blue collar workers are confronted to tensions or emotions
linked to extraordinary circumstances.
These wage allowances are consequently only payable for the period during which the blue collar
workers perform the further defined tasks:
• Repairing slate roofs (natural or artificial) or tile roofs on normal roofing situated at a height of
min. 20 meters when the cornices are missing: 10%
• Painting metal skeletons and pylons at a height of min of 15 meters: 10%
• Working with continuously sliding formwork at a height of less than 25 meters: 10%
• Sewerage and other pipes work executed in close slots with a depth of at least 1,70 meters:
10%
• Working in galleries: at boring work until the completion of the provisional lighting and
ventilation-installations and until the safety is guaranteed, in accordance to the general
regulations for labour protection: 10%
• Operators of rock-rip machines if the work is to be performed in difficult circumstances (rocky
embankment and dangerous working conditions): 10%
• Work on the top machine: 15%
• New roof coverings of spires and dome roofs: 25%
• Building and restoring of spires: 25%
• Demolition work to unstable buildings: 25%
```

### fps-employment-posting-sheet-pc124-en p-580b3607063b82a16b0b9547 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
building site: 25%
• Working with a thermal lance:
o outside: 25%
o inside: 50%
• Working in compressed air under a pressure of
o 0 to 1,250 g / cm ²: 50%
o 1,251 to 2,000 g / cm ²: 100%
o 2,001 to 2,500 g / cm ² 200%
o 2,501 to 3,000 g / cm ²: 300%
• The following performances are required from the blue collar workers under a pressure of
o 0 to 1,250 g / cm ²: 3 shifts of 8 hours
o 1,251 to 2,000 g / cm ²: 4 shifts of 6 hours
o 2,001 to 2,500 g / cm ²: 6 shifts of 4 hours
o 2,501 to 3,000 g / cm ²: 8 shifts of 3 hours.
2.2.7.6 Aggregation of the wage allowances for special works
```

### fps-employment-posting-sheet-pc124-en p-d462fa77aca15a4ce58f3444 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 4. In certain cases, the wage allowances referred to by the Articles 2 and 3 may be merged.
Merging the allowances is however not possible for the activities mentioned in the same section.
Moreover, merging of the wage allowances may not lead to a total amount that exceeds 50% of the
normal wage.
Just as it is the case for the Articles 2 and 3, given the particular nature of these activities, these wage
allowances are only due for the time during which the activities referred are actually performed.
2.2.7.7 Validity
This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period
2.2.8 Specific allowances in companies that produce and / or supply ready-mixed
concrete
CLA of 26 June 2006 (80435) (R.D.18/05/2008 - B.O.G.03/07/2008)
amended by the CLA of 8 October 2009 (96323) (R.D.13/06/2010 - B.O.G.20/08/2010)
2.2.8.1 Scope
```

### fps-employment-posting-sheet-pc124-en p-ebd8c5efc7ba1245654f3f0d (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 1.This CLA applies to:
1. the blue collar workers employed by companies producing and / or supply ready-mixed
concrete;
2. the employers who employ blue collar workers referred to under 1 °.
JC 124 21
Latest modification: 13/10/2026
2.2.8.2 Organisation and
```

### pc124-wage-scales-cao-binding-2015-04-10 p-99713c8655cb1befaf26bedd (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt per 1 juli 2014 als volgt vastgesteld, ongeacht de periode van tewerkstelling :
- voor de studenten die een bouwopleiding volgen : 9,775 EUR;
- voor de overige studenten : 8,967 EUR.
Deze uurlonen worden ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "basisbedrag" : het bedrag geldig op 1 juli 2014;
- het "nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- het "aanvangsindexcijfer" : 100,61.
HOOFDSTUK VII. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-6926ea9932cf28451ca813cd (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 12. In afwijking op artikel 11, 1ste lid heeft artikel 8, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-cao-2014-06-12-board-lodging p-cf93a8d426df4a629ab9b45f (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 7. De werkgever neemt de kosten op zich die Article 7. L'employeur prend à sa charge les frais
verbonden zijn aan de persoonlijke kaart voor het liés à la carte personnelle pour l'utilisation du tachy-
gebruik van de tachograaf. Indien de betrokken ar- graphe. Si l'ouvrier concerné quitte volontairement
beider binnen de 5 jaar de onderneming verlaat of l'entreprise ou est licencié pour motif grave dans les
ontslagen wordt om dringende redenen, dan dient hij 5 ans, il doit alors rembourser une partie de ces frais
een deel van deze kost (pro rata temporis) terug te à l'employeur (proportionnellement au temps écoulé).
betalen.
Hoofdstuk 6 - Geldigheidsduur Chapitre 6 - Durée de validité
```

### pc124-cao-2014-06-12-board-lodging p-698215664c3a50b2aa2e7747 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 8. Deze CAO treedt in werking op 1 juli 2014 Article 8. La présente CCT entre en vigueur le
en vervangt de hoofdstukken 11, 14, 16 en 17 van de 1er juillet 2014 et remplace les chapitres 11, 14, 16
CAO van 13 oktober 2011 betreffende de et 17 de la CCT du 13 octobre 2011 relative aux
arbeidsvoorwaarden (registratienummer: 106851/C0/ conditions de travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aangetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Paritair Comité voor het Bouwbedrijf.
Diverse arbeidsvoorwaarden - CAO - 12/06/2014 - CCT - Conditions de travail diverses - 4
```

### pc124-cao-2014-06-12-travel-costs p-e2915084e2999628771dc720 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 10. De ondernemingen werken op Article 10. Les entreprises établissent un plan de
bedrijfsniveau een mobiliteitsplan uit in overleg met mobilité au niveau de l'entreprise en concertation
de syndicale delegatie en de werknemers. avec la délégation syndicale et les travailleurs.
De werkgever zal de principes opstellen voor het L'employeur établira les principes pour le transport
vervoer van de arbeiders naar de bouwplaatsen, des ouvriers vers les chantiers, en tenant compte
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement — 4
waarbij zal rekening gehouden worden met volgende des éléments suivants: l'emplacement du chantier, le
elementen: de plaats van de bouwplaats, de lieu de résidence des ouvriers et les compétences
woonplaats van de arbeiders en de competenties nécessaires sur le chantier.
nodig op de bouwplaats.
```

### pc124-cao-2014-06-12-travel-costs p-898cb4f327f3aeec17cd45a1 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 11. Deze CAO treedt in werking op 1 juli Article 11. La présente CCT entre en vigueur le
2014 en vervangt hoofdstuk 15 van de CAO van 13 ler juillet 2014 et remplace le chapitre 15 de la CCT
oktober 2011 betreffende de arbeidsvoorwaarden du 13 octobre 2011 relative aux conditions de travail
(reg istratienummer: 106851/C0/1240000). (numéro d'enregistrement: 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties, moyen-
in achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aangetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Paritair Comité voor het Bouwbedrijf.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014 — CCT — Intervention dans les frais de déplacement —5
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.07.2014)
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km quotidien de mobilité
```

### pc124-cao-2014-06-12-travel-costs p-cb953e0223bae1ca12747afc (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Carte train Montant journalier Carte train Montant journalier
hebdomadaire hebdomadaire
10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
4 10,90 42 37,00 3,6540
5 11,70 0,4350 43 39,00 3,7410
6 12,50 0,5220 44 39,00 3,8280
7 13,20 0,6090 45 39,00 3,9150
8 14,00 0,6960 46 41,00 4,0020
9 14,70 0,7830 47 41,00 4,0890
10 15,50 0,8700 48 41,00 4,1760
11 16,20 0,9570 49 43,00 4,2630
12 17,00 1,0440 50 43,00 4,3500
13 17,70 1,1310 51 43,00 4,4370
14 18,50 1,2180 52 44,00 4,5240
15 19,20 1,3050 53 44,00 4,6110
16 20,00 1,3920 54 44,00 4,6980
17 20,70 1,4790 55 45,50 4,7850
18 21,50 1,5660 56 45,50 4,8720
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-33a8a433b17da8ccb8efe4e3 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 2. Sans préjudice des dispositions impératives du Règlement Art. 2. Onverminderd de dwingende bepalingen van het Algemeen
Général pour la Protection du Travail, du Codex sur le bien-être au Reglement voor de Arbeidsbescherming, de codex over het welzijn op
travail et de la loi du 4 août 1996 sur le bien-être et ses arrêtés het werk en de welzijnswet van 4 augustus 1996 en haar uitvoerings-
d’exécution, qui imposent des obligations aux ouvriers, la responsabi- besluiten, die verplichtingen opleggen aan de arbeiders, is de werkge-
lité d’assurer la sécurité du travail incombe à l’employeur. ver verantwoordelijk voor de arbeidsveiligheid.
En cela il est aidé par le service de prévention et de protection au Hierbij wordt hij bijgestaan door de dienst voor bescherming en
travail et, s’il y en a une, par la délégation syndicale. preventie op het werk en door de vakbondsafvaardiging, indien er
één is.
Les suppléments de salaires prévus au présent article ne sont pas De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot
destinés à compenser le danger qu’il y aurait à effectuer les prestations compenseren van het gevaar dat eventueel bestaat bij de uitvoering van
en cause. de betrokken prestaties.
En effet, toutes précautions et mesures appropriées doivent toujours Alle voorzorgsmaatregelen en aangepaste maatregelen moeten immers
être prises pour que le travail puisse s’effectuer dans les conditions de steeds getroffen zijn om de uitvoering van het werk mogelijk te maken
sécurité et de protection suffisante. in omstandigheden die voldoende veiligheid en bescherming waar-
borgen.
Il n’en reste pas moins qu’en raison des caractéristiques propres à Het blijft niettemin waar dat het, wegens de bijzondere omstandig-
l’exécution de certaines tâches, il soit justifié d’y attacher un supplé- heden waarin bepaalde taken moeten uitgevoerd worden, gerechtvaar-
ment de salaire parce que les ouvriers ont à compter avec des digd is hiervoor een loonbijslag uit te keren aangezien de arbeiders af
contraintes ou des émotions résultant de circonstances sortant de te rekenen hebben met spanningen of emoties verbonden aan buiten-
l’ordinaire. gewone omstandigheden.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-b43fada2203d1ffa2198c653 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
En conséquence, ces suppléments de salaires sont uniquement dus Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd
pour le temps pendant lequel les ouvriers sont occupés à des travaux waarin de arbeiders bezig zijn met de hierna nader omschreven
tels qu’ils se trouvent détaillés ci-après : werken :
Supplément de salaire à accorder p.c. Toe te kennen loonbijslag pct.
Réparation de couvertures en ardoises (naturelles ou artificielles) ou Herstelling van leidaken (natuurlijke of kunstmatige) of pannen-
en tuiles sur des toitures normales situées à un niveau minimum de daken op normaal dakwerk gelegen op minimum 20 m hoogte wanneer
20 mètres au-dessus du sol, quand il n’y a pas de corniche de er kroonlijsten ontbreken ........................................................................... 10
base .............................................................................................................. 10
Peinture de charpentes métalliques et de pylônes à une hauteur de 15 Schilderen van metalen gebinten en pylonen op een minimum van
mètres au minimum ................................................................................... 10 15 m hoogte ................................................................................................. 10
Travaux avec coffrage glissant continu à moins de 25 mètres de Werken met continu glijbekisting op minder dan 25 m hoogte .... 10
hauteur .......................................................................................................... 10
Travaux d’égouts et autres canalisations exécutés en tranchées Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven
étroites d’au moins 1,70 mètres de profondeur .................................... 10 met een diepte van ten minste 1,70 m .................................................... 10
Travaux en galeries : travaux de percement jusqu’à l’achèvement des Werken in galerijen: doorboringswerken tot bij de voltooiing van de
installations provisoires d’éclairage et de ventilation et que soit assurée voorlopige verlichtings- en ventilatieinstallaties en tot dat de veilig-
la sécurité conformément au Règlement général pour la Protection du heid, overeenkomstig het algemeen reglement voor de arbeidsbescher-
Travail ........................................................................................................... 10 ming, is gewaarborgd ................................................................................ 10
Préposés aux machines enripant des roches lorsque le travail doit être Bedienaars van rots-ripmachines als het werk in moeilijke omstan-
exécuté dans des conditions difficiles (talus rocheux et conditions digheden moet worden uitgevoerd (rotsachtig talud en gevaarlijke
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-f28ab27064dec2a14d508d13 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
d’exécution dangereuses) .......................................................................... 10 werkomstandigheden) ............................................................................... 10
Travail à la toupie ................................................................................... 15 Het werk aan de topmachine ............................................................... 15
Revêtements neufs de flèches de tours et dômes ............................. 25 Nieuwe bekledingen van torenspitsen en koepeldaken ................ 25
Construction et réparation de flèches de tours ................................. 25 Bouwen en herstellen van torenspitsen .............................................. 25
Travaux de démolition des immeubles dont la stabilité est compro- Slopingswerken aan gebouwen die in wankele toestand
mise ............................................................................................................... 25 verkeren ....................................................................................................... 25
Travaux dans l’enceinte ou aux bâtiments des raffineries de pétrole en Werken in de omheining of aan gebouwen van in werking zijnde
activité (on entend par ″enceinte des raffineries de pétrole″ le lieu où il petroleumraffinaderijen (onder ″omheining van petroleumraffinade-
y a danger et où des précautions spéciales sont imposées en raison de rijen″ wordt verstaan de plaats waar gevaar bestaat of waar speciale
ce danger) et travaux dans la zone chaud d’une centrale voorzorgsmaatregelen wegens gevaar opgelegd zijn), en werken in de
nucléaire ....................................................................................................... 25 warme zone van kerncentrales ................................................................ 25
Etant donné que les installations des raffineries de pétrole et des Gezien de installaties van de petroleumraffinaderijen en kerncentra-
centrales nucléaires sont différentes de région à région, il est convenu les verschillen van streek tot streek, wordt overeengekomen dat de
que les différentes possibilités d’interprétation susceptibles de surgir verschillende interpretatiemogelijkheden, die eventueel kunnen oprij-
entre les organisations locales de travailleurs et des employeurs zen tussen de plaatselijke werknemers- en werkgeversorganisaties,
devront être examinées en commun par celles-ci. Il est demandé de samen door dezen dienen onderzocht. Gevraagd wordt de bijslag van
considérer ce supplément de 25 p.c. comme un maximum. En aucun 25 pct. als een maximum te beschouwen. In ieder geval kan deze bijslag
cas, le supplément ne pourra être inférieur à 15 p.c. A défaut d’un nooit minder dan 15 pct. bedragen. Bij ontstentenis van een plaatselijk
accord d’interprétation sur le plan local, la procédure de conciliation interpretatievergelijk wordt de normale verzoeningsprocedure inge-
normale est instaurée à la demande de la partie la plus diligente. steld op verzoek van de meest gerede partij.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-b5a540f7fc67f963490559fc (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Travaux effectués par les ″peigneurs de rochers″ à partir de 15 mètres Werken uitgevoerd door de ″rotskammers″ vanaf 15 meter hoogte in
de vide .......................................................................................................... 25 de ruimte ...................................................................................................... 25
Construction de cheminées d’usine .................................................... 40 Bouwen van fabrieksschoorstenen ...................................................... 40
Ce supplément de salaire est accordé aux ouvriers dont la spécialité Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd
est la construction de cheminées d’usine, à l’exclusion de ceux zijn in de bouw van fabrieksschoorstenen met uitzondering van hen die
travaillant au sol. op de grond tewerkgesteld zijn.
Réparations en recherche effectuées aux revêtements de flèches de Herstellingen in opzoeking uitgevoerd aan de bekleding van toren-
tours et dômes ............................................................................................. 50 spitsen en koepels ....................................................................................... 50
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24701
Renouvellement des couvertures de flèches de tours et dômes, Vernieuwing van dakbedekkingen van torenspitsen en koepels,
lorsqu’il n’y a pas de corniche de base .................................................. 50 wanneer er kroonlijsten ontbreken .......................................................... 50
Réparations de cheminées d’usine ...................................................... 50 Herstellingen van fabrieksschoorstenen ............................................. 50
Ce supplément de salaire est accordé aux ouvriers dont la spécialité Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd
est la réparation de cheminées d’usine, à l’exclusion de ceux travaillant zijn in het herstellen van fabrieksschoorstenen met uitzondering van
au sol. hen die op de grond tewerkgesteld zijn.
Pose, enlèvement et entretien de coqs d’église ............................... 100 Plaatsen, wegnemen en onderhouden van torenhanen ............... 100
Pose et réparations de couvertures sur châssis à molettes ........... 100 Plaatsen en herstellingen van dakbekledingen op rollend
raam ........................................................................................................... 100
Construction de réfrigérants en béton monolithe : Bouwen van koeltorens in monolietbeton :
- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6c08e612312e2041214b4815 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
- travaux à hauteur de 40 à 60 mètres ................................................ 20 - werken op een hoogte van 40 tot 60 meter .................................... 20
- travaux à hauteur de 60 à 80 mètres ................................................ 30 - werken op een hoogte van 60 tot 80 meter .................................... 30
- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40
La hauteur est toujours calculée à partir du radier. De hoogte wordt altijd berekend van de funderingsplaat af.
Travaux de gros œuvre (immeubles-tours et buildings) effectués en In de hoogte uitgevoerde ruwbouwwerken (toren- en flatgebouwen),
hauteur, si celui qui les exécute se trouve directement au-dessus du wanneer degene die deze werken uitvoert zich rechtstreeks in de
vide : ruimte bevindt :
- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10
- travaux à hauteur de 40 à 60 mètres ................................................ 20 - werken op een hoogte van 40 tot 60 meter .................................... 20
- travaux à hauteur de 60 à 80 mètres ................................................ 30 - werken op een hoogte van 60 tot 80 meter .................................... 30
- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40
Le placement et l’enlèvement d’échafaudages : Het oprichten en het afbreken van steigers:
- au-dessus de 10 mètres de vide ........................................................ 10 - meer dan 10 meter in de ruimte ....................................................... 10
- au-dessus de 15 mètres de vide ........................................................ 25 - meer dan 15 meter in de ruimte ....................................................... 25
Pour le métier de plafonnage seulement : travail aux corniches, sur Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders,
échelles, passerelles, ponts et échafaudages suspendus ...................... 10 hangende loopplanken, hangbruggen en hangsteigers ....................... 10
Pour les peintres : le travail aux corniches à l’aide de l’échelle à Voor de schilders : het werk aan dakgoten met behulp van de
crochet dite ″échelle à corniche″, la dite corniche se trouvant à haakladders, ″dakgootladder″ genaamd waarbij genoemde dakgoot
minimum 15 mètres du sol ....................................................................... 10 zich ten minste 15 meter boven de grond bevindt .............................. 10
Pour les plombiers-zingueurs seulement : travaux aux corniches Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-176325024dd1390703c07732 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 9. Categorie III
Tot de categorie III behoren de arbeiders die hun vak grondig kennen, welke kennis slechts verworven wordt dankzij een ernstige leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit vak sedert tenminste drie jaar met een normale vaardigheid en een normaal rendement uitoefenen.
Dit driejarig tijdvak kan naar het oordeel van de werkgever worden verminderd :
- voor de arbeiders die in het bezit zijn van een einddiploma, uitgereikt door een vakschool;
- voor de afbrekers en verwijderaars van asbest of van asbesthoudende materialen.
Voor zover aan bovenvermelde eisen is voldaan, worden onder meer volgende taken en beroepen door arbeiders van de categorie III uitgeoefend :
- Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen; bestuurders van een voertuig met grindzuiger; betonpolijsters-specialisten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten; bestuurders van stampen trilmachines voor wegenwerken; bouwbeeldhouwers; behangers; cementeerders; gidsen van de bedienaar van grondwerkrriachines; gipsvormers en kartonneerders; glazenmakers voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidingen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van verluchtingsinstallaties; monteerders van thermische isolatie; mozaïekbewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafonneerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; steigermakers; schilders; steenhouwers van witte of blauwe steen; tegelleggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor galerijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende zager-bereider van stenen volgens plan;
- Werken in samengeperste lucht : sasmeester (voor het versassen van personeel); aangestelden voor de erektor; ringplaatsers; duikers;
- Allerlei : boorders (putten); kraanmannen; machinisten van mechanische werktuigen; machinisten van locomotieven; mecaniciens voor het onderhoud; monteerders van pylonen; peilers; plaatsers van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig draagvermogen van 18 ton en meer worden gelijkgesteld met arbeiders van de categorie III. De bestuurders van de andere vrachtvvagens worden eveneens gelijkgesteld met arbeiders van de categorie III als zij tenminste 3 jaren ervaring hebben.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-54b25dbd55c9d19a80c164ce (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 10. Categorie IV
Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid kennelijk hoger ligt dan die van de arbeiders van categorie III.
Hun aantal ten opzichte van het totaal der arbeiders kan variëren naar gelang van de beschouwde beroepen, onder meer :
a) in de ruwbouwondernemingen kan het aantal arbeiders van de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
De arbeiders die de onderstaande machines besturen, dienen evenwel, wanneer de machines een vermogen ontwikkelen van minstens 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één jaar teruggebracht voor arbeiders die in centra voor bestuurders van machines van burgerlijke bouwkunde erkend door het "Fonds voor Vakopleiding voor het bouwbedrijf", met succes vakcursussen of cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asfaltgietmachines met doseerinrichting en silo's;
- drukwalsen op ballast banden, motorisch aange- dreven of gesleept;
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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b510aee7af0fca0ca9be736f (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
- trekkers op rupsbanden uitgerust met hydraulisch bediende angledozer of bulldozer, diesel, met handbediende of automatische oveffirenging;
- trilafwerkmachines met effenaar voor betonwegen;
- trilafwerkmachines voor koolwaterstofverhardingen, met of zonder toevoerband, met of zonder laadtrechter;
- trilafwerkmachines voor cementbetonwegen.
Worden eveneens beschouwd als arbeiders van de categorie IV :
- polyvalente arbeiders;
- ovenmetsers;
- de bestuurders van kranen op luchtbanden waarvan de luchtbanden noodzakelijk zijn voor de uitvoering van de werken op de bouwplaats;
- de werkhuismecaniciens werkzaam in het werkhuis of die herstellingen uitvoeren op de bouwplaats;
- de mecaniciens die voertuigen kunnen onderhouden en herstellen, de lassers, de elektriciens die tewerkgesteld zijn in de reparatieen onderhoudswerkplaatsen van de ondernemingen evenals de elektriciens-installateurs die tewerkgesteld worden door de ruwbouwondernemingen die meewerken aan de inrichting en het onderhoud van bouwplaatsen, voorzover zij voldoen aan de in de artikelen 9 en 10 gestelde voorwaarden;
- de bedienaars van teersproeimachines op vrachtwagen voor bestrijking.
b) in de dakbedekkingsondernemingen kan het aantal arbeiders van de categorie IV de verhouding van één op drie tewerkgestelde arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten;
c) in de ondernemingen voor het plaatsen van sanitaire installaties, gasverwarmingsinstallaties, de ondernemingen van lood- en zinkbewerking, kan het aantal arbeiders van de categorie IV, de verhouding van één op vier tewerkgestelde arbeiders overschrijden, ongeacht de beroepsbekwaamheid van deze laatsten;
d) in de tegelzettersondernemingen, al de zogenaamde "tegelplaatsers-plaatsers van gleiswerk";
e) in de ondernemingen voor het plaatsen van centrale verwarmingsinstallaties, nijverheidsventilatie en -leidingen : al de monteerders-lassers;
f) in de ondernemingen voor stukadoors-, cementen voegwerk en in die waar ornemanisten en stafwerkers tewerkgesteld zijn : de geschoolde arbeiders "stukadoorsafschrijvers van lijstwerk" en "similistukadoors" genaamd.
Onder "afschrijver van lijstwerk" wordt verstaan : de arbeider die de nodige bekwaamheid bezit om zelf het lijstwerk af te schrijven en uit te voeren en hiertoe al het nodige te doen.
g) in de ondernemingen voor afbraak en/of verwijdering van asbest of van asbesthoudende materialen : de arbeiders die zelfstandig de werkplaats kunnen klaarmaken.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
paratonnerres; monteurs de pylônes; sondeurs. het onderhoud; monteerders van pylonen; peilers; plaatsers van
bliksemafleiders.
Les chauffeurs de véhicules automobiles de 18 tonnes et plus de De bestuurders van motorvoertuigen met een nuttig draagvermogen
charge utile sont assimilés à des ouvriers de la catégorie III. Les chauf- van 18 ton en meer worden gelijkgesteld met arbeiders van de
feurs des autres camions sont également assimilés à des ouvriers de la categorie III. De bestuurders van de andere vrachtwagens worden
catégorie III s’ils possèdent une expérience de 3 ans au moins. eveneens gelijkgesteld met arbeiders van de categorie III als zij ten
minste 3 jaar ervaring hebben.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23731
```

### pc124-worker-categories-cao-binding-2015-04-10 p-ae9af0b546140dc8994fe9d5 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 9. Catégorie IV. Art. 9. Categorie IV.
Appartiennent à la catégorie IV, les ouvriers possé- dant des Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid
aptitudes nettement supérieures à celles des ouvriers de la catégorie III. kennelijk hoger ligt dan die van de arbeiders van categorie III.
Leur nombre par rapport à l’effectif total peut varier suivant les Hun aantal ten opzichte van het totaal der arbeiders kan variëren
métiers en cause, entre autres : naar gelang van de beschouwde beroepen, onder meer :
a) dans les entreprises de gros œuvre, le nombre d’ouvriers de la a) in de ruwbouwondernemingen kan het aantal arbeiders van de
catégorie IV peut excéder la pro- portion d’un ouvrier par tranche de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders
cinq ouvriers occupés, quelle que soit la qualification professionnelle de overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
ceux-ci.
Toutefois, les ouvriers qui conduisent les engins mentionnés ci-après, De arbeiders die de onderstaande machines besturen, dienen even-
dès lors que ces engins développent une puissance de 50 CV au moins, wel, wanneer deze machines een vermogen ontwikkelen van minstens
ont à recevoir le salaire de l’ouvrier de la catégorie IV s’ils ont une 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij
expérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één
est réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van
d’un cycle de formation ou de formation accélérée dans les centres pour machines van burgerlijke bouwkunde erkend door het ″Fonds voor
conducteurs d’engins de génie civil agréés par le ″Fonds de formation vakopleiding voor het bouwbedrijf″, met succes vakcursussen of
professionnelle de la construction″) : cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asphalt-plants avec prédoseur et silos; - asfaltgietmachines met doseerinrichting en silo’s;
- compacteurs sur pneus à ballaster, automoteurs ou à tracter; - drukwalsen op ballast banden, motorisch aangedreven of gesleept;
- dumpers diesel; - dieseldumpers;
```

### pc124-worker-categories-cao-binding-2015-04-10 p-66cde40cb009c8bfec8c7e1c (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
- excavateurs à godets sur chenilles, diesel ou électriques; - emmergraafmachines op rupsbanden, diesel of elektrisch;
- grues-portique; - portaalkranen;
- grues-tour d’une capacité minimum de 50 tonnes/mètre; - torenkranen met een minimumcapaciteit van 50 ton/meter;
- machines racleuses pour revêtement hydrocarboné; - wegenschaafmachines voor koolwaterstofverhardingen;
- motor-scrapers diesel à 2 ou 3 essieux, autochargeurs, diesel- - dieselmotorscrapers met 2 of 3 assen, zelfladers, diesel of elektrisch;
électriques;
- niveleuses automotrices diesel; - nivelleermachines met dieselmotor;
- pelles mécaniques, excavateurs à grappin ou draglines, sur - lepelexcavatoren, grijpers of draglines, op rupsbanden, elektrisch,
chenilles, électriques, diesel ou die- sel-électrique; diesel of dieselelektrisch;
- pelles mécaniques, excavateurs à grappin ou draglines sur châssis- - lepelexcavatoren, grijpers of draglines op vrachtwagen gemonteerd;
camion;
- pelles mécaniques et excavateurs à commande hydraulique sur - hydraulische bediende lepelexcavatoren en graaf- machines, op
chenilles ou sur châssis-camion; rupsbanden of op vrachtwagen ge- monteerd;
- pelleteuses et chargeurs diesel, sur chenilles ou sur pneus; - grondverplaatsers en dieselladers, op rupsbanden of luchtbanden;
- pushers dozers sur pneus; - duwtractoren op luchtbanden;
- rouleaux compresseurs diesel tricycles ou tandem à bandages lisses, - dieselwalsrollen (type ″driewieler″ of ″tandem″) met gladde
vibrants à bandages lisses automoteurs; loopvlakken, motorisch aangedreven trilwalsen met gladde loop-
vlakken;
- tracteurs sur chenilles équipés avec angledozer ou bulldozer à - trekkers op rupsbanden uitgerust met hydraulisch bediende
commande hydraulique, diesel, à transmission mécanique ou power angledozer of bulldozer, diesel, met handbediende of automatische
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-0da39344a29de0f7ba4b84e5 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 11. Graad van beroepsbekwaamheid van geschoolde arbeiders die tewerkgesteld zijn in de ondernemingen van schrijnen timmerwerk, steenhouwerij, marmerbewerking, schilderen decorwerk.
In de ondernemingen van schrijnen timmerwerk kunen de geschoolde arbeiders, volgens de beoordeling van de werkgever een loonbijslag bekomen. Deze bijslag wordt berekend op basis van het loon van de arbeider van de categorie III en de werkgever bepaalt het bedrag van deze loonbijslag.
De zogenaamde "eerste frezers" kunnen evenwel recht hebben op een loonbijslag van tenminste 10 pct. berekend op basis van het loon van de arbeider van de categorie III.
In de ondernemingen van marmerbewerking en in diegene waar witte en blauwe steen wordt gehouwen, hebben de geschoolde arbeiders recht op een loonbijslag. Deze bijslag wordt berekend op basis van het loon van de arbeider van de categorie III en de werkgever bepaalt het bedrag van deze loonbijslag.
In de ondernemingen van schilderen decorwerk, kunnen de geschoolde arbeiders naar de beoordeling van de werkgever een loonbijslag ontvangen. Deze bijslag wordt berekend op het loon van arbeider van de categorie III en de werkgever bepaalt het bedrag van deze loonbijslag.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-57a3981b8a3fa0ab127feb5b (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 7. Categorie II
Tot de categorie II behoren de arbeiders die niet volledig vertrouwd zijn met één der in de artikelen 9 en 10 opgesomde beroepen.
Behoren verder tot deze categorie : de arbeiders die bij de uitvoering van hun gewoon werk enige vaardigheid aan de dag leggen.
Onder meer worden volgende taken door de arbeiders van categorie II uitgeoefend :
- Algemene bouwwerken : aanstampers van kasseiwerken; bestuurders van betonmengmachines; dekapeerders met zandstraal; gasfitters; gewone betonwerkers; gewone polijsters van beton; grondwerkers; helpermetselaars; helpers-mijnleggers; helpers-ovenmetsers; helpers-plafonneerders; marmerpolijsters; nivelleerders-voorbereiders der bekisting (wegenwerken); slopers; spoorleggers; teerders; voegleggers bij stampmachines (wegenwerken); voorbereiders van gegoten asfalt;
- Werken in samengeperste lucht : boutenklinkers; cementspuiters; loodmateerders;
- Afbraak en/of verwijdering van asbest of van asbesthoudende materialen : arbeiders die specifieke beschermingsmiddelen gebruiken en die blootgesteld zijn aan het asbestrisico;
- Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste of beweegbare stoommachines; voerlui.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f873fcda1d69ae500b49e940 (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 8. Categorie II A
Tot de categorie II A behoren de arbeiders bedoeld in artikel 7 die naar het oordeel van de werkgever blijk geven van een meer dan gemiddelde bekwaamheid.
ln de ondernemingen van marmerbewerking en in de ondernemingen waar witte en blauwe steen wordt gehouwen, worden de arbeiders zoals bedoeld in artikel 7 beschouwd als arbeiders van de categorie II A.
De chauffeurs van bedrijfsvoertuigen met een laadvermogen van minder dan 18 ton worden beschouwd als arbeiders van de categorie II A.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b9e32635c48d9dbfaa44adcd (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
ques et qui sont exposés à l’asbeste; en die blootgesteld zijn aan het asbestrisico;
- Divers : charretiers; chauffeurs de machines à va- peur fixes ou - Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste
mobiles; préposés aux appareils simples de levage. of beweegbare stoommachines; voerlui.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7f1d17a2c7c0ae515dcf59c8 (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 7. Catégorie II A. Art. 7. Categorie II A.
Appartiennent à la catégorie II A, les ouvriers visés à l’article 6 qui Tot de categorie II A behoren de arbeiders bedoeld in artikel 6 die
selon l’appréciation de l’employeur ont une aptitude supérieure à la naar het oordeel van de werkgever blijk geven van een meer dan
moyenne. gemiddelde bekwaamheid.
Dans les entreprises de marbrerie et de taille de pierre bleue et In de ondernemingen van marmerbewerking en in de ondernemin-
blanche, les ouvriers tels que visés à l’article 6 sont considérés comme gen waar witte en blauwe steen wordt gehouwen, worden de arbeiders
des ouvriers de la catégorie Il A. zoals bedoeld in artikel 6 beschouwd als arbeiders van de catego-
rie II A.
Les chauffeurs de véhicules automobiles utilitaires de moins de De chauffeurs van bedrijfsvoertuigen met een laad- vermogen van
18 tonnes de charge utile sont considérés comme des ouvriers de la minder dan 18 ton worden beschouwd als arbeiders van de catego-
catégorie II A. rie II A.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f0d4151a0fc2f7ae704f606d (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 8. Catégorie III. Art. 8. Categorie III.
Appartiennent à la catégorie III, les ouvriers qui possèdent la Tot de categorie III behoren de arbeiders die hun vak grondig
connaissance approfondie d’un métier qui ne s’acquiert qu’à la faveur kennen, welke kennis slechts verworven wordt dankzij een ernstige
d’un apprentissage sérieux, soit à l’atelier ou sur un chantier, soit dans leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit
une école professionnelle et exercent celui-ci depuis trois ans au moins vak sedert ten minste drie jaar met een normale vaardigheid en een
avec une habileté et un rendement normal. normaal rendement uitoefenen.
Cette période de trois ans peut être réduite, selon l’appréciation de Dit driejarig tijdvak kan naar het oordeel van de werkgever worden
l’employeur : verminderd :
- pour les ouvriers porteurs d’un diplôme de fin d’études d’une école - voor de arbeiders die in het bezit zijn van een einddiploma,
professionnelle; uitgereikt door een vakschool;
- pour les ouvriers affectés à la démolition et au retrait de l’asbeste ou - voor de afbrekers en verwijderaars van asbest of van asbest-
de matériaux contenant de l’asbeste. houdende materialen.
Sont notamment exercés par des ouvriers de la catégorie III, Voor zover aan bovenvermelde eisen is voldaan, worden onder meer
pour autant que soient remplies les conditions formulées ci-dessus, volgende taken en beroepen door arbeiders van de categorie III
les fonctions et métiers suivants : uitgeoefend :
- Travaux généraux de construction : asphalteurs; bétonneurs- - Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-
spécialistes; boiseurs de galeries; boute-feux; carreleurs; charpentiers; profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen;
charpentierscoffreurs; conducteurs de camion-mixer; conducteurs de bestuurders van een voertuig met grindzuiger; betonpolijstersspecialis-
véhicule avec aspirateur de grenailles; couvreurs en ardoises ou en ten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten;
tuiles; cimentiers; débiteurs-appareilleurs de pierres opérant de manière bestuurders van stamp- en trilmachines voor wegenwerken; bouw-
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
autonome selon plan; démolisseurs-spécialistes; enrocheurs; fer- beeldhouwers; behangers; cementeerders; gidsen van de bedienaar van
railleurs; forgerons, guides de l’opérateur d’engin de travaux de grondwerkmachines; gipsvormers en kartonneerders; glazenmakers
terrassement; maçons; marbriers; menuisiers; menuisiers d’escaliers; voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters;
menuisiers de volets mécaniques; mineurs; monteurs d’échafaudages; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidin-
monteurs d’installation d’aération; monteurs d’isolation thermique; gen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders
mosaïstes; mouleurs-cartonniers; mouleurs de marbre; niveleurs- en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van
poseurs de rails; niveleurs-poseurs de bordures pour les travaux verluchtingsinstallaties; monteerders van thermische isolatie; mozaïek-
routiers; niveleurs-poseurs de tuyaux d’égouts et d’avaloirs; niveleurs- bewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van
poseurs de conduites d’eau; paveurs; peintres; piloteurs; placeurs de kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafon-
marbre; plafonneurs; plombiers-zingueurs; polisseurs de béton spécia- neerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders;
lisés; poseurs de dalles; poseurs de miroiterie; poseurs de parquets; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; stei-
préposés à la conduite de la dameuse ou vibreuse pour les travaux germakers; schilders; steenhouwers van witte of blauwe steen; tegel-
routiers; puisatiers-blindeurs; ratisseurs et latteurs de béton hydrocar- leggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor gale-
boné; rejointoyeurs; scieurs de pierre blanche; sculpteurs du bâtiment; rijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende
tailleurs de pierre blanche ou bleue; tapissiers; vitriers; vitriers d’art; zager-bereider van stenen volgens plan;
- Travaux dans l’air comprimé : chefs de sas (pour l’éclusage du - Werken in samengeperste lucht : sasmeester (voor het versassen van
personnel); opérateurs de l’érecteur; placeurs d’anneaux; scaphan- personnel); aangestelden voor de erektor; ringplaatsers; duikers;
driers;
- Divers : foreurs (puits); grutiers; machinistes d’engins mécaniques; - Allerlei : boorders (putten); kraanmannen; machinisten van mecha-
machinistes de locomotives; mécaniciens d’entretien; monteurs de nische werktuigen; machinisten van locomotieven; mecaniciens voor
```

### fps-employment-posting-sheet-pc124-en p-1d5b285dd64e15ecd5b38c1c (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
and welders;
e) in the enterprises engaged in plastering, cementing and jointing work and those employing
ornementists and staff workers: the skilled blue collar workers known as “plasterers-copyists
of mouldings "and " simili- plasterers". Under "copyist of mouldings" are to be understood the
blue collar workers having the necessary competence to copy the mouldings themselves and
to execute them and to do all that is needed to do so.
f) the enterprises for demolition and / or removal of asbestos or asbestos-containing materials:
the blue collar workers capable of preparing the workshop all by themselves.
```

### pc124-cao-2022-01-20-worker-categories-amendment p-5d3c72d6230f9f5f9e269a01 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
sector van het bouwbedrijf secteur de (a construction.
De nieuwkomers die binnen het jaar na Les nouveaux entrants qui dans l'année suivant
cao Arbeiderscategorieën - 20/01/2022 - CCT Catégorie d'ouvriers-1
aanwerving niet werden ingeschreven in een l'engagement n'ont pas été inscrits à une formation
opleiding om het bedoelde persoonscertificaat te afin d'obtenir le certifcat de personne visé, passent
halen, gaan na 1 jaar automatisch over naar automatiquement après 1 ans dans la catégorie "
ceieqotte tl A" A»
Commentaar: Commentaire:
In uitvoering van het sectoraal akkoord 2021-2022 En exécution de l'accord sectoriel 2021-2022, les
geven de ondertekende sociale partners de partenaires sociaux signataires chargent
opdracht aan Constructiv een standaard Constructiv avec l'élaboration d'un formulaire
evaluatieformulier op te maken, te bekrachtigen standard d'évaluation, à valider par le groupe de
door de werkgroep asbest tegen uiterlijk 31 maart travail amiante pour le 31 mars 2022 au plus tard.
2022.
```

### pc124-cao-2022-01-20-worker-categories-amendment p-9275227a0b851ddee03343ee (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 4. Hoofdstuk 2 van de voormelde cao van Article 4. Le chapitre 2 de la CCT du 12 juin 2014
12 juni 2014 wordt aangevuld met een artikel 11bis précitée est complété avec un article 11 bis rédigé
luidende als volgt: comme suit:
"Artikel 11bis. De bepalingen over de indeling in "Article 11bis. Les dispostions concernant la
categorieën wat betreft de arbeiders tewerkgesteld répartition en catégories en ce qui concerne les
aan de afbraak en/of verwijderdering van asbest of ouvriers occupés à la démolition et/ou retrait
van asbesthoudende materialen, zijn eveneens d'amiante ou de matériaux contenant de l'amiante,
van toepassing op de arbeiders actief in de sont également d'application aux ouvriers actifs
verwerking en het afvoeren van zwak gebonden dans le traitement et le retrait des déchets
asbestafval. ss d'amiante faiblement lié. »
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2022-01-20-worker-categories-amendment p-30efff3526f54986a3bf4401 (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 5. Deze cao treedt in werking op Article 5. Cette CCT entre en vigueur le
1 december 2021. 1er décembre 2021.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 12 dénonciation sont identiques à celles de la CCT
juni 2014 betreffende de arbeiderscategorieën die précitée du 12 juin 2014 relative aux catégories
zij wijzigt. d'ouvriers.qu'elle modifie.
```

### pc124-cao-2022-01-20-worker-categories-amendment p-6d62e17a1c752ed7f0b250e7 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 6. De arbeiders bedoeld in artikel 3 van Article 6. Les ouvriers visés à t'article 3 de la
deze cao die in dienst zijn op de datum van présente CCT qui sont en service à la date de
inwerkingtreding van deze cao, en die het l'entrée en vigueur de cette CCT, et qui n'ont
bedoelde persoonscertificaat nog niet behaald encore obtenu le certificat de personne visé,
hebben, dienen vóór 1 april 2023 ingeschreven te doivent être inscrits avant le 1er avril 2023 dans
worden in een opleiding om dit persoonscertificaat une formation afin d'obtenir ce certificat de
te halen, zoniet gaan zij op dat ogenblik personne, sinon ils passent automatiquement à ce
automatisch over naar categorie II A. moment à la catégorie II A.
cao Arbeiderscategorieën - 20/01/2022 - CCT Catégorie d'ouvriers - 2
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-aa3f24ea4fc3ae1b631f8777 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
tekende sociale partners de opdracht aan Constructiv een standaard signataires chargent Constructiv de l’élaboration d’un formulaire
evaluatieformulier op te maken, te bekrachtigen door de werkgroep standard d’évaluation, à valider par le groupe de travail amiante pour
asbest tegen uiterlijk 31 maart 2022. le 31 mars 2022 au plus tard.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-7ed1494b280638212ee21ad5 (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 4. Hoofdstuk II van de voormelde collectieve arbeidsovereen- Art. 4. Le chapitre II de la convention collective de travail du
komst van 12 juni 2014 wordt aangevuld met een artikel 11bis luidende 12 juin 2014 précitée est complété avec un article 11bis rédigé comme
als volgt : suit :
″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft ″Art. 11bis. Les dispositions concernant la répartition en catégories en
de arbeiders tewerkgesteld aan de afbraak en/of verwijdering van ce qui concerne les ouvriers occupés à la démolition et/ou retrait
asbest of van asbesthoudende materialen, zijn eveneens van toepassing d’amiante ou de matériaux contenant de l’amiante, sont également
op de arbeiders actief in de verwerking en het afvoeren van zwak d’application aux ouvriers actifs dans le traitement et le retrait des
gebonden asbestafval.″. déchets d’amiante faiblement lié.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-4f2e07555a145042635f2497 (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er
1 december 2021. décembre 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-db02e47b4ea6e71e7522cf8d (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
98918 BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205886] [2022/205886]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 20 janvier 2022, conclue au sein de la
20 januari 2022, gesloten in het Paritair Comité voor het bouwbe- Commission paritaire de la construction, modifiant la convention
drijf, tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-e179d7d73ca70c0243586f34 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-6ea26f519e1685aa3a5966e0 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 20 januari 2022, du 20 janvier 2022, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-24216094460bde8cffb9b40e (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 14 oktober 2022. Donné à Bruxelles, le 14 octobre 2022.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 20 januari 2022 Convention collective de travail du 20 janvier 2022
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscategorieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 9 mai 2022
9 mei 2022 onder het nummer 172483/CO/124) sous le numéro 172483/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-f55e6a8b622e2d2ada6db90b (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-edac956af605e33e22b2572b (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 6. De arbeiders bedoeld in artikel 3 van deze collectieve Art. 6. Les ouvriers visés à l’article 3 de la présente convention
arbeidsovereenkomst die in dienst zijn op de datum van inwerkingtre- collective de travail qui sont en service à la date de l’entrée en vigueur
ding van deze collectieve arbeidsovereenkomst, en die het bedoelde de cette convention collective de travail, et qui n’ont pas encore obtenu
persoonscertificaat nog niet behaald hebben, dienen vóór 1 april 2023 le certificat de personne visé, doivent être inscrits avant le 1er avril 2023
ingeschreven te worden in een opleiding om dit persoonscertificaat te dans une formation afin d’obtenir ce certificat de personne, sinon ils
halen, zo niet gaan zij op dat ogenblik automatisch over naar passent automatiquement à ce moment à la catégorie II A.
categorie II A.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 14 octobre 2022.
14 oktober 2022.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205865] [2022/205865]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 janvier 2022, conclue au sein de la
26 januari 2022, gesloten in het Paritair Comité voor het bont en Commission paritaire de la fourrure et de la peau en poil, relative
kleinvel, betreffende het stelsel van werkloosheid met bedrijfstoe- au régime de chômage avec complément d’entreprise pour les
slag voor de werknemers met een lange loopbaan (1) travailleurs ayant une carrière longue (1)
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-c3ef18a6eb5e9f1dd163031b (cited by lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 22. Onverminderd de dwingende bepalingen van het Algemeen Reglement voor de Arbeidsbescherming, de codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten, die verplichtingen opleggen aan de arbeiders, is de werkgever verantwoordelijk voor de arbeidsveiligheid.
Hierbij wordt hij bijgestaan door de dienst voor bescherming en preventie op het werk en door de vakbondsafvaardiging, indien er één is.
De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot compenseren van het gevaar dat eventueel bestaat bij de uitvoering van de betrokken prestaties.
Alle voorzorgsmaatregelen en aangepaste maatregelen moeten immers steeds getroffen zijn om de uitvoering van het werk mogelijk te maken in omstandigheden die voldoende veiligheid en bescherming waarborgen.
Het blijft niettemin waar dat het, wegens de bijzondere omstandigheden waarin bepaalde taken moeten uitgevoerd worden, gerechtvaardigd is hiervoor een loonbijslag uit te keren aangezien de arbeiders af te rekenen hebben met spanningen of emoties verbonden aan buitengewone omstandigheden.
Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd waarin de arbeiders bezig zijn met de hierna nader omschreven werken :
Toe te kennen loonbijslag (pct.)
Herstelling van leidaken (natuurlijke of kunstmatige) of pannendaken op normaal dakwerk gelegen op minimum 20 meters hoogte wanneer er kroonlijsten ontbreken . . . . . 10
Schilderen van metalen gebinten en pylonen op een minimum van 15 meters hoogte . . . . . 10
Werken met continu glijbekisting op minder dan 25 meters hoogte . . . . . 10
Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven met een diepte van tenminste 1,70 m . . . . . 10
Werken in galerijen : doorboringswerken tot bij de voltooiing van de voorlopige verlichtings- en ventilatieinstallaties en tot dat de veiligheid, overeenkomstig het algemeen reglement voor de arbeidsbescherming, is gewaarborgd . . . . . 10
Bedienaars van rots-ripmachines als het werk in moeilijke omstandigheden moet worden uitgevoerd (rotsachtig talud en gevaarlijke werkomstandigheden) . . . . . 10
Het werk aan de topmachine . . . . . 15
Nieuwe bekledingen van torenspitsen en koepeldaken . . . . . 25
Bouwen en herstellen van torenspitsen . . . . . 25
Slopingswerken aan gebouwen die in wankele toestand verkeren . . . . . 25
Werken in de omheining of aan gebouwen van in werking zijnde petroleumraffinaderijen (onder "omheining van petroleumraffinaderijen" wordt verstaan : de plaats waar gevaar bestaat of waar speciale voorzorgsmaatregelen wegens gevaar opgelegd zijn), en werken in de warme zone van kerncentrales . . . . . 25
Gezien de installaties van de petroleumraffinaderijen en kemcentrales verschillen van streek tot streek, wordt overeengekomen dat de verschillende interpre- tatiemogelijkheden, die eventueel kunnen oprijzen tussen de plaatselijke werknemers en werkgeversorganisaties, samen door dezen dienen onderzocht. Gevraagd wordt de bijslag van 25 pct. als een maximum te beschouwen. In ieder geval kan deze bijslag nooit minder dan 15 pct. bedragen. Bij ontstentenis van een plaatselijk interpretatievergelijk wordt de normale verzoeningsprocedure ingesteld op verzoek van de meest gerede partij.
Werken uitgevoerd door de "rotskammers" vanaf 15 meters hoogte in de ruimte . . . . . 25
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-e534c30dabedefad43d0c96b (context by lk-ee114bef-2619-46df-b06d-c72364bead7c)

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
- werken op een hoogte van 25 tot 40 meters . . . . . 10
- werken op een hoogte van 40 tot 60 meters . . . . . 20
- werken op een hoogte van 60 tot 80 meters . . . . . 30
- werken op een hoogte van 80 meters en hoger . . . . . 40
De hoogte wordt altijd berekend van de funderingsplaat af.
In de hoogte uitgevoerde ruwbouvvwerken (toren- en flatgebouwen), wanneer degene die deze werken uitvoert zich rechtstreeks in de ruimte bevindt :
- werken op een hoogte van 25 tot 40 meters . . . . . 10
- werken op een hoogte van 40 tot 60 meters . . . . . 20
- werken op een hoogte van 60 tot 80 meters . . . . . 30
- werken op een hoogte van 80 meters en hoger . . . . . 40
Het oprichten en het afbreken van steigers :
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-98289d18cea630c10b4f5fc9 (cited by lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
- meer dan 10 meters in de ruimte . . . . . 10
- meer dan 15 meters in de ruimte . . . . . 25
Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders, hangende loopplanken, hangbruggen en hangsteigers . . . . . 10
Voor de schilders : het werk aan dakgoten met behulp van de haakladders, "dakgootladder" genaamd waarbij genoemde dakgoot zich tenminste 15 meters boven de grond bevindt . . . . . 10
Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in de ruimte en meer dan 15 meters hoog voorzover de arbeiders zich bevinden op hangladers, hangende loopplanken, hangbruggen of hangsteigers . . . . . 10
Werken in de dakgoten zijn uitgesloten.
De loonbijslagen voor het oprichten en het afbreken van steigers meer dan 15 meters in de ruimte en voor werken aan dakgoten op hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn niet van toepassing voor de werken uitgevoerd door de dakdekkers.
De aangeduide percentages moeten berekend worden op het regelingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die werken op de verschillende aangeduide hoogten en voor de uren die aan deze werken besteed worden.
II. Ongezonde, hinderlijke of lastige werken
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f2508cdd54ddf66605b8e6a5 (context by lk-ee114bef-2619-46df-b06d-c72364bead7c)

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
Het uitgieten van zakken cernent in de betonmolen . . . . . 12,5
Behandeling van los cement wanneer er geen spe- ciale installaties zijn en de arbeider ernstig blootgesteld is aan stuivend cement . . . . . 12,5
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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2df1826967734ad49ebf559c (context by lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDSTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9c80802500f02a3c75c49c3c (cited by lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011 en vervangt de collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de arbeidsvoorwaarden en de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden, geldig van 1 januari 2009 tot 31 december 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-68550cecf3f2c69f0b4e8c77 (context by lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-cao-2011-10-13-conditions p-e5fcf6d48d2a7c74efde7579 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
kers en asfalt-profielmeters van koolwaterstof- bétonneurs-spécialistes; boiseurs de galeries;
beton; bestuurders van mixer-wagen; bestuurders boute-feux; carreleurs; charpentiers; charpentiers-
van een voertuig met grindzuiger; betonpolijsters- coffreurs; conducteurs de camion-mixer; conduc-
specialisten; betonwerkerspecialisten; bevloer- teurs de véhicule avec aspirateur de grenailles;
ders; bouwslopers-specialisten; bestuurders van couvreurs en ardoises ou en tuiles; cimentiers;
stamp- en trilmachines voor wegenwerken; bouw- débiteurs-appareilleurs de pierres opérant de m-
beeldhouwers; behangers; cementeerders; gidsen anière autonome selon plan; démolisseurs-spé-
van de bedienaar van grondwerkmachines; gips- cialistes; enrocheurs; ferrailleurs; forgerons, gui-
vormers en kartonneerders; glazenmakers voor des de l'opérateur d'engin de travaux de terrasse-
gewoon of kunstglas en spiegelplaatsers; heiers; ment; maçons; marbriers; menuisiers; menuisiers
ijzervlechters; kasseiers; lei- of pannendekkers; d'escaliers; menuisiers de volets mécaniques; mi-
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 4
leggers-nivelleerders van waterleidingen; loodgie- neurs; monteurs d'échafaudages; monteurs d'ins-
ters-zinkbewerkers; marmerhouwers, marmer- tallation d'aération; monteurs d'isolation thermi-
moeleerders en -plaatsers; metselaars; mijnleg- que; mosaïstes; mouleurs-cartonniers; mouleurs
gers; mijnontstekers; monteerders van verluch- de marbre; niveleurs-poseurs de rails; niveleurs-
tingsinstallaties; monteerders van thermische iso- poseurs de bordures pour les travaux routiers;
latie; mozaïekbewerkers; nivelleerders-spoorleg- niveleurs-poseurs de tuyaux d'égouts et d'ava-
gers; nivelleerders en leggers van kantstenen loirs; niveleurs-poseurs de conduites d'eau; pa-
voor wegenwerken; paklaagzetters; parketleg- veurs; peintres; piloteurs; placeurs de marbre;
```

### pc124-cao-2011-10-13-conditions p-d3936c8a1bdd2e370c1b1b37 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
gers; plafonneerders; putgravers-beschoeiers; plafonneurs; plombiers-zingueurs; polisseurs de
rioolkolkleggers-nivelleerders; rioolleggers-nivel- béton spécialisés; poseurs de dalles; poseurs de
leerders; rolluikmakers; smeden; schrijnwerkers; miroiterie; poseurs de parquets; préposés à la
steigermakers; schilders; steenhouwers van witte conduite de la dameuse ou vibreuse pour les tra-
of blauwe steen; tegelleggers; timmerlieden; tim- vaux routiers; puisatiers-blindeurs; ratisseurs et
merlieden-bekisters; timmerlieden voor galerijen; latteurs de béton hydrocarboné; rejointoyeurs;
trapmakers; voegers; wittesteenzagers; zelfstan- scieurs de pierre blanche; sculpteurs du bâtiment;
dig werkende zager-bereider van stenen volgens tailleurs de pierre blanche ou bleue; tapissiers; vi-
plan; triers; vitriers d'art;
- Werken in samengeperste lucht: sasmeester Travaux dans l'air comprimé: chefs de sas (pour
(voor het versassen van personeel); aangestelden l'éclusage du personnel); opérateurs de l'érecteur;
voor de erektor; ringplaatsers; duikers; placeurs d'anneaux; scaphandriers;
Allerlei: boorders (putten); kraanmannen; machi- Divers: foreurs (puits); grutiers; machinistes d'en-
nisten van mechanische werktuigen; machinisten gins mécaniques; machinistes de locomotives;
van locomotieven; mecaniciens voor het onder- mécaniciens d'entretien, monteurs de paratonner-
houd; monteerders van pylonen; peilers; plaatsers res; monteurs de pylônes; sondeurs.
van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig Les chauffeurs de véhicules automobiles de 18 ton-
draagvermogen van 18 ton en méer worden gelijk- nes et plus de charge utile sont assimilés à des ou-
gesteld met arbeiders van de categorie III. De be- vriers de la catégorie III. Les chauffeurs des autres
```

### pc124-cao-2011-10-13-conditions p-f1e6c10349f3f1f41e70674e (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
stuurders van de andere vrachtwagens worden even- camions sont également assimilés à des ouvriers de
eens gelijkgesteld met arbeiders van de categorie III la catégorie Ill s'ils possèdent une expérience de 3
ais zij ten minste 3 jaren ervaring hebben. ans au moins.
```

### pc124-cao-2011-10-13-conditions p-87499f1d8f7595fc555fdee2 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 10. Categorie IV Article 10. Catégorie IV
Tot de categorie IV behoren de arbeiders wier be- Appartiennent à la catégorie IV, les ouvriers possé-
roepsbekwaamheid kennelijk hoger ligt dan die van dant des aptitudes nettement supérieures à celles
de arbeiders van categorie III. des ouvriers de la catégorie III.
Hun aantal ten opzichte van het totaal der arbeiders Leur nombre par rapport à l'effectif total peut varier
kan vareen naar gelang van de beschouwde beroe- suivant les métiers en cause, entre autres:
pen, onder meer:
a) in de ruwbouwondernemingen kan het aantal ar- a) dans les entreprises de gros oeuvre, le nombre
beiders van de categorie IV de verhouding van één d'ouvriers de la catégorie IV peut excéder la pro-
op vijf tewerkgestelde arbeiders overtreffen, onge- portion d'un ouvrier par tranche de cinq ouvriers oc-
acht de beroepsbekwaamheid van deze laatsten. cupés, quelle que soit la qualification professionnelle
de ceux-ci.
De arbeiders die de onderstaande machines bestu- Toutefois, les ouvriers qui conduisent les engins
ren, dienen evenwel, wanneer deze machines een mentionnés ci-après, dès lors que ces engins dé-
vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à
van de arbeider van categorie IV te krijgen, ais zij recevoir le salaire de l'ouvrier de la catégorie IV s'ils
minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail —5
a
periode wordt tot één jaar teruggebracht voor arbei- moins (cette période de pratique est réduite à un an
```

### pc124-cao-2014-06-12-worker-categories p-3acc66e2a51a845db13ece8e (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
- Algemene bouwwerken: asfaltwerkers; asfalthak- - Travaux généraux de construction: asphalteurs;
kers en asfalt-profielmeters van koolwaterstof- bétonneurs-spécialistes; boiseurs de galeries;
beton; bestuurders van mixer-wagen; bestuurders boute-feux; carreleurs; charpentiers; charpentiers-
van een voertuig met grindzuiger; betonpolijsters- coffreurs; conducteurs de camion-mixer; conduc-
special isten; betonwerkerspecialisten; bevloer- teurs de véhicule avec aspirateur de grenailles;
ders; bouwslopers-specialisten; bestuurders van couvreurs en ardoises ou en tuiles; cimentiers;
stamp- en trilmachines voor wegenwerken; bouw- débiteurs-appareilleurs de pierres opérant de m-
beeldhouwers; behangers; cementeerders; gidsen anière autonome selon plan; démolisseurs-spé-
van de bedienaar van grondwerkmachines; gips- cialistes; enrocheurs; ferrailleurs; forgerons, gui-
vormers en kartonneerders; glazenmakers voor des de l'opérateur d'engin de travaux de terrasse-
gewoon of kunstglas en spiegelplaatsers; heiers; ment; maçons; marbriers; menuisiers; menuisiers
ijzervlechters; kasseiers; lei- of pannendekkers; d'escaliers; menuisiers de volets mécaniques; mi-
leggers-nivelleerders van waterleidingen; loodgie- neurs; monteurs d'échafaudages; monteurs d'ins-
ters-zinkbewerkers; marmerhouwers, marmer- tallation d'aération; monteurs d'isolation thermi-
moeleerders en -plaatsers; metselaars; mijnleg- que; mosaïstes; mouleurs-cartonniers; mouleurs
gers; mijnontstekers; monteerders van verluch- de marbre; niveleurs-poseurs de rails; niveleurs-
tingsinstallaties; monteerders van thermische iso- poseurs de bordures pour les travaux routiers;
latie; mozaïekbewerkers; nivelleerders-spoorleg- niveleurs-poseurs de tuyaux d'égouts et d'ava-
gers; nivelleerders en leggers van kantstenen loirs; niveleurs-poseurs de conduites d'eau; pa-
voor wegenwerken; paklaagzetters; parketleg- veurs; peintres; piloteurs; placeurs de marbre;
```

### pc124-cao-2014-06-12-worker-categories p-816e27f930a336af4d77439a (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
gers; plafonneerders; putgravers-beschoeiers; plafonneurs; plombiers-zingueurs; polisseurs de
rioolkolkleggers-nivelleerders; rioolleggers-nivel- béton spécialisés; poseurs de dalles; poseurs de
leerders; rolluikmakers; smeden; schrijnwerkers; miroiterie; poseurs de parquets; préposés à la
steigermakers; schilders; steenhouwers van witte conduite de la dameuse ou vibreuse pour les tra-
of blauwe steen; tegelleggers; timmerlieden; tim- vaux routiers; puisatiers-blindeurs; ratisseurs et
merlieden-bekisters; timmerlieden voor galerijen; latteurs de béton hydrocarboné; rejointoyeurs;
trapmakers; voegers; wittesteenzagers; zelfstan- scieurs de pierre blanche; sculpteurs du bâtiment;
dig werkende zager-bereider van stenen volgens tailleurs de pierre blanche ou bleue; tapissiers; vi-
plan; triers; vitriers d'art;
- Werken in samengeperste lucht: sasmeester - Travaux dans l'air comprimé: chefs de sas (pour
(voor het versassen van personnel); aangestelden l'éclusage du personnel); opérateurs de l'érecteur;
voor de erektor; ringplaatsers; duikers; placeurs d'anneaux; scaphandriers;
- Allerlei: boorders (putten); kraanmannen; machi- - Divers: foreurs (puits); grutiers; machinistes d'en-
nisten van mechanische werktuigen; machinisten gins mécaniques; machinistes de locomotives;
van locomotieven; mecaniciens voor het onder- mécaniciens d'entretien, monteurs de paratonner-
houd; monteerders van pylonen; peilers; plaatsers res; monteurs de pylônes; sondeurs.
van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig Les chauffeurs de véhicules automobiles de 18 ton-
draagvermogen van 18 ton en meer worden gelijk- nes et plus de charge utile sont assimilés à des ou-
gesteld met arbeiders van de categorie III. De be- vriers de la catégorie III. Les chauffeurs des autres
```

### pc124-cao-2014-06-12-worker-categories p-7207cce3b408a1f752c3ca3c (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
stuurders van de andere vrachtwagens worden even- camions sont également assimilés à des ouvriers de
eens gelijkgesteld met arbeiders van de categorie III la catégorie III s'ils possèdent une expérience de 3
als zij ten minste 3 jaren ervaring hebben. ans au moins.
Arbeiderscategorieën — CAO — 12/06/2014 — CCT — Catégories d'ouvriers — 4
```

### pc124-cao-2014-06-12-worker-categories p-329bf2281c057d8c08e6b249 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 9. Categorie IV Article 9. Catégorie IV
Tot de categorie IV behoren de arbeiders wier be- Appartiennent à la catégorie IV, les ouvriers possé-
roepsbekwaamheid kennelijk hoger ligt dan die van dant des aptitudes nettement supérieures à celles
de arbeiders van categorie III. des ouvriers de la catégorie III.
Hun aantal ten opzichte van het totaal der arbeiders Leur nombre par rapport à l'effectif total peut varier
kan varièren naar gelang van de beschouwde beroe- suivant les' métiers en cause, entre autres:
pen, onder meer:
a) in de ruwbouwondernemingen kan het aantal ar- a) dans les entreprises de gros oeuvre, le nombre
beiders van de categorie IV de verhouding van één d'ouvriers de la catégorie IV peut excéder la pro-
op vijf tewerkgestelde arbeiders overtreffen, onge- portion d'un ouvrier par tranche de cinq ouvriers oc-
acht de beroepsbekwaamheid van deze laatsten. cupés, quelle que soit la qualification professionnelle
de ceux-ci.
De arbeiders die de onderstaande machines bestu- Toutefois, les ouvriers qui conduisent les engins
ren, dienen evenwel, wanneer deze machines een mentionnés ci-après, dès lors que ces engins dé-
vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à
van de arbeider van categorie IV te krijgen, als zij recevoir le salaire de l'ouvrier de la catégorie IV s'ils
minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au
periode wordt tot één jaar teruggebracht voor arbei- moins (cette période de pratique est réduite à un an
ders die in centra voor bestuurders van machines pour les ouvriers ayant terminé avec succès les
van burgerlijke bouwkunde erkend door het Fonds cours d'un cycle de formation ou de formation accé-
```

