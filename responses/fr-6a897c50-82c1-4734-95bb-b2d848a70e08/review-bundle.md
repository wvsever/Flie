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
  "seconds": 11.1,
  "detail": "run by the remote factory executor at e77274e2426cf29f49879b9ecd2681e7b545ecfb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at e77274e2426cf29f49879b9ecd2681e7b545ecfb"
 }
]
```

## lk-24c097ce-f8f5-459b-89f9-4ef67ae4ddd2

- inputSha256: `8a71847439dce3d3be3c507d333217474002e26c9d3f4facc34efb2d9c5b79ec`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-feb3ba863fa5dda3151d40d2 (context), employment-contracts-act-1978/p-3a219d4181e6e7494907924a (cited), employment-contracts-act-1978/p-0106a7dc2c31f62a0b3d9246 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24c097ce-f8f5-459b-89f9-4ef67ae4ddd2","kind":"obligation","title":"Economic lack of work is not independent of the employer's will where the employer outsources the suspended workers' normal work to third parties: normal wage due for those days","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-3a219d4181e6e7494907924a","quote":"De uitvoering van de arbeidsovereenkomst wordt geschorst in geval van gebrek aan werk wegens economische oorzaken"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-3a219d4181e6e7494907924a","quote":"moet onafhankelijk zijn van de wil van de werkgever, wat niet het geval is wanneer hij het werk"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-3a219d4181e6e7494907924a","quote":"uitbesteedt aan derden."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-3a219d4181e6e7494907924a","quote":"is de werkgever er toe gehouden om het normale loon te betalen aan zijn werknemer voor de dagen tijdens welke hij aan derden het werk heeft uitbesteed"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-3a219d4181e6e7494907924a","quote":"<Ingevoegd bij W 2018-01-15/02, art. 8, 086; Inwerkingtreding : 15-02-2018>"}],"actor":{"text":"Employer suspending contracts for economic lack of work (arts. 51 and 77/1-77/8).","evidenceIds":["e1"]},"action":{"text":"Must keep the lack of work independent of its will, which it is not where it outsources to third parties the work its suspended workers would normally have done during the suspension; in that case it owes each worker his normal wage for the days on which his normal work was outsourced.","evidenceIds":["e2","e3","e4"]},"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Inserted by the Act of 15 January 2018, in force 15 February 2018. For Flie (BC42): a subcontractor planned on a site while own workers are on economic unemployment is a warning signal, not proof of a breach.","LR5 improvement 2026-12-10: art. 30quinquies does not forbid outsourcing as such; it makes outsourcing the suspended workers' work show that the lack of work is not independent of the employer's will and attaches the normal-wage consequence. The action and title were reworded and the kind changed from 'prohibition' to 'obligation'.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-02-15","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 30quinquies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cd745702-9340-4061-a658-1e3cbeecacec

- inputSha256: `7ddb26dcc6b296e36137f9f2239fb803d86a94ef8a1c3af2ad6466d361b96a7b`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9f8478b4d71842e23bc0c19b (context), employment-contracts-act-1978/p-b94c2313351d6a3e81d08133 (cited), employment-contracts-act-1978/p-d9f49dd33ecdedb93741bc29 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd745702-9340-4061-a658-1e3cbeecacec","kind":"reference","title":"Adapted or other work during incapacity does not suspend the contract; an annex may set its terms","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-b94c2313351d6a3e81d08133","quote":"De uitvoering van de arbeidsovereenkomst wordt niet geschorst wanneer de werknemer"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-b94c2313351d6a3e81d08133","quote":"tijdelijk met akkoord van de werkgever een aangepast of ander werk uitvoert."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-b94c2313351d6a3e81d08133","quote":"- de uurroosters van het aangepast of ander werk;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-b94c2313351d6a3e81d08133","quote":"De bijlage eindigt onmiddellijk wanneer de werknemer niet langer voldoet aan de voorwaarden"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-b94c2313351d6a3e81d08133","quote":"<Ingevoegd bij W 2016-12-20/03, art. 2, 084; Inwerkingtreding : 09-01-2017>"}],"actor":{"text":"Employee recognised as incapacitated and authorised to resume work, and the employer agreeing to adapted work.","evidenceIds":["e1","e2"]},"action":{"text":"The contract is not suspended; the former relationship is presumed maintained; the parties may sign an annex on volume, schedules, nature, pay and validity of the adapted work.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"The annex ends immediately when the worker no longer meets the conditions of art. 100, § 2 of the health insurance law.","evidenceIds":["e4"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","In force 9 January 2017.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-09","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 31/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3

- inputSha256: `c2f471c56a32fb14fe57e1b5ccb16287a93310e3e1d9226e105ca6b20f04344a`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-d9f49dd33ecdedb93741bc29 (context), employment-contracts-act-1978/p-d5aa786549355c6962400c34 (cited), employment-contracts-act-1978/p-978a5b95cc3e44127acf5126 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3","kind":"reference","title":"Ways an employment contract ends: term, completion of work, will of a party, death of the employee, force majeure","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d5aa786549355c6962400c34","quote":"door afloop van de termijn;"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-d5aa786549355c6962400c34","quote":"door voltooiing van het werk, waarvoor de overeenkomst werd gesloten;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-d5aa786549355c6962400c34","quote":"door de dood van de werknemer;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-d5aa786549355c6962400c34","quote":"door overmacht."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Parties to employment contracts.","evidenceIds":["e1"]},"action":{"text":"Obligations end by expiry of the term, completion of the work, the will of a party (open-ended contract or urgent reason), death of the employee, or force majeure.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","General list; specific procedures (notice, art. 34 medical force majeure, art. 35 urgent reason) apply.","No executable rule; empty collections do not imply absence.","Review 2026-12-10 (Fable, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns how an employment contract ends, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 32."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cb7b792b-8b19-403b-86ea-b9e0d5297994

- inputSha256: `4ca1ca9e8df687e142cf71197cbf7d0cf9a6cca2a9636787c81002583c47de00`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-978a5b95cc3e44127acf5126 (context), employment-contracts-act-1978/p-b7f0f1e0981122290032a7cc (cited), employment-contracts-act-1978/p-13374d765bda058856fcebb7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cb7b792b-8b19-403b-86ea-b9e0d5297994","kind":"obligation","title":"Medical force majeure ends a contract only after six months of incapacity and the well-being code procedure","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"kan slechts een einde maken aan de arbeidsovereenkomst wegens overmacht nadat de procedure bepaald in paragraaf 2 gevolgd werd."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"maanden ononderbroken arbeidsongeschikt is, en voor zover voor de werknemer geen re-integratietraject bedoeld in de codex over het welzijn op het werk lopende is."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"door middel van een aangetekende zending, kennis van de intentie"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"(2)<W 2025-12-19/20, art. 35, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"De maximale bewaartermijn van deze persoonsgegevens is vijf jaar na het einde van de arbeidsovereenkomst."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"<W 2025-12-19/20, art. 35, 118; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"Employer or employee wishing to end the contract for definitive medical inability.","evidenceIds":["e1"]},"action":{"text":"Must notify the other party and the occupational physician by registered mail and follow the special well-being code procedure; termination only if definitive inability is established and adapted work was not requested, reasoned impossible, or refused.","evidenceIds":["e1","e3"]},"conditions":[{"text":"At least six months of uninterrupted incapacity and no reintegration path running.","evidenceIds":["e2"]}],"timing":[{"text":"Six-month period (as amended from 1 January 2026).","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Occupational physician keeps related personal data at most five years after the contract ends.","evidenceIds":["e5"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The figure 'zes' replaced an earlier period by the Act of 19 December 2025, in force 1 January 2026.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 34. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d79e60a6-03ac-4260-92d3-dea8e7652dbf

- inputSha256: `586a0ba03d1023263e5c32487a69d5cbc5deda9ff3ff76f97d6c5b49d8539e97`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9a819e40f529c201ac6f7242 (context), employment-contracts-act-1978/p-585a254d135010a63e42cefa (cited), employment-contracts-act-1978/p-b8f90bb5e16cc97e4971b681 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d79e60a6-03ac-4260-92d3-dea8e7652dbf","kind":"obligation","title":"Notice of termination of an open-ended contract: start and duration stated; employer notice only by registered letter (effective third working day) or bailiff","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-585a254d135010a63e42cefa","quote":"Op straffe van nietigheid dient de kennisgeving van de opzegging het begin en de duur van de opzeggingstermijn te vermelden."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-585a254d135010a63e42cefa","quote":"kan de kennisgeving van de opzegging, op straffe van nietigheid enkel geschieden hetzij bij een ter post aangetekende brief die uitwerking heeft de derde werkdag na de datum van verzending, hetzij bij gerechtsdeurwaardersexploot"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-585a254d135010a63e42cefa","quote":"Indien de opzegging uitgaat van de werknemer, geschiedt de kennisgeving van de opzegging, op straffe van nietigheid, door afgifte aan de werkgever van een geschrift."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-585a254d135010a63e42cefa","quote":"1� 14 dagen wat de werknemer betreft die minder dan zes maanden anci�nniteit telt;"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-585a254d135010a63e42cefa","quote":"<W 2022-03-17/11, art. 4, 102; Inwerkingtreding : 01-01-2022>"}],"actor":{"text":"Party terminating an open-ended contract by notice.","evidenceIds":["e1"]},"action":{"text":"Must state the start and duration of the notice period on pain of nullity; employer: by registered letter (effective the third working day after sending) or bailiff's writ; employee: also by handing over a writing.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Special notice periods (14 days / one month) for contracts under art. 17 of the royal decree of 28 November 1969 (§§ 3-4); inland navigation allows hand delivery by the employer.","evidenceIds":["e4"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","For Flie: notice letters are outside scope; do not generate termination notices.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 37. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-69882296-4808-4c03-b807-b7f99ead3b8d

- inputSha256: `d8ddb4ca164b316c6eee73e69f8e595d6e41b3106078f7b90d39fd49430d410a`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-8dc2df2af5f63adea9f49d6b (context), employment-contracts-act-1978/p-856f01a076de808c8f0e307c (cited), employment-contracts-act-1978/p-204db68025dc91e7fa88a320 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-69882296-4808-4c03-b807-b7f99ead3b8d","kind":"exception","title":"Fixed-term contract of at least three months: employer may end it after more than six months of incapacity, with an indemnity of at most three months' pay","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-856f01a076de808c8f0e307c","quote":"zes maanden overtreft en indien de bij de overeenkomst vastgestelde tijd niet is verstreken"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-856f01a076de808c8f0e307c","quote":"aangeworven voor een bepaalde tijd van ten minste drie maanden"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-856f01a076de808c8f0e307c","quote":"met een maximum van drie maanden loon en onder aftrek van hetgeen betaald werd sedert het begin van de arbeidsongeschiktheid."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-856f01a076de808c8f0e307c","quote":"<Ingevoegd bij W 2013-12-26/08, art. 11, 080; Inwerkingtreding : 01-01-2014>"}],"actor":{"text":"Employer of a worker hired for a fixed term of at least three months (or specific work normally needing three months).","evidenceIds":["e2"]},"action":{"text":"May end the contract at any time with an indemnity when the worker's incapacity due to illness or accident exceeds six months and the term has not expired.","evidenceIds":["e1","e2"]},"quantities":[{"text":"Indemnity equal to pay still due for the remaining term or work, at most three months' pay, minus what was paid since the start of the incapacity.","evidenceIds":["e3"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Art. 37/10 text read in full from the passage.","No executable rule; empty collections do not imply absence.","Review 2026-12-10 (Fable, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns ending a fixed-term contract during long incapacity, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 37/10. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-267d0d16-dedc-4950-9b47-60cf7e3e4257

- inputSha256: `183d873281e3e4403d37ee1e519cf98de0d688615745958b1df9ffbc9dce2769`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-204db68025dc91e7fa88a320 (context), employment-contracts-act-1978/p-b9dd265bc52b4f2290a72384 (cited), employment-contracts-act-1978/p-bd32149e6d41c206bf808a2d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-267d0d16-dedc-4950-9b47-60cf7e3e4257","kind":"obligation","title":"Employer releasing a worker from work during notice must inform him in writing to register with the regional employment service within a month","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-b9dd265bc52b4f2290a72384","quote":"is de werkgever verplicht om de werknemer schriftelijk op de hoogte te brengen van het feit dat de werknemer zich, binnen de maand nadat de vrijstelling is toegekend, moet inschrijven bij de gewestelijke arbeidsbemiddelingsdienst"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-b9dd265bc52b4f2290a72384","quote":"<Ingevoegd bij W 2019-04-07/06, art. 12, 094; Inwerkingtreding : 29-04-2019>"}],"actor":{"text":"Employer that, by agreement, releases the employee from working during the notice period.","evidenceIds":["e1"]},"action":{"text":"Must inform the employee in writing that he must register with the regional employment service of his place of residence within one month after the release.","evidenceIds":["e1"]},"timing":[{"text":"Registration within one month after the release is granted.","evidenceIds":["e1"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","For Flie: a worker released during notice should not appear as expected on site plans.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-29","evidenceIds":["e2"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 37/12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1

- inputSha256: `0a6dc54872e8db6ce8704f7b4ba976f209a174570f2ea140b9b69e2ce9a63b5a`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b9dd265bc52b4f2290a72384 (context), employment-contracts-act-1978/p-bd32149e6d41c206bf808a2d (cited), employment-contracts-act-1978/p-cbe667d63b9b5fd6590b23c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1","kind":"reference","title":"Transition path during notice: dismissed worker placed with a user-employer via an agency or public employment service, under a written agreement","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-bd32149e6d41c206bf808a2d","quote":"kan de werkgever aan de werknemer een transitietraject aanbieden"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-bd32149e6d41c206bf808a2d","quote":"Dit geschrift moet worden opgesteld v��r het begin van de terbeschikkingstelling."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-bd32149e6d41c206bf808a2d","quote":"De werkgever-gebruiker staat tijdens de terbeschikkingstelling in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-bd32149e6d41c206bf808a2d","quote":"Indien het transitietraject voleindigd werd, dient de werkgever-gebruiker de werknemer in dienst te nemen met een arbeidsovereenkomst van onbepaalde duur."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-bd32149e6d41c206bf808a2d","quote":"<Ingevoegd bij W 2022-10-03/06, art. 22, 106; Inwerkingtreding : 20-11-2022>"}],"actor":{"text":"Employer dismissing with notice, the employee, a user-employer and an agency or regional public employment service.","evidenceIds":["e1"]},"action":{"text":"During notice the worker may be placed with another user-employer, by derogation from the ban on placing workers; conditions and duration in a writing signed by all four parties before the placement; the user applies the workplace labour-protection rules and must hire the worker open-ended at the end.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","For Flie: a worker on a transition path works for the user-employer; attendance and site obligations then sit with the user (art. 19 of the 1987 Act). The minimum duration is set by royal decree (not read).","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 37/13. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b142ce78-f8e2-4431-973e-53baa9fdfe83

- inputSha256: `a3310b8a7e658a2425bd82242dd61b19732ef80fde000cb2bda903121bfc86c3`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-48db36317e5d7756c02bcdec (context), employment-contracts-act-1978/p-39beb5ef41a41f434b5ce2b0 (cited), employment-contracts-act-1978/p-e61844f8077ddb2905fab5e4 (context), employment-contracts-act-1978/p-856f01a076de808c8f0e307c (context), employment-contracts-act-1978/p-204db68025dc91e7fa88a320 (cited), employment-contracts-act-1978/p-b9dd265bc52b4f2290a72384 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b142ce78-f8e2-4431-973e-53baa9fdfe83","kind":"exception","title":"Shortened notice periods: seven days for employee notice in reemployment programmes; at least 26 weeks for SWT in undertakings in difficulty","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-39beb5ef41a41f434b5ce2b0","quote":"De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-204db68025dc91e7fa88a320","quote":"kunnen de opzeggingstermijnen worden verkort tot minimaal 26 weken als de onderneming erkend is als onderneming in moeilijkheden of in herstructurering"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-39beb5ef41a41f434b5ce2b0","quote":"<Ingevoegd bij W 2013-12-26/08, art. 6, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-204db68025dc91e7fa88a320","quote":"<Ingevoegd bij W 2013-12-26/08, art. 12, 080; Inwerkingtreding : 01-01-2014>"}],"actor":{"text":"Employees in regional reemployment programmes; employers dismissing with a view to unemployment with company supplement (SWT).","evidenceIds":["e1","e2"]},"action":{"text":"Employee notice is cut to seven days in reemployment programmes; employer notice for SWT may be cut to at least 26 weeks for undertakings recognised in difficulty or restructuring.","evidenceIds":["e1","e2"]},"quantities":[{"text":"7 days; minimum 26 weeks.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Modalities by royal decree (not read).","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e3","e4"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 37/5, Art. 37/11. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b3824891-1ad6-4824-9c25-b5c417771008

- inputSha256: `d20795e7cb124f368ca126c0d70a816946e2fb8385b610fa7935b4980c659966`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-0db8b87f75a395f4ba491d6b (context), employment-contracts-act-1978/p-bd67086c57570ba91f50d38d (cited), employment-contracts-act-1978/p-4e88dd1cc1efc333a5abf3ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3824891-1ad6-4824-9c25-b5c417771008","kind":"reference","title":"End-of-contract and other art. 21 documents may be sent and stored electronically by mutual agreement, with qualified archiving","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"In het kader van de individuele arbeidsrelatie tussen de werkgever en werknemer kunnen de documenten bedoeld in artikel 21 van deze wet elektronisch worden verstuurd en opgeslagen."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"Het onderlinge akkoord geldt minstens voor het lopende kalenderjaar."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"De mededeling in papieren vorm van de in de vorige paragraaf bedoelde documenten gaat in op de eerste dag van de tweede maand die volgt op de in het vorige lid bedoelde kennisgeving."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"De verlener van een elektronische archiveringsdienst bezorgt zo snel mogelijk een elektronisch ontvangstbewijs."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"<W 2022-10-07/09, art. 8, 105; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Employer and employee.","evidenceIds":["e1"]},"action":{"text":"May agree (also electronically) which art. 21 documents are sent and stored electronically; such documents are also sent to an electronic archiving provider, which issues an electronic receipt.","evidenceIds":["e1","e4"]},"timing":[{"text":"The agreement applies at least for the current calendar year; after it, either party may unilaterally return to paper, effective the first day of the second month after notice.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Current wording of § 1 from the Act of 7 October 2022, in force 10 November 2022. Same archiving and Book XII conditions as art. 3bis.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2e634006-dfbf-4305-a627-793dff04b422

- inputSha256: `48383194e101f197f356694962b67fca685a634391745c471598f3d3b8675790`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-20783b362f9a378287671cab (context), employment-contracts-act-1978/p-d4d34dbfd942098e8af3e421 (cited), employment-contracts-act-1978/p-2f9d561492d4dde211c469bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e634006-dfbf-4305-a627-793dff04b422","kind":"obligation","title":"Early termination of fixed-term contracts: indemnity up to double the notice pay; notice allowed in the first half (max six months) of the first contract","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>"}],"actor":{"text":"Party ending a fixed-term or specific-work contract early without urgent reason.","evidenceIds":["e1"]},"action":{"text":"Owes an indemnity equal to the pay until the end of the term, capped at double the pay for the notice period that would apply to an open-ended contract.","evidenceIds":["e1"]},"exceptions":[{"text":"Either party may end it with art. 37/2 notice during the first half of the agreed term, for at most six months; for successive contracts only the first one.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Indemnity computed under art. 39.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 40. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb

- inputSha256: `6a120eb9ef47e3a204c73f20ccffe1bc9fbac2c6821b3fa6fdc575ea47f69c0c`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-d4d34dbfd942098e8af3e421 (context), employment-contracts-act-1978/p-2f9d561492d4dde211c469bc (cited), employment-contracts-act-1978/p-f1be18e32f2bae2305d5db04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb","kind":"obligation","title":"During notice the worker may be absent with pay to seek a new job: one day a week in the last 26 weeks, half a day before","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-2f9d561492d4dde211c469bc","quote":"Tijdens de opzeggingstermijn mag de werknemer, binnen de grenzen bepaald in de paragrafen 2 tot 4, met behoud van loon van het werk wegblijven om een nieuwe dienstbetrekking te zoeken."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-2f9d561492d4dde211c469bc","quote":"Tijdens de laatste zesentwintig weken van de opzeggingstermijn mag de werknemer van dit recht om van het werk afwezig te zijn een- of tweemaal per week gebruik maken mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-2f9d561492d4dde211c469bc","quote":"in verhouding tot de duur van zijn arbeidsprestaties."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-2f9d561492d4dde211c469bc","quote":"Tijdens de voorafgaande periode mag hij slechts ��n halve dag per week afwezig zijn."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-2f9d561492d4dde211c469bc","quote":"tijdens de volledige duur van de opzeggingstermijn een- of tweemaal per week van het werk afwezig zijn mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-2f9d561492d4dde211c469bc","quote":"<W 2013-12-26/08, art. 16, 080; Inwerkingtreding : 01-01-2014>"}],"actor":{"text":"Employee serving a notice period.","evidenceIds":["e1"]},"action":{"text":"May be absent with pay to seek a new job within the limits.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Part-time workers pro rata.","evidenceIds":["e3"]}],"quantities":[{"text":"Last 26 weeks: once or twice a week, max one working day a week; before that, half a day a week; with outplacement, one day a week for the whole notice.","evidenceIds":["e2","e4","e5"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Absence type for time records and payroll mapping; not a computed rule.","No executable rule; empty collections do not imply absence.","Second-reader check 2026-12-08: added supporting quote(s) from the cited archived passage for claim details that were stated but not quoted (half a day before the last 26 weeks; outplacement rule). No claim text changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 41. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b1388be4-9947-404f-a859-d782b12fab45

- inputSha256: `756f935805da2389f68ccc4faadbf47ba1cd9f5cee577543f0472607df657561`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-4c15880ec25e279d52c8e44e (context), employment-contracts-act-1978/p-8408803fc5dd9e64775541e5 (cited), employment-contracts-act-1978/p-b2ba37cc7b9cb002d54603b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b1388be4-9947-404f-a859-d782b12fab45","kind":"reference","title":"Wages of a minor are validly paid to the minor unless a parent or guardian has objected","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-8408803fc5dd9e64775541e5","quote":"stelt de minderjarige op geldige wijze zijn loon ter hand, tenzij verzet is betekend door de vader, de moeder of de voogd van de minderjarige"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-8408803fc5dd9e64775541e5","quote":"<W 1995-03-21/32, art. 13, 034; Inwerkingtreding : 01-05-1995>"}],"actor":{"text":"Employer or third party owing wages to a minor.","evidenceIds":["e1"]},"action":{"text":"Pays the minor validly unless the father, mother or guardian has served an objection.","evidenceIds":["e1"]},"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Relevant for apprentices and students only.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1995-05-01","evidenceIds":["e2"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 44. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049

- inputSha256: `c2754dcc3b297847a3e962d771a34e43e860d493ad5765fb35d6e344bab228ae`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context), employment-contracts-act-1978/p-d9c9e135144d2300a0293d37 (cited), employment-contracts-act-1978/p-e40b69505aba3fa2f9381171 (cited), employment-contracts-act-1978/p-69fcc97c862d58a29ee90970 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049","kind":"exception","title":"Blue-collar guaranteed wage not owed again for a relapse within eight weeks, unless days remain or a different illness is certified","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"Het in � 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"1� voor het nog te lopen gedeelte van de periode van (veertien) dagen"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"2� wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-e40b69505aba3fa2f9381171","quote":"(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-e40b69505aba3fa2f9381171","quote":"<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"Employer of a manual worker with a new period of non-occupational incapacity.","evidenceIds":["e1"]},"action":{"text":"Does not owe the article 52 guaranteed wage again for a new incapacity starting within the first eight weeks after the end of an incapacity that gave rise to guaranteed wage.","evidenceIds":["e1"]},"exceptions":[{"text":"Still owed for the remaining part of the fourteen-day period if the first incapacity did not use the full fourteen days.","evidenceIds":["e2"]},{"text":"Still owed if the worker proves by medical certificate that the new incapacity is due to another illness or accident.","evidenceIds":["e3"]}],"timing":[{"text":"Relapse window: first eight weeks after the end of the earlier incapacity; the words 'acht weken' were inserted by the Act of 19 December 2025, art. 37, in force 1 January 2026 per footnote 7.","evidenceIds":["e1","e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 52, paragraph 2. The archived text does not show the wording replaced in 2026 (the earlier relapse window); incapacities that started before 1 January 2026 may follow the earlier rule. Transitional provisions of the 2025 Act were not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Review 2026-12-10 (Fable, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns guaranteed wage of manual workers on a relapse, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 52. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-62bd095c-85dd-47b5-8420-9925fd0d1aea

- inputSha256: `3bdd43362cacc2a2ee610599dc0c73f90b088f4f45f50ae92a754ac7f0ceff6c`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context), employment-contracts-act-1978/p-d9c9e135144d2300a0293d37 (cited), employment-contracts-act-1978/p-e40b69505aba3fa2f9381171 (context), employment-contracts-act-1978/p-69fcc97c862d58a29ee90970 (context), employment-contracts-act-1978/p-e03c260d8c67bd2376e3bd1e (cited), employment-contracts-act-1978/p-c14a7f48a2970b475137b222 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62bd095c-85dd-47b5-8420-9925fd0d1aea","kind":"financial","title":"Employer may recover guaranteed wage and social contributions from a liable third party","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"De werkgever kan tegen derden die aansprakelijk zijn voor het in � 1 bedoelde ongeval, een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-e03c260d8c67bd2376e3bd1e","quote":"De werkgever kan tegen derden die aansprakelijk zijn voor de in � 1 bedoelde ongeval of ziekte een rechtsvordering instellen"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer that paid guaranteed wage to a manual worker after an accident (art. 52) or work accident or occupational disease (art. 54).","evidenceIds":["e1","e2"]},"action":{"text":"May bring a claim against the liable third party for repayment of the wage paid and the social contributions owed by law or by individual or collective agreement.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Articles 52, paragraph 4, and 54, paragraph 4. A right of action, not an obligation; litigation rules not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Review 2026-12-10 (Fable, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns guaranteed wage paid after an accident, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 52, Art. 54."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-692207fa-08c8-4c5a-810c-3b04242065c2

- inputSha256: `9ac5d710d3cc8ae28503a04c1d672debf3232e142936f2044646b331ed541c83`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context), employment-contracts-act-1978/p-d9c9e135144d2300a0293d37 (cited), employment-contracts-act-1978/p-e40b69505aba3fa2f9381171 (cited), employment-contracts-act-1978/p-69fcc97c862d58a29ee90970 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-692207fa-08c8-4c5a-810c-3b04242065c2","kind":"exception","title":"Blue-collar guaranteed wage excluded for paid-sport accidents, serious fault and certain occasional workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"1� die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"2� wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-e40b69505aba3fa2f9381171","quote":"<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>"}],"actor":{"text":"Employer of a manual worker.","evidenceIds":["e1"]},"action":{"text":"Does not owe the article 52 guaranteed wage in the excluded cases.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Accident during a sports competition or exhibition where the organiser charges admission and participants are paid.","evidenceIds":["e1"]},{"text":"Incapacity resulting from the worker's own serious fault.","evidenceIds":["e2"]},{"text":"Worker employed under article 17, paragraph 1, first subparagraph, 1° and 3° to 7°, of the royal decree of 28 November 1969 in compliance with all its conditions, unless a collective agreement made binding by royal decree provides the wage.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 52, paragraphs 3 and 7. Which occupations article 17 of the royal decree of 28 November 1969 covers (for example students under that regime) was not read; check that decree. Paragraph 7 was inserted by the Act of 17 March 2022 (footnote 4, in force 1 January 2022).","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Review 2026-12-10 (Fable, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns guaranteed wage of manual workers, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 52. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac

- inputSha256: `323f69bcb6fac5a10342b49a6d3d1189bb6bee8869ac75105600c5947b883184`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context), employment-contracts-act-1978/p-d9c9e135144d2300a0293d37 (cited), employment-contracts-act-1978/p-e40b69505aba3fa2f9381171 (cited), employment-contracts-act-1978/p-c9caaca4f9d198e00dbe85e2 (context), employment-contracts-act-1978/p-41a4f362b8056ac07e725614 (cited), employment-contracts-act-1978/p-4d23906ceec946edee0900ec (context), employment-contracts-act-1978/p-69fcc97c862d58a29ee90970 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac","kind":"financial","title":"Bereavement leave days from the fourth day count towards the guaranteed-wage period when incapacity directly follows","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5�, van het voormelde koninklijk besluit."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-41a4f362b8056ac07e725614","quote":"vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-41a4f362b8056ac07e725614","quote":"De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-41a4f362b8056ac07e725614","quote":"<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-e40b69505aba3fa2f9381171","quote":"<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>"}],"actor":{"text":"Employer of a manual worker (art. 52 § 6) or white-collar employee (art. 70) whose incapacity follows bereavement leave.","evidenceIds":["e2","e3"]},"action":{"text":"Counts the bereavement leave days granted under art. 2, 5°, of the royal decree of 28 August 1963, from the fourth day onward, against the guaranteed-wage period.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Incapacity directly follows absence for the death of the spouse or cohabiting partner, or of a child of the worker or of the spouse or partner.","evidenceIds":["e2"]},{"text":"The fourth day directly follows a third day of absence allowed under art. 2, 5°, of the 1963 decree.","evidenceIds":["e1"]}],"exceptions":[{"text":"For workers outside the 1963 decree's scope the King sets the counting; it may not be less favourable.","evidenceIds":["e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Articles 52, paragraph 6, and 70, second paragraph (inserted by the Act of 27 June 2021, in force 25 July 2021 per footnotes). The 1963 royal decree on short leave was not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-03-01","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 70, Art. 52. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-bfd5e17d-99e7-4816-8556-21715c483ad5

- inputSha256: `9c4342a90f02915641ed42a82c0e6353988d651d3f50efed02bb16eadee5ebf0`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context), employment-contracts-act-1978/p-d9c9e135144d2300a0293d37 (cited), employment-contracts-act-1978/p-e40b69505aba3fa2f9381171 (context), unified-status-act-2013-12-26/p-b07e30b8233be9c6a62b4aab (context), unified-status-act-2013-12-26/p-39453a5761f30f3617bcca5e (cited), unified-status-act-2013-12-26/p-ad9551d7c9561edf69b8a703 (context), unified-status-act-2013-12-26/p-955b6564183c728412e0fa48 (context), unified-status-act-2013-12-26/p-d8c8d363a8c0105844ccae22 (cited), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-65d9b56f6dc2b2be00d7981b (context), unified-status-act-2013-12-26/p-f5e34955c0e9819572ebb8f1 (cited), unified-status-act-2013-12-26/p-4ef8889d83f31b15ca96d75d (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bfd5e17d-99e7-4816-8556-21715c483ad5","kind":"financial","title":"Blue-collar guaranteed wage for non-occupational sickness or accident: seven days normal wage, then seven days at 60% of the capped wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen)"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste ��n maand in dienst van dezelfde onderneming is gebleven."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen"},{"id":"e4","sourceId":"unified-status-act-2013-12-26","passageId":"p-39453a5761f30f3617bcca5e","quote":"worden het tweede, het derde en het vierde lid opgeheven."},{"id":"e5","sourceId":"unified-status-act-2013-12-26","passageId":"p-d8c8d363a8c0105844ccae22","quote":"HOOFDSTUK 3. - Wijzigingen met het oog op de afschaffing van de carenzdag"},{"id":"e6","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e7","sourceId":"unified-status-act-2013-12-26","passageId":"p-f5e34955c0e9819572ebb8f1","quote":"Inwerkingtreding : 1 januari 2014"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer of a manual worker (werkman).","evidenceIds":["e1"]},"action":{"text":"Owes the worker the normal wage for the first seven days of incapacity for work caused by illness other than an occupational disease or by an accident other than a work or commuting accident, and 60% of the part of that wage under the sickness-insurance wage ceiling for the next seven days.","evidenceIds":["e1"]},"conditions":[{"text":"Incapacity caused by non-occupational illness or by an accident that is not a work accident or commuting accident.","evidenceIds":["e1"]},{"text":"The text as archived makes the right start after at least one month of uninterrupted service with the same undertaking; a worker who reaches that seniority during the guaranteed-wage period is paid for the remaining days.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Days 1-7 at normal wage; days 8-14 at 60% of the capped part.","evidenceIds":["e1"]},{"text":"Since 1 January 2014 there is no waiting day: art. 62 of the Act of 26 December 2013, in its chapter 3 on the abolition of the waiting day ('carenzdag'), repealed the second, third and fourth paragraphs of art. 52 § 1; the Act entered into force on 1 January 2014. The seven days at normal wage therefore start on the first day of incapacity.","evidenceIds":["e4","e5","e6"]}],"quantities":[{"text":"100% normal wage for 7 days; 60% of the wage up to the sickness and invalidity insurance ceiling for the following 7 days.","evidenceIds":["e1"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 52, paragraph 1. Paragraphs 2-4 of paragraph 1 are marked repealed (Act of 26 December 2013, in force 1 January 2014). The complementary payment for later days under national collective agreement no. 12bis/13bis is not in this source and was not read; the 60% figure is only the employer's direct share under this article.","Check whether the one-month seniority condition is still in force: it is printed unbracketed in the archived text, but later laws may have changed it; verify against the current Justel version before relying on it.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Update 2026-12-09: the Act of 26 December 2013 is now archived (unified-status-act-2013-12-26) and was read. It settles what the repeal marker in art. 52 § 1 is: art. 62 repeals only the second to fourth paragraphs (the waiting day), from 1 January 2014; a timing entry with quotes was added. The Act does not touch the first paragraph (seven days at normal wage, seven days at 60%) or the one-month seniority condition, so that condition was not removed in 2013 and is printed as in force in the consolidated text updated to 15 June 2026. Related and not described here: art. 61 of the same Act inserted art. 31 § 3/1, under which a worker who fails to notify the employer at once, to hand in the medical certificate in time or to submit to the medical check can be refused the guaranteed wage for the days before the notice, certificate or check. Still open: the complementary payment under national collective agreements nos. 12bis and 13bis was not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e7","e8"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 62, Art. 60, Art. 110, Art. 52."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4

- inputSha256: `f7192d8cb94401520a890d5b4286d16e02bce4ee08cc0dfe1f5b17b6ce055362`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-69fcc97c862d58a29ee90970 (context), employment-contracts-act-1978/p-e03c260d8c67bd2376e3bd1e (cited), employment-contracts-act-1978/p-c14a7f48a2970b475137b222 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4","kind":"financial","title":"Blue-collar guaranteed wage after a work accident, commuting accident or occupational disease: seven days from the first day","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-e03c260d8c67bd2376e3bd1e","quote":"heeft de werkman recht op het normaal loon gedurende een periode van zeven dagen vanaf de eerste dag van de arbeidsongeschiktheid."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-e03c260d8c67bd2376e3bd1e","quote":"De arbeidsdag die onderbroken wordt wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte en die aan de door het ongeval getroffen of zieke werkman uitbetaald wordt krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van deze periode."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-e03c260d8c67bd2376e3bd1e","quote":"ertoe gehouden de dagelijkse vergoedingen, die aan de werkman verschuldigd zijn, voor dezelfde periode aan de werkgever te storten."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-e03c260d8c67bd2376e3bd1e","quote":"mag het bedrag van het loon niet overschrijden waarop deze werkman normaal aanspraak kan maken voor arbeidsprestaties met betrekking tot een periode van zeven dagen."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-e03c260d8c67bd2376e3bd1e","quote":"De werkgever is verplicht aan de werkman de dagelijkse vergoedingen te storten die betrekking hebben hetzij op de dagen van gewone inactiviteit van de onderneming, hetzij op de dagen waarop de uitvoering van de overeenkomst bij toepassing van artikel 50 of 51 wordt geschorst."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-e03c260d8c67bd2376e3bd1e","quote":"<KB 2018-09-06/13, art. 13, 090; Inwerkingtreding : 01-01-2017>"}],"actor":{"text":"Employer of a manual worker incapacitated by a work accident, commuting accident or occupational disease.","evidenceIds":["e1"]},"action":{"text":"Pays the normal wage for seven days from the first day of incapacity; the work-accident insurer or Fedris pays the daily allowances for that period to the employer.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The interrupted working day, paid under article 27, counts as the first day of the seven-day period.","evidenceIds":["e2"]}],"exceptions":[{"text":"The employer passes on to the worker the daily allowances for days of ordinary inactivity of the undertaking and days on which the contract is suspended under article 50 (bad weather) or 51 (temporary unemployment).","evidenceIds":["e5"]}],"quantities":[{"text":"Total wage plus daily allowances owed by the employer under this article may not exceed the wage normally due for seven days of work.","evidenceIds":["e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 54. Social-security treatment (allowances assimilated to wage; insurer contributions not owed) is in paragraph 2 and was not turned into separate claims. Work-accident and occupational-disease laws were not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 54. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb

- inputSha256: `ba1de54df00291b95167e821120dacdbadd5720db8bb7685adf42cc87c37cf8f`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-354bc3dccc765e119321e06d (context), employment-contracts-act-1978/p-9b3837cb3dd4e79bc1fdbf9c (cited), employment-contracts-act-1978/p-df73f9204aecc11cc2c469bc (context), employment-contracts-act-1978/p-fa025020104bb5b9697c95c4 (context), employment-contracts-act-1978/p-e7e3fe1de06796c2fbc7a4c4 (cited), employment-contracts-act-1978/p-6bf5409d86120884f90aaa59 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb","kind":"exception","title":"Non-compete rules apply to white-collar employees; a national agreement may allow a derogation clause in international or research undertakings","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-9b3837cb3dd4e79bc1fdbf9c","quote":"De bepalingen van artikel 65 zijn toepasselijk op de arbeidsovereenkomst voor bedienden."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-9b3837cb3dd4e79bc1fdbf9c","quote":"a) een internationaal activiteitsveld hebben of belangrijke economische, technische of financi�le belangen hebben op de internationale markten;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-9b3837cb3dd4e79bc1fdbf9c","quote":"b) over een eigen dienst voor onderzoek beschikken."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-9b3837cb3dd4e79bc1fdbf9c","quote":"Deze afwijkingen geven recht op het betalen van een vergoeding door de werkgever tenzij hij aan de effectieve toepassing van het concurrentiebeding verzaakt."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-9b3837cb3dd4e79bc1fdbf9c","quote":"In deze ondernemingen kan het afwijkingsbeding worden toegepast op de bedienden die zijn tewerkgesteld aan werken die hen rechtstreeks of onrechtstreeks in staat stellen kennis te verkrijgen van praktijken die eigen zijn aan de onderneming en waarvan het benutten, buiten de onderneming, voor deze laatste nadelig kan zijn."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-9b3837cb3dd4e79bc1fdbf9c","quote":"worden afgeweken van het bepaalde in artikel 65"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-9b3837cb3dd4e79bc1fdbf9c","quote":"ofwel na deze periode door de werkgever zonder dringende reden"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-9b3837cb3dd4e79bc1fdbf9c","quote":"<W 2013-12-26/08, art. 19, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer of white-collar employees.","evidenceIds":["e1"]},"action":{"text":"Article 65 non-compete rules apply; under a National Labour Council agreement, a derogation clause may depart from the geographic limit (art. 65, § 2, fifth paragraph, 2°), the twelve-month limit (3°) and the rule that the clause has no effect when the contract ends in the first six months or later by the employer without urgent reason.","evidenceIds":["e1","e6","e7","e8","e9"]},"conditions":[{"text":"Undertaking has an international field of activity or important international interests, or its own research department; the employee's work gives access to practices whose use outside would harm the undertaking.","evidenceIds":["e2","e3","e5"]}],"quantities":[{"text":"The derogation gives the employee a right to compensation unless the employer waives the clause.","evidenceIds":["e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 86. The National Labour Council agreement on the derogation clause (12 February 1970, referred to in art. 65) was not read. Of little relevance to small construction companies.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Review 2026-12-10 (Opus, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns non-compete clauses in employment contracts of white-collar employees, part of the employment and payroll scope of that entry, as for the other propositions on this Act. The action now names the limits of art. 65 that may be departed from, quoted from art. 65 (geographic limit, twelve months) and art. 86 (the no-effect rule also covers dismissal by the employer without urgent reason after six months), and the employee condition is quoted."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 86, Art. 65. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978 p-feb3ba863fa5dda3151d40d2 (context by lk-24c097ce-f8f5-459b-89f9-4ef67ae4ddd2)

```text
Art. 30quater.<Ingevoegd bij W 2007-04-27/35, art. 57, Inwerkingtreding : 08-05-2007> � 1. De werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide � la Jeunesse of door het Comit� Bijzondere Jeugdbijstand heeft het recht om van het werk afwezig te zijn voor de vervulling van verplichtingen en opdrachten of om het hoofd te bieden aan situaties die voortvloeien uit de plaatsing in zijn gezin van ��n of meerdere personen die in het kader van die pleegzorg aan hem zijn toevertrouwd. De duur van de afwezigheid mag 5 dagen per jaar niet overschrijden. Indien het pleeggezin bestaat uit twee werknemers, die beiden zijn aangesteld als pleegouder, dienen deze dagen onder hen te worden verdeeld.
� 2. Onverminderd gunstiger regelingen kan de Koning, na advies van de Nationale Arbeidsraad, op algemene wijze, het aantal dagen, bedoeld in � 1, verhogen.
Vanaf 1 januari 2008 verhoogt de Koning, na advies van de Nationale Arbeidsraad, het aantal dagen, bedoeld in � 1, tot maximum 10 per kalenderjaar en per gezin.
De Koning bepaalt tevens, na advies van de Nationale Arbeidsraad, wat moet worden begrepen onder pleegouder en pleeggezin en stelt de nadere regelen vast voor de uitoefening van het recht op afwezigheid van het werk, inzonderheid de soort plaatsing, de soort verplichtingen, opdrachten en situaties die voortvloeien uit de plaatsing in zijn gezin en de wijze en het tijdstip waarop de werkgever moet verwittigd worden. De Koning kan eveneens het in � 1 bedoelde aantal dagen aanpassen ten aanzien van sommige categorie�n van werknemers.
```

### employment-contracts-act-1978 p-3a219d4181e6e7494907924a (cited by lk-24c097ce-f8f5-459b-89f9-4ef67ae4ddd2)

```text
Art. 30quinquies. [1 De uitvoering van de arbeidsovereenkomst wordt geschorst in geval van gebrek aan werk wegens economische oorzaken zoals bepaald in de artikelen 51 en 77/1 tot 77/8 van deze wet.
Het gebrek aan werk bedoeld in het eerste lid moet onafhankelijk zijn van de wil van de werkgever, wat niet het geval is wanneer hij het werk, dat normaal had moeten worden verricht door de werknemers tijdens de duur van de schorsing van de uitvoering van hun arbeidsovereenkomst, uitbesteedt aan derden.
In geval van niet naleving van het tweede lid is de werkgever er toe gehouden om het normale loon te betalen aan zijn werknemer voor de dagen tijdens welke hij aan derden het werk heeft uitbesteed dat normaal wordt uitgevoerd door deze werknemer.]1
----------
(1)<Ingevoegd bij W 2018-01-15/02, art. 8, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-0106a7dc2c31f62a0b3d9246 (context by lk-24c097ce-f8f5-459b-89f9-4ef67ae4ddd2)

