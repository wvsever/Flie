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
  "seconds": 14.3,
  "detail": "run by the remote factory executor at ea0fef02a5414cd3f77cf9447dc9cca70f750407"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at ea0fef02a5414cd3f77cf9447dc9cca70f750407"
 }
]
```

## lk-0f5ab526-ebf3-42d9-96f9-44c3589df818

- inputSha256: `b99d6bfc538458444d19dcf15310153c6e68882ecf474ded528829096e9906ef`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b70820741ca5e660a7fa0f68 (cited), flemish-vlarem-ii-1995/p-b2b00fb8b70354ba5fb7bd6f (cited), flemish-vlarem-ii-1995/p-b6ae9bc4729b2375707e2c79 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (cited), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (cited), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-1995/p-7b395f0fd83c866e1c5777d0 (context), flemish-vlarem-ii-1995/p-0c0d1f93bc57422230b0fa66 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f5ab526-ebf3-42d9-96f9-44c3589df818","kind":"prohibition","title":"VLAREM II art. 5.2.1.9 § 1 (version from 23 February 2017), installations classified under rubric 2: setting fire to waste is prohibited, except in suitable licensed incineration installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b2b00fb8b70354ba5fb7bd6f","versionStart":"2017-02-23","quote":"§ 1. Behalve in daartoe geëigende en vergunde verbrandingsinstallaties is het verboden om afvalstoffen in brand te steken."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d57f2bcad2753e59ab08f457","versionStart":"2014-10-04","quote":"De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b70820741ca5e660a7fa0f68","versionStart":"2017-02-23","quote":"ART. 5.2.1.9. (vanaf 2017-02-23)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-35ade0d11276f3da02893ce9","versionStart":"2014-10-04","quote":"ART. 5.2.1.1. (vanaf 2014-10-04)"}],"actor":{"text":"The operator of an installation classified under rubric 2 of the classification list (chapter 5.2 scope); the ban itself is worded impersonally.","evidenceIds":["e1","e2"]},"action":{"text":"Does not set fire to waste in the installation, except in a suitable and licensed incineration installation.","evidenceIds":["e1"]},"conditions":[{"text":"The installation is classified under rubric 2; the chapter applies without prejudice to the Materials Decree and its implementing orders.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Burning in a suitable and licensed incineration installation is not covered by the ban.","evidenceIds":["e1"]},{"text":"Section 5.2.1, and with it this article, does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b).","evidenceIds":["e4"]}],"limitations":["LR5 improvement 2026-12-15: split from the compound record lk-804f0903-4b0e-42ef-95a6-c45529efe058, which two blind Opus initial reviews (run-lr5-opus-w6-4a7d-a and -b, package lp-4a7da34aa2de597f181fbe70) found to join separately amendable rules; this record states the art. 5.2.1.9 § 1 ban on setting fire to waste. Quotations re-checked against the archived text. The original keeps its text and history.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows art. 5.2.1.9 in its version from 23 February 2017 and art. 5.2.1.1 in its version from 4 October 2014 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record.","Scope: chapter 5.2 applies to installations classified under rubric 2 (art. 5.2.1.1 § 1), not only to waste-processing installations in the narrow sense; section 5.2.1 does not apply to rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) (art. 5.2.1.1 § 6); the chapter applies without prejudice to the Materials Decree of 23 December 2011 and its implementing orders (art. 5.2.1.1 § 2). Art. 5.2.1.1 § 3 exempts storage at the place of production for regular removal only from the conditions on acceptance, the work plan and 'inrichting en infrastructuur'; art. 5.2.1.9 stands under the separate heading 'Brandvoorkoming en brandbestrijding' in the archived table of contents, so § 3 does not exempt it. Storage and sorting of a company's own waste at its place of production for organised regular removal is not a rubric 2 installation (lk-d6c12e1c-9674-46c8-829e-599379e9cec3). No transitional provision for existing installations was found in section 5.2.1.","Related rules, not stated here: outside classified rubric 2 installations the general ban on open-air burning is VLAREM II art. 6.11.1 (lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad and lk-caf31c2d-6a7b-4016-8ec8-32297bebc4b7); the Materials Decree environmental levy for burning waste not covered by a permit (art. 46 § 1, 1°) is in lk-c8a4f1fe-98f0-42d2-b351-6f611eae8f1b. What the descriptions of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) cover was not read for this record.","Relevance: only where a construction company itself operates an installation classified under rubric 2 (for example a classified waste storage or crushing installation at its yard).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-804f0903-4b0e-42ef-95a6-c45529efe058","evidenceIds":["e1"],"note":"Atomic successor: art. 5.2.1.9 § 1 (ban on setting fire to waste)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e5","e6"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.2.1.9, Art. 5.2.1.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a

- inputSha256: `b8f36710b3083b6358c1dbc86597674dd3519e1b3b29b033132f393297093937`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cf6af4ebc5f132792b7206dd (context), flemish-vlarem-ii-1995/p-a60b7afd97798665a4aeacf0 (cited), flemish-vlarem-ii-1995/p-d528e190d755558ad425ff30 (cited), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (cited), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (cited), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-1995/p-c33914167b289b78da34e19a (context), flemish-vlarem-ii-1995/p-7b395f0fd83c866e1c5777d0 (context), flemish-vlarem-ii-1995/p-b70820741ca5e660a7fa0f68 (cited), flemish-vlarem-ii-1995/p-b2b00fb8b70354ba5fb7bd6f (context), flemish-vlarem-ii-1995/p-0c0d1f93bc57422230b0fa66 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a","kind":"obligation","title":"VLAREM II art. 5.2.1.9 § 4, 2° (version from 23 February 2017), installations classified under rubric 2: unless only non-combustible waste is processed or the environmental permit provides otherwise, the fire-fighting organisation and fire-fighting equipment are checked yearly and the first time before the installation is put into operation by the operator, its appointee or its delegate, and the dates and findings of the checks are entered in the register","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a60b7afd97798665a4aeacf0","versionStart":"2017-02-23","quote":"§ 4. Tenzij in de inrichting uitsluitend onbrandbare afvalstoffen worden verwerkt, of tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit treft de exploitant met het oog op het voorkomen en bestrijden van brand volgende maatregelen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a60b7afd97798665a4aeacf0","versionStart":"2017-02-23","quote":"2° de organisatie van de brandbestrijding en de brandbestrijdingsmiddelen worden jaarlijks en de eerste maal voor de inwerkingstelling van de installatie gecontroleerd door de exploitant, zijn aangestelde of zijn afgevaardigde. De data van deze controles en de vaststellingen worden ingeschreven in het register;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d57f2bcad2753e59ab08f457","versionStart":"2014-10-04","quote":"De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d528e190d755558ad425ff30","versionStart":"2017-02-23","quote":"§ 5. De voorwaarden inzake de voorkoming en bestrijding van brand zijn van toepassing onverminderd andere voorschriften terzake."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b70820741ca5e660a7fa0f68","versionStart":"2017-02-23","quote":"ART. 5.2.1.9. (vanaf 2017-02-23)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-35ade0d11276f3da02893ce9","versionStart":"2014-10-04","quote":"ART. 5.2.1.1. (vanaf 2014-10-04)"}],"actor":{"text":"The operator of an installation classified under rubric 2 (chapter 5.2 scope); the check may be made by the operator, its appointee or its delegate.","evidenceIds":["e1","e3"]},"action":{"text":"Has the organisation of fire fighting and the fire-fighting equipment checked, and enters the dates of the checks and the findings in the register.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The installation is classified under rubric 2 of the classification list (chapter 5.2 scope); the chapter applies without prejudice to the Materials Decree of 23 December 2011 and its implementing orders.","evidenceIds":["e3","e4"]},{"text":"The fire-prevention and fire-fighting conditions apply without prejudice to other rules on the matter.","evidenceIds":["e6"]}],"exceptions":[{"text":"The § 4 measures, including this one, do not apply where only non-combustible waste is processed in the installation, or where the environmental permit for the classified installation provides otherwise.","evidenceIds":["e1"]},{"text":"Section 5.2.1, and with it this article, does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b).","evidenceIds":["e5"]}],"timing":[{"text":"Yearly, and the first time before the installation is put into operation.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-15: split from lk-6ac83660-4e1f-4f35-834a-38d2bdd2313e, which two blind Opus final reviews (run-lr5-opus-w6-4a7d1-fin-a and -b, package lp-ce5a7a8929c641c302bfbeca) found to join the separately numbered and separately amendable measures of art. 5.2.1.9 § 4, 2°, 3° and 4°; this record states only art. 5.2.1.9 § 4, 2° (yearly and pre-commissioning check of fire-fighting organisation and equipment, with register entry), with the shared § 4 lead-in exceptions, the § 5 reservation and the chapter 5.2 scope. Quotations re-checked against the archived text. The original keeps its text and history.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows art. 5.2.1.9 in its version from 23 February 2017 and art. 5.2.1.1 in its version from 4 October 2014 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record.","Scope: chapter 5.2 applies to installations classified under rubric 2 (art. 5.2.1.1 § 1), not only to waste-processing installations in the narrow sense; section 5.2.1 does not apply to rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) (art. 5.2.1.1 § 6); the chapter applies without prejudice to the Materials Decree of 23 December 2011 and its implementing orders (art. 5.2.1.1 § 2). Art. 5.2.1.1 § 3 exempts storage at the place of production for regular removal only from the conditions on acceptance, the work plan and 'inrichting en infrastructuur'; art. 5.2.1.9 stands under the separate heading 'Brandvoorkoming en brandbestrijding' in the archived table of contents, so § 3 does not exempt it. Storage and sorting of a company's own waste at its place of production for organised regular removal is not a rubric 2 installation (lk-d6c12e1c-9674-46c8-829e-599379e9cec3). Transitional rules: art. 5.2.4.0.3 brought the general provisions of section 5.2.1 into force for landfills permitted before 16 July 2001 from the first day of the fourth month after publication of the amending order; no other transitional provision for existing installations was found for art. 5.2.1.9 in the archived text.","§ 4, points 1° and 5°, are shown as '...' (repealed or empty) in the archived text. Art. 5.2.1.9 does not say which register is meant; the section also has art. 5.2.1.2 under the heading 'De aanvaarding en registratie van afvalstoffen' and art. 5.2.1.8 § 3 mentions a register to be kept available, but which register receives these entries is unresolved here. The text does not prescribe the content or method of the check.","For Flie: if the company runs a classified rubric 2 installation, the yearly check could be a dated office task with the findings stored as a document; Flie must not certify fire safety.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6ac83660-4e1f-4f35-834a-38d2bdd2313e","evidenceIds":["e2"],"note":"Atomic successor: art. 5.2.1.9 § 4, 2° (yearly and pre-commissioning check of fire-fighting organisation and equipment, with register entry)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e7","e8"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.2.1.9, Art. 5.2.1.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-afb7e214-8c9f-4016-8123-02315d157e76

- inputSha256: `f7582db04ce692ea8e2a6e6166984b55d3ef52e9eaa6fdca1d0f0c2a091fd817`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cf6af4ebc5f132792b7206dd (context), flemish-vlarem-ii-1995/p-a60b7afd97798665a4aeacf0 (cited), flemish-vlarem-ii-1995/p-d528e190d755558ad425ff30 (cited), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (cited), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (cited), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-1995/p-c33914167b289b78da34e19a (context), flemish-vlarem-ii-1995/p-7b395f0fd83c866e1c5777d0 (context), flemish-vlarem-ii-1995/p-b70820741ca5e660a7fa0f68 (cited), flemish-vlarem-ii-1995/p-b2b00fb8b70354ba5fb7bd6f (context), flemish-vlarem-ii-1995/p-0c0d1f93bc57422230b0fa66 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afb7e214-8c9f-4016-8123-02315d157e76","kind":"obligation","title":"VLAREM II art. 5.2.1.9 § 4, 4° (version from 23 February 2017), installations classified under rubric 2: unless only non-combustible waste is processed or the environmental permit provides otherwise, written instructions for staff on fire prevention and fire fighting are posted in clearly visible places","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a60b7afd97798665a4aeacf0","versionStart":"2017-02-23","quote":"§ 4. Tenzij in de inrichting uitsluitend onbrandbare afvalstoffen worden verwerkt, of tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit treft de exploitant met het oog op het voorkomen en bestrijden van brand volgende maatregelen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a60b7afd97798665a4aeacf0","versionStart":"2017-02-23","quote":"4° geschreven onderrichtingen voor het personeel inzake brandvoorkoming en brandbestrijding worden op goed zichtbare plaatsen uitgehangen;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d57f2bcad2753e59ab08f457","versionStart":"2014-10-04","quote":"De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d528e190d755558ad425ff30","versionStart":"2017-02-23","quote":"§ 5. De voorwaarden inzake de voorkoming en bestrijding van brand zijn van toepassing onverminderd andere voorschriften terzake."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b70820741ca5e660a7fa0f68","versionStart":"2017-02-23","quote":"ART. 5.2.1.9. (vanaf 2017-02-23)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-35ade0d11276f3da02893ce9","versionStart":"2014-10-04","quote":"ART. 5.2.1.1. (vanaf 2014-10-04)"}],"actor":{"text":"The operator of an installation classified under rubric 2 (chapter 5.2 scope); point 4° itself is worded impersonally under the lead-in that the operator takes the measures.","evidenceIds":["e1","e3"]},"action":{"text":"Posts written instructions for staff on fire prevention and fire fighting in clearly visible places.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The installation is classified under rubric 2 of the classification list (chapter 5.2 scope); the chapter applies without prejudice to the Materials Decree of 23 December 2011 and its implementing orders.","evidenceIds":["e3","e4"]},{"text":"The fire-prevention and fire-fighting conditions apply without prejudice to other rules on the matter.","evidenceIds":["e6"]}],"exceptions":[{"text":"The § 4 measures, including this one, do not apply where only non-combustible waste is processed in the installation, or where the environmental permit for the classified installation provides otherwise.","evidenceIds":["e1"]},{"text":"Section 5.2.1, and with it this article, does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b).","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-15: split from lk-6ac83660-4e1f-4f35-834a-38d2bdd2313e, which two blind Opus final reviews (run-lr5-opus-w6-4a7d1-fin-a and -b, package lp-ce5a7a8929c641c302bfbeca) found to join the separately numbered and separately amendable measures of art. 5.2.1.9 § 4, 2°, 3° and 4°; this record states only art. 5.2.1.9 § 4, 4° (posted written fire-prevention and fire-fighting instructions for staff), with the shared § 4 lead-in exceptions, the § 5 reservation and the chapter 5.2 scope. Quotations re-checked against the archived text. The original keeps its text and history.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows art. 5.2.1.9 in its version from 23 February 2017 and art. 5.2.1.1 in its version from 4 October 2014 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record.","Scope: chapter 5.2 applies to installations classified under rubric 2 (art. 5.2.1.1 § 1), not only to waste-processing installations in the narrow sense; section 5.2.1 does not apply to rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) (art. 5.2.1.1 § 6); the chapter applies without prejudice to the Materials Decree of 23 December 2011 and its implementing orders (art. 5.2.1.1 § 2). Art. 5.2.1.1 § 3 exempts storage at the place of production for regular removal only from the conditions on acceptance, the work plan and 'inrichting en infrastructuur'; art. 5.2.1.9 stands under the separate heading 'Brandvoorkoming en brandbestrijding' in the archived table of contents, so § 3 does not exempt it. Storage and sorting of a company's own waste at its place of production for organised regular removal is not a rubric 2 installation (lk-d6c12e1c-9674-46c8-829e-599379e9cec3). Transitional rules: art. 5.2.4.0.3 brought the general provisions of section 5.2.1 into force for landfills permitted before 16 July 2001 from the first day of the fourth month after publication of the amending order; no other transitional provision for existing installations was found for art. 5.2.1.9 in the archived text.","§ 4, points 1° and 5°, are shown as '...' (repealed or empty) in the archived text. The text does not prescribe the content or language of the instructions.","For Flie: at most a reminder for an office user of a company that runs a classified rubric 2 installation; Flie must not certify fire safety.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6ac83660-4e1f-4f35-834a-38d2bdd2313e","evidenceIds":["e2"],"note":"Atomic successor: art. 5.2.1.9 § 4, 4° (posted written fire-prevention and fire-fighting instructions for staff)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e7","e8"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.2.1.9, Art. 5.2.1.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf

- inputSha256: `e6e4bce358b1c40aa598bed0c8f5437cfe1fbee567e45d322b087d9633b9c22c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cf6af4ebc5f132792b7206dd (context), flemish-vlarem-ii-1995/p-a60b7afd97798665a4aeacf0 (cited), flemish-vlarem-ii-1995/p-d528e190d755558ad425ff30 (cited), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (cited), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (cited), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-1995/p-c33914167b289b78da34e19a (context), flemish-vlarem-ii-1995/p-7b395f0fd83c866e1c5777d0 (context), flemish-vlarem-ii-1995/p-b70820741ca5e660a7fa0f68 (cited), flemish-vlarem-ii-1995/p-b2b00fb8b70354ba5fb7bd6f (context), flemish-vlarem-ii-1995/p-0c0d1f93bc57422230b0fa66 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf","kind":"obligation","title":"VLAREM II art. 5.2.1.9 § 4, 3° (version from 23 February 2017), installations classified under rubric 2: unless only non-combustible waste is processed or the environmental permit provides otherwise, the necessary equipment for detecting fire or smoke in the installation is installed following the instructions of the competent fire service","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a60b7afd97798665a4aeacf0","versionStart":"2017-02-23","quote":"§ 4. Tenzij in de inrichting uitsluitend onbrandbare afvalstoffen worden verwerkt, of tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit treft de exploitant met het oog op het voorkomen en bestrijden van brand volgende maatregelen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a60b7afd97798665a4aeacf0","versionStart":"2017-02-23","quote":"3° de nodige apparatuur voor de detectie van brand of rook in de inrichting wordt aangebracht volgens de onderrichtingen van de bevoegde brandweer;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d57f2bcad2753e59ab08f457","versionStart":"2014-10-04","quote":"De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d528e190d755558ad425ff30","versionStart":"2017-02-23","quote":"§ 5. De voorwaarden inzake de voorkoming en bestrijding van brand zijn van toepassing onverminderd andere voorschriften terzake."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b70820741ca5e660a7fa0f68","versionStart":"2017-02-23","quote":"ART. 5.2.1.9. (vanaf 2017-02-23)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-35ade0d11276f3da02893ce9","versionStart":"2014-10-04","quote":"ART. 5.2.1.1. (vanaf 2014-10-04)"}],"actor":{"text":"The operator of an installation classified under rubric 2 (chapter 5.2 scope); point 3° itself is worded impersonally under the lead-in that the operator takes the measures.","evidenceIds":["e1","e3"]},"action":{"text":"Has the necessary fire or smoke detection equipment installed in the installation following the instructions of the competent fire service.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The installation is classified under rubric 2 of the classification list (chapter 5.2 scope); the chapter applies without prejudice to the Materials Decree of 23 December 2011 and its implementing orders.","evidenceIds":["e3","e4"]},{"text":"The fire-prevention and fire-fighting conditions apply without prejudice to other rules on the matter.","evidenceIds":["e6"]}],"exceptions":[{"text":"The § 4 measures, including this one, do not apply where only non-combustible waste is processed in the installation, or where the environmental permit for the classified installation provides otherwise.","evidenceIds":["e1"]},{"text":"Section 5.2.1, and with it this article, does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b).","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-15: split from lk-6ac83660-4e1f-4f35-834a-38d2bdd2313e, which two blind Opus final reviews (run-lr5-opus-w6-4a7d1-fin-a and -b, package lp-ce5a7a8929c641c302bfbeca) found to join the separately numbered and separately amendable measures of art. 5.2.1.9 § 4, 2°, 3° and 4°; this record states only art. 5.2.1.9 § 4, 3° (fire or smoke detection equipment following the fire service's instructions), with the shared § 4 lead-in exceptions, the § 5 reservation and the chapter 5.2 scope. Quotations re-checked against the archived text. The original keeps its text and history.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows art. 5.2.1.9 in its version from 23 February 2017 and art. 5.2.1.1 in its version from 4 October 2014 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record.","Scope: chapter 5.2 applies to installations classified under rubric 2 (art. 5.2.1.1 § 1), not only to waste-processing installations in the narrow sense; section 5.2.1 does not apply to rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) (art. 5.2.1.1 § 6); the chapter applies without prejudice to the Materials Decree of 23 December 2011 and its implementing orders (art. 5.2.1.1 § 2). Art. 5.2.1.1 § 3 exempts storage at the place of production for regular removal only from the conditions on acceptance, the work plan and 'inrichting en infrastructuur'; art. 5.2.1.9 stands under the separate heading 'Brandvoorkoming en brandbestrijding' in the archived table of contents, so § 3 does not exempt it. Storage and sorting of a company's own waste at its place of production for organised regular removal is not a rubric 2 installation (lk-d6c12e1c-9674-46c8-829e-599379e9cec3). Transitional rules: art. 5.2.4.0.3 brought the general provisions of section 5.2.1 into force for landfills permitted before 16 July 2001 from the first day of the fourth month after publication of the amending order; no other transitional provision for existing installations was found for art. 5.2.1.9 in the archived text.","§ 4, points 1° and 5°, are shown as '...' (repealed or empty) in the archived text. What the competent fire service's instructions require, and when the equipment must be in place, is not stated in the text; no separate inspection interval for the detection equipment is set in point 3°.","For Flie: at most an informational item for an office user of a company that runs a classified rubric 2 installation; Flie must not certify fire safety or judge whether the fire service's instructions are met.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6ac83660-4e1f-4f35-834a-38d2bdd2313e","evidenceIds":["e2"],"note":"Atomic successor: art. 5.2.1.9 § 4, 3° (fire or smoke detection equipment following the fire service's instructions)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e7","e8"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.2.1.9, Art. 5.2.1.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fb1e71d5-7358-4e5d-b203-776d1cec766f

- inputSha256: `706abfad67485ec56a0ba8a91aa3e3e718cecd97dd06d726e8b6285347fcee8e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b2b00fb8b70354ba5fb7bd6f (context), flemish-vlarem-ii-1995/p-b6ae9bc4729b2375707e2c79 (cited), flemish-vlarem-ii-1995/p-cf6af4ebc5f132792b7206dd (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (cited), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-1995/p-a60b7afd97798665a4aeacf0 (context), flemish-vlarem-ii-1995/p-d528e190d755558ad425ff30 (cited), flemish-vlarem-ii-1995/p-c33914167b289b78da34e19a (context), flemish-vlarem-ii-1995/p-7b395f0fd83c866e1c5777d0 (context), flemish-vlarem-ii-1995/p-b70820741ca5e660a7fa0f68 (cited), flemish-vlarem-ii-1995/p-0c0d1f93bc57422230b0fa66 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fb1e71d5-7358-4e5d-b203-776d1cec766f","kind":"obligation","title":"VLAREM II art. 5.2.1.9 § 2 (version from 23 February 2017), installations classified under rubric 2: where waste with a flammable or explosive character within the meaning of Regulation (EU) 1357/2014 is stored, the necessary measures against fire and explosion are taken, including preventing electrostatic charges, protecting the storage from sunlight, not storing where process heat can raise the temperature above 40 °C, heating storage rooms only with suitably safe appliances, applying a ban on open fire and smoking near the storage, shown by regulatory safety pictograms (except for maintenance or repair with the necessary precautions), and adequate natural or artificial ventilation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ae9bc4729b2375707e2c79","versionStart":"2017-02-23","quote":"Bij de opslag van afvalstoffen met een ontvlambaar of ontplofbaar karakter als vermeld in Verordening (EU) 1357/2014 van 18 december 2014"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ae9bc4729b2375707e2c79","versionStart":"2017-02-23","quote":"worden de nodige maatregelen getroffen om brand- en ontploffingsrisico te voorkomen, waaronder :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ae9bc4729b2375707e2c79","versionStart":"2017-02-23","quote":"1° de vorming van elektrostatische ladingen voorkomen bij de opslag en behandeling;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ae9bc4729b2375707e2c79","versionStart":"2017-02-23","quote":"2° de opslag beschermen tegen de nadelige gevolgen van de inwerking van zonnestraling;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ae9bc4729b2375707e2c79","versionStart":"2017-02-23","quote":"3° de opslag niet laten plaatsvinden op plaatsen binnen de inrichting waar de temperatuur 40 ° C kan overschrijden ten gevolge van warmte van technologische oorsprong;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ae9bc4729b2375707e2c79","versionStart":"2017-02-23","quote":"4° de lokalen waarin de opslag plaatsvindt, alleen verwarmen met toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om brand- en ontploffingsrisico te voorkomen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ae9bc4729b2375707e2c79","versionStart":"2017-02-23","quote":"5° een openvuurverbod en rookverbod toepassen in de buurt van de opslag, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat daarvoor de nodige voorzorgsmaatregelen zijn getroffen. Deze bepalingen worden verduidelijkt aan de hand van reglementaire veiligheidspictogrammen;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ae9bc4729b2375707e2c79","versionStart":"2017-02-23","quote":"6° de opslagplaatsen op afdoende wijze, hetzij natuurlijk, hetzij kunstmatig ventileren."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d528e190d755558ad425ff30","versionStart":"2017-02-23","quote":"§ 5. De voorwaarden inzake de voorkoming en bestrijding van brand zijn van toepassing onverminderd andere voorschriften terzake."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b70820741ca5e660a7fa0f68","versionStart":"2017-02-23","quote":"ART. 5.2.1.9. (vanaf 2017-02-23)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-35ade0d11276f3da02893ce9","versionStart":"2014-10-04","quote":"ART. 5.2.1.1. (vanaf 2014-10-04)"}],"actor":{"text":"The operator of an installation classified under rubric 2 that stores waste with a flammable or explosive character (chapter 5.2 scope; the paragraph is worded passively).","evidenceIds":["e1","e9"]},"action":{"text":"Takes the necessary measures to prevent fire and explosion risk at the storage, including the six listed measures.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Applies only where waste with a flammable or explosive character as referred to in Regulation (EU) 1357/2014 is stored.","evidenceIds":["e1"]},{"text":"The listed measures are a minimum ('waaronder'): prevent electrostatic charges during storage and handling; protect the storage from sunlight; no storage where heat of technological origin can raise the temperature above 40 °C; heat storage rooms only with appliances whose placing and use sufficiently prevent fire and explosion risk; a ban on open fire and smoking near the storage, made clear with regulatory safety pictograms; adequate natural or artificial ventilation.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8"]},{"text":"The fire-prevention conditions apply without prejudice to other rules on the matter.","evidenceIds":["e11"]}],"exceptions":[{"text":"The open-fire and smoking ban yields for maintenance or repair work, provided the necessary precautions are taken.","evidenceIds":["e7"]},{"text":"Section 5.2.1 does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b).","evidenceIds":["e10"]}],"quantities":[{"text":"No storage where heat of technological origin can raise the temperature above 40 °C.","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-15: split from the compound record lk-804f0903-4b0e-42ef-95a6-c45529efe058, which two blind Opus initial reviews (run-lr5-opus-w6-4a7d-a and -b, package lp-4a7da34aa2de597f181fbe70) found to join separately amendable rules; this record states the art. 5.2.1.9 § 2 measures for storing flammable or explosive waste. Quotations re-checked against the archived text. The original keeps its text and history.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows art. 5.2.1.9 in its version from 23 February 2017 and art. 5.2.1.1 in its version from 4 October 2014 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record.","Scope: chapter 5.2 applies to installations classified under rubric 2 (art. 5.2.1.1 § 1), not only to waste-processing installations in the narrow sense; section 5.2.1 does not apply to rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) (art. 5.2.1.1 § 6); the chapter applies without prejudice to the Materials Decree of 23 December 2011 and its implementing orders (art. 5.2.1.1 § 2). Art. 5.2.1.1 § 3 exempts storage at the place of production for regular removal only from the conditions on acceptance, the work plan and 'inrichting en infrastructuur'; art. 5.2.1.9 stands under the separate heading 'Brandvoorkoming en brandbestrijding' in the archived table of contents, so § 3 does not exempt it. Storage and sorting of a company's own waste at its place of production for organised regular removal is not a rubric 2 installation (lk-d6c12e1c-9674-46c8-829e-599379e9cec3). No transitional provision for existing installations was found in section 5.2.1.","Regulation (EU) 1357/2014 (replacing Annex III to Directive 2008/98/EC) is not archived; which waste has a flammable or explosive character in its sense is unknown here and is not inferred.","Relevance: only where a construction company itself operates a rubric 2 installation that stores such waste.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Regulation (EU) 1357/2014 of 18 December 2014 replacing Annex III to Directive 2008/98/EC","evidenceIds":["e1"],"note":"Defines which waste has a flammable or explosive character for § 2; not archived."}],"relationships":[{"type":"SPLIT_FROM","target":"lk-804f0903-4b0e-42ef-95a6-c45529efe058","evidenceIds":["e1"],"note":"Atomic successor: art. 5.2.1.9 § 2 (fire and explosion measures for stored flammable or explosive waste)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e12","e13"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.2.1.9, Art. 5.2.1.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9227684c-39b8-4a3c-8250-b70f43ada861

- inputSha256: `c985c44c59ba96aaad394ab06680019c618b43acf875e783ba36b832e020618a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-14f68a05ebbfc4eda9101c12 (cited), flemish-vlarem-ii-1995/p-1ce457a30a0f6481d4c2aad8 (cited), flemish-vlarem-ii-1995/p-fce2e3f7324c91f7f0319923 (cited), flemish-vlarem-ii-1995/p-2bcd47de3844143682b768fd (context), flemish-vlarem-ii-1995/p-d19519476fa43ea7b7859d92 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9227684c-39b8-4a3c-8250-b70f43ada861","kind":"obligation","title":"VLAREM II art. 5.2.4.1.10 § 1: hazardous asbestos waste that does not meet category 2 acceptance criteria (sprayed asbestos, asbestos insulation, asbestos dust including soil with free fibres above 0.1% by weight or visible flakes, asbestos-contaminated packaging and plastics, non-shreddable coated parts, ceramic fibres with similar carcinogenic properties, bonded asbestos building materials) may go to a category 1 landfill only after treatment: free fibres cemented into a homogeneous matrix with pieces of at most 1 cm and packed dust-tight with asbestos labelling, contaminated packaging and plastics compressed to at least 400 kg/m³ and packed dust-tight with labelling, non-shreddable coated material in double-walled dust-tight plastic with labelling; pretreatment takes place in a suitable installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ce457a30a0f6481d4c2aad8","versionStart":"2019-10-01","quote":"3° gevaarlijke asbesthoudende afvalstoffen die niet voldoen aan de aanvaardingscriteria voor stortplaatsen van categorie 2. Het gaat meer bepaald om :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ce457a30a0f6481d4c2aad8","versionStart":"2019-10-01","quote":"a) afvalstoffen die vrije asbestvezels bevatten zoals spuitasbest, asbestisolatiemateriaal, asbeststof met inbegrip van bodemmaterialen en andere afvalstoffen verontreinigd met vrije asbestvezels in concentraties > 0,1 Gew.- % of waarin duidelijk asbestvlokken waarneembaar zijn;\nb) verpakkingsafval en plastiekafval dat met asbest verontreinigd is;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ce457a30a0f6481d4c2aad8","versionStart":"2019-10-01","quote":"1° a) afvalstoffen die vrije asbestvezels of asbeststof bevatten mogen pas worden gestort als de afvalstoffen zodanig worden behandeld dat er geen asbestdeeltjes in het milieu kunnen terechtkomen. Daarvoor worden de afvalstoffen gecementeerd zodat de aanwezige asbestvezels in een matrix worden ingekapseld. Het asbestafval moet homogeen in het gecementeerd materiaal verspreid zijn. De in het gecementeerde materiaal aanwezige asbestvlokken of brokstukken mogen maximaal 1 cm groot zijn. Het gecementeerd materiaal wordt verpakt in een stofdichte plastiekverpakking met de nodige asbestetikettering;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ce457a30a0f6481d4c2aad8","versionStart":"2019-10-01","quote":"b) verpakkings-l en plasticafval dat verontreinigd is met asbest, wordt samengeperst met een dichtheid van minstens 400 kg/m³. Het samengeperste materiaal wordt verpakt in een stofdichte plastiekverpakking met de nodige asbestetikettering;\nc) niet-vershredderbaar materiaal dat met asbest of asbesthoudend materiaal bedekt of bekleed is, wordt verpakt in een dubbelwandige stofdichte plasticverpakking met de nodige asbestetikettering."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ce457a30a0f6481d4c2aad8","versionStart":"2019-10-01","quote":"2° asbesthoudende afvalstoffen worden zo behandeld en gestort dat er geen asbestvezels of asbeststof kunnen vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels of asbeststof kunnen bevatten. De met het oog op het storten noodzakelijke voorbehandelingen worden in een daarvoor geschikte inrichting uitgevoerd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ce457a30a0f6481d4c2aad8","versionStart":"2019-10-01","quote":"c) niet vershredderbaar materiaal zoals metalen onderdelen dat met asbest of asbesthoudend materiaal bedekt of bekleed is. Onder niet vershredderbaar materiaal wordt verstaan materiaal waarbij met toepassing van de best beschikbare technieken het asbestgedeelte niet of zeer moeilijk kan gescheiden worden van het dragermateriaal;\nd) onder asbesthoudende afvalstoffen worden tevens begrepen : afvalstoffen geheel of gedeeltelijk bestaande uit keramische vezels met gelijkaardige carcinogene eigenschappen;\ne) afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ce457a30a0f6481d4c2aad8","versionStart":"2019-10-01","quote":"kunnen op een stortplaats van categorie 1 als vermeld in subrubriek 2.3.6, c), van de indelingslijst, volgende afvalstoffen, die voldoen aan de hierna vermelde criteria, worden gestort :"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fce2e3f7324c91f7f0319923","versionStart":"2019-10-01","quote":"§ 2. Als beperking op § 1 mogen op een categorie 1 stortplaats slechts die afvalstoffen worden aanvaard die uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-14f68a05ebbfc4eda9101c12","versionStart":"2019-10-01","quote":"ART. 5.2.4.1.10. (vanaf 2019-10-01)"}],"actor":{"text":"Operator of a category 1 landfill (subrubric 2.3.6, c)) and whoever pretreats asbestos waste for landfilling.","evidenceIds":["e7","e5"]},"action":{"text":"Landfill hazardous asbestos waste only after cementing, compressing or double dust-tight packaging with asbestos labelling, and handle it so that no fibres or fibre-bearing liquids escape.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The waste is hazardous asbestos-containing waste that does not meet the acceptance criteria for category 2 landfills, as listed in points a) to e).","evidenceIds":["e1","e2","e6"]},{"text":"A category 1 landfill may accept only the waste that its environmental permit expressly allows.","evidenceIds":["e8"]}],"quantities":[{"text":"Free asbestos fibres above 0.1% by weight; cemented flakes or pieces at most 1 cm; compression to at least 400 kg/m³.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","Landfill acceptance rules; the duties of the asbestos-removal contractor on site (packaging, labelling, transport, waste identification form) come from federal well-being rules, VLAREMA and ADR, which were not read here.","The article sets a specific treatment only for points a), b) and c); for ceramic fibres (d) and bonded asbestos building materials (e) only the general rule of 2° applies (no fibres, dust or fibre-bearing liquids may escape). Point e) also appears in art. 5.2.4.1.9 §§ 5-6 for landfills for non-hazardous waste (proposition lk-19502389-9964-4096-aa79-87a759e5f83c); how the two articles relate was not resolved.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e9"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.2.4.1.10. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cfd6b099-4e96-4303-bf79-23744fa820df

