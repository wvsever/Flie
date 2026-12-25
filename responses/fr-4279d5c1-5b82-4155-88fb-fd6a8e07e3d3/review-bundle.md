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
  "seconds": 16.4,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.1,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 }
]
```

## lk-6636e60a-bca3-4f81-85aa-b3cb84769c65

- inputSha256: `9ef317aeeed2122dae67b332ffae9fb882a9b06d1e967e849a22414cfe752405`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e114546b40af6dafc01fc0d3 (context), flemish-vlarebo-2007/p-0bb9f624e3c974ca2b55b4a9 (cited), flemish-vlarebo-2007/p-19ec668b8dd7e3f32ed9153f (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6636e60a-bca3-4f81-85aa-b3cb84769c65","kind":"reference","title":"VLAREBO Annex I: historical rubric 41.11. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-0bb9f624e3c974ca2b55b4a9","versionId":"1356683","versionStart":"2019-04-01","quote":"41.11."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0bb9f624e3c974ca2b55b4a9","versionId":"1356683","versionStart":"2019-04-01","quote":"Installaties voor het produceren en bewerken van celstof met een productiecapaciteit van 100 ton per dag en meer."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0bb9f624e3c974ca2b55b4a9","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."}],"actor":{"text":"Installation matching archived rubric 41.11.: Installaties voor het produceren en bewerken van celstof met een productiecapaciteit van 100 ton per dag en meer.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 34, row 29 (global row 751); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e4"],"note":"Start of the archived Codex Vlaanderen version of VLAREBO annex I (list of risk installations whose operation began before 1 June 2015) from which the row, the introduction and the legend are quoted. The amending decree is not archived, and an earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-66b58ede-028d-4f73-80d3-f6ea49670b96

- inputSha256: `0d98973ff3484177b6c9702867ec070dd941e16c5483ceffd3a34aabfd9cb73c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-32ba42aa64b608b83f034967 (context), flemish-vlarebo-2007/p-2f3124f1879c60ae1267fec2 (cited), flemish-vlarebo-2007/p-618023694cc81bc9241cc283 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66b58ede-028d-4f73-80d3-f6ea49670b96","kind":"reference","title":"VLAREBO Annex I: historical rubric 36.2. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2f3124f1879c60ae1267fec2","versionId":"1356683","versionStart":"2019-04-01","quote":"36.2."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-2f3124f1879c60ae1267fec2","versionId":"1356683","versionStart":"2019-04-01","quote":"Bandenfabrieken"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-2f3124f1879c60ae1267fec2","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."}],"actor":{"text":"Installation matching archived rubric 36.2.: Bandenfabrieken","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 31, row 2 (global row 709); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e4"],"note":"Start of the archived Codex Vlaanderen version of VLAREBO annex I (list of risk installations whose operation began before 1 June 2015) from which the row, the introduction and the legend are quoted. The amending decree is not archived, and an earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b

