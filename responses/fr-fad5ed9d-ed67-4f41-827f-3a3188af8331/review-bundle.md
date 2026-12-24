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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at b9e05b99d7e3bacb348e29dbc25243de4fa3db5d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.9,
  "detail": "run by the remote factory executor at b9e05b99d7e3bacb348e29dbc25243de4fa3db5d"
 }
]
```

## lk-0aea768d-b5f3-4559-9aa1-b51c428b0690

- inputSha256: `d6d1ec873721751c881a5283a773e1f47120ed7cbfaad5d4712bc7b909163680`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c870f64c1ded152367b31dc9 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-91b4a0bc1bed49261ff0ed39 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0aea768d-b5f3-4559-9aa1-b51c428b0690","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A5 (changes to a building's envelope): placing a grille or a railing not visible from the public domain; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"La pose d’un grillage ou d’un garde-corps non\n5 x x\nvisible depuis le domaine public"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e13","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: placing a grille or a railing not visible from the public domain.","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. The passage speaks of the permit exemption only; it does not say whether the row's architect mark still applies to such works.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e11","e12"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e13","e14","e15"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 2 (printed page 65) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 2 (printed page 65) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A5 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Art. R.IV.1-1 also says that acts and works exempt from a permit remain subject to the Walloon energy performance of buildings decree of 28 November 2013 and its implementing decrees: see lk-148a1311-5c8a-4a7a-8354-1384b5675788. The heritage non-exemption is also recorded in lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A5 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A5 of the nomenclature."}]}
```

## lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7