- inputSha256: `0c7560339fa52e642269cbbafa9e14817c6d19228d6495d6b7105bd99306f280`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-81827862c9182e212fe3c5c9 (context), flemish-vlarem-ii-1995/p-1cd6af8dc25f36d5b355607b (cited), flemish-vlarem-ii-1995/p-dac1acae218525d6006261cf (context), flemish-vlarem-ii-1995/p-bd79acb8b16ec50968d6c9bf (context), flemish-vlarem-ii-1995/p-e8b83401d97fa00c81dfe5af (cited), flemish-vlarem-ii-1995/p-a0649d6b6fa10acd6ef4d3a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfd6b099-4e96-4303-bf79-23744fa820df","kind":"obligation","title":"VLAREM II art. 5.2.4.1.3, 1°, fourth subparagraph (acceptance of waste at landfills, basic characterisation; version from 4 October 2014): the producer of the waste, or the person responsible for its management, is also responsible for the correctness of the information on the characterisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"ART. 5.2.4.1.3. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"De producent van de afvalstoffen, of de persoon die verantwoordelijk is voor het beheer ervan, is er tevens verantwoordelijk voor dat de informatie aangaande de karakterisering correct is."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"Basiskarakterisering is de eerste stap in de aanvaardingsprocedure en houdt een volledige karakterisering van de afvalstoffen in door het verzamelen van alle benodigde informatie voor het veilig verwijderen van de afvalstoffen op lange termijn. Voor elk type afvalstof is basiskarakterisering vereist."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"ART. 5.2.4.0.1. (vanaf 2013-09-20)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"ART. 5.2.4.1.3. (vanaf 2014-10-04)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"ART. 5.2.4.0.1. (vanaf 2013-09-20)"}],"actor":{"text":"The producer of the waste, or the person responsible for its management (often the contractor for construction and demolition waste sent to a landfill).","evidenceIds":["e2"]},"action":{"text":"Is responsible for the correctness of the information on the characterisation of the waste.","evidenceIds":["e2"]},"conditions":[{"text":"The responsibility concerns the information of the basic characterisation required for each type of waste offered to a landfill.","evidenceIds":["e3"]},{"text":"Section 5.2.4 (landfills) applies to the installations listed in rubrics 2.3.6 and 2.4.4 of the classification list (art. 5.2.4.0.1, version from 20 September 2013).","evidenceIds":["e4","e5"]}],"timing":[{"text":"Article version from 4 October 2014; the text sets no time limit.","evidenceIds":["e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 5.2.4.1.3 in the version from 4 October 2014 and art. 5.2.4.1.1 in the version from 1 August 2006 with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified.","The text makes the producer or manager responsible for correct information; it does not say that this person carries out the characterisation. For waste produced regularly in the same process, point 3°, a), 2) requires the operator of the producing installation to provide all necessary information and to inform the landfill operator of process changes; that rule is not claimed here.","For Flie: construction and demolition waste that goes to a landfill (for example asbestos-containing waste) needs characterisation information; Flie could keep the characterisation document and waste code per site with the disposal receipts; it must not classify waste or claim acceptance.","LR5 improvement 2026-12-23: split from the compound record lk-8f85051e-b249-49f1-9076-95981c65d304, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e) found joined duties of different actors in art. 5.2.4.1.3; this record states the responsibility of the producer or waste manager for the correctness of the characterisation information (1°, fourth subparagraph). Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after the INITIAL_REVIEW finding of claude-w25-rev-a (package lp-a537b261eb8ca02ef7184274), the scope article of section 5.2.4, art. 5.2.4.0.1 (installations of rubrics 2.3.6 and 2.4.4 of the classification list), is added as a condition with its quotation; the content of those rubrics was not read here. The rule itself is unchanged.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8f85051e-b249-49f1-9076-95981c65d304","evidenceIds":["e1"],"note":"Atomic successor of the compound record on basic characterisation of waste at landfills (art. 5.2.4.1.3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e6","e7"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.2.4.1.3, Art. 5.2.4.0.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fb8be1db-520b-4a5b-8211-a62d4c7467e4

- inputSha256: `1d509a63b71b576daf75aea908ae4ffa534bdb6059858cefb79b617762d3f6ba`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-81827862c9182e212fe3c5c9 (context), flemish-vlarem-ii-1995/p-1cd6af8dc25f36d5b355607b (cited), flemish-vlarem-ii-1995/p-dac1acae218525d6006261cf (cited), flemish-vlarem-ii-1995/p-368492b1da41bc471281ff82 (cited), flemish-vlarem-ii-1995/p-efd7df57296b779da289922d (context), flemish-vlarem-ii-1995/p-d8b283e45af50db78b687298 (context), flemish-vlarem-ii-1995/p-f6f1d0c5c643b217b9c92173 (cited), flemish-vlarem-ii-1995/p-a9a20aa582339b61ef56d3f1 (context), flemish-vlarem-ii-1995/p-bd79acb8b16ec50968d6c9bf (context), flemish-vlarem-ii-1995/p-e8b83401d97fa00c81dfe5af (cited), flemish-vlarem-ii-1995/p-a0649d6b6fa10acd6ef4d3a1 (context), flemish-vlarem-ii-1995/p-06108d05439a19ec28b4557b (context), flemish-vlarem-ii-1995/p-0526ab84272b6643dc045a96 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-fb8be1db-520b-4a5b-8211-a62d4c7467e4","kind":"obligation","title":"VLAREM II art. 5.2.4.1.3 (acceptance of waste at landfills, basic characterisation; version from 4 October 2014): every type of waste needs a basic characterisation, the first step of the acceptance procedure, covering the essential requirements of point 2° (among them source and origin, the producing process, treatment applied or why none is needed, composition and leaching behaviour, appearance, the European waste list code, hazardous properties for mirror entries, proof the waste is not excluded under art. 5.2.4.1.2, the landfill category, extra precautions and whether recycling or recovery is possible); as a rule the waste is tested; waste not produced regularly in the same process and not part of a characterised stream needs a characterisation of each batch; tests are not needed for waste on the list of point B, when all information is known and justified to OVAM's satisfaction, or when testing is impracticable or test procedures and acceptance criteria are lacking, which is justified and documented","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"ART. 5.2.4.1.3. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"Basiskarakterisering is de eerste stap in de aanvaardingsprocedure en houdt een volledige karakterisering van de afvalstoffen in door het verzamelen van alle benodigde informatie voor het veilig verwijderen van de afvalstoffen op lange termijn. Voor elk type afvalstof is basiskarakterisering vereist."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"a) bron en oorsprong van de afvalstoffen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"f) code volgens de Europese lijst van afvalstoffen"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dac1acae218525d6006261cf","versionStart":"2014-10-04","quote":"h) informatie waaruit blijkt dat de afvalstoffen niet onder de uitsluitingen van artikel 5.2.4.1.2 vallen;\ni) de stortplaatscategorie waarin de afvalstoffen kunnen worden aanvaard;\nj) zo nodig, aanvullende voorzorgsmaatregelen op de stortplaats;\nk) nagaan of recycling of nuttige toepassing van de afvalstoffen mogelijk is."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dac1acae218525d6006261cf","versionStart":"2014-10-04","quote":"3° In de regel dient een afvalstof te worden getest om informatie, vermeld in 2°, te verkrijgen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-368492b1da41bc471281ff82","versionStart":"2014-10-04","quote":"Het betreft hier afvalstoffen die niet regelmatig tijdens hetzelfde proces in dezelfde installatie ontstaan en die geen deel uitmaken van een gekarakteriseerde afvalstroom. Voor elke partij van dergelijk afval is karakterisering vereist."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-368492b1da41bc471281ff82","versionStart":"2014-10-04","quote":"4° In de volgende gevallen zijn tests voor de basiskarakterisering niet nodig :"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-368492b1da41bc471281ff82","versionStart":"2014-10-04","quote":"a) de afvalstoffen staan op een lijst van stoffen waarvoor geen tests vereist zijn, zoals bepaald in punt B;\nb) alle benodigde informatie voor de basiskarakterisering is bekend en naar behoren gemotiveerd ten genoegen van de OVAM;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-368492b1da41bc471281ff82","versionStart":"2014-10-04","quote":"c) bepaalde typen afval waarvoor het testen niet uitvoerbaar is of passende testprocedures en aanvaardingscriteria ontbreken. Dit dient te worden gemotiveerd en gedocumenteerd"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f6f1d0c5c643b217b9c92173","versionStart":"2006-08-01","quote":"§ 2. Punt A van deze subafdeling schrijft de procedure voor het bepalen van de aanvaardbaarheid van afvalstoffen op stortplaatsen voor. Deze procedure bestaat uit de basiskarakterisering, een controletest en de verificatie ter plaatse."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"ART. 5.2.4.0.1. (vanaf 2013-09-20)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"ART. 5.2.4.1.3. (vanaf 2014-10-04)"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0526ab84272b6643dc045a96","versionStart":"2006-08-01","quote":"ART. 5.2.4.1.1. (vanaf 2006-08-01)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"ART. 5.2.4.0.1. (vanaf 2013-09-20)"}],"actor":{"text":"The text does not name who carries out the basic characterisation; it is the first step of the procedure for accepting waste at a landfill (subsection 5.2.4.1, point A). The responsibility of the producer or waste manager for the correctness of the information and the operator's retention duty are separate records.","evidenceIds":["e1","e2","e11"]},"action":{"text":"Each type of waste offered to a landfill receives a basic characterisation covering the essential requirements of point 2°.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The essential requirements of point 2° include, among others, the source and origin of the waste, its European waste list code, information showing that it is not excluded under art. 5.2.4.1.2, the landfill category in which it can be accepted, any extra precautions at the landfill and whether recycling or recovery is possible.","evidenceIds":["e3","e4","e5"]},{"text":"As a rule the waste is tested to obtain the information of point 2° (point 3°).","evidenceIds":["e6"]},{"text":"Waste not produced regularly in the same process in the same installation and not part of a characterised waste stream needs a characterisation of each batch (point 3°, b)).","evidenceIds":["e7"]},{"text":"Section 5.2.4 (landfills) applies to the installations listed in rubrics 2.3.6 and 2.4.4 of the classification list (art. 5.2.4.0.1, version from 20 September 2013).","evidenceIds":["e12","e13"]}],"exceptions":[{"text":"Tests for the basic characterisation are not needed for waste on the list of point B, when all information is known and duly justified to OVAM's satisfaction, or for types of waste for which testing is impracticable or appropriate test procedures and acceptance criteria are lacking; the last case is justified and documented.","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"Basic characterisation is the first step of the acceptance procedure, which also comprises a control test and on-site verification (art. 5.2.4.1.1, § 2); article version from 4 October 2014.","evidenceIds":["e1","e2","e11"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 5.2.4.1.3 in the version from 4 October 2014 and art. 5.2.4.1.1 in the version from 1 August 2006 with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified.","Point B (acceptance criteria and the list of waste needing no tests), art. 5.2.4.1.2 (exclusions) and the control tests of art. 5.2.4.1.4 (at least yearly, results kept 10 years) were not claimed. The references to Directive 91/689/EEC and to VLAREMA annex 2.1 may be outdated.","Point 1° states that waste whose basic characterisation shows that it meets the criteria of point B for a landfill category is deemed acceptable for that category, and otherwise is not; point 3°, a) sets what the characterisation of waste produced regularly in the same process contains. Neither is claimed here.","For Flie: construction and demolition waste that goes to a landfill (for example asbestos-containing waste) needs characterisation information; Flie could keep the characterisation document and waste code per site with the disposal receipts; it must not classify waste or claim acceptance.","LR5 improvement 2026-12-23: split from the compound record lk-8f85051e-b249-49f1-9076-95981c65d304, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e) found joined duties of different actors in art. 5.2.4.1.3; this record states the requirement of a basic characterisation for each type of waste, with its content, the per-batch rule and the cases where no tests are needed. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after the INITIAL_REVIEW finding of claude-w25-rev-a (package lp-a537b261eb8ca02ef7184274), the scope article of section 5.2.4, art. 5.2.4.0.1 (installations of rubrics 2.3.6 and 2.4.4 of the classification list), is added as a condition with its quotation; the content of those rubrics was not read here. The rule itself is unchanged.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8f85051e-b249-49f1-9076-95981c65d304","evidenceIds":["e1"],"note":"Atomic successor of the compound record on basic characterisation of waste at landfills (art. 5.2.4.1.3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e14","e15","e16"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.2.4.1.3, Art. 5.2.4.1.1, Art. 5.2.4.0.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4685d3e2-6614-409c-b846-b42079a864c8