- inputSha256: `4246abff7f17b10e5f5862f34bf82d34f63f908646b4f30c5e90b06a1411cf4a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-bebc3d888a9c61ad817d7a90 (context), flemish-vlarebo-2007/p-fe1280d007e83e5ce2779b9e (cited), flemish-vlarebo-2007/p-cf622d7d058916cb5ee273a9 (cited), flemish-vlarebo-2007/p-bebb0078352e4f28b8f4d039 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b","kind":"reference","title":"VLAREBO Annex I: historical rubric 5.1. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fe1280d007e83e5ce2779b9e","versionId":"1356683","versionStart":"2019-04-01","quote":"5.1."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-fe1280d007e83e5ce2779b9e","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichtingen voor het bereiden of het formuleren van pesticiden, andere dan die, vermeld in rubriek 5.4"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-cf622d7d058916cb5ee273a9","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."}],"actor":{"text":"Installation matching archived rubric 5.1.: Inrichtingen voor het bereiden of het formuleren van pesticiden, andere dan die, vermeld in rubriek 5.4","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 6, row 1 (global row 206); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of VLAREBO annex I (list of risk installations whose operation began before 1 June 2015) from which the row, the introduction and the legend are quoted. The amending decree is not archived, and an earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6d247d70-5872-4de5-958e-22991fd638b1

- inputSha256: `952ab37c4a48d499693c520131c68fe8834b095289a8f17507fc03e7c83a71e0`
- dependencyDigests: `{}`
- passages: contractor-recognition-act-1991/p-92598d9f750e21c66ac1dd3e (context), contractor-recognition-act-1991/p-8de2139ba5a4db14f4cfe70c (cited), contractor-recognition-act-1991/p-02c2829138fa8c110a85be7c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d247d70-5872-4de5-958e-22991fd638b1","kind":"reference","title":"Contractor recognition, Act of 20 March 1991 art. 10, second paragraph: provisional recognition is valid for twenty months and may be renewed twice at the contractor's request, each time for twenty months","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"contractor-recognition-act-1991","passageId":"p-8de2139ba5a4db14f4cfe70c","quote":"De voorlopige erkenning is twintig maanden geldig. Ze kan op verzoek van de betrokkene tweemaal worden verlengd, telkens met een zelfde termijn van twintig maanden."},{"id":"e3","sourceId":"contractor-recognition-act-1991","passageId":"p-8de2139ba5a4db14f4cfe70c","quote":"<W 1994-09-19/38, art. , 003; Inwerkingtreding : 01-01-1994>"}],"actor":{"text":"A contractor holding provisional recognition, and the granting Regional Government.","evidenceIds":["e1"]},"action":{"text":"Provisional recognition is valid for twenty months; at the request of the person concerned it may be renewed twice, each time for a further twenty months.","evidenceIds":["e1"]},"timing":[{"text":"Twenty months, renewable twice by twenty months (at most sixty months in total, by arithmetic).","evidenceIds":["e1"]}],"quantities":[{"text":"Validity 20 months; at most two renewals of 20 months each.","evidenceIds":["e1"]}],"limitations":["Split in LR5 from lk-425a87be-a8ac-4ccd-9a59-175121c07f55; passages p-dcc9521eb663f0e4faabe453 (RD art. 14) and p-8de2139ba5a4db14f4cfe70c (Act art. 10), with Act arts. 1-3 (p-c1b6153e46a241644a87528f, p-a571be4ebc1a08e312fe59a7, p-74dae1394d56495c60025c54) as scope context.","Source: royal decree of 26 September 1991 laying down implementing measures of the Act of 20 March 1991 on the recognition of contractors of works, archived Justel consolidated Dutch text (text updated to 26 April 2024; in force 1 November 1991); art. 14 carries no amendment marker. The archived HTML renders legacy-encoded characters as U+FFFD; quotes stop before them. Amendments after 26 April 2024 were not verified.","Source: Act of 20 March 1991 on the recognition of contractors of works, archived Justel consolidated Dutch text (text updated to 6 October 2017; 'Inwerkingtreding : 1 november 1991'). The archived HTML renders legacy-encoded characters (§, °, é) as U+FFFD; quotes avoid them. Amendments after 6 October 2017 were not verified.","The deadline for renewal requests and the effect of a late request are in RD art. 14 § 6 (separate successor).","Competent authority: Act art. 10 (as amended in 1994) names 'de Gewestregering', defined in Act art. 1, 3° by the contractor's domicile or registered office, its main establishment, or a region of its choice for a foreign contractor without establishment; the royal decree still names 'the Minister' (art. 14 § 3) and Act art. 1, 1° the federal Minister. Regional implementing rules (Flemish, Walloon, Brussels) were not archived or verified, so which authority and procedure apply in each region today is unknown.","Scope: under Act art. 3, recognition (or proof of meeting its conditions) is required only to perform the public works contracts and concessions of Act art. 2 whose estimated value exceeds an amount set by royal decree (that amount was not read and stays unknown). Negative scenario: a contractor doing only private works that are not subsidised or financed within Act art. 2, 4° needs no recognition under this Act. Nothing in art. 10 or art. 14 obliges a contractor to apply for provisional recognition.","For Flie: recognition (erkenning) is a status of the company, not of a worker. At most Flie could store the company's recognition certificate (number, categories, classes, dates) as the administrator's own record and remind the office before expiry; Flie never decides whether a contract needs recognition.","LR5 improvement 2026-12-16: split from the compound record lk-425a87be-a8ac-4ccd-9a59-175121c07f55 after two blind Opus initial reviews (run-lr5-opus-w12-5985-a and -b, package lp-59850a9bfec060d375866b53) found it bundled independently amendable rules and typed a permission as an obligation; this record states the validity and renewals of provisional recognition (Act art. 10, second paragraph) only. Provisional recognition is a possibility the contractor may use ('kan verkregen worden'), not a duty. Quotations re-checked against the archived texts; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-425a87be-a8ac-4ccd-9a59-175121c07f55","evidenceIds":["e1"],"note":"Atomic successor: the validity and renewals of provisional recognition (Act art. 10, second paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1994-01-01","evidenceIds":["e3"],"note":"The record names the Regional Government as the granting authority. The amendment marker in art. 10, first paragraph, gives 1 January 1994 as the start of that wording. The twenty-month term in the second paragraph carries no marker of its own and may date from 1 November 1991, when the Act entered into force."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000003

- inputSha256: `6b771e2ad339a469ced4bd8113a2b31facba4dedf6a6072a12f2d3d3c301bfa2`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-173acca20b88f796baccbcc9 (context), flemish-vlarebo-2007/p-9aff58caeb21fa7f9a20e3b5 (cited), flemish-vlarebo-2007/p-b2f2d146a4f31e42005d325c (context), flemish-vlarebo-2007/p-c5b42a6464c57174be2f1e1a (context), flemish-vlarebo-2007/p-3f004aeb39bfb58c61f35c55 (cited), flemish-vlarebo-2007/p-0630d709cc90f4b2dcd70c12 (context), flemish-vlarebo-2007/p-c34d266a7e5381b38b2e41d3 (context), flemish-vlarebo-2007/p-92db4e3b25536d257e3fc1bf (cited), flemish-vlarebo-2007/p-99e973e7180e48e80a4900cf (context), flemish-vlarebo-2007/p-366465094661da4f7f0ee603 (context), flemish-vlarebo-2007/p-7e9f1b78f2384d2661ac935a (cited), flemish-vlarebo-2007/p-375d342eac61bc2b67b183df (context), flemish-vlarebo-2007/p-fb88e9b70b7dcae07a2b9cdb (context), flemish-vlarebo-2007/p-0487c96fb04a101414e9eba5 (cited), flemish-vlarebo-2007/p-9581318fe12441d83273fc80 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-vlarebo-2007/p-5cade6f85b76336e5eb0d9e0 (context), flemish-vlarebo-2007/p-7070783f5b21753df632941f (cited), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000003","kind":"definition","title":"VLAREBO Annex I legend O, for risk installations whose operation began before 1 June 2015 and that art. 21 does not exclude: orienting soil investigation at transfer, closure and bankruptcy","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-9aff58caeb21fa7f9a20e3b5","versionId":"1540185","versionStart":"2014-10-04","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3f004aeb39bfb58c61f35c55","versionId":"1540322","versionStart":"2014-10-04","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-92db4e3b25536d257e3fc1bf","versionId":"1540340","versionStart":"2014-10-04","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-7e9f1b78f2384d2661ac935a","versionId":"1540440","versionStart":"2016-02-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e16","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e17","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;\n2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.\nIn de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :\na) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;\nb) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;\n2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;\n3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;\n4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.\nHet nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet."},{"id":"e20","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:"},{"id":"e21","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;"},{"id":"e22","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond."},{"id":"e23","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;"},{"id":"e24","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"c) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e25","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:"}],"actor":{"text":"The operator (exploitant) of a risk installation marked O in the 'Categorie' column of VLAREBO Annex I, and the transferor of risk land on which it is or was located.","evidenceIds":["e1","e2","e3","e4","e5","e18","e6"]},"action":{"text":"Under the Annex I legend, an orienting soil investigation is required, in accordance with the Soil Decree and VLAREBO, at transfer, closure and bankruptcy.","evidenceIds":["e1","e2","e3","e4","e5","e18"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk installations whose operation (exploitatie) began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version from 12 February 2024; Annex I heading, version from 1 April 2019).","evidenceIds":["e6","e7"]},{"text":"For risk installations whose operation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (art. 21, first paragraph, 2°), not Annex I; that column was not read, so this record states nothing about such installations (UNKNOWN).","evidenceIds":["e8"]},{"text":"The rubric number is only indicative and refers to the VLAREM I annex 1 classification list as in force on 31 May 2015; a later change of that list does not affect the operator's and transferor's obligations under the Soil Decree or VLAREBO (Annex I footnote (1)).","evidenceIds":["e14"]}],"exceptions":[{"text":"Not regarded as risk installations for the Soil Decree and VLAREBO (art. 21, second paragraph): installations closed before 11 February 1946.","evidenceIds":["e9"]},{"text":"Not regarded as risk installations (art. 21, second paragraph): temporary installations and activities of DABM art. 5.1.1, 11° (installations and activities designated by the Flemish Government, used on a temporary basis for at most one year when linked to a construction site (bouwwerf) or at most three months otherwise, whose operation has no lasting effects on people and the environment), and mobile or movable installations or activities of DABM art. 5.1.1, 10° (designated by the Flemish Government, deployable at different locations by their nature). Which installations the Flemish Government has designated was not read (UNKNOWN).","evidenceIds":["e10","e11","e16","e17"]},{"text":"Not regarded as risk installations (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and installations within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e12","e13"]},{"text":"The explanations, remarks and exceptions in the corresponding rubric of VLAREM I annex 1 as in force on 31 May 2015 apply correspondingly (Annex I footnote (4)); that historical text is not archived and was not read (UNKNOWN).","evidenceIds":["e15"]},{"text":"Art. 64 § 1 (version from 23 January 2025): for a transfer of risk land under Soil Decree arts. 29, 30 and 102, no new orienting investigation is needed if no risk installation was present since signature of the most recent report, or if one was present and that signature is less than one year before the transfer; a new investigation is nevertheless required for a spatial mismatch (unless the land lies wholly within the investigated land or consists of investigated land plus land without a past or present risk installation), a changed destination type with a lower remediation standard, a damage event since signature, or an earlier art. 21, first paragraph, 3° installation unless the investigation dates after 12 February 2024. Full record: lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad.","evidenceIds":["e19"]}],"timing":[{"text":"Transfer, closure and bankruptcy (Annex I legend O).","evidenceIds":["e1","e2","e3","e4","e5","e18"]},{"text":"Separately, Soil Decree art. 31 (version from 12 February 2018) imposes a one-time orienting investigation on risk land on which, according to the land information register, no orienting investigation has yet been carried out: where category-O installations whose operation began before 29 October 1995 are still operated, the operator must have it carried out and the report filed with OVAM before 31 January 2027 (§ 1, 1°; § 2, 1°); where Annex 1 installations whose operation began before 29 October 1995 were operated, the owner bears the duty, for land with only category-O installations also before 31 January 2027 (§ 1, 2°; § 2, 2°, c). The owner is exempt if OVAM finds the cumulative conditions of § 3 met. Operator duty in full: lk-68560b7a-ee04-474c-8c26-c877d10d2a05.","evidenceIds":["e20","e21","e22","e23","e24","e25"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Repeated legend consolidated across five packages; not a classification of a particular business. The legend wording is identical in consolidated Annex I version 1356683 (from 1 April 2019). Category letters in column 8 of the current classification list (including A* and B*) are defined outside Annex I and are not covered.","A later version of Soil Decree art. 31 is archived with the placeholder start date 3000-01-01 (version 1429116); its commencement is unknown and it is not stated here as in force.","LR5 improvement 2026-12-16: the record presented the O legend without its scope and without the one-time art. 31 duty that refers to code letter O. Added from archived binding text: the Annex I heading and art. 21, first paragraph, 1° (operation begun before 1 June 2015) and 2° (column 8, not read), the art. 21, second paragraph, exclusions with the DABM art. 5.1.1, 10° and 11° definitions, Annex I footnotes (1) and (4), the art. 64 § 1 transfer exemption, and Soil Decree art. 31 §§ 1-3 (version 1329949, in force from 12 February 2018; deadline 31 January 2027 still running on 2026-12-16), with links to the records that state those rules in full."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e16"],"note":"Latest start among the quoted parts: art. 5.1.1 of the Flemish decree of 5 April 1995 on environmental policy, which defines the excluded temporary and mobile installations, is archived in the version from 3 November 2026. The quoted parts of VLAREBO start earlier (annex I at the latest on 1 April 2019, art. 21 on 12 February 2024, art. 64 on 23 January 2025), so the classification itself probably applied earlier. Art. 31 of the Soil Decree is archived from 12 February 2018; its one-time duty for category O must be met before 31 January 2027, which does not end the rule of the legend."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000006

- inputSha256: `cf3d9751264de1b4463b35f8f380581b476c4462239ebb47747f654e9e4e0a34`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-0d4e61040bc680532b01e772 (context), flemish-vlarebo-2007/p-fb88e9b70b7dcae07a2b9cdb (cited), flemish-vlarebo-2007/p-0487c96fb04a101414e9eba5 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000006","kind":"threshold","title":"VLAREBO Annex I, historical rubric 61.2, 2°, for risk installations whose operation began before 1 June 2015 and that art. 21 does not exclude: an intermediate storage site for excavated soil that meets a use under VLAREBO, with a capacity above 10,000 m³, is category O","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fb88e9b70b7dcae07a2b9cdb","versionId":"1540448","versionStart":"2016-02-01","quote":"61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO\n2° met een capaciteit van meer dan 10.000 m3 O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e12","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e13","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."}],"actor":{"text":"The operator (exploitant) of an intermediate storage site (tussentijdse opslagplaats) for excavated soil that meets a use in accordance with VLAREBO, described by historical rubric 61.2, 2° of VLAREBO Annex I, and the transferor of risk land on which it is or was located.","evidenceIds":["e1","e2","e10"]},"action":{"text":"Annex I assigns category O: under the Annex I legend an orienting soil investigation is required, in accordance with the Soil Decree and VLAREBO, at transfer, closure and bankruptcy.","evidenceIds":["e1","e14"]},"conditions":[{"text":"The stored excavated soil meets a use in accordance with VLAREBO.","evidenceIds":["e1"]},{"text":"Annex I (column 'Categorie') is the list of risk installations whose operation (exploitatie) began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version from 12 February 2024; Annex I heading, version from 1 April 2019).","evidenceIds":["e2","e3"]},{"text":"For risk installations whose operation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (art. 21, first paragraph, 2°), not Annex I; that column was not read, so this record states nothing about such installations (UNKNOWN).","evidenceIds":["e4"]},{"text":"The rubric number is only indicative and refers to the VLAREM I annex 1 classification list as in force on 31 May 2015; a later change of that list does not affect the operator's and transferor's obligations under the Soil Decree or VLAREBO (Annex I footnote (1)).","evidenceIds":["e10"]}],"exceptions":[{"text":"Not regarded as risk installations for the Soil Decree and VLAREBO (art. 21, second paragraph): installations closed before 11 February 1946.","evidenceIds":["e5"]},{"text":"Not regarded as risk installations (art. 21, second paragraph): temporary installations and activities of DABM art. 5.1.1, 11° (installations and activities designated by the Flemish Government, used on a temporary basis for at most one year when linked to a construction site (bouwwerf) or at most three months otherwise, whose operation has no lasting effects on people and the environment), and mobile or movable installations or activities of DABM art. 5.1.1, 10° (designated by the Flemish Government, deployable at different locations by their nature). Which installations the Flemish Government has designated was not read (UNKNOWN).","evidenceIds":["e6","e7","e12","e13"]},{"text":"Not regarded as risk installations (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and installations within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e8","e9"]},{"text":"The explanations, remarks and exceptions in the corresponding rubric of VLAREM I annex 1 as in force on 31 May 2015 apply correspondingly (Annex I footnote (4)); that historical text is not archived and was not read (UNKNOWN).","evidenceIds":["e11"]}],"timing":[{"text":"Orienting soil investigation at transfer, closure and bankruptcy (Annex I legend O); no periodic investigation under the legend.","evidenceIds":["e14"]}],"quantities":[{"text":"Capacity strictly greater than 10,000 m³.","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The capacity threshold concerns the storage installation (strictly more than 10,000 m³), not an excavation volume or a universal site threshold.","The Annex I category does not by itself fix an actual investigation due date or decide whether a transfer needs a new investigation; see VLAREBO arts. 61-62 (periodic schedules; records lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a and lk-7f3e39cc-e918-4491-a7e2-f38299378b16), art. 64 (transfer exemptions; lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad) and the Soil Decree.","'Tussentijdse opslagplaats' (intermediate storage site) is the rubric's term; it is not the same as the 'temporary installations and activities' that art. 21 excludes, which depend on the DABM art. 5.1.1, 11° definition and a Flemish Government designation (not read). Whether the 31 May 2015 VLAREM I rubric 61 described these as permanent installations operated for more than one year, as an external reading of the OVAM historical list suggests, is unverified (text not archived). The current VLAREM II rubric 61.2 (version from 3 November 2026, record lk-9ffdf5b3-62d5-40f0-901c-02e4a0e7cce2) uses that description, but it is not the historical text footnote (4) refers to.","Separately, Soil Decree art. 31 imposes a one-time orienting investigation, report before 31 January 2027, for risk land with category-O installations operated since before 29 October 1995 and no orienting investigation in the land information register (records lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and lk-7016b71a-2f4a-42a2-af92-000000000003).","LR5 improvement 2026-12-16: the record stated row 61.2, 2° and category O without the art. 21 scope and called the installation a 'temporary storage site'. Added from archived binding text: the Annex I heading and art. 21, first paragraph, 1° (operation begun before 1 June 2015), the column-8 route for later installations (not read), the art. 21, second paragraph, exclusions with the DABM art. 5.1.1, 10° and 11° definitions (version from 3 November 2026), Annex I footnotes (1) and (4) and the legend O from consolidated Annex I version 1356683 (from 1 April 2019; row 61.2, 2° = O confirmed there). Replaced 'temporary' with 'intermediate' and removed the instruction to verify against the current classification list, which footnote (1) makes irrelevant for Annex I rows."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e12"],"note":"Latest start among the quoted parts: art. 5.1.1 of the Flemish decree of 5 April 1995 on environmental policy, which defines the excluded temporary and mobile installations, is archived in the version from 3 November 2026. The quoted parts of VLAREBO start earlier (annex I at the latest on 1 April 2019, art. 21 on 12 February 2024), so the classification itself probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000094

- inputSha256: `ccacabf0b6a20986ff066ae99fcf4d8e9b56af0e200e9f2f7ad8f3461c3116ac`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-173acca20b88f796baccbcc9 (context), flemish-vlarebo-2007/p-9aff58caeb21fa7f9a20e3b5 (cited), flemish-vlarebo-2007/p-b2f2d146a4f31e42005d325c (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000094","kind":"threshold","title":"VLAREBO Annex I, historical rubric 1.2, for risk installations whose operation began before 1 June 2015 and that art. 21 does not exclude: storage of natural pitch, tar, asphalt, pitch and similar substances above 5,000 kg is category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-9aff58caeb21fa7f9a20e3b5","versionId":"1540185","versionStart":"2014-10-04","quote":"1.2. Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e12","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e13","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg"}],"actor":{"text":"The operator (exploitant) of a storage site for natural pitch (aardpek), tar, asphalt, pitch and similar substances described by historical rubric 1.2 of VLAREBO Annex I, and the transferor of risk land on which it is or was located.","evidenceIds":["e1","e2","e10"]},"action":{"text":"Annex I assigns category A: under the Annex I legend an orienting soil investigation is required, in accordance with the Soil Decree and VLAREBO, at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e14","e15"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk installations whose operation (exploitatie) began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version from 12 February 2024; Annex I heading, version from 1 April 2019).","evidenceIds":["e2","e3"]},{"text":"For risk installations whose operation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (art. 21, first paragraph, 2°), not Annex I; that column was not read, so this record states nothing about such installations (UNKNOWN).","evidenceIds":["e4"]},{"text":"The rubric number is only indicative and refers to the VLAREM I annex 1 classification list as in force on 31 May 2015; a later change of that list does not affect the operator's and transferor's obligations under the Soil Decree or VLAREBO (Annex I footnote (1)).","evidenceIds":["e10"]}],"exceptions":[{"text":"Not regarded as risk installations for the Soil Decree and VLAREBO (art. 21, second paragraph): installations closed before 11 February 1946.","evidenceIds":["e5"]},{"text":"Not regarded as risk installations (art. 21, second paragraph): temporary installations and activities of DABM art. 5.1.1, 11° (installations and activities designated by the Flemish Government, used on a temporary basis for at most one year when linked to a construction site (bouwwerf) or at most three months otherwise, whose operation has no lasting effects on people and the environment), and mobile or movable installations or activities of DABM art. 5.1.1, 10° (designated by the Flemish Government, deployable at different locations by their nature). Which installations the Flemish Government has designated was not read (UNKNOWN).","evidenceIds":["e6","e7","e12","e13"]},{"text":"Not regarded as risk installations (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and installations within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e8","e9"]},{"text":"The explanations, remarks and exceptions in the corresponding rubric of VLAREM I annex 1 as in force on 31 May 2015 apply correspondingly (Annex I footnote (4)); that historical text is not archived and was not read (UNKNOWN).","evidenceIds":["e11"]}],"timing":[{"text":"Orienting soil investigation at transfer, closure and bankruptcy, and every twenty years (Annex I legend A).","evidenceIds":["e14"]}],"quantities":[{"text":"More than 5,000 kg.","evidenceIds":["e1","e15"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","The Annex I category does not by itself fix an actual investigation due date or decide whether a transfer needs a new investigation; see VLAREBO arts. 61-62 (periodic schedules; records lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a and lk-7f3e39cc-e918-4491-a7e2-f38299378b16), art. 64 (transfer exemptions; lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad) and the Soil Decree.","The former duplicate record lk-41a60194-8155-41d2-a18a-cf3f41714895 (same Annex I row, rubric 1.2, category A) is merged into this record (MERGED_FROM) and kept as history only.","An OVAM historical classification list (guidance, not binding law) indicates that historical VLAREM I rubric 1.2 excluded temporary storage on a construction site; that is unverified until the 31 May 2015 VLAREM I text is archived. The binding art. 21 exclusion of temporary installations applies independently.","LR5 improvement 2026-12-16: the record stated row 1.2 and category A without the art. 21 scope. Added from archived binding text: the Annex I heading and art. 21, first paragraph, 1° (operation begun before 1 June 2015), the column-8 route for later installations (not read), the art. 21, second paragraph, exclusions with the DABM art. 5.1.1, 10° and 11° definitions (version from 3 November 2026), Annex I footnotes (1) and (4) and the legend A from consolidated Annex I version 1356683 (from 1 April 2019, no later version archived). Removed the instruction to verify against the current classification list, which footnote (1) makes irrelevant for Annex I rows. Fixed the same way as twin records lk-7016b71a-2f4a-42a2-af92-000000000108 and lk-41a60194-8155-41d2-a18a-cf3f41714895.","A mass above 5,000 kg does not by itself establish category A: the installation must also fall within the rubric description, the art. 21 scope and none of the art. 21 exclusions, and the unarchived historical VLAREM I rubric remarks (footnote (4)) may limit it.","LR5 improvement 2026-12-16: both blind FINAL reviews run-lr5-opus-w18-g1-fa and -fb found that lk-41a60194-8155-41d2-a18a-cf3f41714895 duplicated this record. The row (rubric 1.2, category A) was checked in the Codex fragment cited as e1 and in the consolidated Annex I version 1356683 (from 1 April 2019, no later version archived): same wording and category. lk-41a60194-8155-41d2-a18a-cf3f41714895 is merged into this record (MERGED_FROM); carried over from it the citation of the row description in the consolidated Annex I version 1356683 (e15) and the caution that the mass threshold alone does not establish category A. Its scope, exclusions and footnotes were already stated here."],"relationships":[{"type":"MERGED_FROM","target":"lk-41a60194-8155-41d2-a18a-cf3f41714895","evidenceIds":["e1","e15"],"note":"lk-41a60194-8155-41d2-a18a-cf3f41714895 stated the same VLAREBO Annex I row (rubric 1.2, category A) from the consolidated Annex I version 1356683; same wording and category as the fragment cited here. Merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e12"],"note":"Latest start among the quoted parts: art. 5.1.1 of the Flemish decree of 5 April 1995 on environmental policy, which defines the excluded temporary and mobile installations, is archived in the version from 3 November 2026. The quoted parts of VLAREBO start earlier (annex I at the latest on 1 April 2019, art. 21 on 12 February 2024), so the classification itself probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000095

- inputSha256: `ee0d19ff457eb1b8e2ec697c356e2045be3fedc4a778ada8fec0f8b4ec32083e`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-fde99cdc8520bd4f2b384fa7 (context), flemish-vlarebo-2007/p-ee7ff1a03f81626150843c72 (cited), flemish-vlarebo-2007/p-1174c405435ddec8c976fdad (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-vlarebo-2007/p-ee374e41aeb1d57d6b01e3dd (context), flemish-vlarebo-2007/p-cc72a99eed87cdff45e18dbf (cited), flemish-vlarebo-2007/p-1037ae73c3a5d681021b8b00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000095","kind":"threshold","title":"VLAREBO Annex I, historical rubric 6.3, for risk installations whose operation began before 1 June 2015 and that art. 21 does not exclude: above-ground storage of fossil fuels with an area of 25 ha or more is category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ee7ff1a03f81626150843c72","versionId":"1540296","versionStart":"2014-10-04","quote":"6.3. Bovengrondse opslag van fossiele brandstoffen met een oppervlakte van 25 ha of meer. B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e12","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e13","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-cc72a99eed87cdff45e18dbf","versionId":"1356683","versionStart":"2019-04-01","quote":"Bovengrondse opslag van fossiele brandstoffen met een oppervlakte van 25 ha of meer."}],"actor":{"text":"The operator (exploitant) of an above-ground fossil fuel storage described by historical rubric 6.3 of VLAREBO Annex I, and the transferor of risk land on which it is or was located.","evidenceIds":["e1","e2","e10"]},"action":{"text":"Annex I assigns category B: under the Annex I legend an orienting investigation is required, in accordance with the Soil Decree and VLAREBO, at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e14","e15"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk installations whose operation (exploitatie) began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version from 12 February 2024; Annex I heading, version from 1 April 2019).","evidenceIds":["e2","e3"]},{"text":"For risk installations whose operation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (art. 21, first paragraph, 2°), not Annex I; that column was not read, so this record states nothing about such installations (UNKNOWN).","evidenceIds":["e4"]},{"text":"The rubric number is only indicative and refers to the VLAREM I annex 1 classification list as in force on 31 May 2015; a later change of that list does not affect the operator's and transferor's obligations under the Soil Decree or VLAREBO (Annex I footnote (1)).","evidenceIds":["e10"]}],"exceptions":[{"text":"Not regarded as risk installations for the Soil Decree and VLAREBO (art. 21, second paragraph): installations closed before 11 February 1946.","evidenceIds":["e5"]},{"text":"Not regarded as risk installations (art. 21, second paragraph): temporary installations and activities of DABM art. 5.1.1, 11° (installations and activities designated by the Flemish Government, used on a temporary basis for at most one year when linked to a construction site (bouwwerf) or at most three months otherwise, whose operation has no lasting effects on people and the environment), and mobile or movable installations or activities of DABM art. 5.1.1, 10° (designated by the Flemish Government, deployable at different locations by their nature). Which installations the Flemish Government has designated was not read (UNKNOWN).","evidenceIds":["e6","e7","e12","e13"]},{"text":"Not regarded as risk installations (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and installations within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e8","e9"]},{"text":"The explanations, remarks and exceptions in the corresponding rubric of VLAREM I annex 1 as in force on 31 May 2015 apply correspondingly (Annex I footnote (4)); that historical text is not archived and was not read (UNKNOWN).","evidenceIds":["e11"]}],"timing":[{"text":"Orienting investigation at transfer, closure and bankruptcy, and every ten years (Annex I legend B).","evidenceIds":["e14"]}],"quantities":[{"text":"Storage area of at least 25 ha ('25 ha of meer'); the row is defined by area, not by tank volume or quantity stored.","evidenceIds":["e1","e15"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","The Annex I category does not by itself fix an actual investigation due date or decide whether a transfer needs a new investigation; see VLAREBO arts. 61-62 (periodic schedules; records lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a and lk-7f3e39cc-e918-4491-a7e2-f38299378b16), art. 64 (transfer exemptions; lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad) and the Soil Decree.","The former duplicate record lk-c999e9f0-88bc-4cd3-9539-5a1beab968ae (same Annex I row, rubric 6.3, category B) is merged into this record (MERGED_FROM) and kept as history only.","Whether historical VLAREM I rubric 6.3 contained remarks on overlap with other rubrics (such as 1 and 6.2), as an external reading of the OVAM historical list suggests, is unverified (text of 31 May 2015 not archived). One installation or site may fall under several Annex I rows; this row does not exhaust a site's classification.","LR5 improvement 2026-12-16: the record stated row 6.3 and category B without the art. 21 scope. Added from archived binding text: the Annex I heading and art. 21, first paragraph, 1° (operation begun before 1 June 2015), the column-8 route for later installations (not read), the art. 21, second paragraph, exclusions with the DABM art. 5.1.1, 10° and 11° definitions (version from 3 November 2026), Annex I footnotes (1) and (4) and the legend B from consolidated Annex I version 1356683 (from 1 April 2019, no later version archived); clarified that the threshold is an area. Fixed the same way as twin record lk-7016b71a-2f4a-42a2-af92-000000000108.","LR5 improvement 2026-12-16: both blind FINAL reviews run-lr5-opus-w18-g1-fa and -fb found that lk-c999e9f0-88bc-4cd3-9539-5a1beab968ae duplicated this record. The row (rubric 6.3, category B) was checked in the Codex fragment cited as e1 and in the consolidated Annex I version 1356683 (from 1 April 2019, no later version archived): same wording and category. lk-c999e9f0-88bc-4cd3-9539-5a1beab968ae is merged into this record (MERGED_FROM); carried over from it the citation of the row description in the consolidated Annex I version 1356683 (e15). Its scope, exclusions and footnotes were already stated here."],"relationships":[{"type":"MERGED_FROM","target":"lk-c999e9f0-88bc-4cd3-9539-5a1beab968ae","evidenceIds":["e1","e15"],"note":"lk-c999e9f0-88bc-4cd3-9539-5a1beab968ae stated the same VLAREBO Annex I row (rubric 6.3, category B) from the consolidated Annex I version 1356683; same wording and category as the fragment cited here. Merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e12"],"note":"Latest start among the quoted parts: art. 5.1.1 of the Flemish decree of 5 April 1995 on environmental policy, which defines the excluded temporary and mobile installations, is archived in the version from 3 November 2026. The quoted parts of VLAREBO start earlier (annex I at the latest on 1 April 2019, art. 21 on 12 February 2024), so the classification itself probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000109

- inputSha256: `0779ba7e4bd251149a4b18fd98d6489d1fccd9d2bed951a4a46629cbb4354a14`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-864ee21f1c7656767cdd93b1 (cited), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (cited), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-3a3cdf867b23d11a83f77919 (context), flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (cited), flemish-vlarebo-2007/p-2a3db7343f2b9138aa331d20 (context), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-65bea184d5d14c0141525a99 (context), flemish-vlarebo-2007/p-6c42be50ae432ae1e943743f (cited), flemish-vlarebo-2007/p-068d7820ee369a04e469000a (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-b1f580e7776e7b703968adb6 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000109","kind":"threshold","title":"VLAREBO annex (list of risk establishments), rubric 2.4.5, for risk establishments whose exploitation began before 1 June 2015 and that art. 21 does not exclude: temporary storage of hazardous waste above 50 tonnes (not 2.4.4, awaiting the treatments of 2.4.1, 2.4.2, 2.4.4 and 2.4.6, excluding temporary storage at the place of production before collection) is category B: an orienting soil investigation is required at transfer, closure and bankruptcy and every ten years","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ed03268162a6e284f069ec81","versionId":"1540429","versionStart":"2016-02-01","quote":"2.4.5. Tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4. vallen, in afwachting van de behandelingen, vermeld onder rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 , met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van productie die aan inzameling voorafgaat. B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"2.4.5."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"Tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4. vallen, in afwachting van de behandelingen, vermeld onder rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 , met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van productie die aan inzameling voorafgaat."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-864ee21f1c7656767cdd93b1","versionId":"1540429","versionStart":"2016-02-01","quote":"2.4. Afvalbeheer in het kader van industriële emissies"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"2° vervolgens periodiek om de tien jaar."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment for temporary storage of hazardous waste classified under rubric 2.4.5 in the VLAREBO list of risk establishments; the storage must be for the listed treatments and exclude temporary storage at the place of production before collection.","evidenceIds":["e1","e3","e12","e13","e14"]},"action":{"text":"Category B for the specified capacity, for a risk establishment within art. 21 VLAREBO (annex I applies to establishments whose exploitation began before 1 June 2015): under the Soil Decree and the VLAREBO an orienting investigation is mandatory at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e6"]},{"text":"Table context: row 2.4.5 sits under Annex I rubric 2 'Afvalstoffen' (establishments for the processing of waste under the decree of 2 July 1981 on the prevention and management of waste and its implementing decrees, as in force on 31 May 2015 under footnote (2)) and sub-heading 2.4 'Waste management in the context of industrial emissions'.","evidenceIds":["e16","e17"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"The remarks, explanations and exceptions given in the corresponding rubric of annex 1 of VLAREM I as in force on 31 May 2015 apply correspondingly; they were not read.","evidenceIds":["e4"]}],"timing":[{"text":"Orienting investigation at transfer, at closure, at bankruptcy and every ten years.","evidenceIds":["e2"]},{"text":"Operative periodic duty: VLAREBO art. 61 (Codex version 1310285, in force since 23 February 2017; no later or future version archived). Operators of installations marked B in the Annex I 'Categorie' column carry out an exploratory soil investigation at their own cost, a first time on the art. 61, 1° schedule (stated in lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a), then periodically every ten years. Art. 62 (category A, amended from 6 December 2026) does not apply to category B.","evidenceIds":["e2","e18","e19"]}],"quantities":[{"text":"Total capacity more than 50 tonnes.","evidenceIds":["e1"]}],"limitations":["Codex version 1540429 of the VLAREBO annex, in force from 1 February 2016 with no end date in the archive (open-ended); the archive also holds the whole annex I as version 1356683 from 1 April 2019, whose rubric 2.4.5, legend and footnotes (1) to (4) read the same (compared by the final reviewer; its row 2.4.5 and legend B are cited since the LR5 merge of 16 December 2026). Rubric numbers and the legislation referred to are those as in force on 31 May 2015 (footnotes 1 to 3); a later change to the VLAREM I classification list does not change the duties of the operator and transferor (footnote 1). The VLAREM I annex 1 as in force on 31 May 2015, including the remarks and exceptions footnote 4 makes applicable, was not read. The scope limits (before 1 June 2015; excluded establishments) are cited from art. 21 of the VLAREBO in the version from 12 February 2024 with no end date (version 1494946); earlier versions of art. 21 were not compared with it. Verify the Bodemdecreet duties, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","No implication that the activity is permitted. Whether a given storage is an establishment under this rubric depends on the facts of the site and the 2015 VLAREM I rubric, which Flie does not hold. Original table hierarchy and footnotes are in the cited passages.","The historical category alone does not determine a site's actual investigation due date or whether a transfer needs a new investigation: apply art. 61 on the site's history and the art. 64, § 1 transfer cases (Codex version 1520649, from 23 January 2025; lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad). No generic construction-site obligation is inferred; temporary and mobile site installations are excluded by art. 21, second paragraph.","LR5 improvement 2026-12-16: merged lk-f659e0fc-5a1f-4f17-9d88-3f0869362efb into this record after the final blind Opus reviews run-lr5-opus-w19-g2-fa and -fb (MAJOR, duplicate; -fa proposed this record as survivor, -fb the other). Both state Annex I row 2.4.5., category B; verified in the consolidated Annex I 1356683 and the per-rubric Codex piece 1540429, which read the same. This record was kept, as its twin lk-7016b71a-2f4a-42a2-af92-000000000108 for row 2.4.4.; carried over the other record's quotations of the consolidated Annex I 1356683 and its art. 61 and art. 64 pointers, with VLAREBO art. 61 (version 1310285) added as the operative category B schedule, and named the parent headings of rubric 2 and 2.4 (MINOR finding of -fb). Row, category and quantity unchanged. The formal review of 2026-12-10 bound the previous digest and was cleared."],"relationships":[{"type":"MERGED_FROM","target":"lk-f659e0fc-5a1f-4f17-9d88-3f0869362efb","evidenceIds":["e1","e12","e13","e14","e15"],"note":"lk-f659e0fc-5a1f-4f17-9d88-3f0869362efb stated the same Annex I row 2.4.5. and category B from the consolidated Annex I 1356683; its row quotations and art. 61/64 pointers are carried over here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e5"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived from 1 February 2016 and 1 April 2019, and art. 61 (periodic duty for category B) from 23 February 2017. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000127

- inputSha256: `8c2fc71f01e128cab940bc8d609aac03aecb19fb80c10c9013fa2d0826bc72ce`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-0d986d75fe995ccf0ddf52a2 (cited), flemish-vlarebo-2007/p-b2075cef9c8355601bbc0150 (cited), flemish-vlarebo-2007/p-bdab7fe1d0a8f2a5433d34c0 (cited), flemish-vlarebo-2007/p-8321c7c4196dfeb5727f7fc3 (context), flemish-vlarebo-2007/p-c8512dfdf7493305c2d91025 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-a96477ec10a87fd8cce3a166 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-9ef6a53ca97cb0acd1abbec6 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-a6b96a8dab68b2f48b8a1f4d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000127","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 17.3.4 very highly or highly flammable liquids storage","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b2075cef9c8355601bbc0150","versionId":"1540307","versionStart":"2014-10-04","quote":"17.3.4. Opslagplaatsen voor zeer licht ontvlambare en licht ontvlambare vloeistoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:\n2° a) bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag\n1) meer dan 1 000 l tot en met 30 000 l wanneer de inrichting volledig is gelegen in een industriegebied A\n2) meer dan 500 l tot en met 30 000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A\n3) meer dan 30 000 l B\nb) bij uitsluitend bovengrondse opslag\n1) meer dan 1 000 l tot en met 30 000 l wanneer de inrichting volledig is gelegen in een industriegebied O\n2) meer dan 500 l tot en met 30 000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O\n3) meer dan 30 000 l A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0d986d75fe995ccf0ddf52a2","versionId":"1540307","versionStart":"2014-10-04","quote":"17.3. Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0d986d75fe995ccf0ddf52a2","versionId":"1540307","versionStart":"2014-10-04","quote":"Voor de toepassing van deze rubriek worden als \"gevaarlijke producten\" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-bdab7fe1d0a8f2a5433d34c0","versionId":"1540307","versionStart":"2014-10-04","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-bdab7fe1d0a8f2a5433d34c0","versionId":"1540307","versionStart":"2014-10-04","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-9ef6a53ca97cb0acd1abbec6","versionStart":"2014-10-04","quote":"ART. 602. (vanaf 2014-10-04)\nIn hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt een bijlage 1 ingevoegd, die als bijlage 11 bij dit besluit is gevoegd."}],"actor":{"text":"Storage of extremely or highly flammable liquids under the historical terminology, excluding rubric 48.","evidenceIds":["e1"]},"action":{"text":"Category depends on underground versus exclusively above-ground storage, location and total capacity.","evidenceIds":["e1"]},"conditions":[{"text":"Rubric 17.3.4 sits under the rubric 17.3 heading, which covers storage of 'gevaarlijke producten'; for this rubric these are the substances referred to in Annex 7 to Title I of VLAREM, read (Annex I note (2)) as that legislation stood on 31 May 2015. Stored liquids that are not such dangerous products are not classified by this row.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Storage covered by rubric 48 is excluded by the row itself.","evidenceIds":["e1"]},{"text":"Installations that fall under rubric 17.2 (major-accident installations; Annex I rows 17.2.1 and 17.2.2, category B, see lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64 and lk-167a27b0-ee65-499e-b636-75a109b403d8) or under rubric 17.4 are not classified under rubric 17.3 and so not under 17.3.4. Those rubric references are to the VLAREM I classification list as it stood on 31 May 2015 (Annex I note (3)). Annex I contains no row for rubric 17.4, so an installation under 17.4 gets no category from this row.","evidenceIds":["e2","e5"]}],"quantities":[{"text":"Entirely industrial: above 1,000 through 30,000 L inclusive; wholly or partly outside industrial area: above 500 through 30,000 L inclusive. Within those bands, underground/mixed storage A or exclusively above-ground storage O. Above 30,000 L, underground/mixed B or exclusively above-ground A.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","LR5 improvement 2026-12-16: added the rubric 17.3 heading of the archived Annex I (version 1540307, from 2014-10-04, no end date) as a condition (the stored liquids must be 'gevaarlijke producten' under Annex 7 to Title I of VLAREM) and as an exception (installations under rubric 17.2 or 17.4 fall outside 17.3), with Annex I notes (2) and (3) fixing the references at 31 May 2015. Annex 7 to Title I of VLAREM and the 31 May 2015 VLAREM I classification list (including the scope of historical rubric 17.4) are not archived: which products are dangerous products and which storages fell under 17.2 or 17.4 stay unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e6","e7","e8"],"note":"The quoted rows and notes of VLAREBO annex I are archived from 4 October 2014, the start that art. 602 of the Flemish Government decree of 16 May 2014 shows for inserting the annex. The later date is used because this record also relies on the exclusions of art. 21 of VLAREBO, archived in the version from 12 February 2024. The classification itself probably applied earlier. The list covers only installations whose operation began before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000128

- inputSha256: `b92e5d81e77e9b2631b1c5a32099380bd17737f7a3137802b819c65670b6d218`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-0d986d75fe995ccf0ddf52a2 (cited), flemish-vlarebo-2007/p-b2075cef9c8355601bbc0150 (cited), flemish-vlarebo-2007/p-bdab7fe1d0a8f2a5433d34c0 (cited), flemish-vlarebo-2007/p-8321c7c4196dfeb5727f7fc3 (context), flemish-vlarebo-2007/p-c8512dfdf7493305c2d91025 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-a96477ec10a87fd8cce3a166 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-9ef6a53ca97cb0acd1abbec6 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-a6b96a8dab68b2f48b8a1f4d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000128","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 17.3.5 flammable liquids storage","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b2075cef9c8355601bbc0150","versionId":"1540307","versionStart":"2014-10-04","quote":"17.3.5. Opslagplaatsen voor ontvlambare vloeistoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:\n2° a) meer dan 5 000 l tot en met 100 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag A\nb) meer dan 5 000 l tot en met 100 000 l bij uitsluitend bovengrondse opslag O\n3° a) meer dan 100 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag B\nb) meer dan 100 000 l bij uitsluitend bovengrondse opslag A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0d986d75fe995ccf0ddf52a2","versionId":"1540307","versionStart":"2014-10-04","quote":"17.3. Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0d986d75fe995ccf0ddf52a2","versionId":"1540307","versionStart":"2014-10-04","quote":"Voor de toepassing van deze rubriek worden als \"gevaarlijke producten\" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-bdab7fe1d0a8f2a5433d34c0","versionId":"1540307","versionStart":"2014-10-04","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-bdab7fe1d0a8f2a5433d34c0","versionId":"1540307","versionStart":"2014-10-04","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-9ef6a53ca97cb0acd1abbec6","versionStart":"2014-10-04","quote":"ART. 602. (vanaf 2014-10-04)\nIn hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt een bijlage 1 ingevoegd, die als bijlage 11 bij dit besluit is gevoegd."}],"actor":{"text":"Storage of flammable liquids in the archived class, excluding rubric 48.","evidenceIds":["e1"]},"action":{"text":"Category depends on storage type and capacity.","evidenceIds":["e1"]},"conditions":[{"text":"Rubric 17.3.5 sits under the rubric 17.3 heading, which covers storage of 'gevaarlijke producten'; for this rubric these are the substances referred to in Annex 7 to Title I of VLAREM, read (Annex I note (2)) as that legislation stood on 31 May 2015. Stored liquids that are not such dangerous products are not classified by this row.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Storage covered by rubric 48 is excluded by the row itself.","evidenceIds":["e1"]},{"text":"Installations that fall under rubric 17.2 (major-accident installations; Annex I rows 17.2.1 and 17.2.2, category B, see lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64 and lk-167a27b0-ee65-499e-b636-75a109b403d8) or under rubric 17.4 are not classified under rubric 17.3 and so not under 17.3.5. Those rubric references are to the VLAREM I classification list as it stood on 31 May 2015 (Annex I note (3)). Annex I contains no row for rubric 17.4, so an installation under 17.4 gets no category from this row.","evidenceIds":["e2","e5"]}],"quantities":[{"text":"Above 5,000 through 100,000 L: underground/mixed A, above-ground O; above 100,000 L: underground/mixed B, above-ground A.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","LR5 improvement 2026-12-16: added the rubric 17.3 heading of the archived Annex I (version 1540307, from 2014-10-04, no end date) as a condition (the stored liquids must be 'gevaarlijke producten' under Annex 7 to Title I of VLAREM) and as an exception (installations under rubric 17.2 or 17.4 fall outside 17.3), with Annex I notes (2) and (3) fixing the references at 31 May 2015. Annex 7 to Title I of VLAREM and the 31 May 2015 VLAREM I classification list (including the scope of historical rubric 17.4) are not archived: which products are dangerous products and which storages fell under 17.2 or 17.4 stay unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e6","e7","e8"],"note":"The quoted rows and notes of VLAREBO annex I are archived from 4 October 2014, the start that art. 602 of the Flemish Government decree of 16 May 2014 shows for inserting the annex. The later date is used because this record also relies on the exclusions of art. 21 of VLAREBO, archived in the version from 12 February 2024. The classification itself probably applied earlier. The list covers only installations whose operation began before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000129

- inputSha256: `f4663438eef58bbb25fe20456f04a7c38127cf3a3cf0b30e7fcd0680a0dcacf4`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-0d986d75fe995ccf0ddf52a2 (cited), flemish-vlarebo-2007/p-b2075cef9c8355601bbc0150 (cited), flemish-vlarebo-2007/p-bdab7fe1d0a8f2a5433d34c0 (cited), flemish-vlarebo-2007/p-8321c7c4196dfeb5727f7fc3 (context), flemish-vlarebo-2007/p-c8512dfdf7493305c2d91025 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-a96477ec10a87fd8cce3a166 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-9ef6a53ca97cb0acd1abbec6 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-a6b96a8dab68b2f48b8a1f4d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000129","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 17.3.6 liquids flash point above 55 through 100 degrees C","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b2075cef9c8355601bbc0150","versionId":"1540307","versionStart":"2014-10-04","quote":"17.3.6. Opslagplaatsen voor vloeistoffen met een ontvlammingspunt hoger dan 55°C, maar dat 100°C niet overtreft, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:\n2° a) meer dan 20 000 l tot en met 500 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag A\nb) meer dan 20 000 l tot en met 500 000 l bij uitsluitend bovengrondse opslag O\n3° a) meer dan 500 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag B\nb) meer dan 500 000 l bij uitsluitend bovengrondse opsla A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0d986d75fe995ccf0ddf52a2","versionId":"1540307","versionStart":"2014-10-04","quote":"17.3. Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0d986d75fe995ccf0ddf52a2","versionId":"1540307","versionStart":"2014-10-04","quote":"Voor de toepassing van deze rubriek worden als \"gevaarlijke producten\" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-bdab7fe1d0a8f2a5433d34c0","versionId":"1540307","versionStart":"2014-10-04","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-bdab7fe1d0a8f2a5433d34c0","versionId":"1540307","versionStart":"2014-10-04","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-9ef6a53ca97cb0acd1abbec6","versionStart":"2014-10-04","quote":"ART. 602. (vanaf 2014-10-04)\nIn hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt een bijlage 1 ingevoegd, die als bijlage 11 bij dit besluit is gevoegd."}],"actor":{"text":"Storage of liquids with flash point above 55°C and not exceeding 100°C, excluding rubric 48.","evidenceIds":["e1"]},"action":{"text":"Category depends on storage type and capacity.","evidenceIds":["e1"]},"conditions":[{"text":"Rubric 17.3.6 sits under the rubric 17.3 heading, which covers storage of 'gevaarlijke producten'; for this rubric these are the substances referred to in Annex 7 to Title I of VLAREM, read (Annex I note (2)) as that legislation stood on 31 May 2015. Stored liquids that are not such dangerous products are not classified by this row.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Storage covered by rubric 48 is excluded by the row itself.","evidenceIds":["e1"]},{"text":"Installations that fall under rubric 17.2 (major-accident installations; Annex I rows 17.2.1 and 17.2.2, category B, see lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64 and lk-167a27b0-ee65-499e-b636-75a109b403d8) or under rubric 17.4 are not classified under rubric 17.3 and so not under 17.3.6. Those rubric references are to the VLAREM I classification list as it stood on 31 May 2015 (Annex I note (3)). Annex I contains no row for rubric 17.4, so an installation under 17.4 gets no category from this row.","evidenceIds":["e2","e5"]}],"quantities":[{"text":"Above 20,000 through 500,000 L: underground/mixed A, above-ground O; above 500,000 L: underground/mixed B, above-ground A.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","LR5 improvement 2026-12-16: added the rubric 17.3 heading of the archived Annex I (version 1540307, from 2014-10-04, no end date) as a condition (the stored liquids must be 'gevaarlijke producten' under Annex 7 to Title I of VLAREM) and as an exception (installations under rubric 17.2 or 17.4 fall outside 17.3), with Annex I notes (2) and (3) fixing the references at 31 May 2015. Annex 7 to Title I of VLAREM and the 31 May 2015 VLAREM I classification list (including the scope of historical rubric 17.4) are not archived: which products are dangerous products and which storages fell under 17.2 or 17.4 stay unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e6","e7","e8"],"note":"The quoted rows and notes of VLAREBO annex I are archived from 4 October 2014, the start that art. 602 of the Flemish Government decree of 16 May 2014 shows for inserting the annex. The later date is used because this record also relies on the exclusions of art. 21 of VLAREBO, archived in the version from 12 February 2024. The classification itself probably applied earlier. The list covers only installations whose operation began before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000130

- inputSha256: `316666b258f3a65bd5b77e641e5bd77d1ba134eee7e0687353896561534c1e84`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-b2075cef9c8355601bbc0150 (context), flemish-vlarebo-2007/p-bdab7fe1d0a8f2a5433d34c0 (cited), flemish-vlarebo-2007/p-c8512dfdf7493305c2d91025 (context), flemish-vlarebo-2007/p-8321c7c4196dfeb5727f7fc3 (context), flemish-vlarebo-2007/p-0d986d75fe995ccf0ddf52a2 (cited), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-a96477ec10a87fd8cce3a166 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-9ef6a53ca97cb0acd1abbec6 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-a6b96a8dab68b2f48b8a1f4d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000130","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 17.3.7 liquids flash point above 100 degrees C","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-bdab7fe1d0a8f2a5433d34c0","versionId":"1540307","versionStart":"2014-10-04","quote":"17.3.7. Opslagplaatsen voor vloeistoffen met een ontvlammingspunt hoger dan 100° C, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:\n2° a) meer dan 50 000 l tot en met 5 000 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag A\nb) meer dan 50 000 l tot en met 5 000 000 l bij uitsluitend bovengrondse opslag O\n3° a) meer dan 5 000 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag B\nb) meer dan 5 000 000 l bij uitsluitend bovengrondse opslag A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0d986d75fe995ccf0ddf52a2","versionId":"1540307","versionStart":"2014-10-04","quote":"17.3. Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten.\nVoor de toepassing van deze rubriek worden als \"gevaarlijke producten\" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e5","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-9ef6a53ca97cb0acd1abbec6","versionStart":"2014-10-04","quote":"ART. 602. (vanaf 2014-10-04)\nIn hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt een bijlage 1 ingevoegd, die als bijlage 11 bij dit besluit is gevoegd."}],"actor":{"text":"Installations for the storage of dangerous products (parent rubric 17.3) that do not fall under rubric 17.2 or 17.4, storing liquids with a flash point above 100°C, excluding storage covered by rubric 48.","evidenceIds":["e1","e2"]},"action":{"text":"Category depends on storage type and capacity.","evidenceIds":["e1"]},"conditions":[{"text":"Only substances that are 'dangerous products' for rubric 17.3, namely the substances referred to in annex 7 to title I of VLAREM (read, under Annex I explanatory note (2), as in force on 31 May 2015) are covered; a liquid with a flash point above 100°C that is not such a substance is not classified by 17.3.7. VLAREM I annex 7 as in force on 31 May 2015 is not archived, so which liquids qualify stays unknown.","evidenceIds":["e2"]}],"exceptions":[{"text":"Installations falling under rubric 17.2 (major-accident-hazard activities and storage, category B in Annex I) or rubric 17.4 are excluded from rubric 17.3 and therefore from 17.3.7. Rubric 17.4 is not described in Annex I; its content in the VLAREM I classification list as in force on 31 May 2015 is not archived and stays unknown.","evidenceIds":["e2"]},{"text":"Storage covered by rubric 48 is excluded.","evidenceIds":["e1"]}],"quantities":[{"text":"Above 50,000 through 5,000,000 L: underground/mixed A, above-ground O; above 5,000,000 L: underground/mixed B, above-ground A.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","LR5 improvement 2026-12-16: added the parent rubric 17.3 scope (not falling under 17.2 or 17.4; 'gevaarlijke producten' as the substances of VLAREM title I annex 7) from the same Annex I version 1540307 as evidence e2, a condition and exceptions; VLAREM I annex 7 and rubric 17.4 as in force on 31 May 2015 are not archived and stay unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e3","e4","e5"],"note":"The quoted rows and notes of VLAREBO annex I are archived from 4 October 2014, the start that art. 602 of the Flemish Government decree of 16 May 2014 shows for inserting the annex. The later date is used because this record also relies on the exclusions of art. 21 of VLAREBO, archived in the version from 12 February 2024. The classification itself probably applied earlier. The list covers only installations whose operation began before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7f187cb1-0c3c-45c1-84be-444ed249ec66

- inputSha256: `7ea64c792d501a4474d94fa4860e49b8cfc4edae8ff358c15aa5f9a4ffc2253e`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-cf622d7d058916cb5ee273a9 (context), flemish-vlarebo-2007/p-bebb0078352e4f28b8f4d039 (cited), flemish-vlarebo-2007/p-ee374e41aeb1d57d6b01e3dd (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f187cb1-0c3c-45c1-84be-444ed249ec66","kind":"reference","title":"VLAREBO Annex I: historical rubric 5.5. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-bebb0078352e4f28b8f4d039","versionId":"1356683","versionStart":"2019-04-01","quote":"5.5."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-bebb0078352e4f28b8f4d039","versionId":"1356683","versionStart":"2019-04-01","quote":"Fabricage van pesticiden"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-bebb0078352e4f28b8f4d039","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."}],"actor":{"text":"Installation matching archived rubric 5.5.: Fabricage van pesticiden","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 6, row 9 (global row 214); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e4"],"note":"Start of the archived Codex Vlaanderen version of VLAREBO annex I (list of risk installations whose operation began before 1 June 2015) from which the row, the introduction and the legend are quoted. The amending decree is not archived, and an earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7f3e39cc-e918-4491-a7e2-f38299378b16

- inputSha256: `43b9dd200ac007238fb6d3b172fbad2cc273176f0aba81495357acc919d55d9c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), flemish-environment-technical-amending-decree-2026-10-16/p-d3dd41999c4ea68c3bfe54d5 (context), flemish-environment-technical-amending-decree-2026-10-16/p-1612002cee4a8046ecec32ac (cited), flemish-environment-technical-amending-decree-2026-10-16/p-d4f8dde7c5de25cdcafcbd45 (context), flemish-environment-technical-amending-decree-2026-10-16/p-f7256827d9c91e8361726c4c (context), flemish-environment-technical-amending-decree-2026-10-16/p-1c39761fa44d1b10bf4d56bf (cited), flemish-environment-technical-amending-decree-2026-10-16/p-3de8c3d018b2c75f37b60e31 (context), special-act-institutional-reform-1980-08-08/p-cc6ee01ba2629ecd67edd4db (context), special-act-institutional-reform-1980-08-08/p-1fa46494327cc1183e91413e (cited), special-act-institutional-reform-1980-08-08/p-c2f8bcc6679ec37218cf662c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f3e39cc-e918-4491-a7e2-f38299378b16","kind":"deadline","title":"VLAREBO: category A periodic exploratory investigation (version from 6 December 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"1° een eerste maal :"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"2° vervolgens periodiek om de twintig jaar."},{"id":"e8","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-1612002cee4a8046ecec32ac","quote":"Art. 22. In artikel 62 van het VLAREBO-besluit van 14 december 2007, gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014 en 10 februari 2017, wordt de zinsnede \"de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO'\" vervangen door de zinsnede \"kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid,\"."},{"id":"e9","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-1c39761fa44d1b10bf4d56bf","quote":"Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026"},{"id":"e10","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."}],"actor":{"text":"Operators of risk installations marked A in annex I of VLAREBO, or marked A (and qualifying A* or aboveground-only B*) in column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 on environmental policy","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Conduct exploratory soil investigations at own cost according to the article 62 schedule.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"A* applies with underground or mixed storage; B* applies here with solely aboveground storage.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"timing":[{"text":"First investigation depends on commencement and previous investigation; subsequently every twenty years.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},{"text":"This version applies from 6 December 2026. The amending decree of 16 October 2026 was published in the Belgian Official Gazette of 26 November 2026 and sets no other date for this article, so it binds from the tenth day after the day of publication (special act of 8 August 1980, art. 84, 2°).","evidenceIds":["e9","e10"]}],"limitations":["Successor of lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae for publisher version 1553778 (from 2026-12-06), the version that replaces the one the earlier proposition quotes. Change: the operators concerned are now identified through column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 instead of the VLAREBO column of VLAREM I annex 1; the schedule (first investigation, then every twenty years) is unchanged. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 16 October 2026 on technical adjustments in the Omgeving policy area (Gazette 26 November 2026, numac 2026008436), read on 9 December 2026: Art. 22 of the decree of 16 October 2026 replaces the reference to the VLAREBO column of VLAREM I annex 1 with column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995. The decree sets no separate commencement for this article: its only commencement provisions are arts. 68 and 69, and art. 68 refers to the entry into force of art. 22 without giving a date. 6 December 2026 is the tenth day after the publication of 26 November 2026, the default of art. 84, 2° of the special act of 8 August 1980 (quoted from the saved Justel consolidation), and matches Codex.","Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Possible conflict between legal instruments, not resolved by Flie: the decree of 1 October 2026 on industrial emissions (in force 3 November 2026, art. 40, 6° and art. 41, 2°) removes column 7 of the classification list and renumbers the VLAREBO column as column 7, while this version (decree of 16 October 2026, art. 22, in force 6 December 2026) still refers to column 8. Reading A: column 8 means the VLAREBO column, now column 7. Reading B: the reference points at a column that no longer exists until it is corrected. See research-results/p1-081-085-amending-acts.md.","DABM art. 5.2.1 (source flemish-dabm-decree-1995, version from 23 February 2017 with no end date, passages p-d60612676836646d7070e158 to p-3ba4554a7fab5e107f0d3313) was read on 10 December 2026: § 1 says only that the Flemish Government adopts the classification list, §§ 2 to 5 say how the list assigns the first, second or third class and how a classified installation takes the class of its highest-class part, and § 6 links the first and second class to an environmental permit and the third class to a notification. It says nothing about the columns of the list or their numbering, so it does not settle which of the two readings above applies; both readings stay open. The decree of 10 July 2026 amending the DABM (flemish-dabm-amendment-decree-2026-07-10, in force 3 November 2026 by art. 76, 1° of the decree of 1 October 2026 on industrial emissions) amends arts. 3.1.1 to 3.5.3, 5.1.1, 13° and 5.6.4 of the DABM and art. 2 of the permit decree of 25 April 2014, and does not amend art. 5.2.1."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e1","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of art. 62 of VLAREBO. It matches the amending act: art. 22 of the Flemish Government decree of 16 October 2026, published on 26 November 2026, binds from the tenth day after publication under art. 84 of the special act of 8 August 1980. The previous version (from 23 February 2017) had the same schedule and differed in the reference to the classification list."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-81011fb1-884b-4f10-8937-0013f95c5ac8

- inputSha256: `10c08952700e9650f88f8cd401427ea44bb58f61813c2ee0d25111179ea4b3fa`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-42c76697d5a57ad55e198e42 (context), flemish-vlarebo-2007/p-b6f54b4f5555349ba6bdca58 (cited), flemish-vlarebo-2007/p-b3b6c37772b1182450375ee9 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-81011fb1-884b-4f10-8937-0013f95c5ac8","kind":"reference","title":"VLAREBO Annex I: historical rubric 20.1.4.3 category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b6f54b4f5555349ba6bdca58","versionId":"1356683","versionStart":"2019-04-01","quote":"20.1.4.3"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b6f54b4f5555349ba6bdca58","versionId":"1356683","versionStart":"2019-04-01","quote":"installaties voor de fabricage van steenkoolproducten en vaste rookvrije brandstof."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b6f54b4f5555349ba6bdca58","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."}],"actor":{"text":"Installation matching archived rubric 20.1.4.3: installaties voor de fabricage van steenkoolproducten en vaste rookvrije brandstof.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (VLAREBO art. 21, first paragraph, 2°, version 1494946 in force since 12 February 2024); that column was not read, so this record states nothing about such establishments.","evidenceIds":["e4","e6"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the description of the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. That list is not archived, so those rubric-specific exceptions are UNKNOWN in this record.","evidenceIds":["e12"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 17, row 12 (global row 411); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w19-4983-a and -b, MINOR; rated MAJOR on twin Annex I row records in wave 18) found that the record omitted the VLAREBO art. 21, second-paragraph exclusions and the Annex I footnote (4) import of VLAREM I (31 May 2015) rubric exceptions. Verified in art. 21 version 1494946 (from 12 February 2024, open-ended) and the consolidated Annex I 1356683 (footnote (4)); added the five exclusions as exceptions, the footnote (4) import as UNKNOWN because that VLAREM I list is not archived, and the art. 21, first paragraph, 2° condition that establishments begun after 31 May 2015 fall under column 8 of the DABM classification list instead. The row (rubric 20.1.4.3) and its category were not changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e6"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-81b07b52-33ee-41e1-b31c-ad6246415d89

- inputSha256: `b8a33eb666251e4ae97a0ec935392944cd9f8b93172dde4afb023aa9ac1290ee`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-19ec668b8dd7e3f32ed9153f (context), flemish-vlarebo-2007/p-7f621760f385383ec722e5c9 (cited), flemish-vlarebo-2007/p-930b5bb9a65680fa9807228a (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-9f26d8c07550e504acd7167d (context), flemish-vlarebo-2007/p-a3f66502d41785206c6716b9 (cited), flemish-vlarebo-2007/p-0861125f862c4beb31c8be33 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-81b07b52-33ee-41e1-b31c-ad6246415d89","kind":"reference","title":"VLAREBO Annex I: historical rubric 43.4 category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-7f621760f385383ec722e5c9","versionId":"1356683","versionStart":"2019-04-01","quote":"43.4"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-7f621760f385383ec722e5c9","versionId":"1356683","versionStart":"2019-04-01","quote":"Installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of huishoudelijk afval."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-7f621760f385383ec722e5c9","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-a3f66502d41785206c6716b9","versionId":"1540335","versionStart":"2014-10-04","quote":"43.4 Installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of huishoudelijk afval. A"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"2° vervolgens periodiek om de twintig jaar."}],"actor":{"text":"Installation matching archived rubric 43.4: Installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of huishoudelijk afval.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (VLAREBO art. 21, first paragraph, 2°, version 1494946 in force since 12 February 2024); that column was not read, so this record states nothing about such establishments.","evidenceIds":["e4","e6"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the description of the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. That list is not archived, so those rubric-specific exceptions are UNKNOWN in this record.","evidenceIds":["e12"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Operative periodic duty: VLAREBO art. 62 (Codex version 1553778, in force from 6 December 2026). Operators of installations marked A in the Annex I 'Categorie' column carry out an exploratory soil investigation at their own cost, a first time on the art. 62, 1° schedule (stated in lk-7f3e39cc-e918-4491-a7e2-f38299378b16), then periodically every twenty years. Art. 22 of the Flemish Government decree of 16 October 2026 only replaced the reference to the VLAREM I 'VLAREBO' column by column 8 of the DABM classification list; the category A schedule of the previous version 1310286 (23 February 2017 to 5 December 2026) is unchanged.","evidenceIds":["e5","e14","e15"]}],"quantities":[{"text":"Total nominal thermal input strictly above 20 MW ('meer dan 20 MW'); installations for burning hazardous waste or household waste are excluded from this row.","evidenceIds":["e2","e13"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 36, row 4 (global row 767); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w19-4983-a and -b, MINOR; rated MAJOR on twin Annex I row records in wave 18) found that the record omitted the VLAREBO art. 21, second-paragraph exclusions and the Annex I footnote (4) import of VLAREM I (31 May 2015) rubric exceptions. Verified in art. 21 version 1494946 (from 12 February 2024, open-ended) and the consolidated Annex I 1356683 (footnote (4)); added the five exclusions as exceptions, the footnote (4) import as UNKNOWN because that VLAREM I list is not archived, and the art. 21, first paragraph, 2° condition that establishments begun after 31 May 2015 fall under column 8 of the DABM classification list instead. The row (rubric 43.4) and its category were not changed.","The historical category alone does not determine a site's actual investigation due date or whether a transfer needs a new investigation: apply art. 62 on the site's history and the art. 64, § 1 transfer cases (Codex version 1520649, from 23 January 2025; lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad). No generic construction-site obligation is inferred; temporary and mobile site installations are excluded by art. 21, second paragraph.","LR5 improvement 2026-12-16: merged lk-7016b71a-2f4a-42a2-af92-000000000139 into this record after the final blind Opus reviews run-lr5-opus-w19-g1-fa and -fb (MAJOR, duplicate). Both state Annex I row 43.4, category A; verified in the consolidated Annex I 1356683 and the per-rubric Codex piece 1540335, which read the same. Carried over that record's quotation and its quantity (above 20 MW); added VLAREBO art. 62 (version 1553778, in force from 6 December 2026) as the operative category A schedule and an art. 64, § 1 pointer (MINOR finding of -fb). Row and category unchanged."],"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000139","evidenceIds":["e1","e2","e3","e13"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000139 stated the same Annex I row 43.4 and category A from the per-rubric Codex piece; its quotation and quantity are carried over here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e14"],"note":"Latest start among the quoted parts: art. 62 of VLAREBO, which sets the periodic duty for category A, is archived in the version from 6 December 2026. The quoted annex I row starts on 1 April 2019 and art. 21 on 12 February 2024. The previous version of art. 62 (23 February 2017 to 5 December 2026) already had the same first investigation dates and twenty-year cycle."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-e114546b40af6dafc01fc0d3 (context by lk-6636e60a-bca3-4f81-85aa-b3cb84769c65)

```text
Productie van viscose (cellulosenatriumxanthogenaat) voor vezels, filamentgaren, film, sponsen, kunstdarmen, enzovoort, alsook installaties voor het produceren en bewerken van celstof met een geïnstalleerde totale drijfkracht van :
1°
a)
5 kW tot en met 200 kW, als de inrichting volledig ligt in een industriegebied
A
b)
5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
A
2°
a)
meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt
B
b)
meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt
B
3°
a)
meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt
B
b)
```

### flemish-vlarebo-2007 p-0bb9f624e3c974ca2b55b4a9 (cited by lk-6636e60a-bca3-4f81-85aa-b3cb84769c65)

```text
meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
B
41.10.
De voorbehandeling (zoals wassen, bleken, merceriseren) of het verven van textielvezels of textiel met een verwerkingscapaciteit van meer dan 10 ton per dag
B
41.11.
Installaties voor het produceren en bewerken van celstof met een productiecapaciteit van 100 ton per dag en meer.
B
Rubriek42. TRANSPORTMIDDELENFABRIEKEN
42.1.
Automobielfabrieken en assemblagebedrijven en fabrieken van automobielmotoren (transportmiddelen, zoals auto's, autobussen, tractoren, opleggers)
A
42.2.
Scheepswerven
42.2.1
Scheepswerven
A
42.2.2
Installaties voor het bouwen van, en het verven of de verwijdering van verf van schepen met een capaciteit voor schepen van 100 m lang of langer.
Er kan een overlapping zijn met subrubriek 42.2.1.
```

### flemish-vlarebo-2007 p-19ec668b8dd7e3f32ed9153f (context by lk-6636e60a-bca3-4f81-85aa-b3cb84769c65, lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
A
42.3.
Installaties voor de bouw en reparatie van luchtvaartuigen
A
42.4.
Inrichtingen voor het vervaardigen en assembleren van rijwielen en motorrijwielen met een geïnstalleerde totale drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-6636e60a-bca3-4f81-85aa-b3cb84769c65, lk-66b58ede-028d-4f73-80d3-f6ea49670b96, lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b, lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000006, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000095, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66, lk-81011fb1-884b-4f10-8937-0013f95c5ac8, lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-6636e60a-bca3-4f81-85aa-b3cb84769c65, lk-66b58ede-028d-4f73-80d3-f6ea49670b96, lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b, lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000006, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000095, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66, lk-81011fb1-884b-4f10-8937-0013f95c5ac8, lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-6636e60a-bca3-4f81-85aa-b3cb84769c65, lk-66b58ede-028d-4f73-80d3-f6ea49670b96, lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b, lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000006, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000095, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66, lk-81011fb1-884b-4f10-8937-0013f95c5ac8, lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-32ba42aa64b608b83f034967 (context by lk-66b58ede-028d-4f73-80d3-f6ea49670b96)

```text
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3°
a)
dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
```

### flemish-vlarebo-2007 p-2f3124f1879c60ae1267fec2 (cited by lk-66b58ede-028d-4f73-80d3-f6ea49670b96)

```text
B
34.3.
Opslagplaatsen voor reinigingsmiddelen en poetsmiddelen met een capaciteit van meer dan 10 ton, met uitzondering van deze bedoeld onder rubriek 17 en 48.
O
Rubriek36. RUBBER (RUBBER EN ANDERE ELASTOMEREN)
36.1.
Inrichtingen voor het vervaardigen van synthetische rubber
B,I
36.2.
Bandenfabrieken
A
36.3.
Inrichtingen voor het vervaardigen en behandelen van producten op basis van elastomeren:
1°
met een geïnstalleerde totale drijfkracht:
b)
1)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
2)
```

### flemish-vlarebo-2007 p-618023694cc81bc9241cc283 (context by lk-66b58ede-028d-4f73-80d3-f6ea49670b96)

```text
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
c)
1)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
2)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
2°
met een verwerkingscapaciteit van 100.000 ton per jaar of meer
A
Rubriek38. SPRINGSTOFFEN
38.1.
Inrichtingen voor de bereiding, behandeling of verwerking van springstof, met inbegrip van de installaties voor de terugwinning of vernietiging van explosieve stoffen, met uitzondering van de werkplaatsen voor het laden van jachtpatronen bij wapensmeden en andere kleinhandelaars
B,I
Rubriek40. TABAK
40.1.
Inrichtingen voor het behandelen van tabak of het vervaardigen van tabakswaren met een geïnstalleerde totale drijfkracht van:
2°
```

### flemish-vlarebo-2007 p-bebc3d888a9c61ad817d7a90 (context by lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b)

```text
i)
meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
ii)
meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied
A
3)
meer dan 200 kW
A
c)
Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen, andere dan onder sub a) en sub b) bedoelde inrichtingen met een geïnstalleerde totale drijfkracht van:
1)
i)
5 kW tot en met 25 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
ii)
5 kW tot en met 10 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied
A
2)
i)
```

### flemish-vlarebo-2007 p-fe1280d007e83e5ce2779b9e (cited by lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b)

```text
meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
ii)
meer dan 10 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied
A
3)
meer dan 200 kW
A
4.4.
Inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen bedekt met bedekkingsmiddelen, wanneer het inwendig volume van de ovens groter is dan 0,25 m3
A
4.5.
Opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen met uitzondering van deze bedoeld in rubrieken 17 en 48.
A
4.6.
De oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven, reinigen of impregneren, met een verbruikscapaciteit van meer dan 150 kg organisch oplosmiddel per uur, of meer dan 200 ton per jaar.
B
Rubriek 5. PESTICIDEN (biociden en gewasbeschermingsmiddelen)
5.1.
Inrichtingen voor het bereiden of het formuleren van pesticiden, andere dan die, vermeld in rubriek 5.4
```

### flemish-vlarebo-2007 p-cf622d7d058916cb5ee273a9 (cited by lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
B
5.2.
Inrichtingen voor het verpakken van pesticiden
B
5.3.
Opslagplaatsen, met uitzondering van die, vermeld in rubrieken 17 en 48, voor pesticiden van:
1°
b)
meer dan 1 ton tot en met 2 ton
A
2°
meer dan 2 ton
A
5.4.
Productie van pesticiden met een jaarcapaciteit:
1°
tot en met 30.000 ton
B
2°
meer dan 30.000 ton
```

### flemish-vlarebo-2007 p-bebb0078352e4f28b8f4d039 (cited by lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
B
5.5.
Fabricage van pesticiden
B
Rubriek 6. BRANDSTOFFEN
6.1.
Inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
```

### contractor-recognition-act-1991 p-92598d9f750e21c66ac1dd3e (context by lk-6d247d70-5872-4de5-958e-22991fd638b1)

```text
Art. 9. De Minister stelt een lijst op van de erkende aannemers. Deze lijst wordt op verzoek ter beschikking gesteld en zal regelmatig gepubliceerd worden in het Bulletin der Aanbestedingen.
```

### contractor-recognition-act-1991 p-8de2139ba5a4db14f4cfe70c (cited by lk-6d247d70-5872-4de5-958e-22991fd638b1)

```text
Art. 10. (De Gewestregering) kan na advies van de Commissie, onder de voorwaarden en volgens de regels bij koninklijk besluit bepaald, een voorlopige erkenning verlenen aan een aannemer voor elke categorie of ondercategorie van activiteiten uitgeoefend sinds minder dan vijf jaar. <W 1994-09-19/38, art. , 003; Inwerkingtreding : 01-01-1994>
De voorlopige erkenning is twintig maanden geldig. Ze kan op verzoek van de betrokkene tweemaal worden verlengd, telkens met een zelfde termijn van twintig maanden.
```

### contractor-recognition-act-1991 p-02c2829138fa8c110a85be7c (context by lk-6d247d70-5872-4de5-958e-22991fd638b1)

```text
Art. 11.§ 1. [1 De tijdelijke handelsvennootschappen]1 van aannemers worden tot de uitvoering der werken toegelaten, voor zover ten minste één der deelgenoten over een erkenning beschikt die overeenstemt met de voor die werken vereiste klasse en categorie of ondercategorie of daartoe de bewijzen heeft geleverd bepaald in artikel 3, § 1, 2°, en voor zover de andere deelgenoten beantwoorden aan de voorwaarden gesteld bij artikel 4, § 1, 1°, 2°, 3°, 4° en 7°. De deelgenoten mogen in geen geval het voorwerp uitmaken van een uitsluiting, schorsing of intrekking van erkenning in de zin van artikel 19.
§ 2. [1 De tijdelijke handelsvennootschappen]1 waarvan ten minste twee deelgenoten erkend zijn in dezelfde klasse en categorie of ondercategorie of, overeenkomstig artikel 3, § 1, 2°, bewijzen aan de voorwaarden voor die erkenning te voldoen, worden geacht de vereiste erkenning te bezitten voor de uitvoering van de in de onmiddellijk hogere klasse ingedeelde werken van die categorie of ondercategorie.
De bepaling van het vorig lid vindt geen toepassing wanneer de deelgenoten van [1 de tijdelijke handelsvennootschap]1 slechts erkend zijn in de laagste klasse.
----------
(1)<W 2016-06-17/18, art. 68, 012; Inwerkingtreding : 30-06-2017>
HOOFDSTUK III. - Overdracht van de erkenning.
```

### flemish-vlarebo-2007 p-173acca20b88f796baccbcc9 (context by lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000094)

```text
Van de ontvangsten van de bronretributie voor het bodemattest wordt 25 % toegewezen aan het Bodembeschermingsfonds, vermeld in artikel 17 van het decreet van 19 december 2003 houdende bepalingen tot begeleiding van de begroting 2004.
```

### flemish-vlarebo-2007 p-9aff58caeb21fa7f9a20e3b5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000094)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1. Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.) B
1.2. Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg A
1.3. Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt B
1.4. Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer B
1.5. Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-b2f2d146a4f31e42005d325c (context by lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000094)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 3. AFVALWATER EN KOELWATER
3.6. Afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijhorende slibproductie:
3. voor de behandeling van bedrijfsafvalwater dat al of niet één of meer van de in bijlage 2C bij titel I van het VLAREM bedoelde gevaarlijke stoffen bevat in concentraties hoger dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van titel II van het Vlarem, met uitzondering van de in rubriek 3.6.5 ingedeelde inrichtingen, met een effluent:
2° van meer dan 5 m3/h tot en met 50 m3/h A
3° van meer dan 50 m3/h B
4. voor de behandeling van afvalwater aangevoerd via openbare riolen en/of collectoren met een zuiveringscapaciteit :
3° met een capaciteit van 500 tot 100.000 inwonerequivalenten O
4° met een capaciteit van 100.000 inwonerequivalenten of meer A
6. onafhankelijk geëxploiteerde installaties voor de behandeling van industrieel afvalwater ten dienste van een of meer activiteiten, aangeduid met een “R” in de zevende kolom van deze lijst, met een capaciteit van 10.000 m3 per dag of meer A
7. Een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van de indelingslijst van Vlarem I, bijlage I dd 20/09/2013 A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-c5b42a6464c57174be2f1e1a (context by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 24. LABORATORIA (al dan niet geïntegreerd in een elders ingedeelde inrichting)
24.1. Laboratoria die enige biologische of scheikundige, minerale of organische bedrijvigheid uitoefenen met het oog op opzoekingen, proeven, analyses, toepassing of ontwikkeling van producten, kwaliteitscontrole op producten, of met een didactisch doel, die door hun afvalwater een hoeveelheid gevaarlijke stoffen lozen per maand en per stof die opgenomen is in lijst I van bijlage 2C:
2° meer dan 1 kg O
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-3f004aeb39bfb58c61f35c55 (cited by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 26. LIJMEN EN NIET VOOR CONSUMPTIE BESTEMDE GELATINE
26.1. Inrichtingen voor het bereiden van lijmen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
26.2. Opslagplaatsen voor lijmen en niet voor consumptie bestemde gelatine, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 10 ton A
26.3. Inrichtingen voor de productie van gelatine en osseïne met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
```

### flemish-vlarebo-2007 p-0630d709cc90f4b2dcd70c12 (context by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-c34d266a7e5381b38b2e41d3 (context by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 48. ZEEHAVENGEBIEDEN EN HAVENS
48.1. Doorvoeropslagplaatsen gelegen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1. IMDG (International Maritime Dangerous Goods Code)-goederen
1° Opslagplaatsen voor IMDG-goederen, waaronder gevaarlijke stoffen als bedoeld in bijlage 6 (delen I en II) bij titel I van het VLAREM, in minimale hoeveelheden:
a) zoals vermeld in kolom 2 van deze bijlage 6 (opslagplaatsen waarop artikel 7, § 1 van titel I van het VLAREM van toepassing is) A
b) zoals vermeld in kolom 3 van deze bijlage 6 (VR-plichtige opslagplaats overeenkomstig artikel 7, § 3 van titel I van het VLAREM) A
2° Overige opslagplaatsen voor IMDG-goederen A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-92db4e3b25536d257e3fc1bf (cited by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 50. ZOUT (strooizout)
50. Opslagplaatsen van strooizout, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 20 ton A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-99e973e7180e48e80a4900cf (context by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 52. LOZINGEN IN GRONDWATER
52.1 Binnen de waterwingebieden en beschermingszones
52.1.1. Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:
2° indirecte lozing van bedrijfsafvalwater in grondwater O
3° niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben A
52.1.2. Binnen de beschermingszones type III: niet-elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II A
52.2. Handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:
Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:
2° indirecte lozing van bedrijfsafvalwater in grondwater O
3° niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-366465094661da4f7f0ee603 (context by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
7.14. De productie van roet waarbij organische stoffen zoals olie, teer en kraak- en destillatieresiduen worden verkoold, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-7e9f1b78f2384d2661ac935a (cited by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 16. GASSEN
16.1. De productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
b) Overige (dan gasrafinaderijen), met een productiecapaciteit van:
3° meer dan 100 Nm³/h B, I
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-375d342eac61bc2b67b183df (context by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 20. INDUSTRIËLE INRICHTINGEN DIE BEHOREN TOT BIJZONDERE CATEGORIEËN
20.1. Energie-industrie (zie ook rubriek 6)
20.1.1. De productie van cokes B, I
20.1.2. Het raffineren van ruwe aardolie
(Zie ook rubriek 1.1.) B
20.1.3. Het vergassen of vloeibaar maken van:
a) steenkool B, I
b) andere brandstoffen in installaties met een totaal nominaal thermisch ingangsvermogen van 20 MW of meer B, I
20.1.4. Installaties voor het produceren van vaste brandstoffen:
20.1.4.1 industrieel briketteren van steenkool en bruinkool met een jaarcapaciteit van:
1° 1.000 ton tot en met 10.000 ton A
2° meer dan 10.000 ton B
20.1.4.2 steenkoolwalserijen met een capaciteit van 1 ton per uur of meer; B
20.1.4.3 installaties voor de fabricage van steenkoolproducten en vaste rookvrije brandstof. B
20.2. Productie en omzetting van metalen
```

### flemish-vlarebo-2007 p-fb88e9b70b7dcae07a2b9cdb (cited by lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000006)

```text
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m3 O
```

### flemish-vlarebo-2007 p-0487c96fb04a101414e9eba5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000006)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 29. METALEN (zie ook rubriek 20.2)
29.1. Ertsen:
29.1.1. Niet in rubriek 20.2.1 begrepen inrichtingen voor het behandelen van ertsen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A, I
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A, I
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B, I
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B, I
29.1.2. Inrichtingen voor de opslag of overslag van ertsen, met uitzondering van die, vermeld in rubriek 48, met een oppervlakte van:
1° 1 tot en met 10 ha A
2° meer dan 10 ha A
29.2. De verwerking van ferro-metalen:
29.2.1. Walserijen
1° warmwalsen met een capaciteit van meer dan 20 ton ruwstaal per uur B
```

### flemish-vlarebo-2007 p-9581318fe12441d83273fc80 (context by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
2° overige walserijen B
29.2.2. Staaldraadtrekkerijen B
29.3. Non-ferrometalen:
29.3.1. Walserijen of trekkerijen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
29.4. Metaalgieterijen en metaalpoeders:
29.4.1. Gieterijen
Met gebruik van smeltkroezen, met een totaal inhoudsvermogen van:
a) 1 dm3 tot en met 1 m3 A
b) meer dan 1 m3 B
29.4.2. Metaalpoeders (inrichtingen voor het vervaardigen van) B, I
29.4.3. Inrichtingen voor het vervaardigen van metaaloxiden B, I
29.5. Metalen of voorwerpen uit metaal (bewerking of behandeling van)
29.5.2. Smederijen, andere dan deze bedoeld in rubriek 29.5.1, en inrichtingen voor het mechanisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000006, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000095, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7016b71a-2f4a-42a2-af92-000000000127, lk-7016b71a-2f4a-42a2-af92-000000000128, lk-7016b71a-2f4a-42a2-af92-000000000129, lk-7016b71a-2f4a-42a2-af92-000000000130, lk-81011fb1-884b-4f10-8937-0013f95c5ac8, lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000006, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000095, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7016b71a-2f4a-42a2-af92-000000000127, lk-7016b71a-2f4a-42a2-af92-000000000128, lk-7016b71a-2f4a-42a2-af92-000000000129, lk-7016b71a-2f4a-42a2-af92-000000000130, lk-81011fb1-884b-4f10-8937-0013f95c5ac8, lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000006, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000095, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7016b71a-2f4a-42a2-af92-000000000127, lk-7016b71a-2f4a-42a2-af92-000000000128, lk-7016b71a-2f4a-42a2-af92-000000000129, lk-7016b71a-2f4a-42a2-af92-000000000130, lk-81011fb1-884b-4f10-8937-0013f95c5ac8, lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000006, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000095, lk-81011fb1-884b-4f10-8937-0013f95c5ac8, lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
B
59.16
Extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën
1°
met een jaarlijks oplosmiddelverbruik van meer dan 10 ton
A
59.17
Vervaardiging van geneesmiddelen
1°
met een jaarlijks oplosmiddelverbruik van meer dan 50 ton
B
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60
Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2°
met een capaciteit van meer dan 10.000 m³
O
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m® O
Toelichting
```

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000006, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000095, lk-81011fb1-884b-4f10-8937-0013f95c5ac8, lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000006, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000095, lk-81011fb1-884b-4f10-8937-0013f95c5ac8, lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
Bijlage II
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000006, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000095)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000006, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000095)

```text
ART. 5.1.1. (vanaf 2026-11-03)
In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde ingedeelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte geen betrekking heeft;
d) het splitsen van een ingedeelde inrichting of activiteit in meerdere ingedeelde inrichtingen of activiteiten voor zover geen afbreuk wordt gedaan aan de definitie van een ingedeelde inrichting of activiteit, vermeld in punt 8°.
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.
```

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-7016b71a-2f4a-42a2-af92-000000000003, lk-7016b71a-2f4a-42a2-af92-000000000006, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000095)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-vlarebo-2007 p-5cade6f85b76336e5eb0d9e0 (context by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
Met behoud van de toepassing van artikel 76 van de Vlaamse Codex Overheidsfinanciën van 29 maart 2019, kan de OVAM in de volgende gevallen de uitbetaalde cofinanciering geheel of gedeeltelijk terugvorderen:
1° bij vaststelling dat de cofinanciering uitbetaald is op basis van onjuiste of onvolledige gegevens, opgenomen in de aanvraag tot cofinanciering;
2° bij vaststelling dat de bepalingen, vastgesteld bij of krachtens het Bodemdecreet, niet zijn nageleefd bij de uitvoering van het beschrijvend bodemonderzoek.
In geval van terugvordering wordt de Europese referentievoet voor terugvordering van onrechtmatig verleende staatssteun toegepast.
```

### flemish-vlarebo-2007 p-7070783f5b21753df632941f (cited by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :
1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;
2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.
In de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :
1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :
a) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;
b) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;
2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;
3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;
4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.
Het nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-3f2d99b657b6a45f74ca1c09 (context by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
§ 2. ...
```

### flemish-soil-decree-2006 p-d6f426300e5d99da503f20f1 (context by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
...
```

### flemish-soil-decree-2006 p-5ec9643f4e6c5838931d3e99 (cited by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:
1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;
2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.
De bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM.
```

### flemish-soil-decree-2006 p-ebd4450c8c76bf131a38bf47 (cited by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:
1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;
2° voor de risicogronden, vermeld in paragraaf 1, 2° :
a) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;
b) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;
c) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027.
```

### flemish-soil-decree-2006 p-bb2dea57996875406ae9a152 (cited by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:
1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;
2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;
3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;
4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°.
De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren. De OVAM onderzoekt het gemotiveerd standpunt van de ontvankelijke aanvraag en oordeelt of de eigenaar voldoet aan de vrijstellingsvoorwaarden. De OVAM stelt de eigenaar in kennis van haar beslissing binnen een termijn van negentig dagen na ontvangst van de aanvraag.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9b269763a12d276b4dec9e91 (context by lk-7016b71a-2f4a-42a2-af92-000000000003)

```text
§ 4. Als de eigenaar van de risicogrond vrijstelling van de bodemonderzoeksplicht heeft verkregen, gaat die vrijstelling op het moment van de overdracht van de grond van rechtswege over op de verwerver als die de risico-inrichtingen niet zelf heeft geëxploiteerd op de grond.
```

### flemish-vlarebo-2007 p-0d4e61040bc680532b01e772 (context by lk-7016b71a-2f4a-42a2-af92-000000000006)

```text
7° Suikerfabrieken met een productiecapaciteit van 500 ton of meer per dag O
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-fde99cdc8520bd4f2b384fa7 (context by lk-7016b71a-2f4a-42a2-af92-000000000095)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 6. BRANDSTOFFEN
6.1. Inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
6.2. Opslagplaatsen voor vaste brandstoffen, met uitzondering van deze bedoeld onder rubriek 48:
1° in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
a) maximaal 2,5 ha O
b) meer dan 2,5 ha A
2° in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
a) maximaal 10 ha O
b) meer dan 10 ha A
```

### flemish-vlarebo-2007 p-ee7ff1a03f81626150843c72 (cited by lk-7016b71a-2f4a-42a2-af92-000000000095)

```text
6.3. Bovengrondse opslag van fossiele brandstoffen met een oppervlakte van 25 ha of meer. B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-1174c405435ddec8c976fdad (context by lk-7016b71a-2f4a-42a2-af92-000000000095)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 11. DRUKKERIJEN EN GRAFISCHE INDUSTRIE (drukken op papier, weefsel, metaal, kunststoffen, enz., fotografische bewerkingen, boekbinden)
11.1. Inrichtingen voor het drukken in de ruimste zin, inzonderheid hoogdruk, vlakdruk, diepdruk, flexodruk, zeefdruk, uitvlokken, fotokopie, microfilm, planafdruk, aanmaken van gedrukte schakelingen, elektronische druk, dit op papier, metaal, glas (behalve de versiering van hol glas), plastiek, weefsel en alle andere metalen.
Met een geïnstalleerde totale drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
11.2. Zetten, voorbereidingen en afwerkingen van de grafische industrie zoals het grafisch ontwerpen, het zetten en opmaken, de fotoreprografie, de clicherie, het graveren van platen en stempels, het binden, het afwerken en de veredeling, met inbegrip van labo's voor foto-ontwikkeling:
met een geïnstalleerde totale drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
```

### flemish-vlarebo-2007 p-ee374e41aeb1d57d6b01e3dd (context by lk-7016b71a-2f4a-42a2-af92-000000000095, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
A
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
6.2.
Opslagplaatsen voor vaste brandstoffen, met uitzondering van deze bedoeld onder rubriek 48:
1°
in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
a)
maximaal 2,5 ha
O
b)
meer dan 2,5 ha
A
2°
in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
```