- inputSha256: `db63cb062776f3cd3fe727209e7cba3c23f09ba35b2f6c7bbe2bb7a02776d7ec`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c870f64c1ded152367b31dc9 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-91b4a0bc1bed49261ff0ed39 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-be9947e85f7975f67386e3c6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A7 (changes to a building's envelope): placing or replacing doors or window frames, in an elevation or in the roof, by doors or frames aimed at reaching the energy standards in force; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"Le placement ou le remplacement de portes ou\nde châssis, en élévation ou en toiture, par des\n7 x x\nportes ou des châssis visant à atteindre les"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-91b4a0bc1bed49261ff0ed39","quote":"normes énergétiques en vigueur."},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e5","e6","e2","e3"]},"conditions":[{"text":"Act: placing or replacing doors or window frames, in an elevation or in the roof, by doors or frames aimed at reaching the energy standards in force.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. The passage speaks of the permit exemption only; it does not say whether the row's architect mark still applies to such works.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e12","e13"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e14","e15","e16"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 2 (printed page 65) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 2 (printed page 65) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A7 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Row A7 is worded around reaching the energy standards in force; door or frame works with another purpose are not addressed by this row.","Art. R.IV.1-1 also says that acts and works exempt from a permit remain subject to the Walloon energy performance of buildings decree of 28 November 2013 and its implementing decrees: see lk-148a1311-5c8a-4a7a-8354-1384b5675788. The heritage non-exemption is also recorded in lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A7 only, with its conditions and column marks. It also takes over row A7 of the duplicate record lk-b0d7f514-2981-41c8-9832-94dcf045b6e5 (claude-w25-rev-a f1, GRAPH, MAJOR), now MERGED. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A7 of the nomenclature."},{"type":"MERGED_FROM","target":"lk-b0d7f514-2981-41c8-9832-94dcf045b6e5","evidenceIds":["e3"],"note":"lk-b0d7f514-2981-41c8-9832-94dcf045b6e5 stated rows A1, A3 and A7 with the same passages; its row A7 content is merged into this record."}]}
```

## lk-1f7ef859-1267-44f7-93d7-242f883fe524

- inputSha256: `bb0489da6122907069333b430d57d7995da7c6dea00cfc3289f7d00de9ac2368`
- dependencyDigests: `{"lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d": "81c03607e71423e111a3d42e46266f762e00a9dadb886266a3264fe0238f2811"}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-fc157d6d13819177d3ef8f2d (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9f00fc74e5de31cc985321be (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-476a163eb66cd3573d4934f2 (context), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f7ef859-1267-44f7-93d7-242f883fe524","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A12 (changes to a building's envelope): placing or replacing chimneys, flues, gutters, downpipes or exhaust systems of point A11 that do not meet its conditions; the row is marked of limited impact (not exempt from a planning permit) and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-9f00fc74e5de31cc985321be","quote":"Le placement ou le remplacement des éléments\n12 visés au point 11 qui ne remplissent pas les x x\nconditions."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"2° sont d’impact limité au sens des articles D.IV.16 et D.IV.48 ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"2° de l’avis préalable obligatoire du fonctionnaire délégué visé"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"The acts and works of the row are marked of limited impact within arts. D.IV.16 and D.IV.48 (they are not marked exempt from a planning permit) and as not requiring the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: placing or replacing the elements of point 11 of heading A that do not meet its conditions.","evidenceIds":["e3"]},{"text":"Art. R.IV.1-1 adds that, in accordance with the decree part of the Code, limited-impact acts and works remain subject to the binding prior opinion of the delegated official of art. D.IV.17, to the delegated official's mandatory prior opinion under art. D.IV.16, para. 1, 2° if the application involves a deviation, or under art. D.IV.16, para. 1, 3° if it involves one or more deviations from the land-use map or the regional planning guide, and to the delegated official's optional prior opinion if the municipal college asks for it.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e12","e13"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e14","e15","e16"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 3 (printed page 66) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 3 (printed page 66) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A12 stand under the columns 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages, and a comparison of rows A9 to A13 with the Gazette table as page images (pp. 45483 to 45486), which showed the same marks.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Art. D.IV.16, para. 1, 3° of the CoDT decree part (archived consolidation, walloon-planning-code-codt-2016-fr) speaks of a permit application concerning acts and works of limited impact set by the Government, on which the municipal college decides without the delegated official's prior opinion if the application involves no deviation from the land-use map or the regional planning guide; art. D.IV.48 was not read for this record.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A12 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A12 of the nomenclature."},{"type":"DEPENDS_ON","target":"lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d","evidenceIds":["e3"],"note":"The row covers the elements of point 11 that do not meet its conditions, recorded in the target."}]}
```

## lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e

- inputSha256: `a62bee54b4de70c838e4782996208be5588607cc6c5dc8f04ece60ee4512296f`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c870f64c1ded152367b31dc9 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-91b4a0bc1bed49261ff0ed39 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-be9947e85f7975f67386e3c6 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-fc157d6d13819177d3ef8f2d (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A8 (changes to a building's envelope): closing, opening or changing openings in the plane of the roof slopes, on at most one level and totalling at most a quarter of the length of the corresponding elevation, provided closing or changing uses the roof's materials (followed by an unnumbered cell on flat-roof openings); the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-91b4a0bc1bed49261ff0ed39","quote":"L'obturation, l'ouverture ou la modification de\nbaies situées dans le plan des versants de la\ntoiture, sur maximum un niveau et totalisant au\nmaximum un quart de la longueur de l'élévation\n8 x x\ncorrespondante, pour autant que l’obturation\nou la modification soit effectuée dans les mêmes\nmatériaux que ceux de la toiture."},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-be9947e85f7975f67386e3c6","quote":"L’obturation, l’ouverture ou la modification de\nbaies situées dans le plan d’une toiture\nplateforme pour autant que l’obturation soit\neffectuée dans les mêmes matériaux que ceux\nde la toiture et que l’ouverture ou la\nmodification ne soit pas visible depuis la voirie."},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e5","e6","e2","e3"]},"conditions":[{"text":"Act: closing, opening or changing openings in the plane of the roof slopes, on at most one level and totalling at most a quarter of the length of the corresponding elevation, provided closing or changing is done in the same materials as the roof.","evidenceIds":["e3"]},{"text":"The table then lists, in a cell without a row number or mark of its own, closing, opening or changing openings in the plane of a flat roof, provided closing is done in the roof's materials and the opening or change is not visible from the road.","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. The passage speaks of the permit exemption only; it does not say whether the row's architect mark still applies to such works.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e12","e13"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e14","e15","e16"]}],"quantities":[{"text":"Openings on at most one level, totalling at most a quarter of the length of the corresponding elevation.","evidenceIds":["e3"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 2 (printed page 65) and PDF page 3 (printed page 66) for the unnumbered flat-roof cell (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 2 (printed page 65) and PDF page 3 (printed page 66) for the unnumbered flat-roof cell of the archived Wallex PDF, read on 2026-12-24, the two marks of row A8 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Whether the unnumbered flat-roof cell belongs to row A8 (it follows A8 across a page break) is not settled by the text: it is a cell at the top of the next page with no row number and no mark of its own, which fits a continuation of row 8 but does not prove it. Its column marks are therefore unknown.","Art. R.IV.1-1 also says that acts and works exempt from a permit remain subject to the Walloon energy performance of buildings decree of 28 November 2013 and its implementing decrees: see lk-148a1311-5c8a-4a7a-8354-1384b5675788. The heritage non-exemption is also recorded in lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A8 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A8 of the nomenclature."}]}
```

## lk-72317679-ee5d-440e-aa8c-78710e1f84cd

- inputSha256: `aa3a90897f009e11496fdbf1942579f244ccd61bc4ef159b327e622d5f545387`
- dependencyDigests: `{"lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7": "db63cb062776f3cd3fe727209e7cba3c23f09ba35b2f6c7bbe2bb7a02776d7ec", "lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e": "a62bee54b4de70c838e4782996208be5588607cc6c5dc8f04ece60ee4512296f", "lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9": "6000e9bcb925197ae17afd3901c8c775cd1ae78fab6b24cced228c9e9206a929"}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-be9947e85f7975f67386e3c6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-fc157d6d13819177d3ef8f2d (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9f00fc74e5de31cc985321be (context), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72317679-ee5d-440e-aa8c-78710e1f84cd","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A10 (changes to a building's envelope): closing, opening or changing doors or openings totalling at most a quarter of the corresponding elevation's length that do not meet the conditions of points A7, A8 and A9; the row is marked of limited impact (not exempt from a planning permit) and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-fc157d6d13819177d3ef8f2d","quote":"L'obturation, l'ouverture ou la modification de\nportes ou de baies totalisant au maximum un\n10 quart de la longueur de l'élévation x x\ncorrespondante qui ne remplissent pas les\nconditions visées aux points 7, 8 et 9."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"2° sont d’impact limité au sens des articles D.IV.16 et D.IV.48 ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"2° de l’avis préalable obligatoire du fonctionnaire délégué visé"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"The acts and works of the row are marked of limited impact within arts. D.IV.16 and D.IV.48 (they are not marked exempt from a planning permit) and as not requiring the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: closing, opening or changing doors or openings totalling at most a quarter of the length of the corresponding elevation that do not meet the conditions of points 7, 8 and 9 of heading A.","evidenceIds":["e3"]},{"text":"Art. R.IV.1-1 adds that, in accordance with the decree part of the Code, limited-impact acts and works remain subject to the binding prior opinion of the delegated official of art. D.IV.17, to the delegated official's mandatory prior opinion under art. D.IV.16, para. 1, 2° if the application involves a deviation, or under art. D.IV.16, para. 1, 3° if it involves one or more deviations from the land-use map or the regional planning guide, and to the delegated official's optional prior opinion if the municipal college asks for it.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e12","e13"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e14","e15","e16"]}],"quantities":[{"text":"At most a quarter of the length of the corresponding elevation.","evidenceIds":["e3"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 3 (printed page 66) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 3 (printed page 66) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A10 stand under the columns 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages, and a comparison of rows A9 to A13 with the Gazette table as page images (pp. 45483 to 45486), which showed the same marks.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","The row refers to the conditions of points 7, 8 and 9 as worded, although point 7 concerns doors and window frames rather than openings; how the reference applies to a given job is not settled by the text.","Art. D.IV.16, para. 1, 3° of the CoDT decree part (archived consolidation, walloon-planning-code-codt-2016-fr) speaks of a permit application concerning acts and works of limited impact set by the Government, on which the municipal college decides without the delegated official's prior opinion if the application involves no deviation from the land-use map or the regional planning guide; art. D.IV.48 was not read for this record.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A10 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A10 of the nomenclature."},{"type":"DEPENDS_ON","target":"lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7","evidenceIds":["e3"],"note":"The row refers to the conditions of point 7, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e","evidenceIds":["e3"],"note":"The row refers to the conditions of point 8, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9","evidenceIds":["e3"],"note":"The row refers to the conditions of point 9, recorded in the target."}]}
```

## lk-861357aa-03ee-4ca5-a954-f1dec81f01e8

- inputSha256: `d3423c2b1f1ad5f0c00f9f635ab65856f34529ec2559137db5b81621058d991b`
- dependencyDigests: `{"lk-1f7ef859-1267-44f7-93d7-242f883fe524": "bb0489da6122907069333b430d57d7995da7c6dea00cfc3289f7d00de9ac2368", "lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d": "81c03607e71423e111a3d42e46266f762e00a9dadb886266a3264fe0238f2811"}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9f00fc74e5de31cc985321be (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-476a163eb66cd3573d4934f2 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-53a059af109fff713db0722b (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-861357aa-03ee-4ca5-a954-f1dec81f01e8","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A13 (changes to a building's envelope): demolishing or removing the chimneys, flues, gutters, downpipes or exhaust systems of points A11 and A12, provided the waste from the demolition or removal is removed; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-476a163eb66cd3573d4934f2","quote":"La démolition ou l’enlèvement des éléments\nvisés aux points 11 et 12 pour autant que les\n13 x x\ndéchets provenant de la démolition ou de\nl’enlèvement soient évacués."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e13","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: demolishing or removing the elements of points 11 and 12 of heading A, provided the waste from the demolition or removal is removed (évacués).","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. The passage speaks of the permit exemption only; it does not say whether the row's architect mark still applies to such works.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e11","e12"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e13","e14","e15"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 4 (printed page 67) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 4 (printed page 67) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A13 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages, and a comparison of rows A9 to A13 with the Gazette table as page images (pp. 45483 to 45486), which showed the same marks.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Where the removed waste must go is not stated in the row; waste rules were not read for this record.","Art. R.IV.1-1 also says that acts and works exempt from a permit remain subject to the Walloon energy performance of buildings decree of 28 November 2013 and its implementing decrees: see lk-148a1311-5c8a-4a7a-8354-1384b5675788. The heritage non-exemption is also recorded in lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A13 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A13 of the nomenclature."},{"type":"DEPENDS_ON","target":"lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d","evidenceIds":["e3"],"note":"The row covers the elements of point 11, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-1f7ef859-1267-44f7-93d7-242f883fe524","evidenceIds":["e3"],"note":"The row covers the elements of point 12, recorded in the target."}]}
```

## lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d

- inputSha256: `81c03607e71423e111a3d42e46266f762e00a9dadb886266a3264fe0238f2811`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-be9947e85f7975f67386e3c6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-fc157d6d13819177d3ef8f2d (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9f00fc74e5de31cc985321be (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-476a163eb66cd3573d4934f2 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A11 (changes to a building's envelope): placing or replacing chimneys or flues, gutters or downpipes and exhaust systems for installations such as a hood or a boiler, provided the works comply with the regional planning guide where its provisions on protected zones or rural-site buildings apply; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-fc157d6d13819177d3ef8f2d","quote":"Le placement ou le remplacement de cheminées\nou de conduits de cheminée, de gouttières ou de\ntuyaux de descentes d'eau de pluie, de systèmes\nd’évacuation pour des installations telles que\nhotte, chaudière, pour autant que, lorsque le\n11 bien est soumis aux dispositions du guide x x\nrégional d’urbanisme relatives aux zones"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-9f00fc74e5de31cc985321be","quote":"protégées de certaines communes en matière\nd’urbanisme ou relatives aux bâtisses en site\nrural, les actes et travaux soient conformes au\nguide."},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e5","e6","e2","e3"]},"conditions":[{"text":"Act: placing or replacing chimneys or flues, gutters or rainwater downpipes, and exhaust systems for installations such as a hood or a boiler.","evidenceIds":["e3"]},{"text":"Where the property is subject to the provisions of the regional planning guide on the protected zones of certain municipalities in planning matters or on buildings in a rural site, the acts and works comply with the guide.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. The passage speaks of the permit exemption only; it does not say whether the row's architect mark still applies to such works.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e12","e13"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e14","e15","e16"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 3 (printed page 66) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 3 (printed page 66) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A11 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages, and a comparison of rows A9 to A13 with the Gazette table as page images (pp. 45483 to 45486), which showed the same marks.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Art. R.IV.1-1 also says that acts and works exempt from a permit remain subject to the Walloon energy performance of buildings decree of 28 November 2013 and its implementing decrees: see lk-148a1311-5c8a-4a7a-8354-1384b5675788. The heritage non-exemption is also recorded in lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A11 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A11 of the nomenclature."}]}
```

## lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b

- inputSha256: `7388d59fd209380a37fdc88fa484b203c705c8cdc4742f82db8ecab20741eaa3`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-059d433647db1230c24c0343 (context), gazette-1999-05-21-works-signalling-annexes/p-070a53675a7bf6ae7552407b (cited), gazette-1999-05-21-works-signalling-annexes/p-7078c24e26ff3a89f14faaf2 (context), gazette-1999-05-21-works-signalling-annexes/p-38cdee08379e3c52bce4be27 (context), gazette-1999-05-21-works-signalling-annexes/p-206e693efaac58e58cf22b61 (cited), gazette-1999-05-21-works-signalling-annexes/p-d091fbc5ecbbbad776e35a8a (context), gazette-1999-05-21-works-signalling-annexes/p-e27dcb0ecfa6fc4664e45d84 (cited), gazette-1999-05-21-works-signalling-annexes/p-12ae36c76a22aa3c19693cc8 (context), gazette-1999-05-21-works-signalling-annexes/p-d8875a5526389ddeb131e82c (cited), gazette-1999-05-21-works-signalling-annexes/p-51fd0ba4617bd5628b303c0a (context), road-code-1975/p-ea986bb1b8baed4349586721 (context), road-code-1975/p-3091697348cc6a913acca4c9 (cited), road-code-1975/p-df2333e24d397afd71b646c2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b","kind":"amendment","title":"Royal decree of 7 May 1999 amending the 1975 Road Code, art. 2 (Gazette 21 May 1999, in force on publication): art. 41 of the Road Code is amended so that road users must follow the directions that site supervisors give to ensure the safety of the personnel of works on the public road (new art. 41.3.1, 2°, d) and site supervisors are among those who must use a disc showing sign C3, whose characteristics the Minister sets, to stop traffic (art. 41.3.2); the consolidated Road Code still holds both provisions","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-070a53675a7bf6ae7552407b","quote":"7 MAI 1999. — Arrêté royal modifiant l’arrêté royal du 1er décem-"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"Art. 2. A l’article 41 du même arrêté, modifié par les arrêtés royaux"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"1° Dans l’intitulé de l’article 41 les mots « et des groupes de"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"cavaliers » sont remplacés par les mots « , des groupes de cavaliers et"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"du personnel des chantiers établis sur la voie publique. »;"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"zichters op de openbare weg. »;"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"2° L’article 41.3.1. est complété comme suit :"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"« d) du personnel des chantiers établis sur la voie publique, par les"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"surveillants de chantiers. »;"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"3° A l’article 41.3.2. les mots « et chefs de groupes » sont remplacés"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"par les mots « , chefs de groupes et surveillants de chantiers. »."},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e27dcb0ecfa6fc4664e45d84","quote":"Art. 4. Le présent arrêté entre en vigueur le jour de sa publication"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d8875a5526389ddeb131e82c","quote":"aux surveillants des travaux ressortissants tant des autorités publiques"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d8875a5526389ddeb131e82c","quote":"que d’entreprises privées de prendre les mesures de sécurité adéquates;"},{"id":"e15","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"41.3.1. De weggebruikers moeten de aanwijzingen opvolgen die gegeven worden :"},{"id":"e16","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"2° om de veiligheid te verzekeren :"},{"id":"e17","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"[d) van het personeel van de werken op de openbare weg door de werfopzichters.] <KB 1999-05-07/44, art. 2, 014; Inwerkingtreding : 21-05-1999>"},{"id":"e18","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"41.3.2. Om het verkeer stil te leggen, moeten de militairen, signaalgevers, wegkapiteins [1 groepsleiders, werfopzichters, begeleiders en"},{"id":"e19","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"gebruik maken van een schijf waarop het verkeersbord C 3 afgebeeld is en waarvan de karakteristieken bepaald worden door de Minister van Verkeerswezen."}],"actor":{"text":"Site supervisors (surveillants de chantiers / werfopzichters) of works on the public road; the operative text names site supervisors without more, while the preamble refers to supervisors of public authorities and of private firms. Road users are bound to follow their directions.","evidenceIds":["e8","e9","e13","e14","e15"]},"action":{"text":"Art. 2 of the royal decree amends Road Code art. 41: it changes the heading, adds to art. 41.3.1 a point d) under which road users follow the directions given by site supervisors for the safety of the personnel of works on the public road, and adds site supervisors to the persons of art. 41.3.2 who must use a disc showing sign C3 to stop traffic.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"The directions are given to ensure safety (art. 41.3.1, 2°), here the safety of the personnel of works on the public road (point d).","evidenceIds":["e15","e16","e17"]},{"text":"To stop traffic, site supervisors must use a disc showing sign C3 whose characteristics are set by the Minister (art. 41.3.2, consolidated wording).","evidenceIds":["e18","e19"]}],"timing":[{"text":"The royal decree enters into force on the day of its publication in the Gazette, 21 May 1999 (art. 4); the Justel note on art. 41.3.1 d) gives the same date.","evidenceIds":["e12","e17"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The consolidated 1975 Road Code is saved (road-code-1975, text updated to 16 October 2026); its art. 41.3.1, 2°, d) and art. 41.3.2 still hold the 1999 wording on site supervisors, with later additions for other groups (escorts and traffic coordinators of exceptional vehicles, royal decree of 2 June 2010). The 1975 Road Code is replaced by federal and regional traffic codes from 1 June 2027 (Flemish traffic regulation, art. 61 and 62; Brussels code of the public road, arts. 25 and 26, whose art. 5 keeps site supervisors as flaggers; Walloon decree of 17 July 2025, per the regulatory register); those successor rules are not stated here.","The French amended heading of art. 41 names 'du personnel des chantiers établis sur la voie publique', the Dutch one 'werfopzichters op de openbare weg'; the two language versions of the heading differ.","Preamble (not a condition of the power): the royal decree's recitals state that personnel working on the public road runs very high risks that have already led to many serious accidents and must be better protected without delay by site supervisors, and that the decree therefore enters into force urgently. The same royal decree also amends arts. 40bis and 59.13 of the Road Code (arts. 1 and 3), which are not stated here.","The ministerial decree of 7 May 1999 that amends the heading of art. 2 of the ministerial decree of 1 December 1975 for site supervisors is stated in lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873; the disc's characteristics are not established here.","For Flie: whether a worker acts as site supervisor on a given job is the company's own assignment; Flie decides no traffic power.","LR5 improvement 2026-12-24: split from the compound record lk-4a088aa2-8167-448e-a87e-8b8eeba144f8, which an Opus initial review (claude-w25-rev-a f1 ATOMICITY MAJOR, f2 EVIDENCE MAJOR, f3, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, COVERAGE, MAJOR); a second Opus review (claude-w25-rev-b) passed the joint record with one minor finding. The reviewers disagree on the split; the archived Gazette prints two separate instruments, each with its own entry-into-force article (royal decree art. 4, ministerial decree art. 2), so they are kept apart. This record states the royal decree's amendment of Road Code art. 41 with the safety purpose of 41.3.1, 2°, as the scope and the recital moved to the limitations. Quotations re-checked against the archived Gazette and consolidated Road Code.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4a088aa2-8167-448e-a87e-8b8eeba144f8","evidenceIds":["e2"],"note":"Atomic successor: royal decree of 7 May 1999, art. 2 (amendment of Road Code art. 41)."}]}
```

## lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873

- inputSha256: `ce32f3bacc81a5545b00d2fc53cd8b5cb176b921bce25a404069f640805de544`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-de8cfa0e5451e499a3567f74 (context), gazette-1999-05-21-works-signalling-annexes/p-3330610e7c3435e8e8bf56fe (cited), gazette-1999-05-21-works-signalling-annexes/p-af27bb28aad58c5b5bf51d65 (cited), gazette-1999-05-21-works-signalling-annexes/p-34ea0f2769bf9db3863bb059 (cited), gazette-1999-05-21-works-signalling-annexes/p-54296e676f09d4a8ced7b778 (cited), gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873","kind":"amendment","title":"Ministerial decree of 7 May 1999 amending the ministerial decree of 1 December 1975 on the characteristics of certain discs, signals and plates, art. 1 (Gazette 21 May 1999, in force on publication): in the heading of art. 2 of the 1975 ministerial decree, 'and the group leaders' becomes ', the group leaders and the site supervisors'; the preamble links this to the disc with which site supervisors stop traffic under Road Code art. 41.3.2; the 1975 decree and the disc's characteristics are not archived","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3330610e7c3435e8e8bf56fe","quote":"7 MAI 1999. — Arrêté ministériel modifiant l’arrêté ministériel du"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3330610e7c3435e8e8bf56fe","quote":"1er décembre 1975 déterminant les caractéristiques de certains"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3330610e7c3435e8e8bf56fe","quote":"la police de la circulation routière, notamment l’article 41.3.2., modifié"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-af27bb28aad58c5b5bf51d65","quote":"circulation routière habilite les surveillants de chantiers, tant des"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-af27bb28aad58c5b5bf51d65","quote":"aux usagers, de même qu’à arrêter la circulation au moyen d’un disque;"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-af27bb28aad58c5b5bf51d65","quote":"que l’on doit immédiatement fixer quelles sont les caractéristiques de ce"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"Article 1 . Dans l’intitulé de l’article 2 de l’arrêté ministériel du"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"« et les chefs de groupes » sont remplacés par les mots « , les chefs de"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"groupes et les surveillants de chantiers »."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"Artikel 1. In het opschrift van artikel 2 van het ministerieel besluit"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-54296e676f09d4a8ced7b778","quote":"Art. 2. Le présent arrêté entre en vigueur le jour de sa publication au"}],"actor":{"text":"Site supervisors (surveillants de chantiers / werfopzichters) who stop traffic with a disc under Road Code art. 41.3.2; the preamble refers to supervisors of public authorities and of private firms.","evidenceIds":["e4","e5","e9"]},"action":{"text":"Art. 1 replaces, in the heading of art. 2 of the ministerial decree of 1 December 1975, the words 'et les chefs de groupes' / 'en de groepsleiders' by ', les chefs de groupes et les surveillants de chantiers' / ', de groepsleiders en de werfopzichters'. It changes a heading; it puts no text or marking on the disc.","evidenceIds":["e1","e2","e7","e8","e9","e10"]},"conditions":[{"text":"The preamble states that the royal decree of 7 May 1999 empowers site supervisors to give directions to road users and to stop traffic with a disc, and that the characteristics of that disc must be fixed immediately; it cites Road Code art. 41.3.2 as amended by that royal decree.","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"The ministerial decree enters into force on the day of its publication in the Gazette, 21 May 1999 (art. 2).","evidenceIds":["e11"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The ministerial decree of 1 December 1975 determining the characteristics of certain discs, signals and plates is not archived, in its original or consolidated form; what its art. 2 prescribes for the disc, and whether it was later amended, replaced or regionalised, is unknown. Its title (e1, e2) shows that it sets the characteristics of discs; that art. 2 is the disc article is inferred from the preamble, not read.","The royal decree of 7 May 1999 that amends Road Code art. 41 is stated in lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b. The 1975 Road Code is replaced by federal and regional traffic codes from 1 June 2027, per the regulatory register; the effect on the 1975 ministerial decree is not established here.","For Flie: Flie does not state which disc a site supervisor must carry; the company follows the authority's instructions.","LR5 improvement 2026-12-24: split from the compound record lk-4a088aa2-8167-448e-a87e-8b8eeba144f8, which an Opus initial review (claude-w25-rev-a f1 ATOMICITY MAJOR, f2 EVIDENCE MAJOR, f3, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, COVERAGE, MAJOR); a second Opus review (claude-w25-rev-b) passed the joint record with one minor finding. This record states the ministerial decree's art. 1 only and corrects the earlier wording, which said the decree adds site supervisors 'to the heading on the disc': art. 1 amends the heading of art. 2 of the 1975 ministerial decree (claude-w25-rev-a f2). Quotations re-checked against the archived Gazette.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4a088aa2-8167-448e-a87e-8b8eeba144f8","evidenceIds":["e7"],"note":"Atomic successor: ministerial decree of 7 May 1999, art. 1 (heading of art. 2 of the ministerial decree of 1 December 1975)."}]}
```

## lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9

- inputSha256: `6000e9bcb925197ae17afd3901c8c775cd1ae78fab6b24cced228c9e9206a929`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-91b4a0bc1bed49261ff0ed39 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-be9947e85f7975f67386e3c6 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-fc157d6d13819177d3ef8f2d (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9f00fc74e5de31cc985321be (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A9 (changes to a building's envelope): closing, opening or changing doors or openings in elevations totalling at most a quarter of the corresponding elevation's length, provided cumulatively that the elevation is not on the alignment or facing the road serving the main building, the same facing materials are used, each opening spans at most one level and any applicable planning guide is complied with; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-be9947e85f7975f67386e3c6","quote":"L'obturation, l'ouverture ou la modification de\nportes ou de baies dans les élévations totalisant\nau maximum un quart de la longueur de\nl'élévation correspondante pour autant que,\ncumulativement :"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-be9947e85f7975f67386e3c6","quote":"a) l'obturation, l'ouverture ou la\nmodification n’est pas effectuée dans une\nélévation située à l’alignement ou dont le\nplan est orienté vers la voirie de desserte\n9 x x\ndu bâtiment principal concerné ;"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-fc157d6d13819177d3ef8f2d","quote":"b) l'obturation ou la modification est\neffectuée avec les mêmes matériaux de\nparement que ceux de l'élévation ;"},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-fc157d6d13819177d3ef8f2d","quote":"c) chaque ouverture ou modification\ns'étend sur maximum un niveau ;"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-fc157d6d13819177d3ef8f2d","quote":"d) lorsque le bien est soumis à un guide\nrégional ou communal d’urbanisme, les\nactes et travaux sont conformes au guide."},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e13","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e14","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e15","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e16","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e17","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e18","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e19","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e8","e9","e2","e3"]},"conditions":[{"text":"Act: closing, opening or changing doors or openings in the elevations, totalling at most a quarter of the length of the corresponding elevation, provided the following conditions are met cumulatively.","evidenceIds":["e3"]},{"text":"a) The closing, opening or change is not made in an elevation on the alignment or whose plane faces the road serving the main building concerned.","evidenceIds":["e4"]},{"text":"b) Closing or changing is done with the same facing materials as the elevation.","evidenceIds":["e5"]},{"text":"c) Each opening or change spans at most one level.","evidenceIds":["e6"]},{"text":"d) Where the property is subject to a regional or municipal planning guide, the acts and works comply with the guide.","evidenceIds":["e7"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. The passage speaks of the permit exemption only; it does not say whether the row's architect mark still applies to such works.","evidenceIds":["e10","e11","e12","e13","e14"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e15","e16"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e17","e18","e19"]}],"quantities":[{"text":"Openings totalling at most a quarter of the length of the corresponding elevation; each on at most one level.","evidenceIds":["e3","e6"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 3 (printed page 66) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 3 (printed page 66) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A9 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages, and a comparison of rows A9 to A13 with the Gazette table as page images (pp. 45483 to 45486), which showed the same marks.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Art. R.IV.1-1 also says that acts and works exempt from a permit remain subject to the Walloon energy performance of buildings decree of 28 November 2013 and its implementing decrees: see lk-148a1311-5c8a-4a7a-8354-1384b5675788. The heritage non-exemption is also recorded in lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A9 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A9 of the nomenclature."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### gazette-2025-04-29-codt-r-iv-1-1 p-9501626ff2901a452f2433e6 (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-d20cb55f6942716c07fc29e0 (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-f96512b5e0e375bbdfa7fc53 (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-65b4ac53be4e0e79f8f90ba6 (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-882ec6125af9a2c4395546ad (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-577bbbcbbeeae35e35dc8b44 (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-779beb3e49d0bec86bfec4ae (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-c870f64c1ded152367b31dc9 (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-91b4a0bc1bed49261ff0ed39 (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-7941befad215c45d62493969 (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

```text
Art. 6. A l’article 152 du même arrêté du 25 avril 2024, tel que modifié par l’arrêté du Gouvernement wallon du
23 juillet 2024, les modifications suivantes sont apportées :
1° à l’alinéa 2, les mots « 43, 1° à 26°, a), 45, 2° « sont abrogés ;
2° à l’alinéa 2, la phrase « Le dernier alinéa de l’article 43 insérant une rubrique « Z/1 « , « Commerces « entre en
vigueur le 1er août 2024 » est abrogée.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ed16b4f394ed0b58a38753cd (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

```text
Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025.
Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-98ea961f61093908f58bda7f (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-planning-code-codt-regulatory-part-fr p-f952b1e481a4bb2b78a3091a (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-planning-code-codt-regulatory-part-fr p-ff44a6af6ee89c51aaa36904 (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-planning-code-codt-regulatory-part-fr p-56e578bbbfaf18d896967136 (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

```text
Table des matières
```

### walloon-planning-code-codt-regulatory-part-fr p-45053659d0e8a837dfd01550 (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-planning-code-codt-regulatory-part-fr p-ef1159c30b54c887428bef6a (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-planning-code-codt-regulatory-part-fr p-cc2f3631fa45e2e0dcd6ad0e (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-be9947e85f7975f67386e3c6 (cited by lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-fc157d6d13819177d3ef8f2d (cited by lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-6de0073a-7a0a-4bf9-bea6-5fecdf8e241e, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-9f00fc74e5de31cc985321be (cited by lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-72317679-ee5d-440e-aa8c-78710e1f84cd, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d, lk-f7c57ee7-5875-49a5-a179-440aaedcd9a9)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-476a163eb66cd3573d4934f2 (cited by lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-861357aa-03ee-4ca5-a954-f1dec81f01e8, lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-bb75009463a6ed7e01954542 (context by lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-72317679-ee5d-440e-aa8c-78710e1f84cd)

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

### gazette-1999-05-21-works-signalling-annexes p-059d433647db1230c24c0343 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 22. Le Roi fixe la date d’entrée en vigueur de la présente loi. Il Art. 22. De Koning bepaalt de datum waarop deze wet in werking
détermine également les dispositions transitoires applicables aux treedt. Hij bepaalt eveneens de overgangsbepalingen die van toepas-
demandes introduites avant cette date. sing zijn op de aanvragen ingediend vóór deze datum.
Promulguons la présente loi, ordonnons qu’elle soit revêtue du sceau Kondigen deze wet af, bevelen dat zij met ’s Lands zegel zal worden
de l’Etat et publiée par le Moniteur belge. bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Donné à Bruxelles, le 30 avril 1999. Gegeven te Brussel, 30 april 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
La Ministre de l’Emploi et du Travail, De Minister van Tewerkstelling en Arbeid,
Mme M. SMET Mevr. M. SMET
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Scellé du sceau de l’Etat : Met ’s Lands zegel gezegeld :
Le Ministre de la Justice, De Minister van Justitie,
T. VAN PARYS T. VAN PARYS
Note Nota
(1) Session 1998-1999. (1) Zitting 1998-1999.
Chambre des représentants. Kamer van volksvertegenwoordigers.
Documents de la Chambre des représentants. — Projet de loi, 2072, Gedr. St. van de Kamer van volksvertegenwoordigers. — Wetsontwerp,
n˚ 1. — Amendements, 2072, n˚ 2. — Rapport, 2072, n˚ 3. — Texte 2072, nr. 1. — Amendementen, 2072, nr. 2. — Verslag, 2072, nr. 3. —
```

### gazette-1999-05-21-works-signalling-annexes p-070a53675a7bf6ae7552407b (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
adopté par la commission, 2072, n˚ 4. — Texte adopté en séance plénière Tekst aangenomen door de commissie, 2072, nr. 4. — Tekst aangenomen
et transmis au Sénat, 2072, n˚ 5. in plenaire vergadering en overgezonden aan de Senaat, 2072, nr. 5.
Annales de la Chambre. — 31 mars et 1er avril 1999. Handelingen van de Kamer. — 31 maart en 1 april 1999.
Sénat. Senaat.
Document du Sénat. — Projet transmis par la Chambre des représen- Gedr. St. van de Senaat. — Ontwerp overgezonden door de Kamer van
tants, 1-1359, n˚ 1. — Projet non évoqué par le Sénat, 1-1359, n˚ 2. volksvertegenwoordigers, 1-1359, nr. 1. — Ontwerp niet geëvoceerd
door de Senaat, 1-1359, nr. 2.
17804 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
MINISTERE DES COMMUNICATIONS MINISTERIE VAN VERKEER
ET DE L’INFRASTRUCTURE EN INFRASTRUCTUUR
F. 99 — 1426 [C − 99/14132] N. 99 — 1426 [C − 99/14132]
7 MAI 1999. — Arrêté royal modifiant l’arrêté royal du 1er décem- 7 MEI 1999. — Koninklijk besluit tot wijziging van het koninklijk
bre 1975 portant règlement général sur la police de la circulation besluit van 1 december 1975 houdende algemeen reglement op de
routière politie van het wegverkeer
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 1er, modifié par les lois des gecoördineerd op 16 maart 1968, inzonderheid op artikel 1, gewijzigd
21 juin 1985 et 20 juillet 1991; bij de wetten van 21 juni 1985 en 20 juli 1991;
Vu l’arrêté royal du 1er décembre 1975 portant règlement général sur Gelet op het koninklijk besluit van 1 december 1975 houdende
```

### gazette-1999-05-21-works-signalling-annexes p-7078c24e26ff3a89f14faaf2 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
la police de la circulation routière, modifié par les arrêtés royaux des algemeen reglement op de politie van het wegverkeer, gewijzigd bij de
27 avril 1976, 23 juin 1978, 8 juin 1979, 14 décembre 1979, 15 avril 1980, koninklijk besluiten van 27 april 1976, 23 juni 1978, 8 juni 1979,
25 novembre 1980, 11 mai 1982, 8 avril 1983, 21 décembre 1983, 14 december 1979, 15 april 1980, 25 november 1980, 11 mei 1982,
1er juin 1984, 18 octobre 1984, 25 mars 1987, 17 septembre 1988, 8 april 1983, 21 december 1983, 1 juni 1984, 18 oktober 1984,
22 mai 1989, 20 juillet 1990, 28 janvier 1991, 1er février 1991, 25 maart 1987, 17 september 1988, 22 mei 1989, 20 juli 1990,
18 mars 1991, 18 septembre 1991, 14 mars 1996, 29 mai 1996, 28 januari 1991, 1 februari 1991, 18 maart 1991, 18 september 1991,
11 mars 1997, 16 juillet 1997, 23 mars 1998 et 9 octobre 1998; 14 maart 1996, 29 mei 1996, 11 maart 1997, 16 juli 1997, 23 maart 1998 en
9 oktober 1998;
Vu l’association des gouvernements de région à l’élaboration du Gelet op de omstandigheid dat de gewestregeringen bij het ontwer-
présent arrêté; pen van dit besluit betrokken zijn;
Vu les lois sur le Conseil d’Etat, coordonnées le 12 janvier 1973, Gelet op de wetten op de Raad van State, gecoördineerd op
notamment l’article 3, § 1er, remplacé par la loi du 4 juillet 1989 et 12 januari 1973, inzonderheid op artikel 3, §1, vervangen bij de wet van
modifié par la loi du 4 août 1996; 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Vu l’urgence; Gelet op de dringende noodzakelijkheid;
Considérant que les mesures prévues dans le présent arrêté modifi- Overwegende dat de maatregelen die in dit besluit tot wijziging van
catif de l’arrêté royal doivent être prises sans délai pour compléter le lot het koninklijk besluit zijn voorzien, onverwijld moeten genomen
de mesures arrêtées au courant de l’année 1998 concernant le caractère worden om, inzonderheid voor groepen voetgangers van bejaarden en
attractif et le fait de rendre plus sûre la circulation des usagers faibles, gehandicapten, het pakket maatregelen dat in de loop van 1998 werd
en particulier des groupes de piétons, de personnes handicapées et de uitgevaardigd om het verkeer van zwakke weggebruikers aantrekke-
personnes âgées; que ces catégories d’usagers de la route sont lijker en veiliger te maken, te vervolledigen; dat deze categorieën van
```

### gazette-1999-05-21-works-signalling-annexes p-38cdee08379e3c52bce4be27 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Article 1er. A l’article 40bis inséré par l’arrêté royal du 25 mars 1987 Artikel 1. In artikel 40bis ingevoegd bij het koninklijk besluit van
dans l’arrêté royal du 1er décembre 1975 portant règlement général sur 25 maart 1987 in het koninklijk besluit van 1 december 1975 houdende
la police de la circulation routière, sont apportées les modifications algemeen reglement op de politie van het wegverkeer, worden de
suivantes : volgende wijzigingen aangebracht :
1° L’intitulé de l’article est remplacé par l’intitulé suivant : « Arti- 1° Het opschrift van het artikel wordt vervangen als volgt :
cle 40bis. — Comportement à l’égard des groupes d’enfants, d’écoliers, « Artikel 40bis. — Gedrag tegenover groepen kinderen, scholieren,
de personnes handicapées ou âgées. »; personen met een handicap en bejaarden. »;
2° Aux articles 40bis 1 et 40bis 2, les mots « ou d’écoliers » sont 2° In de artikelen 40bis 1 en 40bis 2, worden de woorden « of
remplacés par les mots « , d’écoliers, de personnes handicapées ou scholieren » vervangen door de woorden « , scholieren, personen met
âgées. ». een handicap of bejaarden. ».
```

### gazette-1999-05-21-works-signalling-annexes p-206e693efaac58e58cf22b61 (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 2. A l’article 41 du même arrêté, modifié par les arrêtés royaux Art. 2. In artikel 41 van hetzelfde besluit, gewijzigd bij de konink-
des 25 mars 1987 et 20 juillet 1990, sont apportées les modifications lijke besluiten van 25 maart 1987 en 20 juli 1990, worden de volgende
suivantes : wijzigingen aangebracht :
1° Dans l’intitulé de l’article 41 les mots « et des groupes de 1° In het opschrift van artikel 41 worden de woorden « en groepen
cavaliers » sont remplacés par les mots « , des groupes de cavaliers et ruiters » vervangen door de woorden « , groepen ruiters en werfop-
du personnel des chantiers établis sur la voie publique. »; zichters op de openbare weg. »;
2° L’article 41.3.1. est complété comme suit : 2° Het artikel 41.3.1. wordt aangevuld als volgt :
« d) du personnel des chantiers établis sur la voie publique, par les « d) van het personeel van de werken op de openbare weg door de
surveillants de chantiers. »; werfopzichters. »;
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17805
3° A l’article 41.3.2. les mots « et chefs de groupes » sont remplacés 3° In artikel 41.3.2. worden de woorden « en groepsleiders » vervan-
par les mots « , chefs de groupes et surveillants de chantiers. ». gen door de woorden « , groepsleiders en werfopzichters. ».
```

### gazette-1999-05-21-works-signalling-annexes p-d091fbc5ecbbbad776e35a8a (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 3. Le deuxième alinéa de l’article 59.13 du même arrêté, modifié Art. 3. Het tweede lid van artikel 59.13 van hetzelfde besluit
par l’arrêté royal du 9 octobre 1998, est remplacé par l’alinéa suivant : gewijzigd door het koninklijk besluit van 9 oktober 1998, wordt
vervangen door het volgend lid :
« En outre, dans les mêmes cas, les conducteurs de ces véhicules ne « In die gevallen moeten de bestuurders van deze voertuigen
sont pas tenus d’observer la limitation de vitesse imposée par le evenmin de snelheidsbeperking opgelegd door het verkeersbord C43,
signal C43, le cas échéant à validité zonale conformément à l’arti- in voorkomend geval met zonale geldigheid conform artikel 65.5., in
cle 65.5. ». acht nemen. ».
```

### gazette-1999-05-21-works-signalling-annexes p-e27dcb0ecfa6fc4664e45d84 (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 4. Le présent arrêté entre en vigueur le jour de sa publication Art. 4. Dit besluit treedt in werking de dag waarop het in het
au Moniteur belge. Belgisch Staatsblad wordt bekendgemaakt.
```

### gazette-1999-05-21-works-signalling-annexes p-12ae36c76a22aa3c19693cc8 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 5. Notre Ministre de l’Intérieur et Notre Secrétaire d’Etat à la Art. 5. Onze Minister van Binnenlandse Zaken en Onze Staatssecre-
Sécurité sont chargés, chacun en ce qui le concerne, de l’exécution du taris voor Veiligheid zijn, ieder wat hem betreft, belast met de
présent arrêté. uitvoering van dit besluit.
Donné à Bruxelles, le 7 mai 1999. Gegeven te Brussel, 7 mei 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
c
F. 99 — 1427 [C − 99/14131] N. 99 — 1427 [C − 99/14131]
7 MAI 1999. — Arrêté royal modifiant l’arrêté royal du 7 avril 1976 7 MEI 1999. — Koninklijk besluit tot wijziging van het koninklijk
désignant les infractions graves au règlement général sur la police besluit van 7 april 1976 tot aanwijzing van de zware overtredingen
de la circulation routière van het algemeen reglement op de politie van het wegverkeer
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 29, modifié par la loi du 9 juin 1975; gecoördineerd op 16 maart 1968, inzonderheid op artikel 29, gewijzigd
bij de wet van 9 juni 1975;
```

### gazette-1999-05-21-works-signalling-annexes p-d8875a5526389ddeb131e82c (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
particulièrement vulnérables dans la circulation; que de récentes weggebruikers bijzonder kwetsbaar zijn in het verkeer; dat uit de laatst
statistiques en matière d’accidents, il ressort que les personnes âgées gekende ongevallenstatistieken blijkt dat bejaarden 50 % van alle
représentent 50 % de la totalité des victimes tuées en tant que piétons; dodelijke slachtoffers van voetgangers uitmaken; dat in het bijzonder,
qu’en particulier, lorsque ces catégories se rendent en groupe sur la voie wanneer deze categorieën zich als groep op de openbare weg begeven,
publique, elles doivent également pouvoir bénéficier de l’accompagne- zij evenzeer moeten kunnen genieten van de begeleiding door gemach-
ment de surveillants habilités comme c’est le cas pour les autres tigde opzichters zoals dit het geval is voor andere groepen met name
groupes, notamment les enfants et les écoliers, que ces personnes voor kinderen en scholieren, dat deze personen onmiddellijk zouden
devraient pouvoir faire appel immédiatement à la possibilité d’accom- moeten kunnen een beroep doen op de mogelijkheid van begeleiding
pagnement de surveillants habilités, que ceci doit se faire sans délai et door gemachtigde opzichters, dat dit onverwijld moet kunnen gebeu-
entrer en vigueur avant l’été encore de telle sorte que ces groupes, qui ren en nog voor deze zomer van kracht moet zijn, zodat deze groepen,
au demeurant utilisent souvent la voie publique durant cette période, die precies in deze periode veel van de openbare weg gebruik maken,
puissent bénéficier immédiatement des mesures de protection; que, onmiddellijk van de beschermings- maatregel kunnen genieten; dat
sans délais l’on doit également garantir une plus grande sécurité du tevens onmiddellijk een grotere veiligheid moet gegarandeerd worden
personnel lors de travaux sur la voie publique en donnant la possibilité aan het personeel bij werken op de openbare weg door aan de
aux surveillants des travaux ressortissants tant des autorités publiques werfopzichters, zowel van de openbare overheid als van de privé
que d’entreprises privées de prendre les mesures de sécurité adéquates; ondernemingen, de bevoegdheid te geven om gepaste veiligheidsmaat-
que ce personnel, en raison de leur tâche spécifique sur la voie publique regelen te nemen; dat dit personeel, door hun bijzondere taak op de
est soumis à de très gros risques ayant déjà eus pour conséquence openbare weg, onderhevig is aan zeer grote risico’s, die al tot menige
maints accidents graves; que ces risques sont injustifiés; que, par zware ongevallen aanleiding hebben gegeven; dat deze risico’s onver-
conséquent, ce personnel doit être sans délai mieux protégé par les antwoord zijn; dat dit personeel bijgevolg door de werfopzichters
```

### gazette-1999-05-21-works-signalling-annexes p-51fd0ba4617bd5628b303c0a (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
surveillants de chantier; que, dès lors, il s’indique que le présent arrêté onverwijld beter beschermd moeten worden; dat het bijgevolg verant-
entre en vigueur d’urgence; woord is dat onderhavig besluit dringend van kracht wordt;
Sur la proposition de Notre Ministre de l’Intérieur et Notre Secrétaire Op de voordracht van Onze Minister van Binnenlandse Zaken en
d’Etat à la Sécurité, Onze Staatssecretaris voor Veiligheid,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### road-code-1975 p-ea986bb1b8baed4349586721 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 40quater. [1 Gedrag tegenover de deelnemers aan een wielerwedstrijd.
Elke weggebruiker moet onmiddellijk uitwijken, de rijbaan zo ver als mogelijk vrijmaken en stoppen:
1° bij het naderen van het openingsvoertuig dat de wedstrijdkaravaan met een rode vlag aankondigt;
2° bij het naderen van het openingsvoertuig dat de publiciteitskaravaan met een rode vlag aankondigt;
3° bij het naderen van een renner of een groep renners die aan een wielerwedstrijd deelnemen;
4° bij het naderen van een voertuig of de voertuigen van de wedstrijdkaravaan of de publiciteitskaravaan.
De bestuurders moeten blijven staan tot dat het sluitingsvoertuig dat het einde van de wedstrijdkaravaan of de publiciteitskaravaan met een groene vlag aankondigt, gepasseerd is. Het normale verkeer is dan terug toegelaten. ]1
----------
(1)<Ingevoegd bij KB 2019-09-16/02, art. 3, 084; Inwerkingtreding : 01-01-2020>
```

### road-code-1975 p-3091697348cc6a913acca4c9 (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 41. <KB 1999-05-07/44, art. 2, 014; Inwerkingtreding : 21-05-1999> Gedrag tegenover militaire kolonnes, stoeten, [groepen voetgangers,] [processies, culturele, sportieve en toeristische evenementen] wielerwedstrijden, niet gemotoriseerde sportwedstrijden of -competities, groepen [fietsers], [groepen motorfietsers] groepen ruiters en werfopzichters op de openbare weg. <KB 2002-12-18/32, art. 5, 021; Inwerkingtreding : 01-01-2003> <KB 2003-04-04/66, art. 25, 025; Inwerkingtreding : 01-01-2004>
41.1. Het is de weggebruikers verboden te breken :
1° door een afdeling van een militaire kolonne bestaande uit een op mars zijnde troep of een voertuigenkonvooi waarvan de gang geregeld wordt door bevoegde personen of door daartoe gemachtigde militairen;
2° door een stoet, [een groep voetgangers,] [een samenkomst naar aanleiding van een cultureel, sportief of toeristisch evenement] of een processie; <KB 2002-12-18/32, art. 5, 021; Inwerkingtreding : 01-01-2003> <KB 2003-04-04/66, art. 25, 025; Inwerkingtreding : 01-01-2004>
3° [door een groep deelnemers aan een wielerwedstrijd of aan een niet gemotoriseerde sportwedstrijd of -competitie.] <KB 1990-07-20/40, art. 15,2°, 002; Inwerkingtreding : 01-01-1991>
4° [opgeheven] <KB 1990-07-20/40, art. 15,3°, 002; Inwerkingtreding : 01-01-1991>
41.2.[2 ...]2
41.3.1. De weggebruikers moeten de aanwijzingen opvolgen die gegeven worden :
1° ter vergemakkelijking van de beweging der legerkolonnes, door daartoe gemachtigde militairen;
2° om de veiligheid te verzekeren :
a) [van culturele, sportieve en toeristische evenementen] [van wielerwedstrijden en van niet gemotoriseerde sportwedstrijden of -competities, door daartoe gemachtigde signaalgevers.] <KB 1990-07-20/40, art. 15,4°, 002; Inwerkingtreding : 01-01-1991> <KB 2002-12-18/32, art. 5, 021; Inwerkingtreding : 01-01-2003>
b) van de groepen [fietsers] [en groepen motorfietsers] door wegkapiteins; <KB 2003-04-04/66, art. 25, 025; Inwerkingtreding : 01-01-2004>
c) van de [groepen voetgangers en] groepen ruiters, door groepsleiders. <KB 2003-04-04/66, art. 25, 025; Inwerkingtreding : 01-01-2004>
[d) van het personeel van de werken op de openbare weg door de werfopzichters.] <KB 1999-05-07/44, art. 2, 014; Inwerkingtreding : 21-05-1999>
[1 e) van uitzonderlijke voertuigen, door de begeleiders en de verkeerscoördinators.]1
41.3.2. Om het verkeer stil te leggen, moeten de militairen, signaalgevers, wegkapiteins [1 groepsleiders, werfopzichters, begeleiders en verkeerscoördinators]1 gebruik maken van een schijf waarop het verkeersbord C 3 afgebeeld is en waarvan de karakteristieken bepaald worden door de Minister van Verkeerswezen.
----------
(1)<KB 2010-06-02/13, art. 38, 048; Inwerkingtreding : 01-07-2010>
(2)<KB 2019-09-16/02, art. 4, 084; Inwerkingtreding : 01-01-2020>
```

### road-code-1975 p-df2333e24d397afd71b646c2 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 42.VOETGANGERS.
42.1. [4 De voetgangers gebruiken in volgorde van aanwezigheid de volgende toegankelijke en begaanbare delen van de openbare weg:
1° het trottoir of het deel van de openbare weg gesignaleerd door het verkeersbord D9, D10 of D11;
2° het deel van de openbare weg gesignaleerd door het verkeersbord D13;
3° de verhoogde berm;
4° de gelijkgrondse berm;
5° de parkeerstrook;
6° de zijdelingse strook;
7° het fietspad;
8° de rijbaan.
Wanneer de voetgangers de rijbaan volgen, houden ze zich zo dicht mogelijk bij de rand van de rijbaan.
Ze gaan links ten opzichte van de door hen gevolgde richting wanneer ze de rijbaan of de zijdelingse stroken volgen, of rechts wanneer veiligheidsredenen het rechtvaardigen.
Wanneer voetgangers het fietspad volgen, verlenen zij doorgang aan de andere weggebruikers die zich hierop bevinden]4
42.2.1. (De personen die [1 een rijwiel, een gemotoriseerd rijwiel]1, een voortbewegingstoestel of een tweewielige bromfiets aan de hand leiden of die voorwerpen vervoeren die veel plaats innemen, moeten de rijbaan volgen zo zij in aanzienlijke mate de andere voetgangers hinderen.) <KB 2007-02-13/33, art. 14, 038; Inwerkingtreding : 15-03-2007>
42.2.2. [5 ...]5
42.3. Stoeten, processies en voetgangers in groep vergezeld van een leider, mogen de rijbaan volgen; in dat geval moeten zij rechts gaan.
(Groepen voetgangers van minimum vijf personen, vergezeld van een leider, mogen evenwel ook de linkerkant van de rijbaan volgen. In dat geval moeten zij achter elkaar lopen.
Wanneer (de zichtbaarheidsvereisten), bedoeld in artikel 30 van toepassing zijn, moet de positie van de lichten, voorgeschreven in artikel 30.3.5°, omgekeerd worden.) <Erratum, zie B.S. 12-01-2004, p. 1400> <KB 2003-04-04/66, art. 26, 025; Inwerkingtreding : 01-01-2004>
42.4.1. De voetgangers moeten de rijbaan haaks op haar aslijn oversteken; zij mogen er, zonder dat het nodig is, noch slenteren, noch blijven staan.
Wanneer er op minder dan ongeveer [3 20 meter]3 afstand een oversteekplaats voor voetgangers is, moeten de voetgangers deze oversteekplaats volgen.
```

### gazette-1999-05-21-works-signalling-annexes p-de8cfa0e5451e499a3567f74 (context by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Art. 3. Notre Ministre de l’Intérieur et Notre Secrétaire d’Etat à la Art. 3. Onze Minister van Binnenlandse Zaken en Onze Staatssecre-
Sécurité sont chargés, chacun en ce qui le concerne, de l’exécution du taris voor Veiligheid zijn, ieder wat hem betreft, belast met de
présent arrêté. uitvoering van dit besluit.
Donné à Bruxelles, le 7 mai 1999. Gegeven te Brussel, 7 mei 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Ministre de la Santé publique, De Minister van Volksgezondheid,
M. COLLA M. COLLA
Le Ministre des Affaires étrangères, De Minister van Buitenlandse Zaken,
E. DE RYCKE E. DE RYCKE
La Ministre de l’Emploi et du Travail, De Minister van Tewerkstelling en Arbeid,
Mme M. SMET Mevr. M. SMET
Le Ministre de la Justice, De Minister van Justitie,
T. VAN PARYS T. VAN PARYS
Le Ministre de la Défense nationale, De Minister van Landsverdediging,
J.-P. PONCELET J.-P. PONCELET
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
```

### gazette-1999-05-21-works-signalling-annexes p-3330610e7c3435e8e8bf56fe (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
c
F. 99 — 1429 [C − 99/14133] N. 99 — 1429 [C − 99/14133]
7 MAI 1999. — Arrêté ministériel modifiant l’arrêté ministériel du 7 MEI 1999. — Ministerieel besluit tot wijziging van het ministerieel
1er décembre 1975 déterminant les caractéristiques de certains besluit van 1 december 1975 tot vaststelling van de kenmerken van
disques, signalisations et plaques, prescrits par le règlement bepaalde schijven, bebakeningen en platen die voorgeschreven
général sur la police de la circulation routière zijn door het algemeen reglement op de politie van het wegverkeer
Le Ministre de l’Intérieur et le Secrétaire d’Etat à la Sécurité, De Minister van Binnenlandse Zaken en de Staatssecretaris
voor Veiligheid,
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 1er, modifié par les lois des gecoördineerd op 16 maart 1968, inzonderheid op artikel 1, gewijzigd
21 juin 1985 et 20 juillet 1991; bij de wetten van 21 juni 1985 en 20 juli 1991;
Vu l’arrêté royal du 1er décembre 1975 portant règlement général sur Gelet op het koninklijk besluit van 1 december 1975, houdende
la police de la circulation routière, notamment l’article 41.3.2., modifié algemeen reglement op de politie van het wegverkeer, inzonderheid op
par les arrêtés royaux des 25 mars 1987 et 7 mai 1999; artikel 41.3.2., gewijzigd bij de koninklijke besluiten van 25 maart 1987
en 7 mei 1999;
Vu l’arrêté ministériel du 1er décembre 1975 déterminant les caracté- Gelet op het ministerieel besluit van 1 december 1975 tot vaststelling
ristiques de certains disques, signalisations et plaques, prescrits par le van de kenmerken van bepaalde schijven, bebakeningen en platen die
règlement général sur la police de la circulation routière, modifié par les voorgeschreven zijn door het algemeen reglement op de politie van het
arrêtés ministériels des 15 avril 1980, 25 mars 1987, 26 novembre 1997 wegverkeer, gewijzigd bij de ministeriële besluiten van 15 april 1980,
et 9 octobre 1998; 25 maart 1987, 26 november 1997 en 9 oktober 1998;
```

### gazette-1999-05-21-works-signalling-annexes p-af27bb28aad58c5b5bf51d65 (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Vu l’association des gouvernements de région à l’élaboration du Gelet op de omstandigheid dat de gewestregeringen bij het ontwer-
présent arrêté; pen van dit besluit betrokken zijn;
Vu les lois sur le Conseil d’Etat, coordonnées le 12 janvier 1973, Gelet op de wetten op de Raad van State, gecoördineerd op
notamment l’article 3, §1er, remplacé par la loi du 4 juillet 1989 et 12 januari 1973, inzonderheid op artikel 3, §1, vervangen bij de wet van
modifié par la loi du 4 août 1996; 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Vu l’urgence; Gelet op de dringende noodzakelijkheid;
17808 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
Considérant que l’arrêté royal du 7 mai 1999 modifiant l’arrêté royal Overwegende dat het koninklijk besluit van 7 mei 1999 tot wijziging
du 1er décembre 1975 portant règlement général sur la police de la van het koninklijk besluit van 1 december 1975 houdende algemeen
circulation routière habilite les surveillants de chantiers, tant des reglement op de politie van het wegverkeer de werfopzichters, zowel
autorités publiques que d’entreprises privées, à donner des indications van de openbare overheid als van de privé ondernemingen, de
aux usagers, de même qu’à arrêter la circulation au moyen d’un disque; bevoegdheid geeft om aan weggebruikers aanwijzingen te geven
que l’on doit immédiatement fixer quelles sont les caractéristiques de ce alsmede het verkeer stil te leggen met behulp van een schijf; dat
disque afin de prendre les mesures de sécurité nécessaires, onverwijld moet vastgelegd worden welke de karakteristieken van
deze schijf zijn om de nodige veiligheidsmaatregelen te nemen,
Arrêtent : Besluiten :
er
```

### gazette-1999-05-21-works-signalling-annexes p-34ea0f2769bf9db3863bb059 (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Article 1 . Dans l’intitulé de l’article 2 de l’arrêté ministériel du Artikel 1. In het opschrift van artikel 2 van het ministerieel besluit
1er décembre 1975 déterminant les caractéristiques de certains disques, van 1 december 1975 tot vaststelling van de kenmerken van bepaalde
signalisations et plaques, prescrits par le règlement général sur la police schijven, bebakeningen en platen die voorgeschreven zijn door het
de la circulation routière modifié par les arrêtés ministériels des algemeen reglement op de politie van het wegverkeer, gewijzigd bij de
15 avril 1980, 25 mars 1987, 26 novembre 1997 et 9 octobre 1998, les mots ministeriële besluiten van 15 april 1980, 25 maart 1987, 26 novem-
« et les chefs de groupes » sont remplacés par les mots « , les chefs de ber 1997 en 9 oktober 1998, worden de woorden « en de groepsleiders »
groupes et les surveillants de chantiers ». vervangen door de woorden « , de groepsleiders en de werfopzich-
ters ».
```

### gazette-1999-05-21-works-signalling-annexes p-54296e676f09d4a8ced7b778 (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Art. 2. Le présent arrêté entre en vigueur le jour de sa publication au Art. 2. Dit besluit treedt in werking de dag waarop het in het
Moniteur belge. Belgisch Staatsblad wordt bekendgemaakt.
Donné à Bruxelles, le 7 mai 1999. Gegeven te Brussel, 7 mei 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
c
F. 99 — 1430 [C − 99/14134] N. 99 — 1430 [C − 99/14134]
7 MAI 1999. — Arrêté ministériel relatif à la signalisation 7 MEI 1999. — Ministerieel besluit betreffende het signaleren
des chantiers et des obstacles sur la voie publique van werken en verkeersbelemmeringen op de openbare weg
Le Ministre de l’Intérieur et le Secrétaire d’Etat à la Sécurité, De Minister van Binnenlandse Zaken en de Staatssecretaris
voor Veiligheid,
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 1er, modifié par les lois des gecoördineerd op 16 maart 1968, inzonderheid op artikel 1, gewijzigd
21 juin 1985 et 20 juillet 1991; bij de wetten van 21 juni 1985 en 20 juli 1991;
Vu l’arrêté royal du 1er décembre 1975 portant règlement général sur Gelet op het koninklijk besluit van 1 december 1975 houdende
la police de la circulation routière, notamment l’article 60.2.; algemeen reglement op de politie van het wegverkeer, inzonderheid op
```

### gazette-1999-05-21-works-signalling-annexes p-0641c17db5982d14f57acc9b (context by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
artikel 60.2.;
Vu l’association des gouvernements de région à l’élaboration du Gelet op de omstandigheid dat de gewestregeringen bij het ontwer-
présent arrêté; pen van dit besluit betrokken zijn;
Vu les lois sur le Conseil d’Etat, coordonnées le 12 janvier 1973, Gelet op de wetten op de Raad van State, gecoördineerd op
notamment l’article 3, § 1er, remplacé par la loi du 4 juillet 1989 et 12 januari 1973, inzonderheid op artikel 3, §1, vervangen bij de wet van
modifié par la loi du 4 août 1996; 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Vu l’urgence; Gelet op de dringende noodzakelijkheid;
Considérant que le présent arrêté est une des mesures essentielles Overwegende dat dit besluit één van de essentiële maatregelen is
arrêtées par le Ministre des Transports et le Secrétaire d’Etat à la waartoe de Minister van Vervoer en de Staatssecretaris voor Veiligheid
Sécurité dans le cadre du programme d’urgence visant à accroı̂tre la hebben besloten in het kader van het urgentieprogramma om de
sécurité du transport par route; que de nombreux accidents, dont veiligheid van het wegvervoer te verhogen; dat heel wat ongevallen,
certains graves et mortels, sont survenus à hauteur de chantiers sur la waarvan sommige ernstig en met dodelijke afloop, gebeurd zijn ter
voie publique et qu’il convient de renforcer la signalisation minimale hoogte van werken op de openbare weg en dat het bijgevolg
desdits chantiers; qu’il convient en outre de mieux prendre en compte noodzakelijk is de minimale signalisatie van deze werken te verbeteren;
la sécurité des usagers faibles; que ces mesures doivent être prises sans dat bovendien beter rekening moet gehouden worden met de veilig-
délai, heid van de zwakke weggebruikers; dat deze maatregelen zonder
verwijl moeten uitgevaardigd worden,
Arrêtent : Besluiten :
CHAPITRE Ier. — Signalisation des chantiers HOOFDSTUK I. — Signaleren van werken
```