- inputSha256: `45ff64d81906b3d48331b18a7ed326e658cf8e5c06014db0652f2969b087c623`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3f691722ff6d3e4d0f7793f9 (context), flemish-vlarem-ii-1995/p-7fddc94ac28e98cde4e68c4b (cited), flemish-vlarem-ii-1995/p-f19c3bab77373071b816d016 (cited), flemish-vlarem-ii-1995/p-78df56ae8cbab3ad7810676c (cited), flemish-vlarem-ii-1995/p-2a55b4f42e840913999887a0 (cited), flemish-vlarem-ii-1995/p-087a5c49bf6c490f8ed15054 (cited), flemish-vlarem-ii-1995/p-9753cbc97ed504100d239091 (cited), flemish-vlarem-ii-1995/p-a3ec13d5761da9cdb814c9cf (context), flemish-vlarem-ii-1995/p-116121ae4662497dbbb3479e (context), flemish-vlarem-ii-1995/p-7c617678c03d143378034239 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4685d3e2-6614-409c-b846-b42079a864c8","kind":"definition","title":"VLAREM II art. 5.2.4.1.7 §§ 1-3 (landfills for inert waste, category 3, version from 8 April 2024): without prejudice to art. 5.2.4.1.2 § 1 (wastes that no landfill may accept), a category 3 landfill of subrubric 2.3.6, a) may receive inert waste as defined in art. 1.1.2 that meets the § 4 criteria, namely waste from construction, demolition, repair and maintenance of buildings, roads, structures and engineering works (except asbestos-containing waste, asphalt, wood, plastics and other synthetics used in construction), excavated material in its natural state from Tertiary or Quaternary deposits (sand, clay, loam, marl, gravel) and other inert waste meeting the § 4 criteria; as a limit on § 1 it may accept only the waste expressly allowed in its environmental permit; waste on the short list of § 3 is deemed to meet the criteria and may be accepted without tests, but on a suspicion of contamination it is tested or refused","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7fddc94ac28e98cde4e68c4b","versionStart":"2024-04-08","quote":"ART. 5.2.4.1.7. (vanaf 2024-04-08)\nCriteria voor stortplaatsen voor inerte afvalstoffen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f19c3bab77373071b816d016","versionStart":"2024-04-08","quote":"§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1 kunnen op een categorie 3 stortplaats als vermeld in subrubriek 2.3.6, a) van de indelingslijst, inerte afvalstoffen, zoals gedefinieerd in artikel 1.1.2 « Definities afvalstoffenverwerking », die voldoen aan de in § 4 vermelde criteria, worden gestort."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f19c3bab77373071b816d016","versionStart":"2024-04-08","quote":"1° afvalstoffen, afkomstig van de bouw, de afbraak, de herstelling en het onderhoud van gebouwen, wegen, constructies en kunstwerken met uitzondering van asbesthoudende afvalstoffen, asfalt, hout, plastiek en andere kunststoffen aangewend in de bouwsector;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f19c3bab77373071b816d016","versionStart":"2024-04-08","quote":"2° afvalstoffen, afkomstig van het uitgraven van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiair of kwartair tijdperk behoren (zand-, klei-, leem, mergel en grindafzettingen);"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f19c3bab77373071b816d016","versionStart":"2024-04-08","quote":"3° andere inerte afvalstoffen die voldoen aan de criteria, vermeld in § 4;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78df56ae8cbab3ad7810676c","versionStart":"2024-04-08","quote":"§ 2. Als beperking op § 1 mogen op een categorie 3 stortplaats slechts die afvalstoffen worden aanvaard die uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9753cbc97ed504100d239091","versionStart":"2017-02-23","quote":"§ 1. De volgende afvalstoffen mogen niet op een stortplaats worden aanvaard :\n1° afvalstoffen waarvoor krachtens het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten een stortverbod geldt;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9753cbc97ed504100d239091","versionStart":"2017-02-23","quote":"9° alle andere soorten afvalstoffen die niet voldoen aan de geldende aanvaardingscriteria; het is verboden afvalstoffen te verdunnen of te vermengen uitsluitend om aan de aanvaardingscriteria te voldoen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-087a5c49bf6c490f8ed15054","versionStart":"2017-02-23","quote":"ART. 5.2.4.1.2. (vanaf 2017-02-23)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a55b4f42e840913999887a0","versionStart":"2024-04-08","quote":"§ 3. De afvalstoffen in de navolgende beknopte lijst worden geacht te voldoen aan de criteria, vermeld in de definitie van inerte afvalstoffen van artikel 1.1.2 « Definities afvalstoffenverwerking » en de criteria, vastgesteld in § 4. De afvalstoffen mogen zonder tests op een stortplaats van categorie 3 worden toegelaten."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a55b4f42e840913999887a0","versionStart":"2024-04-08","quote":"In geval van een vermoeden van vervuiling (op grond van ofwel visuele inspectie ofwel kennis van de oorsprong van het afval) dienen tests plaats te vinden of dient het afval te worden geweigerd. Als de in de lijst voorkomende afvalstoffen zo sterk vervuild zijn of zoveel ander materiaal of andere stoffen, zoals metalen, asbest, kunststoffen of chemische stoffen, bevatten dat het risico van de afvalstoffen dermate wordt verhoogd dat ze op stortplaatsen van andere klassen dienen te worden gestort, is aanvaarding ervan op een stortplaats voor inerte afvalstoffen niet toegestaan."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7fddc94ac28e98cde4e68c4b","versionStart":"2024-04-08","quote":"ART. 5.2.4.1.7. (vanaf 2024-04-08)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-087a5c49bf6c490f8ed15054","versionStart":"2017-02-23","quote":"ART. 5.2.4.1.2. (vanaf 2017-02-23)"}],"actor":{"text":"Operator of a category 3 (inert waste) landfill and, indirectly, a construction company delivering waste to it.","evidenceIds":["e1","e2"]},"action":{"text":"Inert waste as defined in art. 1.1.2 that meets the § 4 criteria may be landfilled on a category 3 landfill.","evidenceIds":["e2"]},"conditions":[{"text":"Construction and demolition waste from buildings, roads, structures and engineering works is listed.","evidenceIds":["e3"]},{"text":"Excavated materials in their natural state are listed only if they come from Tertiary or Quaternary geological deposits (sand, clay, loam, marl and gravel deposits).","evidenceIds":["e4"]},{"text":"Other inert waste meeting the § 4 criteria is also listed (§ 1, 3°).","evidenceIds":["e5"]},{"text":"As a limit on § 1, a category 3 landfill may accept only the waste expressly allowed in its environmental permit for the operation of the classified installation or activity (§ 2).","evidenceIds":["e6"]},{"text":"The permission is without prejudice to art. 5.2.4.1.2 § 1, which lists wastes that may not be accepted on any landfill, among them waste under a landfill ban under the Materials Decree of 23 December 2011 and its implementing decrees, and all other waste that does not meet the applicable acceptance criteria.","evidenceIds":["e2","e7","e8","e9"]},{"text":"Waste on the short list of § 3 is deemed to meet the inert-waste definition and the § 4 criteria and may be accepted on a category 3 landfill without tests; on a suspicion of contamination (from visual inspection or knowledge of the waste's origin) tests are carried out or the waste is refused.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Asbestos-containing waste, asphalt, wood, plastics and other synthetics used in the construction sector are excluded from the construction-waste entry.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.2.4.1.7 is shown in its version 'vanaf 2024-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Paragraph 2 is now a condition. The § 3 short list itself (EURAL codes with restrictions, for example only selected construction and demolition waste), its further § 3 rules (single waste stream, contaminated waste not acceptable, tests where conformity is uncertain) and the § 4 leaching and organic limits were read in part and are not restated here. Only the first and ninth items of the art. 5.2.4.1.2 § 1 list are quoted; the archive shows art. 5.2.4.1.2 in its version from 23 February 2017 and its current force was not checked.","Duty of the landfill operator; a waste producer's own obligations (VLAREMA, soil-movement rules) are outside this passage.","LR5 improvement 2026-12-23: after a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c, CORRECT, MAJOR) and two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be), § 2 (only waste expressly allowed in the permit), the art. 5.2.4.1.2 § 1 reservation, § 1, 3°, subrubric 2.3.6, a) and the § 3 acceptance-without-tests and suspicion-of-contamination rule are now stated as conditions.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-08","evidenceIds":["e12","e13"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.2.4.1.7, Art. 5.2.4.1.2. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8063039a-f2ca-4cc2-886b-a0a4a5c5e3d1

- inputSha256: `e64467ecde314be74e3c3b1449ba62cec89fb02a3c4b4dcbf6b95ee9555e0de5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-78df56ae8cbab3ad7810676c (context), flemish-vlarem-ii-1995/p-2a55b4f42e840913999887a0 (cited), flemish-vlarem-ii-1995/p-7c617678c03d143378034239 (context), flemish-vlarem-ii-1995/p-3f691722ff6d3e4d0f7793f9 (context), flemish-vlarem-ii-1995/p-7fddc94ac28e98cde4e68c4b (cited), flemish-vlarem-ii-1995/p-f19c3bab77373071b816d016 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8063039a-f2ca-4cc2-886b-a0a4a5c5e3d1","kind":"exception","title":"VLAREM II art. 5.2.4.1.7 § 3: concrete (17 01 01), bricks (17 01 02), tiles and ceramics (17 01 03) and their mixtures (17 01 07), only as selected construction and demolition waste of known origin, glass (17 02 02) and soil and stones (17 05 04, excluding topsoil, peat and soil from contaminated sites) may be accepted on an inert-waste landfill without tests if the waste is a single stream from one source; suspected contamination requires tests or refusal, and waste from buildings polluted with or painted with hazardous substances is excluded","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a55b4f42e840913999887a0","versionStart":"2024-04-08","quote":"De afvalstoffen mogen zonder tests op een stortplaats van categorie 3 worden toegelaten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a55b4f42e840913999887a0","versionStart":"2024-04-08","quote":"Het afval dient uit één enkele stroom (slechts één bron) van één afvaltype te bestaan. Verschillende afvalstoffen op de lijst kunnen te samen worden aanvaard, mits ze van dezelfde bron afkomstig zijn."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a55b4f42e840913999887a0","versionStart":"2024-04-08","quote":"In geval van een vermoeden van vervuiling (op grond van ofwel visuele inspectie ofwel kennis van de oorsprong van het afval) dienen tests plaats te vinden of dient het afval te worden geweigerd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a55b4f42e840913999887a0","versionStart":"2024-04-08","quote":"1701 01 | Beton | Alleen geselecteerd bouw- en sloopafval (*)\n1701 02 | Bakstenen | Alleen geselecteerd bouw- en sloopafval (*)\n1701 03 | Tegels en keramiek | Alleen geselecteerd bouw- en sloopafval (*)\n1701 07 | Mengsels van beton, bakstenen, tegels en keramiek | Alleen geselecteerd bouw- en sloopafval (*)\n1702 02 | Glas\n1705 04 | Grond en stenen | Uitgezonderd teelaarde, turf; uitgezonderd grond en stenen afkomstig van vervuilde locaties"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a55b4f42e840913999887a0","versionStart":"2024-04-08","quote":"(*) Geselecteerd bouw- en sloopafval : met lage concentraties van andere typen materialen (zoals metalen, kunststof, organische stoffen, hout of rubber). De oorsprong van het afval moet bekend zijn.\no Geen bouw- en sloopafval afkomstig van gebouwen vervuild met anorganische of organische gevaarlijke stoffen, bijvoorbeeld vanwege productieprocessen in het gebouw, bodemvervuiling of opslag en gebruik van pesticiden of andere gevaarlijke stoffen, tenzij duidelijk is aangetoond dat het gesloopte gebouw niet ernstig was vervuild.\no Geen bouw- en sloopafval afkomstig van gebouwen die zijn behandeld, bedekt of beschilderd met materialen die aanzienlijke hoeveelheden gevaarlijke stoffen bevatten."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a55b4f42e840913999887a0","versionStart":"2024-04-08","quote":"Afvalstoffen die niet in deze lijst voorkomen, moeten aan de tests worden onderworpen die zijn vastgesteld in bijlage 5.2.4.1 om te bepalen of ze voldoen aan de criteria voor afvalstoffen die aanvaardbaar zijn op stortplaatsen van categorie 3 zoals bepaald onder § 4."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7fddc94ac28e98cde4e68c4b","versionStart":"2024-04-08","quote":"ART. 5.2.4.1.7. (vanaf 2024-04-08)"}],"actor":{"text":"Operator of a category 3 (inert waste) landfill accepting construction and demolition waste.","evidenceIds":["e1"]},"action":{"text":"May accept the listed waste types without tests.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The waste must consist of one single stream (one source) of one waste type; several listed wastes may be accepted together only if they come from the same source.","evidenceIds":["e2"]},{"text":"Concrete, bricks, tiles and ceramics and their mixtures only as selected construction and demolition waste: low concentrations of other materials (metals, plastic, organic matter, wood, rubber) and known origin.","evidenceIds":["e4","e5"]},{"text":"Soil and stones (17 05 04) exclude topsoil, peat and soil and stones from contaminated sites.","evidenceIds":["e4"]}],"exceptions":[{"text":"Suspected contamination, on visual inspection or knowledge of the origin, requires tests or refusal.","evidenceIds":["e3"]},{"text":"Not construction and demolition waste from buildings contaminated with hazardous substances (production processes, soil contamination, pesticides) unless it is clearly shown that the demolished building was not seriously polluted, nor from buildings treated, covered or painted with materials containing significant amounts of hazardous substances.","evidenceIds":["e5"]},{"text":"Waste not on the list must be tested under annex 5.2.4.1 against the § 4 criteria.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.2.4.1.7 is shown in its version 'vanaf 2024-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The table is reproduced from an extracted text whose column alignment and the footnote markers (* and o) may be imperfect; check the authentic table before relying on a code or restriction.","This concerns acceptance at a landfill; whether a construction company's demolition waste may or must be recycled rather than landfilled is governed by other rules not examined here.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-08","evidenceIds":["e7"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.2.4.1.7. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a003

- inputSha256: `cafe5e2a9900101cad14d93fd4d19fed53673c5c79c56fdae6c3ef0a256d24d0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a6e75c48388c77d26a7cede4 (context), flemish-vlarem-ii-1995/p-73511c0151f7843b3dcfd0b1 (cited), flemish-vlarem-ii-1995/p-5ab25b265ec9f7e7ffe9d0f5 (context), flemish-vlarem-ii-1995/p-167dd16973c32b1952423b53 (cited), flemish-vlarem-ii-1995/p-6f775a7b1c80c98cd68b276e (cited), flemish-vlarem-ii-1995/p-f310dbebf20a37d195126ee6 (context), flemish-vlarem-ii-1995/p-d8f95aa09bd87634dd5c3548 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a003","kind":"prohibition","title":"VLAREM II art. 5.29.0.10: hexachloroethane prohibition in covered non-ferrous metal production or treatment","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73511c0151f7843b3dcfd0b1","versionStart":"2012-03-31","quote":"Het gebruik van hexachloorethaan (HCE) is verboden bij de productie of de behandeling van non-ferrometalen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f775a7b1c80c98cd68b276e","versionStart":"2013-09-20","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subru-briek 20.2 en rubriek 29 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-167dd16973c32b1952423b53","versionStart":"2013-09-20","quote":"ART. 5.29.0.1. (vanaf 2013-09-20)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73511c0151f7843b3dcfd0b1","versionStart":"2012-03-31","quote":"ART. 5.29.0.10. (vanaf 2012-03-31)"}],"actor":{"text":"Operator of a covered non-ferrous metal production or treatment activity.","evidenceIds":["e1","e2"]},"action":{"text":"Do not use hexachloroethane.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.29 applies to establishments in subrubric 20.2 or rubric 29; the specific prohibition concerns production or treatment of non-ferrous metals.","evidenceIds":["e1","e2"]}],"limitations":["Article 5.29.0.10 (publisher version from 31 March 2012) and chapter scope in article 5.29.0.1 §1 (version from 20 September 2013) match the dated 10 December 2026 consolidation. Do not extrapolate the combined scope to earlier periods. The annex classification and individual permits still require verification.","Negative scenario: installation of prefabricated metal components without non-ferrous metal production or treatment is not shown to trigger this specific provision. No executable rule."],"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"BE-VLG","actors":["Operator of covered non-ferrous metal production or treatment"],"activities":["Non-ferrous metal production or treatment within subrubric 20.2 or rubric 29"],"evidenceIds":["e1","e2"],"limits":"Not a general prohibition on use by every construction business; classification and the precise activity are essential."},"coverage":{"context":{"status":"PARTIAL","justification":"Specific prohibition and chapter scope compared to dated consolidation; complete annex classification not checked.","passageIds":["p-73511c0151f7843b3dcfd0b1","p-6f775a7b1c80c98cd68b276e","p-73de05a18ac24456060da7fe","p-a7b6b20794d724da4022dbfa"]}},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-20","evidenceIds":["e3","e4"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.29.0.1, Art. 5.29.0.10. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1