### flemish-vlarebo-2007 p-cc72a99eed87cdff45e18dbf (cited by lk-7016b71a-2f4a-42a2-af92-000000000095)

```text
a)
maximaal 10 ha
O
b)
meer dan 10 ha
A
6.3.
Bovengrondse opslag van fossiele brandstoffen met een oppervlakte van 25 ha of meer.
B
Rubriek 7. CHEMICALIËN (zie ook rubrieken 17 en 20.4)
7.1
Niet elders ingedeelde inrichtingen, voor de productie of behandeling van organische of anorganische chemicaliën waarbij, gebruik gemaakt wordt van:
• alkylering
• aminering met ammoniak
• carbonylering
• condensatie
• dehydrogenering
• verestering
• halogenering en fabricage van halogenen
• hydrogenering
```

### flemish-vlarebo-2007 p-1037ae73c3a5d681021b8b00 (context by lk-7016b71a-2f4a-42a2-af92-000000000095)

```text
• hydrolyse
• oxidatie
• polymerisatie
• ontzwaveling, synthese en omzetting van zwavelhoudende verbindingen
• nitrering en synthese van stikstofhoudende verbindingen
• synthese van fosforhoudende verbindingen
• distillatie
• extractie
• solvatie
• menging
met een jaarcapaciteit:
1°
tot en met 1.000 ton
B
2°
van meer dan 1.000 ton tot en met 10.000 ton
B
3°
van meer dan 10.000 ton
B
```

