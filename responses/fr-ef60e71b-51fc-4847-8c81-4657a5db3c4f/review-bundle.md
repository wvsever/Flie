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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at e52387fa01e17a128ec450176d629bf0f83edfe6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.9,
  "detail": "run by the remote factory executor at e52387fa01e17a128ec450176d629bf0f83edfe6"
 }
]
```

## lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f

- inputSha256: `e4b8388673eff2079c38cfe9da071d47324b417173fffd0577b1bf7207558a3e`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c870f64c1ded152367b31dc9 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-91b4a0bc1bed49261ff0ed39 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A4 (changes to a building's envelope): placing shutters; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"4 La pose de volets x x"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e13","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: placing shutters.","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. The passage speaks of the permit exemption only; it does not say whether the row's architect mark still applies to such works.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e11","e12"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e13","e14","e15"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 2 (printed page 65) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 2 (printed page 65) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A4 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Art. R.IV.1-1 also says that acts and works exempt from a permit remain subject to the Walloon energy performance of buildings decree of 28 November 2013 and its implementing decrees: see lk-148a1311-5c8a-4a7a-8354-1384b5675788. The heritage non-exemption is also recorded in lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A4 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A4 of the nomenclature."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e11","e12","e14"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT, brings it into force on 1 May 2025. Only rows U1, V1 and V2 start later (1 July 2025); row A4, on shutters, is not one of them. An earlier nomenclature applied before; it was not compared. The effect on applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e

- inputSha256: `d9c1938e64e7dd467f45858e7c64a7cda1b98e5864d995d586deecef8b4f634f`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c870f64c1ded152367b31dc9 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-91b4a0bc1bed49261ff0ed39 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-be9947e85f7975f67386e3c6 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-fc157d6d13819177d3ef8f2d (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A8 (changes to a building's envelope): closing, opening or changing openings in the plane of the roof slopes, on at most one level and totalling at most a quarter of the length of the corresponding elevation, provided closing or changing uses the roof's materials (followed by an unnumbered cell on flat-roof openings); the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-91b4a0bc1bed49261ff0ed39","quote":"L'obturation, l'ouverture ou la modification de\nbaies situées dans le plan des versants de la\ntoiture, sur maximum un niveau et totalisant au\nmaximum un quart de la longueur de l'élévation\n8 x x\ncorrespondante, pour autant que l’obturation\nou la modification soit effectuée dans les mêmes\nmatériaux que ceux de la toiture."},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-be9947e85f7975f67386e3c6","quote":"L’obturation, l’ouverture ou la modification de\nbaies situées dans le plan d’une toiture\nplateforme pour autant que l’obturation soit\neffectuée dans les mêmes matériaux que ceux\nde la toiture et que l’ouverture ou la\nmodification ne soit pas visible depuis la voirie."},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e5","e6","e2","e3"]},"conditions":[{"text":"Act: closing, opening or changing openings in the plane of the roof slopes, on at most one level and totalling at most a quarter of the length of the corresponding elevation, provided closing or changing is done in the same materials as the roof.","evidenceIds":["e3"]},{"text":"The table then lists, in a cell without a row number or mark of its own, closing, opening or changing openings in the plane of a flat roof, provided closing is done in the roof's materials and the opening or change is not visible from the road.","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. The passage speaks of the permit exemption only; it does not say whether the row's architect mark still applies to such works.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e12","e13"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e14","e15","e16"]}],"quantities":[{"text":"Openings on at most one level, totalling at most a quarter of the length of the corresponding elevation.","evidenceIds":["e3"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 2 (printed page 65) and PDF page 3 (printed page 66) for the unnumbered flat-roof cell (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 2 (printed page 65) and PDF page 3 (printed page 66) for the unnumbered flat-roof cell of the archived Wallex PDF, read on 2026-12-24, the two marks of row A8 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Whether the unnumbered flat-roof cell belongs to row A8 (it follows A8 across a page break) is not settled by the text: it is a cell at the top of the next page with no row number and no mark of its own, which fits a continuation of row 8 but does not prove it. Its column marks are therefore unknown.","Art. R.IV.1-1 also says that acts and works exempt from a permit remain subject to the Walloon energy performance of buildings decree of 28 November 2013 and its implementing decrees: see lk-148a1311-5c8a-4a7a-8354-1384b5675788. The heritage non-exemption is also recorded in lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A8 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A8 of the nomenclature."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e12","e13","e15"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT, brings it into force on 1 May 2025. Only rows U1, V1 and V2 start later (1 July 2025); row A8, on openings in roof slopes, with the unnumbered cell on flat roofs, is not one of them. An earlier nomenclature applied before; it was not compared. The effect on applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-72317679-ee5d-440e-aa8c-78710e1f84cd

- inputSha256: `2497386dcfbef1466b44405365fdcb4e992935b49c1b50bddf9ef35f95dc384c`
- dependencyDigests: `{"lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7": "530f941f5b43a91e194e679d77109ff4bd1fc9d1bffa6f60d9103ab43be7d561", "lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e": "d9c1938e64e7dd467f45858e7c64a7cda1b98e5864d995d586deecef8b4f634f", "lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9": "d5e08df6ea0ffe9f043c691ab1f814c5d7e109855fa16c237d8fec24b67d810a"}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-be9947e85f7975f67386e3c6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-fc157d6d13819177d3ef8f2d (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9f00fc74e5de31cc985321be (context), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72317679-ee5d-440e-aa8c-78710e1f84cd","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A10 (changes to a building's envelope): closing, opening or changing doors or openings totalling at most a quarter of the corresponding elevation's length that do not meet the conditions of points A7, A8 and A9; the row is marked of limited impact (not exempt from a planning permit) and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-fc157d6d13819177d3ef8f2d","quote":"L'obturation, l'ouverture ou la modification de\nportes ou de baies totalisant au maximum un\n10 quart de la longueur de l'élévation x x\ncorrespondante qui ne remplissent pas les\nconditions visées aux points 7, 8 et 9."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"2° sont d’impact limité au sens des articles D.IV.16 et D.IV.48 ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"2° de l’avis préalable obligatoire du fonctionnaire délégué visé"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"The acts and works of the row are marked of limited impact within arts. D.IV.16 and D.IV.48 (they are not marked exempt from a planning permit) and as not requiring the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: closing, opening or changing doors or openings totalling at most a quarter of the length of the corresponding elevation that do not meet the conditions of points 7, 8 and 9 of heading A.","evidenceIds":["e3"]},{"text":"Art. R.IV.1-1 adds that, in accordance with the decree part of the Code, limited-impact acts and works remain subject to the binding prior opinion of the delegated official of art. D.IV.17, to the delegated official's mandatory prior opinion under art. D.IV.16, para. 1, 2° if the application involves a deviation, or under art. D.IV.16, para. 1, 3° if it involves one or more deviations from the land-use map or the regional planning guide, and to the delegated official's optional prior opinion if the municipal college asks for it.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e12","e13"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e14","e15","e16"]}],"quantities":[{"text":"At most a quarter of the length of the corresponding elevation.","evidenceIds":["e3"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 3 (printed page 66) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 3 (printed page 66) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A10 stand under the columns 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages, and a comparison of rows A9 to A13 with the Gazette table as page images (pp. 45483 to 45486), which showed the same marks.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","The row refers to the conditions of points 7, 8 and 9 as worded, although point 7 concerns doors and window frames rather than openings; how the reference applies to a given job is not settled by the text.","Art. D.IV.16, para. 1, 3° of the CoDT decree part (archived consolidation, walloon-planning-code-codt-2016-fr) speaks of a permit application concerning acts and works of limited impact set by the Government, on which the municipal college decides without the delegated official's prior opinion if the application involves no deviation from the land-use map or the regional planning guide; art. D.IV.48 was not read for this record.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A10 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A10 of the nomenclature."},{"type":"DEPENDS_ON","target":"lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7","evidenceIds":["e3"],"note":"The row refers to the conditions of point 7, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e","evidenceIds":["e3"],"note":"The row refers to the conditions of point 8, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9","evidenceIds":["e3"],"note":"The row refers to the conditions of point 9, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e12","e13","e15"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT, brings it into force on 1 May 2025. Only rows U1, V1 and V2 start later (1 July 2025); row A10, on doors and openings outside the conditions of rows A7 to A9, is not one of them. Rows A7, A8 and A9, to which it refers, started on the same day. An earlier nomenclature applied before; it was not compared. The effect on applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-861357aa-03ee-4ca5-a954-f1dec81f01e8

- inputSha256: `f22578d6007663fa005ca29c09a9130c4c2e0b152b197cfa394458f86dc56e98`
- dependencyDigests: `{"lk-1f7ef859-1267-44f7-93d7-242f883fe524": "0b0dfd5b9948b6d9f0acb38923fa0ff47b0247eec995732b70575664e33f0e0b", "lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d": "d3c599c22a7c0620ef7a2634d7bcaec8539b56059c7e24c5b512d0ab9806303b"}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9f00fc74e5de31cc985321be (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-476a163eb66cd3573d4934f2 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-53a059af109fff713db0722b (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-861357aa-03ee-4ca5-a954-f1dec81f01e8","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A13 (changes to a building's envelope): demolishing or removing the chimneys, flues, gutters, downpipes or exhaust systems of points A11 and A12, provided the waste from the demolition or removal is removed; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-476a163eb66cd3573d4934f2","quote":"La démolition ou l’enlèvement des éléments\nvisés aux points 11 et 12 pour autant que les\n13 x x\ndéchets provenant de la démolition ou de\nl’enlèvement soient évacués."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e13","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: demolishing or removing the elements of points 11 and 12 of heading A, provided the waste from the demolition or removal is removed (évacués).","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. The passage speaks of the permit exemption only; it does not say whether the row's architect mark still applies to such works.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e11","e12"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e13","e14","e15"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 4 (printed page 67) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 4 (printed page 67) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A13 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages, and a comparison of rows A9 to A13 with the Gazette table as page images (pp. 45483 to 45486), which showed the same marks.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Where the removed waste must go is not stated in the row; waste rules were not read for this record.","Art. R.IV.1-1 also says that acts and works exempt from a permit remain subject to the Walloon energy performance of buildings decree of 28 November 2013 and its implementing decrees: see lk-148a1311-5c8a-4a7a-8354-1384b5675788. The heritage non-exemption is also recorded in lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A13 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A13 of the nomenclature."},{"type":"DEPENDS_ON","target":"lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d","evidenceIds":["e3"],"note":"The row covers the elements of point 11, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-1f7ef859-1267-44f7-93d7-242f883fe524","evidenceIds":["e3"],"note":"The row covers the elements of point 12, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e11","e12","e14"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT. The later start of 1 July 2025 in the same article is only for rows U1, V1 and V2, not for row A13. Rows A11 and A12, to which row A13 refers, start on the same day. An earlier table applied before. The row is read from the Wallex table for the same date, not from the Gazette table. The effect on permit applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d

- inputSha256: `d3c599c22a7c0620ef7a2634d7bcaec8539b56059c7e24c5b512d0ab9806303b`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-be9947e85f7975f67386e3c6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-fc157d6d13819177d3ef8f2d (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9f00fc74e5de31cc985321be (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-476a163eb66cd3573d4934f2 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A11 (changes to a building's envelope): placing or replacing chimneys or flues, gutters or downpipes and exhaust systems for installations such as a hood or a boiler, provided the works comply with the regional planning guide where its provisions on protected zones or rural-site buildings apply; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-fc157d6d13819177d3ef8f2d","quote":"Le placement ou le remplacement de cheminées\nou de conduits de cheminée, de gouttières ou de\ntuyaux de descentes d'eau de pluie, de systèmes\nd’évacuation pour des installations telles que\nhotte, chaudière, pour autant que, lorsque le\n11 bien est soumis aux dispositions du guide x x\nrégional d’urbanisme relatives aux zones"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-9f00fc74e5de31cc985321be","quote":"protégées de certaines communes en matière\nd’urbanisme ou relatives aux bâtisses en site\nrural, les actes et travaux soient conformes au\nguide."},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e5","e6","e2","e3"]},"conditions":[{"text":"Act: placing or replacing chimneys or flues, gutters or rainwater downpipes, and exhaust systems for installations such as a hood or a boiler.","evidenceIds":["e3"]},{"text":"Where the property is subject to the provisions of the regional planning guide on the protected zones of certain municipalities in planning matters or on buildings in a rural site, the acts and works comply with the guide.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. The passage speaks of the permit exemption only; it does not say whether the row's architect mark still applies to such works.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e12","e13"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e14","e15","e16"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 3 (printed page 66) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 3 (printed page 66) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A11 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages, and a comparison of rows A9 to A13 with the Gazette table as page images (pp. 45483 to 45486), which showed the same marks.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Art. R.IV.1-1 also says that acts and works exempt from a permit remain subject to the Walloon energy performance of buildings decree of 28 November 2013 and its implementing decrees: see lk-148a1311-5c8a-4a7a-8354-1384b5675788. The heritage non-exemption is also recorded in lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A11 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A11 of the nomenclature."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e12","e13","e15"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT. The later start of 1 July 2025 in the same article is only for rows U1, V1 and V2, not for row A11. An earlier table applied before; whether it had the same rule on chimneys and gutters was not checked. The row is read from the Wallex table for the same date, not from the Gazette table. The effect on permit applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b683ca29-8583-44ca-992b-439b766192aa

- inputSha256: `9df7c639c1ab7f86ed6451eb8744bdf0544d975549d002b3de913ad068be6adb`
- dependencyDigests: `{"lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b": "4987a201f005aba5cdbbd0620497f2458c95b712f3f3e7c20c88d5b1ccead5e4", "lk-daf275d0-72d2-454a-a1e9-d7b21e482841": "08a4bd1fe1b442f8b304aa1234ce5c61d951cddbffc44ded8ea3665f8c74b658"}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c870f64c1ded152367b31dc9 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-91b4a0bc1bed49261ff0ed39 (context), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b683ca29-8583-44ca-992b-439b766192aa","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A3 (changes to a building's envelope): placing or replacing facing materials of elevations and roof coverings by facing materials that do not meet the conditions of points A1 and A2; the row is marked of limited impact (not exempt from a planning permit) and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"Le placement ou le remplacement de matériaux\nde parements d'élévation et de couvertures de\n3 toiture par des matériaux de parements qui ne x x\nremplissent pas les conditions visées aux points\n1 et 2."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"2° sont d’impact limité au sens des articles D.IV.16 et D.IV.48 ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"2° de l’avis préalable obligatoire du fonctionnaire délégué visé"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"The acts and works of the row are marked of limited impact within arts. D.IV.16 and D.IV.48 (they are not marked exempt from a planning permit) and as not requiring the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: placing or replacing facing materials of elevations and roof coverings by facing materials that do not meet the conditions of points 1 and 2 of heading A.","evidenceIds":["e3"]},{"text":"Art. R.IV.1-1 adds that, in accordance with the decree part of the Code, limited-impact acts and works remain subject to the binding prior opinion of the delegated official of art. D.IV.17, to the delegated official's mandatory prior opinion under art. D.IV.16, para. 1, 2° if the application involves a deviation, or under art. D.IV.16, para. 1, 3° if it involves one or more deviations from the land-use map or the regional planning guide, and to the delegated official's optional prior opinion if the municipal college asks for it.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e12","e13"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e14","e15","e16"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 2 (printed page 65) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 2 (printed page 65) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A3 stand under the columns 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Art. D.IV.16, para. 1, 3° of the CoDT decree part (archived consolidation, walloon-planning-code-codt-2016-fr) speaks of a permit application concerning acts and works of limited impact set by the Government, on which the municipal college decides without the delegated official's prior opinion if the application involves no deviation from the land-use map or the regional planning guide; art. D.IV.48 was not read for this record.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A3 only, with its conditions and column marks. It also takes over row A3 of the duplicate record lk-b0d7f514-2981-41c8-9832-94dcf045b6e5 (claude-w25-rev-a f1, GRAPH, MAJOR), now MERGED. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A3 of the nomenclature."},{"type":"MERGED_FROM","target":"lk-b0d7f514-2981-41c8-9832-94dcf045b6e5","evidenceIds":["e3"],"note":"lk-b0d7f514-2981-41c8-9832-94dcf045b6e5 stated rows A1, A3 and A7 with the same passages; its row A3 content is merged into this record."},{"type":"DEPENDS_ON","target":"lk-daf275d0-72d2-454a-a1e9-d7b21e482841","evidenceIds":["e3"],"note":"The row covers facing and roofing works that do not meet the conditions of point 1, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b","evidenceIds":["e3"],"note":"The row refers to the conditions of point 2, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e12","e13","e15"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT. The later start of 1 July 2025 in the same article is only for rows U1, V1 and V2, not for row A3. Rows A1 and A2, whose conditions row A3 uses, start on the same day, and so do the paragraphs on the opinions of the delegated official. An earlier table applied before. The row is read from the Wallex table for the same date, not from the Gazette table. The effect on permit applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-daf275d0-72d2-454a-a1e9-d7b21e482841

- inputSha256: `08a4bd1fe1b442f8b304aa1234ce5c61d951cddbffc44ded8ea3665f8c74b658`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c870f64c1ded152367b31dc9 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-daf275d0-72d2-454a-a1e9-d7b21e482841","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A1 (changes to a building's envelope): placing facing materials of elevations or roof coverings forming the envelope, or replacing them by other materials, to reach the energy standards in force, provided the materials have the same external appearance, the thickness grows by at most 0,30 m and, where the property is subject to the listed provisions of the regional planning guide or to arts. R.II.36-6 to R.II.36-9, D.II.37, § 4, R.II.37-3, R.II.37-4, R.II.37-7 to R.II.37-9, R.II.37-11 and R.II.37-12, colours and materials comply with them; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"A Modification de Le placement des matériaux de parements\nl’enveloppe d’un d’élévation ou de couvertures de toiture\nbâtiment formant l’enveloppe du bâtiment ou le\n1 x x\n(isolation, remplacement de ceux-ci par d’autres matériaux\nélévations, en vue d’atteindre les normes énergétiques en\ntoiture, baies) vigueur aux conditions suivantes :"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-779beb3e49d0bec86bfec4ae","quote":"a) les matériaux présentent le même aspect\nextérieur ;"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-779beb3e49d0bec86bfec4ae","quote":"b) l'accroissement d'épaisseur n'excède pas\n0,30 m ;"},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-779beb3e49d0bec86bfec4ae","quote":"c) lorsque le bien est soumis aux\ndispositions du guide régional\nd’urbanisme relatives aux zones\nprotégées de certaines communes en\nmatière d’urbanisme ou relatives aux\nbâtisses en site rural, ou aux articles\nR.II.36-6 à R.II.36-9, D.II.37, §4, R.II.37-3,\nR.II.37-4 et R.II.37-7 à R.II.37-9, R.II.37-11,\nR.II.37-12, les couleurs et les matériaux\nsont conformes aux indications et\nprescriptions concernées ."},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e13","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e14","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e15","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e17","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e18","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e7","e8","e2","e3"]},"conditions":[{"text":"Act: placing facing materials of elevations or roof coverings forming the building's envelope, or replacing them by other materials, with a view to reaching the energy standards in force.","evidenceIds":["e3"]},{"text":"a) The materials have the same external appearance.","evidenceIds":["e4"]},{"text":"b) The increase in thickness does not exceed 0,30 m.","evidenceIds":["e5"]},{"text":"c) Where the property is subject to the provisions of the regional planning guide on the protected zones of certain municipalities in planning matters or on buildings in a rural site, or to arts. R.II.36-6 to R.II.36-9, D.II.37, § 4, R.II.37-3, R.II.37-4, R.II.37-7 to R.II.37-9, R.II.37-11 and R.II.37-12 (the list is not a continuous range), the colours and materials comply with the indications and prescriptions concerned.","evidenceIds":["e6"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. The passage speaks of the permit exemption only; it does not say whether the row's architect mark still applies to such works.","evidenceIds":["e9","e10","e11","e12","e13"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e14","e15"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e16","e17","e18"]}],"quantities":[{"text":"Thickness increase of at most 0,30 m.","evidenceIds":["e5"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 1 (printed page 64) and PDF page 2 (printed page 65) for its conditions (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 1 (printed page 64) and PDF page 2 (printed page 65) for its conditions of the archived Wallex PDF, read on 2026-12-24, the two marks of row A1 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Row A1 is worded around reaching the energy standards in force ('en vue d’atteindre les normes énergétiques en vigueur'); envelope works with another purpose are not addressed by this row. Facing or roofing works that do not meet the conditions of points 1 and 2 are row A3 (lk-b683ca29-8583-44ca-992b-439b766192aa).","Art. R.IV.1-1 also says that acts and works exempt from a permit remain subject to the Walloon energy performance of buildings decree of 28 November 2013 and its implementing decrees: see lk-148a1311-5c8a-4a7a-8354-1384b5675788. The heritage non-exemption is also recorded in lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A1 only, with its conditions and column marks. It also takes over row A1 of the duplicate record lk-b0d7f514-2981-41c8-9832-94dcf045b6e5 (claude-w25-rev-a f1, GRAPH, MAJOR), now MERGED. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A1 of the nomenclature."},{"type":"MERGED_FROM","target":"lk-b0d7f514-2981-41c8-9832-94dcf045b6e5","evidenceIds":["e3"],"note":"lk-b0d7f514-2981-41c8-9832-94dcf045b6e5 stated rows A1, A3 and A7 with the same passages; its row A1 content is merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e14","e15","e17"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT. The later start of 1 July 2025 in the same article is only for rows U1, V1 and V2, not for row A1. The limit of 0,30 m and the list of planning-guide articles are part of the row and have this start. An earlier table applied before. The row is read from the Wallex table for the same date, not from the Gazette table. The effect on permit applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-dd118000-e198-44d2-a793-bb42c0ff3032

- inputSha256: `f7f6c60962206aeda37428630c5ae377fd50817d63e803196b35e4e314ca9e03`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-00a06159517ec6b08d0fb67b (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-572f29ada8a44137465a8fec (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8a18cb9991ce4ba97e315fbb (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd118000-e198-44d2-a793-bb42c0ff3032","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row W4 (acts and works on the public domain of roads, railways and watercourses): removing fluid networks (gas up to 20 bar), energy networks and telecommunication networks in, on or over the public domain, including private connections, accessories and related equipment, provided the ground is restored over a depth of 50 cm in a 'zone urbanisable' or 80 cm in a 'zone non urbanisable'; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-572f29ada8a44137465a8fec","quote":"L’enlèvement des réseaux de fluides, d’une\npression inférieure ou égale à 20 bars pour le\ngaz, d’énergie et de télécommunication insérés,\nancrés, prenant appui ou surplombant le\ndomaine public en ce compris les raccordements\n4 privés, les éléments accessoires et équipements x x\nconnexes tels que bornes, armoires techniques,\npylônes et poteaux pour autant que les terrains\nsoient remis en état sur une profondeur de\na) 50 centimètres en zone urbanisable ;\nb) 80 centimètres en zone non urbanisable."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e13","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on the public domain in the Walloon Region (road authorities, network operators and their contractors); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: removing networks of fluids (gas at a pressure of at most 20 bar), of energy and of telecommunication that are inserted in, anchored to, resting on or overhanging the public domain, including private connections, accessory elements and related equipment such as bollards, technical cabinets, pylons and poles. Unlike row W3, the row sets no voltage limit for energy networks and no height limit for poles.","evidenceIds":["e3"]},{"text":"The ground is restored over a depth of 50 centimetres in a 'zone urbanisable' or 80 centimetres in a 'zone non urbanisable'.","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. Whether a given public-domain or network work falls within these cases is not settled by the passages read; the passage speaks of the permit exemption only, not of the architect mark.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e11","e12"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e13","e14","e15"]}],"quantities":[{"text":"Gas at most 20 bar; restoration depth 50 cm (zone urbanisable) or 80 cm (zone non urbanisable).","evidenceIds":["e3"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 30 (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 30 of the archived Wallex PDF, read on 2026-12-24, the two marks of row W4 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","What 'zone urbanisable' and 'zone non urbanisable' cover is not defined in the passages read (they are planning-zone terms of the CoDT, not necessarily the same as a built-up area).","A permit exemption does not replace the road manager's or municipality's authorisations for occupying and signalling the public road, nor the Walloon public-road rules (`walloon-public-road-code-decree-2025-fr`, not read here).","For Flie: documentation for a contractor's work order on Walloon public roads; Flie does not decide whether a permit is needed and builds no block on it.","LR5 improvement 2026-12-24: split from lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, which stated rows W1 to W4 of nomenclature heading W, importing the W3 limits into W4 in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row W4 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06","evidenceIds":["e3"],"note":"Atomic successor: row W4 of the nomenclature."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e11","e12","e14"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT. The later start of 1 July 2025 in the same article is only for rows U1, V1 and V2, not for row W4. The restoration depths of 50 and 80 cm and the gas limit of 20 bar are part of the row and have this start. An earlier table applied before. The row is read from the Wallex table for the same date, not from the Gazette table. The effect on permit applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390

- inputSha256: `0e463376604eb7f1d24f208bc7d9beb81fcc1f443873e0ac96d10f45155703c6`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-96b304cae3af762884f18318 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-00a06159517ec6b08d0fb67b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-572f29ada8a44137465a8fec (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row W1 (acts and works on the public domain of roads, railways and watercourses): renewing the foundations and surface of roads, verges, kerbs, pavements, islands and public squares without widening the roadway, except changes of natural-stone surfaces and, for public squares, works that increase impervious surfaces; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-00a06159517ec6b08d0fb67b","quote":"Actes et travaux Pour autant qu'il n'y ait pas d'élargissement de\nsur le domaine l'assiette des voiries, le renouvellement des\npublic de la fondations et du revêtement des voiries,\nvoirie, des voies bermes, bordures, trottoirs, îlots et places\nferrées et des 1 publiques, à l'exception des changements de x x\ncours d’eau revêtements constitués de pierres naturelles et,\npour les places publiques, pour autant que les\nactes et travaux n’augmentent pas la superficie\ndes revêtements en matériau imperméable."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e13","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on the public domain in the Walloon Region (road authorities, network operators and their contractors); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: renewing the foundations and surface of roads, verges, kerbs, pavements, islands and public squares, provided the roadway's footprint (assiette des voiries) is not widened.","evidenceIds":["e3"]},{"text":"Excluded: changes of surfaces made of natural stone; for public squares, the acts and works must not increase the area of surfaces in impervious material.","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. Whether a given public-domain or network work falls within these cases is not settled by the passages read; the passage speaks of the permit exemption only, not of the architect mark.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e11","e12"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e13","e14","e15"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 30 (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 30 of the archived Wallex PDF, read on 2026-12-24, the two marks of row W1 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Row W1's text begins beside the heading column, so the quoted lines mix the heading ('Actes et travaux sur le domaine public de la voirie, des voies ferrées et des cours d’eau') and the description as extracted. Heading W continues with rows W5 onwards, not stated here.","A permit exemption does not replace the road manager's or municipality's authorisations for occupying and signalling the public road, nor the Walloon public-road rules (`walloon-public-road-code-decree-2025-fr`, not read here).","For Flie: documentation for a contractor's work order on Walloon public roads; Flie does not decide whether a permit is needed and builds no block on it.","LR5 improvement 2026-12-24: split from lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, which stated rows W1 to W4 of nomenclature heading W, importing the W3 limits into W4 in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row W1 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06","evidenceIds":["e3"],"note":"Atomic successor: row W1 of the nomenclature."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e11","e12","e14"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT. The later start of 1 July 2025 in the same article is only for rows U1, V1 and V2, not for row W1. The exclusions for natural stone and for impervious surfaces on public squares are part of the row. An earlier table applied before. The row is read from the Wallex table for the same date, not from the Gazette table. The effect on permit applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1

- inputSha256: `4ecf1fe2723c65ed1044f632fcd95046094411789fb1d73aae261f0a49c31406`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-96b304cae3af762884f18318 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-00a06159517ec6b08d0fb67b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-572f29ada8a44137465a8fec (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8a18cb9991ce4ba97e315fbb (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row W3 (acts and works on the public domain of roads, railways and watercourses): installing, moving, transforming or extending fluid networks (gas up to 20 bar), energy networks (electricity up to 70 kV) and telecommunication networks in, on or over the public domain, including private connections, accessories and related equipment such as technical cabinets, pylons and poles up to 14 m; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-00a06159517ec6b08d0fb67b","quote":"L'installation, le déplacement, la transformation\nou l'extension des réseaux de fluides, d’une\npression inférieure ou égale à 20 bars pour le"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-572f29ada8a44137465a8fec","quote":"gaz, d’énergie, d’une tension inférieure ou égale\nà 70 KV pour l’électricité, et de\n3 télécommunication insérés, ancrés, prenant x x\nappui ou surplombant le domaine public en ce\nW\ncompris les raccordements privés, les éléments\naccessoires et équipements connexes tels que\nbornes, armoires techniques, pylônes et\npoteaux d’une hauteur maximale de 14 mètres."},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on the public domain in the Walloon Region (road authorities, network operators and their contractors); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e5","e6","e2","e3"]},"conditions":[{"text":"Act: installing, moving, transforming or extending networks of fluids (gas at a pressure of at most 20 bar), of energy (electricity at a voltage of at most 70 kV) and of telecommunication that are inserted in, anchored to, resting on or overhanging the public domain.","evidenceIds":["e3","e4"]},{"text":"Included: private connections, accessory elements and related equipment such as bollards, technical cabinets, pylons and poles of a maximum height of 14 metres.","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. Whether a given public-domain or network work falls within these cases is not settled by the passages read; the passage speaks of the permit exemption only, not of the architect mark.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e12","e13"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e14","e15","e16"]}],"quantities":[{"text":"Gas at most 20 bar; electricity at most 70 kV; poles at most 14 metres high.","evidenceIds":["e3","e4"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 30 (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 30 of the archived Wallex PDF, read on 2026-12-24, the two marks of row W3 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","The term 'armoire technique' is defined in definition 1° of art. R.IV.1-1 (see lk-63a7db1e-f6e3-462a-96eb-43baf5e67963); heading X covers private connections and networks outside the public domain, not stated here.","A permit exemption does not replace the road manager's or municipality's authorisations for occupying and signalling the public road, nor the Walloon public-road rules (`walloon-public-road-code-decree-2025-fr`, not read here).","For Flie: documentation for a contractor's work order on Walloon public roads; Flie does not decide whether a permit is needed and builds no block on it.","LR5 improvement 2026-12-24: split from lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, which stated rows W1 to W4 of nomenclature heading W, importing the W3 limits into W4 in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row W3 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06","evidenceIds":["e3"],"note":"Atomic successor: row W3 of the nomenclature."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e12","e13","e15"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT. The later start of 1 July 2025 in the same article is only for rows U1, V1 and V2, not for row W3. The limits of 20 bar, 70 kV and 14 metres are part of the row and have this start. An earlier table applied before. The row is read from the Wallex table for the same date, not from the Gazette table. The effect on permit applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9

- inputSha256: `d5e08df6ea0ffe9f043c691ab1f814c5d7e109855fa16c237d8fec24b67d810a`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-91b4a0bc1bed49261ff0ed39 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-be9947e85f7975f67386e3c6 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-fc157d6d13819177d3ef8f2d (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9f00fc74e5de31cc985321be (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A9 (changes to a building's envelope): closing, opening or changing doors or openings in elevations totalling at most a quarter of the corresponding elevation's length, provided cumulatively that the elevation is not on the alignment or facing the road serving the main building, the same facing materials are used, each opening spans at most one level and any applicable planning guide is complied with; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-be9947e85f7975f67386e3c6","quote":"L'obturation, l'ouverture ou la modification de\nportes ou de baies dans les élévations totalisant\nau maximum un quart de la longueur de\nl'élévation correspondante pour autant que,\ncumulativement :"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-be9947e85f7975f67386e3c6","quote":"a) l'obturation, l'ouverture ou la\nmodification n’est pas effectuée dans une\nélévation située à l’alignement ou dont le\nplan est orienté vers la voirie de desserte\n9 x x\ndu bâtiment principal concerné ;"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-fc157d6d13819177d3ef8f2d","quote":"b) l'obturation ou la modification est\neffectuée avec les mêmes matériaux de\nparement que ceux de l'élévation ;"},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-fc157d6d13819177d3ef8f2d","quote":"c) chaque ouverture ou modification\ns'étend sur maximum un niveau ;"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-fc157d6d13819177d3ef8f2d","quote":"d) lorsque le bien est soumis à un guide\nrégional ou communal d’urbanisme, les\nactes et travaux sont conformes au guide."},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e13","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e14","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e15","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e16","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e17","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e18","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e19","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e8","e9","e2","e3"]},"conditions":[{"text":"Act: closing, opening or changing doors or openings in the elevations, totalling at most a quarter of the length of the corresponding elevation, provided the following conditions are met cumulatively.","evidenceIds":["e3"]},{"text":"a) The closing, opening or change is not made in an elevation on the alignment or whose plane faces the road serving the main building concerned.","evidenceIds":["e4"]},{"text":"b) Closing or changing is done with the same facing materials as the elevation.","evidenceIds":["e5"]},{"text":"c) Each opening or change spans at most one level.","evidenceIds":["e6"]},{"text":"d) Where the property is subject to a regional or municipal planning guide, the acts and works comply with the guide.","evidenceIds":["e7"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. The passage speaks of the permit exemption only; it does not say whether the row's architect mark still applies to such works.","evidenceIds":["e10","e11","e12","e13","e14"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e15","e16"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e17","e18","e19"]}],"quantities":[{"text":"Openings totalling at most a quarter of the length of the corresponding elevation; each on at most one level.","evidenceIds":["e3","e6"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 3 (printed page 66) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 3 (printed page 66) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A9 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages, and a comparison of rows A9 to A13 with the Gazette table as page images (pp. 45483 to 45486), which showed the same marks.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Art. R.IV.1-1 also says that acts and works exempt from a permit remain subject to the Walloon energy performance of buildings decree of 28 November 2013 and its implementing decrees: see lk-148a1311-5c8a-4a7a-8354-1384b5675788. The heritage non-exemption is also recorded in lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A9 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A9 of the nomenclature."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e15","e16","e18"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT. The later start of 1 July 2025 in the same article is only for rows U1, V1 and V2, not for row A9. The limit of a quarter of the elevation and conditions a) to d) are part of the row and have this start. An earlier table applied before. The row is read from the Wallex table for the same date, not from the Gazette table. The effect on permit applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa

- inputSha256: `1994d82f2a8ff4a10e2637c140284214c3248962225e309f75b078a6314dd51a`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-6c1e0f77a7e8085b245b8288 (context), ghent-infrastructure-works-regulation-2021/p-011d392986bdc83267611a47 (cited), ghent-infrastructure-works-regulation-2021/p-11fb3f72bd9ff76763bc360c (cited), ghent-infrastructure-works-regulation-2021/p-89bbb28ec197e9f88cdaf21e (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa","kind":"obligation","title":"Ghent NINF regulation, art. 34.1 (hindrance-reduction measures and accessibility): along the route an intact and protected footpath is always available for pedestrians (with reference to the ministerial decree of 7 May 1999 on signalling works and obstacles on the public road), with special attention for blind, visually impaired and disabled persons; where the footpath runs along the works, adequate protection is placed between the footpath and the site and between the footpath and the street","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"• Langs het wegtracé is er steeds een intact en beveiligd voetpad beschikbaar voor de voetgangers"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"(M.B. 07.05.1999 betreffende het signaleren van werken en verkeersbelemmeringen op de\nopenbare weg), met speciale aandacht voor blinden, slechtzienden en andersvalide personen. Als\nhet voetpad langs de werken ligt, dan wordt een afdoende bescherming geplaatst tussen het\nvoetpad en de werf enerzijds en tussen het voetpad en de straat anderzijds."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering\nvan hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te\nvoorzien.\nHierbij moet rekening gehouden worden met o.a. volgende maatregelen :"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City, utility companies and other clients of works in Ghent, which commit to limit hindrance in carrying out their works.","evidenceIds":["e3"]},"action":{"text":"Keep an intact and protected footpath available for pedestrians along the route and, where it runs along the works, place adequate protection between footpath and site and between footpath and street.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Along the route an intact and protected footpath is always available for pedestrians, with reference to the ministerial decree of 7 May 1999 on the signalling of works and obstacles on the public road and with special attention for blind, visually impaired and disabled persons.","evidenceIds":["e1","e2"]},{"text":"Where the footpath runs along the works, adequate protection is placed between the footpath and the site on the one hand and between the footpath and the street on the other.","evidenceIds":["e2"]},{"text":"This is one of the measures to be taken into account under the commitment of the City and the clients to limit hindrance as far as possible.","evidenceIds":["e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 34.1 introduces this point as a measure that 'must be taken into account' in limiting hindrance, under a commitment of the City and the clients. The City may impose further conditions in its answer or permits, and art. 34.3 lets it order compliance, act ex officio at the client's cost or stop the works.","Art. 34.1 lets the City's contact person and the utility company or client agree an exception to 'these provisions' for technical reasons; in the archived PDF that paragraph is indented under the bullet on weekends and holiday periods (lk-47ab3252-091d-46b8-bb12-eb59596a0fa5), and whether it also covers this measure is not stated.","Art. 66, § 4 (chapter III, whose commencement date is unknown) requires art. 34 to be strictly observed also for works under an annual authorisation (lk-43f2f1b0-24a0-4b20-983a-9f331671229f).","The separate art. 34.1 bullet on access to private property (homes and shops) is in lk-cc9edbf6-3bd6-49bb-8dbb-ae20f6d864d3. The Ghent definition of the site zone (section 8) and the note to art. 57 separately require a step-free corridor along the site zone with at least 1.2 m clear for pedestrians unless a wider passage is needed (lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01); the ministerial decree of 7 May 1999 itself is not quoted in this record.","LR5 improvement 2026-12-24: split from lk-a27352bc-4ed5-40c3-b5f1-66b3ab6f479f, which four blind Opus reviews (claude-w25-rev-a and -b, packages lp-6119fd8023b88a8552bedb3b and lp-9f3200f2906e7d1529ee4771, f1 ATOMICITY MAJOR) found joined two separately listed bullets of art. 34.1; this record holds the bullet on the intact and protected footpath, with the cross-reference to the site-zone corridor rule (claude-w25-rev-a final review f2). Quotations re-read against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a27352bc-4ed5-40c3-b5f1-66b3ab6f479f","evidenceIds":["e1"],"note":"Atomic successor: the art. 34.1 bullet on the intact and protected footpath along the route."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e4"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation). The quoted footpath rule of art. 34.1 is in chapter II. The ministerial decree of 7 May 1999 to which it refers is older. Permits given before that date stay valid under the same article. The archived copy is the text approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b

- inputSha256: `72266e219ad875290a302759b87bb61d8714714d9bdea1f8dd128982db78e4bd`
- dependencyDigests: `{"lk-8b58749c-7629-4e66-9b84-b9833325cadf": "746c1274e7c9e1a9540471861a54662fe7957d06e5b6139d7e560141b811d090"}`
- passages: ghent-infrastructure-works-regulation-2021/p-75986075d44efe85382a5c99 (context), ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (cited), ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b","kind":"obligation","title":"Ghent NINF regulation, art. 37.2 (provisional repair, method): for trench works of category 1 and 2 and specific works, the provisional repair is filled and compacted with sandy soil (reused or supplied) from the bottom to the top of the foundation, with small-scale materials, lean concrete or asphalt on top at the level of the paving; the City may always make specific arrangements with the client on the methods of provisional repair","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"De voorlopige herstelling wordt steeds uitgevoerd door het (nuts)bedrijf/ de opdrachtgever."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Voorlopig herstel bij sleufwerken categorie 1 en 2 en specifieke werken worden aangevuld en"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"verdicht worden met zandachtige grond (herbruik of geleverde zandachtige grond) van de onderkant"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"tot de bovenkant van de fundering. Daarop komen kleinschalige materialen/magere beton/asfalt op"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"kan de Stad Gent steeds specifieke afspraken maken met de opdrachtgever."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or client (opdrachtgever), which always carries out the provisional repair.","evidenceIds":["e1"]},"action":{"text":"Carry out the provisional repair of category 1 and 2 trench works and specific works by filling and compacting with sandy soil up to the top of the foundation, with small-scale materials, lean concrete or asphalt on top at paving level.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The method applies to provisional repair of trench works of category 1 and 2 and specific works (categories defined in art. 50).","evidenceIds":["e2"]},{"text":"The fill is sandy soil (reused or supplied), compacted from the bottom to the top of the foundation; on top come small-scale materials, lean concrete or asphalt at the same level as the paving.","evidenceIds":["e2","e3","e4"]},{"text":"The City may always make specific arrangements with the client on the methods of provisional repair.","evidenceIds":["e5"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e6"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","When provisional repair applies, who carries it out and its 5-working-day term are in lk-1440b336-4c98-4d92-9432-6f55e2fdef94. The categories of works and specific works are defined in art. 50 (lk-8b58749c-7629-4e66-9b84-b9833325cadf). Art. 37.1 separately bars reusing bituminous paving, also for temporary repair (lk-6929ff17-cd80-43ce-8598-e7a619a08e91). The method for category 3 works is not stated in art. 37.2.","LR5 improvement 2026-12-24: split from lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87, which a blind Opus review (claude-w25-rev-a, package lp-6119fd8023b88a8552bedb3b, f1 ATOMICITY MAJOR) found joined the separate method rule, with its narrower scope and the City's power to agree other methods, with the cases and term of provisional repair; this record holds the method rule. Quotations re-read against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87","evidenceIds":["e2"],"note":"Atomic successor: the art. 37.2 method of provisional repair for category 1 and 2 trench works and specific works."},{"type":"DEPENDS_ON","target":"lk-8b58749c-7629-4e66-9b84-b9833325cadf","evidenceIds":["e2"],"note":"The method rule applies to 'sleufwerken categorie 1 en 2 en specifieke werken'; the categories and specific works are defined in art. 50, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e6"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation). The quoted method of art. 37.2 for provisional repair is in chapter II. Permits given before that date stay valid under the same article. The archived copy is the text approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1440b336-4c98-4d92-9432-6f55e2fdef94

- inputSha256: `ac1267fdfc1a95f6dcc9732afd3f9c4212eaa9227db715cab7141e3803e9821c`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-75986075d44efe85382a5c99 (context), ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (cited), ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (context), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1440b336-4c98-4d92-9432-6f55e2fdef94","kind":"obligation","title":"Ghent NINF regulation, art. 37.2 (provisional repair): the client repairs provisionally where, by way of exception, it cannot repair definitively at once (within five working days), where the definitive repair is carried out by the City's contractor, in the art. 34.1 situations on less nuisance and accessibility or where specific circumstances require it; provisional repair is always carried out by the utility company or client and, where it applies at the end of the work in the trench or pit, within 5 working days after that end (unless reasoned and in special circumstances)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"De opdrachtgever herstelt voorlopig als hij (per uitzondering zoals bepaald in art. 37.3, al. 1) niet"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"onmiddellijk (binnen de vijf werkdagen) definitief kan herstellen of als het definitief herstel wordt"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"uitgevoerd door de aannemer van de Stad Gent. Hij herstelt ook voorlopig voor situaties zoals"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"bepaald in art. 34.1 inzake minder hinder en toegankelijkheid of indien gevraagd door specifieke"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"De voorlopige herstelling wordt steeds uitgevoerd door het (nuts)bedrijf/ de opdrachtgever."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"Als voorlopig herstel van toepassing is aan het einde van het werk in de sleuf/put, dan wordt het"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"voorlopig herstel uitgevoerd binnen de 5 werkdagen na het einde van het werk in de sleuf/put (tenzij"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"gemotiveerd en mits bijzondere omstandigheden)."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"De Stad Gent kan voorwaarden stellen over de termijn tussen voorlopig herstel en definitief herstel."},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Voor zover de Stad Gent geen opdrachtgever is van het definitief herstel. De periode tussen voorlopig"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"herstel in opdracht van de opdrachtgever en definitief herstel door de aannemer van de Stad Gent is"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of the works (the utility company or other client, opdrachtgever).","evidenceIds":["e1","e5"]},"action":{"text":"Carry out a provisional repair of the public domain where art. 37.2 requires it, within the set term.","evidenceIds":["e1","e6","e7"]},"conditions":[{"text":"Provisional repair applies where the client, by way of exception (art. 37.3, para. 1), cannot repair definitively at once (within five working days), or where the definitive repair is carried out by the City's contractor.","evidenceIds":["e1","e2","e3"]},{"text":"The client also repairs provisionally in the situations of art. 34.1 on less nuisance and accessibility, or where specific circumstances require it.","evidenceIds":["e3","e4"]},{"text":"Provisional repair is always carried out by the utility company or client.","evidenceIds":["e5"]},{"text":"Where the City is not the client of the definitive repair, it may set conditions on the term between provisional and definitive repair; the period between provisional repair ordered by the client and definitive repair by the City's contractor is set in art. 37.4.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"The 5-working-day term does not apply where a departure is reasoned and there are special circumstances.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Where provisional repair applies at the end of the work in the trench or pit, it is carried out within 5 working days after that end.","evidenceIds":["e6","e7"]},{"text":"'Werkdagen' are Monday to Friday except statutory public holidays (art. 59).","evidenceIds":["e12"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e13"]}],"quantities":[{"text":"5 working days.","evidenceIds":["e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 34.1 (less nuisance and accessibility) lists measures to be taken into account; among them, before a weekend or holiday period of at least two calendar days all trenches and pits in the public domain are filled (even provisionally) to paving level (lk-47ab3252-091d-46b8-bb12-eb59596a0fa5). Art. 37.2 does not list which art. 34.1 situations it means, so that rule is not stated as the only one. Working hours on working days are in lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75.","The method of provisional repair for category 1 and 2 trench works and specific works (art. 37.2, last paragraph) is in lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b.","For Flie: a Ghent work order could carry the date the trench work ended and an office-visible due date for the provisional repair; Flie does not decide whether provisional repair applies.","LR5 improvement 2026-12-24: split from lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87, which a blind Opus review (claude-w25-rev-a, package lp-6119fd8023b88a8552bedb3b, f1 ATOMICITY MAJOR) found joined the cases, actor and term of provisional repair with the separate method rule for category 1 and 2 trench works and specific works; this record holds the cases, actor and term, and replaces the 'art. 34.1 not analysed' limitation with a reference to the art. 34.1 weekend and holiday filling rule (claude-w25-rev-a f2, claude-w25-rev-b f2). Quotations re-read against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87","evidenceIds":["e5"],"note":"Atomic successor: the art. 37.2 cases in which provisional repair applies, who carries it out and its 5-working-day term."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e13"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation). The quoted arts. 37.2 and 59 (working days) are in chapter II. Permits given before that date stay valid under the same article. The archived copy is the text approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75

- inputSha256: `7708ebd580cfe9f5b9a4864ca6976faf6f9831bce5e0c74002859982452bb53b`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (cited), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (cited), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (context), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (cited), ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-infrastructure-works-regulation-2021/p-2d1093284d0b9608052853a5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75","kind":"deadline","title":"Ghent NINF regulation, art. 26.2 (category 1 and 2 and specific works; Code text, to which the Ghent partly derogating provision applies the principles and terms of the Ghent supplementary provision): the utility company or client gives the residents in the immediate surroundings of the works, at least 48 hours before the start (at the latest 7 calendar days before where the works affect mobility in or accessibility of one or more streets, unless the permit or prior agreements with the City provide otherwise), written information on the client(s), a description of the works, the place, the expected start date, the execution term, the expected hindrance, contacts of the client and of the site manager (at least a telephone number), a statement that the telephone number for questions on site signalling is on a board along the site, the phasing and, where needed, the specific arrangements with the waste-collection services","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Het nutsbedrijf / de opdrachtgever bezorgt aan de bewoners in de directe omgeving van de werken\ntenminste 48 uur voor de start van de werken schriftelijk onderstaande informatie:"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"• Naam van de opdrachtgever(s)\n• Beschrijving van de werken (inclusief indien van toepassing: overkoppelingen, informatie (dit mag\nalgemeen zijn) over tijdelijk en definitief herstel)\n• Plaats"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-f76a9bcdf6b63d95926d69d0","quote":"• Vermoedelijke startdatum\n• Uitvoeringstermijn\n• Vermoedelijke hinder – standaard beschrijving mag\n• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)\n• Contact van de werfverantwoordelijke (minstens een telefoonnummer)\n• Melding dat het telefoonnummer voor vragen over de werfsignalisatie terug te vinden is op een\nbord langs de werf\n• Fasering van de werken (standaard beschrijving mag)\n• De specifieke afspraken met de diensten voor afvalinzameling (indien dit nodig is door de omvang\nof door de aard van de werken)"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"26.2. Werken van categorie 1 en 2 en specifieke werken"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"Als de Stad Gent vaststelt dat de melding van de start van de werken of de schriftelijke informatie\naan de bewoners niet gebeurd is of niet tijdig bezorgd is, dan kan ze de start van de werken uitstellen\nof de werken stilleggen tot de noodzakelijke informatie bezorgd is plus de minimale termijn voor de\nstart van het werk dat de info geleverd moest worden volgens art. 24-26."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De Stad Gent kan de start van de werken weigeren of werken stilleggen als de informatieplicht niet vervuld is."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De principes van voorgaande aanvullende bepaling zijn van toepassing, met inbegrip van de daarin vermelde\ntermijnen, tenzij anders voorzien in de vergunning of op basis van voorafgaande afspraken met de Stad Gent."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Bij werken die de mobiliteit in en/of de bereikbaarheid van een of meerdere straten impacteren, de moet de\nbewonersbrief uiterlijk 7 kalenderdagen vóór de start van de werken bedeeld worden.."},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-f76a9bcdf6b63d95926d69d0","quote":"Voor aanvang van de werken bezorgt het nutsbedrijf / de opdrachtgever aan de Stad Gent digitaal\neen kopie van deze brief ."}],"actor":{"text":"The utility company or client of category 1 and 2 and specific works in Ghent.","evidenceIds":["e1","e4"]},"action":{"text":"Give the residents in the immediate surroundings of the works the listed information in writing at least 48 hours before the start, or at the latest 7 calendar days before the start where the works affect mobility in or accessibility of one or more streets.","evidenceIds":["e1","e8","e9"]},"conditions":[{"text":"Applies to category 1 and 2 and specific works (art. 26.2).","evidenceIds":["e4"]},{"text":"Under the Ghent partly derogating provision of art. 26.2, the principles of the preceding Ghent supplementary provision of art. 26 apply to these works, including the terms stated there, unless the permit or prior agreements with the City provide otherwise. That supplementary provision requires the residents' letter (bewonersbrief) to be delivered at the latest 7 calendar days before the start where the works affect mobility in and/or accessibility of one or more streets (lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15). Art. 26.2 itself calls the 48-hour written information 'this letter' (deze brief) where it requires a digital copy for the City.","evidenceIds":["e8","e9","e10"]},{"text":"The written information states: the name of the client(s); a description of the works (including, where applicable, connections, and information, which may be general, on temporary and definitive repair); the place; the expected start date; the execution term; the expected hindrance (a standard description is allowed); a contact of the utility company or client and of the site manager (at least a telephone number each); a statement that the telephone number for questions on site signalling can be found on a board along the site; the phasing of the works (a standard description is allowed); and the specific arrangements with the waste-collection services, where the size or nature of the works requires them.","evidenceIds":["e2","e3"]},{"text":"Under art. 26.4, if the written information to residents was not given or not given in time, the City may postpone the start or stop the works until the necessary information is delivered plus the minimum term before the start in which it had to be given under arts. 24-26; the Ghent supplementary provision also lets the City refuse the start or stop the works if the information duty is not fulfilled.","evidenceIds":["e5","e6"]}],"timing":[{"text":"At least 48 hours before the start of the works; where the works affect mobility in or accessibility of one or more streets, at the latest 7 calendar days before the start (Ghent supplementary-provision term applied by the art. 26.2 partly derogating provision), unless the permit or prior agreements with the City provide otherwise.","evidenceIds":["e1","e8","e9"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e7"]}],"quantities":[{"text":"48 hours before the start.","evidenceIds":["e1"]},{"text":"7 calendar days before the start, where the works affect mobility in or accessibility of one or more streets.","evidenceIds":["e8","e9"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The art. 26.2 partly derogating provision expressly applies the terms of the Ghent supplementary provision (7-calendar-day residents' letter where mobility or accessibility is affected, 5-calendar-day operator contact: lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-d563c5a0-88a6-42a6-a453-7472a0e781f3). The supplementary provision calls the document the residents' letter (bewonersbrief) and art. 26.2 calls the 48-hour written information 'this letter' (deze brief) in the copy-to-the-City sentence, but the text does not expressly say they are one and the same letter; this record reads the 7-day term as governing this written information where mobility or accessibility is affected, with 48 hours as the minimum otherwise.","Art. 66, § 3 (chapter III, whose commencement date is unknown) applies the information duty of art. 26.2 to works under an annual authorisation unless the college sets other conditions (lk-43f2f1b0-24a0-4b20-983a-9f331671229f).","For Flie: an office reminder 7 calendar days before a Ghent work order's planned start where it affects mobility or accessibility of streets, and otherwise 48 hours before, could help the company meet this term; Flie sends no letters itself and keeps no residents' data.","LR5 improvement 2026-12-24: split from the compound record lk-af5874ec-2555-4a6b-9dcd-179269958290, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately amendable duties of art. 26 with different triggers, recipients and terms; this record states one of them (the 48-hour written information to residents of art. 26.2). The original keeps its text and history.","LR5 improvement 2026-12-24: after the blind Opus initial reviews of package lp-9eb604e3012365f7ae2689ae (claude-w25-rev-a f1, MAJOR; claude-w25-rev-b f1, MINOR), added the 7-calendar-day term that the art. 26.2 Ghent partly derogating provision applies to works affecting mobility or accessibility of streets, with its permit/agreement proviso, to the action, a condition, the timing and the quantities, replaced the limitation that called the reach of that proviso unstated, and corrected the title so that the 48-hour duty is described as Code text and the Ghent partly derogating provision as the sentence applying the supplementary-provision terms.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-af5874ec-2555-4a6b-9dcd-179269958290","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e7"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation). The quoted arts. 26.2 and 26.4 and the Ghent term of 7 calendar days are in chapter II. For works under an annual authorisation (art. 66, § 3) the duty starts only with chapter III, whose start is not archived. Permits given before that date stay valid under the same article. The archived copy is the text approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### gazette-2025-04-29-codt-r-iv-1-1 p-9501626ff2901a452f2433e6 (context by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-d20cb55f6942716c07fc29e0 (cited by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-f96512b5e0e375bbdfa7fc53 (cited by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-65b4ac53be4e0e79f8f90ba6 (context by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-882ec6125af9a2c4395546ad (cited by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-577bbbcbbeeae35e35dc8b44 (cited by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-779beb3e49d0bec86bfec4ae (cited by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-c870f64c1ded152367b31dc9 (cited by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841)

```text
végétale(s) sur une construction ou une
installation existante.
Le placement ou le remplacement de matériaux
de parements d'élévation et de couvertures de
3 toiture par des matériaux de parements qui ne x x
remplissent pas les conditions visées aux points
1 et 2.
4 La pose de volets x x
La pose d’un grillage ou d’un garde-corps non
5 x x
visible depuis le domaine public
La pose d’une peinture ou d’un enduit sur une
construction existante ou le sablage ou le
6 x x
rejointoyage d’une construction existante qui
modifie son aspect architectural.
Le placement ou le remplacement de portes ou
de châssis, en élévation ou en toiture, par des
7 x x
portes ou des châssis visant à atteindre les
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-91b4a0bc1bed49261ff0ed39 (cited by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

```text
normes énergétiques en vigueur.
L'obturation, l'ouverture ou la modification de
baies situées dans le plan des versants de la
toiture, sur maximum un niveau et totalisant au
maximum un quart de la longueur de l'élévation
8 x x
correspondante, pour autant que l’obturation
ou la modification soit effectuée dans les mêmes
matériaux que ceux de la toiture.
65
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

### gazette-2025-04-29-codt-r-iv-1-1 p-7941befad215c45d62493969 (context by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

```text
Art. 6. A l’article 152 du même arrêté du 25 avril 2024, tel que modifié par l’arrêté du Gouvernement wallon du
23 juillet 2024, les modifications suivantes sont apportées :
1° à l’alinéa 2, les mots « 43, 1° à 26°, a), 45, 2° « sont abrogés ;
2° à l’alinéa 2, la phrase « Le dernier alinéa de l’article 43 insérant une rubrique « Z/1 « , « Commerces « entre en
vigueur le 1er août 2024 » est abrogée.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ed16b4f394ed0b58a38753cd (cited by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

```text
Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025.
Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-98ea961f61093908f58bda7f (context by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-planning-code-codt-regulatory-part-fr p-f952b1e481a4bb2b78a3091a (context by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-planning-code-codt-regulatory-part-fr p-ff44a6af6ee89c51aaa36904 (cited by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-planning-code-codt-regulatory-part-fr p-56e578bbbfaf18d896967136 (context by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

```text
Table des matières
```

### walloon-planning-code-codt-regulatory-part-fr p-45053659d0e8a837dfd01550 (context by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-planning-code-codt-regulatory-part-fr p-ef1159c30b54c887428bef6a (cited by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-planning-code-codt-regulatory-part-fr p-cc2f3631fa45e2e0dcd6ad0e (context by lk-6aa1d9ff-dc26-4f30-9520-b249bac2ca1f, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-b683ca29-8583-44ca-992b-439b766192aa, lk-daf275d0-72d2-454a-a1e9-d7b21e482841, lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-be9947e85f7975f67386e3c6 (cited by lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

```text
Actes / travaux /
Descriptions/caractéristiques
installations
L’obturation, l’ouverture ou la modification de
baies situées dans le plan d’une toiture
plateforme pour autant que l’obturation soit
effectuée dans les mêmes matériaux que ceux
de la toiture et que l’ouverture ou la
modification ne soit pas visible depuis la voirie.
L'obturation, l'ouverture ou la modification de
portes ou de baies dans les élévations totalisant
au maximum un quart de la longueur de
l'élévation correspondante pour autant que,
cumulativement :
a) l'obturation, l'ouverture ou la
modification n’est pas effectuée dans une
élévation située à l’alignement ou dont le
plan est orienté vers la voirie de desserte
9 x x
du bâtiment principal concerné ;
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-fc157d6d13819177d3ef8f2d (cited by lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

```text
b) l'obturation ou la modification est
effectuée avec les mêmes matériaux de
parement que ceux de l'élévation ;
c) chaque ouverture ou modification
s'étend sur maximum un niveau ;
d) lorsque le bien est soumis à un guide
régional ou communal d’urbanisme, les
actes et travaux sont conformes au guide.
L'obturation, l'ouverture ou la modification de
portes ou de baies totalisant au maximum un
10 quart de la longueur de l'élévation x x
correspondante qui ne remplissent pas les
conditions visées aux points 7, 8 et 9.
Le placement ou le remplacement de cheminées
ou de conduits de cheminée, de gouttières ou de
tuyaux de descentes d'eau de pluie, de systèmes
d’évacuation pour des installations telles que
hotte, chaudière, pour autant que, lorsque le
11 bien est soumis aux dispositions du guide x x
régional d’urbanisme relatives aux zones
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-9f00fc74e5de31cc985321be (cited by lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-bb75009463a6ed7e01954542 (context by lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-b683ca29-8583-44ca-992b-439b766192aa)

```text
protégé, du point de vue thermique, de l’environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;
4° espace de cours et jardins : l’espace au sol à vocation d’agrément lié à une habitation situé soit à l’arrière, soit
à l’avant, soit sur le côté de celle-ci et constitué : a) soit, d’une cour qui est l’espace pourvu d’un revêtement en dur ou
en matériau discontinu ; b) soit, d’un jardin qui est l’espace végétalisé ; c) soit, d’une combinaison de ces deux éléments ;
5° installation technique visée au point Y: les équipements techniques installés sur un site à proximité des antennes
de télécommunications ou d’installations de télédistribution, de fibre optique, de transport et de distribution
d’électricité et de gaz et qui sont nécessaires au bon fonctionnement et à la sécurité du site, tels que les câbles fixés au
sol, les chemins de câbles couvrant les câbles fixés au sol, les caillebotis, les boîtiers de modules radio distants, les
concentrateurs, l’éclairage, les rambardes de sécurité amovibles, les systèmes de protection anti-foudre, les dalles de
stabilisation de mâts, transformateurs de mesure, de protections électriques et de point neutre, les batteries, les groupes
électrogènes, les murs anti-bruits autour des transformateurs, les encuvements, citernes et cuves enterrées, l’égouttage
interne ;
6° pergola : la petite structure de jardin faite de poutres en forme de toiture soutenue par des colonnes, qui sert de
support à des plantes grimpantes ;
7° propriété : un ensemble immobilier homogène en droit et en fait ;
8° ruche : une structure abritant une colonie d’abeilles ;
9° rucher : un bâtiment construit pour abriter des ruches ;
10° site technique déjà aménagé : les terrains sur lesquels se situent des installations pour la production, le
transport et la distribution d’eau potable, d’électricité ou de gaz naturel ou pour l’épuration des eaux ;
11° unité fonctionnelle : un ensemble d’éléments qui sont situés à proximité l’un de l’autre et qui, pris séparément
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-476a163eb66cd3573d4934f2 (cited by lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-00a06159517ec6b08d0fb67b (cited by lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-572f29ada8a44137465a8fec (cited by lk-dd118000-e198-44d2-a793-bb42c0ff3032, lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-96b304cae3af762884f18318 (context by lk-e7beb7c7-bcc5-4c8d-9879-e85d6416a390, lk-ee05077a-a34f-4ab0-83a9-97163fdb31c1)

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

### ghent-infrastructure-works-regulation-2021 p-6c1e0f77a7e8085b245b8288 (context by lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa)

```text
Artikel 34. Veiligheid van de werf, minderhinder maatregelen en toegankelijkheid
34.1. Minderhindermaatregelen en toegankelijkheid
Aanvullende bepaling Stad Gent
De Stad Gent kan in het kader van haar minderhinder-beleid steeds voorwaarden opleggen die niet uitdrukkelijk
voorzien zijn in de Code of die hiervan afwijken.
Terzake wordt o.m. ook verwezen naar de aanvullende en afwijkende bepalingen bij artikel 26 (Informatieplicht
naar de bewoners), artikel 28 (Algemene bepalingen bij de uitvoering van de werken) en artikel 29 (Uren voor
de uitvoering van de werken).
Bij het plaatsen van vergunde signalisatie zijn de volgende principes strikt na te leven.
De signalisatie moet vóór de aanvang van de inname volledig conform de verkeersreglementering geplaatst
worden en is onmiddellijk erna te verwijderen.
Parkeer(verbods)borden moeten ten laatste 48u vóór de aanvang van de inname geplaatst worden, d.i. de
uiterste termijn voor de kennisgeving van de nummerplaten van voertuigen die op dat moment tussen de borden
geparkeerd staan. Deze kennisgeving moet steeds gebeuren via het daartoe bestemde e-formulier op de website
van de Stad Gent.
Reglement over infrastructuur- en nutswerken in Gent - pag 32 van 56
De data en uren op het blauwe onderbord van parkeer(verbods)borden zijn zodanig in te vullen dat
parkeerplaatsen niet langer dan noodzakelijk onttrokken worden aan het publiek gebruik, desgevallend
overeenkomstig de vergunning
De vergunninghouder neemt alle redelijke maatregelen ter voorkoming van misbruiken, ongevallen of hinder
```

### ghent-infrastructure-works-regulation-2021 p-011d392986bdc83267611a47 (cited by lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa)

```text
(zoals het degelijk vastmaken van verkeersborden, palen en voeten).
De vergunde signalisatie wordt tijdig, duidelijk zichtbaar maar ook steeds op de minst hinderlijke wijze
opgesteld, en mag geen belemmering vormen voor het veilig en vlot verkeer op de rijweg, voet- en fietspaden.
De borden worden op of tegen de parkeerstrook of op de berm geplaatst, niet op het voet- of fietspad. De
veiligheid voor voetgangers en fietsers moet altijd worden gegarandeerd. Voor de plaatsing van de borden kan
enkel worden afgeweken als er feitelijk geen enkele andere mogelijkheid is en op voorwaarde dat het vlot
verkeer van voetgangers en fietsers zo min mogelijk in het gedrag komt.
Borden ‘fietsers afstappen’ zijn in principe niet toegestaan.
Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering
van hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te
voorzien.
Hierbij moet rekening gehouden worden met o.a. volgende maatregelen :
• de openbare veiligheid garanderen (onder meer signalisatie);
• ervoor zorgen dat de verkeersafwikkeling gebeurt door toepassen van het STOP-beginsel (art. 4,
al. 2, 1° Mobiliteitsdecreet) met specifieke aandacht voor de zwakke weggebruiker en onder meer
door uitvoering in verschillende fasen
• de toegankelijkheid van privé-eigendom garanderen : woningen en handelspanden moeten
permanent toegankelijk zijn voor voetgangers; hiervoor wordt de sleuf aangevuld of overbrugd
met een personenbruggetje voorzien van zijdelingse steunen;
• Langs het wegtracé is er steeds een intact en beveiligd voetpad beschikbaar voor de voetgangers
```

### ghent-infrastructure-works-regulation-2021 p-11fb3f72bd9ff76763bc360c (cited by lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa)

```text
(M.B. 07.05.1999 betreffende het signaleren van werken en verkeersbelemmeringen op de
openbare weg), met speciale aandacht voor blinden, slechtzienden en andersvalide personen. Als
het voetpad langs de werken ligt, dan wordt een afdoende bescherming geplaatst tussen het
voetpad en de werf enerzijds en tussen het voetpad en de straat anderzijds.
• De inritten of doorgangen naar garages zo kort mogelijk onderbreken tenzij technisch
onvermijdbaar. Tenzij anders werd overeengekomen met de Stad Gent en gecommuniceerd aan
de betrokkenen, wordt op het einde van elke dag de toegang mogelijk gemaakt. Er kunnen
specifieke afspraken gemaakt worden over deze termijnen.
• Na het opbreken van de verharding en de aanleg van de nutsleidingen, volgen de aanvulling van
de sleuf en de heraanleg van de verharding steeds zo kort mogelijk op elkaar. De maximaal
openliggende sleuf mag nooit meer dan 250m bedragen, tenzij de Stad Gent hier uitdrukkelijk
toelating voor heeft gegeven.
• Voor het begin van het weekend of een vakantieperiode van minstens twee kalenderdagen,
gelden volgende regels:
(1) alle sleuven en putten in het publiek domein aanvullen (zelfs indien voorlopig) tot op het
niveau van de bestrating en
(2) het nog te herbestraten gedeelte in de bebouwde kom moet minder dan 50 meter van de
sleuflengte bedragen. Bij het nog te herbestraten gedeelte brengt het (nuts)bedrijf / de
opdrachtgever signalisatie aan. De bepaling over herbestrating geldt niet bij dringende werken.
Reglement over infrastructuur- en nutswerken in Gent - pag 33 van 56
```

### ghent-infrastructure-works-regulation-2021 p-89bbb28ec197e9f88cdaf21e (context by lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa)

```text
In overleg tussen de contactpersoon van de Stad Gent en het nutsbedrijf/ de opdrachtgever kan
op deze bepalingen een uitzondering worden toegestaan om technische redenen. Onder meer bij
overkoppelingen i.k.v. een werk kan op de bepaling over herbestrating een uitzondering worden
toegestaan.
De Stad Gent kan, voor zover gemotiveerd door specifieke omstandigheden, specifieke ‘minder
hinder’ voorwaarden en voorwaarden inzake toegankelijkheid opleggen in haar antwoord*** op de
vraag* voor een werk of in een signalisatievergunning of in haar toelating voor inname openbaar
domein.
34.2. Veiligheid van de werf
Interpretatieve nota Stad Gent
Onder het begrip veiligheid van de werf worden ook in- en uitrijbewegingen en andere manoeuvres op of langs
de werf, die de veiligheid in het gedrang kunnen brengen, verstaan.
De werkzaamheden worden uitgevoerd rekening houdend met de openbare veiligheid en met
respect voor de privé-eigendom. Het nutsbedrijf / de opdrachtgever schikt zich naar de wetgeving
voor de signalisatie van werken en hindernissen op de openbare weg en zorgt ervoor dat alle vereiste
veiligheidsbepalingen in acht worden genomen zoals beschreven in de reglementen en wettelijke
bepalingen.
Deze bepalingen zijn van toepassing op de volledige duurtijd van de werken van bij de aanvang tot
het einde van de werken, ongeacht de opdrachtgever / aannemer / uitvoerder en ongeacht eventueel
tijdelijke onderbrekingen van de effectieve werken.
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa, lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b, lk-1440b336-4c98-4d92-9432-6f55e2fdef94, lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa, lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b, lk-1440b336-4c98-4d92-9432-6f55e2fdef94, lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75)

```text
Artikel 69. Inwerkingtreding en overgangsbepalingen
Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating
voor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en
schepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen
vaststellen (bvb. in relatie tot de verwachte wijziging van het decreet van 4 april 2014 houdende de
uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest
(GIPOD-decreet) en de uitbreiding van het digitale GIPOD-systeem)
De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit
reglement blijven geldig, tenzij het noodzakelijk is om hierover een nieuwe beslissing te nemen. De
Stad Gent streeft in dat geval naar een maximale continuïteit voor eerder vergunde werken die reeds
in uitvoering of concreet gepland zijn.
Tweejaarlijks wordt de werking van dit reglement geëvalueerd.
(einde reglement)
Reglement over infrastructuur- en nutswerken in Gent - pag 52 van 56
Reglement over infrastructuur- en nutswerken in Gent - pag 53 van 56
Bijlage
Overzicht van bijkomende bepalingen per artikel
Afdeling 1: Algemene bepalingen
1. Voorwerp van de code Interpretatieve nota
2. Doel van de code Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa, lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b, lk-1440b336-4c98-4d92-9432-6f55e2fdef94, lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75)

```text
3. Wettelijk en statutair kader Interpretatieve nota
4. Naleving van de code Aanvullende bepaling
5. Sperperiode Aanvullende bepaling
6. Installaties Aanvullende bepaling
7. Overdracht Interpretatieve nota
8. Contactpersoon van de Stad Gent Interpretatieve nota
9. Toezichter en/of contactpersoon van de opdrachtgever Interpretatieve nota
Afdeling 2: Planning, coördinatie en studie van de werken Interpretatieve nota
10. Meerjarenplanning Deels afwijkende bepaling
11. Jaarplanning van werken met het (nuts)bedrijf als opdrachtgever
12. Jaarplanning van werken met de Stad Gent als opdrachtgever
13. Coördinatie en studie van een werk
14. Coördinatie en studie van een louter nutswerk
15. Coördinatie en studie van een werk andere dan loutere nutswerken met de Stad Interpretatieve nota
Gent als opdrachtgever (bouwheer) Deels afwijkende bepaling
16. Coördinatie en studie van een gecombineerd werk met een andere instantie dan
de Stad Gent als (mede)opdrachtgever
Afdeling 3: Vraag* voor werken, algemene toelating voor werken en melding van
werken
Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-75986075d44efe85382a5c99 (context by lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b, lk-1440b336-4c98-4d92-9432-6f55e2fdef94)

```text
Artikel 37. Opbraak en herstel
Aanvullende bepaling Stad Gent
Wegmarkeringen moeten steeds hersteld worden in hun oorspronkelijke staat en kleur, tenzij anders bepaald
door de Stad Gent.
37.1. Algemeen
De werken worden uitgevoerd overeenkomstig het SB 250.
Het (nuts)bedrijf / de opdrachtgever herstelt de werkzone volgens de regels van de kunst en met
oorspronkelijke materialen. Alleen onbeschadigde materialen mogen hergebruikt worden.
Verhardingen in herbruikbare materialen ( tegels, straatstenen, ...) alsook aanhorigheden van de
wegen (boordstenen, rioolkolken, deksels, straatgoten, trottoirbanden...) worden zeer omzichtig
opgebroken, gereinigd en gesorteerd.
Als de sleuf zich juist naast de boordsteen bevindt en de boordsteen komt vrij te staan, dan kan de
Stad Gent verplichten dat het (nuts)bedrijf / de opdrachtgever deze opnieuw plaatst waarbij de
straatgoten en trottoirbanden voor het herplaatsen volledig gezuiverd worden.
Verhardingen in beton en bitumineuze verhardingen worden steeds over de volledige dikte ingezaagd
alvorens te worden opgebroken. Bitumineuze verhardingen mogen niet hergebruikt worden, ook niet
voor tijdelijk herstel. Het herplaatsen van uitgesneden asfaltplakken of gebruik van koud asfalt is niet
toegestaan.
Bij plaatsing van een leiding in het fiets- en/of voetpad (met uitzondering van monoliete
verhardingen) gebeurt de herstelling over een breedte gelijk aan de sleufbreedte. Het nutsbedrijf /
```

### ghent-infrastructure-works-regulation-2021 p-cce4afbed54507ca931e0766 (cited by lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b, lk-1440b336-4c98-4d92-9432-6f55e2fdef94)

```text
opdrachtgever is tevens verantwoordelijk voor het resultaat van het herstel naast de sleuf (30 cm
links van de sleuf en 30 cm rechts van de sleuf). Bij monoliete verhardingen gebeurt de herstelling
zoals bepaald in het SB 250.
Als de Stad Gent een werk toelaat in de sperperiode van 5 jaar, dan kan ze bijkomende voorwaarden
opleggen over het herstel om te vermijden dat het herstel in de bovenbouw zichtbaar is. De Stad
Gent schrijft deze voorwaarde in, in haar antwoord*** op de vraag* voor het werk.
Reglement over infrastructuur- en nutswerken in Gent - pag 35 van 56
Herstel van werken categorie 3, in opdracht van het nutsbedrijf of derde opdrachtgever (andere dan
de Stad Gent), mag alleen nog uitgevoerd worden door personen met een geldig certificaat van de
opleiding ‘herstel standaardbestrating puntwerken’.
37.2. Voorlopige herstelling
De opdrachtgever herstelt voorlopig als hij (per uitzondering zoals bepaald in art. 37.3, al. 1) niet
onmiddellijk (binnen de vijf werkdagen) definitief kan herstellen of als het definitief herstel wordt
uitgevoerd door de aannemer van de Stad Gent. Hij herstelt ook voorlopig voor situaties zoals
bepaald in art. 34.1 inzake minder hinder en toegankelijkheid of indien gevraagd door specifieke
omstandigheden.
De voorlopige herstelling wordt steeds uitgevoerd door het (nuts)bedrijf/ de opdrachtgever.
Als voorlopig herstel van toepassing is aan het einde van het werk in de sleuf/put, dan wordt het
voorlopig herstel uitgevoerd binnen de 5 werkdagen na het einde van het werk in de sleuf/put (tenzij
gemotiveerd en mits bijzondere omstandigheden).
```

### ghent-infrastructure-works-regulation-2021 p-9de581a0ae088f528ecc8275 (cited by lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b, lk-1440b336-4c98-4d92-9432-6f55e2fdef94)

```text
De Stad Gent kan voorwaarden stellen over de termijn tussen voorlopig herstel en definitief herstel.
Voor zover de Stad Gent geen opdrachtgever is van het definitief herstel. De periode tussen voorlopig
herstel in opdracht van de opdrachtgever en definitief herstel door de aannemer van de Stad Gent is
bepaald in art. 37.4.
Voorlopig herstel bij sleufwerken categorie 1 en 2 en specifieke werken worden aangevuld en
verdicht worden met zandachtige grond (herbruik of geleverde zandachtige grond) van de onderkant
tot de bovenkant van de fundering. Daarop komen kleinschalige materialen/magere beton/asfalt op
hetzelfde niveau van de bestrating. In verband met de uitvoeringsmethoden van voorlopig herstel
kan de Stad Gent steeds specifieke afspraken maken met de opdrachtgever.
37.3. Definitief herstel door de opdrachtgever en verplichting tot verbeterd herstel
Het (nuts)bedrijf/ de opdrachtgever start met de definitieve herstelling van het openbaar domein
onmiddellijk (ten laatste binnen de vijf werkdagen) na de werken in de sleuf/put. Deze termijnen
kunnen mits grondige motivatie (bijvoorbeeld weersomstandigheden) en mits overleg worden
verlengd.
De Stad Gent kan bij elk werk dat slecht hersteld is de opdrachtgever verplichten om het herstel te
verbeteren of te herdoen
Bij vaststelling van slecht herstel stuurt de Stad Gent een verwittiging (inclusief beeldmateriaal) aan
de opdrachtgever. Dit geldt tevens als formele ingebrekestelling.
Het verbeterd herstel gebeurt binnen de tien werkdagen na de verwittiging door de Stad Gent, tenzij
anders overeengekomen. Mits grondige motivatie (bijvoorbeeld weersomstandigheden) kan de
```

### ghent-infrastructure-works-regulation-2021 p-7838b0f4d7fb1ee176e188a5 (context by lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b, lk-1440b336-4c98-4d92-9432-6f55e2fdef94)

```text
opdrachtgever afwijking van deze termijn aanvragen.
Ter controle kan de Stad Gent proeven zoals voorzien in het SB 250 eisen ten laste van de
opdrachtgever. De opdrachtgever meldt dat het verbeterd herstel is uitgevoerd. Indien nodig wordt
er ter plaatse gegaan.
Als het ‘verbeterd’ herstel door de opdrachtgever opnieuw slecht is uitgevoerd of als het
nieuwe/verbeterde herstel niet is uitgevoerd binnen de door de Stad Gent opgelegde termijn, dan
kan de Stad Gent de opdrachtgever opnieuw verplichten tot verbeterd herstel volgens de procedure
zoals beschreven in dit artikel. Dan kan de Stad Gent er ook voor kiezen om ambtshalve te herstellen
ten laste van de opdrachtgever zoals beschreven in art. 37.5.
Reglement over infrastructuur- en nutswerken in Gent - pag 36 van 56
37.4. Definitief herstel door de Stad Gent op kosten van de opdrachtgever
Als bovenbouw omwille van werken door een andere opdrachtgever hersteld moet worden, dan kan
de Stad Gent er zelf voor kiezen om opdracht te geven voor het herstel en om de kosten door te
rekenen aan die opdrachtgever in onderstaande gevallen:
• Bij werken van categorie 1, 2 en specifieke werken in de sperperiode van 5 jaar
• Bij werken in specifieke materialen/bestratingen waarvan de Stad Gent in de algemene toelating
voor werken of bij de vraag* voor een werk gemotiveerd heeft aangegeven dat er voorafgaand
aan de werken afspraken moeten gemaakt worden over gespecialiseerd herstel
• Bij werken van categorie 3 en bij dringende werken in bovenstaande twee situaties, zodra
sperperiodes en zones met specifieke materialen/bestratingen in GIPOD kunnen ingegeven
```

### ghent-infrastructure-works-regulation-2021 p-3eb44514aee0ce259a03137e (context by lk-1440b336-4c98-4d92-9432-6f55e2fdef94)

```text
Artikel 58. Werk
1. het aanvoeren en stockeren van materialen, niet-ingeschreven voertuigen, toestellen en
dergelijke meer, op of over het openbaar domein;
2. het aanleggen, verwijderen, uitbreiden, verplaatsen, vernieuwen, herstellen en/of onderhouden
van (nuts)voorzieningen (inclusief overkoppelingen, (huis)aansluitingen) en (gemeentelijke)
infrastructuurwerken, in, op, onder of over het openbaar domein
3. het verwijderen van alle vuilnis, aarde, resten van materialen en dergelijke meer, naar aanleiding
van de werken, van de werf en van het openbaar domein.
```

### ghent-infrastructure-works-regulation-2021 p-134b1838ea9ecbd9fb564b8e (cited by lk-1440b336-4c98-4d92-9432-6f55e2fdef94)

```text
Artikel 59. Werkdag
Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen.
```

### ghent-infrastructure-works-regulation-2021 p-8e86c0e097e2b8cdcac8be20 (context by lk-1440b336-4c98-4d92-9432-6f55e2fdef94)

```text
Artikel 60. Bijlage met relevante wetgeving – leidraden
Standaardbestek 250 voor de wegenbouw : http://wegenenverkeer.be/documenten
Vademecum voetgangersvoorzieningen : http://wegenenverkeer.be/documenten/vademecum-
voetgangersvoorzieningen
Praktische leidraad voor werken in de omgeving van nutsinfrastructuur op het openbare domein
https://wegenenverkeer.be/sites/awv/files/docs/MOW_MIN_2010_02_bis%5B1%5D.pdf (vermeld
in art. 15 en 28)
B.Vl.Reg. 08.01.2016 houdende goedkeuring van het technisch reglement voor de distributie van gas
in het Vlaamse Gewest (TRDG), B.S., 07.04.2016 Inforum 299682 (http://www.vreg.be/nl/technische-
reglementen):
Reglement over infrastructuur- en nutswerken in Gent - pag 46 van 56
“Art. III.3.3.23. Na goedkeuring van de offerte voor een eenvoudige aansluiting spreken de
aanvrager en de aardgasdistributienetbeheerder een uitvoeringsdatum af, waarbij de aanvrager
kan eisen dat de uitvoering gebeurt binnen vijftien werkdagen na de betaling. Enkel in
uitzonderlijke omstandigheden en na motivatie, kan de aardgasdistributienetbeheerder van die
termijn afwijken. (…)
```

### ghent-infrastructure-works-regulation-2021 p-7683de519c08418c654d433f (cited by lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75)

```text
Artikel 26. Informatieplicht naar de bewoners
Aanvullende bepaling Stad Gent
Er moet tijdig en duidelijk gecommuniceerd worden over de aard en het waarom van de nuts- en
infrastructuurwerken, de concrete omvang en de duur (begin- en einddatum) van de hinder, eventuele
omleidingen voor verschillende vervoersmodi, eventuele maatregelen en afspraken rond afvalinzameling,
belevering, … en de contactgegevens (naam, mail, telefoon) van de opdrachtgever/piloot, de uitvoerder
(werfverantwoordelijke) en – indien verschillend – de verantwoordelijke voor de signalisatie.
Een bijkomende bewonersbrief moet bedeeld worden bij koppelingen, huisaansluitingen en andere werken die
tot dezelfde vergunde aanleg of project behoren maar in een latere fase volgen en daardoor als nieuwe werken
geïnterpreteerd kunnen worden.
Bij werken die de mobiliteit in en/of de bereikbaarheid van een of meerdere straten impacteren, de moet de
bewonersbrief uiterlijk 7 kalenderdagen vóór de start van de werken bedeeld worden..
Bij werken die impact hebben op de toegang tot handels- en horecazaken, bedrijven of gemeenschaps-
voorzieningen, dan wel het vergund gebruik van aanpalend openbaar domein voor terrassen, uitstallingen e.d.
of bij werken die gepaard gaan met een onderbreking van de toelevering van nutsvoorzieningen, moet ten
laatste 5 kalenderdagen vóór de start van de werken rechtstreeks contact opgenomen worden met de uitbaters
om de best mogelijke aanpak te bespreken
Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)
opgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van
de werken.
```

### ghent-infrastructure-works-regulation-2021 p-ebf7f2dbc7f56f0ed74e3fbf (cited by lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75)

```text
Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of
project, gelden aangepaste regels.
De Stad Gent kan de start van de werken weigeren of werken stilleggen als de informatieplicht niet vervuld is.
26.1. Algemene principes inzake communicatie met de bewoners
De Stad Gent en de nutsbedrijven / de opdrachtgevers streven ernaar om de burger, de
handelszaken, de bedrijven, … tijdig te informeren over de geplande werken via alle beschikbare
kanalen zodat deze zich maximaal kunnen voorbereiden op de voorziene hinder.
De opdrachtgever maakt voldoende afspraken over toegankelijkheid en beleveringen o.a. met de
handelaren.
26.2. Werken van categorie 1 en 2 en specifieke werken
Deels afwijkende bepaling Stad Gent
Reglement over infrastructuur- en nutswerken in Gent - pag 26 van 56
De principes van voorgaande aanvullende bepaling zijn van toepassing, met inbegrip van de daarin vermelde
termijnen, tenzij anders voorzien in de vergunning of op basis van voorafgaande afspraken met de Stad Gent.
Het nutsbedrijf / de opdrachtgever bezorgt aan de bewoners in de directe omgeving van de werken
tenminste 48 uur voor de start van de werken schriftelijk onderstaande informatie:
• Naam van de opdrachtgever(s)
• Beschrijving van de werken (inclusief indien van toepassing: overkoppelingen, informatie (dit mag
algemeen zijn) over tijdelijk en definitief herstel)
• Plaats
```

### ghent-infrastructure-works-regulation-2021 p-f76a9bcdf6b63d95926d69d0 (cited by lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75)

```text
• Vermoedelijke startdatum
• Uitvoeringstermijn
• Vermoedelijke hinder – standaard beschrijving mag
• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)
• Contact van de werfverantwoordelijke (minstens een telefoonnummer)
• Melding dat het telefoonnummer voor vragen over de werfsignalisatie terug te vinden is op een
bord langs de werf
• Fasering van de werken (standaard beschrijving mag)
• De specifieke afspraken met de diensten voor afvalinzameling (indien dit nodig is door de omvang
of door de aard van de werken)
Voor aanvang van de werken bezorgt het nutsbedrijf / de opdrachtgever aan de Stad Gent digitaal
een kopie van deze brief .
Een bord aan de werf vermeldt de naam van de opdrachtgever, een telefoonnummer van de
opdrachtgever de startdatum, de vermoedelijke einddatum of de uitvoeringstermijn.
Elke opdrachtgever neemt het initiatief voor de informatieverstrekking over haar eigen werken,
behalve als tijdens het voorafgaandelijk overleg de Stad Gent hierover anders oordeelt. Als de Stad
Gent meer uitgebreide communicatie-initiatieven wenst te nemen, dan gebeurt dit in samenwerking
met de nutsbedrijven/ andere opdrachtgevers.
Aanzienlijke verlenging van de duurtijd van de werken of veranderingen in de fasering worden met
de Stad Gent besproken (volgens art. 41) en worden in overleg met de Stad Gent gemeld aan de
```

### ghent-infrastructure-works-regulation-2021 p-1bd6e7be8caecfab79431f39 (context by lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75)

```text
inwoners.
26.3. Werken van categorie 3 en dringende werken
Deels afwijkende bepaling Stad Gent
Voor werken van categorie 3 en dringende werken die uitvoerbaar zijn met een jaartoelating, zoals voorzien in
Hoofdstuk III van dit reglement, wordt de informatieplicht nader geregeld door de jaartoelating.
Voor werken van categorie 3 die niet uitvoerbaar zijn met een jaartoelating en die impact hebben op de toegang
tot handels- en horecazaken, bedrijven of gemeenschapsvoorzieningen, dan wel het vergund gebruik van
aanpalend openbaar domein voor terrassen, uitstallingen e.d. of bij werken die gepaard gaan met een
onderbreking van de toelevering van nutsvoorzieningen, moet ten laatste 5 kalenderdagen vóór de start van de
werken rechtstreeks contact opgenomen worden met de uitbaters om de best mogelijke aanpak te bespreken.
Reglement over infrastructuur- en nutswerken in Gent - pag 27 van 56
Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)
opgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van
de werken.
Dringende werken moeten onmiddellijk, vóór de start van de uitvoering, telefonisch en per e-mail gemeld
worden aan de contactpersoon bij de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte
(IPR). Bij dringende werken met ernstige verkeershinder moet ook de politie onmiddellijk op de hoogte worden
gebracht.
Bij elk werk van categorie 3 en dringend werk vermeldt een bord aan de werf de naam van de
opdrachtgever, een telefoonnummer van de opdrachtgever, de startdatum, de vermoedelijke
```

### ghent-infrastructure-works-regulation-2021 p-4976ed2df784129f371f56a6 (cited by lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75)

```text
einddatum / de uitvoeringstermijn, en dit van bij de start tot en met (voorlopig) herstel van het werk.
Ook moet de aannemer ten laatste de dag dat het werk start een kaart bussen bij de bewoners van
de panden in de directe omgeving van het werk met:
• Naam van de opdrachtgever
• Beschrijving van het werk (inclusief indien van toepassing: informatie (dit mag algemeen zijn) over
tijdelijk en definitief herstel)
• de uitvoeringstermijn
• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)
• Indien van toepassing: melding dat het telefoonnummer voor vragen over de werfsignalisatie
terug te vinden is op een bord langs de werf
26.4. Niet naleving informatieplicht
Als de Stad Gent vaststelt dat de melding van de start van de werken of de schriftelijke informatie
aan de bewoners niet gebeurd is of niet tijdig bezorgd is, dan kan ze de start van de werken uitstellen
of de werken stilleggen tot de noodzakelijke informatie bezorgd is plus de minimale termijn voor de
start van het werk dat de info geleverd moest worden volgens art. 24-26.
Tijdens de stilstand van de werken kan de Stad Gent minder hinder maatregelen opleggen of deze
ambtshalve treffen en de kosten (inclusief administratieve en personeelskosten) verhalen op de
opdrachtgever.
De Stad Gent kan tevens de opdrachtgever aanmanen om de infoborden langs de werf te plaatsen of
om de noodzakelijke informatie/melding van de start alsnog te bezorgen.
```

### ghent-infrastructure-works-regulation-2021 p-b7a89f0c957dd015d5487809 (context by lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75)

```text
Als het informeren niet volgens art. 24-26 werd uitgevoerd, dan kan de Stad Gent deze informatie
ambtshalve verstrekken en de kosten (inclusief administratieve en personeelskosten) doorrekenen
aan de opdrachtgever.
De opdrachtgever neemt geldstraffen per dag van het niet naleven van de informatieplichten op in
haar contracten met de uitvoerders. De opdrachtgever engageert zich om deze geldstraffen toe te
passen bij effectieve overtredingen. Op vraag van de Stad Gent moet de opdrachtgever aantonen dat
de geldstraffen zijn toegepast bij effectieve overtredingen.
```

### ghent-infrastructure-works-regulation-2021 p-2d1093284d0b9608052853a5 (context by lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75)

```text
E-mail adres :
Aard van de werken (indien gekend):
Startdatum van de werken (indien gekend):
Einde van de werken (indien gekend):
```