- inputSha256: `3633196b173b79746d486042591695a46ba45b9c71a7565f9f26ebc70436cc1f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-50ff4804ab6b4750bdcecfb1 (cited), flemish-vlarem-ii-1995/p-8dc654b5a70d1805a3779db4 (cited), flemish-vlarem-ii-1995/p-ffc6fab444f0ddab28846390 (cited), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context), flemish-vlarem-ii-1995/p-e95beb59973f6733e14dbc90 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1","kind":"exception","title":"VLAREM II art. 5.30.0.1 § 2 (version from 23 February 2017): the sectoral conditions for building materials and mineral products (chapter 5.30) do not apply to mechanical treatment of mineral products or working of marble, natural or artificial stone tied to carrying out actual construction, demolition or road works, which the article describes as acts not classified in the classification list, nor to concrete and mortar mixers","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dc654b5a70d1805a3779db4","versionStart":"2017-02-23","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing op:\n1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n3° beton- en mortelmolens."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-50ff4804ab6b4750bdcecfb1","versionStart":"2017-02-23","quote":"ART. 5.30.0.1. (vanaf 2017-02-23)"}],"actor":{"text":"Contractor mechanically treating mineral products (for example crushing or sawing; the article does not list particular acts) or working marble, natural or artificial stone as part of actual construction, demolition or road works; user of concrete or mortar mixers.","evidenceIds":["e2"]},"action":{"text":"Chapter 5.30 (installations of rubric 30) does not apply to these activities; the article describes them as acts not classified in the classification list.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The mechanical treatment or stone working is tied to carrying out the actual construction, demolition or road works.","evidenceIds":["e2"]}],"limitations":["Archived VLAREM II text from Codex Vlaanderen open data, read on 9 December 2026. The Codex table of contents gives the cited article version as valid from 23 February 2017 with no end date; whether a later amendment, an annulment or a transitional rule changes it on 9 December 2026 was not verified against the Belgian Official Gazette.","The exclusion only removes chapter 5.30 and, per its wording, classification of the listed acts; it does not exempt crushing or screening of construction and demolition waste (waste rubric 2 and subsection 5.2.2.4bis, not read in this batch), general noise, dust and waste rules, VLAREMA, soil rules or municipal regulations. What 'gekoppeld aan de uitvoering van eigenlijke' works covers (for example a mobile crusher serving several sites) was not researched.","The rubric 30.1 note of the classification list (p-7fee16b7c346aa40fb9700a1, passage labelled mechanically 'Art. 5.59.1.2'; the archive marks rubrics 30 to 36.4 as a version from 3 November 2026) places installations for mechanically treating inert waste arising from road or demolition works under waste rubrics 2.2.2 a), b) or h) and limited sorting or screening of soil materials under rubrics 60, 61 or 63. It is a classification-list provision, not an exception to art. 5.30.0.1 § 2, and is not claimed here.","The Flemish government decree of 1 October 2026 on industrial emissions (numac 2026008277, Gazette 20 November 2026, in force 3 November 2026) does not amend the rubric 30.1 note (p-7fee16b7c346aa40fb9700a1): in rubric 30 it replaces 30.2 and changes column 6 codes of 30.4 to 30.10 (art. 41, 144° to 149°). The annex version from 3 November 2026 in the archive matches that decree's changes; the decree also removed column 7 'jaarverslag'. Re-check of 9 December 2026: docs/legal-knowledge/research-results/p1-081-085-amending-acts.md.","LR5 improvement 2026-12-23: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be), the actor now marks crushing and sawing as examples of mechanical treatment, and the rubric 30.1 note was moved from the title and exceptions to the limitations because it is a classification-list provision, not an exception to art. 5.30.0.1 § 2. The exclusion itself is unchanged.","Research proposition only, not a legal conclusion and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines. The environmental permit of a specific installation can deviate where the article allows it."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e3"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.30.0.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf

- inputSha256: `370e5954c4f6c884c50fbacf8220c1deb92057482127231d2713558df1769ce3`
- dependencyDigests: `{"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1": "3633196b173b79746d486042591695a46ba45b9c71a7565f9f26ebc70436cc1f"}`
- passages: flemish-vlarem-ii-1995/p-9458720d0cad6ab57a354a06 (context), flemish-vlarem-ii-1995/p-2e0c265e7a6e6d00055b3dd8 (cited), flemish-vlarem-ii-1995/p-1926c7e0198216170ba35b08 (context), flemish-vlarem-ii-1995/p-50ff4804ab6b4750bdcecfb1 (cited), flemish-vlarem-ii-1995/p-8dc654b5a70d1805a3779db4 (cited), flemish-vlarem-ii-1995/p-ffc6fab444f0ddab28846390 (cited), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context), flemish-vlarem-ii-1995/p-4db4b968761c3ecc9a2c7450 (context), flemish-vlarem-ii-1995/p-22c71710b1590a91edb1af78 (cited), flemish-vlarem-ii-1995/p-f778aea22d1344ca81badd64 (context), flemish-vlarem-ii-1995/p-e95beb59973f6733e14dbc90 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf","kind":"obligation","title":"Flemish VLAREM II art. 5.30.0.4 § 5 (version from 2 October 2014; chapter 5.30, building materials and mineral products, installations of rubric 30): cement silos are fitted with underpressure protection, overfill protection and self-cleaning dust filters, subject to the chapter 5.30 exclusions of art. 5.30.0.1 § 2 stated in lk-3856ef2e","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2e0c265e7a6e6d00055b3dd8","versionStart":"2014-10-02","quote":"§ 5. Cementsilo's worden uitgerust met een onderdrukbeveiliging, een overvulbeveiliging en zelfreinigende stoffilters."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dc654b5a70d1805a3779db4","versionStart":"2017-02-23","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n3° beton- en mortelmolens."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22c71710b1590a91edb1af78","versionStart":"2014-10-02","quote":"ART. 5.30.0.4. (vanaf 2014-10-02)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-50ff4804ab6b4750bdcecfb1","versionStart":"2017-02-23","quote":"ART. 5.30.0.1. (vanaf 2017-02-23)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22c71710b1590a91edb1af78","versionStart":"2014-10-02","quote":"ART. 5.30.0.4. (vanaf 2014-10-02)"}],"actor":{"text":"The operator of a rubric 30 installation (building materials and mineral products) with cement silos.","evidenceIds":["e2","e5"]},"action":{"text":"Fits cement silos with underpressure protection, overfill protection and self-cleaning dust filters.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.30 applies to installations under rubric 30 of the classification list.","evidenceIds":["e2"]}],"exceptions":[{"text":"Chapter 5.30 does not apply to the activities excluded by art. 5.30.0.1 § 2 (mechanical treatment of mineral products or working of stone linked to actual construction, demolition or road works, which are not classified, and concrete and mortar mixers); that exclusion is stated in lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1 and not repeated here as a claim.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-8826e021a271aa861ead8cd6de6369e7 (§ 5) and rq-294c1b34fbdcf3b344f145678c4f00bc (article heading) (flemish-vlarem-ii-1995). Assigned passages p-22c71710b1590a91edb1af78, p-2e0c265e7a6e6d00055b3dd8; context passages p-8dc654b5a70d1805a3779db4, p-ffc6fab444f0ddab28846390 (art. 5.30.0.1, version from 23 February 2017).","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.30.0.1 (version from 23 February 2017) and art. 5.30.0.4 (version from 2 October 2014) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","§§ 1-3 of art. 5.30.0.4 are elided ('...') in Codex Vlaanderen itself (checked on 9 December 2026), so their wording cannot be read from the consolidation; only the Official Gazette originals of the amending decrees would show it. § 4 (assigned passage p-9458720d0cad6ab57a354a06, dust removal for closed storage in IPPC installations) applied only until 1 July 2017 and is not claimed. Rubric 30 of the classification list (annex 1, version from 3 November 2026: 30.1 mechanical treatment of mineral products, 30.3 mortar and concrete plants classed by installed power, 30.10 storage or transhipment of ores and other mineral products classed by area; p-fd06f9bf5107679ef9915583, p-a50a5af3cf235ae95b9a869f, p-ebce4aa5304a1412d91801fa) is classification context only and is no longer stated as a quantity of this rule: § 5 applies to cement silos of any rubric 30 installation. Whether a particular silo or yard is classified is not concluded.","For Flie: crushing or stone working tied to actual construction, demolition or road works, and concrete or mortar mixers, are outside chapter 5.30 (lk-3856ef2e); a contractor's on-site mixing is therefore not governed by this article, though other rules (general dust duties of section 4.4.7, municipal rules) may apply. Flie should show nothing for this unless the company records a rubric 30 permit.","LR5 improvement 2026-12-23: after an Opus initial review (claude-w25-rev-a, CORRECT) and a blind Opus initial review (claude-w25-rev-b, SPLIT) of package lp-a76c14ffca7f02398f6751be, the record is narrowed to the cement-silo duty of art. 5.30.0.4 § 5: the art. 5.30.0.1 § 2 exclusion, already the own rule of lk-3856ef2e, is kept only as a scope exception with a DEPENDS_ON relationship to that record, and the rubric 30.3 and 30.10 classification thresholds were moved from quantities to limitations (their quotations removed). No new record was needed.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1","evidenceIds":["e3"],"note":"The chapter 5.30 exclusions of art. 5.30.0.1 § 2 are stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e6","e7"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.30.0.1, Art. 5.30.0.4. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-72421ae1-a63c-40fc-b209-556a8c40c597

- inputSha256: `c8cd133ec8f85469fc8d767efab185dcab1c0ef55b05958671b3063a6ff8f496`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (cited), flemish-vlarem-ii-1995/p-29bcdbf5c41399bc0d098737 (context), flemish-vlarem-ii-1995/p-21a8abe9eb453e638317e326 (context), flemish-vlarem-ii-1995/p-c173523186ba029dda012685 (cited), flemish-vlarem-ii-1995/p-f2e874fb866d40ee2110e24b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72421ae1-a63c-40fc-b209-556a8c40c597","kind":"obligation","title":"VLAREM II art. 5.53.6.1.2 § 3 (construction dewatering): besides the year-end reading of art. 5.53.3.3 § 8, the reading of each flow meter is recorded on each of the first five working days after start-up and then weekly, with a check that the meter works; no year-end reading is needed if the dewatering has already stopped and the reading was reported through the Databank Ondergrond Vlaanderen","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-052c41a519fa0dac1bcb47a5","versionStart":"2025-04-08","quote":"ART. 5.53.6.1.2. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c173523186ba029dda012685","versionStart":"2025-04-08","quote":"§3. Met behoud van de toepassing van artikel 5.53.3.3, §8, wordt de tellerstand van elke debietmeter op de eerste vijf werkdagen na de opstart en vervolgens wekelijks geregistreerd. Bij die registratie wordt ook de goede werking van de debietmeter gecontroleerd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c173523186ba029dda012685","versionStart":"2025-04-08","quote":"In afwijking van artikel 5.53.3.3, §8, hoeft geen tellerstand genoteerd te worden op de laatste dag van het jaar als de bemaling al is stopgezet en de tellerstand met toepassing van paragraaf 2 is doorgegeven via de webapplicatie van de Databank Ondergrond Vlaanderen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c173523186ba029dda012685","versionStart":"2025-04-08","quote":"Het eerste lid van deze paragraaf is niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"ART. 5.53.6.1.1. (vanaf 2025-04-08)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-052c41a519fa0dac1bcb47a5","versionStart":"2025-04-08","quote":"ART. 5.53.6.1.2. (vanaf 2025-04-08)"}],"actor":{"text":"Operator of a construction dewatering (subrubric 53.2).","evidenceIds":["e1","e3"]},"action":{"text":"Records each flow meter's reading and checks that the meter works.","evidenceIds":["e3"]},"exceptions":[{"text":"No reading on the last day of the year if the dewatering has already stopped and the final reading was reported under § 2.","evidenceIds":["e4"]},{"text":"Transitional: the first subparagraph (readings on the first five working days and then weekly, with the meter check) does not apply to activities permitted or acknowledged before 1 July 2025 and started by 31 December 2026.","evidenceIds":["e5"]}],"timing":[{"text":"On the first five working days after start-up, then weekly.","evidenceIds":["e3"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1.2 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); rubric 53.2 of the classification list (annex 1 of VLAREM II, in this source) covers dewatering technically needed for works or utilities; the class thresholds were not checked for this proposition, nor were the permit or notification conditions that may override these rules.","Where and in what form the register is kept is not stated in this paragraph (see art. 5.53.3.3 § 8, read as context). A Flie site log could hold such readings as the company's own records; it would not be an official register.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e6","e7"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.53.6.1.1, Art. 5.53.6.1.2. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9bbb5a8f-4814-4e66-9b44-b8d7db2f9cb6

- inputSha256: `fb8f1c24a5f3848b8b218a07db8bd08e9f13aa43756faf61856a5bf20928d098`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (cited), flemish-vlarem-ii-1995/p-29bcdbf5c41399bc0d098737 (context), flemish-vlarem-ii-1995/p-f2e874fb866d40ee2110e24b (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (cited), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9bbb5a8f-4814-4e66-9b44-b8d7db2f9cb6","kind":"obligation","title":"VLAREM II art. 5.53.6.1.2 § 5 (construction dewatering): the pumps are automatically controlled, on the level in the pump or collection well or in separate observation wells, so that the groundwater is not lowered further than needed; the necessary lowering is set per construction phase and the control is adjusted as the works progress; return dewatering may pump the technical minimum for the return and a technical minimum flow is allowed against frost damage; for activities permitted or acknowledged before 1 July 2025 it applies from 1 July 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-052c41a519fa0dac1bcb47a5","versionStart":"2025-04-08","quote":"ART. 5.53.6.1.2. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4159ba1181a172f86de7bf39","versionStart":"2025-04-08","quote":"§5. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan nodig is om de noodzakelijke verlaging van het grondwaterpeil te bereiken.\nEr wordt gestuurd op het grondwaterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4159ba1181a172f86de7bf39","versionStart":"2025-04-08","quote":"Bij retourbemalingen mag het technisch minimaal noodzakelijke debiet voor de werking van de retour opgepompt worden.\nOm vorstschade te vermijden, mag het hiervoor technisch noodzakelijke minimale debiet verpompt worden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4159ba1181a172f86de7bf39","versionStart":"2025-04-08","quote":"De noodzakelijke verlaging wordt per bouwfase bepaald en de regeling van de peilsturing wordt bijgesteld naargelang van de vordering van de bouwwerken.\nVoor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"ART. 5.53.6.1.1. (vanaf 2025-04-08)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-052c41a519fa0dac1bcb47a5","versionStart":"2025-04-08","quote":"ART. 5.53.6.1.2. (vanaf 2025-04-08)"}],"actor":{"text":"Operator of a construction dewatering (subrubric 53.2).","evidenceIds":["e1","e3"]},"action":{"text":"Controls the dewatering pumps automatically so that the groundwater level is not lowered further than needed, steering on the level in the pump or collection well or in separate observation wells.","evidenceIds":["e3"]},"conditions":[{"text":"The necessary lowering is determined per construction phase and the level control is adjusted as the building works progress.","evidenceIds":["e5"]}],"exceptions":[{"text":"Return dewatering may pump the technically minimal flow needed for the return; the technically necessary minimal flow may be pumped to avoid frost damage.","evidenceIds":["e4"]}],"timing":[{"text":"For activities permitted or acknowledged before 1 July 2025, from 1 July 2026.","evidenceIds":["e5"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1.2 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the text of rubric 53.2 (understood as dewatering for construction works) is in VLAREM I and was not checked, nor were the permit or notification conditions that may override these rules.","Construction phases are planning data a company could hold in Flie; the text does not say how the phase-based lowering must be documented.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e6","e7"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.53.6.1.1, Art. 5.53.6.1.2. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b8e9c03e-7752-4f5a-a9bd-d3735e93268e

- inputSha256: `4a0856bb09cbfd15ef381a131e8d981276d460200a3af491e9441083fd667968`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (cited), flemish-vlarem-ii-1995/p-29bcdbf5c41399bc0d098737 (context), flemish-vlarem-ii-1995/p-c173523186ba029dda012685 (context), flemish-vlarem-ii-1995/p-f2e874fb866d40ee2110e24b (cited), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b8e9c03e-7752-4f5a-a9bd-d3735e93268e","kind":"threshold","title":"VLAREM II art. 5.53.6.1.2 § 4 (construction dewatering): each dewatering has at least one observation well filtered in the aquifer to be lowered, representative and usable for the pump control; unless the permit states otherwise, excavations with a perimeter over 150 m need one extra well per started further 150 m and line dewatering at least one well per 400 m of route; not required when water drains by gravity to a collection sump pumped from there; for activities permitted or acknowledged before 1 July 2025 it applies from 1 July 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-052c41a519fa0dac1bcb47a5","versionStart":"2025-04-08","quote":"ART. 5.53.6.1.2. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f2e874fb866d40ee2110e24b","versionStart":"2025-04-08","quote":"§4. Er wordt per bemaling minimaal één peilput geplaatst met een filter in de watervoerende laag waarin de verlaging beoogd wordt. Die peilput wordt op een zodanige locatie geplaatst dat de peilput representatief is voor het opvolgen van de gewenste grondwaterpeilverlaging en gebruikt kan worden voor de sturing, vermeld in paragraaf 5. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt bij bouwputten met een omtrek van meer dan 150 meter één bijkomende peilput geplaatst per bijkomende begonnen schijf van 150 meter. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt bij lijnbemalingen minimaal één peilput per 400 meter traject geplaatst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f2e874fb866d40ee2110e24b","versionStart":"2025-04-08","quote":"Deze paragraaf is niet van toepassing als het bemalingswater gravitair afwatert naar een verzamelput en het bemalingswater vanuit de verzamelput verpompt wordt.\nVoor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van het eerste lid vanaf 1 juli 2026."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"ART. 5.53.6.1.1. (vanaf 2025-04-08)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-052c41a519fa0dac1bcb47a5","versionStart":"2025-04-08","quote":"ART. 5.53.6.1.2. (vanaf 2025-04-08)"}],"actor":{"text":"Operator of a construction dewatering (subrubric 53.2).","evidenceIds":["e1","e3"]},"action":{"text":"Places at least one observation well per dewatering, with a filter in the aquifer whose level is to be lowered, at a location representative for following the lowering and usable for the automatic control of § 5.","evidenceIds":["e3"]},"exceptions":[{"text":"Not applicable when the dewatering water drains by gravity to a collection sump and is pumped from there.","evidenceIds":["e4"]}],"timing":[{"text":"For activities permitted or acknowledged before 1 July 2025, the first subparagraph applies from 1 July 2026.","evidenceIds":["e4"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"Excavation (bouwput) perimeter above 150 m: one additional observation well per additional started 150 m; line dewatering: at least one observation well per 400 m of route (both unless the permit states otherwise).","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1.2 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the text of rubric 53.2 (understood as dewatering for construction works) is in VLAREM I and was not checked, nor were the permit or notification conditions that may override these rules.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e5","e6"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.53.6.1.1, Art. 5.53.6.1.2. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a

- inputSha256: `c976c0705e4c23e39cc9f3d14fa45def5bb197faa5f327c03a7e56ce2cabd9ac`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (cited), flemish-vlarem-ii-1995/p-9c9bd04ff698539b79e9b087 (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (cited), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context), flemish-vlarem-ii-1995/p-2cf67269a1f3f87ae385c2d6 (context), flemish-vlarem-ii-1995/p-05f5d7c050d8ee6026d81f8c (cited), flemish-vlarem-ii-1995/p-a611b130a66a7e094d9c46a2 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (cited), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (cited), flemish-vlarem-ii-1995/p-0f953bc9c6a25f629f47bff2 (context), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-5d2ef5fe76f7d45d0855075e (context), flemish-vlarem-ii-1995/p-e1961126c2102ffaadb4764c (cited), flemish-vlarem-ii-1995/p-14bb781225c6837ce1709d66 (context), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (context), flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-7c562769709e03d36e1ee5c1 (context), flemish-vlarem-ii-1995/p-c010b21e46f8964f1d336461 (context), flemish-vlarem-ii-1995/p-4618df812c03922a2eee3461 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a","kind":"obligation","title":"VLAREM II art. 5.6.1.1.10, first subparagraph 6° and second and third subparagraphs (storage of flammable liquids, version from 1 January 2025): the tanker standing place, grouped filling and emptying points and dispensing filling zones lie on the installation's own site, are load-bearing and liquid-resistant, with a fixed liquid-tight zone of at least 8 m² under the tanker pumps and connections when filling fixed tanks, a fully liquid-tight standing place when filling tankers, liquid-tight filling zones at the dispenser and collection of spilled liquids; the permit may allow equivalent measures, and 6° does not apply to storage solely for heating buildings or to class 3 storage of flammable liquids","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.10. (vanaf 2025-01-01)\nMet betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig en bestand tegen de vloeistoffen die er verladen worden. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;\nf) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, met name over de verwijdering van afvalstoffen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58194de3c671807a6bd4c83c","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.\nHet eerste lid, 6°, is niet van toepassing op:\n1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;\n2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05f5d7c050d8ee6026d81f8c","versionStart":"2025-01-01","quote":"§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ecec0351acc30204b3b3fd4","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1961126c2102ffaadb4764c","versionStart":"2019-10-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is die zone rond de vul- en lospunten voorzien van een vaste vloeistofdichte voorziening;\nd) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.10. (vanaf 2025-01-01)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b0bd9ce08a897a0098c7b03","versionStart":"2017-02-23","quote":"ART. 5.6.1.3.18. (vanaf 2017-02-23)"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4618df812c03922a2eee3461","versionStart":"2019-10-01","quote":"ART. 5.6.1.3.17. (vanaf 2019-10-01)"}],"actor":{"text":"Operator of a classified storage of flammable liquids with tanker filling or a dispensing installation.","evidenceIds":["e1","e2"]},"action":{"text":"Places the tanker standing place, filling and emptying points and dispenser filling zones on the site, load-bearing and resistant, and equips them to collect and remove leaked liquids and limit fire spread.","evidenceIds":["e2","e3","e4","e6"]},"conditions":[{"text":"Points c) and d): where the filling and emptying points of the fixed tanks lie outside the bund and outside the fixed liquid-tight zone, the zone around them has a fixed liquid-tight provision, and any pipe couplings between the tanker and those points outside the bund and the zone have a liquid-tight provision.","evidenceIds":["e13"]},{"text":"Point g): the operator determines the capacity and layout of the collection system according to the properties of the stored products and the manner and frequency of loading, and takes the necessary additional measures to protect people and the environment, taking account of annex 5.17.7.","evidenceIds":["e14"]}],"exceptions":[{"text":"The environmental permit may allow equivalent provisions or measures.","evidenceIds":["e5"]},{"text":"Point 6° does not apply to storage solely for heating buildings or to storage of flammable liquids classified in class 3.","evidenceIds":["e5"]},{"text":"Tanks newly classified from 1 June 2015: for underground (art. 5.6.1.2.12, § 1, version from 1 January 2025) and above-ground (art. 5.6.1.3.18, § 1, version from 23 February 2017) tanks holding flammable liquids that were not classified before 1 June 2015 and are classified in rubric 6.4 from that date, the section's provisions on the construction and installation of the tanks, the associated pipes, the filling point and the filling place ('de vulplaats'; above-ground also the bund) do not apply. Whether the standing place and zones of 6° are 'de vulplaats' in that sense is not settled by the text and is not concluded here.","evidenceIds":["e7","e9"]},{"text":"When such a tank is replaced, the new tank meets all rules of the section except the distance and prohibition rules and the separation distances (art. 5.6.1.2.12, § 4; art. 5.6.1.3.18, § 2).","evidenceIds":["e8","e10"]},{"text":"Existing tanks (as defined in arts. 5.6.1.2.11, § 1 and 5.6.1.3.17, § 1): the distance and prohibition rules and the section's provisions on the construction and installation of the tanks, the associated pipes and the filling point do not apply (art. 5.6.1.2.11, § 2; art. 5.6.1.3.17, § 2). Whether this reaches the filling-place equipment of 6° is an unresolved interpretation; the filling place itself is not named there.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Article version from 1 January 2025; for tanks newly classified from 1 June 2015 and for existing tanks see the exceptions.","evidenceIds":["e1"]}],"quantities":[{"text":"Fixed liquid-tight zone of at least 8 m² above which the tanker pumps and connections must be, when filling fixed tanks.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); art. 5.6.1.1.10 is shown in its version 'vanaf 2025-01-01'. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists the same single version of art. 5.6.1.1.10 and of arts. 5.6.1.2.11 and 5.6.1.2.12 (from 1 January 2025), 5.6.1.3.17 (from 1 October 2019) and 5.6.1.3.18 (from 23 February 2017), word for word identical, with no later or future version; force rests on the Codex consolidation, and the Official Gazette texts of the amending decrees were not read.","Section 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, older version, read as context); whether a contractor's diesel tank at a depot is classified, and in which class, depends on VLAREM I thresholds not checked here.","Points b) to g) of 6° are now stated (b), e) and f) in the action and quotations, c), d) and g) as conditions); point a) gives the 8 m² zone.","Transitional rules read in section 5.6.1: arts. 5.6.1.2.11 and 5.6.1.3.17 (existing tanks) and arts. 5.6.1.2.12 and 5.6.1.3.18 (tanks newly classified from 1 June 2015; their §§ 6 and 7 extend the same transitional rules, for stricter conditions, to tanks permitted before 1 June 2015 under the former rubrics 17.2 or 17.3). Art. 3.2.3.3 (version from 5 September 2016, read) applied art. 5.6.1.1.10 to existing storage from 1 June 2018 under the earlier CLP adaptation; it is historical context, not stated as a current exception.","LR5 improvement 2026-12-23: the 'no transition found' timing note is replaced by the transitional exemptions of arts. 5.6.1.2.12, § 1 and 5.6.1.3.18, § 1 (tanks newly classified from 1 June 2015: filling place and filling point rules do not apply; replacement tanks must comply) and the existing-tank rule of arts. 5.6.1.2.11, § 2 and 5.6.1.3.17, § 2 (filling point), with their reach over 6° stated as unresolved; points c), d) and g) added; force updated to the 13 December 2026 Codex copy, after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d).","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e15","e16","e17","e18","e19"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.1.10, Art. 5.6.1.2.12, Art. 5.6.1.2.11, Art. 5.6.1.3.18, Art. 5.6.1.3.17. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7e57dee8-5980-4eb0-ad9e-92f65db96f46

- inputSha256: `41ea83d49543644df04df89b79c2f927d07342d8be311e6c9d94e539bea7dc10`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-510ca9060287ff28d3f6c841 (context), flemish-vlarem-ii-1995/p-7c562769709e03d36e1ee5c1 (cited), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (cited), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-8a40a1b7bbd188ce192e4be8 (context), flemish-vlarem-ii-1995/p-14ba36fcaf5dffc883f50f19 (cited), flemish-vlarem-ii-1995/p-de7c8eefa9398b2695673cf0 (context), flemish-vlarem-ii-1995/p-54a5bd2554a78bdd0e7f0b1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e57dee8-5980-4eb0-ad9e-92f65db96f46","kind":"obligation","title":"VLAREM II art. 5.6.1.1.4 § 8, second sentence (version from 23 February 2017), stores of flammable liquids (rubric 6.4, section 5.6.1): empty contaminated portable containers that held dangerous products are stored in a place reserved for them and clearly marked","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c562769709e03d36e1ee5c1","versionStart":"2017-02-23","quote":"De verplaatsbare lege gecontamineerde recipiënten die gevaarlijke producten hebben bevat, worden opgeslagen op een plaats, die hiervoor voorbehouden is en die duidelijk is aangegeven."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-14ba36fcaf5dffc883f50f19","versionStart":"2017-02-23","quote":"ART. 5.6.1.1.4. (vanaf 2017-02-23)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9fb10f1e3e08219f3e41c81","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.1. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"}],"actor":{"text":"The operator of a store of flammable liquids classified in rubric 6.4.","evidenceIds":["e1","e2"]},"action":{"text":"Store empty contaminated portable containers that held dangerous products in a place reserved for them and clearly marked.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1).","evidenceIds":["e2"]},{"text":"Only empty, contaminated, portable containers that held dangerous products.","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 5.6.1.1.1 § 2: short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer between modes in ports, on quays or at railway yards, is not subject to VLAREM II; stores in ports, along quays or at railway yards intended for regularly storing such liquids for a short time are subject to it.","evidenceIds":["e3"]}],"timing":[{"text":"Existing storage: under art. 3.2.3.3 (version from 5 September 2016), where current permit conditions were less strict on adaptation to the CLP Regulation, existing storage of dangerous products and flammable liquids had to meet the stricter rules from 1 June 2016, except listed provisions applying from 1 June 2018 (among them art. 5.6.1.1.4 §§ 3 to 6, not §§ 7 and 8). Both dates have passed.","evidenceIds":["e4"]}],"limitations":["Force: read in the Codex copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.6.1.1.4 from 23 February 2017 and art. 5.6.1.1.1 from 1 June 2015 with no end date; later amendments and the authentic Gazette text were not verified.","'Brandbare vloeistoffen' (art. 1.1.2, read at an earlier review, not quoted): liquids without a hazard pictogram, or liquid fuels without pictogram GHS02, with a flash point above 60 °C up to 250 °C. Petrol, and paints or solvents with a flame pictogram, fall under rubric 17 and section 5.17.4 instead (art. 5.17.4.1.5 §§ 3 and 4 holds similar rules there, not claimed here). Rubric 6.4 in the archived annex 1 (version from 3 November 2026) starts at a total storage capacity of 200 l (class 3, with an exception for less than 5 tonnes of gas oil, diesel or light heating oil at a dwelling).","Waste rules for the empty containers themselves (VLAREMA) were not read and are not claimed here.","For Flie: none on worker screens; an office checklist could mention it.","LR5 improvement 2026-12-15: split from the compound record lk-1464aa10-68ab-4407-8952-221fb8885297 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of art. 5.6.1.1.4 §§ 7 and 8; this record states only the storage place for empty contaminated containers (§ 8, second sentence), now typed as an obligation instead of a prohibition.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1464aa10-68ab-4407-8952-221fb8885297","evidenceIds":["e1"],"note":"Empty-container part of the compound record. e1, e2 repeat the original's e3, e4."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e5","e6","e7"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.1.4, Art. 5.6.1.1.1, Art. 3.2.3.3. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-b70820741ca5e660a7fa0f68 (cited by lk-0f5ab526-ebf3-42d9-96f9-44c3589df818, lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a, lk-afb7e214-8c9f-4016-8123-02315d157e76, lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf, lk-fb1e71d5-7358-4e5d-b203-776d1cec766f)

```text
ART. 5.2.1.9. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-b2b00fb8b70354ba5fb7bd6f (cited by lk-0f5ab526-ebf3-42d9-96f9-44c3589df818, lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a, lk-afb7e214-8c9f-4016-8123-02315d157e76, lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf, lk-fb1e71d5-7358-4e5d-b203-776d1cec766f)