### flemish-vlarebo-2007 p-864ee21f1c7656767cdd93b1 (cited by lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
a) monostortplaatsen voor baggerspecie en/of ruimingsspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur A, I
c) opslag van sub a) bedoelde baggerspecie en/of ruimingsspecie in afwachting van behandeling A, I
d) mechanische, fysisch-chemische en/of biologische behandeling van sub a) bedoelde baggerspecie en/of ruimingsspecie A, I
2.3.9. Installaties voor de verwijdering van niet-gevaarlijke afvalstoffen, met een capaciteit van meer dan 50 ton per dag, met uitzondering van de installaties, vermeld in 2.4.3, a), i en ii. A
2.3.11. Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:
a) geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval; A, I
b) een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd; A, I
2.4. Afvalbeheer in het kader van industriële emissies
2.4.1. De verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten:
a) biologische behandeling;
b) fysisch-chemische behandeling;
c) mengen of vermengen voorafgaand aan een van de onder rubriek 2.4.1 en 2.4.2 vermelde behandelingen;
d) herverpakking voorafgaand aan een van de onder rubriek 2.4.1 en 2.4.2 vermelde behandelingen;
e) terugwinning/regeneratie van oplosmiddelen;
f) recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen;
g) regeneratie van zuren of basen;
h) terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan;
i) terugwinning van bestanddelen uit katalysatoren;
j) herraffinage van olie en ander hergebruik van olie;
k) opslag in waterbekkens.
```

### flemish-vlarebo-2007 p-ed03268162a6e284f069ec81 (cited by lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
B
2.4.2. De verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
a) niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur; A
b) gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag. B
2.4.3. a) de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
1° biologische behandeling; A
2° fysisch-chemische behandeling; A
3° voorbehandeling van afval voor verbranding of meeverbranding; A
4° behandeling van slakken en as; B
5° behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan. B
b) nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
(Als de behandeling van het afval beperkt blijft tot anaërobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
1° biologische behandeling; A
2° voorbehandeling van afval voor verbranding of meeverbranding; A
3° behandeling van slakken en as; B
4° behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan. B
2.4.4. Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen. B
2.4.5. Tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4. vallen, in afwachting van de behandelingen, vermeld onder rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 , met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van productie die aan inzameling voorafgaat. B
2.4.6. Ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton. B
2.4.7. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag. A
```

