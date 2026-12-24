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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-ed5bad6d-bb63-4c77-af89-711451fc92ff

- inputSha256: `68aedd42643362919f6be47c72beec084eb7f7a29f90bdb0262d174b3add4ce9`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-1e130b79a7a83599013f3b5a (context), labour-act-1971/p-ee216fdfa4c29a5937de6588 (cited), labour-act-1971/p-8cbac2e29f3698bfaeef673f (cited), labour-act-1971/p-b58b64eeb717814fbde42e44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed5bad6d-bb63-4c77-af89-711451fc92ff","kind":"obligation","title":"Labour Act art. 20quater: alternating-week agreement before the cycle starts, refusal reasoned within a month, two weeks' notice to stop, documents kept 5 years, worker protection","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"De werkgever die weigert in te gaan op het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, moet deze weigering schriftelijk motiveren en binnen de maand aan de werknemer bezorgen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"uiterlijk gesloten op het tijdstip waarop de werknemer de arbeidsprestaties binnen de in het kader van het wisselend weekregime overeengekomen cyclus aanvangt."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Bij toepassing van een wisselend weekregime moet bovendien op elk tijdstip kunnen worden vastgesteld wanneer de cyclus begint."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"De werknemer heeft het recht om het wisselend weekregime vroegtijdig stop te zetten ten einde zijn oorspronkelijke arbeidsregeling te hervatten, mits hij de werkgever hiervan twee weken voor de start van een nieuwe cyclus op de hoogte brengt."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Nadien moet het door de werkgever worden bewaard gedurende vijf jaar te rekenen vanaf het einde van de periode waarop het betrekking heeft."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Nadien moet ze gedurende vijf jaar worden bewaard, te rekenen vanaf de erin vermelde einddatum."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Nadien moet zij gedurende een jaar worden bewaard, te rekenen vanaf de dag waarop de erin opgenomen uurroosters niet langer van toepassing zijn."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"Het verzoek van de werknemer bedoeld in paragraaf 1, eerste lid, kan geen aanleiding geven tot een nadelige behandeling vanwege de werkgever."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in paragraaf 1, eerste lid, behalve om redenen die vreemd zijn aan dit verzoek."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"gelden als arbeidsduur voor de berekening van de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>"}],"actor":{"text":"Employer receiving a request for an alternating week regime under art. 20quater.","evidenceIds":["e1","e2"]},"action":{"text":"Concludes the written agreement (with start and end dates, max six months) at the latest when the cycle starts, keeps the start of the cycle ascertainable at all times, reasons any refusal in writing within a month, and keeps request and agreement where the work rules are kept and afterwards for five years.","evidenceIds":["e1","e2","e3","e5","e6"]},"conditions":[{"text":"No detrimental treatment and no unilateral termination because of the request.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Termination for reasons unrelated to the request remains possible; the adapted four-week agreement under § 2 is kept for one year after its schedules cease to apply.","evidenceIds":["e7","e9"]}],"timing":[{"text":"Worker may stop early by informing the employer two weeks before the start of a new cycle; public holidays and suspension periods count as working time for the cycle average.","evidenceIds":["e4","e10"]}],"quantities":[{"text":"Retention 5 years (request, agreement); 1 year (§ 2 agreement); 2 weeks' notice to stop.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Copies of the agreement also go to the worker and, on request, to the prevention committee or union delegation (not quoted).","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 20quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3

- inputSha256: `89454385fc7ddb4a8ea68ad84bcc70f38b065e4adc0dece95af96652e1f3e08a`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-1e130b79a7a83599013f3b5a (context), labour-act-1971/p-ee216fdfa4c29a5937de6588 (cited), labour-act-1971/p-8cbac2e29f3698bfaeef673f (cited), labour-act-1971/p-b58b64eeb717814fbde42e44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3","kind":"exception","title":"Labour Act art. 20quater: alternating week regime (two-week cycle, four weeks in the third quarter) on the full-time worker's written request; max 9 h a day and 45 h a week","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Het arbeidsreglement kan voorzien dat, op voorafgaandelijk schriftelijk verzoek van de voltijdse werknemer en na het sluiten van de overeenkomst"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"een wisselend week-regime kan worden toegepast waarbij de bij artikel 19 vastgestelde grenzen worden overschreden. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"een arbeidsregeling georganiseerd volgens een cyclus die is gespreid over een periode van twee opeenvolgende weken waarbij de prestaties in de eerste week worden gecompenseerd door de prestaties in de tweede week"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"In afwijking hierop kan tijdens het 3de trimester een cyclus zich spreiden over een periode van vier opeenvolgende weken"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"week: een periode van zeven opeenvolgende dagen, die zich niet noodzakelijk uitstrekt van maandag tot en met zondag."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"ten gevolge van een onvoorziene gebeurtenis in hoofde van de werknemer, kunnen de partijen overeenkomen dat de cyclus zich uitstrekt over een periode van vier opeenvolgende weken."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"de minimale en maximale dagelijkse arbeidsduur, zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"de minimale en maximale wekelijkse arbeidsduur, zonder dat de arbeidsduur per week vijfenveertig uren mag overschrijden."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"De toepassing van artikel 25bis is enkel toegelaten in de weken waarin een overschrijding van de normale wekelijkse arbeidsduur is voorzien in toepassing van dit artikel."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>"}],"actor":{"text":"Full-time employee who requests an alternating week regime, and the employer whose work rules provide for it.","evidenceIds":["e1"]},"action":{"text":"The art. 19 limits may be exceeded in a cycle over two consecutive weeks in which hours in the first week are compensated in the second, so that the normal weekly working time is respected on average.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The work rules provide for it; the worker makes a prior written request and a written agreement fixes the cycle.","evidenceIds":["e1"]},{"text":"Work rules state at least the average weekly time, possible days and daily time window, and minimum and maximum daily (max 9 h) and weekly (max 45 h) working time.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"In the third quarter a cycle may span four consecutive weeks; an unforeseen event affecting the worker may also justify a four-week cycle by written, reasoned request and annexed agreement.","evidenceIds":["e4","e6"]},{"text":"The 9 h/day and 45 h/week limits may be exceeded when arts. 25, 25bis and 26 apply; voluntary overtime under art. 25bis is only allowed in weeks in which the regime provides for exceeding the normal weekly working time.","evidenceIds":["e9","e11"]}],"timing":[{"text":"Request covers at most six months, renewable; a \"week\" is any seven consecutive days; inserted with effect from 20 November 2022.","evidenceIds":["e2","e5","e10"]}],"quantities":[{"text":"Two-week cycle (four weeks in Q3 or after an unforeseen event); max 9 h/day; max 45 h/week; max six months per request.","evidenceIds":["e3","e4","e7","e8"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Agreement, retention, refusal and protection duties of the same article are a separate proposition.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 20quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d