```text
§ 1. Behalve in daartoe geëigende en vergunde verbrandingsinstallaties is het verboden om afvalstoffen in brand te steken.
```

### flemish-vlarem-ii-1995 p-b6ae9bc4729b2375707e2c79 (cited by lk-0f5ab526-ebf3-42d9-96f9-44c3589df818, lk-fb1e71d5-7358-4e5d-b203-776d1cec766f)

```text
§ 2. Bij de opslag van afvalstoffen met een ontvlambaar of ontplofbaar karakter als vermeld in Verordening (EU) 1357/2014 van 18 december 2014 ter vervanging van bijlage III bij Richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen, worden de nodige maatregelen getroffen om brand- en ontploffingsrisico te voorkomen, waaronder :
1° de vorming van elektrostatische ladingen voorkomen bij de opslag en behandeling;
2° de opslag beschermen tegen de nadelige gevolgen van de inwerking van zonnestraling;
3° de opslag niet laten plaatsvinden op plaatsen binnen de inrichting waar de temperatuur 40 ° C kan overschrijden ten gevolge van warmte van technologische oorsprong;
4° de lokalen waarin de opslag plaatsvindt, alleen verwarmen met toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om brand- en ontploffingsrisico te voorkomen;
5° een openvuurverbod en rookverbod toepassen in de buurt van de opslag, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat daarvoor de nodige voorzorgsmaatregelen zijn getroffen. Deze bepalingen worden verduidelijkt aan de hand van reglementaire veiligheidspictogrammen;
6° de opslagplaatsen op afdoende wijze, hetzij natuurlijk, hetzij kunstmatig ventileren.
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (cited by lk-0f5ab526-ebf3-42d9-96f9-44c3589df818, lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a, lk-afb7e214-8c9f-4016-8123-02315d157e76, lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf, lk-fb1e71d5-7358-4e5d-b203-776d1cec766f)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-0f5ab526-ebf3-42d9-96f9-44c3589df818, lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a, lk-afb7e214-8c9f-4016-8123-02315d157e76, lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf, lk-fb1e71d5-7358-4e5d-b203-776d1cec766f)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (cited by lk-0f5ab526-ebf3-42d9-96f9-44c3589df818, lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a, lk-afb7e214-8c9f-4016-8123-02315d157e76, lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf, lk-fb1e71d5-7358-4e5d-b203-776d1cec766f)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-516a3862efc1c268a557b9e6 (context by lk-0f5ab526-ebf3-42d9-96f9-44c3589df818, lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a, lk-afb7e214-8c9f-4016-8123-02315d157e76, lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf)

```text
§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd.
```

### flemish-vlarem-ii-1995 p-a6f6c27e7fe7fd740188e995 (context by lk-0f5ab526-ebf3-42d9-96f9-44c3589df818, lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a, lk-afb7e214-8c9f-4016-8123-02315d157e76, lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf, lk-fb1e71d5-7358-4e5d-b203-776d1cec766f)

```text
§5. Dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, worden verzameld, behandeld en afgevoerd overeenkomstig de voorschriften van verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-5df3a91da09e0d979d427f31 (cited by lk-0f5ab526-ebf3-42d9-96f9-44c3589df818, lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a, lk-afb7e214-8c9f-4016-8123-02315d157e76, lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf, lk-fb1e71d5-7358-4e5d-b203-776d1cec766f)

