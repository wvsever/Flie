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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 937631fb930fad1edfe3cc6628e459856a8b67a7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 937631fb930fad1edfe3cc6628e459856a8b67a7"
 }
]
```

## lk-38d87488-c302-4510-a53b-ead92d96fd46

- inputSha256: `bc35433703199da98369ca45303118bbe782a6f1cda40e43bdeca65cd66337b7`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-96b304cae3af762884f18318 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-00a06159517ec6b08d0fb67b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-572f29ada8a44137465a8fec (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-38d87488-c302-4510-a53b-ead92d96fd46","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row W2 (acts and works on the public domain of roads, railways and watercourses): placing, renewing, moving or removing accessory elements such as radars, parapets, safety barriers and safety kerbs, except retaining walls and noise barriers; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-00a06159517ec6b08d0fb67b","quote":"La pose, le renouvellement, le déplacement ou\nl'enlèvement des éléments accessoires tels que\n2 les radars, parapets, les glissières et bordures de x x\nsécurité, à l'exception des murs de soutènement\net des écrans anti-bruits."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e13","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on the public domain in the Walloon Region (road authorities, network operators and their contractors); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: placing, renewing, moving or removing accessory elements such as radars, parapets, safety barriers and safety kerbs, except retaining walls and noise barriers.","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. Whether a given public-domain or network work falls within these cases is not settled by the passages read; the passage speaks of the permit exemption only, not of the architect mark.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e11","e12"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e13","e14","e15"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 30 (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 30 of the archived Wallex PDF, read on 2026-12-24, the two marks of row W2 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","A permit exemption does not replace the road manager's or municipality's authorisations for occupying and signalling the public road, nor the Walloon public-road rules (`walloon-public-road-code-decree-2025-fr`, not read here).","For Flie: documentation for a contractor's work order on Walloon public roads; Flie does not decide whether a permit is needed and builds no block on it.","LR5 improvement 2026-12-24: split from lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, which stated rows W1 to W4 of nomenclature heading W, importing the W3 limits into W4 in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row W2 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06","evidenceIds":["e3"],"note":"Atomic successor: row W2 of the nomenclature."}]}
```

## lk-861357aa-03ee-4ca5-a954-f1dec81f01e8

- inputSha256: `d3423c2b1f1ad5f0c00f9f635ab65856f34529ec2559137db5b81621058d991b`
- dependencyDigests: `{"lk-1f7ef859-1267-44f7-93d7-242f883fe524": "bb0489da6122907069333b430d57d7995da7c6dea00cfc3289f7d00de9ac2368", "lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d": "81c03607e71423e111a3d42e46266f762e00a9dadb886266a3264fe0238f2811"}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9f00fc74e5de31cc985321be (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-476a163eb66cd3573d4934f2 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-53a059af109fff713db0722b (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-861357aa-03ee-4ca5-a954-f1dec81f01e8","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A13 (changes to a building's envelope): demolishing or removing the chimneys, flues, gutters, downpipes or exhaust systems of points A11 and A12, provided the waste from the demolition or removal is removed; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-476a163eb66cd3573d4934f2","quote":"La démolition ou l’enlèvement des éléments\nvisés aux points 11 et 12 pour autant que les\n13 x x\ndéchets provenant de la démolition ou de\nl’enlèvement soient évacués."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e13","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: demolishing or removing the elements of points 11 and 12 of heading A, provided the waste from the demolition or removal is removed (évacués).","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. The passage speaks of the permit exemption only; it does not say whether the row's architect mark still applies to such works.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e11","e12"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e13","e14","e15"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 4 (printed page 67) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 4 (printed page 67) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A13 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages, and a comparison of rows A9 to A13 with the Gazette table as page images (pp. 45483 to 45486), which showed the same marks.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Where the removed waste must go is not stated in the row; waste rules were not read for this record.","Art. R.IV.1-1 also says that acts and works exempt from a permit remain subject to the Walloon energy performance of buildings decree of 28 November 2013 and its implementing decrees: see lk-148a1311-5c8a-4a7a-8354-1384b5675788. The heritage non-exemption is also recorded in lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A13 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A13 of the nomenclature."},{"type":"DEPENDS_ON","target":"lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d","evidenceIds":["e3"],"note":"The row covers the elements of point 11, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-1f7ef859-1267-44f7-93d7-242f883fe524","evidenceIds":["e3"],"note":"The row covers the elements of point 12, recorded in the target."}]}
```

## lk-dd118000-e198-44d2-a793-bb42c0ff3032