### flemish-vlarebo-2007 p-4b62adab5e717eb82d53e244 (cited by lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-3a3cdf867b23d11a83f77919 (context by lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60 Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2° met een capaciteit van meer dan 10.000 m³ O
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-69d966f71da0e8828495b495 (cited by lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 2. AFVALSTOFFEN
2. Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1 Opslag en overslag van afvalstoffen
2.1.1. Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden A
2.1.2. Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b) meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten A
c) meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is A
2.1.3. Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan een toepassing als vermeld in het Bodemdecreet en het Vlarebo.
1° met een capaciteit van maximaal 10.000 m3 O
2° met een capaciteit van meer dan 10.000 m3 A
2.2 Opslag en nuttige toepassing van afvalstoffen
2.2.1. Opslag en sortering van:
a) inerte afvalstoffen A
b) selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (containerpark).
```

### flemish-vlarebo-2007 p-2a3db7343f2b9138aa331d20 (context by lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen A
c) niet gevaarlijke afvalstoffen bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw en sloopafval, met een opslagcapaciteit van:
1° maximaal 100 ton A
2° meer dan 100 ton B
d) andere niet gevaarlijke afvalstoffen, met een opslagcapaciteit van :
1° maximaal 100 ton A
2° meer dan 100 ton A
e) gevaarlijke afvalstoffen, uitgezonderd de in subrubriek 2.2.1, b) ingedeelde inrichtingen, met een opslagcapaciteit van:
2° meer dan 1 ton voor afvalstoffen andere dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B
3° meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B
2.2.2. Opslag en mechanische behandeling van:
a) inerte afvalstoffen, met een opslagcapaciteit van:
1° maximaal 1.000 m³ A
2° meer dan 1.000 m³ A
b) niet gevaarlijke afvalstoffen uit 2.2.1.c., met een opslagcapaciteit van:
1° maximaal 100 ton A
2° meer dan 100 ton B
c) niet gevaarlijk schroot, met een opslagcapaciteit van:
1° maximaal 10 ton O
2° meer dan 10 ton tot en met 100 ton A
```