```text
§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-829ca3649e674234ee115dee (context by lk-0f5ab526-ebf3-42d9-96f9-44c3589df818, lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a, lk-afb7e214-8c9f-4016-8123-02315d157e76, lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf, lk-fb1e71d5-7358-4e5d-b203-776d1cec766f)

```text
ART. 5.2.2.3ter.1. (vanaf 2014-10-04)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.3, e), 2.2.3, f), 2.3.3,a) en 2.3.7,d) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7b395f0fd83c866e1c5777d0 (context by lk-0f5ab526-ebf3-42d9-96f9-44c3589df818, lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a, lk-afb7e214-8c9f-4016-8123-02315d157e76, lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf, lk-fb1e71d5-7358-4e5d-b203-776d1cec766f)

```text
§ 3. Een afschrift van alle vergunningen waarover de inrichting beschikt en het goedgekeurde werkplan, worden, tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, in de inrichting ter beschikking gehouden van de toezichthouder. Het register en de resultaten en/of verslagen van de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit voorgeschreven metingen en analyses worden ter beschikking gehouden van de toezichthouder en van de Openbare Vlaamse Afvalstoffenmaatschappij en dat gedurende de volledige periode van de uitbating. Bij het beëindigen van de uitbating worden de registers bezorgd aan de Openbare Vlaamse Afvalstoffenmaatschappij.
```

### flemish-vlarem-ii-1995 p-0c0d1f93bc57422230b0fa66 (context by lk-0f5ab526-ebf3-42d9-96f9-44c3589df818, lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a, lk-afb7e214-8c9f-4016-8123-02315d157e76, lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf, lk-fb1e71d5-7358-4e5d-b203-776d1cec766f)

```text
§ 6. De voorwaarden vermeld in deze afdeling worden schematisch weergegeven in de beslissingsschema's 4.5.6.1 en 4.5.6.3 in bijlage 4.5.6 bij dit reglement.
```

### flemish-vlarem-ii-1995 p-cf6af4ebc5f132792b7206dd (context by lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a, lk-afb7e214-8c9f-4016-8123-02315d157e76, lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf, lk-fb1e71d5-7358-4e5d-b203-776d1cec766f)

```text
§ 3. ...
```

### flemish-vlarem-ii-1995 p-a60b7afd97798665a4aeacf0 (cited by lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a, lk-afb7e214-8c9f-4016-8123-02315d157e76, lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf, lk-fb1e71d5-7358-4e5d-b203-776d1cec766f)

```text
§ 4. Tenzij in de inrichting uitsluitend onbrandbare afvalstoffen worden verwerkt, of tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit treft de exploitant met het oog op het voorkomen en bestrijden van brand volgende maatregelen:
1° ...
2° de organisatie van de brandbestrijding en de brandbestrijdingsmiddelen worden jaarlijks en de eerste maal voor de inwerkingstelling van de installatie gecontroleerd door de exploitant, zijn aangestelde of zijn afgevaardigde. De data van deze controles en de vaststellingen worden ingeschreven in het register;
3° de nodige apparatuur voor de detectie van brand of rook in de inrichting wordt aangebracht volgens de onderrichtingen van de bevoegde brandweer;
4° geschreven onderrichtingen voor het personeel inzake brandvoorkoming en brandbestrijding worden op goed zichtbare plaatsen uitgehangen;
5° ...
```

### flemish-vlarem-ii-1995 p-d528e190d755558ad425ff30 (cited by lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a, lk-afb7e214-8c9f-4016-8123-02315d157e76, lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf, lk-fb1e71d5-7358-4e5d-b203-776d1cec766f)

```text
§ 5. De voorwaarden inzake de voorkoming en bestrijding van brand zijn van toepassing onverminderd andere voorschriften terzake.
```

### flemish-vlarem-ii-1995 p-c33914167b289b78da34e19a (context by lk-47e5ea40-9c1a-4609-80fb-1281de1f4e9a, lk-afb7e214-8c9f-4016-8123-02315d157e76, lk-eebe6bc1-e4b9-4da2-bcc3-87bb2b6c55bf, lk-fb1e71d5-7358-4e5d-b203-776d1cec766f)

```text
ART. 5.2.2.3.7. (vanaf 2017-02-23)
In de inrichtingen vermeld in de subrubriek 2.2.3, b) mag uitsluitend het volgende groente-, fruit- en tuinafval (GFT-afval) worden aanvaard :
1° in de composteerinstallaties bedoeld in de subrubriek 2.2.3, b), 1° : GFT-afval van huishoudelijke oorsprong verbonden aan een wooncomplex en/of wijk;
2° in de composteerinstallaties bedoeld in de subrubriek 2.2.3, b), 2° : GFT-afval van huishoudelijke oorsprong verbonden aan een woonwijk; de gebiedsafbakening rond de composteerinstallatie gebeurt in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op basis van de capaciteit van de composteerinstallatie en het aantal inwoners dat onvoldoende mogelijkheden heeft tot thuiscomposteren; de exploitant registreert de producenten van de aangeboden afvalstoffen;
3° in de composteerinstallaties vermeld in de subrubriek 2.2.3, b), 3° : het GFT-afval omschreven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-14f68a05ebbfc4eda9101c12 (cited by lk-9227684c-39b8-4a3c-8250-b70f43ada861)

```text
ART. 5.2.4.1.10. (vanaf 2019-10-01)
Criteria voor afval dat aanvaardbaar is op stortplaatsen voor gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995 p-1ce457a30a0f6481d4c2aad8 (cited by lk-9227684c-39b8-4a3c-8250-b70f43ada861)

```text
§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, kunnen op een stortplaats van categorie 1 als vermeld in subrubriek 2.3.6, c), van de indelingslijst, volgende afvalstoffen, die voldoen aan de hierna vermelde criteria, worden gestort :
1° reststoffen van de verbranding en/of behandeling van afvalstoffen;
2° gevaarlijke afvalstoffen die de nodige voorbehandeling hebben ondergaan;
3° gevaarlijke asbesthoudende afvalstoffen die niet voldoen aan de aanvaardingscriteria voor stortplaatsen van categorie 2. Het gaat meer bepaald om :
a) afvalstoffen die vrije asbestvezels bevatten zoals spuitasbest, asbestisolatiemateriaal, asbeststof met inbegrip van bodemmaterialen en andere afvalstoffen verontreinigd met vrije asbestvezels in concentraties > 0,1 Gew.- % of waarin duidelijk asbestvlokken waarneembaar zijn;
b) verpakkingsafval en plastiekafval dat met asbest verontreinigd is;
c) niet vershredderbaar materiaal zoals metalen onderdelen dat met asbest of asbesthoudend materiaal bedekt of bekleed is. Onder niet vershredderbaar materiaal wordt verstaan materiaal waarbij met toepassing van de best beschikbare technieken het asbestgedeelte niet of zeer moeilijk kan gescheiden worden van het dragermateriaal;
d) onder asbesthoudende afvalstoffen worden tevens begrepen : afvalstoffen geheel of gedeeltelijk bestaande uit keramische vezels met gelijkaardige carcinogene eigenschappen;
e) afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn.
In het geval, vermeld in het eerste lid, 3°, kan dat alleen met naleving van de volgende voorwaarden:
1° a) afvalstoffen die vrije asbestvezels of asbeststof bevatten mogen pas worden gestort als de afvalstoffen zodanig worden behandeld dat er geen asbestdeeltjes in het milieu kunnen terechtkomen. Daarvoor worden de afvalstoffen gecementeerd zodat de aanwezige asbestvezels in een matrix worden ingekapseld. Het asbestafval moet homogeen in het gecementeerd materiaal verspreid zijn. De in het gecementeerde materiaal aanwezige asbestvlokken of brokstukken mogen maximaal 1 cm groot zijn. Het gecementeerd materiaal wordt verpakt in een stofdichte plastiekverpakking met de nodige asbestetikettering;
b) verpakkings-l en plasticafval dat verontreinigd is met asbest, wordt samengeperst met een dichtheid van minstens 400 kg/m³. Het samengeperste materiaal wordt verpakt in een stofdichte plastiekverpakking met de nodige asbestetikettering;
c) niet-vershredderbaar materiaal dat met asbest of asbesthoudend materiaal bedekt of bekleed is, wordt verpakt in een dubbelwandige stofdichte plasticverpakking met de nodige asbestetikettering.
2° asbesthoudende afvalstoffen worden zo behandeld en gestort dat er geen asbestvezels of asbeststof kunnen vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels of asbeststof kunnen bevatten. De met het oog op het storten noodzakelijke voorbehandelingen worden in een daarvoor geschikte inrichting uitgevoerd.
```

### flemish-vlarem-ii-1995 p-fce2e3f7324c91f7f0319923 (cited by lk-9227684c-39b8-4a3c-8250-b70f43ada861)

```text
§ 2. Als beperking op § 1 mogen op een categorie 1 stortplaats slechts die afvalstoffen worden aanvaard die uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten.
```

### flemish-vlarem-ii-1995 p-2bcd47de3844143682b768fd (context by lk-9227684c-39b8-4a3c-8250-b70f43ada861)

```text
§ 3. De afvalstoffen, vermeld in § 1, afkomstig van de fysico-chemische immobilisatiebehandeling van afvalstoffen mogen met het oog op de uitharding in brij- of pasteuze vorm op de stortplaats worden gestort voor zover die afvalstoffen uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten en mits naleving van de daartoe in de vergunning gestelde bijzondere voorwaarden.
```

### flemish-vlarem-ii-1995 p-d19519476fa43ea7b7859d92 (context by lk-9227684c-39b8-4a3c-8250-b70f43ada861)