```text
Art. 30sexies. [1 � 1. Onverminderd artikel 30quater, heeft de werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide � la Jeunesse of door het Comit� Bijzondere Jeugdbijstand en die naar aanleiding van een plaatsing in het kader van een langdurige pleegzorg een minderjarig kind in zijn gezin onthaalt, met het oog op de zorg voor dit kind, eenmalig recht op pleegouderverlof gedurende een aaneengesloten periode van maximum zes weken. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken pleegouderverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
Het pleegouderverlof van zes weken per ouder wordt als volgt opgetrokken voor de pleegouder of voor beide pleegouders samen :
1� met ��n week vanaf 1 januari 2019;
2� met twee weken vanaf 1 januari 2021;
3� met drie weken vanaf 1 januari 2023;
4� met vier weken vanaf 1 januari 2025;
5� met vijf weken vanaf 1 januari 2027.
De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2� tot en met 5�.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 4 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het pleegouderverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
Indien het pleeggezin bestaat uit twee personen, die beiden zijn aangesteld als pleegouder van het kind, worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op pleegouderverlof van de andere pleegouder als bedoeld in artikel 18bis, � 4, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.
De maximumduur van het pleegouderverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag of dat tenminste 9 punten toegekend worden in de drie pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag.
De maximumduur van het pleegouderverlof wordt met twee weken per pleegouder verlengd ingeval van gelijktijdig onthaal van meerdere minderjarige kinderen naar aanleiding van een plaatsing in het kader van langdurige pleegzorg.
� 2. Om het recht op pleegouderverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twaalf maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
De Koning kan een ander aanknopingspunt bepalen voor de aanvang van de termijn van twaalf maanden als bedoeld in het eerste lid.
� 3. Tijdens het pleegouderverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het pleegouderverlof zijn recht op loon blijft behouden ten laste van de werkgever.
� 4. De werknemer die gebruik wenst te maken van het recht op pleegouderverlof dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen. Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het pleegouderverlof te vermelden.
De werknemer dient, uiterlijk op het ogenblik waarop het pleegouderverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op pleegouderverlof doet ontstaan.
� 5. De werkgever mag geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op pleegouderverlof gedurende een periode die ingaat twee maanden v��r de opname van dit verlof en eindigt ��n maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het pleegouderverlof.
```