### flemish-vlarebo-2007 p-6eb8cbd8867e4d5b38d788c1 (context by lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 4. BEDEKKINGSMIDDELEN (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
4.1. Inrichtingen voor de productie van lak, verf, drukinkten en/of pigmenten alsmede voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
2° meer dan 10 kW tot en met 200 kW B, I
3° meer dan 200 kW B, I
4.2 Inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling B
4.3. Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen
a) Inrichtingen voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsmede inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:
1° i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
2° i) meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
3° meer dan 200 kW A
b) Inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen, met een geïnstalleerde totale drijfkracht van:
1) i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
```

### flemish-vlarebo-2007 p-65bea184d5d14c0141525a99 (context by lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
behandeling van slakken en as;
B
5°
behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan.
B
b)
nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
(Als de behandeling van het afval beperkt blijft tot anaërobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
1°
biologische behandeling;
A
2°
voorbehandeling van afval voor verbranding of meeverbranding;
A
3°
behandeling van slakken en as;
B
4°
behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan.
B
```

### flemish-vlarebo-2007 p-6c42be50ae432ae1e943743f (cited by lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
2.4.4.
Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen.
B
2.4.5.
Tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4. vallen, in afwachting van de behandelingen, vermeld onder rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 , met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van productie die aan inzameling voorafgaat.
B
2.4.6.
Ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton.
B
2.4.7.
De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag.
A
Rubriek 3. AFVALWATER EN KOELWATER
3.6.
Afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijhorende slibproductie:
3.
voor de behandeling van bedrijfsafvalwater dat al of niet één of meer van de in bijlage 2C bij titel I van het VLAREM bedoelde gevaarlijke stoffen bevat in concentraties hoger dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van titel II van het Vlarem, met uitzondering van de in rubriek 3.6.5 ingedeelde inrichtingen, met een effluent:
2°
van meer dan 5 m3/h tot en met 50 m3/h
A
```

### flemish-vlarebo-2007 p-068d7820ee369a04e469000a (context by lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
3°
van meer dan 50 m3/h
B
4.
voor de behandeling van afvalwater aangevoerd via openbare riolen en/of collectoren met een zuiveringscapaciteit :
3°
met een capaciteit van 500 tot 100.000 inwonerequivalenten
O
4°
met een capaciteit van 100.000 inwonerequivalenten of meer
A
6.
onafhankelijk geëxploiteerde installaties voor de behandeling van industrieel afvalwater ten dienste van een of meer activiteiten, aangeduid met een “R” in de zevende kolom van deze lijst, met een capaciteit van 10.000 m3 per dag of meer
A
7.
Een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van de indelingslijst van Vlarem I, bijlage I dd 20/09/2013
A
Rubriek 4. BEDEKKINGSMIDDELEN (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
4.1.
Inrichtingen voor de productie van lak, verf, drukinkten en/of pigmenten alsmede voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarebo-2007 p-b1f580e7776e7b703968adb6 (context by lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
g) waterzuiveringsslib A
2.3.5. Opslag en reiniging van metalen recipiënten door uitbranden B
2.3.6. Stortplaatsen, andere dan die vermeld in rubriek 2.3.7, van:
Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voorzover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem, mergel en grindafzettingen) is geen stortactiviteit0
a) Categorie 3: stortplaats voor inerte afvalstoffen
1) stortplaats voor inerte afvalstoffen A, I
2) monostortplaats voor inerte afvalstoffen A, I
b) Categorie 2: stortplaats voor niet gevaarlijke afvalstoffen
1) stortplaats voor gemengde niet-gevaarlijke huishoudelijke vaste afvalstoffen met hoog gehalte aan organisch/bioafbreekbaar en anorganisch afval B, I
2) stortplaats voor voornamelijk organisch niet-gevaarlijke afvalstoffen B, I
3) stortplaats voor anorganische niet-gevaarlijke afvalstoffen met laag organisch/bioafbreekbaar gehalte B, I
4) monostortplaats voor niet-gevaarlijke afvalstoffen, andere dan inerte afvalstoffen B, I
5) stortplaats voor niet-gevaarlijke afvalstoffen van iedere andere oorsprong die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet gevaarlijk afval (criteria: zie afdeling 5.2.4 van titel II van het VLAREM) B, I
6) stortplaats voor stabiele, niet-reactieve gevaarlijke afvalstoffen (bij voorbeeld verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de onder 5° vermelde niet gevaarlijke afvalstoffen, en die voldoen aan de relevante aanvaardingscriteria (criteria: zie afdeling 5.2.4 van titel II van het VLAREM); die gevaarlijke afvalstoffen worden niet gestort in cellen die voor biologisch afbreekbare niet gevaarlijke afvalstoffen bestemd zijn B, I
c) Categorie 1: stortplaats voor gevaarlijke afvalstoffen
1) stortplaats voor gevaarlijke afvalstoffen die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor gevaarlijke afvalstoffen (criteria: zie afdeling 5.2.4 van titel II van het VLAREM) B, I
2) monostortplaats voor gevaarlijke afvalstoffen B, I
3) monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B, I
4) Ondergrondse opslagplaats voor gevaarlijke afvalstoffen B, I
2.3.7. Opslag, behandeling en verwijdering van baggerspecie met uitzondering van het ter plaatse uitspreiden van niet-verontreinigde ruimingsspecie
```