```text
§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort op stortplaatsen of delen van stortplaatsen die beantwoorden aan de bepalingen voor categorie 1-stortplaatsen, behalve voor wat betreft de voorwaarden inzake inrichting en afwerking met inbegrip van de financiële zekerheid, meer bepaald zoals bedoeld in artikel 5.2.4.3.3, artikel 5.2.4.5.2 en artikel 5.2.4.7.1, waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mits naleving van de hierna vermelde voorwaarden inzake inrichting en afwerking die gelden voor categorie 1-stortplaatsen, kunnen worden afgezwakt. Aan de voorwaarden die gelden voor de inrichting en afwerking van categorie 3-stortplaatsen moet in ieder geval worden voldaan.
Voorwaarden waaronder voor de inrichting en afwerking van stortplaatsen die asbest bevattend bouwmateriaal ontvangen, de voorwaarden die gelden voor categorie 1-stortplaatsen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen worden afgezwakt :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, meer bepaald asbestcement in de vorm van dakleien, golfplaten, buizen, ..., of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is;
2° de afvalstoffen dienen te voldoen aan de criteria voor het storten van afvalstoffen op categorie 3-stortplaatsen zoals bedoeld in artikel 5.2.4.1.7, § 4; in het geval van afvalstoffen bestaande uit asbestcement zijn de afvalstoffen aanvaardbaar zonder tests zoals bedoeld in artikel 5.2.4.1.7, § 3; andere asbesthoudende materialen moeten worden onderworpen aan de procedure bepaald in punt A van deze subafdeling om te bepalen of ze voldoen aan de criteria voor afvalstoffen die aanvaardbaar zijn op categorie 3-stortplaatsen zoals bepaald onder artikel 5.2.4.1.7, § 4; als uitzondering op het verbod om plastiek en andere kunststoffen gebruikt in de bouwsector te storten op een stortplaats voor inert afval, mag het afval zowel in geval van afvalstoffen bestaande uit asbestcement, als in geval van andere asbesthoudende bouwmaterialen, worden aanvaard in een verpakking bestaande uit kunststof; de verpakking moet een vlotte controle van de inhoud ervan toelaten;
3° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal; dit afval mag ook in een afzonderlijke cel van een stortplaats worden gestort, als deze cel voldoende geïsoleerd is;
4° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld; voor de dagelijkse afdek wordt bij voorkeur gebruik gemaakt van daartoe geschikte inerte afvalstoffen; indien dergelijke afvalstoffen niet beschikbaar zijn, worden bodemmaterialen aangewend; het gebruik van afvalstoffen als afdek wordt in het werkplan bepaald;
5° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
6° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben; (bvb het boren van gaten);
7° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard waarop is aangegeven waar er asbestafval is gestort;
8° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken ten einde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995 p-81827862c9182e212fe3c5c9 (context by lk-cfd6b099-4e96-4303-bf79-23744fa820df, lk-fb8be1db-520b-4a5b-8211-a62d4c7467e4)

```text
§ 2. De bevoegde overheid controleert of alle automatische bewakings-apparatuur naar behoren is genstalleerd en functioneert.
```

### flemish-vlarem-ii-1995 p-1cd6af8dc25f36d5b355607b (cited by lk-cfd6b099-4e96-4303-bf79-23744fa820df, lk-fb8be1db-520b-4a5b-8211-a62d4c7467e4)

```text
ART. 5.2.4.1.3. (vanaf 2014-10-04)
Basiskarakterisering
Basiskarakterisering is de eerste stap in de aanvaardingsprocedure en houdt een volledige karakterisering van de afvalstoffen in door het verzamelen van alle benodigde informatie voor het veilig verwijderen van de afvalstoffen op lange termijn. Voor elk type afvalstof is basiskarakterisering vereist.
Voor deze basiskarakterisering geldt het volgende :
1° Basiskarakterisering heeft de volgende functies :
a) basisinformatie over de afvalstoffen (type en herkomst, samenstelling, consistentie, uitloogbaarheid en - zo nodig en beschikbaar - andere karakteristieke eigenschappen);
b) basisinformatie voor het verwerven van inzicht in het gedrag van afvalstoffen op stortplaatsen en opties voor behandeling als vastgesteld in de afdeling 5.2.4 van dit besluit;
c) beoordeling van afvalstoffen aan de hand van grenswaarden;
d) vaststelling van de belangrijkste variabelen (kritische parameters) voor het uitvoeren van de controletest en opties voor de vereenvoudiging van deze test (wat moet leiden tot een aanzienlijke vermindering van het aantal te meten bestanddelen, maar uitsluitend na overlegging van de relevante informatie); karakterisering kan verhoudingen tussen basiskarakterisering en resultaten van vereenvoudigde testprocedures opleveren alsmede frequentie van controletests.
Als de basiskarakterisering van een afvalstof laat zien dat de stof voldoet aan de in punt B van deze subafdeling vervatte criteria voor een stortplaatscategorie, wordt de stof geacht aanvaardbaar te zijn voor deze stortplaatscategorie. Indien de afvalstof niet aan de criteria voldoet, is deze niet aanvaardbaar voor deze stortplaatscategorie.
De producent van de afvalstoffen, of de persoon die verantwoordelijk is voor het beheer ervan, is er tevens verantwoordelijk voor dat de informatie aangaande de karakterisering correct is.
De exploitant bewaart de vereiste informatie gedurende een periode van 10 jaar.
2° De essentiële eisen voor basiskarakterisering van de afvalstoffen zijn de volgende :
a) bron en oorsprong van de afvalstoffen;
b) informatie over het proces waarbij de afvalstoffen zijn geproduceerd (beschrijving en kenmerken van grondstoffen en producten);
c) beschrijving van de afvalbehandeling die is toegepast krachtens afdeling 5.2.4 van dit besluit of een verklaring van redenen waarom zulk een behandeling niet noodzakelijk wordt geacht;
d) gegevens over de samenstelling van de afvalstoffen en het uitlooggedrag indien van toepassing;
e) uiterlijk van de afvalstoffen (geur, kleur, fysische vorm);
f) code volgens de Europese lijst van afvalstoffen zoals opgenomen in bijlage 2.1 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
g) voor gevaarlijke afvalstoffen ingeval van spiegelcategorieën : de desbetreffende gevaarlijke eigenschappen overeenkomstig bijlage III van Richtlijn 91/689/EG van de Raad van 12 december 1991 betreffende gevaarlijke afvalstoffen, als vermeld in afdeling 4.1 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
```

### flemish-vlarem-ii-1995 p-dac1acae218525d6006261cf (cited by lk-cfd6b099-4e96-4303-bf79-23744fa820df, lk-fb8be1db-520b-4a5b-8211-a62d4c7467e4)

```text
h) informatie waaruit blijkt dat de afvalstoffen niet onder de uitsluitingen van artikel 5.2.4.1.2 vallen;
i) de stortplaatscategorie waarin de afvalstoffen kunnen worden aanvaard;
j) zo nodig, aanvullende voorzorgsmaatregelen op de stortplaats;
k) nagaan of recycling of nuttige toepassing van de afvalstoffen mogelijk is.
3° In de regel dient een afvalstof te worden getest om informatie, vermeld in 2°, te verkrijgen. Behalve het uitlooggedrag dient de samenstelling van het afval bekend te zijn of door uitvoering van tests te worden vastgesteld. De voor de basiskarakterisering gebruikte tests dienen ook die voor het uitvoeren van de controle te omvatten.
De inhoud van de karakterisering, de mate waarin laboratoriumproeven nodig zijn en de relatie tussen basiskarakterisering en controletest hangen af van het type afval. Er valt een onderscheid te maken tussen :
a) Afval dat regelmatig tijdens hetzelfde proces ontstaat.
Hierbij gaat het om één afvalstof met een constante samenstelling die regelmatig tijdens hetzelfde proces ontstaat, waarbij :
1) de installatie en het proces die de afvalstoffen doen ontstaan, genoegzaam bekend zijn en het uitgangsmateriaal voor het proces en het proces zelf nauwkeurig zijn omschreven;
2) de exploitant van de installatie alle benodigde informatie verstrekt en de exploitant van de stortplaats informeert over veranderingen in het proces (met name veranderingen in het uitgangsmateriaal).
Het proces zal veelal in dezelfde installatie plaatsvinden. De afvalstoffen kunnen ook van verschillende installaties afkomstig zijn, als kan worden vastgesteld dat het één enkele afvalstroom met gemeenschappelijke kenmerken binnen bekende grenzen betreft (bijvoorbeeld bodemas afkomstig van de verbranding van huishoudelijk afval).
Voor deze afvalstoffen zal de basiskarakterisering bestaan uit de essentiële eisen, bedoeld in 2° en met name uit het volgende :
1) spreiding in de samenstelling van de afzonderlijke afvalstoffen;
2) spreiding en variabiliteit van karakteristieke eigenschappen;
3) indien nodig, de uitloogbaarheid van de afvalstoffen zoals bepaald door middel van een schudproef en/of een kolomproef en/of een pH-afhankelijkheidsproef;
4) belangrijkste variabelen die regelmatig moeten worden getest.
Als de afvalproductie tijdens hetzelfde proces in verschillende installaties plaatsheeft, dient informatie te worden verstrekt over de omvang van de evaluatie. Het aantal metingen moet derhalve groot genoeg zijn om de spreiding en variabiliteit van de karakteristieke eigenschappen in beeld te brengen. Het afval kan dan als gekarakteriseerd worden aangemerkt en wordt daarna slechts ter controle getest, tenzij er zich in de ontstaansprocessen belangrijke veranderingen voordoen.
Voor afvalstoffen, afkomstig van hetzelfde proces in dezelfde installatie, mogen de resultaten van de metingen slechts geringe variaties in de eigenschappen van de afvalstoffen vertonen in vergelijking met de toepasselijke grenswaarden. Het afval kan dan als gekarakteriseerd worden aangemerkt en wordt daarna slechts ter controle getest, tenzij er zich in de ontstaansprocessen belangrijke veranderingen voordoen.
De eigenschappen van afval, afkomstig van installaties voor het opbulken of mengen van afval, afvaloverslagstations of gemengde afvalstromen afkomstig van afvalinzamelingspunten kunnen aanzienlijke variaties vertonen. Bij de basiskarakterisering dient hiermee rekening te worden gehouden. Dit afval kan onder geval b) vallen.
b) Afval dat niet regelmatig ontstaat.
```

### flemish-vlarem-ii-1995 p-bd79acb8b16ec50968d6c9bf (context by lk-cfd6b099-4e96-4303-bf79-23744fa820df, lk-fb8be1db-520b-4a5b-8211-a62d4c7467e4)

```text
ART. 5.2.3bis.4.22. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-e8b83401d97fa00c81dfe5af (cited by lk-cfd6b099-4e96-4303-bf79-23744fa820df, lk-fb8be1db-520b-4a5b-8211-a62d4c7467e4)

```text
ART. 5.2.4.0.1. (vanaf 2013-09-20)
De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a0649d6b6fa10acd6ef4d3a1 (context by lk-cfd6b099-4e96-4303-bf79-23744fa820df, lk-fb8be1db-520b-4a5b-8211-a62d4c7467e4)

```text
ART. 5.2.4.1.11/1. (vanaf 2013-09-20)
Criteria voor de tijdelijke opslag van metallisch kwik gedurende meer dan een jaar
```

### flemish-vlarem-ii-1995 p-368492b1da41bc471281ff82 (cited by lk-fb8be1db-520b-4a5b-8211-a62d4c7467e4)

```text
Het betreft hier afvalstoffen die niet regelmatig tijdens hetzelfde proces in dezelfde installatie ontstaan en die geen deel uitmaken van een gekarakteriseerde afvalstroom. Voor elke partij van dergelijk afval is karakterisering vereist. De basiskarakterisering dient de essentiële eisen voor deze karakterisering te omvatten. Aangezien elke partij afval moet worden gekarakteriseerd, is uitvoering van controletests niet noodzakelijk.
De onder a) en b) genoemde karakteriseringen zullen informatie verschaffen die rechtstreeks kan worden vergeleken met aanvaardingscriteria voor de desbetreffende stortplaatscategorie en bovendien kan beschrijvende informatie worden verstrekt (bijvoorbeeld de gevolgen van het storten van dit afval samen met huishoudelijk afval).
4° In de volgende gevallen zijn tests voor de basiskarakterisering niet nodig :
a) de afvalstoffen staan op een lijst van stoffen waarvoor geen tests vereist zijn, zoals bepaald in punt B;
b) alle benodigde informatie voor de basiskarakterisering is bekend en naar behoren gemotiveerd ten genoegen van de OVAM;
c) bepaalde typen afval waarvoor het testen niet uitvoerbaar is of passende testprocedures en aanvaardingscriteria ontbreken. Dit dient te worden gemotiveerd en gedocumenteerd, met omschrijving van de redenen waarom het afval aanvaardbaar wordt geacht voor deze stortplaatscategorie.
```

### flemish-vlarem-ii-1995 p-efd7df57296b779da289922d (context by lk-fb8be1db-520b-4a5b-8211-a62d4c7467e4)

```text
ART. 5.2.4.1.4. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-d8b283e45af50db78b687298 (context by lk-fb8be1db-520b-4a5b-8211-a62d4c7467e4)

```text
§ 1. Deze subafdeling schrijft de uniforme indeling en de aanvaardingsprocedure voor afvalstoffen voor overeenkomstig de bijlage bij de Europese Beschikking 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II bij EG-richtlijn 1999/31/EG betreffende het storten van afvalstoffen, zoals vastgesteld door deze subafdeling.
```

### flemish-vlarem-ii-1995 p-f6f1d0c5c643b217b9c92173 (cited by lk-fb8be1db-520b-4a5b-8211-a62d4c7467e4)

```text
§ 2. Punt A van deze subafdeling schrijft de procedure voor het bepalen van de aanvaardbaarheid van afvalstoffen op stortplaatsen voor. Deze procedure bestaat uit de basiskarakterisering, een controletest en de verificatie ter plaatse.
```

### flemish-vlarem-ii-1995 p-a9a20aa582339b61ef56d3f1 (context by lk-fb8be1db-520b-4a5b-8211-a62d4c7467e4)

```text
§ 3. Punt B van deze subafdeling schrijft de aanvaardingsplicht voor elke stortplaats voor. Afvalstoffen mogen alleen op een stortplaats worden aanvaard als zij voldoen aan de aanvaardingscriteria van de desbetreffende stortplaatscategorie.
```

### flemish-vlarem-ii-1995 p-06108d05439a19ec28b4557b (context by lk-fb8be1db-520b-4a5b-8211-a62d4c7467e4)

```text
ART. 5.2.2.4.3. (vanaf 2006-08-01)
Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen.
```

### flemish-vlarem-ii-1995 p-0526ab84272b6643dc045a96 (cited by lk-fb8be1db-520b-4a5b-8211-a62d4c7467e4)

```text
ART. 5.2.4.1.1. (vanaf 2006-08-01)
```

### flemish-vlarem-ii-1995 p-3f691722ff6d3e4d0f7793f9 (context by lk-4685d3e2-6614-409c-b846-b42079a864c8, lk-8063039a-f2ca-4cc2-886b-a0a4a5c5e3d1)

```text
§ 6. De opslaghandelingen worden zodanig verricht dat schade aan onderdelen die vloeistoffen bevatten of aan onderdelen voor nuttige toepassing en reserveonderdelen voorkomen wordt.
```

### flemish-vlarem-ii-1995 p-7fddc94ac28e98cde4e68c4b (cited by lk-4685d3e2-6614-409c-b846-b42079a864c8, lk-8063039a-f2ca-4cc2-886b-a0a4a5c5e3d1)

```text
ART. 5.2.4.1.7. (vanaf 2024-04-08)
Criteria voor stortplaatsen voor inerte afvalstoffen
```

### flemish-vlarem-ii-1995 p-f19c3bab77373071b816d016 (cited by lk-4685d3e2-6614-409c-b846-b42079a864c8, lk-8063039a-f2ca-4cc2-886b-a0a4a5c5e3d1)

```text
§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1 kunnen op een categorie 3 stortplaats als vermeld in subrubriek 2.3.6, a) van de indelingslijst, inerte afvalstoffen, zoals gedefinieerd in artikel 1.1.2 « Definities afvalstoffenverwerking », die voldoen aan de in § 4 vermelde criteria, worden gestort.
Het betreft meer bepaald volgende afvalstoffen :
1° afvalstoffen, afkomstig van de bouw, de afbraak, de herstelling en het onderhoud van gebouwen, wegen, constructies en kunstwerken met uitzondering van asbesthoudende afvalstoffen, asfalt, hout, plastiek en andere kunststoffen aangewend in de bouwsector;
2° afvalstoffen, afkomstig van het uitgraven van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiair of kwartair tijdperk behoren (zand-, klei-, leem, mergel en grindafzettingen);
3° andere inerte afvalstoffen die voldoen aan de criteria, vermeld in § 4;
```

### flemish-vlarem-ii-1995 p-78df56ae8cbab3ad7810676c (cited by lk-4685d3e2-6614-409c-b846-b42079a864c8, lk-8063039a-f2ca-4cc2-886b-a0a4a5c5e3d1)

```text
§ 2. Als beperking op § 1 mogen op een categorie 3 stortplaats slechts die afvalstoffen worden aanvaard die uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten.
```

### flemish-vlarem-ii-1995 p-2a55b4f42e840913999887a0 (cited by lk-4685d3e2-6614-409c-b846-b42079a864c8, lk-8063039a-f2ca-4cc2-886b-a0a4a5c5e3d1)

```text
§ 3. De afvalstoffen in de navolgende beknopte lijst worden geacht te voldoen aan de criteria, vermeld in de definitie van inerte afvalstoffen van artikel 1.1.2 « Definities afvalstoffenverwerking » en de criteria, vastgesteld in § 4. De afvalstoffen mogen zonder tests op een stortplaats van categorie 3 worden toegelaten.
Het afval dient uit één enkele stroom (slechts één bron) van één afvaltype te bestaan. Verschillende afvalstoffen op de lijst kunnen te samen worden aanvaard, mits ze van dezelfde bron afkomstig zijn.
In geval van een vermoeden van vervuiling (op grond van ofwel visuele inspectie ofwel kennis van de oorsprong van het afval) dienen tests plaats te vinden of dient het afval te worden geweigerd. Als de in de lijst voorkomende afvalstoffen zo sterk vervuild zijn of zoveel ander materiaal of andere stoffen, zoals metalen, asbest, kunststoffen of chemische stoffen, bevatten dat het risico van de afvalstoffen dermate wordt verhoogd dat ze op stortplaatsen van andere klassen dienen te worden gestort, is aanvaarding ervan op een stortplaats voor inerte afvalstoffen niet toegestaan.
Als niet met zekerheid is vast te stellen dat de afvalstoffen in overeenstemming zijn met de definitie van inerte afvalstoffen van artikel 1.1.2 « Definities afvalstoffenverwerking » en de criteria van § 4 of dat de afvalstoffen niet zijn vervuild, moeten tests plaatsvinden. Daarbij moeten de methoden, vermeld in punt C, worden gebruikt.
EURAL-code | Beschrijving | Restricties
1011 03 | Vezelmateriaal op basis van afvalglas | Alleen zonder organische bindmiddelen
1501 07 | Glasverpakking
1701 01 | Beton | Alleen geselecteerd bouw- en sloopafval (*)
1701 02 | Bakstenen | Alleen geselecteerd bouw- en sloopafval (*)
1701 03 | Tegels en keramiek | Alleen geselecteerd bouw- en sloopafval (*)
1701 07 | Mengsels van beton, bakstenen, tegels en keramiek | Alleen geselecteerd bouw- en sloopafval (*)
1702 02 | Glas
1705 04 | Grond en stenen | Uitgezonderd teelaarde, turf; uitgezonderd grond en stenen afkomstig van vervuilde locaties
1912 05 | Glas
2001 02 | Glas | Alleen gescheiden ingezameld glas
2002 02 | Grond en stenen | Alleen afkomstig van tuin- en parkafval; teelaarde en turf uitgezonderd
(*) Geselecteerd bouw- en sloopafval : met lage concentraties van andere typen materialen (zoals metalen, kunststof, organische stoffen, hout of rubber). De oorsprong van het afval moet bekend zijn.
o Geen bouw- en sloopafval afkomstig van gebouwen vervuild met anorganische of organische gevaarlijke stoffen, bijvoorbeeld vanwege productieprocessen in het gebouw, bodemvervuiling of opslag en gebruik van pesticiden of andere gevaarlijke stoffen, tenzij duidelijk is aangetoond dat het gesloopte gebouw niet ernstig was vervuild.
o Geen bouw- en sloopafval afkomstig van gebouwen die zijn behandeld, bedekt of beschilderd met materialen die aanzienlijke hoeveelheden gevaarlijke stoffen bevatten.
Afvalstoffen die niet in deze lijst voorkomen, moeten aan de tests worden onderworpen die zijn vastgesteld in bijlage 5.2.4.1 om te bepalen of ze voldoen aan de criteria voor afvalstoffen die aanvaardbaar zijn op stortplaatsen van categorie 3 zoals bepaald onder § 4.
```