### employment-contracts-act-1978 p-9f8478b4d71842e23bc0c19b (context by lk-cd745702-9340-4061-a658-1e3cbeecacec)

```text
De arts-scheidsrechter brengt diegene die het geneeskundig getuigschrift heeft afgeleverd en de controlearts op de hoogte van zijn beslissing. De werkgever en de werknemer worden schriftelijk bij een ter post aangetekende brief verwittigd.
� 6. Onverminderd het bepaalde in � 4, is het recht op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon verschuldigd voor de periode dat de werknemer als arbeidsongeschikt werd erkend naar aanleiding van de beslechting van het geschil.
� 7. De Koning kan na advies van het bevoegd paritair orgaan een scheidsrechterlijke procedure instellen die afwijkt van het bepaalde in � 5.
� 8. Voor de werkgevers en hun werknemers die niet vallen onder de bepalingen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s, kan de Koning een procedure instellen die afwijkt van het bepaalde in � 2.
----------
(1)<W 2013-12-26/08, art. 61, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-30/03, art. 2, 107; Inwerkingtreding : 28-11-2022>
(3)<W 2025-12-19/20, art. 33, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978 p-b94c2313351d6a3e81d08133 (cited by lk-cd745702-9340-4061-a658-1e3cbeecacec)

```text
Art. 31/1. [1 � 1. De uitvoering van de arbeidsovereenkomst wordt niet geschorst wanneer de werknemer, die als arbeidsongeschikte werknemer is erkend overeenkomstig artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, en die de toelating heeft gekregen om het werk te hervatten overeenkomstig deze bepalingen, tijdelijk met akkoord van de werkgever een aangepast of ander werk uitvoert.
� 2. De arbeidsrelatie die bestond v��r de uitvoering van het aangepast of ander werk wordt op weerlegbare wijze vermoed te zijn behouden, ondanks de uitvoering van het aangepast of ander werk of het sluiten of uitvoeren van de bijlage bedoeld in paragraaf 3.
Tijdens de uitvoering van het aangepast of ander werk behoudt de werknemer alle bij de werkgever verworven voordelen verbonden aan de arbeidsrelatie bedoeld in het eerste lid, behoudens andersluidende bepalingen overeengekomen tussen werkgever en werknemer met toepassing van paragraaf 3.
� 3. Voor de periode van het uitvoeren van het aangepast of ander werk kunnen de werknemer en de werkgever, als daar reden toe is, een bijlage bij de arbeidsovereenkomst afsluiten die de nadere regels bevat die ze hebben overeengekomen met betrekking tot bijvoorbeeld de volgende punten :
- het volume van het aangepast of ander werk;
- de uurroosters van het aangepast of ander werk;
- de aard van het aangepast of ander werk;
- het loon voor het aangepast of ander werk;
- de duur van de geldigheid van de bijlage.
De bijlage eindigt onmiddellijk wanneer de werknemer niet langer voldoet aan de voorwaarden bepaald bij artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994. Van zodra de werknemer niet meer voldoet aan deze voorwaarden informeert hij zijn werkgever over deze toestand.]1
----------
(1)<Ingevoegd bij W 2016-12-20/03, art. 2, 084; Inwerkingtreding : 09-01-2017>
```

### employment-contracts-act-1978 p-d9f49dd33ecdedb93741bc29 (context by lk-cd745702-9340-4061-a658-1e3cbeecacec, lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3)

```text
Art. 31/2. [1 Wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, brengt de werknemer zijn werkgever onmiddellijk op de hoogte van zijn verblijfsadres indien hij zich niet op zijn thuisadres bevindt en legt hij, in afwijking van artikel 31, � 2, tweede lid, en � 2/1, steeds een geneeskundig getuigschrift voor aan de werkgever. Het geneeskundig getuigschrift maakt melding van de arbeidsongeschiktheid, alsmede van de waarschijnlijke duur ervan, en of de werknemer zich met het oog op de controle al dan niet naar een andere plaats mag begeven. In geval van overmacht maakt de werknemer het geneeskundig getuigschrift over binnen een redelijke termijn.
Voor de dagen van arbeidsongeschiktheid die samenvallen met een periode van jaarlijkse vakantie als bedoeld in het eerste lid, heeft de werknemer ten laste van zijn werkgever recht op zijn normale loon overeenkomstig de artikelen 52, 70, 71 en 112.
Uiterlijk op het moment dat hij het geneeskundig getuigschrift bedoeld in het eerste lid voorlegt overeenkomstig artikel 31, � 2, derde lid, deelt de werknemer die gebruik wenst te maken van zijn recht op behoud van zijn vakantiedagen vanaf het einde van de periode van arbeidsongeschiktheid, deze vraag aan de werkgever mee, onverminderd zijn recht op behoud van zijn vakantiedagen die samenvallen met deze arbeidsongeschiktheid, zoals bepaald in het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers.
De Koning kan, na advies van de Nationale Arbeidsraad, een specifiek model van geneeskundig getuigschrift vaststellen voor de arbeidsongeschiktheid die zich voordoet tijdens een periode van jaarlijkse vakantie. Het gebruik van dit specifiek model van geneeskundig getuigschrift is facultatief.]1
----------
(1)<Ingevoegd bij W 2023-07-17/08, art. 2, 114; Inwerkingtreding : 01-01-2024>
HOOFDSTUK IV. - Einde van de overeenkomst.
```

### employment-contracts-act-1978 p-d5aa786549355c6962400c34 (cited by lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3)

```text
Art. 32. Behoudens de algemene wijzen waarop de verbintenissen te niet gaan, nemen de verbintenissen voortspruitende uit de door deze wet geregelde overeenkomsten een einde :
1� door afloop van de termijn;
2� door voltooiing van het werk, waarvoor de overeenkomst werd gesloten;
3� door de wil van een der partijen, wanneer de overeenkomst voor onbepaalde tijd werd gesloten, of ingeval een dringende reden tot be�indiging voorhanden is;
4� door de dood van de werknemer;
5� door overmacht.
```

### employment-contracts-act-1978 p-978a5b95cc3e44127acf5126 (context by lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3, lk-cb7b792b-8b19-403b-86ea-b9e0d5297994)

```text
Art. 33. Het overlijden van de werkgever maakt geen einde aan de overeenkomst. Indien dit overlijden het einde tot gevolg heeft van de activiteit waarvoor de werknemer in dienst is genomen of als de overeenkomst is gesloten met het oog op de persoonlijke medewerking, oordeelt de rechter naar billijkheid of grond tot vergoeding bestaat en bepaalt hij het bedrag ervan.
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3, lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3, lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3, lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-b7f0f1e0981122290032a7cc (cited by lk-cb7b792b-8b19-403b-86ea-b9e0d5297994; excerpt; retrieve the complete passage with source.passages)