- inputSha256: `cc45f5ae550d987292e45153871ac912c638afd6afb8aca18b376056fd089ef3`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-00a06159517ec6b08d0fb67b (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-572f29ada8a44137465a8fec (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8a18cb9991ce4ba97e315fbb (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd118000-e198-44d2-a793-bb42c0ff3032","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row W4 (acts and works on the public domain of roads, railways and watercourses): removing fluid networks (gas up to 20 bar), energy networks and telecommunication networks in, on or over the public domain, including private connections, accessories and related equipment, provided the ground is restored over a depth of 50 cm in a 'zone urbanisable' or 80 cm in a 'zone non urbanisable'; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-572f29ada8a44137465a8fec","quote":"L’enlèvement des réseaux de fluides, d’une\npression inférieure ou égale à 20 bars pour le\ngaz, d’énergie et de télécommunication insérés,\nancrés, prenant appui ou surplombant le\ndomaine public en ce compris les raccordements\n4 privés, les éléments accessoires et équipements x x\nconnexes tels que bornes, armoires techniques,\npylônes et poteaux pour autant que les terrains\nsoient remis en état sur une profondeur de\na) 50 centimètres en zone urbanisable ;\nb) 80 centimètres en zone non urbanisable."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e13","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on the public domain in the Walloon Region (road authorities, network operators and their contractors); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: removing networks of fluids (gas at a pressure of at most 20 bar), of energy and of telecommunication that are inserted in, anchored to, resting on or overhanging the public domain, including private connections, accessory elements and related equipment such as bollards, technical cabinets, pylons and poles. Unlike row W3, the row sets no voltage limit for energy networks and no height limit for poles.","evidenceIds":["e3"]},{"text":"The ground is restored over a depth of 50 centimetres in a 'zone urbanisable' or 80 centimetres in a 'zone non urbanisable'.","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. Whether a given public-domain or network work falls within these cases is not settled by the passages read; the passage speaks of the permit exemption only, not of the architect mark.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e11","e12"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e13","e14","e15"]}],"quantities":[{"text":"Gas at most 20 bar; restoration depth 50 cm (zone urbanisable) or 80 cm (zone non urbanisable).","evidenceIds":["e3"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 30 (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 30 of the archived Wallex PDF, read on 2026-12-24, the two marks of row W4 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","What 'zone urbanisable' and 'zone non urbanisable' cover is not defined in the passages read (they are planning-zone terms of the CoDT, not necessarily the same as a built-up area).","A permit exemption does not replace the road manager's or municipality's authorisations for occupying and signalling the public road, nor the Walloon public-road rules (`walloon-public-road-code-decree-2025-fr`, not read here).","For Flie: documentation for a contractor's work order on Walloon public roads; Flie does not decide whether a permit is needed and builds no block on it.","LR5 improvement 2026-12-24: split from lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, which stated rows W1 to W4 of nomenclature heading W, importing the W3 limits into W4 in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row W4 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06","evidenceIds":["e3"],"note":"Atomic successor: row W4 of the nomenclature."}]}
```

## lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390

- inputSha256: `2571cb7bf885ba6e59b87a9c896270b80cb2f795675ca788fd96a359c316e850`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-96b304cae3af762884f18318 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-00a06159517ec6b08d0fb67b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-572f29ada8a44137465a8fec (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row W1 (acts and works on the public domain of roads, railways and watercourses): renewing the foundations and surface of roads, verges, kerbs, pavements, islands and public squares without widening the roadway, except changes of natural-stone surfaces and, for public squares, works that increase impervious surfaces; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-00a06159517ec6b08d0fb67b","quote":"Actes et travaux Pour autant qu'il n'y ait pas d'élargissement de\nsur le domaine l'assiette des voiries, le renouvellement des\npublic de la fondations et du revêtement des voiries,\nvoirie, des voies bermes, bordures, trottoirs, îlots et places\nferrées et des 1 publiques, à l'exception des changements de x x\ncours d’eau revêtements constitués de pierres naturelles et,\npour les places publiques, pour autant que les\nactes et travaux n’augmentent pas la superficie\ndes revêtements en matériau imperméable."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e13","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on the public domain in the Walloon Region (road authorities, network operators and their contractors); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: renewing the foundations and surface of roads, verges, kerbs, pavements, islands and public squares, provided the roadway's footprint (assiette des voiries) is not widened.","evidenceIds":["e3"]},{"text":"Excluded: changes of surfaces made of natural stone; for public squares, the acts and works must not increase the area of surfaces in impervious material.","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. Whether a given public-domain or network work falls within these cases is not settled by the passages read; the passage speaks of the permit exemption only, not of the architect mark.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e11","e12"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e13","e14","e15"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 30 (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 30 of the archived Wallex PDF, read on 2026-12-24, the two marks of row W1 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Row W1's text begins beside the heading column, so the quoted lines mix the heading ('Actes et travaux sur le domaine public de la voirie, des voies ferrées et des cours d’eau') and the description as extracted. Heading W continues with rows W5 onwards, not stated here.","A permit exemption does not replace the road manager's or municipality's authorisations for occupying and signalling the public road, nor the Walloon public-road rules (`walloon-public-road-code-decree-2025-fr`, not read here).","For Flie: documentation for a contractor's work order on Walloon public roads; Flie does not decide whether a permit is needed and builds no block on it.","LR5 improvement 2026-12-24: split from lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, which stated rows W1 to W4 of nomenclature heading W, importing the W3 limits into W4 in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row W1 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06","evidenceIds":["e3"],"note":"Atomic successor: row W1 of the nomenclature."}]}
```

## lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1

- inputSha256: `b39a3e7d1eae917ab4e7bd8392a48956eda53a890e2a7d594300413395f8cb3e`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-96b304cae3af762884f18318 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-00a06159517ec6b08d0fb67b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-572f29ada8a44137465a8fec (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8a18cb9991ce4ba97e315fbb (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row W3 (acts and works on the public domain of roads, railways and watercourses): installing, moving, transforming or extending fluid networks (gas up to 20 bar), energy networks (electricity up to 70 kV) and telecommunication networks in, on or over the public domain, including private connections, accessories and related equipment such as technical cabinets, pylons and poles up to 14 m; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-00a06159517ec6b08d0fb67b","quote":"L'installation, le déplacement, la transformation\nou l'extension des réseaux de fluides, d’une\npression inférieure ou égale à 20 bars pour le"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-572f29ada8a44137465a8fec","quote":"gaz, d’énergie, d’une tension inférieure ou égale\nà 70 KV pour l’électricité, et de\n3 télécommunication insérés, ancrés, prenant x x\nappui ou surplombant le domaine public en ce\nW\ncompris les raccordements privés, les éléments\naccessoires et équipements connexes tels que\nbornes, armoires techniques, pylônes et\npoteaux d’une hauteur maximale de 14 mètres."},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on the public domain in the Walloon Region (road authorities, network operators and their contractors); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e5","e6","e2","e3"]},"conditions":[{"text":"Act: installing, moving, transforming or extending networks of fluids (gas at a pressure of at most 20 bar), of energy (electricity at a voltage of at most 70 kV) and of telecommunication that are inserted in, anchored to, resting on or overhanging the public domain.","evidenceIds":["e3","e4"]},{"text":"Included: private connections, accessory elements and related equipment such as bollards, technical cabinets, pylons and poles of a maximum height of 14 metres.","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. Whether a given public-domain or network work falls within these cases is not settled by the passages read; the passage speaks of the permit exemption only, not of the architect mark.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e12","e13"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e14","e15","e16"]}],"quantities":[{"text":"Gas at most 20 bar; electricity at most 70 kV; poles at most 14 metres high.","evidenceIds":["e3","e4"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 30 (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 30 of the archived Wallex PDF, read on 2026-12-24, the two marks of row W3 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","The term 'armoire technique' is defined in definition 1° of art. R.IV.1-1 (see lk-63a7db1e-f6e3-462a-96eb-43baf5e67963); heading X covers private connections and networks outside the public domain, not stated here.","A permit exemption does not replace the road manager's or municipality's authorisations for occupying and signalling the public road, nor the Walloon public-road rules (`walloon-public-road-code-decree-2025-fr`, not read here).","For Flie: documentation for a contractor's work order on Walloon public roads; Flie does not decide whether a permit is needed and builds no block on it.","LR5 improvement 2026-12-24: split from lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, which stated rows W1 to W4 of nomenclature heading W, importing the W3 limits into W4 in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row W3 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06","evidenceIds":["e3"],"note":"Atomic successor: row W3 of the nomenclature."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### gazette-2025-04-29-codt-r-iv-1-1 p-9501626ff2901a452f2433e6 (context by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
Vu l’avis 77.420/4 du Conseil d’État, donné le 19 février 2025, en application de l’article 84, § 1er, alinéa 1er, 2°, des
lois sur le Conseil d’État, coordonnées le 12 janvier 1973 ;
Considérant le règlement (UE) 2022/2577 du Conseil du 22 décembre 2022 établissant un cadre en vue d’accélérer
le déploiement des énergies renouvelables ;
Considérant la directive (UE) 2023/2413 du Parlement européen et du Conseil du 18 octobre 2033 modifiant la
directive (UE) 2018/2001, le règlement (UE) 2018/1999 et la directive 98/70/CE en ce qui concerne la promotion de
l’énergie produite à partir de sources renouvelables, et abrogeant la directive (UE) 2015/652 du Conseil ;
Considérant le décret du 29 avril 2024 relatif à l’accélération du déploiement des énergies renouvelables ;
Considérant l’arrêté du Gouvernement wallon du 15 février 2024 remplaçant la partie règlementaire du Code
wallon du Patrimoine et portant des dispositions diverses ;
Considérant l’arrêté du Gouvernement wallon du 23 juillet 2024 reportant l’entrée en vigueur des articles 43 et 45,
2°, ainsi que de certaines annexes de l’arrêté du Gouvernement wallon du 25 avril 2024 modifiant le Code du
développement territorial, partie règlementaire et abrogeant diverses dispositions en la matière ;
Considérant l’avis du Groupe transversal Inondation, donné le 28 novembre 2024 ;
Sur la proposition du Ministre du Territoire ;
Après délibération,
Arrête :
```

### gazette-2025-04-29-codt-r-iv-1-1 p-d20cb55f6942716c07fc29e0 (cited by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
Article 1er. L’article R.IV.1-1 du Code du Développement territorial - Partie règlementaire, modifié en dernier lieu
par l’arrêté du Gouvernement wallon du 25 avril 2024, est remplacé par ce qui suit :
« Art. R.IV.1-1. Actes, travaux et installations exonérés du permis d’urbanisme, d’impact limité ou qui ne requièrent
pas le concours obligatoire d’un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d’urbanisme ;
2° sont d’impact limité au sens des articles D.IV.16 et D.IV.48 ;
3° ne requièrent pas l’intervention obligatoire d’un architecte.
Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :
1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe et
qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;
2° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe d’un
bien repris pastillé à l’inventaire régional du patrimoine ;
3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit
patrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région.
Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :
1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;
2° de l’avis préalable obligatoire du fonctionnaire délégué visé
```

### gazette-2025-04-29-codt-r-iv-1-1 p-f96512b5e0e375bbdfa7fc53 (context by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;
b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation
des sols ou au guide régional d’urbanisme ;
MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD 45481
3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l’application du décret du 28 novembre 2013 relatif
à la performance énergétique des bâtiments et de ses arrêtés d’exécution conformément aux dispositions de ce décret ;
Au sens de la présente nomenclature, on entend par :
1° armoire technique : l’armoire installée à proximité d’une antenne de télécommunication ou d’un site d’antennes
et à l’intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d’une antenne ou
d’un site d’antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de
transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution
et les raccordements privés d’électricité et de gaz, à l’intérieur desquelles sont placés les éléments techniques
nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des
armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de
télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l’extérieur des murs,
de l’installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des
oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
3° enveloppe : l’ensemble des parois du volume protégé qui est constitué de tous les espaces d’un bâtiment qui est
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-65b4ac53be4e0e79f8f90ba6 (context by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
pour l’épuration des eaux ;
11° unité fonctionnelle : un ensemble d’éléments qui sont situés à proximité l’un de l’autre et
qui, pris séparément peuvent avoir des fonctions différentes mais qui, conjointement,
contribuent à remplir une seule fonction principale ;
12° volume annexe : une construction d’un volume isolé, situé sur la même propriété que le
bâtiment principal et qui forme une unité fonctionnelle avec celui-ci ;
13° volume secondaire : un volume contigu au bâtiment principal, autre qu’une véranda et
qui forme une unité fonctionnelle avec celui-ci ; le volume secondaire peut être raccordé
au volume principal par un élément avec toiture. » ;
14° point d'accès sans fil à portée limitée : un équipement d'accès sans fil au réseau à faible
puissance, de taille réduite et de portée limitée, comprenant différents éléments tels
qu'une unité de traitement du signal, une unité de radiofréquence, un système d'antenne,
des connections câblées et un boitier, et utilisant le spectre radioélectrique sous licence
ou en exemption de licence ou une combinaison de spectre radioélectrique sous licence
et en exemption de licence, qui peut être utilisé comme une partie d'un réseau de
communications électroniques public, qui peut être équipé d'une ou plusieurs antennes
à faible impact visuel, et qui permet l'accès sans fil des utilisateurs aux réseaux de
communications électroniques quelle que soit la topologie de réseau sous-jacente, qu'il
s'agisse d'un réseau mobile ou fixe ;
15° zone d’actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-882ec6125af9a2c4395546ad (cited by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
et travaux ou implantées les installations visées par la nomenclature ;
16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout
ou en partie dans une zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa
élevé par ruissellement concentré identifié dans la cartographie de l’aléa d’inondation
adoptée par l’autorité de bassin en application de l’article D.53-2 du livre II du Code de
l’environnement ;
17° engin de mobilité active : les cycles au sens du 2.15.1, les engins de déplacement non
motorisé au sens du 2.15.2, 1°, et les cycles motorisés au sens de l’article 2.15.3 du Code
de la route.
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-577bbbcbbeeae35e35dc8b44 (cited by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
installations
A Modification de Le placement des matériaux de parements
l’enveloppe d’un d’élévation ou de couvertures de toiture
bâtiment formant l’enveloppe du bâtiment ou le
1 x x
(isolation, remplacement de ceux-ci par d’autres matériaux
élévations, en vue d’atteindre les normes énergétiques en
toiture, baies) vigueur aux conditions suivantes :
64
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-96b304cae3af762884f18318 (context by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
l’article R.IV.4-3.
La construction de cabanes en bois ou le
3 placement de tentes, tipis, yourtes et bulles en x x
zone forestière.
L’enlèvement ou la démolition des
hébergements touristiques ou de loisirs, de
4 terrasses visés aux points 1 à 3 pour autant que x x
les déchets provenant de la démolition ou de
l’enlèvement soient évacués.
92
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-00a06159517ec6b08d0fb67b (cited by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
Actes / travaux /
Descriptions/caractéristiques
installations
Actes et travaux Pour autant qu'il n'y ait pas d'élargissement de
sur le domaine l'assiette des voiries, le renouvellement des
public de la fondations et du revêtement des voiries,
voirie, des voies bermes, bordures, trottoirs, îlots et places
ferrées et des 1 publiques, à l'exception des changements de x x
cours d’eau revêtements constitués de pierres naturelles et,
pour les places publiques, pour autant que les
actes et travaux n’augmentent pas la superficie
des revêtements en matériau imperméable.
La pose, le renouvellement, le déplacement ou
l'enlèvement des éléments accessoires tels que
2 les radars, parapets, les glissières et bordures de x x
sécurité, à l'exception des murs de soutènement
et des écrans anti-bruits.
L'installation, le déplacement, la transformation
ou l'extension des réseaux de fluides, d’une
pression inférieure ou égale à 20 bars pour le
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-572f29ada8a44137465a8fec (cited by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
gaz, d’énergie, d’une tension inférieure ou égale
à 70 KV pour l’électricité, et de
3 télécommunication insérés, ancrés, prenant x x
appui ou surplombant le domaine public en ce
W
compris les raccordements privés, les éléments
accessoires et équipements connexes tels que
bornes, armoires techniques, pylônes et
poteaux d’une hauteur maximale de 14 mètres.
L’enlèvement des réseaux de fluides, d’une
pression inférieure ou égale à 20 bars pour le
gaz, d’énergie et de télécommunication insérés,
ancrés, prenant appui ou surplombant le
domaine public en ce compris les raccordements
4 privés, les éléments accessoires et équipements x x
connexes tels que bornes, armoires techniques,
pylônes et poteaux pour autant que les terrains
soient remis en état sur une profondeur de
a) 50 centimètres en zone urbanisable ;
b) 80 centimètres en zone non urbanisable.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-7941befad215c45d62493969 (context by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
Art. 6. A l’article 152 du même arrêté du 25 avril 2024, tel que modifié par l’arrêté du Gouvernement wallon du
23 juillet 2024, les modifications suivantes sont apportées :
1° à l’alinéa 2, les mots « 43, 1° à 26°, a), 45, 2° « sont abrogés ;
2° à l’alinéa 2, la phrase « Le dernier alinéa de l’article 43 insérant une rubrique « Z/1 « , « Commerces « entre en
vigueur le 1er août 2024 » est abrogée.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ed16b4f394ed0b58a38753cd (cited by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025.
Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-98ea961f61093908f58bda7f (context by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
Art. 8. Le Ministre qui a l’aménagement du territoire dans ses attributions est chargé de l’exécution du présent
arrêté.
Namur, le 10 avril 2025.
Pour le Gouvernement :
Le Ministre-Président et Ministre du Budget, des Finances, de la Recherche et du Bien-être animal,
A. DOLIMONT
Le Ministre du Territoire, des Infrastructures, de la Mobilité et des Pouvoirs locaux,
F. DESQUESNES
VERTALING
WAALSE OVERHEIDSDIENST
[C − 2025/003388]
10 APRIL 2025. — Besluit van de Waalse Regering ter vervanging van artikel R.IV.1-1 van hetWaalse Wetboek
van Ruimtelijke Ontwikkeling - Reglementair deel
De Waalse Regering,
Gelet op het Wetboek van Ruimtelijke Ontwikkeling, artikel D.IV.1, laatst gewijzigd bij het decreet van
13 december 2023;
Gelet op het Waalse Wetboek van Ruimtelijke Ontwikkeling (Reglementair deel);
Gelet op het rapport van 20 september 2024, opgemaakt overeenkomstig artikel 3, 2°, van het decreet van
11 april 2014 houdende uitvoering van de resoluties van de Vrouwenconferentie van de Verenigde Naties die
in september 1995 in Peking heeft plaatsgehad en tot integratie van de genderdimensie in het geheel van de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-779beb3e49d0bec86bfec4ae (context by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
Descriptions/caractéristiques
installations
a) les matériaux présentent le même aspect
extérieur ;
b) l'accroissement d'épaisseur n'excède pas
0,30 m ;
c) lorsque le bien est soumis aux
dispositions du guide régional
d’urbanisme relatives aux zones
protégées de certaines communes en
matière d’urbanisme ou relatives aux
bâtisses en site rural, ou aux articles
R.II.36-6 à R.II.36-9, D.II.37, §4, R.II.37-3,
R.II.37-4 et R.II.37-7 à R.II.37-9, R.II.37-11,
R.II.37-12, les couleurs et les matériaux
sont conformes aux indications et
prescriptions concernées .
La réalisation de façade(s) végétale(s) non
visible(s) depuis la voirie ou de toiture(s)
2 x x
```

### walloon-planning-code-codt-regulatory-part-fr p-f952b1e481a4bb2b78a3091a (context by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
NL
FR
DE
Autres informations et services officiels: www.belgium.be
Menu
Moniteur belge
Annexe Personnes
morales
Banque de
données Justel
FAQ
Home
Banque de données Justel
Dossier numéro : 2016122250
Haut de la page
Haut de la page
```

### walloon-planning-code-codt-regulatory-part-fr p-ff44a6af6ee89c51aaa36904 (cited by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
Titre
2017A70033
22 DECEMBRE 2016. - Code wallon du développement territorial - Partie règlementaire(NOTE : Consultation des versions antérieures à partir du 03-04-2017 et mise à jour au 12-10-2026)
Source: Service public de Wallonie
Publication: 3 avril 2017
Numéro: 2017A70033
page: 47208
Dossier numéro: 2016-12-22/50
Entrée en vigueur : 1 juin 2017
33 versions archivées
24 arrêtés d'exécution
```

### walloon-planning-code-codt-regulatory-part-fr p-56e578bbbfaf18d896967136 (context by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
Table des matières
```

### walloon-planning-code-codt-regulatory-part-fr p-45053659d0e8a837dfd01550 (context by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
Art. R.IV.1-1.[1 Actes, travaux et installations exonérés du permis d'urbanisme, d'impact limité ou qui ne requièrent pas le concours obligatoire d'un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d'urbanisme ;
2° sont d'impact limité au sens des articles D.IV.16 et D.IV.48 ;
3° ne requièrent pas l'intervention obligatoire d'un architecte.
Ne sont pas exonérés du permis d'urbanisme les actes et travaux qui visent la :
1° modification de l'enveloppe d'un bâtiment, d'une construction ou d'une installation, son agrandissement, sa destruction ou sa démolition ainsi que la construction ou la reconstruction d'une véranda ou d'un volume annexe et qui se situent dans une zone de protection au sens de l'article D.3, 45°, du Code wallon du Patrimoine ;
2° modification de l'enveloppe d'un bâtiment, d'une construction ou d'une installation, son agrandissement, sa destruction ou sa démolition ainsi que la construction ou la reconstruction d'une véranda ou d'un volume annexe d'un bien repris pastillé à l'inventaire régional du patrimoine ;
3° modification, la destruction, la démolition ou le déplacement d'un bien immobilier qui relève du petit patrimoine populaire et qui bénéficie ou qui a bénéficié de l'intervention financière de la Région.
Conformément à la partie décrétale du Code, les actes et travaux d'impact limité ne préjudicient pas :
1° de l'avis préalable conforme du fonctionnaire délégué visé à l'article D.IV.17 ;
2° de l'avis préalable obligatoire du fonctionnaire délégué visé
a) à l'article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;
b) à l'article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d'affectation des sols ou au guide régional d'urbanisme ;
3° de l'avis préalable facultatif du fonctionnaire délégué s'il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l'application du décret du 28 novembre 2013 relatif à la performance énergétique des bâtiments et de ses arrêtés d'exécution conformément aux dispositions de ce décret ;
Au sens de la présente nomenclature, on entend par :
1° armoire technique : l'armoire installée à proximité d'une antenne de télécommunication ou d'un site d'antennes et à l'intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d'une antenne ou d'un site d'antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution et les raccordements privés d'électricité et de gaz, à l'intérieur desquelles sont placés les éléments techniques nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l'extérieur des murs, de l'installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
3° enveloppe : l'ensemble des parois du volume protégé qui est constitué de tous les espaces d'un bâtiment qui est protégé, du point de vue thermique, de l'environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;
```

### walloon-planning-code-codt-regulatory-part-fr p-ef1159c30b54c887428bef6a (cited by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
4° espace de cours et jardins : l'espace au sol à vocation d'agrément lié à une habitation situé soit à l'arrière, soit à l'avant, soit sur le côté de celle-ci et constitué : a) soit, d'une cour qui est l'espace pourvu d'un revêtement en dur ou en matériau discontinu ; b) soit, d'un jardin qui est l'espace végétalisé ; c) soit, d'une combinaison de ces deux éléments ;
5° installation technique visée au point Y: les équipements techniques installés sur un site à proximité des antennes de télécommunications ou d'installations de télédistribution, de fibre optique, de transport et de distribution d'électricité et de gaz et qui sont nécessaires au bon fonctionnement et à la sécurité du site, tels que les câbles fixés au sol, les chemins de câbles couvrant les câbles fixés au sol, les caillebotis, les boîtiers de modules radio distants, les concentrateurs, l'éclairage, les rambardes de sécurité amovibles, les systèmes de protection anti-foudre, les dalles de stabilisation de mâts, transformateurs de mesure, de protections électriques et de point neutre, les batteries, les groupes électrogènes, les murs anti-bruits autour des transformateurs, les encuvements, citernes et cuves enterrées, l'égouttage interne ;
6° pergola : la petite structure de jardin faite de poutres en forme de toiture soutenue par des colonnes, qui sert de support à des plantes grimpantes ;
7° propriété : un ensemble immobilier homogène en droit et en fait ;
8° ruche : une structure abritant une colonie d'abeilles ;
9° rucher : un bâtiment construit pour abriter des ruches ;
10° site technique déjà aménagé : les terrains sur lesquels se situent des installations pour la production, le transport et la distribution d'eau potable, d'électricité ou de gaz naturel ou pour l'épuration des eaux ;
11° unité fonctionnelle : un ensemble d'éléments qui sont situés à proximité l'un de l'autre et qui, pris séparément peuvent avoir des fonctions différentes mais qui, conjointement, contribuent à remplir une seule fonction principale ;
12° volume annexe : une construction d'un volume isolé, situé sur la même propriété que le bâtiment principal et qui forme une unité fonctionnelle avec celui-ci ;
13° volume secondaire : un volume contigu au bâtiment principal, autre qu'une véranda et qui forme une unité fonctionnelle avec celui-ci ; le volume secondaire peut être raccordé au volume principal par un élément avec toiture. " ;
14° point d'accès sans fil à portée limitée : un équipement d'accès sans fil au réseau à faible puissance, de taille réduite et de portée limitée, comprenant différents éléments tels qu'une unité de traitement du signal, une unité de radiofréquence, un système d'antenne, des connections câblées et un boitier, et utilisant le spectre radioélectrique sous licence ou en exemption de licence ou une combinaison de spectre radioélectrique sous licence et en exemption de licence, qui peut être utilisé comme une partie d'un réseau de communications électroniques public, qui peut être équipé d'une ou plusieurs antennes à faible impact visuel, et qui permet l'accès sans fil des utilisateurs aux réseaux de communications électroniques quelle que soit la topologie de réseau sous-jacente, qu'il s'agisse d'un réseau mobile ou fixe ;
15° zone d'actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes et travaux ou implantées les installations visées par la nomenclature ;
16° zone soumise à un aléa élevé d'inondation : la zone d'actes et travaux est située en tout ou en partie dans une zone d'aléa élevé par débordement de cours d'eau ou axe d'aléa élevé par ruissellement concentré identifié dans la cartographie de l'aléa d'inondation adoptée par l'autorité de bassin en application de l'article D.53-2 du livre II du Code de l'environnement ;
17° engin de mobilité active : les cycles au sens du 2.15.1, les engins de déplacement non motorisé au sens du 2.15.2, 1°, et les cycles motorisés au sens de l'article 2.15.3 du Code de la route.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)
".]1
----------
(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>
```

### walloon-planning-code-codt-regulatory-part-fr p-cc2f3631fa45e2e0dcd6ad0e (context by lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
Art. R.IV.1-1_COMMUNAUTE_GERMANOPHONE.
Actes, travaux et installations exonérés du permis d'urbanisme, d'impact limité ou qui ne requièrent pas le concours obligatoire d'un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d'urbanisme;
2° sont d'impact limité au sens des articles D.IV.15 et D.IV.48;
3° ne requièrent pas l'intervention obligatoire d'un architecte.
[3 ...]3
[1 [3 ...]3]1
[2 Les actes et travaux d'impact limité ne préjudicient pas :
1° de l'avis préalable conforme [3 du Gouvernement]3 visé à l'article D.IV.17 ;
2° de l'avis préalable obligatoire [3 du Gouvernement]3 visé à l'article D.IV.16, alinéa 1er, 3° et 2°, si la demande implique un ou plusieurs écarts par rapport à la carte d'affectation des sols ou au guide régional d'urbanisme ;
3° de l'avis préalable facultatif [3 du Gouvernement]3 s'il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l'application du décret du 28 novembre 2013 relatif à la performance énergétique des bâtiments et de ses arrêtés d'exécution.]2
[2 Au sens de la présente nomenclature, on entend par :
1° armoire technique : l'armoire installée à proximité d'une antenne de télécommunication ou d'un site d'antennes et à l'intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d'une antenne ou d'un site d'antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution et les raccordements privés d'électricité et de gaz, à l'intérieur desquelles sont placés les éléments techniques nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l'extérieur des murs, de l'installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
[4 2.1 bâtiment : construction autonome couverte accessible aux humains et appropriée ou destinée à protéger des humains, des animaux ou des objets;]4
3° enveloppe : l'ensemble des parois du volume protégé qui est constitué de tous les espaces d'un bâtiment qui est protégé, du point de vue thermique, de l'environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;
4° espace de cours et jardins : l'espace au sol [4 ...]4 lié à une habitation situé soit à l'arrière, soit à l'avant, soit sur le côté de celle-ci et constitué :
a) soit d'une cour qui est l'espace pourvu d'un revêtement en dur ou en matériau discontinu,
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-9f00fc74e5de31cc985321be (context by lk-861357aa-03ee-4ca5-a954-f1dec81f01e8)

```text
protégées de certaines communes en matière
d’urbanisme ou relatives aux bâtisses en site
rural, les actes et travaux soient conformes au
guide.
Le placement ou le remplacement des éléments
12 visés au point 11 qui ne remplissent pas les x x
conditions.
66
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-476a163eb66cd3573d4934f2 (cited by lk-861357aa-03ee-4ca5-a954-f1dec81f01e8)

```text
installations
La démolition ou l’enlèvement des éléments
visés aux points 11 et 12 pour autant que les
13 x x
déchets provenant de la démolition ou de
l’enlèvement soient évacués.
B Transformation Le remplacement de la structure portante
d’une d’une toiture sans modification du volume
1 x x
construction construit et pour autant que les points A1 et A8
existante soient respectés.
La transformation sans agrandissement d’une
construction existante en vue de créer une ou
plusieurs pièces non destinées à l’habitation ou
2 x x
à l’hébergement touristique, pour autant que, le
cas échéant, les actes et travaux soient repris
aux points A1, A2, A4, A5, A7, A8, A9 et A11.
La transformation sans agrandissement d’une
construction existante non visée aux points 1 et
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-53a059af109fff713db0722b (context by lk-861357aa-03ee-4ca5-a954-f1dec81f01e8)

```text
3 x x
2 et qui ne portent pas atteinte à la structure
portante de la construction.
La transformation avec agrandissement
conforme aux prescriptions décrétales et
réglementaires du plan de secteur ou aux
normes du guide régional d’urbanisme d’une
construction existante en vue de créer une pièce
non destinée à l’habitation ou à l’hébergement
touristique, aux conditions cumulatives
suivantes :
a) un seul volume secondaire par propriété,
c’est-à-dire qu’il n’existe pas d’autre
volume secondaire sur la propriété, et
qu’il n’existe pas plus d’une véranda sur
4 la propriété ; x x
b) l’extension est d’une emprise au sol
inférieure ou égale 40,00 m² et est :
i) soit un volume secondaire sans
étage, ni sous-sol ;
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-8a18cb9991ce4ba97e315fbb (context by lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

```text
Les aménagements provisoires de voirie d'une
5 x x
durée maximale de cinq ans.
Les travaux d'aménagement des espaces
réservés aux piétons, personnes à mobilité
6 réduite ou cyclistes, en ce compris les espaces de x x
stationnement, et visant la création ou
l'agrandissement de ces espaces, l'amélioration
93
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
```