### flemish-vlarem-ii-1995 p-087a5c49bf6c490f8ed15054 (cited by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
ART. 5.2.4.1.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-9753cbc97ed504100d239091 (cited by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
§ 1. De volgende afvalstoffen mogen niet op een stortplaats worden aanvaard :
1° afvalstoffen waarvoor krachtens het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten een stortverbod geldt;
2° vloeibare afvalstoffen of afvalstoffen met onvoldoende draagkracht, uitgezonderd :
a) hydraulisch getransporteerde afvalstoffen die gestort worden in functie van de ontwatering ervan, in een daartoe ingericht en vergund ontwateringsbekken al dan niet deel uitmakend van de stortplaats;
b) afvalstoffen in brij- of pasteuze vorm afkomstig van de fysico-chemische immobilisatiebehandeling van afvalstoffen met het oog op de uitharding voor zover die afvalstoffen uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten en mits naleving van de daartoe in de vergunning gestelde bijzondere voorwaarden;
3° afvalstoffen die onder de op de stortplaats heersende omstandigheden ontplofbaar, corrosief, oxiderend, licht ontvlambaar of ontvlambaar zijn, zoals omschreven in [het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
4° afvalstoffen die meer dan 0,1% acuut toxische organische stoffen van gevarencategorie 1 en 2 volgens de CLP-verordening bevatten, uitgedrukt op de watervrije afvalstof;
5° ...;
6° afvalstoffen waarvan het percolaat, rekeninghoudend met mogelijke interacties met het percolaat van andere gestorte afvalstoffen, de afsluitlaag of de percolaatdrainage zou kunnen aantasten of de goede werking ervan zou kunnen schaden;
7° ziekenhuisafval en andere klinische afvalstoffen, afkomstig van medische of diergeneeskundige instellingen, die infectueus zijn zoals omschreven in Richtlijn 91/689/EEG (eigenschap H9 van bijlage III), en afvalstoffen behorende tot categorie 14 (bijlage I, deel A) van die Richtlijn;
8° gebruikte banden; deze verbodsbepaling geldt niet voor fietsbanden en banden met een buitendiameter van meer dan 1.400 mm;
9° alle andere soorten afvalstoffen die niet voldoen aan de geldende aanvaardingscriteria; het is verboden afvalstoffen te verdunnen of te vermengen uitsluitend om aan de aanvaardingscriteria te voldoen.
```

### flemish-vlarem-ii-1995 p-a3ec13d5761da9cdb814c9cf (context by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
§2. Met behoud van toepassing van de bepalingen van de verordening (EG) nr. 1102/2008 van het Europees Parlement en de Raad van 22 oktober 2008 inzake het verbod op de uitvoer van metallisch kwik en andere kwikverbindingen en - mengsels en de veilige opslag van metallisch kwik kunnen afvalstoffen die, uitgedrukt op de watervrije afvalstof:
1° ...
2° giftige anorganische stoffen bevatten in concentraties groter dan de drempelwaarde waarbij aan mengsels ervan de gevarenklassen en categorieën acute toxiciteit, categorie 1, 2 of 3, specifieke doelorgaantoxiciteit na eenmalige blootstelling categorie 1 of specifieke doelorgaantoxiciteit bij herhaalde blootstelling categorie 1 op basis van de toxicologische eigenschappen van de stoffen (met gevaarsaanduiding H300, H301, H310, H311, H330, H331, H370, of H372) wordt gegeven (verordening 1272/2008 van 16 december 2008), slechts gestort worden met naleving van de volgende voorwaarden:
a) om de risico’s voor mens en milieu tot een strikt minimum te beperken en om aan de geldende aanvaardingscriteria te voldoen, kan het noodzakelijk zijn om de afvalstoffen voor te behandelen zodat de aanwezige giftige verbindingen zo goed mogelijk worden omgelegd naar minder giftige verbindingen, waarbij evenwel de verkregen chemische vorm van het giftig metaal minder uitloogbaar moet zijn;
b) de afvalstoffen worden in zoutcelcondities op een categorie 1-stortplaats gestort, zodat in alle opzichten een nulemissie wordt bereikt. Daaronder wordt verstaan dat de afvalstoffen fysisch worden ingekapseld. Er mag meer bepaald geen enkele emissie optreden door manipulatie van de afvalstoffen, door percolaat of door verspreiding van stof of dergelijke.
```

### flemish-vlarem-ii-1995 p-116121ae4662497dbbb3479e (context by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
§ 5. Bij verbranding of meeverbranding van niet-verontreinigd behandeld houtafval geldt bovendien :
1°...;
2° de toezichthouder wordt vooraf op de hoogte gebracht van de datum en de uitvoerder van de periodieke metingen; indien voor kleine en middelgrote stookinstallaties de meting niet kan uitgevoerd worden op het doorgegeven tijdstip, brengt de exploitant de toezichthouder hiervan uiterlijk 24 uren op voorhand op de hoogte;
3° ...;
4° alle meet- en analyseresultaten worden ter inzage gehouden van de toezichthouder. De exploitant registreert, verwerkt en presenteert die resultaten daarbij op zodanige wijze dat de toezichthouder kan nagaan of de vastgestelde voorwaarden en emissiegrenswaarden worden nageleefd;
5° de installatie voldoet aan de emissiegrenswaarden, vermeld in paragraaf 2, als de resultaten van alle meetcycli, na verrekening van de nauwkeurigheid vermeld in artikel 4.4.4.2, § 5, de emissiegrenswaarden niet overschrijden.
```

### flemish-vlarem-ii-1995 p-7c617678c03d143378034239 (context by lk-4685d3e2-6614-409c-b846-b42079a864c8, lk-8063039a-f2ca-4cc2-886b-a0a4a5c5e3d1)

```text
§ 4. De grenswaarden voor afvalstoffen die aanvaardbaar zijn op stortplaatsen voor inerte afvalstoffen zijn vastgesteld als volgt :
1° Grenswaarden voor uitloging
De volgende grenswaarden voor uitloging zijn van toepassing op afval dat aanvaardbaar is op stortplaatsen voor inerte afvalstoffen, berekend bij een verhouding vloeistof/vaste stof (L/S) van 10 l/kg voor totale afgifte.
Componenten | L/S = 10 l/kg
| Mg/kg droge stof
As | 0,5
Ba | 20
Cd | 0,04
Crtotaal | 0,5
Cu | 2
Hg | 0,01
Mo | 0,5
Ni | 0,4
Pb | 0,5
Sb | 0,06
Se | 0,1
Zn | 4
Chloride | 800
Fluoride | 10
Sulfaat | 1000 (*)
```

### flemish-vlarem-ii-1995 p-a6e75c48388c77d26a7cede4 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a003)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-73511c0151f7843b3dcfd0b1 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a003)

```text
ART. 5.29.0.10. (vanaf 2012-03-31)
Gebruik van hexachloorethaan
Het gebruik van hexachloorethaan (HCE) is verboden bij de productie of de behandeling van non-ferrometalen.
```

### flemish-vlarem-ii-1995 p-5ab25b265ec9f7e7ffe9d0f5 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a003)

```text
ART. 5.30.0.8. (vanaf 2012-03-31)
Overeenkomstig het koninklijk besluit van 23 oktober 2001 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten (asbest) is het gebruik en de productie van asbesthoudende materialen verboden.
```

### flemish-vlarem-ii-1995 p-167dd16973c32b1952423b53 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a003)

```text
ART. 5.29.0.1. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-6f775a7b1c80c98cd68b276e (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a003)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subru-briek 20.2 en rubriek 29 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f310dbebf20a37d195126ee6 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a003)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-d8f95aa09bd87634dd5c3548 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a003)

```text
ART. 5.20.2.5. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-50ff4804ab6b4750bdcecfb1 (cited by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.30.0.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8dc654b5a70d1805a3779db4 (cited by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ffc6fab444f0ddab28846390 (cited by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:
1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
3° beton- en mortelmolens.
```

### flemish-vlarem-ii-1995 p-b9242c87a8c046d2b1ec924e (context by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.30.2.6. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is het verwerken van nieuw natuurasfalt Trinidad verboden.
```

### flemish-vlarem-ii-1995 p-e95beb59973f6733e14dbc90 (context by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.29.0.11. (vanaf 2017-02-23)
Het gebruik van de complexvormers EDTA (ethyleendiaminetetra-azijnzuur) en NTA (nitrilotriazijnzuur) bij het reinigen, ontvetten, beitsen in galvanobehandelingen en in stroomloze koper- en nikkelbaden is verboden, tenzij het uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt toegelaten.
```

### flemish-vlarem-ii-1995 p-9458720d0cad6ab57a354a06 (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 4. Indien het de opslag betreft van stuivende stoffen in gesloten systemen behorende bij een GPBV-installatie, zijnde een inrichting die in de 4de kolom van de indelingslijst met het symbool X is gekenmerkt, moet ter beperking van de stofemissies :
1° een stofverwijderingsinstallatie worden gebruikt;
2° de emissie van stof van deze stofverwijderingsinstallatie lager zijn dan 10 mg/Nm3.
Deze bepalingen gelden tot 1 juli 2017.
```

### flemish-vlarem-ii-1995 p-2e0c265e7a6e6d00055b3dd8 (cited by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 5. Cementsilo's worden uitgerust met een onderdrukbeveiliging, een overvulbeveiliging en zelfreinigende stoffilters.
BIJLAGE 1.2.2bis. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-1926c7e0198216170ba35b08 (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 2.5.1.1. (vanaf 2014-10-04 tot 2026-12-10)
```

### flemish-vlarem-ii-1995 p-4db4b968761c3ecc9a2c7450 (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.20.3.10. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-22c71710b1590a91edb1af78 (cited by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.30.0.4. (vanaf 2014-10-02)
```

### flemish-vlarem-ii-1995 p-f778aea22d1344ca81badd64 (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 1. ...
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-72421ae1-a63c-40fc-b209-556a8c40c597, lk-9bbb5a8f-4814-4e66-9b44-b8d7db2f9cb6, lk-b8e9c03e-7752-4f5a-a9bd-d3735e93268e)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-72421ae1-a63c-40fc-b209-556a8c40c597, lk-9bbb5a8f-4814-4e66-9b44-b8d7db2f9cb6, lk-b8e9c03e-7752-4f5a-a9bd-d3735e93268e)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (cited by lk-72421ae1-a63c-40fc-b209-556a8c40c597, lk-9bbb5a8f-4814-4e66-9b44-b8d7db2f9cb6, lk-b8e9c03e-7752-4f5a-a9bd-d3735e93268e)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-29bcdbf5c41399bc0d098737 (context by lk-72421ae1-a63c-40fc-b209-556a8c40c597, lk-9bbb5a8f-4814-4e66-9b44-b8d7db2f9cb6, lk-b8e9c03e-7752-4f5a-a9bd-d3735e93268e)

```text
§1. Elke bemaling wordt gedimensioneerd en geëxploiteerd volgens een code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-21a8abe9eb453e638317e326 (context by lk-72421ae1-a63c-40fc-b209-556a8c40c597)

```text
§2. Een bemalingspomp mag alleen geplaatst worden door een boorbedrijf dat erkend is volgens het VLAREL van 19 november 2010 voor de discipline, vermeld in artikel 6, 7°, a), 1), van het voormelde besluit. Uiterlijk de derde werkdag nadat een bemalingspomp is geplaatst, bezorgt het erkende boorbedrijf van elke debietmeter die bedoeld is voor de registratie van het opgepompte en weer in de ondergrond gebrachte debiet, de volgende informatie via een webapplicatie van de Databank Ondergrond Vlaanderen:
1° het merk en serienummer;
2° het tijdstip van de plaatsing en de tellerstand op het moment van de plaatsing.
Bij het ontmantelen van de bemalingsinstallatie bezorgt het erkende boorbedrijf uiterlijk de derde werkdag na de ontmanteling het tijdstip van de ontmanteling en de tellerstand op het moment van de ontmanteling via een webapplicatie van de Databank Ondergrond Vlaanderen.
Als debietmeters worden verplaatst of toegevoegd, gelden de bepalingen van artikel 5.53.3.3, §6.
Het eerste en tweede lid van deze paragraaf zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-c173523186ba029dda012685 (cited by lk-72421ae1-a63c-40fc-b209-556a8c40c597, lk-b8e9c03e-7752-4f5a-a9bd-d3735e93268e)

```text
§3. Met behoud van de toepassing van artikel 5.53.3.3, §8, wordt de tellerstand van elke debietmeter op de eerste vijf werkdagen na de opstart en vervolgens wekelijks geregistreerd. Bij die registratie wordt ook de goede werking van de debietmeter gecontroleerd.
In afwijking van artikel 5.53.3.3, §8, hoeft geen tellerstand genoteerd te worden op de laatste dag van het jaar als de bemaling al is stopgezet en de tellerstand met toepassing van paragraaf 2 is doorgegeven via de webapplicatie van de Databank Ondergrond Vlaanderen.
Het eerste lid van deze paragraaf is niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-f2e874fb866d40ee2110e24b (cited by lk-72421ae1-a63c-40fc-b209-556a8c40c597, lk-9bbb5a8f-4814-4e66-9b44-b8d7db2f9cb6, lk-b8e9c03e-7752-4f5a-a9bd-d3735e93268e)

```text
§4. Er wordt per bemaling minimaal één peilput geplaatst met een filter in de watervoerende laag waarin de verlaging beoogd wordt. Die peilput wordt op een zodanige locatie geplaatst dat de peilput representatief is voor het opvolgen van de gewenste grondwaterpeilverlaging en gebruikt kan worden voor de sturing, vermeld in paragraaf 5. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt bij bouwputten met een omtrek van meer dan 150 meter één bijkomende peilput geplaatst per bijkomende begonnen schijf van 150 meter. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt bij lijnbemalingen minimaal één peilput per 400 meter traject geplaatst.
Deze paragraaf is niet van toepassing als het bemalingswater gravitair afwatert naar een verzamelput en het bemalingswater vanuit de verzamelput verpompt wordt.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van het eerste lid vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995 p-4159ba1181a172f86de7bf39 (cited by lk-9bbb5a8f-4814-4e66-9b44-b8d7db2f9cb6, lk-b8e9c03e-7752-4f5a-a9bd-d3735e93268e)

```text
§5. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan nodig is om de noodzakelijke verlaging van het grondwaterpeil te bereiken.
Er wordt gestuurd op het grondwaterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten.
Bij retourbemalingen mag het technisch minimaal noodzakelijke debiet voor de werking van de retour opgepompt worden.
Om vorstschade te vermijden, mag het hiervoor technisch noodzakelijke minimale debiet verpompt worden.
De noodzakelijke verlaging wordt per bouwfase bepaald en de regeling van de peilsturing wordt bijgesteld naargelang van de vordering van de bouwwerken.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (context by lk-9bbb5a8f-4814-4e66-9b44-b8d7db2f9cb6)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
ART. 5.6.1.1.10. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:
1° de nodige maatregelen worden getroffen om het morsen van brandbare vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang, die dient voor het bevoorraden, wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen;
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die is geplaatst voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om te voldoen aan deze bepaling;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig en bestand tegen de vloeistoffen die er verladen worden. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is die zone rond de vul- en lospunten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, met name over de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
7° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk;
Het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
```

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-9c9bd04ff698539b79e9b087 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
ART. 5.6.1.1.11. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f246dbecdaaa85efcb04bbb9 (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing.
Het algemeen onderzoek als vermeld in artikel 5.6.1.2.8, §2 wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.2.8. en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-f9634dd5049db60a734833dd (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2.
```

### flemish-vlarem-ii-1995 p-2cf67269a1f3f87ae385c2d6 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§3. Voor houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesusteem.
Het lekdetectiesysteem is evenmin verplicht voor houders, vermeld in paragraaf 1, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-05f5d7c050d8ee6026d81f8c (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-a611b130a66a7e094d9c46a2 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.6.1.2.11, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-1b0bd9ce08a897a0098c7b03 (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a, lk-7e57dee8-5980-4eb0-ad9e-92f65db96f46)

```text
ART. 5.6.1.3.18. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-0f953bc9c6a25f629f47bff2 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn, zoals vermeld in artikel 5.6.1.3.17, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging en de klasse.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Brandbare vloeistoffen | 3 | 1 augustus 1998 | 1 augustus 2000
In afwachting van dit algemeen onderzoek mogen de houders in werking worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek overeenkomstig artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.6.1.2.8 en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-5d2ef5fe76f7d45d0855075e (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-e1961126c2102ffaadb4764c (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-14bb781225c6837ce1709d66 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-7c562769709e03d36e1ee5c1 (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a, lk-7e57dee8-5980-4eb0-ad9e-92f65db96f46)

```text
§8. De producten mogen niet buiten de opslagruimte, die daartoe bestemd is, worden opgeslagen. De verplaatsbare lege gecontamineerde recipiënten die gevaarlijke producten hebben bevat, worden opgeslagen op een plaats, die hiervoor voorbehouden is en die duidelijk is aangegeven.
```

### flemish-vlarem-ii-1995 p-c010b21e46f8964f1d336461 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§2. ...
```

### flemish-vlarem-ii-1995 p-4618df812c03922a2eee3461 (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
ART. 5.6.1.3.17. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-510ca9060287ff28d3f6c841 (context by lk-7e57dee8-5980-4eb0-ad9e-92f65db96f46)

```text
§7. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden of veiligheidsschermen, vermeld in bijlage 5.6.1, is het verboden enige fabricatie- of andere behandelingsoperatie uit te voeren die geen betrekking heeft op de opslag en overslag van de producten.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (cited by lk-7e57dee8-5980-4eb0-ad9e-92f65db96f46)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-7e57dee8-5980-4eb0-ad9e-92f65db96f46)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-7e57dee8-5980-4eb0-ad9e-92f65db96f46)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-7e57dee8-5980-4eb0-ad9e-92f65db96f46)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-7e57dee8-5980-4eb0-ad9e-92f65db96f46)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-7e57dee8-5980-4eb0-ad9e-92f65db96f46)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-7e57dee8-5980-4eb0-ad9e-92f65db96f46)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-8a40a1b7bbd188ce192e4be8 (context by lk-7e57dee8-5980-4eb0-ad9e-92f65db96f46)

```text
§2. De niet-toegankelijke leidingen worden aangelegd in een met fijnkorrelig inert materiaal aangevulde greppel. Deze greppel is vloeistofdicht en helt af naar een vloeistofdichte opvangput.
Dit systeem mag vervangen worden door een alternatief systeem dat naar voorkoming van bodem- of grondwaterverontreiniging dezelfde waarborgen biedt als dit systeem. Het alternatief systeem dient te worden aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige. Dit attest wordt ter inzage gehouden van de toezichthouder. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-14ba36fcaf5dffc883f50f19 (cited by lk-7e57dee8-5980-4eb0-ad9e-92f65db96f46)

```text
ART. 5.6.1.1.4. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-de7c8eefa9398b2695673cf0 (context by lk-7e57dee8-5980-4eb0-ad9e-92f65db96f46)

```text
§1. Met behoud van de toepassing van verdere bepalingen, worden de nodige voorzorgsmaatregelen getroffen om te vermijden dat producten met elkaar in contact komen waarbij:
1° gevaarlijke chemische reacties kunnen plaatsvinden;
2° producten met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
3° producten samen ontploffingen of branden kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-54a5bd2554a78bdd0e7f0b1c (context by lk-7e57dee8-5980-4eb0-ad9e-92f65db96f46)

```text
§ 2. De lokalen worden alleen verwarmd door middel van toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om elk brand- en ontploffingsgevaar te voorkomen. In de lokalen geldt een rookverbod en worden geen werken verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat daarvoor de nodige voorzorgsmaatregelen zijn getroffen. Het rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen in de lokalen aangeplakt.
```