```text
Art. 34.[1 � 1. De arbeidsongeschiktheid ten gevolge van ziekte of ongeval, waardoor het voor de werknemer definitief onmogelijk wordt om het overeengekomen werk te verrichten, kan slechts een einde maken aan de arbeidsovereenkomst wegens overmacht nadat de procedure bepaald in paragraaf 2 gevolgd werd.
De procedure bepaald in paragraaf 2 kan slechts worden opgestart wanneer de werknemer gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, en voor zover voor de werknemer geen re-integratietraject bedoeld in de codex over het welzijn op het werk lopende is. Deze termijn van [2 zes]2 maanden wordt onderbroken wanneer de werknemer effectief het werk hervat, tenzij de werknemer binnen de eerste veertien dagen van deze werkhervatting opnieuw arbeidsongeschikt wordt, in welk geval deze termijn wordt geacht niet onderbroken te zijn.
� 2. De werknemer of de werkgever geeft aan de andere partij, evenals aan de preventieadviseur-arbeidsarts van de onderneming, door middel van een aangetekende zending, kennis van de intentie om na te gaan of het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk. De kennisgeving die uitgaat van de werkgever maakt melding van het recht van de werknemer om, overeenkomstig deze bijzondere procedure opgenomen in de codex over het welzijn op het werk, aan de preventieadviseur-arbeidsarts te vragen dat de mogelijkheden voor aangepast of ander werk onderzocht worden, indien wordt vastgesteld dat het voor hem onmogelijk is het overeengekomen werk te verrichten. De kennisgeving die uitgaat van de werkgever maakt tevens melding van het recht van de werknemer om zich tijdens deze procedure te laten bijstaan door de vakbondsafvaardiging van de onderneming, overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen.
Na ontvangst van de kennisgeving bedoeld in het eerste lid, doorloopt de preventieadviseur-arbeidsarts de bijzondere procedure zoals bepaald in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk.
De arbeidsovereenkomst kan slechts be�indigd worden wegens medische overmacht wanneer uit de vaststelling van de preventieadviseur-arbeidsarts waartegen geen beroep meer mogelijk is, of uit het resultaat van de beroepsprocedure opgenomen in de codex over het w
[... 1622 characters]
 paragraaf slechts opnieuw opstarten wanneer de werknemer opnieuw gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, zoals bepaald in het eerste lid, te rekenen vanaf de dag na de ontvangst van de vaststelling van de preventieadviseur-arbeidsarts, hetzij, indien de werknemer beroep heeft ingediend tegen deze vaststelling, vanaf de dag na de ontvangst het resultaat van de beroepsprocedure.
� 3. De preventieadviseur-arbeidsarts kan de persoonsgegevens, met inbegrip van gegevens betreffende de gezondheid van de werknemer, die noodzakelijk zijn voor de vaststellingen en aanbevelingen bedoeld in het kader van de bijzondere procedure opgenomen in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk opvragen en verwerken. Hij kan deze gegevens mits toestemming van de werknemer uitwisselen met andere binnen het kader van deze procedure betrokken artsen en derden, zoals bepaald in artikel I.4-73.- � 3 van de codex over het welzijn op het werk, en met de arts-sociaal inspecteur, met respect voor het medisch beroepsgeheim en de vertrouwelijkheid van de gegevens. De preventieadviseur-arbeidsarts is de verwerkingsverantwoordelijke in de zin van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG. De maximale bewaartermijn van deze persoonsgegevens is vijf jaar na het einde van de arbeidsovereenkomst.
� 4. Dit artikel doet geen afbreuk aan het recht om de arbeidsovereenkomst te be�indigen mits een opzeggingstermijn wordt nageleefd of een vergoeding wordt betaald overeenkomstig de bepalingen van deze wet.]1
----------
(1)<W 2022-10-30/03, art. 3, 107; Inwerkingtreding : 28-11-2022>
(2)<W 2025-12-19/20, art. 35, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978 p-13374d765bda058856fcebb7 (context by lk-cb7b792b-8b19-403b-86ea-b9e0d5297994)

```text
Art. 35. Elke partij kan de overeenkomst zonder opzegging of v��r het verstrijken van de termijn be�indigen om een dringende reden die aan het oordeel van de rechter wordt overgelaten en onverminderd alle eventuele schadeloosstellingen.
Onder dringende reden wordt verstaan de ernstige tekortkoming die elke professionele samenwerking tussen de werkgever en de werknemer onmiddellijk en definitief onmogelijk maakt.
Ontslag om een dringende reden mag niet meer zonder opzegging of v��r het verstrijken van de termijn worden gegeven, wanneer het feit ter rechtvaardiging ervan sedert ten minste drie werkdagen bekend is aan de partij die zich hierop beroept.
(Alleen de dringende reden waarvan kennis is gegeven binnen drie werkdagen na het ontslag kan worden aangevoerd ter rechtvaardiging van het ontslag zonder opzegging of v��r het verstrijken van de termijn.
Op straffe van nietigheid, geschiedt de kennisgeving van de dringende reden hetzij bij een ter post aangetekende brief, hetzij bij gerechtsdeurwaardersexploot.
Deze kennisgeving kan ook geschieden door afgifte van een geschrift aan de andere partij.
De handtekening van deze partij op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving.
De partij die een dringende reden inroept, dient hiervan het bewijs te leveren; bovendien moet zij bewijzen dat zij de termijnen voorzien in het derde en vierde lid ge�erbiedigd heeft.) <W 1985-07-18/33, art. 7, 011>
```

### employment-contracts-act-1978 p-9a819e40f529c201ac6f7242 (context by lk-d79e60a6-03ac-4260-92d3-dea8e7652dbf)

```text
Art. 36bis. <ingevoegd bij W 1991-06-12/30, art. 112, Inwerkingtreding : onbepaald , uiterlijk op 09-07-1992> Nietig zijn alle bedingen van de arbeidsovereenkomst waarbij de werkgever ertoe wordt gemachtigd de arbeidsovereenkomst zonder opzegging of v��r het verstrijken van de termijn te be�indigen wanneer beslag gelegd is op het loon van de werknemer ten gevolge van een kredietovereenkomst bepaald door de wet van 12 juni 1991 op het consumentenkrediet.
```

### employment-contracts-act-1978 p-585a254d135010a63e42cefa (cited by lk-d79e60a6-03ac-4260-92d3-dea8e7652dbf)

```text
Art. 37.(� 1.) Is de overeenkomst voor onbepaalde tijd gesloten, dan heeft ieder der partijen het recht om die te be�indigen door opzegging aan de andere.
(Op straffe van nietigheid dient de kennisgeving van de opzegging het begin en de duur van de opzeggingstermijn te vermelden.
Indien de opzegging uitgaat van de werknemer, geschiedt de kennisgeving van de opzegging, op straffe van nietigheid, door afgifte aan de werkgever van een geschrift. De handtekening van de werkgever op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving. De kennisgeving kan ook geschieden hetzij bij een ter post aangetekende brief die uitwerking heeft de derde werkdag na de datum van verzending, hetzij bij gerechtsdeurwaardersexploot.
Indien de opzegging uitgaat van de werkgever, kan de kennisgeving van de opzegging, op straffe van nietigheid enkel geschieden hetzij bij een ter post aangetekende brief die uitwerking heeft de derde werkdag na de datum van verzending, hetzij bij gerechtsdeurwaardersexploot, met dien verstande dat de werknemer die nietigheid niet kan dekken en dat ze door de rechter van ambtswege wordt vastgesteld.) <W 1987-11-07/30, art. 73, 015; Inwerkingtreding : 01-01-1988>
[1 In afwijking van het vorige lid kan in de ondernemingen die onder het Paritair Comit� voor de binnenscheepvaart ressorteren de kennisgeving van de opzegging door de werkgever evenwel ook geschieden door afgifte aan de werknemer van een geschrift. De handtekening van de werknemer op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving.]1
(� 2. Is de overeenkomst voor bepaalde tijd gesloten in het kader van wedertewerkstellingsprogramma's, bedoeld in artikel 6, � 1, IX, 2�, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, dan heeft de werknemer het recht om die op te zeggen. De vermeldingen die in die opzegging moeten voorkomen en de kennisgevingsmodaliteiten ervan, zijn in overeenstemming met � 1.) <W 1991-07-20/31, art. 115, 025; Inwerkingtreding : 1991-09-01>
[2 � 3. Is de overeenkomst voor onbepaalde tijd gesloten in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969 dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:
1� 14 dagen wat de werknemer betreft die minder dan zes maanden anci�nniteit telt;
2� een maand wat de werknemer betreft die minstens zes maanden anci�nniteit telt.
Van de opzeggingstermijnen bepaald in het eerste lid, 1� en 2�, kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
� 4. Is de overeenkomst voor bepaalde tijd gesloten in toepassing van op artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969 dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:
1� 14 dagen indien de overeenkomst is gesloten voor een duur van minder dan zes maanden;
2� een maand indien de overeenkomst is gesloten voor een duur van minstens zes maanden.
Van de opzeggingstermijnen bepaald in het eerste lid, 1� en 2�, kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2013-07-30/01, art. 6, 078; Inwerkingtreding : 11-08-2013>
(2)<W 2022-03-17/11, art. 4, 102; Inwerkingtreding : 01-01-2022>
```

### employment-contracts-act-1978 p-b8f90bb5e16cc97e4971b681 (context by lk-d79e60a6-03ac-4260-92d3-dea8e7652dbf)

```text
Art. 37/1.[1 De bij artikel 37 bepaalde opzeggingstermijn gaat in de maandag volgend op de week waarin de opzeggingstermijn ter kennis werd gegeven.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 2, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-8dc2df2af5f63adea9f49d6b (context by lk-69882296-4808-4c03-b807-b7f99ead3b8d)

```text
Art. 37/9. [1 Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt, de overeenkomst zonder vergoeding be�indigen, indien de periode van opzegging bedoeld in artikel 40, � 2, eerste lid is verstreken.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 10, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-856f01a076de808c8f0e307c (cited by lk-69882296-4808-4c03-b807-b7f99ead3b8d, lk-b142ce78-f8e2-4431-973e-53baa9fdfe83)

```text
Art. 37/10. [1 Indien de arbeidsongeschiktheid ten gevolge van ziekte of ongeval van de werknemer aangeworven voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, zes maanden overtreft en indien de bij de overeenkomst vastgestelde tijd niet is verstreken of indien het werk dat het voorwerp van de overeenkomst uitmaakt niet werd verwezenlijkt, dan kan de werkgever te allen tijde aan de overeenkomst een einde maken mits vergoeding. Deze is gelijk aan het loon dat nog moest worden uitbetaald tijdens de overeengekomen tijd of tijdens de termijn die nog nodig is voor de verwezenlijking van het werk waarvoor de werknemer werd aangeworven met een maximum van drie maanden loon en onder aftrek van hetgeen betaald werd sedert het begin van de arbeidsongeschiktheid.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 11, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-204db68025dc91e7fa88a320 (cited by lk-69882296-4808-4c03-b807-b7f99ead3b8d, lk-267d0d16-dedc-4950-9b47-60cf7e3e4257, lk-b142ce78-f8e2-4431-973e-53baa9fdfe83)

```text
Art. 37/11. [1 In geval van opzegging door de werkgever met het oog op een stelsel van werkloosheid met bedrijfstoeslag, kunnen de opzeggingstermijnen worden verkort tot minimaal 26 weken als de onderneming erkend is als onderneming in moeilijkheden of in herstructurering overeenkomstig hoofdstuk VII van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden van deze mogelijkheid.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 12, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-b9dd265bc52b4f2290a72384 (cited by lk-267d0d16-dedc-4950-9b47-60cf7e3e4257, lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1, lk-b142ce78-f8e2-4431-973e-53baa9fdfe83)

```text
Art. 37/12. [1 Wanneer de werkgever in onderling akkoord met de werknemer deze laatste vrijstelt van het verrichten van arbeidsprestaties tijdens de opzeggingstermijn, is de werkgever verplicht om de werknemer schriftelijk op de hoogte te brengen van het feit dat de werknemer zich, binnen de maand nadat de vrijstelling is toegekend, moet inschrijven bij de gewestelijke arbeidsbemiddelingsdienst van het gewest waar hij zijn woonplaats heeft.]1
----------
(1)<Ingevoegd bij W 2019-04-07/06, art. 12, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978 p-bd32149e6d41c206bf808a2d (cited by lk-267d0d16-dedc-4950-9b47-60cf7e3e4257, lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1)

```text
Art. 37/13. [1 Wanneer de werkgever de werknemer ontslaat door middel van een opzeggingstermijn, kan de werkgever aan de werknemer een transitietraject aanbieden of kan de werknemer aan de werkgever vragen om een transitietraject aangeboden te krijgen.
Het in het eerste lid bedoelde transitietraject houdt in dat, in afwijking van het verbod op terbeschikkingstelling van werknemers als bepaald bij artikel 31 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, de werknemer tijdens de opzeggingstermijn wordt ter beschikking gesteld aan een andere werkgever-gebruiker door bemiddeling van een uitzendbureau of een gewestelijke openbare dienst voor arbeidsbemiddeling.
De voorwaarden en de duur van de in dit artikel bedoelde terbeschikkingstelling moeten worden vastgelegd in een geschrift ondertekend door de werkgever, de werknemer, de werkgever-gebruiker en het uitzendbureau of de gewestelijke openbare dienst voor arbeidsbemiddeling. Dit geschrift moet worden opgesteld v��r het begin van de terbeschikkingstelling.
Tijdens de periode van terbeschikkingstelling, waarvan de minimumduur door de Koning, bij een in Ministerraad overlegd koninklijk besluit, wordt bepaald, en die maximaal gelijk is aan de te presteren opzeggingstermijn, betaalt de werkgever aan de werknemer het loon uit dat van toepassing is bij de werkgever-gebruiker voor de functie die hij daar uitoefent, of het lopend loon voor de functie bij de werkgever zelf indien dit meer bedraagt dan de verloning bij de werkgever-gebruiker. De werkgever-gebruiker dient evenwel een gedeelte van dit loon te compenseren door betaling aan de werkgever.
De werknemer en de werkgever-gebruiker hebben het recht om vervroegd een einde te stellen aan het transitietraject door middel van een schriftelijke kennisgeving aan elkaar en aan de werkgever van een opzeggingstermijn. Deze opzeggingstermijn wordt vastgesteld volgens artikel 37/2, � 1, van deze wet als de be�indiging uitgaat van de werkgever-gebruiker en volgens artikel 37/2, � 2, van deze wet als de be�indiging uitgaat van de werknemer, en dit op basis van een anci�nniteit berekend vanaf het begin van het transitietraject. Indien de werkgever-gebruiker vervroegd een einde stelt aan het transitietraject door middel van een opzeggingstermijn, heeft de werknemer het recht om bij wijze van tegenopzegging met onmiddellijke ingang een einde te maken aan het transitietraject.
De werkgever-gebruiker staat tijdens de terbeschikkingstelling in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk, zoals bedoeld bij artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
Indien het transitietraject voleindigd werd, dient de werkgever-gebruiker de werknemer in dienst te nemen met een arbeidsovereenkomst van onbepaalde duur. Indien niet wordt voldaan aan deze verplichting, is de werkgever-gebruiker gehouden aan de werknemer een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt met de helft van de termijn van het transitietraject.
Wanneer de werknemer na de terbeschikkingstelling door de werkgever-gebruiker in dienst wordt genomen op grond van een arbeidsovereenkomst, wordt voor het berekenen van de opzegtermijn conform artikel 37/2 van deze wet, ook rekening gehouden met de anci�nniteit opgebouwd gedurende het transitietraject.
Wanneer de werknemer na de terbeschikkingstelling door de werkgever-gebruiker wordt in dienst genomen op grond van een arbeidsovereenkomst, behoudt de werknemer de anci�nniteit die hij heeft opgebouwd op grond van zijn vorige arbeidsovereenkomst, voor wat de toepassing betreft van de bepalingen die betrekking hebben op de loopbaanonderbreking en het tijdskrediet, met inbegrip van de thematische verloven.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 22, 106; Inwerkingtreding : 20-11-2022>
```

### employment-contracts-act-1978 p-cbe667d63b9b5fd6590b23c0 (context by lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1)

```text
Art. 38.� 1. De werknemer kan de overeenkomst opzeggen tijdens de schorsing van de uitvoering daarvan, als bedoeld in (de artikelen 28, 1�, 2� en 5�) [2 , 30, � 2, 30bis, 30ter]2 [1 ...]1 en 31. <W 1983-11-29/31, art. 2, 006>
Bij opzegging door de werknemer gegeven v��r of tijdens de schorsing, loopt de opzeggingstermijn tijdens die schorsing.
� 2. Onverminderd het bepaalde in � 3 van dit artikel en in artikel 40 van de arbeidswet van 16 maart 1971, kan ook de werkgever in de in � 1 bedoelde gevallen de overeenkomst opzeggen tijdens de schorsing van de uitvoering daarvan.
Bij opzegging door de werkgever gegeven v��r of tijdens de schorsing, houdt de opzeggingstermijn op te lopen tijdens die schorsing.
(Bij opzegging door de werkgever gegeven v��r of tijdens de periode van acht weken, bedoeld in artikel 39, derde lid, van de arbeidswet van 16 maart 1971, gedurende dewelke de werkneemster haar verlofdagen van postnatale rust opneemt, houdt de opzeggingstermijn op te lopen tijdens de ganse periode van acht weken.) <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 132>
� 3. [1 ...]1
----------
(1)<W 2013-12-26/08, art. 26, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/08, art. 9, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-48db36317e5d7756c02bcdec (context by lk-b142ce78-f8e2-4431-973e-53baa9fdfe83)

```text
Art. 37/4. [1 De opzeggingstermijnen worden berekend met inachtneming van de verworven anci�nniteit op het ogenblik dat de opzeggingstermijn ingaat.
Onder anci�nniteit wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming.
Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker, in aanmerking voor de berekening van de anci�nniteit met een maximum van ��n jaar, voor zover de aanwerving volgt op de periode van uitzendarbeid en de functie uitgeoefend bij de werkgever identiek is aan deze die als uitzendkracht werd uitgeoefend. Elke periode van inactiviteit van zeven dagen of minder geldt als een periode van tewerkstelling als uitzendkracht.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 5, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-39beb5ef41a41f434b5ce2b0 (cited by lk-b142ce78-f8e2-4431-973e-53baa9fdfe83)

```text
Art. 37/5. [1 De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's bedoeld in artikel 6, � 1, IX, 2�, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 6, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-e61844f8077ddb2905fab5e4 (context by lk-b142ce78-f8e2-4431-973e-53baa9fdfe83)

```text
Art. 37/6. [1 Indien het ontslag gegeven wordt om aan de voor onbepaalde tijd gesloten arbeidsovereenkomst een einde te maken vanaf de eerste dag van de maand volgend op de maand waarin de werknemer de wettelijke pensioenleeftijd bereikt, bedraagt de opzeggingstermijn maximaal zesentwintig weken wanneer het ontslag van de werkgever uitgaat.
Wanneer de opzegging wordt gegeven aan de werknemer bedoeld in het eerste lid, geniet deze het voordeel van het bepaalde in artikel 41.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 7, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-0db8b87f75a395f4ba491d6b (context by lk-b3824891-1ad6-4824-9c25-b5c417771008)

```text
Art. 3bis.<W 2007-06-03/81, art. 5, 068; Inwerkingtreding : 02-08-2007> Een arbeidsovereenkomst ondertekend met behulp van de elektronische handtekening die wordt gecre�erd door de elektronische identiteitskaart of door middel van een elektronische handtekening die voldoet aan dezelfde veiligheidswaarborgen als de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd, wordt gelijkgesteld met een papieren arbeidsovereenkomst ondertekend door middel van een handgeschreven handtekening.
De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad bepalen aan welke veiligheidswaarborgen andere systemen van elektronische handtekening dan de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd dienen te voldoen.
Alle aanbieders van een systeem voor het gebruik van de elektronische handtekening kunnen door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid laten vaststellen dat hun systeem beantwoordt aan de voorwaarden gesteld door het in het vorige lid genoemd koninklijk besluit. Een lijst van aanbieders van een systeem voor het gebruik van de elektronische handtekening die hun vrijwillige aangifte voor een opname op deze lijst hebben gedaan en wier aangifte aanvaard is wordt door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid opgemaakt en ter bekrachtiging doorgestuurd naar de minister die Werk onder zijn bevoegdheid heeft. Indien de minister die Werk onder zijn bevoegdheid heeft, geen opmerkingen formuleert binnen een termijn van vijftien dagen te rekenen vanaf de datum van het versturen van de lijst, wordt ze als bekrachtigd beschouwd. De lijst wordt bekendgemaakt op de website van de Kruispuntbank voor Sociale Zekerheid.
Voor de toepassing van dit artikel worden verstaan onder :
1� " aanbieder van een systeem voor het gebruik van een elektronische handtekening " : elke natuurlijke of rechtspersoon die een systeem voor het gebruik van de elektronische handtekening aanbiedt, waarbij het gebruik van de elektronische handtekening een essentieel element vormt van de aangeboden dienst;
2� " systeem voor het gebruik van een elektronische handtekening " : het geheel van middelen, gegevens, processen en technieken aan de hand waarvan een elektronische handtekening kan worden aangemaakt en geverifieerd.
De werkgever kan niet worden verplicht om het elektronisch afsluiten van arbeidsovereenkomsten in te voeren.
De werknemer kan niet worden verplicht om een arbeidsovereenkomst door middel van een elektronische handtekening aan te gaan.
Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst is verstreken. De toegang van de werknemer tot het bewaarde exemplaar is te allen tijde gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst aan de werknemer, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst. Wanneer de werknemer dit wenst, maakt de verlener van de elektronische archiveringsdienst dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van dezelfde arbeidsovereenkomst dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan de door de Koning aangewezen ambtenaren kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van dit artikel wordt onder " verlener van een elektronische archiveringsdienst " verstaan : elke natuurlijke of rechtspersoon die, op verzoek van de werkgever, een dienst verleent in verband met het bewaren van elektronische gegevens, waarbij het bewaren van die elektronische gegevens een essentieel element uitmaakt van de aangeboden dienst.
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van het Wetboek van economisch recht]1.
----------
(1)<W 2016-07-21/40, art. 35, 083; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### employment-contracts-act-1978 p-bd67086c57570ba91f50d38d (cited by lk-b3824891-1ad6-4824-9c25-b5c417771008)

```text
Art. 3ter.<Ingevoegd bij W 2007-06-03/81, art. 17; Inwerkingtreding : 02-08-2007> � 1. [2 In het kader van de individuele arbeidsrelatie tussen de werkgever en werknemer kunnen de documenten bedoeld in artikel 21 van deze wet elektronisch worden verstuurd en opgeslagen.]2
� 2. Bij onderling akkoord dat eveneens langs elektronische weg kan worden gesloten, bepalen de werknemer en de werkgever welke van in de vorige paragraaf bedoelde documenten elektronisch verstuurd en opgeslagen worden. Het onderlinge akkoord geldt minstens voor het lopende kalenderjaar.
Na het verstrijken van het in het vorige lid bedoelde kalenderjaar kan zowel de werknemer als de werkgever eenzijdig op het in het vorige lid bedoelde onderlinge akkoord terugkomen door op heldere en ondubbelzinnige wijze te kennen te geven dat ��n of meerdere documenten in het kader van de individuele arbeidsrelatie opnieuw in papieren vorm moet worden meegedeeld.
De mededeling in papieren vorm van de in de vorige paragraaf bedoelde documenten gaat in op de eerste dag van de tweede maand die volgt op de in het vorige lid bedoelde kennisgeving.
� 3. De in de eerste paragraaf bedoelde documenten die elektronisch worden verstuurd en opgeslagen, worden eveneens verstuurd naar en opgeslagen bij een verlener van een elektronische archiveringsdienst. De verlener van een elektronische archiveringsdienst bezorgt zo snel mogelijk een elektronisch ontvangstbewijs. Het elektronische ontvangstbewijs vermeldt de identiteit van de ontvangende werknemer, de aard van het verzonden document en het moment van ontvangst van dit document.
De elektronische opslag bij de verlener van een elektronische archiveringsdienst is kosteloos in hoofde van de werknemer en dient - zonder afbreuk te doen aan langere archiveringstermijnen die bepaald zijn bij wet, decreet of reglement - gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst is verstreken. De toegang van de werknemer tot de bewaarde documenten is te allen tijde gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst aan de werknemer, via aangetekende zending, wat er dient te gebeuren met de bij hem bewaarde documenten. Wanneer de werknemer dit wenst, maakt de verlener van de elektronische archiveringsdienst de documenten, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van hetzelfde document dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk aan de door de Koning aangewezen ambtenaren het exemplaar van het document kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van deze paragraaf wordt onder " verlener van een elektronische archiveringsdienst " verstaan : elke natuurlijke of rechtspersoon die, op verzoek van de werkgever, een dienst verleent in verband met het bewaren van elektronische gegevens, waarbij het bewaren van die elektronische gegevens een essentieel element uitmaakt van de aangeboden dienst.
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van het Wetboek van economisch recht]1.
----------
(1)<W 2016-07-21/40, art. 36, 083; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
(2)<W 2022-10-07/09, art. 8, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-4e88dd1cc1efc333a5abf3ab (context by lk-b3824891-1ad6-4824-9c25-b5c417771008)

```text
Art. 3quater. <Ingevoegd bij W 2007-06-03/81, art. 18; Inwerkingtreding : 02-08-2007; neemt de inhoud op van het vorige art. 3bis> <W 10-3-1980> Iedere apotheker die beroepsarbeid verricht in een voor het publiek opengestelde apotheek, wordt geacht verbonden te zijn door een arbeidsovereenkomst voor bedienden ten aanzien van de natuurlijke of rechtspersoon die eigenaar of huurder is van de apotheek, tenzij het tegendeel wordt bewezen.
```

### employment-contracts-act-1978 p-20783b362f9a378287671cab (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 39ter.[1 � 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
� 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, � 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden [2 ...]2.
� 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
� 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
� 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomit� van de Rijksdienst voor Arbeidsvoorziening [2 voor 1 juni 2026]2.]1
----------
(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>
(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>
```

### employment-contracts-act-1978 p-d4d34dbfd942098e8af3e421 (cited by lk-2e634006-dfbf-4305-a627-793dff04b422, lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 40.[1 � 1. Is de overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk aangegaan, dan is de partij die de overeenkomst be�indigt zonder dringende reden v��r het verstrijken van de termijn gehouden de andere partij een vergoeding te betalen, die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen van het loon dat overeenstemt met de duur van de opzeggingstermijn die in acht had moeten worden genomen indien de overeenkomst zonder tijdsbepaling was gesloten.
� 2. In afwijking van paragraaf 1, kan elke partij de overeenkomst die voor een bepaalde tijd of voor een duidelijk omschreven werk is aangegaan v��r het verstrijken van de termijn zonder dringende reden be�indigen tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2.
De bepalingen van artikel 37, � 1, gelden voor de in het eerste lid bedoelde opzeggingstermijnen.
De opzeggingstermijnen bedoeld in het eerste lid nemen een aanvang overeenkomstig artikel 37/1.
De partij die de overeenkomst bedoeld in het eerste lid, v��r het verstrijken van de termijn, tijdens de eerste helft van de overeengekomen duurtijd van de overeenkomst en zonder dat de periode van zes maanden is overschreden, be�indigt zonder dringende reden en zonder inachtneming van de opzeggingstermijn vastgesteld in het eerste lid, is gehouden de andere partij een vergoeding te betalen die gelijk is aan het loon dat overeenstemt met hetzij de duur van de opzeggingstermijn bepaald in het eerste lid, hetzij het resterende gedeelte van die termijn.
� 3. Wanneer de partijen verscheidene opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk hebben gesloten waarvan de opeenvolging gerechtvaardigd is overeenkomstig artikel 10 of 10bis, kan de mogelijkheid van opzegging bepaald bij paragraaf 2 slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten.
� 4. De opzeggingsvergoeding die verschuldigd is met toepassing van dit artikel, wordt berekend overeenkomstig artikel 39.
� 5. Onverminderd het bepaalde in paragrafen 1 en 2, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding.]1
----------
(1)<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-2f9d561492d4dde211c469bc (cited by lk-2e634006-dfbf-4305-a627-793dff04b422, lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 41.[1 � 1. Tijdens de opzeggingstermijn mag de werknemer, binnen de grenzen bepaald in de paragrafen 2 tot 4, met behoud van loon van het werk wegblijven om een nieuwe dienstbetrekking te zoeken.
� 2. Tijdens de laatste zesentwintig weken van de opzeggingstermijn mag de werknemer van dit recht om van het werk afwezig te zijn een- of tweemaal per week gebruik maken mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt. Tijdens de voorafgaande periode mag hij slechts ��n halve dag per week afwezig zijn.
� 3. In afwijking van paragraaf 2, mag de werknemer die geniet van een outplacementbegeleiding bedoeld in hoofdstuk V van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, tijdens de volledige duur van de opzeggingstermijn een- of tweemaal per week van het werk afwezig zijn mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt.
� 4. De bepalingen van de paragrafen 2 en 3 zijn van toepassing op de deeltijds tewerkgestelde werknemer, evenwel in verhouding tot de duur van zijn arbeidsprestaties.]1
----------
(1)<W 2013-12-26/08, art. 16, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-f1be18e32f2bae2305d5db04 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 42. De kwijting voor saldo van rekening door de werknemer afgegeven op het ogenblik dat de overeenkomst een einde neemt, betekent voor de werknemer niet dat hij van zijn rechten afziet.
HOOFDSTUK V. _ Bijzondere bepalingen betreffende de minderjarige werknemers.
```

### employment-contracts-act-1978 p-4c15880ec25e279d52c8e44e (context by lk-b1388be4-9947-404f-a859-d782b12fab45)

```text
Art. 43. (eerste lid opgeheven) <W 1995-03-21/32, art. 12, 034; Inwerkingtreding : 01-05-1995>
De minderjarige werknemer (...), is, met uitdrukkelijke of stilzwijgende machtiging van zijn vader of zijn moeder of van zijn voogd, rechtsbekwaam een arbeidsovereenkomst te sluiten (en te be�indigen.) Bij ontstentenis van die machtiging kan de jeugdrechtbank die verlenen op verzoek van het openbaar ministerie of van een familielid. De vader, de moeder of de voogd worden vooraf gehoord of opgeroepen. <W 1981-03-30/06, art. 1, 002> <W 1995-03-21/32, art. 12, 034; Inwerkingtreding : 01-05-1995>
```

### employment-contracts-act-1978 p-8408803fc5dd9e64775541e5 (cited by lk-b1388be4-9947-404f-a859-d782b12fab45)

```text
Art. 44. De werkgever of de derde die het loon eventueel is verschuldigd, stelt de minderjarige op geldige wijze zijn loon ter hand, tenzij verzet is betekend door de vader, de moeder of de voogd van de minderjarige, (...). <W 1995-03-21/32, art. 13, 034; Inwerkingtreding : 01-05-1995>
```

### employment-contracts-act-1978 p-b2ba37cc7b9cb002d54603b0 (context by lk-b1388be4-9947-404f-a859-d782b12fab45)

```text
Art. 45. Indien het belang van de minderjarige dit vordert, kan de jeugdrechtbank op verzoek van het openbaar ministerie of een lid van de familie, de minderjarige machtigen het loon van zijn arbeid te ontvangen en er geheel of gedeeltelijk over te beschikken of voor hem een te allen tijde afzetbare bijzondere voogd aanstellen, gelast over dit loon te beschikken voor de behoeften van de onmondige. De vader, de moeder of de voogd worden vooraf gehoord of opgeroepen.
```

### employment-contracts-act-1978 p-9de24ea6979143c8b227761a (context by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049, lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-692207fa-08c8-4c5a-810c-3b04242065c2, lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac, lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, � 2, tweede lid, 50, vierde lid, en 51, � 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-d9c9e135144d2300a0293d37 (cited by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049, lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-692207fa-08c8-4c5a-810c-3b04242065c2, lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac, lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 52.� 1. (In geval van arbeidsongeschiktheid wegens ziekte, andere dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 1, a, 013> <nota: de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
[1 lid 2 opgeheven]1
[1 lid 3 opgeheven]1
[1 lid 4 opgeheven, met oude lid 4 al opgeheven]1
Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste ��n maand in dienst van dezelfde onderneming is gebleven.
Wanneer de werkman die anci�nniteit bereikt tijdens (de periode van gewaarborgd loon), kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen. <KB465 1986-10-01/30, art. 1, c, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
� 2. Het in � 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid welke aanleiding heeft gegeven tot de uitbetaling van het bij � 1 voorgeschreven loon.
Het in � 1 bedoelde loon is echter verschuldigd:
1� voor het nog te lopen gedeelte van de periode van (veertien) dagen, indien de eerste periode van arbeidsongeschiktheid geen aanleiding heeft gegeven tot de uitbetaling van het bij � 1 voorgeschreven loon gedurende een periode van (veertien) dagen; <KB465 1986-10-01/30, art. 1, d, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2� wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.
� 3. Het in � 1 bedoelde loon is niet verschuldigd aan de werkman :
1� die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
2� wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
� 4. De werkgever kan tegen derden die aansprakelijk zijn voor het in � 1 bedoelde ongeval, een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
[2 � 5. In afwijking van de voorgaande paragrafen, is [8 tijdens de periode van uitvoering]8 van een aangepast of ander werk met toepassing van artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]2
[3 � 6. In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden de dagen van afwezigheid die op grond van artikel 2, 5�, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten worden toegekend, vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5�, van het voormelde koninklijk besluit.]3
[6 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in het eerste lid.]6
[4 � 7. In afwijking van de voorgaande paragrafen heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]4
----------
(1)<W 2013-12-26/08, art. 62, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-e40b69505aba3fa2f9381171 (cited by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049, lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-692207fa-08c8-4c5a-810c-3b04242065c2, lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac, lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
(2)<W 2016-12-20/03, art. 4, 084; Inwerkingtreding : 09-01-2017>
(3)<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>
(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>
(5)<W 2022-10-30/03, art. 4, 107; Inwerkingtreding : 28-11-2022>
(6)<W 2022-11-28/01, art. 1, 109; Inwerkingtreding : 01-03-2023>
(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>
(8)<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978 p-69fcc97c862d58a29ee90970 (context by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049, lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-692207fa-08c8-4c5a-810c-3b04242065c2, lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac, lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4)

```text
Art. 53. De Koning kan, na advies van het bevoegde paritair comit� en bij een in Ministerraad overlegd besluit :
1� de anci�nniteit, bepaald bij artikel 52, � 1, laatste lid, wijzigen;
2� de voorwaarde van anci�nniteit in de onderneming door andere voorwaarden vervangen;
3� bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen.
Het paritair comit� deelt zijn advies mede binnen twee maanden na verzoek daartoe; na het verstrijken van deze termijn mag een beslissing worden genomen.
```

### employment-contracts-act-1978 p-e03c260d8c67bd2376e3bd1e (cited by lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4)

```text
Art. 54.� 1. In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte, heeft de werkman recht op het normaal loon gedurende een periode van zeven dagen vanaf de eerste dag van de arbeidsongeschiktheid.
De arbeidsdag die onderbroken wordt wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte en die aan de door het ongeval getroffen of zieke werkman uitbetaald wordt krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van deze periode.
� 2. In afwijking van de artikelen 22 en 25 van de arbeidsongevallenwet van 10 april 1971 en van de artikelen 34 en 35 van de geco�rdineerde wetten van 3 juni 1970 betreffende de schadeloosstelling voor beroepsziekten, zijn de in de artikelen 49 en 58 van de arbeidsongevallenwet bedoelde maatschappij, verzekeringskas of [1 Fedris]1, alsmede het in artikel 4 van genoemde geco�rdineerde wetten van 3 juni 1970 bedoelde [1 Fedris]1 ertoe gehouden de dagelijkse vergoedingen, die aan de werkman verschuldigd zijn, voor dezelfde periode aan de werkgever te storten.
In dat geval zijn de in artikel 43 van de voormelde wet van 10 april 1971 en in artikel 42 van de voormelde geco�rdineerde wetten van 3 juni 1970 bedoelde bijdragen, niet verschuldigd.
De werkgever is verplicht aan de werkman de dagelijkse vergoedingen te storten die betrekking hebben hetzij op de dagen van gewone inactiviteit van de onderneming, hetzij op de dagen waarop de uitvoering van de overeenkomst bij toepassing van artikel 50 of 51 wordt geschorst.
De in het vorige lid bedoelde vergoedingen worden, voor de toepassing van de bepalingen betreffende de sociale zekerheid, met loon gelijkgesteld.
� 3. Het totaal bedrag van het loon en van de dagelijkse vergoedingen, dat aan de door ongeval of ziekte getroffen werkman door de werkgever is verschuldigd bij toepassing van dit artikel, mag het bedrag van het loon niet overschrijden waarop deze werkman normaal aanspraak kan maken voor arbeidsprestaties met betrekking tot een periode van zeven dagen.
� 4. De werkgever kan tegen derden die aansprakelijk zijn voor de in � 1 bedoelde ongeval of ziekte een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
----------
(1)<KB 2018-09-06/13, art. 13, 090; Inwerkingtreding : 01-01-2017>
```

### employment-contracts-act-1978 p-c14a7f48a2970b475137b222 (context by lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4)

```text
Art. 55. <W 1989-12-22/31, art. 241, 019; Inwerkingtreding : 09-01-1990> Zo de werkster buiten de periodes van verlof of van arbeidsonderbreking vastgesteld bij artikel 39 van de arbeidswet van 16 maart 1971 arbeidsongeschikt is ten gevolge van zwangerschap of bevalling, zijn de bepalingen van artikel 52 van toepassing.
```

### employment-contracts-act-1978 p-c9caaca4f9d198e00dbe85e2 (context by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 69.In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming. <KB 1984-12-14/33, art. 3, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50 554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52 836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag 32.200 EUR worden bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 55 193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR<VARIA 2012-10-23/04, art. M, 079; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978 p-41a4f362b8056ac07e725614 (cited by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 70.De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval.
[1 In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden deze dagen van afwezigheid die op grond van artikel 2, 5�, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachtenartikel worden toegekend, vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5�, van het voormelde koninklijk besluit.]1 [3 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin.]3
[2 In afwijking van de voorgaande leden heeft de bediende die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2021-06-27/18, art. 7, 100; Inwerkingtreding : 25-07-2021>
(2)<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>
(3)<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>
```

### employment-contracts-act-1978 p-4d23906ceec946edee0900ec (context by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 71.De bediende die is aangeworven [1 ...]1 voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, heeft recht, in geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte of wegens ongeval ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, op (...) zijn loon voor een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 3, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
De bepalingen van de [3 artikelen 52, � � 1, 6, en 7,]3 en 53 gelden voor dat loon.
----------
(1)<W 2013-12-26/08, art. 42, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2021-06-27/18, art. 8, 100; Inwerkingtreding : 25-07-2021>
(3)<W 2022-03-17/11, art. 7, 102; Inwerkingtreding : 01-01-2022>
```

### unified-status-act-2013-12-26 p-b07e30b8233be9c6a62b4aab (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 61. In artikel 31 van dezelfde wet, gewijzigd bij de wet van 13 juni 1999, worden de volgende wijzigingen aangebracht :
1° de tweede zin van het derde lid van paragraaf 2 wordt opgeheven;
2° tussen de paragrafen 3 en 4 wordt een paragraaf 3/1 ingevoegd, luidende :
" § 3/1. De werknemer die :
- in strijd met paragraaf 2, eerste lid, behoudens overmacht, nalaat zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid of;
- in strijd met paragraaf 2, derde lid, nalaat om het geneeskundig getuigschrift binnen de voorgeschreven termijn voor te leggen of;
- in strijd met paragraaf 3, behoudens wettige reden, zich aan de controle onttrekt,
kan het recht worden ontzegd op het in de artikelen 52, 70, 71 en 112 bedoelde loon voor de dagen van ongeschiktheid die de dag van deze verwittiging, voorlegging of controle voorafgaan.";
3° in paragraaf 3 wordt tussen het eerste en het tweede lid een lid ingevoegd, luidende :
"Een collectieve arbeidsovereenkomst gesloten hetzij in een paritair comité of subcomité, hetzij buiten een paritair orgaan, of het arbeidsreglement kan een dagdeel bepalen van maximum 4 aaneengesloten uren die zich tussen 7 uur en 20 uur bevinden, gedurende hetwelk de werknemer zich in zijn woonplaats of een aan de werkgever meegedeelde verblijfplaats ter beschikking houdt voor een bezoek van een controlearts.".
```

### unified-status-act-2013-12-26 p-39453a5761f30f3617bcca5e (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 62. In artikel 52, § 1, van dezelfde wet, gewijzigd bij de wet van 23 juni 1981 en het koninklijk besluit nr. 465 van 1 oktober 1986, worden het tweede, het derde en het vierde lid opgeheven.
```

### unified-status-act-2013-12-26 p-ad9551d7c9561edf69b8a703 (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 63. In artikel 119.10 van dezelfde wet, ingevoegd bij de wet van 6 december 1996, worden de volgende wijzigingen aangebracht :
1° paragraaf 1 wordt opgeheven;
2° in paragraaf 2 worden de woorden " § 2." opgeheven.
```

### unified-status-act-2013-12-26 p-955b6564183c728412e0fa48 (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 59. In artikel 124 van dezelfde wet, gewijzigd bij de wet van 21 maart 1995, wordt de bepaling onder 9° opgeheven.
```

### unified-status-act-2013-12-26 p-d8c8d363a8c0105844ccae22 (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 60. In artikel 130 van dezelfde wet wordt het vierde lid opgeheven.
HOOFDSTUK 3. - Wijzigingen met het oog op de afschaffing van de carenzdag
Afdeling 1. - Wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### unified-status-act-2013-12-26 p-edf99391c00c44c565054b5d (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 109. Artikel 103, § 1, 3°, van dezelfde wet, gewijzigd bij het koninklijk besluit van 5 november 2002, wordt aangevuld met de woorden ", of op een ontslagcompensatievergoeding bedoeld in artikel 7, § 1, derde lid, zf), van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
HOOFDSTUK 6. - Inwerkingtreding en slotbepalingen
```

### unified-status-act-2013-12-26 p-5c4a9b47f4d1d138bbea1eca (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 110.Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96, dat in werking treedt op een datum bepaald door de Koning.
(NOTA : Inwerkingtreding van art. 96 vastgesteld op 01-01-2016 door KB 2014-04-24/47, art. 6, 1°)
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-65d9b56f6dc2b2be00d7981b (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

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
Dossiernummer : 2013122608
Naar boven
Naar boven
```

### unified-status-act-2013-12-26 p-f5e34955c0e9819572ebb8f1 (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Titel
2013012289
26 DECEMBER 2013. - Wet betreffende de invoering van een eenheidsstatuut tussen arbeiders en bedienden inzake de opzeggingstermijnen en de carenzdag en begeleidende maatregelen(NOTA : Raadpleging van vroegere versies vanaf 31-12-2013 en tekstbijwerking tot 23-11-2023)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 31 december 2013
Nummer: 2013012289
bladzijde: 104147
Dossiernummer: 2013-12-26/08
Inwerkingtreding : 1 januari 2014
Erratum :Publicatie van 4 april 2014, nummer 2014201788, bladzijde 29283 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2011012030 2009021138 2001012802 2005021175 1971062850 1985021108 1981001048 1987012264 1987012597 1996012650 1944122850 1978070303 1969062710
3 gearchiveerde versies
2 uitvoeringbesluiten
```

### unified-status-act-2013-12-26 p-4ef8889d83f31b15ca96d75d (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### employment-contracts-act-1978 p-354bc3dccc765e119321e06d (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 85.
<Opgeheven bij W 2013-12-26/08, art. 53, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-9b3837cb3dd4e79bc1fdbf9c (cited by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 86.� 1. De bepalingen van artikel 65 zijn toepasselijk op de arbeidsovereenkomst voor bedienden.
� 2. Wat de hierna bedoelde ondernemingen en bedienden betreft, kan, in de vormen en onder de voorwaarden vastgesteld in een in de schoot van de Nationale Arbeidsraad afgesloten overeenkomst worden afgeweken van het bepaalde in artikel 65, � 2, vijfde lid, 2� en 3�, alsook van het bepaalde in � 2, negende lid, van hetzelfde artikel, in zoverre daarin voorzien wordt dat het beding geen uitwerking heeft wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1 ofwel na deze periode door de werkgever zonder dringende reden. Deze afwijkingen geven recht op het betalen van een vergoeding door de werkgever tenzij hij aan de effectieve toepassing van het concurrentiebeding verzaakt.
De ondernemingen waarop dit afwijkingsbeding kan worden toegepast zijn die welke beantwoorden aan een van de twee of aan de twee navolgende voorwaarden :
a) een internationaal activiteitsveld hebben of belangrijke economische, technische of financi�le belangen hebben op de internationale markten;
b) over een eigen dienst voor onderzoek beschikken.
In deze ondernemingen kan het afwijkingsbeding worden toegepast op de bedienden die zijn tewerkgesteld aan werken die hen rechtstreeks of onrechtstreeks in staat stellen kennis te verkrijgen van praktijken die eigen zijn aan de onderneming en waarvan het benutten, buiten de onderneming, voor deze laatste nadelig kan zijn.
----------
(1)<W 2013-12-26/08, art. 19, 080; Inwerkingtreding : 01-01-2014>
Afdeling 2.
<Opgeheven bij W 2013-12-26/08, art. 54, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-df73f9204aecc11cc2c469bc (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 86/1.
<Opgeheven bij W 2013-12-26/08, art. 54, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-fa025020104bb5b9697c95c4 (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.418 EUR en op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.912 EUR en 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 27.597 EUR en 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : de bedragen van 16.100 EUR en van 32.200 EUR worden bij indexering gebracht op 28.093 EUR en op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 28.580 EUR en 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 29.729 EUR en 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.327 EUR en 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.535 EUR en 61.071 EUR)<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 31.467 EUR en 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.254 EUR en 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.886 EUR en 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.203 EUR en 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.221 EUR en 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
Bij blijvend meningsverschil tussen de werkgever en de representatieve werknemersorganisaties, kan de meest gerede partij het advies inwinnen van de commissie van goede diensten, opgericht bij de collectieve arbeidsovereenkomst van 12 februari 1970 betreffende het afwijkingsbeding van niet-mededinging.
Wanneer het jaarloon ((32 200) EUR) overschrijdt, kan het concurrentiebeding rechtsgeldig in de arbeidsovereenkomsten worden ingeschreven, behalve voor de categorie�n van functies of voor de functies die bij een in paritair comit� of paritair subcomit� gesloten collectieve arbeidsovereenkomst zijn uitgesloten. Bij ontstentenis van bij vorengenoemde paritaire organen gesloten overeenkomst en na mislukking van de verzoeningsprocedure, kunnen deze categorie�n van functies of deze functies worden vastgesteld op ondernemingsniveau volgens de in � 2, tweede en derde lid, van onderhavig artikel bepaalde procedure. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50.554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
```

### employment-contracts-act-1978 p-e7e3fe1de06796c2fbc7a4c4 (cited by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
De geldigheid van elk concurrentiebeding is bovendien ondergeschikt aan de navolgende voorwaarden :
1� het moet betrekking hebben op soortgelijke activiteiten;
2� het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen, gelet op de aard van de onderneming en haar actieradius. Het mag niet verder reiken dan 's lands grondgebied;
3� het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen;
4� het moet voorzien in de betaling van een enige en forfaitaire compensatoire vergoeding door de werkgever, tenzij hij binnen een termijn van vijftien dagen te rekenen vanaf het ogenblik van de stopzetting van de overeenkomst afziet van de werkelijke toepassing van het concurrentiebeding.
Het minimumbedrag van die vergoeding is gelijk aan de helft van het brutoloon van de werkman dat overeenstemt met de toepassingsduur van het beding. De basis van dat bedrag wordt gevormd door het brutoloon dat de werkman heeft ontvangen gedurende de maand voorafgaand aan de dag waarop de dienstbetrekking een einde heeft genomen.
Voor de werklieden met een geheel of gedeeltelijk veranderlijk loon wordt dat bedrag voor het veranderlijke gedeelte berekend op het gemiddelde brutoloon van de twaalf maanden die de dag van de be�indiging van de overeenkomst voorafgaan.
Het beding moet, op straffe van nietigheid, worden vastgelegd in een geschrift dat de toepassingsmodaliteiten van de hierboven opgesomde voorwaarden bepaalt. De paritaire comit�s of de paritaire subcomit�s kunnen deze modaliteiten nader bepalen in het licht van de voorwaarden die eigen zijn aan hun bedrijfstak.
Het beding dat aan de bepalingen van onderhavig artikel voldoet, heeft geen uitwerking wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, ofwel na deze periode door de werkgever zonder dringende reden of door de werkman om dringende reden.
Indien de werkman het concurrentiebeding overtreedt, is hij ertoe gehouden aan de werkgever het bedrag terug te storten dat deze laatste ter toepassing van het in � 2, vijfde lid, 4�, van onderhavig artikel neergelegde beginsel heeft uitgekeerd en hij zal hem daarenboven een gelijkwaardig bedrag moeten betalen. Op verzoek van de werkman kan de rechter evenwel het bedrag van de conventioneel vastgestelde vergoeding verminderen, inzonderheid rekening houdend met de veroorzaakte schade en met de werkelijke duur van de periode tijdens welke het beding werd nagekomen. De rechter kan eveneens, op verzoek van de werkgever een hogere schadeloosstelling toewijzen, onder de verplichting het bewijs te leveren van het bestaan en de omvang van de schade.
```

### employment-contracts-act-1978 p-6bf5409d86120884f90aaa59 (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
----------
(1)<W 2013-12-26/08, art. 18, 080; Inwerkingtreding : 01-01-2014>
Afdeling 2.
<Opgeheven bij W 2013-12-26/08, art. 40, 080; Inwerkingtreding : 01-01-2014>
```