- inputSha256: `5444aa2de800ed3ebe13a87ba8362f4060a37ff54d6db7536ab72fc4b7b22bcc`
- dependencyDigests: `{}`
- passages: night-work-royal-decree-1998-04-16/p-f9508bd872983076ffe83187 (context), night-work-royal-decree-1998-04-16/p-66a0821b79e6d5ac220c1e84 (cited), night-work-royal-decree-1998-04-16/p-988c2690eb3002f5dc92a6ca (context), night-work-royal-decree-1998-04-16/p-13b88be30af551a8bca9f190 (context), night-work-royal-decree-1998-04-16/p-964bc07c133d2d6e3a366f69 (cited), night-work-royal-decree-1998-04-16/p-24d8e2e68e4f92c2cf31922c (context), night-work-royal-decree-1998-04-16/p-6b898e781db5cdaf0c3d6f18 (context), night-work-royal-decree-1998-04-16/p-714fd648e4145be2a77ab20b (cited), night-work-royal-decree-1998-04-16/p-ae493a31d7f9a47cdba10281 (context), night-work-royal-decree-1998-04-16/p-36f808fff4d0282098e993f0 (context), night-work-royal-decree-1998-04-16/p-b13f3efea3312362de601f3b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d","kind":"definition","title":"Royal decree of 16 April 1998 art. 1: definition of a work regime with night performances (20:00-06:00) and its two exclusions","actor":{"text":"Employer organising a work regime (arbeidsregeling) for its workers, read together with the Act of 17 February 1997 on night work which this royal decree implements.","evidenceIds":["e4","e6"]},"action":{"text":"A work regime counts as a \"work regime with night performances\" when it includes performances between 20:00 and 06:00.","evidenceIds":["e1"]},"conditions":[{"text":"The definition applies for the purposes of the night-work legislation this decree implements (Act of 17 February 1997; consultation under the Labour Act and the night-work Act).","evidenceIds":["e4","e6"]}],"exceptions":[{"text":"Excluded: regimes in which only workers are employed who perform exclusively between 06:00 and 24:00.","evidenceIds":["e1","e2"]},{"text":"Excluded: regimes in which only workers are employed who usually start work from 05:00.","evidenceIds":["e1","e3"]}],"timing":[{"text":"The decree takes effect on 9 April 1998 (art. 4; Justel metadata gives entry into force 9 April 1998); the preamble states the night-work Act enters into force on 8 April 1998.","evidenceIds":["e5","e6","e7"]}],"limitations":["Research package rq-c798a1b70ae1df69800de2cdb0fd7812; reading of the archived Justel consolidated text of the royal decree of 16 April 1998 (generally binding royal decree, NUMAC 1998012225), text updated to 1 June 2026. Evidence e7 (art. 4) is a context passage outside the assigned package.","The exclusions are worded as \"only\" such workers are employed: a regime mixing excluded and non-excluded workers is not excluded on this reading. This interpretation, and how the definition interacts with art. 35-38 of the Labour Act of 16 March 1971 (night-work prohibition and its exceptions) and with sector or company agreements, were not verified.","Current applicability beyond the archived consolidated text was not verified. No executable rule; Flie must not classify a schedule as night work for legal purposes on this proposition alone. Empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-66a0821b79e6d5ac220c1e84","quote":"Onder arbeidsregeling met nachtprestaties dient te worden verstaan een arbeidsregeling met prestaties tussen 20 uur en 6 uur, met uitsluiting van de arbeidsregelingen waarin enkel worden tewerkgesteld :"},{"id":"e2","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-66a0821b79e6d5ac220c1e84","quote":"- werknemers die uitsluitend prestaties verrichten tussen 6 uur en 24 uur;"},{"id":"e3","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-66a0821b79e6d5ac220c1e84","quote":"- werknemers die gewoonlijk beginnen te werken vanaf 5 uur."},{"id":"e4","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-964bc07c133d2d6e3a366f69","quote":"16 APRIL 1998. - Koninklijk besluit tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid"},{"id":"e5","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-964bc07c133d2d6e3a366f69","quote":"Inwerkingtreding : 9 april 1998"},{"id":"e6","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-714fd648e4145be2a77ab20b","quote":"Overwegende dat de wet betreffende de nachtarbeid in werking treedt op 8 april 1998, moeten de ondernemingen dringend op de hoogte worden gebracht van de definitie van een arbeidsregeling met nachtprestaties"},{"id":"e7","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-b13f3efea3312362de601f3b","quote":"Art. 4. Dit besluit heeft uitwerking op 9 april 1998."},{"id":"e8","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-964bc07c133d2d6e3a366f69","quote":"Inwerkingtreding : 9 april 1998"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-04-09","evidenceIds":["e8"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 1, Art. 5, Art. 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2f33f0a0-e7cb-49ff-8169-52aef548c277

- inputSha256: `b3fedf6347c62e0913a8182142e485847b86820571f82f31f31f9f0b56b22212`
- dependencyDigests: `{}`
- passages: night-work-royal-decree-1998-04-16/p-66a0821b79e6d5ac220c1e84 (context), night-work-royal-decree-1998-04-16/p-988c2690eb3002f5dc92a6ca (cited), night-work-royal-decree-1998-04-16/p-36f808fff4d0282098e993f0 (cited), night-work-royal-decree-1998-04-16/p-6b898e781db5cdaf0c3d6f18 (context), night-work-royal-decree-1998-04-16/p-714fd648e4145be2a77ab20b (cited), night-work-royal-decree-1998-04-16/p-ae493a31d7f9a47cdba10281 (context), night-work-royal-decree-1998-04-16/p-b13f3efea3312362de601f3b (context), labour-act-1971/p-a588de5e5dd15054a87adbce (context), labour-act-1971/p-a6d7aa774c8c5d647972f888 (cited), labour-act-1971/p-8a5e742519652ba0b24b6d24 (context), night-work-royal-decree-1998-04-16/p-13b88be30af551a8bca9f190 (context), night-work-royal-decree-1998-04-16/p-964bc07c133d2d6e3a366f69 (cited), night-work-royal-decree-1998-04-16/p-24d8e2e68e4f92c2cf31922c (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2f33f0a0-e7cb-49ff-8169-52aef548c277","kind":"obligation","title":"Royal decree of 16 April 1998 art. 2: mandatory topics of the consultation on introducing night-work regimes","actor":{"text":"Employer holding the consultation of workers' representatives or of the staff required by art. 38 of the Labour Act of 16 March 1971 and art. 9 of the Act of 17 February 1997 on night work.","evidenceIds":["e7","e8"]},"action":{"text":"The consultation must cover: compliance with national CAO no. 46 of 23 March 1990 (accompanying measures for shift work and other work with night performances); the necessary safety measures; childcare options; equal pay for men and women; and the number of workers concerned.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Applies where the consultation under art. 38 Labour Act / art. 9 night-work Act is required (introduction of a regime with night performances).","evidenceIds":["e7","e8","e11","e12","e13"]}],"timing":[{"text":"Context (art. 3, § 2, outside the package): the report of the consultations is sent by registered post to the chair of the joint committee within seven days after the consultations.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-c798a1b70ae1df69800de2cdb0fd7812; archived Justel consolidated text (to 1 June 2026) of the royal decree of 16 April 1998, a generally binding royal decree. Art. 3 § 1 is shown as \"[1 ...]1\" (repealed or emptied by the Act of 18 May 2026, art. 17, in force 1 June 2026); art. 3 § 2 (e9, e10) is a context passage outside this package and its current wording after that Act was not separately verified.","The quotes stop before the section sign, which the extractor renders as U+FFFD (\"� 3\"); the referenced paragraphs are art. 38, § 3 Labour Act and art. 9, § 4 night-work Act per the full text.","When the consultation is legally required (the cases in art. 38 Labour Act and art. 9 of the night-work Act) was not verified here. The archived Act of 18 May 2026 (source labour-act-2026-05-18, art. 16) replaces art. 38, §§ 1 and 2, of the Labour Act and repeals the fourth paragraph of art. 38, § 3; the consultation paragraph must therefore be re-read in its post-2026 wording before relying on this list. Flie only records schedules; it does not run the consultation. No executable rule; empty collections do not imply absence.","Opus review: the archived consolidated Labour Act (to 1 June 2026, source labour-act-1971, art. 38, § 3, e11-e13) still requires the employer to consult the workers' representatives before the procedures of §§ 1 and 2 and lets the King set the minimum topics, which is the basis for this list; the exact cases in which a night regime triggers those procedures were not re-checked here."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"moet over de volgende onderwerpen gaan :"},{"id":"e2","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- de naleving van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties;"},{"id":"e3","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- de nodige veiligheidsmaatregelen;"},{"id":"e4","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- de mogelijkheden inzake kinderopvang;"},{"id":"e5","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- de gelijke behandeling van mannen en vrouwen op het stuk van de bezoldiging;"},{"id":"e6","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- het aantal betrokken werknemers."},{"id":"e7","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"Art. 2. De raadpleging van de werknemersvertegenwoordigers of van het personeel bepaald in artikel 38,"},{"id":"e8","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-714fd648e4145be2a77ab20b","quote":"evenals van de punten waarover de raadplegingen met de werknemersvertegenwoordigers of van het personeel moeten gaan;"},{"id":"e9","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-36f808fff4d0282098e993f0","quote":"Het verslag van de raadplegingen, bedoeld in artikel 9,"},{"id":"e10","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-36f808fff4d0282098e993f0","quote":"wordt, binnen zeven dagen volgend op de raadplegingen, bij een ter post aangetekende brief overgemaakt aan de Voorzitter van het Paritair Comit"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"Alvorens de procedures te beginnen bepaald in de"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"is de werkgever ertoe gehouden de werknemersvertegenwoordigers te raadplegen betreffende de noodzakelijke aanpassingen van de arbeidsvoorwaarden van de werknemers tewerkgesteld in arbeidsregelingen bedoeld in"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"De Koning bepaalt over welke onderwerpen deze raadplegingen tenminste moeten gaan."},{"id":"e14","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-964bc07c133d2d6e3a366f69","quote":"Inwerkingtreding : 9 april 1998"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-04-09","evidenceIds":["e14","e15"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2, Art. 5, Art. 3, Art. 38."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a4b22e9a-3809-4d73-8ef9-d658e546e175

- inputSha256: `246a70d3eaf7bc6302f456008964e71137d326480f5d3528efd1183b4edb342e`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-df0003c42b20e391a06576f5 (context), pc124-agency-work-binding-2015-10-26/p-258fb3e61696574336d6bee5 (cited), pc124-agency-work-binding-2015-10-26/p-9f893a01906e298c9311c594 (cited), pc124-agency-work-binding-2015-10-26/p-885245650cdeb31b65484f99 (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4b22e9a-3809-4d73-8ef9-d658e546e175","kind":"obligation","title":"PC 124 conditions on user undertakings and recognised construction agencies","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"Opdat een werkgever van een onderneming een beroep kan doen op uitzendkrachten, ter beschikking gesteld door een uitzendkantoor bouw, dient hij te ressorteren onder het Paritair Comit"},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"Bovendien dient deze onderneming aan te tonen dat de voorwaarden betreffende de toegang tot het beroep in voorkomend geval vervuld zijn volgens de bepalingen van het koninklijk besluit van 29 januari 2007."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"Deze onderneming mag ook niet het voorwerp uitmaken van een inhoudingsplicht zoals bepaald door het artikel 30bis, § 4, 1ste lid van de wet van 27 juni 1969"},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"De bouwondernemingen kunnen enkel een beroep doen op een bouwuitzendkantoor dat op het ogenblik van het afsluiten van de overeenkomst in het bezit is van de vereiste gewestelijke erkenning als uitzendkantoor, zo deze erkenning voorgeschreven is."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"De overeenkomst tussen het bouwuitzendkantoor en de bouwonderneming vermeldt het erkenningsnummer van het uitzendkantoor."},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-9f893a01906e298c9311c594","quote":"Art. 8. Bovendien kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten."},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."}],"actor":{"text":"A construction undertaking wishing to use agency workers supplied by a construction temporary work agency.","evidenceIds":["e1"]},"action":{"text":"Must fall under PC 124, show fulfilment of access-to-profession conditions where applicable, not be subject to a withholding obligation, and use only a recognised construction agency with a separate legal structure; the agency contract must state the agency's recognition number.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Access-to-profession conditions under the royal decree of 29 January 2007, where applicable.","evidenceIds":["e2"]},{"text":"The undertaking may not be subject to a withholding obligation under Art. 30bis, § 4, first paragraph, of the Act of 27 June 1969 and Art. 403, § 1, of the Income Tax Code 1992.","evidenceIds":["e3"]},{"text":"The agency must hold the required regional recognition at the time the contract is concluded, where such recognition is prescribed.","evidenceIds":["e4"]},{"text":"The agency must have a separate legal structure and be recognised by the competent authorities for agency activities in construction.","evidenceIds":["e6"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","Current Art. 30bis and Art. 403 WIB 92 wording, and current regional agency recognition rules were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6

- inputSha256: `a27a82a313cbc003beda4821ab0d5ad23257b03943165f91568273f4b5b99eb9`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (cited), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6","kind":"obligation","title":"PC 124 user duties on agency worker safety, protective equipment and accident reporting","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-31d75e5b863cdd6875d7c201","quote":"Art. 14. De bepalingen van het koninklijk besluit van 19 februari 1997 tot vaststelling van de maatregelen betreffende de veiligheid en de gezondheid op het werk van uitzendkrachten zijn onverkort van toepassing."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-31d75e5b863cdd6875d7c201","quote":"aan het uitzendkantoor bouw een nauwkeurige omschrijving geven van de verlangde beroepskwalificatie en de specifieke kenmerken van de in te nemen werkpost, evenals van het resultaat van de aan het uit te voeren werk verbonden risicoanalyse"},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-31d75e5b863cdd6875d7c201","quote":"De verantwoordelijkheid voor het leveren en het behoud in gebruiksklare staat van de werkkleding en de gepaste persoonlijke beschermingsmiddelen ligt bij de gebruiker bij wie de uitzendkracht ter beschikking wordt gesteld."},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-31d75e5b863cdd6875d7c201","quote":"De gebruiker die uitzendkrachten tewerkstelt zal bij een arbeidsongeval van de uitzendkracht de wettelijke verplichte meldingen verrichten en het arbeidsongeval opnemen in zijn statistieken."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."}],"actor":{"text":"The user undertaking to which a construction agency worker is assigned.","evidenceIds":["e2","e3"]},"action":{"text":"Must describe required qualifications, workstation characteristics and the risk-analysis result to the agency before assignment, supply and maintain work clothing and suitable PPE, and make the statutory notifications for an agency worker's occupational accident and include it in its statistics.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The royal decree of 19 February 1997 on safety and health of agency workers applies in full.","evidenceIds":["e1"]}],"timing":[{"text":"The description is given before the agency worker is made available.","evidenceIds":["e2"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","The royal decree of 19 February 1997 (now integrated in the Codex over het welzijn op het werk) and current accident-reporting rules were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 14."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c57b1226-2002-431e-b058-16c0da28ef1b

- inputSha256: `248f43ec38f991e0c82ee8aceb457df78d8353e5a0ee74dd439e2b640656bcfc`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-885245650cdeb31b65484f99 (context), pc124-agency-work-binding-2015-10-26/p-05327ad65df6b7beca0dec82 (cited), pc124-agency-work-binding-2015-10-26/p-6d469053bd19b9c942a87a5d (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c57b1226-2002-431e-b058-16c0da28ef1b","kind":"threshold","title":"PC 124 agency day-performance cap of 10 percent for undertakings with more than 10 workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"Art. 10. Voor de ondernemingen die meer dan 10 arbeiders tewerkstellen op het ogenblik van de aanvraag voor uitzendkrachten, is het aantal dagprestaties dat door uitzendkrachten, in het kader van de tijdelijke vermeerdering van het werkvolume, kan worden gepresteerd beperkt."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"Het maximale aantal toegelaten dagprestaties bedraagt 10 pct. van de totale werkbare mandagen van het voorafgaande kalenderjaar."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"(aantal arbeiders x het aantal maanden ingeschreven in de onderneming) gedeeld door 12 en vermenigvuldigd met 219. Elke begonnen maand wordt beschouwd als een volledige maand."},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."}],"actor":{"text":"PC 124 undertakings employing more than 10 workers at the time of requesting agency workers.","evidenceIds":["e1"]},"action":{"text":"Day performances by agency workers for a temporary increase in workload are capped.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only to agency work for a temporary increase in workload.","evidenceIds":["e1"]}],"timing":[{"text":"Reference period: the preceding calendar year.","evidenceIds":["e2"]}],"quantities":[{"text":"More than 10 workers at the time of the request.","evidenceIds":["e1"]},{"text":"Maximum 10% of the total workable man-days of the preceding calendar year.","evidenceIds":["e2"]},{"text":"Workable man-days = (number of workers x number of months registered in the undertaking) / 12 x 219; every started month counts as a full month.","evidenceIds":["e3"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","How 'number of workers' and 'months registered' are counted (per worker sum vs. headcount) is not further defined in the passage.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ead865ae-4144-42bb-9548-0e029e1a46fd

- inputSha256: `c7867767b582b50e173c44dc5009ef67a07f2f52180e8ff0d09ce8bd4c61afc7`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ead865ae-4144-42bb-9548-0e029e1a46fd","kind":"obligation","title":"PC 124 agency worker: 16-hour safety certificate and C3.2A document","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding \"bouw\" hebben genoten."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht."},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."}],"actor":{"text":"The user undertaking (PC 124) employing an agency worker.","evidenceIds":["e1"]},"action":{"text":"Must ensure the agency worker can show a certificate (safety passport) proving safety training of at least 16 hours; the agency worker must also hold a C 3.2 A unemployment document issued by fbz-fse Constructiv in the agency's name and completed with the worker's name and address.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"The certificate is not required for agency workers who already hold a certificate issued or recognised by navb-cnac Constructiv at the end of their apprenticeship, who have at least 5 years' construction experience in the last 15 years, or who can prove earlier construction safety training.","evidenceIds":["e2"]}],"quantities":[{"text":"Safety training of at least 16 hours; experience exemption at least 5 years within the last 15 years.","evidenceIds":["e1","e2"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","Current Constructiv safety-passport programme and whether the C 3.2 A paper document still exists in this form (vs. electronic temporary-unemployment formalities) were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: quote e2 extended to the end of the sentence, because the third exemption in the claim (proof of earlier construction safety training) was not covered by the shorter quote. No change to the claim."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1f17d862-d935-454f-b17d-35ef4784392e

- inputSha256: `438f13f6cd73f644ddc14600b40ca2ba9097e2005cfc63d7859430bbf413b099`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-a232d4e72596bde805b2a7f4 (context), pc124-cao-2005-12-22-working-time/p-7ac16626269c7f53667b9015 (cited), pc124-cao-2005-12-22-working-time/p-5b77162bfc7da18e4d89a2bc (context), pc124-cao-2005-12-22-working-time/p-90263f0fc2552ac9f95f07f8 (context), pc124-cao-2005-12-22-working-time/p-bf007958319f762adcc1b2f6 (cited), pc124-cao-2005-12-22-working-time/p-6c76498a61b748d9cc64c3d0 (context), pc124-cao-2005-12-22-working-time/p-4086460974e7c83b50a0f149 (context), pc124-cao-2005-12-22-working-time/p-a29b2327e3041d1a70a4158a (cited), pc124-cao-2005-12-22-working-time/p-aa71a0d004c830cdef6ce7f9 (context), pc124-cao-2005-12-22-working-time/p-829c3af4cb3e2e90fe57dde8 (context), pc124-cao-2005-12-22-working-time/p-28e03aa163f7efa532563e2c (cited), pc124-cao-2005-12-22-working-time/p-e1297cc310db6995d5e095e5 (context), pc124-cao-2005-12-22-working-time/p-e99f1f7c8bc86c11877d6b00 (context), pc124-cao-2005-12-22-working-time/p-0895cb467c9ab679a0caa0db (cited), pc124-cao-2005-12-22-working-time/p-9e3161c21f45c46206929701 (context), pc124-cao-2005-12-22-working-time/p-40b659c68b8696254e2e6fc6 (context), pc124-cao-2005-12-22-working-time/p-6659d7a48c2b2e4415c92d90 (cited), pc124-cao-2005-12-22-working-time/p-8d43180c1e291ba7b813dab0 (context), pc124-cao-2005-12-22-working-time/p-0a89fd782f07537666431001 (cited), pc124-cao-2005-12-22-working-time/p-d874513d79c7468c0ea331da (context), pc124-cao-2005-12-22-working-time/p-42154030743bdcc3497292b8 (cited), pc124-cao-2005-12-22-working-time/p-b4b1c82fa2a54687445ae37b (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (context), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (cited), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f17d862-d935-454f-b17d-35ef4784392e","kind":"deadline","title":"PC 124 flexible regimes: 12-month period for the 40-hour average, by default 1 April to 31 March","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"Indien U geen andere période kiest, moet U de période gaande van 1 april tôt 31 maart van het"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"De geldigheidsduur van de toetredingsakte moet zo worden vastgesteld dat de regeling tenminste"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"een tweede toepassingsperiode van 12 maanden kan worden toegepast."},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-bf007958319f762adcc1b2f6","quote":"Article 7. La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne de"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a29b2327e3041d1a70a4158a","quote":"' A défaut d'autre choix, la période à indiquer est celle qui s'étend du 1°' avril au 31 mars de l'année qui suit"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-28e03aa163f7efa532563e2c","quote":"A défaut d'autre choix, la période à indiquer est celle qui s'étend du 1 er avril au 31 mars de l'année qui suit."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-0895cb467c9ab679a0caa0db","quote":"Article 7. La période de 12 mois au cours de laquelle la durée hebdomadaire"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6659d7a48c2b2e4415c92d90","quote":"La durée de validité de la convention d'adhésion doit être fixée de manière à permettre au moins"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-0a89fd782f07537666431001","quote":"La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-42154030743bdcc3497292b8","quote":"La durée de validité de l'acte d'adhésion peut être fixée de manière à permettre l'application du régime pendant"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-27762598926a4a6086a1fe8e","quote":"et au maximum deux périodes d'application Par"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"actor":{"text":"PC 124 employer adhering to the sectoral 10-hours-a-day or flexible-week regime.","evidenceIds":["e4","e7"]},"action":{"text":"Must state in the adhesion document the uninterrupted 12-month period over which the 40-hour average weekly working time is respected; if no other period is chosen, it runs from 1 April to 31 March of the following year.","evidenceIds":["e1","e4","e5","e6","e7","e9"]},"conditions":[{"text":"The validity of the adhesion must cover at least one 12-month application period and may be set to cover a second one.","evidenceIds":["e2","e3","e8","e10"]}],"timing":[{"text":"Default period 1 April - 31 March.","evidenceIds":["e1","e5","e6"]}],"quantities":[{"text":"12-month period; at least one and at most two application periods per adhesion.","evidenceIds":["e3","e4","e8","e10","e11"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. No royal decree making it generally binding is among the archived sources (searched docs/legal-knowledge/generated/sources/ for decrees naming this agreement), so its binding status beyond the signatory organisations and their members was not verified.","Later PC 124 agreements archived in the repository amend this CAO (12 June 2014 and 26 June 2023, notably Art. 53bis and Art. 54); whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","Evidence e11 (Art. 39) is outside this package and cited as context; Art. 48 (operative 12-month rule and default period) was read but is also outside this package.","This proposition is based on the annexed model form; the corresponding article of the main 2005 agreement is covered by proposition lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, which should be read together with this one.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10, Art. 7, Art. 39."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-472177b1-5745-472f-8c18-e28503b45327

- inputSha256: `341e6d0069f50b8e30edcb915bbdeba9d2b6ad7d26ad2b4d69434581ee81320a`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-9e5c380e537fdd7d0cda8e32 (context), pc124-cao-2005-12-22-working-time/p-73f1eeec877514a8e9d0d2fd (cited), pc124-cao-2005-12-22-working-time/p-b543c1443ba151e40d603f3d (context), pc124-cao-2005-12-22-working-time/p-82bd36769174aa201a3c34f4 (context), pc124-cao-2005-12-22-working-time/p-8c330a15301832a74aa4225d (cited), pc124-cao-2005-12-22-working-time/p-eb8a7b0a5d5ba982bad2b183 (context), pc124-cao-2005-12-22-working-time/p-d9f1e383625c958076f7ca5f (cited), pc124-cao-2005-12-22-working-time/p-58c96fe1e2fed091cae853e3 (context), pc124-cao-2005-12-22-working-time/p-9d70c22a3c2340ed438e372c (cited), pc124-cao-2005-12-22-working-time/p-f27cd8df0f1f71210d8091e6 (cited), pc124-cao-2005-12-22-working-time/p-fc3845d3881dc957b4e4cdfe (cited), pc124-cao-2005-12-22-working-time/p-5883b88dd68573e1547e4829 (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (cited), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-472177b1-5745-472f-8c18-e28503b45327","kind":"reference","title":"PC 124 working-time CAO 2005 annex: model collective adhesion agreement to the 10-hour-day regime, including an eight-hour guaranteed wage","actor":{"text":"PC 124 undertaking (other than small undertakings without union delegation) adhering to the 10-hours-a-day regime by collective adhesion agreement, and the trade unions signing it.","evidenceIds":["e1","e2","e12"]},"action":{"text":"The model agreement records the regime (weekly time up to +10 hours; up to 2 extra hours a day above the normal daily time in the work rules; extra hours paid at the normal hourly rate when shorter schedules or compensatory rest are applied) and states that a wage of eight hours is guaranteed; the employer undertakes to keep monthly performance statements under art. 52.","evidenceIds":["e3","e4","e5","e6","e7","e11","e13"]},"conditions":[{"text":"Signed by the employer and union representatives (each union sitting in PC 124 and represented in the delegation, or at least two most representative unions without a delegation); sent in duplicate to the chair of PC 124 for approval by the restricted committee.","evidenceIds":["e2","e12","e14"]}],"timing":[{"text":"The form states its own start and end dates and the 12-month reference period; validity must cover at least one 12-month application period (footnote).","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"+10 hours a week, +2 hours a day; eight-hour guaranteed wage.","evidenceIds":["e3","e4","e7"]}],"limitations":["Research package rq-e4ff7df2c21778288b7252d8e79cad91. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","The model forms are annexes to the CAO (layout extraction, single-column Dutch text). A model form restates the CAO and is not an independent legal source; where it adds an element not found in the CAO body (noted below) that element's status is uncertain.","The phrase \"Een loon van acht uren wordt gegarandeerd\" appears in the model form (art. 5, point 5) but not in those words in the CAO body. The nearest body provision is art. 37: when the contract is suspended for incapacity for work, the guaranteed wage charged to the employer equals one fifth of the wage for the 40-hour week of art. 8 (that is, eight hours), and the same rule applies among others to the waiting day, short leave and public holidays. Whether the form sentence means only this, or also guarantees eight hours' pay on a shorter working day, and its binding force were not verified. Evidence e13 (art. 9 of the form) and e14 (address block) are context passages. Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-73f1eeec877514a8e9d0d2fd","quote":"Artikel 2. Deze collectieve arbeidsovereenkomst is van toepassing op de onderneming"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-73f1eeec877514a8e9d0d2fd","quote":"overeenkomst worden ondertekend door een vertegenwoordiger van minstens 2 vakorganisaties die zitting"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"1. Mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 10 uurworden"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"ten belope van maximum twee bijkomende uren per dag4."},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"5. Worden de bijkomende uren betaald aan het normale uurloon van de betrokken arbeider."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"uurroosters toepast met een duur korter dan 40 uur en/of inhaalrust toekent. Een loon van"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"acht uren wordt gegarandeerd."},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d9f1e383625c958076f7ca5f","quote":"Artikel 7. De période van 12 maanden waarbinnen de gemiddelde wekelijkse arbeidsduur"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f27cd8df0f1f71210d8091e6","quote":"Artikel 10. Deze toetredingsovereenkomst treedt in werking op en"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f27cd8df0f1f71210d8091e6","quote":"De geldigheid van de toetredingsovereenkomst moet zo worden vastgesteld dat de regeling tenminste"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f27cd8df0f1f71210d8091e6","quote":"D.w z. twee uren meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur."},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-fc3845d3881dc957b4e4cdfe","quote":"• Voor elk van de vakorqanisaties:"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-9d70c22a3c2340ed438e372c","quote":"2. de maandelijkse prestatiestaten6 op te maken conform artikel 52 van de collectieve"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a0583a6602a169e2ac122523","quote":"De Voorzitter van het Paritair Comité voor het Bouwbedrijf"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 5, Art. 7, Art. 10, Art. 9, Art. 58."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5faf7137-b5ff-426c-bac2-441e2c9f157d

- inputSha256: `69fd290f230ddf51c3c88445aa660a28f8ee5e8ac0eeb6dcd98047ced693e5c7`
- dependencyDigests: `{"lk-d445b94b-bfe1-4c69-9563-b626e44319d0": "cb322a589dfb9395ce39fcc75a279e6ad5c904cefb2fed2f446bef23c770470c"}`
- passages: pc124-cao-2005-12-22-working-time/p-47718499be6e106598612797 (context), pc124-cao-2005-12-22-working-time/p-163b043f0fe9e6f24d81a87f (cited), pc124-cao-2005-12-22-working-time/p-236676603464eeadaed6b8b8 (cited), pc124-cao-2005-12-22-working-time/p-35b5cb7e8fc6b9519192f413 (context), pc124-cao-2005-12-22-working-time/p-bd1cb24781e116e67b1232a0 (cited), pc124-cao-2005-12-22-working-time/p-2f1e63e0bf614656dc1100b3 (cited), pc124-cao-2005-12-22-working-time/p-65cbf437502698066445e098 (context), pc124-cao-2005-12-22-working-time/p-4717ae0f5e3fd94d283e4f3b (context), pc124-cao-2005-12-22-working-time/p-b911134c2289928506339b79 (cited), pc124-cao-2005-12-22-working-time/p-3209e39e5276e8fa2f40dc0f (cited), pc124-cao-2005-12-22-working-time/p-f847a56994b44806b3cfd3c2 (cited), pc124-cao-2005-12-22-working-time/p-8e000a28c493bd99444e71f2 (cited), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-084acffcfe1b269ad170f585 (cited), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (cited), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (context), pc124-cao-2005-12-22-working-time/p-c53ebad1717a1858902885b9 (context), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (context), pc124-cao-2005-12-22-working-time/p-13557efdf521117ee6a05f38 (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (cited), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5faf7137-b5ff-426c-bac2-441e2c9f157d","kind":"obligation","title":"PC 124 collective adhesion agreement to the sectoral flexible-week or 10-hours-a-day regime (firms with a union delegation or 50 or more ONSS-declared workers): signed by the employer and union representatives","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-163b043f0fe9e6f24d81a87f","quote":"La présente convention doit être signée par un représentant de chacune des organisations syndicales siégeant"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-236676603464eeadaed6b8b8","quote":"dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation syndicale de"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-236676603464eeadaed6b8b8","quote":"l'entreprise A défaut de délégation syndicale, la convention doit être signée par un représentant d'au moins deux"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-236676603464eeadaed6b8b8","quote":"organisations syndicales siégeant au sein de la Commission paritaire de la construction et qui sont les plus"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2f1e63e0bf614656dc1100b3","quote":"syndicale de l'entreprise. A défaut de délégation syndicale, la convention doit être signée par un"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-bd1cb24781e116e67b1232a0","quote":"et les organisations représentatives des travailleurs suivantes :3"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-3209e39e5276e8fa2f40dc0f","quote":"Article 43. § 1 e r . Pour les entreprises visées à"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"l'article 40, paragraphe 3, l'employeur remet à la"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"délégation syndicale une copie de la convention"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"La convention collective d'adhésion est signée par"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"l'employeur et par un représentant de chacune des"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"organisations syndicales siégeant au sein de la"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"A défaut de délégation syndicale dans l'entreprise,"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"l'employeur et par un représentant d'au moins"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"deux organisations syndicales qui siègent au sein"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"sont les plus représentatives du personnel ouvrier"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"§ 2. Les entreprises qui n'ont pas de délégation"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"syndicale et qui occupent moins de 50 travailleurs,"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"déclarés à l'O.N.S.S. au 30 juin de l'année qui"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"d'adhésion ad hoc intitulé \"acte d'adhésion\"."},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b0d2593af847ed46c9083ad6","quote":"§ 3. Les autres entreprises utilisent le formulaire"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b0d2593af847ed46c9083ad6","quote":"d'adhésion ad hoc intitulé \"convention collective"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b911134c2289928506339b79","quote":"• signe et date l'acte d'adhésion;"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8e000a28c493bd99444e71f2","quote":"§ 2. L'employeur communique au Président de la"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8e000a28c493bd99444e71f2","quote":"communiquée en double exemplaire, la copie étant"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d4115ea9d46aa56f7158a392","quote":"strictement limitée à la vérification de la conformité"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"actor":{"text":"PC 124 employer adhering to the sectoral flexible-week or 10-hours-a-day regime through a 'convention collective d'adhésion', i.e. a firm referred to in art. 40 § 3 of the CAO of 22 December 2005 (one that has a union delegation or occupied 50 or more workers declared to the ONSS on 30 June of the year before adhesion).","evidenceIds":["e6","e7","e8","e21","e22"]},"action":{"text":"Under art. 43 § 1, the employer first gives the union delegation a copy of the completed collective adhesion agreement; the agreement is signed by the employer and by a representative of each union sitting in the PC 124 joint committee that is represented in the company's union delegation. Under art. 43 § 2 the employer sends the signed agreement in duplicate (copy certified by the employer) to the Chair of the joint committee.","evidenceIds":["e1","e2","e8","e9","e10","e11","e12","e24","e25"]},"conditions":[{"text":"The collective adhesion agreement, and so these signature rules, applies only to firms that are not covered by art. 40 § 2: firms that have a union delegation, or that occupied 50 or more workers (manual and white-collar) declared to the ONSS on 30 June of the year before adhesion (art. 40 §§ 2-3).","evidenceIds":["e17","e18","e19","e21","e22"]},{"text":"The restricted committee's approval is strictly limited to checking that adhesion acts and agreements conform to the CAO (art. 45 § 3), so an agreement signed under the wrong form or without the required signatures is not conforming.","evidenceIds":["e26"]}],"exceptions":[{"text":"A firm without a union delegation that must use the collective adhesion agreement (so one with 50 or more ONSS-declared workers) has it signed by the employer and by a representative of at least two unions sitting in the joint committee that are the most representative of the company's blue-collar staff (art. 43 § 1, third paragraph; repeated in the model-form footnote).","evidenceIds":["e3","e4","e5","e13","e14","e15","e16"]},{"text":"Negative scenario: a firm with no union delegation that occupied fewer than 50 ONSS-declared workers on 30 June of the preceding year (for example 30 workers) does not use the collective adhesion agreement but the 'acte d'adhésion' (art. 40 § 2); no union signature is required, and the employer signs and dates the act after the 8-day observations register of art. 42 (art. 42 § 3).","evidenceIds":["e17","e18","e19","e20","e23"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. No royal decree making it generally binding is among the archived sources (searched docs/legal-knowledge/generated/sources/ for decrees naming this agreement), so its binding status beyond the signatory organisations and their members was not verified.","Later PC 124 agreements archived in the repository amend this CAO (12 June 2014 and 26 June 2023, notably Art. 53bis and Art. 54); whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","The quotes e1-e6 are footnotes of the French model forms annexed to the CAO; the operative rule is art. 43 §§ 1-2, now cited directly (e7-e16, e24-e25, French column of the bilingual text; the passage tool labels the continuation of art. 43 § 1 as 'Art. 40', but its text begins 'l'article 40, paragraphe 3' after 'Article 43. § 1 e r . Pour les entreprises visées à').","LR5 improvement 2026-12-11: the record no longer applies the signature rule to every firm. Art. 40 §§ 2-3 make the collective adhesion agreement the form only for firms with a union delegation or with 50 or more ONSS-declared workers; small firms without a delegation use the employer-signed 'acte d'adhésion' of arts. 40 § 2 and 42 without union signatures. Title, actor, conditions and exceptions were corrected, a negative scenario added, art. 43 § 1-2 cited as primary evidence, and a DEPENDS_ON edge added to the art. 40 form-choice record. The restricted committee only checks the conformity of acts and agreements with the CAO (art. 45 § 3, e26), so a file signed under the wrong procedure is not conforming.","LR5 improvement 2026-12-11: the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation, arts. 7-9) repeats the same form choice and signature rules for adhesions under art. 26bis of the Labour Act; it does not amend arts. 40-43 of the CAO of 22 December 2005, and no archived text was found that does. Whether the regimes are still used in this form remains unverified.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-d445b94b-bfe1-4c69-9563-b626e44319d0","evidenceIds":["e8","e21","e22"],"note":"Art. 43 § 1 applies to the firms of art. 40 § 3; which firms use the collective adhesion agreement is set by art. 40 §§ 2-3, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e27"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 1, Art. 1er, Art. 43, Art. 40, Art. 45."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-7bc9df00-84f8-451b-ac49-becd3d3b838f

- inputSha256: `c5db3ac374140dd6c1bddfb3e007ab69a3d4d442879b5659032fbfd5f0726ed2`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-fc3845d3881dc957b4e4cdfe (context), pc124-cao-2005-12-22-working-time/p-5883b88dd68573e1547e4829 (cited), pc124-cao-2005-12-22-working-time/p-78008980ca5dbb9e951fb97b (cited), pc124-cao-2005-12-22-working-time/p-7da2a4061958510b1b76935b (cited), pc124-cao-2005-12-22-working-time/p-8286d81547687d9265f7d734 (cited), pc124-cao-2005-12-22-working-time/p-34605a2e4843ed7114565499 (cited), pc124-cao-2005-12-22-working-time/p-38e43ef97449a22d00ab782e (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7bc9df00-84f8-451b-ac49-becd3d3b838f","kind":"reference","title":"PC 124 working-time CAO 2005 annex: model adhesion act to the 10-hour-day regime for undertakings without union delegation and under 50 workers","actor":{"text":"PC 124 construction undertaking with fewer than 50 workers on 30 June of the preceding year and no union delegation, adhering to the 10-hours-a-day regime.","evidenceIds":["e1","e3"]},"action":{"text":"The model act records the regime (up to 2 extra hours a day; shorter schedules with a minimum of 6 hours and/or rest days; extra hours at normal hourly rate), the 12-month reference period, and the employer's confirmations that no union delegation exists and that the art. 42 worker-consultation procedure was followed; the employer undertakes to keep the employment level, keep monthly performance statements (art. 52), and attach the approved act to the work rules (it also undertakes to apply the regime in line with the CAO), and annexes the observations register.","evidenceIds":["e2","e4","e5","e6","e7","e8","e10","e11","e12","e13","e14"]},"conditions":[{"text":"Only usable by construction undertakings with fewer than 50 workers on 30 June of the preceding year and no union delegation.","evidenceIds":["e3","e1"]}],"timing":[{"text":"Default 12-month period 1 April - 31 March if no other is chosen (footnote).","evidenceIds":["e9"]}],"limitations":["Research package rq-e4ff7df2c21778288b7252d8e79cad91. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","The model forms are annexes to the CAO (layout extraction, single-column Dutch text). A model form restates the CAO and is not an independent legal source; where it adds an element not found in the CAO body (noted below) that element's status is uncertain.","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5883b88dd68573e1547e4829","quote":"Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5883b88dd68573e1547e4829","quote":"• In toepassing van de sectorale regeling van de 10 uren per dag mag"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-78008980ca5dbb9e951fb97b","quote":"Dit model van toetredingsakte kan slechts worden gebruikt door de bouwondernemingen die minder dan 50"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-78008980ca5dbb9e951fb97b","quote":"maandag tôt vrijdag, ten belope van maximum twee bijkomende uren"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7da2a4061958510b1b76935b","quote":"door de invoering van uurregelingen met kortere duur (minimale dagelijkse"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7da2a4061958510b1b76935b","quote":"De bijkomende uren worden betaald aan het normale uurloon van de"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8286d81547687d9265f7d734","quote":"• dat er in de onderneming geen vakbondsafvaardiging bestaat;"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8286d81547687d9265f7d734","quote":"• dat de raadplegingsprocedure van de arbeiders van de onderneming werd"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8286d81547687d9265f7d734","quote":"Indien U geen andere période kiest, moet U de période gaande van 1 april tôt 31 maart van het volgende jaar"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-34605a2e4843ed7114565499","quote":"• het tewerkstellingspeil in de ondememing te behouden tijdens de"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-34605a2e4843ed7114565499","quote":"• de maandelijkse prestatiestaat9 op te maken bepaald in artikel 52 van de"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-34605a2e4843ed7114565499","quote":"• Het register voor opmerkingen dat gedurende de bij punt 4.1. bedoelde"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-34605a2e4843ed7114565499","quote":"goedgekeurde toetredingsakte bij het arbeidsreglement van de"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-34605a2e4843ed7114565499","quote":"• de sectorale regeling van de 10 uren per dag toe te passen"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-8ef6ca16-a676-470b-8342-84fb56745290

- inputSha256: `3b45602badb5439e628700c93c3194bcb407d5f315f74027f7cb1b4ecef71dfd`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-7ac16626269c7f53667b9015 (context), pc124-cao-2005-12-22-working-time/p-5b77162bfc7da18e4d89a2bc (cited), pc124-cao-2005-12-22-working-time/p-47718499be6e106598612797 (context), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (context), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ef6ca16-a676-470b-8342-84fb56745290","kind":"obligation","title":"PC 124 sectoral flexible week: documents to annex to the adhesion act","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"Ondergetekende voegt documenten als bijlage bij deze toetredingsakte"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"• Het register voor opmerkingen dat gedurende de bij punt 4.1.2. bedoelde"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"• Een kopie van de normale uurregelingen die in de ondememing worden"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"• Een kopie van het bij punt 2.5. bedoelde document i.v.m. de verschillende"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"Ik bevestig op mijn eer dat deze verklaring getrouw en volledig is."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d5ababe5f83bce3283636483","quote":"§ 4. L'employeur joint à son formulaire d'adhésion"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"actor":{"text":"PC 124 employer signing the adhesion act (no union delegation, under 50 workers) to the sectoral flexible-week regime.","evidenceIds":["e1"]},"action":{"text":"Annexes to the act the register of observations kept available to the workers during the consultation period, a copy of the normal working schedules applied in the company and a copy of the document listing the schedules that may be applied under the sectoral flexible week, and certifies on honour that the declaration is true and complete.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. No royal decree making it generally binding is among the archived sources (searched docs/legal-knowledge/generated/sources/ for decrees naming this agreement), so its binding status beyond the signatory organisations and their members was not verified.","Later PC 124 agreements archived in the repository amend this CAO (12 June 2014 and 26 June 2023, notably Art. 53bis and Art. 54); whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","Art. 40 § 4 (schedules document) and Art. 42 (consultation register, 8 days) are operative provisions outside this package, read as context.","This proposition is based on the annexed model form; the corresponding article of the main 2005 agreement is covered by proposition lk-d445b94b-bfe1-4c69-9563-b626e44319d0, which should be read together with this one.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10, Art. 40."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a416e801-8d78-4757-b7c6-e2abd361665f

- inputSha256: `efcac93f899245708782f259c0e2ae8b2b3247b994caf21542b8f30fbdf619dc`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-5b77162bfc7da18e4d89a2bc (context), pc124-cao-2005-12-22-working-time/p-47718499be6e106598612797 (cited), pc124-cao-2005-12-22-working-time/p-163b043f0fe9e6f24d81a87f (context), pc124-cao-2005-12-22-working-time/p-a29b2327e3041d1a70a4158a (cited), pc124-cao-2005-12-22-working-time/p-aa71a0d004c830cdef6ce7f9 (cited), pc124-cao-2005-12-22-working-time/p-7f91a79682ca0a0caf4dd2b9 (context), pc124-cao-2005-12-22-working-time/p-e1297cc310db6995d5e095e5 (context), pc124-cao-2005-12-22-working-time/p-4717ae0f5e3fd94d283e4f3b (cited), pc124-cao-2005-12-22-working-time/p-bd1cb24781e116e67b1232a0 (context), pc124-cao-2005-12-22-working-time/p-40b659c68b8696254e2e6fc6 (context), pc124-cao-2005-12-22-working-time/p-6659d7a48c2b2e4415c92d90 (cited), pc124-cao-2005-12-22-working-time/p-8d43180c1e291ba7b813dab0 (context), pc124-cao-2005-12-22-working-time/p-4086460974e7c83b50a0f149 (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (context), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (cited), pc124-cao-2005-12-22-working-time/p-a3dc2c4bcb7313d4faed831d (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a416e801-8d78-4757-b7c6-e2abd361665f","kind":"obligation","title":"PC 124 flexible-regime adhesion documents are sent in duplicate for approval by the Restricted Committee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-47718499be6e106598612797","quote":"Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée en double"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-47718499be6e106598612797","quote":"exemplaire (original et copie certifiée conforme par l'employeur), pour approbation par le"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-aa71a0d004c830cdef6ce7f9","quote":"Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4717ae0f5e3fd94d283e4f3b","quote":"approbation par le Comité restreint de la Commission paritaire de la Construction,"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6659d7a48c2b2e4415c92d90","quote":"(original et copie certifiée conforme par l'employeur), pour approbation par le Comité restreint"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a29b2327e3041d1a70a4158a","quote":"Cette convention est conclue sous réserve d'approbation par le Comité restreint de la"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"45, la convention d'adhésion ou l'acte d'adhésion"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"est considéré comme ayant été approuvé."},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"actor":{"text":"PC 124 employer adhering to the sectoral 10-hours-a-day or flexible-week regime.","evidenceIds":["e1","e3"]},"action":{"text":"Must send the completed, dated and signed adhesion act or collective adhesion agreement in two copies (original and a copy certified by the employer) to the President of the PC 124 joint committee for approval by the Restricted Committee; the agreement is concluded subject to that approval.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"If the Restricted Committee takes no decision within the Art. 45 time limit, the act or agreement is deemed approved.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. No royal decree making it generally binding is among the archived sources (searched docs/legal-knowledge/generated/sources/ for decrees naming this agreement), so its binding status beyond the signatory organisations and their members was not verified.","Later PC 124 agreements archived in the repository amend this CAO (12 June 2014 and 26 June 2023, notably Art. 53bis and Art. 54); whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","Art. 45-46 (six-week decision period, deemed approval) are cited from passages outside this package as context. The forms give a postal address for the joint committee president; it is not reproduced here and may have changed.","This proposition is based on the annexed model form; the corresponding article of the main 2005 agreement is covered by proposition lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, which should be read together with this one.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10, Art. 46."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5

- inputSha256: `cb7e1b95a33b1a272b2466f0b070b29016ca18408d618f9dfe01919a27d96b2c`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-a232d4e72596bde805b2a7f4 (context), pc124-cao-2005-12-22-working-time/p-7ac16626269c7f53667b9015 (cited), pc124-cao-2005-12-22-working-time/p-5b77162bfc7da18e4d89a2bc (cited), pc124-cao-2005-12-22-working-time/p-47718499be6e106598612797 (context), pc124-cao-2005-12-22-working-time/p-d874513d79c7468c0ea331da (context), pc124-cao-2005-12-22-working-time/p-42154030743bdcc3497292b8 (cited), pc124-cao-2005-12-22-working-time/p-b4b1c82fa2a54687445ae37b (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5","kind":"obligation","title":"PC 124 sectoral flexible week: employer undertakings in the adhesion act, including monthly performance statements to the FBZ","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"de wettelijke regeling van de flexibele arbeidsweek (art. 20 bis van de wet"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"het tewerkstellingspeil in de ondememing te behouden tijdens de"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"de maandelijkse prestatiestaat9 op te maken en elke maand op te sturen"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"naar het Fonds voor Bestaanszekerheid van de Werkiieden uit het"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"op vraag van het Fonds voor Bestaanszekerheid van de Werkiieden uit het"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"waardoor het Fonds de toekenning van de inhaalrust kan controleren;"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"goedgekeurde toetredingsakte bij het arbeidsreglement van de"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-42154030743bdcc3497292b8","quote":"à ne pas appliquer, pendant la durée de validité du présent acte"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-42154030743bdcc3497292b8","quote":"à établir les états mensuels de prestations9 et à communiquer ceux-ci"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-42154030743bdcc3497292b8","quote":"chaque mois au Fonds de Sécurité d'Existence des ouvriers de la"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"de sectorale regeling van de flexibele arbeidsweek toe te passen"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"actor":{"text":"PC 124 employer signing the adhesion act to the sectoral flexible-week (9 hours a day) regime.","evidenceIds":["e11","e8"]},"action":{"text":"Undertakes, for the validity of the act, not to apply the statutory flexible week (Labour Act Art. 20bis), to maintain the employment level, to draw up the monthly performance statement and send it every month to the Fund for Security of Subsistence of construction workers (FBZ/FSE), to provide the Fund on request with further information and supporting documents to check the compensatory rest, and to attach the approved act to the work rules.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"timing":[{"text":"Monthly performance statements are sent every month.","evidenceIds":["e3","e9","e10"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. No royal decree making it generally binding is among the archived sources (searched docs/legal-knowledge/generated/sources/ for decrees naming this agreement), so its binding status beyond the signatory organisations and their members was not verified.","Later PC 124 agreements archived in the repository amend this CAO (12 June 2014 and 26 June 2023, notably Art. 53bis and Art. 54); whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","The Dutch quotes come from the annexed Dutch adhesion act and the French ones from the French act for the same regime. The content of the monthly performance statement is set by Art. 52 (identity, extra hours worked, recovered and outstanding, dates and reasons of rest days), read as context outside this package. Current FBZ/FSE reporting channels and deadlines were not verified; under Art. 22 (read as context) the Fund's board sets the deadlines and modalities of the monthly communication. Overlap: existing proposition lk-b9f52ff1-9433-4230-af34-ef4c5945fe34 records the statutory-flexible-week, monthly-statement and information undertakings from the model forms; the employment-level and work-rules undertakings are added here.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce

- inputSha256: `796864abba749853b9f677ab2015c15928d0104c761988446fc51e4136c353d2`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-48b823c28ee12ee5dd86147b (context), pc124-cao-2005-12-22-working-time/p-ff4fab2d9dc9040a3b4f4f8e (cited), pc124-cao-2005-12-22-working-time/p-7926c6e52eb96b8d735a488d (cited), pc124-cao-2005-12-22-working-time/p-b699af3c3138ed6b484961c7 (cited), pc124-cao-2005-12-22-working-time/p-e6c928bee848122efab82903 (cited), pc124-cao-2005-12-22-working-time/p-f9067ba0ac580f4270931905 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-8afbcd50ed5009305b0cc396 (context), pc124-cao-2005-12-22-working-time/p-cf2f751f43d0143cd8c7a445 (cited), pc124-cao-2005-12-22-working-time/p-754ec217d2a1f4ba5a2c3ba9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce","kind":"obligation","title":"PC 124 working-time CAO 2005 arts. 17-18: flexible week — one paid rest day per 8 extra hours, granted on bad-weather or economic-shortage days, on a normal working day","actor":{"text":"Employer applying the PC 124 sector flexible-week regime.","evidenceIds":["e1","e2"]},"action":{"text":"Must compensate the extra hours with full paid rest days, one rest day per 8 extra hours worked, granted to the workers concerned as soon as one or more bad-weather days or a period of lack of work for economic reasons occurs that, without the rest days, would have justified temporary unemployment.","evidenceIds":["e1","e2","e3","e5","e6","e7","e8","e14"]},"conditions":[{"text":"The sector flexible-week regime applies only after the employer has acceded to it under the procedures and rules of chapter 6 (art. 20).","evidenceIds":["e16","e17"]},{"text":"The rest day must fall on a day on which the worker would normally have worked had there been no compensatory rest.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"Rest may be granted at other times only when the internal limit of 65 hours (art. 26bis Labour Act) is reached, or when the bad-weather/economic days are insufficient to absorb the balance before the end of the 12-month period (art. 17 § 3, context).","evidenceIds":["e12","e13"]}],"timing":[{"text":"Within the uninterrupted 12-month period of art. 48; CAO in force 1 January 2006.","evidenceIds":["e4","e15"]}],"quantities":[{"text":"One rest day per 8 extra hours.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Art. 17 §§ 1 and 3 (e1, e12, e13) lie outside research package rq-9e1edc5299b4526ed466fff784e030a6 and were read as context there; art. 17 § 2 (e2-e8, e14) and art. 18 (e9-e11) are in it, and art. 58 (e15) comes from another research package. All are cited as evidence here. Art. 19 keeps the internal limit of 130 hours of the CAO of 29 September 2005 (not read); that CAO was repealed from 1 January 2014 by art. 14, § 3, of the archived CAO of 12 June 2014, which sets its own art. 26bis limits, so the reference in art. 19 is outdated. This links weather records to rest-day planning: on a qualifying bad-weather day a flexible-week company grants a rest day instead of temporary unemployment while extra hours remain; Flie does not make that choice. The 65 hours is the wording of this 2005 agreement: the current text of art. 26bis of the Labour Act in the saved copy (source labour-act-1971) sets the internal limit of § 1bis at 143 hours since 1 February 2017 and keeps 65 hours only in § 3 for the cases of arts. 25 and 26 § 2, so which limit applies to this regime today was not checked.","LR5 improvement 2026-12-10: the note on cited and context passages was made precise (non-material).","LR5 improvement 2026-12-10: the accession condition of art. 20 (e16, e17) was added; chapter 6 procedures were not read."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ff4fab2d9dc9040a3b4f4f8e","quote":"toekenning van volledige betaalde rustdagen."},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"§ 2. De compensatie gebeurt door één inhaalrust-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"dag per 8 bijkomende uren die werden gepres-"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"12 maanden, bedoeld in artikel 48, zodra:"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• één of meerdere dagen slecht weer voor-"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"geweest, de tijdelijke werkloosheid van deze"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• zich een période van gebrek aan werk om"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"economische redenen aandient die, indien er"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e6c928bee848122efab82903","quote":"Artikel 18. De bij artikel 17 bedoelde inhaalrust"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e6c928bee848122efab82903","quote":"moet samenvallen met een dag waarop de"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e6c928bee848122efab82903","quote":"arbeider normaal zou hebben gewerkt indien deze"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"• de interne limiet van 65 uren, bedoeld in artikel"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"van bijkomende uren weg te werken vôôr het"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"teerd. Zij moet aan de betrokken arbeiders worden"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"bedoeld in artikel 1, nadat de werkgever tôt de"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"sectorale regeling is toegetreden volgens de pro-"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e18"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 17, Art. 18, Art. 58, Art. 20."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### labour-act-1971 p-1e130b79a7a83599013f3b5a (context by lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
(1)<Ingevoegd bij W 2017-03-05/03, art. 68, 038; Inwerkingtreding : 01-02-2017>
```

### labour-act-1971 p-ee216fdfa4c29a5937de6588 (cited by lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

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

### labour-act-1971 p-8cbac2e29f3698bfaeef673f (cited by lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
§ 7. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten gelden als arbeidsduur voor de berekening van de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus.
§ 8. De grenzen vastgesteld in paragraaf 3, 4° en 5°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26.
De toepassing van artikel 25bis is enkel toegelaten in de weken waarin een overschrijding van de normale wekelijkse arbeidsduur is voorzien in toepassing van dit artikel.
§ 9. Het verzoek van de werknemer bedoeld in paragraaf 1, eerste lid, kan geen aanleiding geven tot een nadelige behandeling vanwege de werkgever.
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in paragraaf 1, eerste lid, behalve om redenen die vreemd zijn aan dit verzoek.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-b58b64eeb717814fbde42e44 (context by lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 21. <W 1989-12-22/31, art. 189, 006; Inwerkingtreding : 09-01-1990> De duur van elke werkperiode mag niet korter zijn dan drie uren. Deze duur kan gewijzigd worden door de Koning of door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
Onverminderd de bepalingen van het eerste lid, kan de Koning voorwaarden stellen aan de verdeling van prestaties in verschillende werkperiodes tijdens eenzelfde dag.
```

### night-work-royal-decree-1998-04-16 p-f9508bd872983076ffe83187 (context by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d)

```text
Tekst
HOOFDSTUK I. - Definitie van een arbeidsregeling met nachtprestaties.
```

### night-work-royal-decree-1998-04-16 p-66a0821b79e6d5ac220c1e84 (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Artikel 1. Onder arbeidsregeling met nachtprestaties dient te worden verstaan een arbeidsregeling met prestaties tussen 20 uur en 6 uur, met uitsluiting van de arbeidsregelingen waarin enkel worden tewerkgesteld :
- werknemers die uitsluitend prestaties verrichten tussen 6 uur en 24 uur;
- werknemers die gewoonlijk beginnen te werken vanaf 5 uur.
HOOFDSTUK II. - Raadpleging van de werknemersvertegenwoordigers of van het personeel.
```

### night-work-royal-decree-1998-04-16 p-988c2690eb3002f5dc92a6ca (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 2. De raadpleging van de werknemersvertegenwoordigers of van het personeel bepaald in artikel 38, § 3 van de arbeidswet van 16 maart 1971 en in artikel 9, § 4 van de wet van 17 februari 1997 betreffende de nachtarbeid moet over de volgende onderwerpen gaan :
- de naleving van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties;
- de nodige veiligheidsmaatregelen;
- de mogelijkheden inzake kinderopvang;
- de gelijke behandeling van mannen en vrouwen op het stuk van de bezoldiging;
- het aantal betrokken werknemers.
```

### night-work-royal-decree-1998-04-16 p-13b88be30af551a8bca9f190 (context by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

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
Dossiernummer : 1998041631
Naar boven
Naar boven
```

### night-work-royal-decree-1998-04-16 p-964bc07c133d2d6e3a366f69 (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Titel
1998012225
16 APRIL 1998. - Koninklijk besluit tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid(NOTA : Raadpleging van vroegere versies vanaf 24-04-1998 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 24 april 1998
Nummer: 1998012225
bladzijde: 12651
Dossiernummer: 1998-04-16/31
Inwerkingtreding : 9 april 1998
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### night-work-royal-decree-1998-04-16 p-24d8e2e68e4f92c2cf31922c (context by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Inhoudstafel
HOOFDSTUK I. - Definitie van een arbeidsregeling met nachtprestaties.
```

### night-work-royal-decree-1998-04-16 p-6b898e781db5cdaf0c3d6f18 (context by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 5. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Châteauneuf-de-Grasse, 16 april 1998.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### night-work-royal-decree-1998-04-16 p-714fd648e4145be2a77ab20b (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de arbeidswet van 16 maart 1971, inzonderheid op artikel 38, § 3 en § 4, gewijzigd bij de wet van 17 februari 1997;
Gelet op de wet van 17 februari 1997 betreffende de nachtarbeid inzonderheid op artikel 9, § 4;
Gelet op het advies van de Nationale Arbeidsraad;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Overwegende dat de wet betreffende de nachtarbeid in werking treedt op 8 april 1998, moeten de ondernemingen dringend op de hoogte worden gebracht van de definitie van een arbeidsregeling met nachtprestaties evenals van de punten waarover de raadplegingen met de werknemersvertegenwoordigers of van het personeel moeten gaan;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
Hebben Wij besloten en besluiten Wij :
```

### night-work-royal-decree-1998-04-16 p-ae493a31d7f9a47cdba10281 (context by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Wijziging(en)
Wet van 18-05-2026 gepubliceerd op 01-06-2026
Gewijzigd artikel :3
```

### night-work-royal-decree-1998-04-16 p-36f808fff4d0282098e993f0 (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 3.§ 1.[1 ...]1
§ 2. Het verslag van de raadplegingen, bedoeld in artikel 9, § 4 van de wet van 17 februari 1997 betreffende de nachtarbeid, wordt, binnen zeven dagen volgend op de raadplegingen, bij een ter post aangetekende brief overgemaakt aan de Voorzitter van het Paritair Comité waaronder de onderneming ressorteert.
----------
(1)<W 2026-05-18/10, art. 17, 002; Inwerkingtreding : 01-06-2026>
HOOFDSTUK III. - Slotbepalingen.
```

### night-work-royal-decree-1998-04-16 p-b13f3efea3312362de601f3b (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 4. Dit besluit heeft uitwerking op 9 april 1998.
```

### labour-act-1971 p-a588de5e5dd15054a87adbce (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 37.
<Opgeheven bij W 2026-05-18/10, art. 15, 050; Inwerkingtreding : 01-06-2026>
Onderafdeling 3. - Het invoeren van een arbeidsregeling met nachtprestaties.
```

### labour-act-1971 p-a6d7aa774c8c5d647972f888 (cited by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 38.[2 § 1. Een arbeidsregeling met nachtprestaties wordt ingevoerd hetzij door een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
§ 2. In afwijking van paragraaf 1, kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, hetzij volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965.
In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen binnen de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids-regeling met nachtprestaties in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]2.
§ 3. Alvorens de procedures te beginnen bepaald in de §§ 1 en 2, is de werkgever ertoe gehouden de werknemersvertegenwoordigers te raadplegen betreffende de noodzakelijke aanpassingen van de arbeidsvoorwaarden van de werknemers tewerkgesteld in arbeidsregelingen bedoeld in § 4.
De Koning bepaalt over welke onderwerpen deze raadplegingen tenminste moeten gaan.
Deze raadplegingen gebeuren in de ondernemingsraad, of bij ontstentenis daarvan, met de vakbondsafvaardiging. Bij ontstentenis van ondernemingsraad en van vakbondsafvaardiging, hebben zij plaats met het personeel.
[2 ...]2.
§ 4. De Koning bepaalt wat moet worden verstaan onder een arbeidsregeling met nachtprestaties.
§ 5. Een arbeidsregeling met nachtprestaties, ingevoerd overeenkomstig de [2 bepalingen van de paragrafen 1 en 2]2 kan maar worden toegepast indien de werkgever de bepalingen respecteert van de collectieve arbeidsovereenkomsten, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties en van de collectieve arbeidsovereenkomsten die in uitvoering van deze overeenkomsten zijn gesloten.
§ 6. De Koning kan een andere procedure vastleggen voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. Deze procedure laat toe de vermeldingen die zijn opgenomen in het arbeidsreglement te wijzigen zo deze werkgevers onderworpen zijn aan de bepalingen van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Hij kan voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités eveneens voorwaarden vastleggen die gelijkwaardig zijn aan deze die zijn vastgelegd door de bepalingen van de in de Nationale Arbeidsraad gesloten collectieve arbeidsovereenkomsten betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties.
----------
(1)<W 2017-12-25/01, art. 55, 039; Inwerkingtreding : 01-01-2018>
(2)<W 2026-05-18/10, art. 16, 050; Inwerkingtreding : 01-06-2026>
Afdeling V. - <Ingevoegd bij W 1997-02-17/47, art. 3; Inwerkingtreding : 08-04-1998> Het naleven van de uurroosters
```

### labour-act-1971 p-8a5e742519652ba0b24b6d24 (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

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

### labour-act-1971 p-63a66554b15e01dd15b1e5db (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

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
Dossiernummer : 1971031602
Naar boven
Naar boven
```

### labour-act-1971 p-ba68551f3619e2bbedddbe16 (cited by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Titel
1971031602
16 MAART 1971. - Arbeidswet(NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 30 maart 1971
Nummer: 1971031602
bladzijde: 3931
Dossiernummer: 1971-03-16/02
Inwerkingtreding : 9 april 1971
Erratum :Publicatie van 12 oktober 1971, nummer 1971031605, ERRATUM
50 gearchiveerde versies
586 uitvoeringbesluiten
```

### labour-act-1971 p-f35053acdc31aa97756e2642 (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### pc124-agency-work-binding-2015-10-26 p-df0003c42b20e391a06576f5 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 6. Bij uitzendarbeid met het oog op het invullen van een vacante betrekking met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de ondernemingen bedoeld in artikel 1, kan de werkgever een beroep doen op uitzendarbeid indien hij de vakbondsafvaardiging heeft geïnformeerd en geraadpleegd vooraleer een beroep wordt gedaan op het motief instroom.
Die informatieverstrekking en raadpleging hebben betrekking op de motivering om een beroep te doen op dat motief, op de betrokken werkpost(en) en op de betrokken functie(s) die duidelijk moeten worden beschreven.
Onverminderd is de werkgever ertoe gehouden om aan de syndicale afvaardiging de informatie te bezorgen vermeld in artikelen 22 en 26 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume betreft.
HOOFDSTUK III. - Voorwaarden waaraan de onderneming moet voldoen
```

### pc124-agency-work-binding-2015-10-26 p-258fb3e61696574336d6bee5 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 7. Opdat een werkgever van een onderneming een beroep kan doen op uitzendkrachten, ter beschikking gesteld door een uitzendkantoor bouw, dient hij te ressorteren onder het Paritair Comité voor het bouwbedrijf.
Bovendien dient deze onderneming aan te tonen dat de voorwaarden betreffende de toegang tot het beroep in voorkomend geval vervuld zijn volgens de bepalingen van het koninklijk besluit van 29 januari 2007.
Deze onderneming mag ook niet het voorwerp uitmaken van een inhoudingsplicht zoals bepaald door het artikel 30bis, § 4, 1ste lid van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en het artikel 403, § 1 van het Wetboek van inkomstenbelasting 1992.
De bouwondernemingen kunnen enkel een beroep doen op een bouwuitzendkantoor dat op het ogenblik van het afsluiten van de overeenkomst in het bezit is van de vereiste gewestelijke erkenning als uitzendkantoor, zo deze erkenning voorgeschreven is. De overeenkomst tussen het bouwuitzendkantoor en de bouwonderneming vermeldt het erkenningsnummer van het uitzendkantoor.
Voor de toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en artikel 400 en volgende van het Wetboek van inkomstenbelasting 1992 heeft het bouwuitzendkantoor dat uitzendkrachten ter beschikking stelt van een bouwonderneming voor het uitvoeren van werken in onroerende staat, de hoedanigheid van onderaannemer van die bouwonderneming.
```

### pc124-agency-work-binding-2015-10-26 p-9f893a01906e298c9311c594 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 8. Bovendien kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten.
Commentaar
Uit bepaalde studies over de instroom en uitstroom voor de bouwsector, uitgevoerd op vraag van de sociale partners uit de bouwsector, zijn er opmerkelijke vaststellingen gemaakt die rechtvaardigen dat de uitzendbedrijven actief in de bouwsector over een aparte juridische structuur dienen te beschikken. Dit is een noodzakelijke voorwaarde om de instroom en uitstroom opnieuw in evenwicht te krijgen en de situatie van de arbeidsmarkt binnen de bouwsector, en meer bepaald het aantal jongeren tewerkgesteld in de bouwsector via een uitzendkantoor, te verbeteren.
Uit deze studies is gebleken dat de bouwsector een opmerkelijk hoog niveau van uitstroom kent. Onder "uitstroom" verstaan we : het verloop van bouwvakarbeiders die na een bepaalde periode niet meer actief zijn in de bouwsector.
Tussen 2011 en 2012 hebben 14 pct. (ongeveer 23 000 arbeiders) van de bouwvakkers de bouwsector verlaten. De trend van de uitstroom voor de sector is sinds de laatste jaren in stijgende lijn. Indien we naar bepaalde subsectoren van de bouwsector kijken, stijgt het uitstroompercentage tot meer dan 22 pct..
Het is duidelijk dat vooral jongere bouwvakarbeiders de bouwsector verlaten. Het grootste aandeel ligt bij de bouwvakkers tot 30 jaar. Deze studie toont ook duidelijk aan dat er twee grote sectoren van bestemming zijn voor de sectorverlaters : bijna 40 pct. van hun komen terecht bij de werkloosheid en bijna 20 pct. van hun komen terecht bij de uitzendsector.
Indien we de vergelijking maken tussen de instroom en de uitstroom voor de sector merken we dat de bouwsector een dalend instroompercentage kent en een stijgend uitstroompercentage. De instroom is gedaald van ongeveer 14 pct. in 2004 tot minder dan 13 pct. in 2011. De uitstroom integendeel is gestegen van 11 pct. in 2004 tot bijna 14 pct. in 2011. Waar de sector in 2004 de uitstroom kon compenseren met een hoger percentage van instroom is sinds 2011 niet meer het geval.
Indien we de cijfers op een cumulatieve wijze bekijken stellen we vast dat van de bijna 160 000 bouwvakkers die in 2007 actief waren in de bouwsector er in 2012 nog maar 102 000 bouwvakkers actief zijn. Bijna 36 pct. of 58 000 bouwvakkers heeft sindsdien de bouwsector verlaten.
Deze vaststellingen tonen aan dat er een absolute nood is om de uitstroom voor de bouwsector tegen te gaan en alles in het werk te stellen om de instroom in de sector te verhogen om zo de situatie van de arbeidsmarkt in de sector te verbeteren.
Uit deze vaststelling van instroom- en uitstroompercentage en uit het feit dat de uitzendsector, na de werkloosheid, de grootste sector van bestemming is voor de sectorverlaters willen de sociale partners dat uitzendbedrijven actief in de bouwsector over een aparte juridische structuur beschikken. Op die manier streven de sociale partners naar een hogere instroom en een verbetering van de arbeidsmarkt binnen de bouwsector.
```

### pc124-agency-work-binding-2015-10-26 p-885245650cdeb31b65484f99 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b)

```text
Art. 9. Uitzendarbeid is slechts mogelijk in de normale functies van de normale activiteit van de bouwonderneming en volgens de bepalingen van het arbeidsreglement met inbegrip van de daarin vermelde uurregelingen, eventueel impliciet gewijzigd door een overeenkomst inzake de arbeidstijdorganisatie, gesloten overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 42 van de Nationale Arbeidsraad of via de toetreding tot het sectoraal stelsel van de flexibele arbeidsweek.
De normale activiteit van de onderneming wordt onder andere bepaald door statuten van de onderneming, de inschrijving in de Kruispuntbank van Ondernemingen (KBO).
In ieder geval, een functie die kadert in de gereglementeerde beroepen kan enkel ter beschikking gesteld worden van een gebruiker die de voorwaarden van toegang tot het beroep bezit vastgesteld door de raad van bestuur van fbz-fse Constructiv.
```

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-11-24&lg_txt=n&numac_search=2015204214 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 24 november 2015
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

### pc124-agency-work-binding-2015-10-26 p-8f31fbdc11c6f97d4e641d8a (context by lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6)

```text
Art. 13. Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen.
```

### pc124-agency-work-binding-2015-10-26 p-31d75e5b863cdd6875d7c201 (cited by lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6)

```text
Art. 14. De bepalingen van het koninklijk besluit van 19 februari 1997 tot vaststelling van de maatregelen betreffende de veiligheid en de gezondheid op het werk van uitzendkrachten zijn onverkort van toepassing.
Meer bepaald, moet de gebruiker vóór de terbeschikkingstelling van een uitzendkracht, aan het uitzendkantoor bouw een nauwkeurige omschrijving geven van de verlangde beroepskwalificatie en de specifieke kenmerken van de in te nemen werkpost, evenals van het resultaat van de aan het uit te voeren werk verbonden risicoanalyse bedoeld in de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en haar uitvoeringsbesluiten.
Meer bepaald, dienen de uitzendkrachten over dezelfde werkkleding en de gepaste persoonlijke beschermingsmiddelen te beschikken als de andere werknemers die aan dezelfde gevaren blootgesteld zijn, zodanig dat de uitzendkracht hetzelfde niveau van bescherming geniet als de andere werknemers van de onderneming.
De verantwoordelijkheid voor het leveren en het behoud in gebruiksklare staat van de werkkleding en de gepaste persoonlijke beschermingsmiddelen ligt bij de gebruiker bij wie de uitzendkracht ter beschikking wordt gesteld.
De gebruiker die uitzendkrachten tewerkstelt zal bij een arbeidsongeval van de uitzendkracht de wettelijke verplichte meldingen verrichten en het arbeidsongeval opnemen in zijn statistieken.
HOOFDSTUK IV. - Sancties
```

### pc124-agency-work-binding-2015-10-26 p-2eddfc6f108e84c0434cd3f5 (context by lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6)

```text
Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :
- in de gevallen bedoeld in artikel 41 van de collectieve arbeidsovereenkomst nr. 108 van 16 juli 2013, gesloten in Nationale Arbeidsraad, betreffende de tijdelijke arbeid en de uitzendarbeid;
- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt.
In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden.
HOOFDSTUK V. - Diverse bepalingen
```

### pc124-agency-work-binding-2015-10-26 p-05327ad65df6b7beca0dec82 (cited by lk-c57b1226-2002-431e-b058-16c0da28ef1b)

```text
Art. 10. Voor de ondernemingen die meer dan 10 arbeiders tewerkstellen op het ogenblik van de aanvraag voor uitzendkrachten, is het aantal dagprestaties dat door uitzendkrachten, in het kader van de tijdelijke vermeerdering van het werkvolume, kan worden gepresteerd beperkt. Het maximale aantal toegelaten dagprestaties bedraagt 10 pct. van de totale werkbare mandagen van het voorafgaande kalenderjaar.
Het aantal werkbare mandagen is het resultaat van de formule :
(aantal arbeiders x het aantal maanden ingeschreven in de onderneming) gedeeld door 12 en vermenigvuldigd met 219. Elke begonnen maand wordt beschouwd als een volledige maand.
```

### pc124-agency-work-binding-2015-10-26 p-6d469053bd19b9c942a87a5d (context by lk-c57b1226-2002-431e-b058-16c0da28ef1b)

```text
Art. 11. De arbeidsovereenkomst voor uitzendarbeid die wordt gesloten tussen een bouwbedrijf en het uitzendkantoor bouw kan geen prestaties omvatten voor slechts één dag.
In het kader van de tijdelijke vermeerdering van het werkvolume mag een uitzendkracht maximaal 6 maanden tewerkgesteld worden als uitzendkracht in dezelfde onderneming.
Commentaar
Artikelen 10 en 11 van deze collectieve arbeidsovereenkomst zijn genomen in uitvoering van artikel 11 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume in ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
Meer bepaalt voorziet artikel 11, § 1 van de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid in het verbod van afsluiten van dagcontracten tussen het uitzendkantoor en de uitzendkracht.
```

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :
- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;
- bij tijdelijke vermeerdering van het werkvolume;
- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom).
In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur.
Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv.
Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding "bouw" hebben genoten.
Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht.
Commentaar
Onderhavige collectieve arbeidsovereenkomst geldt als verduidelijking van de beperkingen en voorwaarden vastgelegd in de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid. Overeenkomstig de bepalingen van deze collectieve arbeidsovereenkomst kunnen de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst enkel beroep doen op uitzendkrachten in de drie opgesomde gevallen.
De beperkingen op het gebruik van uitzendarbeid in de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst zijn ingegeven door veiligheidsoverwegingen als bescherming van de uitzendkracht. Zo is het noodzakelijk dat de uitzendkracht een attest kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding bouw heeft gevolgd. Het programma van deze veiligheidsopleidingen wordt opgesteld door het sectoraal instituut voor de veiligheid en de preventie in de bouwsector "navb-cnac Constructiv".
De statistieken arbeidsongevallen tonen aan dat de ongevallen zich vooral situeren in sectoren waar voornamelijk handenarbeid wordt verricht. Arbeiders die actief zijn in de bouwsector en de uitzendsector lopen een groter risico op arbeidsongevallen dan arbeiders tewerkgesteld in andere minder arbeidsintensieve sectoren.
Bovendien tonen dezelfde statistieken aan dat uitzendkrachten twee keer meer kansen hebben op een arbeidsongeval dan een vaste arbeider. Zo lag in 2012 het aantal arbeidsongevallen bij de uitzendkrachten op 129 voor 1000 uitzendkrachten terwijl het aantal arbeidsongevallen amper op 64 voor 1000 arbeiders ligt bij de bedrijven van de privésector zonder uitzendkrachten.
Deze vaststellingen rechtvaardigen het nemen van bijzondere maatregelen ter bescherming van de veiligheid en de gezondheid van de uitzendkrachten.
```

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### pc124-cao-2005-12-22-working-time p-a232d4e72596bde805b2a7f4 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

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

### pc124-cao-2005-12-22-working-time p-7ac16626269c7f53667b9015 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
• de sectorale regeling van de flexibele arbeidsweek toe te passen
overeenkomstig de bepalingen van de terzake toepasselijke collectieve
arbeidsovereenkomsten8;
b
Indien U geen andere période kiest, moet U de période gaande van 1 april tôt 31 maart van het
volgende jaar invullen
De geldigheidsduur van de toetredingsakte moet zo worden vastgesteld dat de regeling tenminste
gedurende de onder punt 2.2. van deze akte bedoelde toepassingsperiode van 12 maanden kan
worden toegepast.
De geldigheidsduur van de toetredingsakte kan ook zo worden vastgesteld dat de regeling gedurende
een tweede toepassingsperiode van 12 maanden kan worden toegepast.
8
CAO. van 22 december 2005 - arbeidstijdorganisatie.
de wettelijke regeling van de flexibele arbeidsweek (art. 20 bis van de wet
van 16/03/1971) niet toe te passen tijdens de geldigheidsduur van deze
toetredingsakte;
het tewerkstellingspeil in de ondememing te behouden tijdens de
geldigheidsduur van deze toetredingsakte;
de maandelijkse prestatiestaat9 op te maken en elke maand op te sturen
naar het Fonds voor Bestaanszekerheid van de Werkiieden uit het
```

### pc124-cao-2005-12-22-working-time p-5b77162bfc7da18e4d89a2bc (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
Bouwbedrijf;
op vraag van het Fonds voor Bestaanszekerheid van de Werkiieden uit het
Bouwbedrijf bijkomende inlichtingen en bewijsstukken overte maken
waardoor het Fonds de toekenning van de inhaalrust kan controleren;
deze door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
goedgekeurde toetredingsakte bij het arbeidsreglement van de
ondememing te voegen.
5. Biilagen
Ondergetekende voegt documenten als bijlage bij deze toetredingsakte
waaronder:
• Het register voor opmerkingen dat gedurende de bij punt 4.1.2. bedoelde
raadplegingsperiode ter beschikking van de arbeiders moet worden
gehouden.
• Een kopie van de normale uurregelingen die in de ondememing worden
toegepast.
• Een kopie van het bij punt 2.5. bedoelde document i.v.m. de verschillende
uurregelingen die in de ondememing toepasbaarzijn in uitvoering van de
sectorale regeling van de flexibele arbeidsweek.
Ik bevestig op mijn eer dat deze verklaring getrouw en volledig is.
Opgemaaktte , op
```

### pc124-cao-2005-12-22-working-time p-90263f0fc2552ac9f95f07f8 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 6. Les différents horaires de travail applicables dans l'entreprise en exécution du
régime sectoriel des 10 heures par jour sont mentionnés dans un document annexé à la
présente convention. Ce document reprend également les horaires normaux applicables
dans l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-bf007958319f762adcc1b2f6 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 7. La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne de
b
travail de 40 heures doit être respectée, s'étend du au .
```

### pc124-cao-2005-12-22-working-time p-6c76498a61b748d9cc64c3d0 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 8. La présente convention d'adhésion, approuvée par le Comité restreint de la
Commission paritaire de la construction, et l'annexe mentionnée à l'article 6 seront jointes au
règlement de travail de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-4086460974e7c83b50a0f149 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 9. L'employeur s'engage:
1. A maintenir le volume d'emploi dans l'entreprise pendant la durée de validité de la
présente convention d'adhésion.
2. A établir les états mensuels de prestations(1 conformément à l'article 52 de la convention
collective de travail du 22 décembre 2005;
```

### pc124-cao-2005-12-22-working-time p-a29b2327e3041d1a70a4158a (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 10. La présente convention d'adhésion entre en vigueur le
et prend fin le '.
* C'est-à-dire deux heures de plus que la durée journalière normale de travail inscrite dans le règlement de travail.
' A défaut d'autre choix, la période à indiquer est celle qui s'étend du 1°' avril au 31 mars de l'année qui suit
(
' Ces documents peuvent être obtenus auprès des organisations d'employeurs du secteur de la construction ou
auprès du Fonds de Sécurité d'Existence des ouvriers de la construction
' La durée de validité de la convention d'adhésion doit être fixée de manière à permettre au moins l'application du
régime pendant la période d'application de 12 mois visée à l'article 7 de la présente convention. La durée de
validité de la convention d'adhésion peut être fixée de manière à permettre l'application du régime pendant une
deuxième période d'application de 12 mois
Cette convention est conclue sous réserve d'approbation par le Comité restreint de la
Commission paritaire.
Les parties signataires :
• Pour l'entreprise :
(nom)
(fonction)
(signature)
Pour chacune des organisations syndicales :
(nom)
```

### pc124-cao-2005-12-22-working-time p-aa71a0d004c830cdef6ce7f9 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
(fonction)
(signature)
. (nom)
. (fonction)
(signature)
. (nom)
. (fonction)
(signature)
•r
COMMISSION PARITAIRE DE LA CONSTRUCTION
ACTE D'ADHESION1 AU REGIME SECTORIEL DES
10 HEURES PAR JOUR2
Acte d'adhésion du de l'entreprise
Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire
(original et copie certifiée conforme par l'employeur), pour approbation par le Comité
restreint de la Commission paritaire de la construction, au :
Président de la Commission paritaire de la construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 BRUXELLES
```

### pc124-cao-2005-12-22-working-time p-829c3af4cb3e2e90fe57dde8 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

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

### pc124-cao-2005-12-22-working-time p-28e03aa163f7efa532563e2c (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
4.1. Le soussigné atteste:
• qu'il n'y a pas de délégation syndicale dans l'entreprise,
• que la procédure de consultation des ouvriers de l'entreprise a été
appliquée conformément aux dispositions de l'article 42 de la convention
collective de travail du 22 décembre 2005.
6
A défaut d'autre choix, la période à indiquer est celle qui s'étend du 1 er avril au 31 mars de l'année qui suit.
La durée de validité de l'acte d'adhésion doit être fixée de manière à permettre au moins l'application du régime
pendant la période d'application de 12 mois visée au point 2.2. du présent acte.
La durée de validité de l'acte d'adhésion peut être fixée de manière à permettre l'application du régime pendant
une deuxième période d'application de 12 mois.
4.2. Le soussigné s'engage:
• à appliquer le régime sectoriel des 10 heures par jour conformément aux
dispositions de la convention collective de travail applicable en la matière8;
• à maintenir le volume d'emploi dans l'entreprise pendant la durée de
validité du présent acte d'adhésion;
• à établir les états mensuels de prestations9 définis à l'article 52 de la
convention collective de travail applicable en la matière;
• à joindre au règlement de travail de l'entreprise, le présent acte d'adhésion
approuvé par le Comité restreint de la Commission paritaire de la
```

### pc124-cao-2005-12-22-working-time p-e1297cc310db6995d5e095e5 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
construction.
5. Annexes
Le soussigné joint documents en annexe au présent acte d'adhésion,
dont:
• le registre d'observations mis à la disposition des ouvriers durant la procédure
de consultation visée au point 4.1. ci-avant;
• une copie des horaires normaux applicables dans l'entreprise;
• une copie du document visé au point 2.5. ci-avant relatif aux différents
horaires de travail applicables dans l'entreprise en exécution du régime
sectoriel des 10 heures par jour.
J'affirme sur l'honneur que la présente déclaration est sincère et complète.
Fait à Je
(signature et identité de l'employeur ou de son délégué)
8
C.C.T. du 22 décembre 2005 - organisation du temps de travail
9
Ces documents peuvent être obtenus auprès des organisations d'employeurs du secteur de la construction ou
auprès du Fonds de Sécurité d'Existence des ouvriers de la construction.
COMMISSION PARITAIRE DE LA CONSTRUCTION
CONVENTION COLLECTIVE D'ADHESION AU REGIME
```

### pc124-cao-2005-12-22-working-time p-e99f1f7c8bc86c11877d6b00 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 6. Les différents horaires de travail applicables dans l'entreprise en exécution
du régime sectoriel de la semaine de travail flexible sont mentionnés dans un
document annexé à la présente convention. Ce document reprend également les
horaires normaux applicables dans l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-0895cb467c9ab679a0caa0db (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 7. La période de 12 mois au cours de laquelle la durée hebdomadaire
moyenne de travail de 40 heures doit être respectée, s'étend du au
```

### pc124-cao-2005-12-22-working-time p-9e3161c21f45c46206929701 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 8. La présente convention d'adhésion, approuvée par le Comité restreint de
la Commission paritaire de la construction, et l'annexe mentionnée à l'article 6 seront
jointes au règlement de travail de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-40b659c68b8696254e2e6fc6 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 10. La présente convention d'adhésion entre en vigueur le
7
et prend fin le .
Cette convention est conclue sous réserve d'approbation par le Comité restreint de la
Commission paritaire.
Les parties signataires :
• Pour l'entreprise :
(nom)
(fonction)
(signature)
• Pour chacune des organisations syndicales :
(nom)
(fonction)
(signature)
(nom)
(fonction)
(signature)
(nom)
(fonction)
(signature)
```

### pc124-cao-2005-12-22-working-time p-6659d7a48c2b2e4415c92d90 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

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

### pc124-cao-2005-12-22-working-time p-8d43180c1e291ba7b813dab0 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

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

### pc124-cao-2005-12-22-working-time p-0a89fd782f07537666431001 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e)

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

### pc124-cao-2005-12-22-working-time p-d874513d79c7468c0ea331da (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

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

### pc124-cao-2005-12-22-working-time p-42154030743bdcc3497292b8 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
6
A défaut d'autre choix, la période à indiquer est celle qui s'étend du 1 er avril au 31 mars de l'année qui suit.
' La durée de validité de l'acte d'adhésion doit être fixée de manière à permettre au moins l'application du régime
pendant la période d'application de 12 mois visée au point 2.2. du présent acte.
La durée de validité de l'acte d'adhésion peut être fixée de manière à permettre l'application du régime pendant
une deuxième période d'application de 12 mois.
8
C C I du 22 décembre 2005 - organisation du temps de travail.
à ne pas appliquer, pendant la durée de validité du présent acte
d'adhésion, le régime légal de la semaine de travail flexible (art. 20bis, loi
16 mars 1971);
à maintenir le volume d'emploi dans l'entreprise pendant la durée de
validité du présent acte d'adhésion;
à établir les états mensuels de prestations9 et à communiquer ceux-ci
chaque mois au Fonds de Sécurité d'Existence des ouvriers de la
construction;
à communiquer, sur demande du Fonds de Sécurité d'Existence des
ouvriers de la construction, les renseignements complémentaires et
documents permettant au Fonds d'exercer le contrôle de l'octroi des repos
compensatoires;
```

### pc124-cao-2005-12-22-working-time p-b4b1c82fa2a54687445ae37b (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
à joindre au règlement de travail de l'entreprise, le présent acte d'adhésion
approuvé par le Comité restreint de la Commission paritaire de la
construction.
5. Annexes
Le soussigné joint documents en annexe au présent acte d'adhésion,
dont:
• le registre d'observations mis à la disposition des ouvriers durant la procédure
de consultation visée au point 4.1. ci-avant;
• une copie des horaires normaux applicables dans l'entreprise;
• une copie du document visé au point 2.5. ci-avant relatif aux différents
horaires de travail applicables dans l'entreprise en exécution du régime
sectoriel de la semaine de travail flexible;
J'affirme sur l'honneur que la présente déclaration est sincère et complète.
Fait à Je
(signature et identité de l'employeur ou de son délégué)
9
Ces documents peuvent être obtenus auprès des organisations d'employeurs du secteur de la construction ou
auprès du Fonds de Sécurité d'Existence des ouvriers de la construction.
```

### pc124-cao-2005-12-22-working-time p-914ef690f303c9b0135d8c17 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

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

### pc124-cao-2005-12-22-working-time p-27762598926a4a6086a1fe8e (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e)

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

### pc124-cao-2005-12-22-working-time p-15d624a7b82bc7bb327799d3 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
Artikel 40. § 1. De werkgever die tôt de sectorale Article 40. § 1 e r . L'employeur qui adhère au
regeling toetreedt gebruikt, afhankelijk van het régime sectoriel utilise, selon le cas, le formulaire
geval, het toetredingsformulier met als opschrift d'adhésion intitulé "acte d'adhésion" ou
"toetredingsakte" of "collectieve toetredings- "convention collective d'adhésion", dont les
overeenkomst" waarvan de modellen bij deze modèles sont joints en annexe à la présente
overeenkomst zijn gevoegd. convention.
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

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

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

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

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time p-9e5c380e537fdd7d0cda8e32 (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 1. Deze collectieve toetredingsovereenkomst wordt gesloten tussen:
• De ondememinq:
- Woonplaats of sociale zetel:
- Postcode: Gemeente:
- Telefoon:
- Inschrijvingsnummer R.S.Z.:
- Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni van
het aan de toetreding voorafgaande jaar:
- Vertegenwoordigd door:
(naam enfunctie)
• en de volqende representatieve vakorganisaties3
- De A.C.V. Bouwen Industrie, vertegenwoordigd door:
(naam en functie)
- De Algemene Centrale, vertegenwoordigd door:
(naam enfunctie)
- De A.C.L.V.B., vertegenwoordigd door:
(naam en functie)
```

### pc124-cao-2005-12-22-working-time p-73f1eeec877514a8e9d0d2fd (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst is van toepassing op de onderneming
bedoeld in artikel 1 en op de arbeiders die zij tewerkstelt.
1
CAO. van 22 december 2005 - Arbeidstijdorganisatie.
Datum waarop de toetredingsovereenkomst in de onderneming wordt ondertekend.
* Deze overeenkomst moet worden ondertekend door een vertegenwoordiger van elk van de vakorganisaties die
zitting hebben in het Paritair Comité voor het Bouwbedrijf en die vertegenwoordigd zijn in de
vakbondsafvaardiging van de onderneming. Bij ontstentenis van een vakbondsafvaardiging moet de
overeenkomst worden ondertekend door een vertegenwoordiger van minstens 2 vakorganisaties die zitting
hebben in het Paritair Comité voor het Bouwbedrijf en die het meest representatief zijn voor het
arbeiderspersoneel van de onderneming.
```

### pc124-cao-2005-12-22-working-time p-b543c1443ba151e40d603f3d (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 3. Deze overeenkomst heeft tôt doel toe te treden tôt de sectorale regeling van de 10
uren per dag zoals georganiseerd door hoofdstuk 5 van de collectieve arbeidsovereenkomst
- arbeidstijdorganisatie die op 22 december 2005 werd gesloten in het Paritair Comité voor
het Bouwbedrijf.
```

### pc124-cao-2005-12-22-working-time p-82bd36769174aa201a3c34f4 (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 4. De werkgever zal de regeling bedoeld in artikel 3 van deze overeenkomst
toepassen met inachtneming van de bepalingen van voormelde C.A.O. van 22 december
2005.
```

### pc124-cao-2005-12-22-working-time p-8c330a15301832a74aa4225d (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 5. In toepassing van de sectorale regeling van de 10 uren per dag:
1. Mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 10 uurworden
verhoogd.
2. Wordt het weekkrediet aan bijkomende uren gebruikt in de loop van maandag tôt vrijdag,
ten belope van maximum twee bijkomende uren per dag4.
3. Wordt de gemiddelde wekelijkse arbeidsduur van 40 uur op jaarbasis nageleefd door het
invoeren van uurroosters van een duur die korter is dan de wekelijkse arbeidsduur van 40
uur en/of door toekenning van betaalde rustdagen.
4. Worden de rustdagen toegekend zodra één of meerdere dagen of perioden van slecht
weer of gebrek aan werk voorkomen die, indien er geen rustdagen waren geweest, de
tijdelijke werkloosheid van de arbeiders waarop de regeling van toepassing is, zou
hebben gerechtvaardigd.
5. Worden de bijkomende uren betaald aan het normale uurloon van de betrokken arbeider.
Het loon voor de bijkomende uren wordt betaald op het ogenblik dat de ondememing
uurroosters toepast met een duur korter dan 40 uur en/of inhaalrust toekent. Een loon van
acht uren wordt gegarandeerd.
```

### pc124-cao-2005-12-22-working-time p-eb8a7b0a5d5ba982bad2b183 (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 6. De verschillende uurregelingen die in toepassing van de sectorale regeling van de
10 uren per dag in de ondememing kunnen worden toegepast, zijn in een document
opgenomen dat wordt toegevoegd aan deze overeenkomst. Dit document vermeldt
eveneens de normale uurregelingen die in de ondememing van toepassing zijn.
```

### pc124-cao-2005-12-22-working-time p-d9f1e383625c958076f7ca5f (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 7. De période van 12 maanden waarbinnen de gemiddelde wekelijkse arbeidsduur
5
van 40 uur moet worden nageleefd, loopt van tôt .
```

### pc124-cao-2005-12-22-working-time p-58c96fe1e2fed091cae853e3 (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 8. Deze toetredingsovereenkomst wordt, na goedkeuring door het Beperkt Comité
van het Paritair Comité, samen met de in artikel 6 bedoelde bijlage, bij het arbeidsreglement
van de ondememing gevoegd.
```

### pc124-cao-2005-12-22-working-time p-9d70c22a3c2340ed438e372c (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 9. De werkgever verbindt zich ertoe:
1. het tewerkstellingspeil in de ondememing te behouden tijdens de geldigheidsduur van
deze toetredingsovereenkomst;
2. de maandelijkse prestatiestaten6 op te maken conform artikel 52 van de collectieve
arbeidsovereenkomst van 22 december 2005.
```

### pc124-cao-2005-12-22-working-time p-f27cd8df0f1f71210d8091e6 (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 10. Deze toetredingsovereenkomst treedt in werking op en
7
verstrijkt op
4
D.w z. twee uren meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur.
^ Indien geen andere période wordt gekozen, moet de période gaande van 1 april tôt 31 maart van het volgende
iaar worden ingevuld.
Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties van de bouwsector of bij het Fonds voor
Bestaanszekerheid van de Werklieden uit het Bouwbedrijf.
7
De geldigheid van de toetredingsovereenkomst moet zo worden vastgesteld dat de regeling tenminste
gedurende de bij artikel 7 bedoelde toepassingsperiode van 12 maanden kan worden toegepast. De
geldigheidsduur van de toetredingsovereenkomst kan ook zo worden vastgesteld dat de regeling gedurende een
tweede toepassingsperiode van 12 maanden kan worden toegepast
Deze overeenkomst is gesloten onder voorbehoud van goedkeuring door het Beperkt Comité
van het Paritair Comité voor het Bouwbedrijf.
De ondertekenende partijen:
• Voor de ondememing:
(naam)
(functie)
```

### pc124-cao-2005-12-22-working-time p-fc3845d3881dc957b4e4cdfe (cited by lk-472177b1-5745-472f-8c18-e28503b45327, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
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
PARITAIR COMITE VOOR HET BOUWBEDRIJF
TOETREDINGSAKTE 1TOT DE SECTORALE REGELING VAN 10
UREN PER DAG2
3
Toetredingsakte van .... . van de onderneming
Deze toetredingsakte moet behoorlijk ingevuld, gedateerd en ondertekend, in twee
exemplaren (origineel en een door de werkgever voor eensluidend verklaarde kopie), voor
goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, worden
verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-5883b88dd68573e1547e4829 (cited by lk-472177b1-5745-472f-8c18-e28503b45327, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
1. Identificatie van de werkqever
Naam en voomaam of firmanaam:
Woonplaats of sociale zetel: Straat
Postcode: Gemeente:
Telefoon:
Identiteit van de werkgever4:
Functie:
Inschrijvingsnummer R.S.Z.:
Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni
van het jaar voorafgaand aan de toetreding:
2. Invoering van de sectorale regeling van de flexibele arbeidsweek
2.1. Inqevoerde regelinq
• In toepassing van de sectorale regeling van de 10 uren per dag mag
de normale wekelijkse arbeidsduur van 40 uur met maximaal 10 uur
worden verhoogd.
• Het weekkrediet aan bijkomende uren wordt gebruikt in de loop van
```

### pc124-cao-2005-12-22-working-time p-47718499be6e106598612797 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
(Handtekening en identiteit van de werkgever of zijn afgevaardigde).
9
Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties van de bouwsector of bij het Fonds
voor Bestaanszekerheid van de Werkiieden uit het Bouwbedrijf.
COMMISSION PARITAIRE DE LA CONSTRUCTION
CONVENTION COLLECTIVE D'ADHESION AU
REGIME DES 10 HEURES PAR JOUR1
2
Convention d'adhésion du de
l'entreprise
Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée en double
exemplaire (original et copie certifiée conforme par l'employeur), pour approbation par le
Comité restreint de la Commission paritaire de la Construction, au:
Président de la Commission paritaire de la Construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 Bruxelles
```

### pc124-cao-2005-12-22-working-time p-163b043f0fe9e6f24d81a87f (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 1 e r . La présente convention collective de travail est conclue entre :
• L'entreprise :
- domicile ou siège social :
- code postal : commune :
- téléphone :
- numéro d'immatriculation à l'O.N.S.S. :
- occupant travailleurs (ouvriers et employés) au 30 juin de l'année
précédant celle de l'adhésion.
- représentée par
(nom et fonction)
• et les organisations représentatives des travailleurs suivantes :3
- La C.S.C. Bâtiment et Industrie, représentée par
(nom et fonction)
- La Centrale Générale, représentée par
(nom et fonction)
- La C.G.S.L.B., représentée par
(nom et fonction)
C.C.T. du 22 décembre 2005 - organisation du temps de travail.
Date de la conclusion de la convention d'adhésion dans l'entreprise
La présente convention doit être signée par un représentant de chacune des organisations syndicales siégeant
```

### pc124-cao-2005-12-22-working-time p-236676603464eeadaed6b8b8 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation syndicale de
l'entreprise A défaut de délégation syndicale, la convention doit être signée par un représentant d'au moins deux
organisations syndicales siégeant au sein de la Commission paritaire de la construction et qui sont les plus
représentatives du personnel ouvrier de l'entreprise
```

### pc124-cao-2005-12-22-working-time p-35b5cb7e8fc6b9519192f413 (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
Article 2. La présente convention est applicable à l'employeur et aux ouvriers de l'entreprise
visée à l'article 1 e r .
```

### pc124-cao-2005-12-22-working-time p-bd1cb24781e116e67b1232a0 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 1er. La présente convention collective de travail est conclue entre :
• L'eniieprjse :
- domicile ou siège social :
- code postal : commune :
- téléphone :
- numéro d'immatriculation à l'O.N.S.S. :
- occupant travailleurs (ouvriers et employés) au 30 juin de ...
l'année précédant celle de l'adhésion.
- représentée par
(nom et fonction)
et les organisations représentatives des travailleurs suivantes :3
- La C.S.C. Bâtiment et Industrie, représentée par
(nom et fonction)
- La Centrale Générale, représentée par
(nom et fonction)
- La C.G.S.L.B., représentée par
(nom et fonction)
\ CC T. du 22 décembre 2005 - Organisation du temps de travail.
' Date de la conclusion de la convention d'adhésion dans l'entreprise.
La présente convention doit être signée par un représentant de chacune des organisations syndicales
```

### pc124-cao-2005-12-22-working-time p-2f1e63e0bf614656dc1100b3 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
siégeant dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation
syndicale de l'entreprise. A défaut de délégation syndicale, la convention doit être signée par un
représentant d'au moins deux organisations syndicales siégeant au sein de la Commission paritaire de
la construction et qui sont les plus représentatives du personnel ouvrier de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-65cbf437502698066445e098 (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
Article 2. La présente convention est applicable à l'employeur et aux ouvriers de
l'entreprise visée à l'article 1 e r .
```

### pc124-cao-2005-12-22-working-time p-4717ae0f5e3fd94d283e4f3b (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
SECTORIEL DES 9 HEURES PAR JOUR - SEMAINE DE
TRAVAIL FLEXIBLE1
2
Convention d'adhésion du de
l'entreprise
Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée
en double exemplaire (original et copie certifiée conforme par l'employeur), pour
approbation par le Comité restreint de la Commission paritaire de la Construction,
au:
Président de la Commission paritaire de la Construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 Bruxelles
```

### pc124-cao-2005-12-22-working-time p-b911134c2289928506339b79 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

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

### pc124-cao-2005-12-22-working-time p-3209e39e5276e8fa2f40dc0f (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
Artikel 43. § 1. Voor de ondernemingen bedoeld in Article 43. § 1 e r . Pour les entreprises visées à
```

### pc124-cao-2005-12-22-working-time p-f847a56994b44806b3cfd3c2 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
artikel 40, paragraaf 3, bezorgt de werkgever een l'article 40, paragraphe 3, l'employeur remet à la
kopie van de behoorlijk ingevulde collectieve toe- délégation syndicale une copie de la convention
tredingsovereenkomst aan de vakbondsaf- collective d'adhésion dûment complétée.
vaardiging.
De collectieve toetredingsovereenkomst wordt La convention collective d'adhésion est signée par
getekend door de werkgever en een vertegen- l'employeur et par un représentant de chacune des
woordiger van elk van de vakorganisaties die zit- organisations syndicales siégeant au sein de la
ting hebben in het Paritair Comité voor het Bouw- Commission paritaire de la construction et repré-
bedrijf en die vertegenwoordigd zijn in de vak- sentées au sein de la délégation syndicale de
bondsafvaardiging van de onderneming. l'entreprise.
Bij ontstentenis van een vakbondsafvaardiging in A défaut de délégation syndicale dans l'entreprise,
de onderneming, wordt de bij lid 1 bedoelde over- la convention visée à l'alinéa 1 e r est signée par
eenkomst getekend door de werkgever en een l'employeur et par un représentant d'au moins
vertegenwoordiger van minstens twee vakorgani- deux organisations syndicales qui siègent au sein
saties die zitting hebben in het Paritair Comité voor de la Commission paritaire de la construction et qui
het Bouwbedrijf en die het meest representatief sont les plus représentatives du personnel ouvrier
zijn voor het arbeiderspersoneel van de onderne- de l'entreprise.
ming.
```

### pc124-cao-2005-12-22-working-time p-8e000a28c493bd99444e71f2 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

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

### pc124-cao-2005-12-22-working-time p-084acffcfe1b269ad170f585 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
§ 2. De ondernemingen die geen vakbondsafvaar- § 2. Les entreprises qui n'ont pas de délégation
diging hebben en op 30 juni van het aan de toetre- syndicale et qui occupent moins de 50 travailleurs,
ding voorafgaande jaar minder dan 50 aan de déclarés à l'O.N.S.S. au 30 juin de l'année qui
R.S.Z. aangegeven werknemers tewerkstellen, précède celle de l'adhésion, utilisent le formulaire
gebruiken het ad hoc-toetredingsformulier met het d'adhésion ad hoc intitulé "acte d'adhésion".
opschrift "toetredingsakte"
```

### pc124-cao-2005-12-22-working-time p-b0d2593af847ed46c9083ad6 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-8ef6ca16-a676-470b-8342-84fb56745290)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift "collec- d'adhésion ad hoc intitulé "convention collective
tieve toetredingsovereenkomst" d'adhésion
```

### pc124-cao-2005-12-22-working-time p-d5ababe5f83bce3283636483 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-8ef6ca16-a676-470b-8342-84fb56745290)

```text
§ 4. De werkgever voegt bij zijn toetredings- § 4. L'employeur joint à son formulaire d'adhésion
formulier een document dat de verschillende uur- un document comportant les différents horaires de
roosters bevat die in toepassing van de sectorale travail susceptibles d'être appliqués dans
regeling van de flexibele arbeidsweek in de onder- l'entreprise.
neming kunnen worden toegepast.
```

### pc124-cao-2005-12-22-working-time p-c53ebad1717a1858902885b9 (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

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

### pc124-cao-2005-12-22-working-time p-b329a3d546e3e5d554a6434c (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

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

### pc124-cao-2005-12-22-working-time p-13557efdf521117ee6a05f38 (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par la
elementen bevat. présente convention.
```

### pc124-cao-2005-12-22-working-time p-d4115ea9d46aa56f7158a392 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tôt het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2005-12-22-working-time p-a69b4039acd31f4d4a276269 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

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

### pc124-cao-2005-12-22-working-time p-78008980ca5dbb9e951fb97b (cited by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
maandag tôt vrijdag, ten belope van maximum twee bijkomende uren
per dag
• De gemiddelde wekelijkse arbeidsduur van 40 uur wordt op jaarbasis
nageleefd door het invoeren van uurregelingen van een duur die korter
is dan de wekelijkse arbeidsduur van 40 uren en/of doortoekenning
1
Dit model van toetredingsakte kan slechts worden gebruikt door de bouwondernemingen die minder dan 50
werknemers tewerkstellen op 30 juni van het aan de toetreding voorafgaande jaar en die geen
vakbondsafvaardiging hebben.
2
CAO. van 22 december 2005 - Arbeidstijdorganisatie.
3
Datum waarop de toetredingsakte in de onderneming wordt getekend.
4
Of van zijn afgevaardigde. De identiteit die hier wordt vermeld, moet overeenstemmen met die van de
ondertekenaar op het einde van het formulier.
5
D.w.z. twee uren meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur.
van betaalde volledige rustdagen.
2.2. Vaststellinq van de période voor het naleven van de qemiddelde wekeliikse
```

### pc124-cao-2005-12-22-working-time p-7da2a4061958510b1b76935b (cited by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
arbeidsduur
De période van 12 maanden waarbinnen de gemiddelde wekelijkse
arbeidsduur van 40 uur moet worden nageleefd, loopt van
6
tôt .
2.3. Toekenninq inhaalrust
De naleving van de gemiddelde wekelijkse arbeidsduur van 40 uur geschiedt
door de invoering van uurregelingen met kortere duur (minimale dagelijkse
duur van minstens 6 uren) en/of door de toekenning van rustdagen zodra één
of meerdere dagen of perioden van slecht weer of gebrek aan werk
voorkomen die, indien ergeen rustdagen waren geweest, de tijdelijke
werkloosheid van de arbeiders waarop de regeling van toepassing is, zou
hebben gerechtvaardigd.
2.4. Betalinq van het loon voor de bijkomende uren
De bijkomende uren worden betaald aan het normale uurloon van de
betrokken arbeider. Het loon voor de bijkomende uren wordt betaald op het
ogenblik dat uurroosters van een kortere duur (minimale dagelijkse duur van
minstens 6 uren) worden ingediend en/of dat inhaalrust wordt toegekend.
2.5. Altematieve uurregelingen
De verschillende uurregelingen die in toepassing van de sectorale regeling
```

### pc124-cao-2005-12-22-working-time p-8286d81547687d9265f7d734 (cited by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
van de 10 uren per dag in de onderneming kunnen worden toegepast, zijn
opgenomen in een document dat aan deze akte wordt toegevoegd en samen
met de akte bij het arbeidsreglement wordt gevoegd.
3. Geldigheidsduur van de toetredingsakte:
7
Deze toetredingsakte is geldig van tôt .
Ze is opgesteld onder voorbehoud van goedkeuring door het Beperkt Comité van het
Paritair Comité voor het Bouwbedrijf.
4. Bijkomende verklarinqen
4.1. De onderqetekende bevestiqt:
• dat er in de onderneming geen vakbondsafvaardiging bestaat;
• dat de raadplegingsprocedure van de arbeiders van de onderneming werd
nageleefd overeenkomstig de bepalingen van artikel 42 van de C.A.O. van
22december2005.
6
Indien U geen andere période kiest, moet U de période gaande van 1 april tôt 31 maart van het volgende jaar
invullen
7
De geldigheidsduur van de toetredingsakte moetzo worden vastgesteld dat de regeling tenminste gedurende de
onder punt 2.2. van deze akte bedoelde toepassingsperiode van 12 maanden kan worden toegepast.
```

### pc124-cao-2005-12-22-working-time p-34605a2e4843ed7114565499 (cited by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
De geldigheidsduur van de toetredingsakte kan ook zo worden vastgesteld dat de regeling gedurende een
tweede toepassingsperiode van 12 maanden kan worden toegepast.
4.2. De ondergetekende verbindt zich ertoe:
• de sectorale regeling van de 10 uren per dag toe te passen
overeenkomstig de bepalingen van de terzake toepasselijke collectieve
arbeidsovereenkomst8;
• het tewerkstellingspeil in de ondememing te behouden tijdens de
geldigheidsduur van deze toetredingsakte;
• de maandelijkse prestatiestaat9 op te maken bepaald in artikel 52 van de
terzake toepasselijke collectieve arbeidsovereenkomst;
• deze door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
goedgekeurde toetredingsakte bij het arbeidsreglement van de
ondememing te voegen.
5. Bijlagen
Ondergetekende voegt documenten als bijlage bij deze toetredingsakte
waaronder:
• Het register voor opmerkingen dat gedurende de bij punt 4.1. bedoelde
raadplegingsperiode ter beschikking van de arbeiders moet worden
gehouden.
• Een kopie van de normale uurregelingen die in de ondememing worden
```

### pc124-cao-2005-12-22-working-time p-38e43ef97449a22d00ab782e (context by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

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

### pc124-cao-2005-12-22-working-time p-8c773676840b4835506e28fe (context by lk-8ef6ca16-a676-470b-8342-84fb56745290)

```text
Artikel 42. § 1. In de ondernemingen bedoeld bij Article 42. § 1 e r . Pour les entreprises visées à
```

### pc124-cao-2005-12-22-working-time p-7f91a79682ca0a0caf4dd2b9 (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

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

### pc124-cao-2005-12-22-working-time p-a3dc2c4bcb7313d4faed831d (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Artikel 47 § 1. De werkgever voegt de uurroosters Article 47. § 1 e r . L'employeur joint les horaires de
bij zijn arbeidsreglement. Die toevoeging brengt, travail à son règlement de travail. Cet ajout
tijdens de toepassingsduur, van rechtswege de entraîne de plein droit modification du règlement
wijziging van het arbeidsreglement mee. de travail pendant la période d'application.
```

### pc124-cao-2005-12-22-working-time p-48b823c28ee12ee5dd86147b (context by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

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

### pc124-cao-2005-12-22-working-time p-ff4fab2d9dc9040a3b4f4f8e (cited by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
Artikel 17. § 1. De naleving van de bij artikel 8 Article 17. § 1 e r . Le respect de la durée
bedoelde wekelijkse duur gebeurt door de hebdomadaire fixée à l'article 8 s'opère par l'octroi
toekenning van volledige betaalde rustdagen. de jours complets de repos rémunérés.
```

### pc124-cao-2005-12-22-working-time p-7926c6e52eb96b8d735a488d (cited by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
§ 2. De compensatie gebeurt door één inhaalrust- § 2. La compensation s'opère à raison d'un jour de
dag per 8 bijkomende uren die werden gepres- repos par tranche de 8 heures complémentaires
teerd. Zij moet aan de betrokken arbeiders worden prestées. Elle doit être octroyée aux ouvriers
toegekend tijdens de ononderbroken période van concernés durant la période ininterrompue de 12
12 maanden, bedoeld in artikel 48, zodra: mois visée à l'article 48 dès que survient:
• één of meerdere dagen slecht weer voor- • une ou plusieurs journées d'intempéries qui, à
komen die, indien er geen rustdagen waren défaut de repos, auraient justifié la mise en
geweest, de tijdelijke werkloosheid van deze chômage temporaire de ces ouvriers;
arbeiders zouden gerechtvaardigd hebben;
• zich een période van gebrek aan werk om • une période de manque de travail pour causes
economische redenen aandient die, indien er économiques qui, à défaut de repos, aurait
geen rustdagen waren geweest, de tijdelijke justifié la mise en chômage temporaire de ces
werkloosheid van deze arbeiders zou ouvriers.
gerechtvaardigd hebben.
```

### pc124-cao-2005-12-22-working-time p-b699af3c3138ed6b484961c7 (cited by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
§ 3. De rust mag slechts op andere ogenblikken § 3. Le repos ne peut être octroyé à d'autres
dan bedoeld in paragraaf 2 worden toegekend moments que ceux visés au paragraphe 2 que
wanneer: dans les cas où:
• de interne limiet van 65 uren, bedoeld in artikel • la limite interne de 65 heures visée à l'article
26bis van de arbeidswet van 16 maart 1971, 26bis de la loi du 16 mars 1971 sur le travail
werd bereikt; est atteinte;
• de dagen of périodes die in paragraaf 2 wor- • les journées ou périodes déterminées par le
den bepaald, onvoldoende zijn om het saldo paragraphe 2 sont insuffisantes pour résorber
van bijkomende uren weg te werken vôôr het le solde d'heures complémentaires avant la fin
einde van de ononderbroken période van 12 de la période ininterrompue de 12 mois visée à
maanden, bedoeld in artikel 48. l'article 48.
```

### pc124-cao-2005-12-22-working-time p-e6c928bee848122efab82903 (cited by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
Artikel 18. De bij artikel 17 bedoelde inhaalrust Article 18. Le repos compensatoire visé à l'article
moet samenvallen met een dag waarop de 17 doit coïncider avec un jour durant lequel
arbeider normaal zou hebben gewerkt indien deze l'ouvrier aurait normalement travaillé si cet ouvrier
arbeider geen inhaalrust overeenkomstig de n'avait pas bénéficié du repos compensatoire
bepalingen van dit artikel 17 had genoten. conformément aux dispositions de cet article 17.
```

### pc124-cao-2005-12-22-working-time p-f9067ba0ac580f4270931905 (context by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
Artikel 19. De bepaling van artikel 17, § 3 doet Article 19. La disposition de l'article 17, § 3 ne
geen afbreuk aan de toepassing van de regel van porte pas préjudice à l'application de la limite
de interne grens van 130 uren, vastgesteld bij interne des 130 heures déterminée par l'article 3
```

### pc124-cao-2005-12-22-working-time p-8afbcd50ed5009305b0cc396 (context by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
artikel 3 van de collectieve arbeidsovereenkomst de la convention collective de travail du 29
van 29 september 2005 ter uitvoering van artikel septembre 2005 portant exécution de l'article 26bis
26bis van de arbeidswet van 16 maart 1971. de la loi du 16 mars 1971 sur le travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Onderafdelinci 3. ToepassinQsvoorwaarden Sous-section 3. Conditions d'application du régime
```

### pc124-cao-2005-12-22-working-time p-cf2f751f43d0143cd8c7a445 (cited by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
Artikel 20. Het sectoraal stelsel van de flexibele Article 20. Le régime sectoriel de la semaine de
werkweek is van toepassing in de ondernemingen travail flexible est applicable dans les entreprises
bedoeld in artikel 1, nadat de werkgever tôt de visées à l'article 1 e r , après que l'employeur ait
sectorale regeling is toegetreden volgens de pro- adhéré au régime sectoriel conformément aux
cédures en regels van hoofdstuk 6. procédures et modalités déterminées par le
chapitre 6.
```

### pc124-cao-2005-12-22-working-time p-754ec217d2a1f4ba5a2c3ba9 (context by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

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