### flemish-vlarebo-2007 p-670f7b4066f693413d7e9a50 (context by lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
In de gemeentelijke inventaris wordt minstens de volgende informatie over een grond opgenomen en beheerd :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het coördinatenstelsel dat in het Vlaamse Gewest gehanteerd wordt en dat onweerlegbaar de ligging ten opzichte van de perceelgrenzen bepaalt;
2° de inrichtingen, vermeld in artikel 22, die op de grond gevestigd zijn of waren :
a) nummer, beschrijving en categorie van de inrichting, zoals ingedeeld in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
b) start- en einddatum van de exploitatie van de inrichting, als die informatie beschikbaar is;
3° de identiteit van de eigenaar.
```

### flemish-vlarebo-2007 p-30d19601cf2c99135f1bf068 (cited by lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de tien jaar.
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (context by lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-0d986d75fe995ccf0ddf52a2 (cited by lk-7016b71a-2f4a-42a2-af92-000000000127, lk-7016b71a-2f4a-42a2-af92-000000000128, lk-7016b71a-2f4a-42a2-af92-000000000129, lk-7016b71a-2f4a-42a2-af92-000000000130)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 17. GEVAARLIJKE PRODUCTEN
17.2. Industriële activiteiten en opslagplaatsen met risico's van zware ongevallen (EU-richtlijn 96/82/EG van 9 december 1996 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken) :
17.2.1. inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 2, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...] B
17.2.2. VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 3, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...] B
17.3. Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten.
Voor de toepassing van deze rubriek worden als "gevaarlijke producten" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM
17.3.1. Inrichtingen voor de industriële productie van zeer giftige, giftige, zeer licht ontvlambare, licht ontvlambare, ontplofbare of milieugevaarlijke stoffen met een jaarcapaciteit:
1° tot en met 10 ton A
2° van meer dan 10 ton B
17.3.2. Inrichtingen voor de opslag voor zeer giftige, giftige en ontplofbare stoffen met uitzondering van deze bedoeld onder rubriek 48, met een opslagcapaciteit van:
2° meer dan 100 kg tot en met 1 ton A
3° meer dan 1 ton B
17.3.3. Opslagplaatsen voor oxiderende, schadelijke, corrosieve en irriterende stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2° a) meer dan 10.000 kg tot en met 50.000 kg wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 1.000 kg tot en met 50.000 kg, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
```

### flemish-vlarebo-2007 p-b2075cef9c8355601bbc0150 (cited by lk-7016b71a-2f4a-42a2-af92-000000000127, lk-7016b71a-2f4a-42a2-af92-000000000128, lk-7016b71a-2f4a-42a2-af92-000000000129, lk-7016b71a-2f4a-42a2-af92-000000000130)

```text
3° meer dan 50.000 kg B
17.3.4. Opslagplaatsen voor zeer licht ontvlambare en licht ontvlambare vloeistoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2° a) bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag
1) meer dan 1 000 l tot en met 30 000 l wanneer de inrichting volledig is gelegen in een industriegebied A
2) meer dan 500 l tot en met 30 000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3) meer dan 30 000 l B
b) bij uitsluitend bovengrondse opslag
1) meer dan 1 000 l tot en met 30 000 l wanneer de inrichting volledig is gelegen in een industriegebied O
2) meer dan 500 l tot en met 30 000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
3) meer dan 30 000 l A
17.3.5. Opslagplaatsen voor ontvlambare vloeistoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2° a) meer dan 5 000 l tot en met 100 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag A
b) meer dan 5 000 l tot en met 100 000 l bij uitsluitend bovengrondse opslag O
3° a) meer dan 100 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag B
b) meer dan 100 000 l bij uitsluitend bovengrondse opslag A
17.3.6. Opslagplaatsen voor vloeistoffen met een ontvlammingspunt hoger dan 55°C, maar dat 100°C niet overtreft, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2° a) meer dan 20 000 l tot en met 500 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag A
b) meer dan 20 000 l tot en met 500 000 l bij uitsluitend bovengrondse opslag O
3° a) meer dan 500 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag B
b) meer dan 500 000 l bij uitsluitend bovengrondse opsla A
```

### flemish-vlarebo-2007 p-bdab7fe1d0a8f2a5433d34c0 (cited by lk-7016b71a-2f4a-42a2-af92-000000000127, lk-7016b71a-2f4a-42a2-af92-000000000128, lk-7016b71a-2f4a-42a2-af92-000000000129, lk-7016b71a-2f4a-42a2-af92-000000000130)

```text
17.3.7. Opslagplaatsen voor vloeistoffen met een ontvlammingspunt hoger dan 100° C, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2° a) meer dan 50 000 l tot en met 5 000 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag A
b) meer dan 50 000 l tot en met 5 000 000 l bij uitsluitend bovengrondse opslag O
3° a) meer dan 5 000 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag B
b) meer dan 5 000 000 l bij uitsluitend bovengrondse opslag A
17.3.8. Opslagplaatsen voor milieugevaarlijke stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een opslagcapaciteit van:
2° meer dan 1 ton tot en met 100 ton A
3° meer dan 100 ton B
17.3.9. Brandstofverdeelinstallaties voor motorvoertuigen, zijnde installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen bestemd voor de voeding van de erop geïnstalleerde motor(en) :
3° Inrichtingen die niet ingedeeld zijn in rubriek 17.3.9.1° en 2° B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-8321c7c4196dfeb5727f7fc3 (context by lk-7016b71a-2f4a-42a2-af92-000000000127, lk-7016b71a-2f4a-42a2-af92-000000000128, lk-7016b71a-2f4a-42a2-af92-000000000129, lk-7016b71a-2f4a-42a2-af92-000000000130)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 15. GARAGES, PARKEERPLAATSEN EN HERSTELLINGSWERKPLAATSEN VOOR MOTORVOERTUIGEN
15.2. Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.3 en 15.5 A
15.3. Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.5, met gebruik van meer dan:
1° 10 schouwputten of hefbruggen, wanneer de inrichting volledig is gelegen in een industriegebied A
2° 4 schouwputten of hefbruggen, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub 1° vermelde industriegebied A
15.5. STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN A
15.6. Het al dan niet overdekt stallen van geaccidenteerde voertuigen van:
1° maximaal 25 geaccidenteerde voertuigen A
2° meer dan 25 geaccidenteerde voertuigen B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-c8512dfdf7493305c2d91025 (context by lk-7016b71a-2f4a-42a2-af92-000000000127, lk-7016b71a-2f4a-42a2-af92-000000000128, lk-7016b71a-2f4a-42a2-af92-000000000129, lk-7016b71a-2f4a-42a2-af92-000000000130)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 19. HOUT
19.1. Fineer-, triplex-, houtvezel- en spaanderplaatfabrieken, van hout e.d., andere dan deze bedoeld in rubriek 19.2, met een geïnstalleerde totale drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
19.2. Vervaardiging van houtvezelplaten en andere platen hoofdzakelijk samengesteld van hout e.d. gefabriceerd volgens een nat procédé met een geïnstalleerde totale drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
19.4. Inrichtingen voor het chemisch behandelen van hout en soortgelijke producten, andere dan deze bedoeld in rubriek 19.8:
1° installaties voor houtverduurzaming met een jaarlijks oplosmiddelenverbruik van maximum 25 ton met:
producten met minder dan 150 g VOS/l op emulsie- of dispersiebasis door instrijken/indompeling of drenking in een bad toegepast in een houtverduurzamingsstation waaraan de technische goedkeuring ATG van de Belgische Unie voor de technische goedkeuring in de bouw (BUtgb) is toegekend O
2° andere installaties voor houtverduurzaming A
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-a96477ec10a87fd8cce3a166 (context by lk-7016b71a-2f4a-42a2-af92-000000000127, lk-7016b71a-2f4a-42a2-af92-000000000128, lk-7016b71a-2f4a-42a2-af92-000000000129, lk-7016b71a-2f4a-42a2-af92-000000000130)

```text
ART. 601. (vanaf )
In artikel 62 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, worden de woorden “De exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, opgenomen in bijlage 1 van VLAREM I, met de letter A zijn aangeduid” vervangen door de woorden “De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag”.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9ef6a53ca97cb0acd1abbec6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000127, lk-7016b71a-2f4a-42a2-af92-000000000128, lk-7016b71a-2f4a-42a2-af92-000000000129, lk-7016b71a-2f4a-42a2-af92-000000000130)

```text
ART. 602. (vanaf 2014-10-04)
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt een bijlage 1 ingevoegd, die als bijlage 11 bij dit besluit is gevoegd.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-a6b96a8dab68b2f48b8a1f4d (context by lk-7016b71a-2f4a-42a2-af92-000000000127, lk-7016b71a-2f4a-42a2-af92-000000000128, lk-7016b71a-2f4a-42a2-af92-000000000129, lk-7016b71a-2f4a-42a2-af92-000000000130)

```text
ART. 603. (vanaf )
In artikel 1 van bijlage VII van het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, vervangen bij het besluit van de Vlaamse Regering van 30 april 2009 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1°de regels
4.2.5.2.1, § 4 | De exploitant moet de resultaten van de uitgevoerde metingen bijhouden in een meetdossier dat steeds ter inzage van de toezichthoudende ambtenaren ligt.
4.2.5.3.1, § 4 | De exploitant moet de resultaten van de uitgevoerde metingen bijhouden in een meetdossier dat steeds ter inzage van de toezichthoudende ambtenaren ligt.
worden vervangen door de regels:
4.2.5.2.1, §4 | De exploitant houdt deze goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
4.2.5.3.1, §4 | De exploitant houdt deze goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
2° tussen de regel
5.9.11.1 | De exploitant houdt een register bij zoals bedoeld in artikel 10 (Register van dierlijke mestproductie) en 11 (Register van afzet van de nutriënten P2O5 en N uit meststoffen) van het besluit van 26 mei 2000 ter uitvoering van sommige artikelen van het decreet van 23 januari 1991 inzake de bescherming van het leefmilieu tegen de verontreiniging door meststoffen.
en de regel
5.16.3.3, § 2, 1° | De exploitant houdt een attest ter beschikking van de toezichthoudende ambtenaar dat is opgesteld door de constructeur of een milieudeskundige, erkend in de discipline toestellen en installaties onder druk en/of in de discipline houders voor gassen of gevaarlijke stoffen,
wordt de volgende regel ingevoegd:
5.16.2.2.4 | Dit attest wordt ter inzage gehouden van de toezichthouder.
5.29.0.6, § 1, 3°, derde lid | Het tijdstip en uitvoerder van de metingen worden uiterlijk 72 uur voor de aanvang van de metingen per faxbericht gemeld aan de toezichthoudende overheid.
“;
3° tussen de regel
en de regel
5.32.2.2bis, § 1, 3°, eerste lid | Op initiatief en op kosten van de exploitant wordt ofwel LAeq,15min, ofwel LAmax,slow continu gemeten door middel van meetapparatuur die voldoet aan de vereisten, vermeld in artikel 2 van bijlage 5.32.2.2bis. Het geluidsniveau is tijdens de muziekactiviteit continu zichtbaar voor en wordt continu bewaakt door de exploitant of door een door hem aangestelde persoon.
wordt de volgende regel ingevoegd:
```

### flemish-vlarebo-2007 p-3cd2049d10a34e66593de49b (context by lk-7f3e39cc-e918-4491-a7e2-f38299378b16, lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
29.5.8. Inrichting voor het uitstampen van metalen door middel van springstoffen O
29.5.9. Installaties voor de verwerking van ferrometalen door:
- warmwalsen;
- koudwalsen van vlakke platen;
- smeden met hamers;
- het aanbrengen van deklagen van gesmolten metaal;
met een productiecapaciteit van 100.000 ton per jaar of meer. B
29.5.10. Thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
2° Overige:
a) tot en met 0,2 MW, waarbij wel een of meer van de in 29.5.10.2.1° vermelde verwijderingsactiviteiten plaatsvinden; O
b) meer dan 0,2 MW. A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (cited by lk-7f3e39cc-e918-4491-a7e2-f38299378b16, lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (context by lk-7f3e39cc-e918-4491-a7e2-f38299378b16, lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-d3dd41999c4ea68c3bfe54d5 (context by lk-7f3e39cc-e918-4491-a7e2-f38299378b16)

```text
Art. 21. In artikel 68, § 1, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 7 maart 2008, wordt punt 2° vervangen door wat volgt:
"2° een vertegenwoordiger van beheerders van erkende natuurreservaten of als er geen dergelijke vertegenwoordiger is, een vertegenwoordiger van een erkende bosgroep in het gebied waarvoor een natuurrichtplan is opgesteld;".
HOOFDSTUK 5. - Wijzigingen van het VLAREBO-besluit van 14 december 2007
```

### flemish-environment-technical-amending-decree-2026-10-16 p-1612002cee4a8046ecec32ac (cited by lk-7f3e39cc-e918-4491-a7e2-f38299378b16)

```text
Art. 22. In artikel 62 van het VLAREBO-besluit van 14 december 2007, gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014 en 10 februari 2017, wordt de zinsnede "de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO'" vervangen door de zinsnede "kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid,".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-d4f8dde7c5de25cdcafcbd45 (context by lk-7f3e39cc-e918-4491-a7e2-f38299378b16)

```text
Art. 23. In artikel 135 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 16 maart 2018 en 6 december 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt de zinsnede "bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidiëringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister," vervangen door de woorden "minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister".
2° in het tweede lid wordt de zinsnede "bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidiëring indienen bij de Vlaamse Regering, per adres van de minister," vervangen door de zinsnede "op digitale wijze een aanvraag tot subsidiëring indienen bij de minister,".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-f7256827d9c91e8361726c4c (context by lk-7f3e39cc-e918-4491-a7e2-f38299378b16)

```text
Art. 70. De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Brussel, 16 oktober 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Omgeving en Landbouw,
J. BROUNS
```

### flemish-environment-technical-amending-decree-2026-10-16 p-1c39761fa44d1b10bf4d56bf (cited by lk-7f3e39cc-e918-4491-a7e2-f38299378b16)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2026/10/16/2026008436/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026
JUSTEL - Geconsolideerde wetgeving
```

### flemish-environment-technical-amending-decree-2026-10-16 p-3de8c3d018b2c75f37b60e31 (context by lk-7f3e39cc-e918-4491-a7e2-f38299378b16)

```text
Externe link
Raad van State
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

### special-act-institutional-reform-1980-08-08 p-cc6ee01ba2629ecd67edd4db (context by lk-7f3e39cc-e918-4491-a7e2-f38299378b16)

```text
Art. 83. § 1. De (Regering), in de tot de bevoegdheid van de Gemeenschap of het Gewest behorende aangelegenheden : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° Beraadslaagt over ieder ontwerp van decreet of van koninklijk besluit of besluit, al naar het geval;
2° Stelt de bestemming van de begrotingskredieten voor;
3° Ontwerpt en coördineert het beleid van de Gemeenschap of het Gewest.
§ 2. Het beraad in de (Regering) komt in de plaats van het bij wet of koninklijk besluit voorgeschreven overleg in de Ministerraad of in een nationaal Ministercomité, telkens als het om een zaak gaat die tot de bevoegdheid van de (Regering) behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
§ 3. De bevoegdheden toegewezen aan een Minister bij wet, bij decreet of bij koninklijk besluit, worden uitgeoefend door de (Regering), telkens als het om een zaak gaat die tot de bevoegdheid van deze laatste behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Afdeling 4. _ Bekendmaking en inwerkingtreding van de besluiten.
```

### special-act-institutional-reform-1980-08-08 p-1fa46494327cc1183e91413e (cited by lk-7f3e39cc-e918-4491-a7e2-f38299378b16)

```text
Art. 84.De bekendmaking en de inwerkingtreding van de besluiten van de (Regeringen) geschieden als volgt : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° De besluiten van de (Regeringen) worden in het Belgisch Staatsblad bekendgemaakt met een vertaling in het Frans of in het Nederlands, naargelang van het geval. De besluiten van de (Waalse Regering) worden bekendgemaakt met bovendien een vertaling in het Duits. [1 Bij het verrichten van het vertaalwerk in het Duits houdt men rekening met de regels inzake terminologie zoals het bevoegde orgaan van de Duitstalige Gemeenschap ze heeft vastgelegd.]1 <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Wanneer zij geen belang hebben voor de algemeenheid van de burgers, mogen de in het eerste lid bedoelde besluiten evenwel bij uittreksel bekendgemaakt worden of het voorwerp zijn van een gewone vermelding in het Belgisch Staatsblad; wanneer hun bekendmaking geen openbaar nut heeft, mag daarvan afgezien worden.
2° De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen.
De besluiten waarvan kennis is gegeven aan de belanghebbenden, worden verbindend zodra daarvan kennis is gegeven of vanaf de bekendmaking, als deze voorafgaat.
----------
(1)<W 2024-01-24/05, art. 4, 061; Inwerkingtreding : 01-02-2024>
```

### special-act-institutional-reform-1980-08-08 p-c2f8bcc6679ec37218cf662c (context by lk-7f3e39cc-e918-4491-a7e2-f38299378b16)

```text
Art. 85. (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
```

### flemish-vlarebo-2007 p-42c76697d5a57ad55e198e42 (context by lk-81011fb1-884b-4f10-8937-0013f95c5ac8)

```text
de conservering van hout en houtproducten met behulp van chemische stoffen met een productiecapaciteit van meer dan 75 m³ per dag, met uitzondering van de behandeling die uitsluitend gericht is op het voorkomen van sapvlekken
B
Rubriek 20. INDUSTRIËLE INRICHTINGEN DIE BEHOREN TOT BIJZONDERE CATEGORIEËN
20.1.
Energie-industrie (zie ook rubriek 6)
20.1.1.
De productie van cokes
B,I
20.1.2.
Het raffineren van ruwe aardolie
(Zie ook rubriek 1.1.)
B
20.1.3.
Het vergassen of vloeibaar maken van:
a)
steenkool
B,I
b)
andere brandstoffen in installaties met een totaal nominaal thermisch ingangsvermogen van 20 MW of meer
B,I
```

### flemish-vlarebo-2007 p-b6f54b4f5555349ba6bdca58 (cited by lk-81011fb1-884b-4f10-8937-0013f95c5ac8)

```text
20.1.4.
Installaties voor het produceren van vaste brandstoffen:
20.1.4.1
industrieel briketteren van steenkool en bruinkool met een jaarcapaciteit van:
1°
1.000 ton tot en met 10.000 ton
A
2°
meer dan 10.000 ton
B
20.1.4.2
steenkoolwalserijen met een capaciteit van 1 ton per uur of meer;
B
20.1.4.3
installaties voor de fabricage van steenkoolproducten en vaste rookvrije brandstof.
B
20.2.
Productie en omzetting van metalen
20.2.2.
De productie van ruw ijzer of staal (primaire of secundaire smelting) met inbegrip van continugieten met een capaciteit van:
```

### flemish-vlarebo-2007 p-b3b6c37772b1182450375ee9 (context by lk-81011fb1-884b-4f10-8937-0013f95c5ac8)

```text
1°
500 kg tot 2,5 ton per uur
O
2°
meer dan 2,5 ton per uur
A
20.2.3.
Het smelten van ferrometalen met een productiecapaciteit per dag van:
1°
1 ton tot en met 5 ton
O
2°
meer dan 5 ton tot en met 20 ton
O
3°
meer dan 20 ton
A
20.2.4.
Het smelten, met inbegrip van het legeren, van non-ferrometalen, inclusief terugwinningsproducten en het gieten van non-ferrometalen met een smeltcapaciteit per dag van:
a)
```

### flemish-vlarebo-2007 p-7f621760f385383ec722e5c9 (cited by lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
42.5.
Spoorwegmaterieelfabrieken
A
Rubriek43. STOOKINSTALLATIES
43.1.
Het stoken in installaties, met uitzondering van stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van:
3°
meer dan 5.000 kW
A
43.3.
Het stoken in installaties, inclusief stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van 50 MW of meer
A
43.4
Installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of huishoudelijk afval.
A
Rubriek44. VETTEN, WASSEN, OLIEN, PARAFFINE, GLYCERINE, STEARINE, HARSEN EN ANDERE NIET VOOR VOEDING BESTEMDE SOORTGELIJKE PRODUCTEN (zie ook rubriek 2.1.1)
44.1.
Vetsmelterijen met een geïnstalleerde totale drijfkracht van:
2°
meer dan 200 kW
```

### flemish-vlarebo-2007 p-930b5bb9a65680fa9807228a (context by lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
A
44.2.
Inrichtingen voor het vervaardigen of behandelen van plantaardige en/of dierlijke oliën en vetten, wassen, of andere niet-eetbare vetstoffen, andere dan deze bedoeld in rubriek 44.1, met een geïnstalleerde totale drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
Rubriek45. VOEDINGS- EN GENOTMIDDELENINDUSTRIE (opslag, bewerking of verwerking van dierlijke en plantaardige producten)
45.1.
De exploitatie van slachthuizen:
```

### flemish-vlarebo-2007 p-9f26d8c07550e504acd7167d (context by lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-a3f66502d41785206c6716b9 (cited by lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 43. STOOKINSTALLATIES
43.1. Het stoken in installaties, met uitzondering van stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van:
3° meer dan 5.000 kW A
43.3. Het stoken in installaties, inclusief stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van 50 MW of meer A
43.4 Installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of huishoudelijk afval. A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-0861125f862c4beb31c8be33 (context by lk-81b07b52-33ee-41e1-b31c-ad6246415d89)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 44. VETTEN, WASSEN, OLIEN, PARAFFINE, GLYCERINE, STEARINE, HARSEN EN ANDERE NIET VOOR VOEDING BESTEMDE SOORTGELIJKE PRODUCTEN (zie ook rubriek 2.1.1)
44.1. Vetsmelterijen met een geïnstalleerde totale drijfkracht van:
2° meer dan 200 kW A
44.2. Inrichtingen voor het vervaardigen of behandelen van plantaardige en/of dierlijke oliën en vetten, wassen, of andere niet-eetbare vetstoffen, andere dan deze bedoeld in rubriek 44.1, met een geïnstalleerde totale drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

