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
  "seconds": 12.8,
  "detail": "run by the remote factory executor at 1ec9fdbba2a5ae237387323888a43b71e28b42e8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 1ec9fdbba2a5ae237387323888a43b71e28b42e8"
 }
]
```

## lk-075ee496-ef2d-46b4-a6cf-8c6130125402

- inputSha256: `4fbc4702b7f42bf8d4fc268f00d19e1e03131df80b8e6402004e4812fe78372f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-83e08858f98daa37d500e100 (context), flemish-vlarem-ii-1995/p-375bf48a47d8423da93e5437 (cited), flemish-vlarem-ii-1995/p-1ca963a84c7bc9fb9dbc9d02 (cited), flemish-vlarem-ii-1995/p-ff1b6d6de8f38aedbeed046c (context), flemish-vlarem-ii-1995/p-f325ab9a0420e92926d68045 (cited), flemish-vlarem-ii-1995/p-dda17933196615c0874f8859 (context), flemish-vlarem-ii-1995/p-3bb42b0e213471dd661c5486 (context), flemish-vlarem-ii-1995/p-b1247c6feb969ab80e2f4e4b (context), flemish-vlarem-ii-1995/p-324cd789d45b6f698ef64d1a (cited), flemish-vlarem-ii-1995/p-a524a4fb5ada49b4727ecf03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-075ee496-ef2d-46b4-a6cf-8c6130125402","kind":"obligation","title":"VLAREM II art. 5.32.8.2.1.2 (version from 1 October 2019, classified swimming pools, therapy baths and natural swimming pools, rubric 32.8): § 1: the walls have a grab rail or rope from 1.35 m depth","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-375bf48a47d8423da93e5437","versionStart":"2019-10-01","quote":"ART 5.32.8.2.1.2. (vanaf 2019-10-01)\nHet bad"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f325ab9a0420e92926d68045","quote":"[Onderafdeling 5.32.8.2.1. Zwembaden, therapiebaden en natuurlijke zwembaden (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]"},{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ca963a84c7bc9fb9dbc9d02","versionStart":"2019-10-01","quote":"§ 1. De wanden zijn vanaf 1,35 meter diep voorzien van een grijprand of touw."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ca963a84c7bc9fb9dbc9d02","versionStart":"2019-10-01","quote":"Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën."}],"actor":{"text":"Operator of a classified swimming pool, therapy bath or natural swimming pool (rubric 32.8); the article is worded in the passive and names no addressee.","evidenceIds":["e11","e7"]},"action":{"text":"Provides the basin walls with a grab rail or rope from a water depth of 1.35 m.","evidenceIds":["e1"]},"conditions":[{"text":"Subsection 5.32.8.2.1 covers swimming pools, therapy baths and natural swimming pools; section 5.32.8 applies to installations in rubric 32.8, except baths of hotels or apartment buildings not open to the public (art. 5.32.8.1.1, version from 9 March 2024), which must still meet the section's provisions on the water treatment system, the water quality requirements and the storage of chemicals.","evidenceIds":["e12","e7","e8"]}],"timing":[{"text":"For indoor swimming pools and therapy baths first permitted before 1 October 2019 the article applies from 1 October 2022; that date has passed.","evidenceIds":["e13"]}],"quantities":[{"text":"From 1.35 m depth.","evidenceIds":["e1"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","Read in the Codex copy of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.32.8.2.1.2 in its version from 1 October 2019 and art. 5.32.8.1.1 in its version from 9 March 2024. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passages p-7eb144a37f7e7545035c20ee and p-b09df2fa23cdb08b9185d02c) lists them only as '(01/10/2019 - ...)' and '(09/03/2024 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text, the classification rubric and any permit-specific conditions were not checked.","Register entry: the environmental permit conditions of a classified installation (REG-21d350fa). The rules bind the operator; a contractor who builds or renovates such a pool is bound only through the operator's order.","LR5 improvement 2026-12-23: split from the compound record lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states § 1 (grab rail or rope from 1.35 m depth). Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d","evidenceIds":["e1"],"note":"Atomic successor: art. 5.32.8.2.1.2, § 1 (grab rail or rope from 1.35 m depth)."}]}
```

## lk-19189dfb-c7fd-4f1e-a975-84746416710a

- inputSha256: `03d3203e2559aa7d9796f9c7a0aef221fd05e92d166093ff5fa092133c2733bc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-83e08858f98daa37d500e100 (context), flemish-vlarem-ii-1995/p-375bf48a47d8423da93e5437 (cited), flemish-vlarem-ii-1995/p-1ca963a84c7bc9fb9dbc9d02 (cited), flemish-vlarem-ii-1995/p-ff1b6d6de8f38aedbeed046c (context), flemish-vlarem-ii-1995/p-f325ab9a0420e92926d68045 (cited), flemish-vlarem-ii-1995/p-dda17933196615c0874f8859 (context), flemish-vlarem-ii-1995/p-3bb42b0e213471dd661c5486 (cited), flemish-vlarem-ii-1995/p-7c7852cc8c59ebee2e49227c (context), flemish-vlarem-ii-1995/p-b1247c6feb969ab80e2f4e4b (context), flemish-vlarem-ii-1995/p-324cd789d45b6f698ef64d1a (cited), flemish-vlarem-ii-1995/p-a524a4fb5ada49b4727ecf03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19189dfb-c7fd-4f1e-a975-84746416710a","kind":"obligation","title":"VLAREM II art. 5.32.8.2.1.2 (version from 1 October 2019, classified swimming pools, therapy baths and natural swimming pools, rubric 32.8): § 2: the bottom of the bath is slip-resistant in its shallow part at least to a depth of 1.35 m","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-375bf48a47d8423da93e5437","versionStart":"2019-10-01","quote":"ART 5.32.8.2.1.2. (vanaf 2019-10-01)\nHet bad"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f325ab9a0420e92926d68045","quote":"[Onderafdeling 5.32.8.2.1. Zwembaden, therapiebaden en natuurlijke zwembaden (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]"},{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3bb42b0e213471dd661c5486","versionStart":"2019-10-01","quote":"§ 2. De bodem van het bad is in zijn ondiepe gedeelte ten minste tot op een diepte van 1,35 meter slipwerend."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ca963a84c7bc9fb9dbc9d02","versionStart":"2019-10-01","quote":"Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën."}],"actor":{"text":"Operator of a classified swimming pool, therapy bath or natural swimming pool (rubric 32.8); the article is worded in the passive and names no addressee.","evidenceIds":["e11","e7"]},"action":{"text":"Makes the bottom of the bath slip-resistant in its shallow part, at least to a depth of 1.35 m.","evidenceIds":["e1"]},"conditions":[{"text":"Subsection 5.32.8.2.1 covers swimming pools, therapy baths and natural swimming pools; section 5.32.8 applies to installations in rubric 32.8, except baths of hotels or apartment buildings not open to the public (art. 5.32.8.1.1, version from 9 March 2024), which must still meet the section's provisions on the water treatment system, the water quality requirements and the storage of chemicals.","evidenceIds":["e12","e7","e8"]}],"timing":[{"text":"For indoor swimming pools and therapy baths first permitted before 1 October 2019 the article applies from 1 October 2022; that date has passed.","evidenceIds":["e13"]}],"quantities":[{"text":"Slip-resistant at least to a depth of 1.35 m.","evidenceIds":["e1"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","Read in the Codex copy of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.32.8.2.1.2 in its version from 1 October 2019 and art. 5.32.8.1.1 in its version from 9 March 2024. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passages p-7eb144a37f7e7545035c20ee and p-b09df2fa23cdb08b9185d02c) lists them only as '(01/10/2019 - ...)' and '(09/03/2024 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text, the classification rubric and any permit-specific conditions were not checked.","Register entry: the environmental permit conditions of a classified installation (REG-21d350fa). The rules bind the operator; a contractor who builds or renovates such a pool is bound only through the operator's order.","LR5 improvement 2026-12-23: split from the compound record lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states § 2 (slip-resistant bottom in the shallow part to at least 1.35 m). Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d","evidenceIds":["e1"],"note":"Atomic successor: art. 5.32.8.2.1.2, § 2 (slip-resistant bottom in the shallow part to at least 1.35 m)."}]}
```

## lk-276e879f-643a-4627-91b3-ce215a5e31bc

- inputSha256: `5ab07fc8ffe48e2edc55cda718c1f48de078220b141f413fdf264ceca8b01e61`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-276e879f-643a-4627-91b3-ce215a5e31bc","kind":"obligation","title":"VLAREM II annex 5.17.7, points 3.2.2 and 3.4 (installation of hydrocarbon separators, version from 1 January 2025): without prejudice to art. 4.2.3bis and to points 52 or 53 of annex 5.3.2, a hydrocarbon separator is installed according to the producer's installation instructions; the underground pipework carrying water potentially polluted with dangerous liquids meets the decree, the installation is built so that the internal inspections required by the standards can be carried out, a sampling and control point allows an effluent sample at any time, and the separator has an alarm system; separators comply by 1 January 2028","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Naast een correcte nominale afmeting is ook een correcte installatie van het grootste belang. De installatievoorschriften van de producent worden gerespecteerd.\nBij de installatie wordt ook rekening gehouden met het volgende:\n1° het ondergrondse leidingwerk waardoor water loopt dat potentieel vervuild is met gevaarlijke vloeistoffen, voldoet aan de eisen van dit besluit;\n2° aangezien KWS-afscheiders veelal enkelwandig zijn, worden ze conform de geldende normering binnen de daarin vastgelegde termijnen inwendig onderzocht op lekdichtheid en goede werking van de onderdelen. De installatie is zo geconstrueerd dat die onderzoeken uitgevoerd kunnen worden;\n3° er wordt in een afname-/controlepunt voorzien waar op elk moment een monster van het effluent genomen kan worden;\n4° KWS-afscheiders zijn uitgerust met een alarmsysteem."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage."}],"actor":{"text":"Operator of a tank installation whose liquid-tight areas drain through a hydrocarbon separator; this point is worded in the passive and names no addressee.","evidenceIds":["e6"]},"action":{"text":"Has the separator installed according to the producer's instructions, with compliant underground pipework, inspectable construction, a sampling point and an alarm system.","evidenceIds":["e6"]},"conditions":[{"text":"Underground pipework carrying water potentially polluted with dangerous liquids meets the requirements of the decree; since separators are mostly single-walled, they are internally examined for tightness and proper working of their components under the applicable standards within the periods set there, and the installation is built so that these examinations can be carried out.","evidenceIds":["e6"]},{"text":"A sampling and control point is provided where an effluent sample can be taken at any time, and the separator is equipped with an alarm system.","evidenceIds":["e6"]}],"exceptions":[{"text":"Without prejudice to art. 4.2.3bis of the decree on the operation and maintenance of a hydrocarbon separator and to points 52 or 53 of annex 5.3.2.","evidenceIds":["e2"]}],"timing":[{"text":"Point 3.4: hydrocarbon separators comply with the provisions of the annex by 1 January 2028 at the latest.","evidenceIds":["e11"]},{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-a146d5cd91d2821e02763952) lists annex 5.17.7 only as '5.17.7. (01/01/2025 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Art. 4.2.3bis (general separator rules) and annex 5.3.2 points 52-53 were not re-read.","LR5 improvement 2026-12-23: split from the compound record lk-bb590064-21a2-48c1-a13f-4500e422c68e, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states the installation requirements (point 3.2.2) with the point 3.4 deadline. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb590064-21a2-48c1-a13f-4500e422c68e","evidenceIds":["e6"],"note":"Atomic successor: installation requirements for the separator (point 3.2.2)."}]}
```

## lk-2a1c7051-0ed6-41c8-864e-382d1aa4ccf6

- inputSha256: `4170bb933073ee22ce11dc0c1cd85a337423e11a199ee077b478ef62852023a5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-83e08858f98daa37d500e100 (context), flemish-vlarem-ii-1995/p-375bf48a47d8423da93e5437 (cited), flemish-vlarem-ii-1995/p-1ca963a84c7bc9fb9dbc9d02 (cited), flemish-vlarem-ii-1995/p-ff1b6d6de8f38aedbeed046c (context), flemish-vlarem-ii-1995/p-f325ab9a0420e92926d68045 (cited), flemish-vlarem-ii-1995/p-dda17933196615c0874f8859 (context), flemish-vlarem-ii-1995/p-7c7852cc8c59ebee2e49227c (context), flemish-vlarem-ii-1995/p-a0ab3a78ce993e442259a040 (cited), flemish-vlarem-ii-1995/p-7abf0e23b10167dd5dc7bc9d (context), flemish-vlarem-ii-1995/p-3bb42b0e213471dd661c5486 (context), flemish-vlarem-ii-1995/p-b1247c6feb969ab80e2f4e4b (context), flemish-vlarem-ii-1995/p-324cd789d45b6f698ef64d1a (cited), flemish-vlarem-ii-1995/p-a524a4fb5ada49b4727ecf03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2a1c7051-0ed6-41c8-864e-382d1aa4ccf6","kind":"obligation","title":"VLAREM II art. 5.32.8.2.1.2 (version from 1 October 2019, classified swimming pools, therapy baths and natural swimming pools, rubric 32.8): § 4, second paragraph: at least 30% of the bath water is recycled via the top outlet","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-375bf48a47d8423da93e5437","versionStart":"2019-10-01","quote":"ART 5.32.8.2.1.2. (vanaf 2019-10-01)\nHet bad"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f325ab9a0420e92926d68045","quote":"[Onderafdeling 5.32.8.2.1. Zwembaden, therapiebaden en natuurlijke zwembaden (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0ab3a78ce993e442259a040","versionStart":"2019-10-01","quote":"Het badwater wordt voor ten minste 30% gerecycleerd via de bovenafvoer."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ca963a84c7bc9fb9dbc9d02","versionStart":"2019-10-01","quote":"Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën."}],"actor":{"text":"Operator of a classified swimming pool, therapy bath or natural swimming pool (rubric 32.8); the article is worded in the passive and names no addressee.","evidenceIds":["e11","e7"]},"action":{"text":"Recycles at least 30% of the bath water via the top outlet.","evidenceIds":["e4"]},"conditions":[{"text":"Subsection 5.32.8.2.1 covers swimming pools, therapy baths and natural swimming pools; section 5.32.8 applies to installations in rubric 32.8, except baths of hotels or apartment buildings not open to the public (art. 5.32.8.1.1, version from 9 March 2024), which must still meet the section's provisions on the water treatment system, the water quality requirements and the storage of chemicals.","evidenceIds":["e12","e7","e8"]}],"timing":[{"text":"For indoor swimming pools and therapy baths first permitted before 1 October 2019 the article applies from 1 October 2022; that date has passed.","evidenceIds":["e13"]}],"quantities":[{"text":"At least 30% via the top outlet.","evidenceIds":["e4"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","Read in the Codex copy of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.32.8.2.1.2 in its version from 1 October 2019 and art. 5.32.8.1.1 in its version from 9 March 2024. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passages p-7eb144a37f7e7545035c20ee and p-b09df2fa23cdb08b9185d02c) lists them only as '(01/10/2019 - ...)' and '(09/03/2024 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text, the classification rubric and any permit-specific conditions were not checked.","Register entry: the environmental permit conditions of a classified installation (REG-21d350fa). The rules bind the operator; a contractor who builds or renovates such a pool is bound only through the operator's order.","LR5 improvement 2026-12-23: split from the compound record lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states § 4, second paragraph (at least 30% recycled via the top outlet). Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d","evidenceIds":["e4"],"note":"Atomic successor: art. 5.32.8.2.1.2, § 4, second paragraph (at least 30% recycled via the top outlet)."}]}
```

## lk-32a050d0-dcfe-44ac-890c-dd3ea4235ab5

- inputSha256: `ca861fb134fd10c6d28dc0f5e9e1bb36937a139de298a701f3d6a4d246b6554b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8c947bf759a4d40ece351b1a (context), flemish-vlarem-ii-1995/p-57f9242f2f2c88889da5e59f (cited), flemish-vlarem-ii-1995/p-6afd0505d69ba0ef67324c24 (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-32a050d0-dcfe-44ac-890c-dd3ea4235ab5","kind":"obligation","title":"VLAREM II art. 6.5.4.1/1 (private heating-oil storage, version from 1 January 2025): the tank is made under a code of good practice of annex 5.17.2; construction control follows annex 5.17.2, and the operator holds the construction-control report for an individually built tank or, for series-built tanks (whose control may be limited to one prototype inspection per model), a declaration of conformity for each tank; art. 6.5.7.1 excludes existing tanks first filled before 1 August 1995 from the chapter's construction and installation rules, while a replacement tank must comply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57f9242f2f2c88889da5e59f","versionStart":"2025-01-01","quote":"ART 6.5.4.1/1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57f9242f2f2c88889da5e59f","versionStart":"2025-01-01","quote":"De houder wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57f9242f2f2c88889da5e59f","versionStart":"2025-01-01","quote":"De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57f9242f2f2c88889da5e59f","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit, rekening houdend met de bepalingen, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"ART. 6.5.7.1. (vanaf 2025-01-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.\nOnverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.\nBij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."}],"actor":{"text":"Operator of a private heating-oil storage installation, who holds the construction-control documents; the manufacturing and control sentences are worded in the passive and do not name who carries them out.","evidenceIds":["e3","e4"]},"action":{"text":"Uses a tank made under a code of good practice of annex 5.17.2 and construction-controlled under that annex, and holds the control report or the declaration of conformity.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The operator holds the construction-control report (individually built tank) or a declaration of conformity per series-built tank.","evidenceIds":["e3","e4"]},{"text":"Construction control of series-built tanks may be limited to one prototype inspection per model, carried out under annex 5.17.2.","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. 6.5.7.1: without prejudice to the chapter's other provisions, its rules on prohibitions and distances and on construction and installation methods do not apply to existing tanks (first filled before 1 August 1995); a replacement tank must meet the chapter's rules except the prohibition and distance rules. Treating this article's rule as a construction rule in that sense is a reading of the text.","evidenceIds":["e10","e11"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), articles in their versions 'vanaf 2025-01-01'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passages p-2017aed61506e6027dc736dd, p-1d30507da1cb9fc087cb820c and p-59d3933244af80437ad06d9b) lists arts. 6.5.4.1/1, 6.5.4.2, 6.5.6.1 and 6.5.7.1 only as '(01/01/2025 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Annex 5.17.2 applies to tanks built from 1 January 2025 (annex point 6, separate proposition).","The use of certified or tested products and parts (art. 6.5.4.2) is stated in lk-8481d8b4-0fcb-40f8-b8d5-7a38a761ef3d.","LR5 improvement 2026-12-23: split from the compound record lk-bd46f66e-0b59-477d-a37f-9db270fe2f26, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states art. 6.5.4.1/1 (tank manufacture and construction control), with the art. 6.5.7.1 rule on existing tanks. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bd46f66e-0b59-477d-a37f-9db270fe2f26","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: art. 6.5.4.1/1 (tank manufacture and construction control)."}]}
```

## lk-48ad296a-d2f6-4506-9564-d8983b3461f5

- inputSha256: `6f5107afa52504be5929f130a3b78520932a3945ca577567b5d363d9354613ce`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-83e08858f98daa37d500e100 (context), flemish-vlarem-ii-1995/p-375bf48a47d8423da93e5437 (cited), flemish-vlarem-ii-1995/p-1ca963a84c7bc9fb9dbc9d02 (cited), flemish-vlarem-ii-1995/p-ff1b6d6de8f38aedbeed046c (context), flemish-vlarem-ii-1995/p-f325ab9a0420e92926d68045 (cited), flemish-vlarem-ii-1995/p-dda17933196615c0874f8859 (context), flemish-vlarem-ii-1995/p-7c7852cc8c59ebee2e49227c (context), flemish-vlarem-ii-1995/p-a0ab3a78ce993e442259a040 (cited), flemish-vlarem-ii-1995/p-7abf0e23b10167dd5dc7bc9d (context), flemish-vlarem-ii-1995/p-3bb42b0e213471dd661c5486 (context), flemish-vlarem-ii-1995/p-b1247c6feb969ab80e2f4e4b (context), flemish-vlarem-ii-1995/p-324cd789d45b6f698ef64d1a (cited), flemish-vlarem-ii-1995/p-a524a4fb5ada49b4727ecf03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48ad296a-d2f6-4506-9564-d8983b3461f5","kind":"obligation","title":"VLAREM II art. 5.32.8.2.1.2 (version from 1 October 2019, classified swimming pools, therapy baths and natural swimming pools, rubric 32.8): § 4, first paragraph: the water inflow and outflow are designed so that there are no dead corners with stagnant water in the bath","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-375bf48a47d8423da93e5437","versionStart":"2019-10-01","quote":"ART 5.32.8.2.1.2. (vanaf 2019-10-01)\nHet bad"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f325ab9a0420e92926d68045","quote":"[Onderafdeling 5.32.8.2.1. Zwembaden, therapiebaden en natuurlijke zwembaden (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0ab3a78ce993e442259a040","versionStart":"2019-10-01","quote":"§ 4. De aan- en afvoer van het water zijn zodanig uitgevoerd dat in het bad geen dode hoeken met stagnerend water aanwezig zijn."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ca963a84c7bc9fb9dbc9d02","versionStart":"2019-10-01","quote":"Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën."}],"actor":{"text":"Operator of a classified swimming pool, therapy bath or natural swimming pool (rubric 32.8); the article is worded in the passive and names no addressee.","evidenceIds":["e11","e7"]},"action":{"text":"Designs the water inflow and outflow so that the bath has no dead corners with stagnant water.","evidenceIds":["e6"]},"conditions":[{"text":"Subsection 5.32.8.2.1 covers swimming pools, therapy baths and natural swimming pools; section 5.32.8 applies to installations in rubric 32.8, except baths of hotels or apartment buildings not open to the public (art. 5.32.8.1.1, version from 9 March 2024), which must still meet the section's provisions on the water treatment system, the water quality requirements and the storage of chemicals.","evidenceIds":["e12","e7","e8"]}],"timing":[{"text":"For indoor swimming pools and therapy baths first permitted before 1 October 2019 the article applies from 1 October 2022; that date has passed.","evidenceIds":["e13"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","Read in the Codex copy of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.32.8.2.1.2 in its version from 1 October 2019 and art. 5.32.8.1.1 in its version from 9 March 2024. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passages p-7eb144a37f7e7545035c20ee and p-b09df2fa23cdb08b9185d02c) lists them only as '(01/10/2019 - ...)' and '(09/03/2024 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text, the classification rubric and any permit-specific conditions were not checked.","Register entry: the environmental permit conditions of a classified installation (REG-21d350fa). The rules bind the operator; a contractor who builds or renovates such a pool is bound only through the operator's order.","LR5 improvement 2026-12-23: split from the compound record lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states § 4, first paragraph (no dead corners). Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d","evidenceIds":["e6"],"note":"Atomic successor: art. 5.32.8.2.1.2, § 4, first paragraph (no dead corners)."}]}
```

## lk-61c469c7-4add-43a6-9ff7-74614e32ea17

- inputSha256: `d5c440e9f50031372d9cfc5bdbd361ab9e3c891deb1aea8c1bc2fdd101207ea8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-04a9d01737665d6610f8ed43 (context), flemish-vlarem-ii-1995/p-e2c17a683d18253824b0bf2e (cited), flemish-vlarem-ii-1995/p-e0e10f44d8d991926264bdb4 (context), flemish-vlarem-ii-1995/p-2d5ecdb1b1193f4e9643fb90 (context), flemish-vlarem-ii-1995/p-1a4c4b4a236960aa177e98a8 (cited), flemish-vlarem-ii-1995/p-bac9655d73b7a06f5f25f927 (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61c469c7-4add-43a6-9ff7-74614e32ea17","kind":"obligation","title":"VLAREM II art. 4.2.1.3 § 4 (version from 1 October 2019): for discharges covered by chapter 4.2, full separation of wastewater and rainwater from roofs and ground surfaces is required at the moment a separated sewer is laid or relaid, unless the environmental permit for the classified installation or activity or the implementation plan provides otherwise; for existing buildings (built before 1 February 2005, the entry into force of the regional rainwater regulation of 1 October 2004, or not subject to that regulation) separation is required only if no pipes must be laid under or through the building","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2c17a683d18253824b0bf2e","versionStart":"2019-10-01","quote":"ART. 4.2.1.3. (vanaf 2019-10-01)"},{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1a4c4b4a236960aa177e98a8","versionStart":"2019-10-01","quote":"§ 4. Een volledige scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, is verplicht op het ogenblik dat een gescheiden riolering wordt aangelegd of heraangelegd, tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in het uitvoeringsplan."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1a4c4b4a236960aa177e98a8","versionStart":"2019-10-01","quote":"Voor bestaande gebouwen is de scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, enkel verplicht indien daarvoor geen leidingen onder of door het gebouw moeten worden aangelegd.\nOnder bestaande gebouwen wordt verstaan: de gebouwen die gebouwd zijn voor de inwerkingtreding van de gewestelijke verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozen van afvalwater en hemelwater van 1 oktober 2004, zijnde 1 februari 2005, of de gebouwen die niet het voorwerp van die verordening uitmaken."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"ART. 4.2.1.1. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.\nZijn opgenomen in deel 6 :\n- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;\n- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."}],"actor":{"text":"Operator of a classified installation or activity whose discharges fall under chapter 4.2 (relevant to contractors who build or adapt drainage for such installations or operate a classified yard).","evidenceIds":["e1","e4"]},"action":{"text":"Separates wastewater and rainwater from roofs and ground surfaces fully when a separated sewer is laid or relaid.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 4.2 applies to the discharge of industrial wastewater, drainage water and cooling water under rubrics 3.4, 3.5, 3.7 and 3.8, of wastewater from treatment installations under rubric 3.6 and of domestic wastewater under rubric 3.2 (art. 4.2.1.1, version from 8 April 2025); the conditions for discharging domestic wastewater from dwellings, and other domestic wastewater of at most 600 m³ a year, are in part 6.","evidenceIds":["e5","e4"]}],"exceptions":[{"text":"The environmental permit or the implementation plan provides otherwise.","evidenceIds":["e1"]},{"text":"Existing buildings: separation only required if no pipes must be laid under or through the building; existing means built before 1 February 2005 (entry into force of the 1 October 2004 regional rainwater regulation) or not subject to that regulation.","evidenceIds":["e2"]}],"timing":[{"text":"Separation becomes required at the moment a separated sewer is laid or relaid.","evidenceIds":["e1"]},{"text":"Article version from 1 October 2019.","evidenceIds":["e6"]}],"limitations":["The regional rainwater regulation (now the 2023 rainwater decree sources in the archive) and municipal rules may impose further requirements; this proposition does not reconcile them.","Archived VLAREM II consolidation (Codex Vlaanderen open data); art. 4.2.1.3 in its version from 1 October 2019 and art. 4.2.1.1 in its version from 8 April 2025. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passages p-6d79123327d32749b345864b and p-7609570718e9591b381b374f) lists them only as '(01/10/2019 - ...)' and '(08/04/2025 - ...)', with no later or future version, so the amendments applying from 11 December 2026 do not reach them in that copy. Force rests on the Codex consolidation; the authentic Belgian Official Gazette text was not read.","The rainwater disposal priority of § 5 is stated in lk-fd96c781-7bc4-477f-a652-a438652404d0.","LR5 improvement 2026-12-23: split from the compound record lk-bd62db85-b202-47f2-be85-d3ba2b67c161, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states § 4 (separation duty, its trigger and its two exceptions). Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bd62db85-b202-47f2-be85-d3ba2b67c161","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 4.2.1.3 § 4 (separation of wastewater and rainwater)."}]}
```

## lk-b380981e-24ca-42cd-a683-95e77faaf170

- inputSha256: `9fc9117c7229ee2c07eef530c2a886dec22efb13d4ae544a44ce39e48839adc3`
- dependencyDigests: `{"lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5": "272ddab096122686430517e4cccf096e6774bd89aeb83664cfd64e760376a3e2"}`
- passages: flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (context), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-38d0ed5c817b306df9cbf997 (cited), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (context), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-f49ea190a66ab053235f03ab (cited), flemish-vlarem-ii-1995/p-435c3cb5be66d57deba089f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b380981e-24ca-42cd-a683-95e77faaf170","kind":"deadline","title":"VLAREM II art. 5.6.1.2.11 § 4 and art. 5.17.4.2.11 § 5 (existing underground tanks, versions from 1 January 2025): without prejudice to special conditions in the environmental permit, existing tanks had to be fitted, by dates depending on location (inside or outside water-catchment areas or protection zones), class and, for dangerous liquids, group, with an overfill warning or overfill protection system meeting annex 5.17.7, a leak-detection system meeting annex 5.17.3 and cathodic protection meeting the section or chapter: between 1 August 1998 and 1 August 2001 for flammable liquids and between 1 August 1998 and 1 January 2005 for dangerous liquids","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38d0ed5c817b306df9cbf997","versionStart":"2025-01-01","quote":"§4. Met behoud van de toepassing van de bijzondere voorwaarden die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:\n1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;\n2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;\n3° een kathodische bescherming die voldoet aan deze afdeling ;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38d0ed5c817b306df9cbf997","versionStart":"2025-01-01","quote":"Brandbare vloeistoffen | 1, 2 | 1 augustus 1998 | 1 augustus 2000\nBrandbare vloeistoffen | 3 | 1 augustus 1999 | 1 augustus 2001"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f49ea190a66ab053235f03ab","versionStart":"2025-01-01","quote":"§5. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:\n1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;\n2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;\n3° een kathodische bescherming die voldoet aan dit hoofdstuk;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f49ea190a66ab053235f03ab","versionStart":"2025-01-01","quote":"Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000\nGevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1998 | 1 augustus 2000\nGevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1999 | 1 augustus 2001\nGevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005"}],"actor":{"text":"The operator of an existing underground tank for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4).","evidenceIds":["e3","e5"]},"action":{"text":"Has the existing tank fitted with overfill warning or protection, leak detection and cathodic protection by the dates in the tables.","evidenceIds":["e3","e5"]},"conditions":[{"text":"Flammable liquids (art. 5.6.1.2.11 § 4): classes 1 and 2 by 1 August 1998 inside and 1 August 2000 outside water-catchment areas or protection zones; class 3 by 1 August 1999 inside and 1 August 2001 outside.","evidenceIds":["e4"]},{"text":"Dangerous liquids (art. 5.17.4.2.11 § 5): group 1 (classes 1-3) and group 2 (classes 1-2) by 1 August 1998 inside and 1 August 2000 outside; group 2 class 3 by 1 August 1999 inside and 1 August 2001 outside; group 3 (classes 1-3) by 1 January 2003 inside and 1 January 2005 outside.","evidenceIds":["e6"]},{"text":"The equipment meets annex 5.17.7 (overfill warning or protection), annex 5.17.3 (leak detection) and the section (art. 5.6.1.2.11) or chapter (art. 5.17.4.2.11) for cathodic protection.","evidenceIds":["e3","e5"]}],"exceptions":[{"text":"Special conditions imposed in the environmental permit continue to apply ('Met behoud van de toepassing van de bijzondere voorwaarden').","evidenceIds":["e3","e5"]}],"timing":[{"text":"By the dates in the tables (1 August 1998 to 1 January 2005); article versions from 1 January 2025.","evidenceIds":["e4","e6","e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.11 and 5.17.4.2.11 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 23 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The rules for existing tanks are split into lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5 (definition), lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a (exemption from distance, prohibition, construction and installation rules, with the replacement rule), lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1 (first general inspection, corrosivity investigation, periodic inspections) and lk-b380981e-24ca-42cd-a683-95e77faaf170 (retrofit of overfill protection, leak detection and cathodic protection); the leak-detection exemptions of art. 5.6.1.2.11 § 5 and art. 5.17.4.2.11 § 6 are in lk-da869569-47a9-4349-a4ba-d0e85838fd20.","Leak detection is not compulsory for certain small existing tanks under art. 5.6.1.2.11 § 5 and art. 5.17.4.2.11 § 6 (stated in lk-da869569-47a9-4349-a4ba-d0e85838fd20, not repeated here). Annexes 5.17.3 and 5.17.7 and the cathodic-protection rules were not read for this record. All dates lie in the past.","For Flie: the office may note which protection systems a tank has; Flie must not decide that a tank complies.","LR5 improvement 2026-12-23: split from the compound record lk-45e3b5d9-db66-4fba-8950-92ca394f8299, which a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) and two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined a definition, an exemption and inspection duties and omitted the corrosivity investigation, the retrofit duties and the replacement rule; this record states the retrofit duty for existing tanks. The parallel provisions of chapter 5.6 and section 5.17.4 are kept together with their differences stated. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-45e3b5d9-db66-4fba-8950-92ca394f8299","evidenceIds":["e3"],"note":"Atomic successor: retrofit of overfill protection, leak detection and cathodic protection on existing tanks."},{"type":"DEPENDS_ON","target":"lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5","evidenceIds":["e3","e5"],"note":"'Bestaande houders' are defined in § 1 (and, for group 3, § 2) of the same articles."}]}
```

## lk-b9f30594-a877-43e6-8e2d-10d16d05c425

- inputSha256: `1077f61f6314e53b672713502d07b0ed50d3fd1e15a50efcec9dee3c8365fbf9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8a613ed7a2e04360c2a3b4c6 (context), flemish-vlarem-ii-1995/p-7c85f0e9aabdb92f84780e21 (cited), flemish-vlarem-ii-1995/p-14c9c3d4410aef86bcd512f1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9f30594-a877-43e6-8e2d-10d16d05c425","kind":"exception","title":"VLAREM II art. 5.17.3.1.3 (version from 1 June 2015; section 5.17.3, stores of dangerous gases): the provisions of that section on the construction of pressure equipment, the leak-tightness test and the safety devices of pressure equipment are deemed to be met for pressure equipment or assemblies with an EC declaration of conformity that also bear the CE marking, unless a user inspectorate drew up the EC declaration; for such equipment the legal provisions on marking and labelling continue to be observed after entry into service","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c85f0e9aabdb92f84780e21","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.3. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c85f0e9aabdb92f84780e21","versionStart":"2015-06-01","quote":"De voorschriften, vermeld in deze afdeling, inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c85f0e9aabdb92f84780e21","versionStart":"2015-06-01","quote":"Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming blijven de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd."}],"actor":{"text":"The operator of a store of dangerous gases under section 5.17.3 with pressure equipment or assemblies.","evidenceIds":["e2"]},"action":{"text":"May rely on the EC declaration of conformity with CE marking as meeting the section's construction, leak-tightness test and safety-device provisions for pressure equipment, and keeps observing the marking and labelling provisions after entry into service.","evidenceIds":["e2","e3"]},"conditions":[{"text":"An EC declaration of conformity is available and the equipment or assembly also bears the CE marking.","evidenceIds":["e2"]},{"text":"The presumption covers only the provisions of section 5.17.3 ('deze afdeling') on construction of pressure equipment, leak-tightness test and safety devices of pressure equipment.","evidenceIds":["e2"]}],"exceptions":[{"text":"Not where a user inspectorate (keuringsdienst van gebruikers) drew up the EC declaration.","evidenceIds":["e2"]}],"timing":[{"text":"Article version from 1 June 2015; the marking and labelling provisions continue to apply after entry into service.","evidenceIds":["e1","e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 9 December 2026, carried over from lk-450cce78): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.16.1.6 (from 4 October 2014) and arts. 5.17.3.1.3 and 5.17.3.1.6 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Chapter 5.16 has its own parallel presumption in art. 5.16.1.3 (version from 1 March 2009, p-f1f4d7ddbbcae6c739923629), stated in lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e; this record does not extend art. 5.17.3.1.3 to chapter 5.16. The current force of art. 5.16.1.3 was not checked.","Whether installation pipes and hoses under art. 5.17.3.1.6 are 'drukapparaten of samenstellen' covered by the presumption is not settled by the text and was not researched; the pressure-equipment legislation behind the EC declaration was not read.","For Flie: a company may store the EC declaration and CE documents of its gas equipment; Flie must not decide that a VLAREM requirement is met.","LR5 improvement 2026-12-23: split from the compound record lk-450cce78-8881-4f92-bc84-d692d004390f, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined several independently amendable requirements of two regimes; this record states the CE presumption of art. 5.17.3.1.3, limited to section 5.17.3. The identically worded rules of art. 5.17.3.1.6 (section 5.17.3) and art. 5.16.1.6 (chapter 5.16) are kept together. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-450cce78-8881-4f92-bc84-d692d004390f","evidenceIds":["e2"],"note":"Atomic successor: art. 5.17.3.1.3 (CE presumption for section 5.17.3)."}]}
```

## lk-bd43e489-d6e6-4588-8c06-c434dd734ab1

- inputSha256: `4f0018119967e32e62abad69f23f89bc3c8d37ea33836c54d78ca26e3b2237ed`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-099eb7ec7d377d3a1f246522 (context), flemish-vlarem-ii-1995/p-243232e6ddf8b41cee082a2c (cited), flemish-vlarem-ii-1995/p-73bf616f1d909c1f1b2e9231 (cited), flemish-vlarem-ii-1995/p-a732b6a0e8dee6ec7d6c2189 (context), flemish-vlarem-ii-1995/p-8a9c05863872fd03c8cd9894 (cited), flemish-vlarem-ii-1995/p-d3888da469f4e3be5b7c1329 (cited), flemish-vlarem-ii-1995/p-e445e7821cb9408b55597320 (context), flemish-vlarem-ii-1995/p-33d30e0258ba99e1d11f7d37 (context), flemish-vlarem-ii-1995/p-72266b342b6e3c5927225b00 (cited), flemish-vlarem-ii-1995/p-2f93e72319af4fe25d235fa4 (cited), flemish-vlarem-ii-1995/p-da13fe2138ddc642a311ed9d (cited), flemish-vlarem-ii-1995/p-97bec8d205a23630325cd0a6 (cited), flemish-vlarem-ii-1995/p-7ab08eeb4a18321553821fce (context), flemish-vlarem-ii-1995/p-b8685eeb55de17fb2d2ed40d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bd43e489-d6e6-4588-8c06-c434dd734ab1","kind":"obligation","title":"VLAREM II art. 5.17.3.1.6 § 1, 3°, and art. 5.16.1.6 § 1, 3° (flexible fixed hydraulic hoses with couplings on gas installations placed after 1 January 2009): hoses are either designed and made to withstand 4 times the maximum working pressure (DN below 65) or 3 times (DN 65 or more), and are then replaced by new ones 'ten minste vijf jaar na indienstneming' (literally 'at least five years after entry into service'; reading this as replacement at the latest after five years is an interpretation not settled by the text), or, only with the approval of an environmental expert in the discipline tanks for gases or dangerous substances who states the pressure and the replacement signal (and the instructions or code used) in the certificate, are designed for a lower pressure with faster replacement or automatic withdrawal after a set number of operating hours, follow the manufacturer's instructions strictly, or follow a code of good practice; for the expanded-gas side of propane and butane stores in fixed unrefrigerated tanks standard NBN D 51-006 replaces these rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-243232e6ddf8b41cee082a2c","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.6. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a9c05863872fd03c8cd9894","versionStart":"2014-10-04","quote":"ART. 5.16.1.6. (vanaf 2014-10-04)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"§1. Voor de installatieleidingen voor gevaarlijke gassen gelden de volgende voorschriften:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3888da469f4e3be5b7c1329","versionStart":"2014-10-04","quote":"§ 1. Voor de installatieleidingen voor samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen gelden de volgende voorschriften :"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-72266b342b6e3c5927225b00","versionStart":"2015-06-01","quote":"§3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en artikel 5.17.3.1.7 echter vervangen door de norm NBN D 51-006 “Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen”."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da13fe2138ddc642a311ed9d","versionStart":"2014-10-04","quote":"§ 3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en de bepalingen van artikel 5.16.1.7 echter vervangen door de norm NBN D 51-006 « Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f93e72319af4fe25d235fa4","versionStart":"2015-06-01","quote":"§4. Paragraaf 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-97bec8d205a23630325cd0a6","versionStart":"2014-10-04","quote":"§ 4. De bepalingen van de paragrafen 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"3° eisen van maximaal toelaatbare druk (PS) en vervangtermijn voor buigbare vaste hydraulische slangen, voorzien van hun koppelingen:\na) ofwel zijn ze zo ontworpen en vervaardigd dat ze kunnen weerstaan aan een druk van:\n1) 4 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) kleiner is dan 65;\n2) 3 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) gelijk is aan of groter is dan 65;\ndergelijke slangen worden ten minste vijf jaar na indienstneming vervangen door nieuwe;\nb) ofwel mogen ze zijn ontworpen en vervaardigd voor een kleinere druk als ze sneller vervangen worden, of als ze na een bepaald aantal draaiuren automatisch buiten dienst gesteld worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;\nc) ofwel mag hieromtrent de gebruiksaanwijzing van de fabrikant strikt gevolgd worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de gebruiksaanwijzing, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;\nd) ofwel mag tenslotte een code van goede praktijk gevolgd worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de code van goede praktijk, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3888da469f4e3be5b7c1329","versionStart":"2014-10-04","quote":"3° eisen van maximaal toelaatbare druk (PS) en vervangtermijn voor buigbare vaste hydraulische slangen, voorzien van hun koppelingen :\na) ofwel dienen ze zo te zijn ontworpen en vervaardigd dat ze kunnen weerstaan aan een druk van :\n1) 4 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) kleiner is dan 65;\n2) 3 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) gelijk is aan of groter is dan 65;\ndergelijke slangen dienen ten minste vijf jaar na indienstneming vervangen door nieuwe;\nb) ofwel mogen ze zijn ontworpen en vervaardigd voor een kleinere druk als ze sneller vervangen worden, of als ze na een bepaald aantal draaiuren automatisch buiten dienst gesteld worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;\nc) ofwel mag hieromtrent de gebruiksaanwijzing van de fabrikant strikt gevolgd wordt; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de gebruiksaanwijzing, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;\nd) ofwel mag tenslotte een code van goede praktijk gevolgd worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de code van goede praktijk, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt."}],"actor":{"text":"The operator of a store of dangerous gases (section 5.17.3) or of an installation under chapter 5.16, for its installation pipes and hoses.","evidenceIds":["e3","e4"]},"action":{"text":"Uses hoses that meet one of the four options of § 1, 3°, and replaces them as that option requires.","evidenceIds":["e9","e10"]},"conditions":[{"text":"Paragraphs 1 to 3 of both articles apply to installations placed after 1 January 2009 (§ 4).","evidenceIds":["e7","e8"]},{"text":"Option a): burst resistance of 4 times the maximum working pressure for DN below 65 and 3 times for DN 65 or more, with replacement by new hoses 'ten minste vijf jaar na indienstneming'.","evidenceIds":["e9","e10"]},{"text":"Options b) to d) (lower design pressure with faster replacement or automatic withdrawal after a set number of operating hours; the manufacturer's instructions strictly followed; a code of good practice) may be used only if the environmental expert in the discipline tanks for gases or dangerous substances approves and states the pressure and the replacement signal, and for c) and d) the instructions or the code, explicitly in the certificate issued.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"For pipelines and hoses for liquefied commercial propane, butane or mixtures at stores of these gases in fixed unrefrigerated tanks, the elements in contact with the expanded gas follow standard NBN D 51-006 instead of these provisions and art. 5.17.3.1.7 or art. 5.16.1.7 (§ 3).","evidenceIds":["e5","e6"]}],"timing":[{"text":"Option a): replacement by new hoses 'ten minste vijf jaar na indienstneming' (literally 'at least five years after entry into service'); whether this sets a maximum service life of five years is an interpretation of the wording and its legal reading is UNKNOWN.","evidenceIds":["e9","e10"]},{"text":"For installations placed after 1 January 2009; article versions from 1 June 2015 (art. 5.17.3.1.6) and 4 October 2014 (art. 5.16.1.6).","evidenceIds":["e7","e8","e1","e2"]}],"quantities":[{"text":"Burst resistance 4 x maximum working pressure for DN < 65 and 3 x for DN ≥ 65.","evidenceIds":["e9","e10"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 9 December 2026, carried over from lk-450cce78): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.16.1.6 (from 4 October 2014) and arts. 5.17.3.1.3 and 5.17.3.1.6 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","The Dutch text says hoses are replaced 'ten minste vijf jaar na indienstneming', literally 'at least five years after entry into service'; reading this as a maximum service life of five years is an interpretation of the wording, not a quote, and was not confirmed by any binding source.","For Flie: a gas installer or a company with its own gas tank could keep the hose installation date and the replacement signal stated in the expert's certificate as reminders; Flie must not decide when a hose must be replaced.","LR5 improvement 2026-12-23: split from the compound record lk-450cce78-8881-4f92-bc84-d692d004390f, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined several independently amendable requirements of two regimes; this record states the hose rating and replacement rule (§ 1, 3°) with its expert-approved alternatives, putting the literal wording first. The identically worded rules of art. 5.17.3.1.6 (section 5.17.3) and art. 5.16.1.6 (chapter 5.16) are kept together. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-450cce78-8881-4f92-bc84-d692d004390f","evidenceIds":["e9"],"note":"Atomic successor: § 1, 3° (hose rating and replacement)."}]}
```

## lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5

- inputSha256: `272ddab096122686430517e4cccf096e6774bd89aeb83664cfd64e760376a3e2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (cited), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (cited), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (context), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (cited), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5","kind":"definition","title":"VLAREM II arts. 5.6.1.2.11 § 1 and 5.17.4.2.11 §§ 1-2 (underground tanks, versions from 1 January 2025): existing tanks for flammable liquids and for dangerous liquids of groups 1 and 2 are tanks whose operation was permitted on 1 January 1993 or whose permit renewal application was then being handled by the competent authority, tanks already in use on 1 September 1991 that were not classified as a dangerous, unhealthy or nuisance installation under title I of the ARAB, and tanks notified before 1 July 1993 under title I of VLAREM; by derogation, gas-oil or fuel-oil tanks under rubric 17.3.2.1.1, 1°, a) first filled before 1 August 1995 are also existing tanks; existing tanks for dangerous liquids of group 3 are tanks whose operation was permitted on 1 May 1999 or whose permit renewal application was then being handled; all remain existing tanks on renewal of the environmental permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.\nDeze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.\nDeze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8de4c898266316b00a8a4a4b","versionStart":"2025-01-01","quote":"§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid.\nDeze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."}],"actor":{"text":"The operator of an underground tank for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4).","evidenceIds":["e3","e4"]},"action":{"text":"A tank counts as an existing tank (bestaande houder) for the rules of these articles if it falls under one of the listed cases.","evidenceIds":["e3","e4","e6"]},"conditions":[{"text":"Flammable liquids and dangerous liquids of groups 1 and 2: operation permitted on 1 January 1993 or a permit renewal application then being handled by the competent authority; or already in use on 1 September 1991 and not classified under title I of the ARAB; or notified before 1 July 1993 under title I of VLAREM.","evidenceIds":["e3","e4"]},{"text":"Dangerous liquids: by derogation, gas-oil or fuel-oil tanks under rubric 17.3.2.1.1, 1°, a) of the classification list first filled before 1 August 1995 are also existing tanks.","evidenceIds":["e5"]},{"text":"Dangerous liquids of group 3: operation permitted on 1 May 1999 or a permit renewal application then being handled by the competent authority.","evidenceIds":["e6"]},{"text":"These tanks remain existing tanks on renewal of the environmental permit for the operation of the classified installation or activity.","evidenceIds":["e3","e4","e6"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.11 and 5.17.4.2.11 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 23 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","'ARAB' is the Algemeen Reglement voor de Arbeidsbescherming. Whether a given tank qualifies as existing depends on permit history Flie cannot verify.","The rules for existing tanks are split into lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5 (definition), lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a (exemption from distance, prohibition, construction and installation rules, with the replacement rule), lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1 (first general inspection, corrosivity investigation, periodic inspections) and lk-b380981e-24ca-42cd-a683-95e77faaf170 (retrofit of overfill protection, leak detection and cathodic protection); the leak-detection exemptions of art. 5.6.1.2.11 § 5 and art. 5.17.4.2.11 § 6 are in lk-da869569-47a9-4349-a4ba-d0e85838fd20.","For Flie: the office may record a tank's permit or first-filling date; Flie must not decide that a tank is an existing tank.","LR5 improvement 2026-12-23: split from the compound record lk-45e3b5d9-db66-4fba-8950-92ca394f8299, which a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) and two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined a definition, an exemption and inspection duties and omitted the corrosivity investigation, the retrofit duties and the replacement rule; this record states the definition of existing tanks. The parallel provisions of chapter 5.6 and section 5.17.4 are kept together with their differences stated. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-45e3b5d9-db66-4fba-8950-92ca394f8299","evidenceIds":["e3"],"note":"Atomic successor: definition of existing tanks (art. 5.6.1.2.11 § 1, art. 5.17.4.2.11 §§ 1-2)."}]}
```

## lk-d2604189-55bb-4ebc-9e04-d7a606ccf81a

- inputSha256: `a6dce1e7458d6f2874080f72608441eb0799cce92373397e542802a71c41f270`
- dependencyDigests: `{"lk-4adcb8ed-93fe-4789-bd92-420914f986b9": "9eeddcf4813a95a2df9b860aed91748b33b5f6430fcada4a731e7d93eeffc736"}`
- passages: flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (context), flemish-vlarem-ii-1995/p-161658459248d49218d28d1e (cited), flemish-vlarem-ii-1995/p-16812f29051c0beab89aacdb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2604189-55bb-4ebc-9e04-d7a606ccf81a","kind":"obligation","title":"VLAREM II art. 3.2.3.4 (version from 4 October 2014): derogations granted before 1 June 2015 that relate to existing storage of dangerous products and flammable liquids remain applicable until the end of the permit term in accordance with the conditions in the derogation decisions; the operator keeps these decisions available for inspection by the supervisor","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-161658459248d49218d28d1e","versionStart":"2014-10-04","quote":"ART. 3.2.3.4. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-161658459248d49218d28d1e","versionStart":"2014-10-04","quote":"De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-161658459248d49218d28d1e","versionStart":"2014-10-04","quote":"Deze besluiten worden door de exploitant ter inzage gehouden van de toezichthouder."}],"actor":{"text":"The operator of existing storage of dangerous products and flammable liquids (art. 3.2.3.1) that holds a derogation granted before 1 June 2015.","evidenceIds":["e2","e3"]},"action":{"text":"Keeps the derogation decisions available for inspection by the supervisor; the derogations stay applicable on their own conditions until the end of the permit term.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The derogation was granted before 1 June 2015 and relates to existing storage; it applies in accordance with the conditions in the derogation decision.","evidenceIds":["e2"]}],"timing":[{"text":"Until the end of the permit term; article version from 4 October 2014.","evidenceIds":["e2","e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026, carried over from lk-3743e9a6): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 3.2.3.1 (version from 4 October 2014), art. 3.2.3.2 (version from 4 October 2014), art. 3.2.3.3 (version from 5 September 2016) and art. 3.2.3.4 (version from 4 October 2014) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Since the environmental permit decree (from 23 February 2017) permits are mostly of indefinite duration; how 'end of the permit term' applies to them was not examined.","For Flie: a company could record its derogation decisions as permit documents; Flie must not decide whether a derogation still applies.","LR5 improvement 2026-12-23: split from the compound record lk-3743e9a6-f647-4ec1-a247-d8727da5766f, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined four independently amendable articles of section 3.2.3; this record states the art. 3.2.3.4 rule on earlier derogations and the duty to keep the decisions available. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3743e9a6-f647-4ec1-a247-d8727da5766f","evidenceIds":["e2"],"note":"Atomic successor: art. 3.2.3.4 (earlier derogations, decisions kept available)."},{"type":"DEPENDS_ON","target":"lk-4adcb8ed-93fe-4789-bd92-420914f986b9","evidenceIds":["e2"],"note":"'Bestaande opslag' is defined in art. 3.2.3.1."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-83e08858f98daa37d500e100 (context by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a, lk-2a1c7051-0ed6-41c8-864e-382d1aa4ccf6, lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
§ 6. Alle lokaalvloeren hebben een helling van 1 tot en met 2%.
Een alternatief voor de hellingsgraad, vermeld in het eerste lid, is aanvaardbaar in inrichtingen die voor 1 juli 2014 vergund of geakteerd zijn, als een hygiëneplan, goedgekeurd door de afdeling, bevoegd voor het toezicht op de volksgezondheid, in de inrichting aanwezig is.
```

### flemish-vlarem-ii-1995 p-375bf48a47d8423da93e5437 (cited by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a, lk-2a1c7051-0ed6-41c8-864e-382d1aa4ccf6, lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
ART 5.32.8.2.1.2. (vanaf 2019-10-01)
Het bad
```

### flemish-vlarem-ii-1995 p-1ca963a84c7bc9fb9dbc9d02 (cited by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a, lk-2a1c7051-0ed6-41c8-864e-382d1aa4ccf6, lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
§ 1. De wanden zijn vanaf 1,35 meter diep voorzien van een grijprand of touw. Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-ff1b6d6de8f38aedbeed046c (context by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a, lk-2a1c7051-0ed6-41c8-864e-382d1aa4ccf6, lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
5.32..8.1.5.
5.32..8.1.5. (01/10/2019 - ...)
5.32.8.1.6.
5.32.8.1.6. (01/10/2019 - ...)
5.32.8.1.7.
5.32.8.1.7. (01/10/2019 - ...)
5.32.8.1.8.
5.32.8.1.8. (01/10/2019 - ...)
5.32.8.1.9.
5.32.8.1.9. (01/10/2019 - ...)
5.32.8.1.10.
5.32.8.1.10. (01/10/2019 - ...)
5.32.8.1.11.
5.32.8.1.11. (01/10/2019 - ...)
5.32.8.1.12.
5.32.8.1.12. (01/10/2019 - ...)
Subafdeling 5.32.8.2. [Circulatiebaden (verv. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]
5.32.8.2.1.
5.32.8.2.1. (01/10/2019 - ...)
5.32.8.2.2.
```

### flemish-vlarem-ii-1995 p-f325ab9a0420e92926d68045 (cited by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a, lk-2a1c7051-0ed6-41c8-864e-382d1aa4ccf6, lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
5.32.8.2.2. (01/10/2019 - ...)
5.32.8.2.3.
5.32.8.2.3. (01/10/2019 - ...)
5.32.8.2.4.
5.32.8.2.4. (01/10/2019 - ...)
5.32.8.2.5.
5.32.8.2.5. (01/10/2019 - ...)
5.32.8.2.6.
5.32.8.2.6. (01/10/2019 - ...)
5.32.8.2.7.
5.32.8.2.7. (01/10/2019 - ...)
5.32.8.2.8.
5.32.8.2.8. (01/10/2019 - ...)
[Onderafdeling 5.32.8.2.1. Zwembaden, therapiebaden en natuurlijke zwembaden (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]
[Architectonische normen (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]
5.32.8.2.1.1.
5.32.8.2.1.1. (01/10/2019 - ...)
5.32.8.2.1.2.
5.32.8.2.1.2. (01/10/2019 - ...)
5.32.8.2.1.3.
```

### flemish-vlarem-ii-1995 p-dda17933196615c0874f8859 (context by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a, lk-2a1c7051-0ed6-41c8-864e-382d1aa4ccf6, lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
5.32.8.2.1.3. (01/10/2019 - ...)
5.32.8.2.1.4.
5.32.8.2.1.4. (01/10/2019 - ...)
5.32.8.2.1.5.
5.32.8.2.1.5. (01/10/2019 - ...)
5.32.8.2.1.6.
5.32.8.2.1.6. (01/10/2019 - ...)
[Exploitatie (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]
5.32.8.2.1.7.
5.32.8.2.1.7. (01/10/2019 - ...)
5.32.8.2.1.8.
5.32.8.2.1.8. (01/10/2019 - ...)
5.32.8.2.1.9.
5.32.8.2.1.9. (01/10/2019 - ...)
5.32.8.2.1.10.
5.32.8.2.1.10. (01/10/2019 - ...)
5.32.8.2.1.11.
5.32.8.2.1.11. (01/10/2019 - ...)
[Onderafdeling 5.32.8.2.2. Hot whirlpools (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]
[Architectonische normen (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]
```

### flemish-vlarem-ii-1995 p-3bb42b0e213471dd661c5486 (cited by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a, lk-2a1c7051-0ed6-41c8-864e-382d1aa4ccf6, lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
§ 2. De bodem van het bad is in zijn ondiepe gedeelte ten minste tot op een diepte van 1,35 meter slipwerend.
```

### flemish-vlarem-ii-1995 p-b1247c6feb969ab80e2f4e4b (context by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a, lk-2a1c7051-0ed6-41c8-864e-382d1aa4ccf6, lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
§3. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, van toepassing op de inrichtingen, vermeld in paragraaf 1.
De exploitant treft de nodige maatregelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken en vermeldt die in een register of, in voorkomend geval, in een project-MER. Ook de controle en de wijze van de controle op de maatregelen worden in het register, in voorkomend geval in het project-MER, vermeld. Naargelang van de omstandigheden en de technologisch verantwoorde mogelijkheden volgens de huidige stand van de techniek wordt daarbij gebruikgemaakt van de oordeelkundige schikking van de geluidsbronnen, geluidsarme installaties, geluidsisolatie of -absorptie of -afscherming.
In afwijking van het eerste lid, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, niet van toepassing op de inrichtingen bedoeld in punt 1° van subrubriek 32.9 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-324cd789d45b6f698ef64d1a (cited by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a, lk-2a1c7051-0ed6-41c8-864e-382d1aa4ccf6, lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
ART. 5.32.8.1.1. (vanaf 2024-03-09)
Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld. De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën.
Specifiek voor open zwemgelegenheden en zones voor waterrecreatie zijn, wat deze subafdeling betreft, alleen artikel 5.32.8.1.1 en artikel 5.32.8.1.10, §1 en §4, van toepassing.
Specifiek voor vrije zwemzones is, wat deze subafdeling betreft, alleen dit artikel van toepassing.
```

### flemish-vlarem-ii-1995 p-a524a4fb5ada49b4727ecf03 (context by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a, lk-2a1c7051-0ed6-41c8-864e-382d1aa4ccf6, lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
ART 5.32.8.4.1.5. (vanaf 2024-03-09)
Als er stortbaden aanwezig zijn, zijn die voorzien van water met aangepaste temperatuur, dat afkomstig is van een warmwaterinstallatie met water van ten minste 60°C. Het mengventiel is in de onmiddellijke nabijheid van het stortbad geplaatst.
```

### flemish-vlarem-ii-1995 p-7c7852cc8c59ebee2e49227c (context by lk-19189dfb-c7fd-4f1e-a975-84746416710a, lk-2a1c7051-0ed6-41c8-864e-382d1aa4ccf6, lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
§ 3. De diepte van het bad voldoet aan de volgende voorwaarden:
1° de diepte van het water wordt op regelmatige afstanden aangeduid. Elke plotse verandering van diepte wordt op een opvallende wijze zichtbaar gemaakt. Bij therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt deze bepaling vanaf 1 oktober 2022;
2° de diepte in het therapiebad is maximaal 1,5 meter.
```

### flemish-vlarem-ii-1995 p-e3c10cc98e4a645217a341a4 (context by lk-276e879f-643a-4627-91b3-ce215a5e31bc)

```text
De plaats van de peilputten alsook de kenmerken ervan (diepte, aard van de bodem enzovoort) worden vermeld op een plan dat ter beschikking blijft in de inrichting. Het lekdetectietoestel met kwantitatieve registratie moet in principe het verschil tussen het toevallige morsen van het opgeslagen product (afnemende concentratie na een piek) en een lek in de houder (stijgende concentratie) kunnen aanduiden. Om de herkomst van een lek zo goed mogelijk te kunnen lokaliseren, moeten de peilputten oordeelkundig rond elke houder worden aangebracht.
5.2. Lekdetectie in het grondwater
Als de grondwaterstand ongeveer gelijk is aan of hoger is dan de bodem van de uitgraving, zullen eventuele lekken van het opgeslagen product opgespoord kunnen worden aan de oppervlakte van de grondwatertafel.
Het grondwaterlekdetectiesysteem bestaat uit een peilbuis en een lekdetectiesysteem. De diameter van de peilbuis varieert van 50 tot 100 millimeter en de diepte in de laagste grondwatertafel bedraagt enkele tientallen centimeters.
Het zeefgedeelte van de peilbuis reikt van de bodem tot enkele tientallen centimeters boven de grondwatertafel.
Eventuele lekken van het product dat in de houder aanwezig is, zullen zich op de grondwatertafel verzamelen en afdrijven naar de peilbuis. Een lek dat in de peilbuis aanwezig is, kan automatisch of manueel worden gedetecteerd. Alleen een automatische detectie voldoet.
Het ontwerp, de constructie en het plaatsen van een grondwaterlekdetectiesysteem kan herleid worden tot de volgende zes stappen:
1° het bodemonderzoek van de opslagplaats;
2° de keuze van het monitorsysteem;
3° het ontwerp van het monitornetwerk;
4° de bouw en het plaatsen van de peilbuis;
5° de werking en het onderhoud van het monitorsysteem;
6° de interpretatie van de monitorgegevens.
Bij het verloop van die stappen moet rekening worden gehouden met de volgende opmerkingen:
1° het grondwaterlekdetectiesysteem is aangewezen als de grondwatertafel minstens de uitgraving evenaart. De peilbuis wordt geplaatst in de aanvulzone van de uitgraving. Het systeem is minder geschikt bij een te diepe grondwatertafel wegens het risico op een te grote lekverspreiding en een te lange detectietijd. Een te hoge stand van de grondwatertafel kan anderzijds het indringen in de peilbuis verhinderen. Het indringen van verontreinigingen in de peilbuis kan verhinderd worden door het afsluiten met een schroefdeksel. De hydraulische geleidbaarheid van het opvulmateriaal tussen de houder en de peilbuis moet groter zijn dan 0,01 centimeter/seconde (EPA) zodat een eventueel lek zo snel mogelijk de peilbuis bereikt. Peilbuizen worden bij voorkeur aangebracht in de richting van de grondwaterstroming. Als de stromingsrichting niet bekend is, worden peilbuizen aangebracht aan de vier zijden van de opslaghouder;
2° keuze van de sensor: de sensor wordt aangepast aan het opgeslagen product. De volgende principes (EPA) kunnen toegepast worden in het meetsysteem:
a) meetsystemen die steunen op het verschil in dichtheid tussen het grondwater en de lekvloeistof;
b) meetsystemen met een element waarvan de eigenschappen (bijvoorbeeld weerstand) veranderen door het lek;
c) systemen die het verschil meten in thermische geleidbaarheid;
3° omvang van het netwerk: het aantal peilputten wordt bepaald op basis van de hydrogeologische gegevens van de opslagplaats en van het aantal houders. Er moet rekening worden gehouden met vreemde bronnen en met bestaande ingegraven leidingen die een gemakkelijke weg kunnen vormen voor lekken;
```

### flemish-vlarem-ii-1995 p-54ff44ac08f26944db24fb6e (cited by lk-276e879f-643a-4627-91b3-ce215a5e31bc)

```text
4° constructie en plaatsing: de meest geschikte materialen voor een peilbuis zijn roestvast staal of PVC (EPA). De binnendiameter varieert tussen 50 en 100 millimeter.
De afmetingen van de filteropeningen moeten gekozen worden op basis van het opvulmateriaal (0,2 - 3,0 millimeter). De lengte van de filter wordt bepaald op basis van de hoogste en de laagste stand van de grondwatertafel. De filterbuis wordt omringd door aangepast proper poreus materiaal;
5° boven de filter wordt een dichte ringvormige stop aangebracht tussen de wand van de boorholte en de peilbuis. Voor die stop komen bentoniet of cement in aanmerking. De ruimte boven de ringvormige stop wordt verder tot aan de grondoppervlakte aangevuld met bentoniet. Bovenaan kan nog een beschermd deksel uit staal of pvc aangebracht worden om mechanische beschadiging te voorkomen;
6° werking en onderhoud: een regelmatig onderhoud van het monitorsysteem is noodzakelijk om vals alarm of gebrekkige werking te voorkomen. De ijking moet verricht worden door de constructeur in aanwezigheid van de erkende milieudeskundige;
7° interpretatie van de meetresultaten: vals alarm kan veroorzaakt worden door defecten in het netwerk, door verontreiniging die afkomstig is van het morsen bij overslag, door vroegere lekken of door lekken die afkomstig zijn van andere opslagplaatsen.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op lekdetectiesystemen die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen lekdetectiesystemen die vóór 1 januari 2025 gebouwd zijn, met uitzondering van de bepalingen rond het akoestische of visuele signaal, aan de bepalingen van bijlage 5.17.3, zoals van toepassing vóór 1 januari 2025.
Lekdetectiesystemen die gebouwd zijn vóór 1 januari 2025, die alleen een akoestisch of alleen een visueel signaal geven, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch en een visueel signaal, conform deze bijlage.
In afwijking van het vorige lid mogen lekdetectiesystemen bij particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die alleen een akoestisch of alleen een visueel signaal geven verder ingezet worden tot en met 31 december 2035. Uiterlijk 1 januari 2036 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch én een visueel signaal, conform deze bijlage.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
BIJLAGE 5.17.7. (vanaf 2025-01-01)
Bijlage 5.17.7. Bouw en controle van een systeem om overvulling te voorkomen; KWS-afscheiders en andere opvangsystemen
1. Algemeen
Veel verontreinigingen door gevaarlijke vloeistoffen of brandbare vloeistoffen worden veroorzaakt door morsen bij het vullen van houders. Om dat te voorkomen, bevat de reglementering algemene voorzorgsmaatregelen, zoals de verplichting dat de vuloperatie moet gebeuren onder het toezicht van de exploitant of zijn aangestelde.
Bij het vullen van houders kan verontreiniging ontstaan ten gevolge van onder andere:
1° een foutieve of onzorgvuldige aansluiting van de bevoorradende leiding, met morsen van gevaarlijke vloeistoffen of brandbare vloeistoffen als gevolg;
2° de overvulling van de houder;
3° het lekken van pompen of aansluitingen;
4° het falen van pompen of leidingen.
```

### flemish-vlarem-ii-1995 p-4f8b3198ac9d0c083b26ed41 (context by lk-276e879f-643a-4627-91b3-ce215a5e31bc)

```text
Door een geschikt systeem tegen overvulling aan te brengen op een houder, zal de vuloperatie tijdig gestopt kunnen worden, zodat het overvullen uitgesloten wordt. Er wordt benadrukt dat het systeem tegen overvulling een noodsysteem is dat menselijke fouten beperkt. Het systeem tegen overvulling mag geen systeem zijn om maximale vulling van de houder te verkrijgen. Bijgevolg zal bij een correcte vuloperatie het systeem tegen overvulling niet geactiveerd worden.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw van alle systemen tegen overvulling voor de opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, moet voor deze bijlage gebruikgemaakt worden van bijlage 5.17.2 en de volgorde die daarin vermeld wordt.
Het verkrijgen van een prototypekeuring ontslaat niet van andere wettelijke verplichtingen.
De bovenvermelde systemen moeten zodanig ontworpen en afgestemd worden dat een controle van de goede werking van de installatie mogelijk is vóór het starten van de vuloperatie.
Gezien het brand- en ontploffingsgevaar moet het systeem tegen overvulling voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
De maximale vullingsgraad (dat is de nuttige inhoud) van de houder wordt bepaald door de constructiecode die van toepassing is of die opgegeven is in de verklaring van conformiteit van de in serie gebouwde houder of in het verslag van de deskundige van het onderzoek van de afzonderlijk gebouwde houder.
Om overvulling te voorkomen, voorziet de reglementering in de plaatsing van een systeem tegen overvulling dat ingesteld moet worden op maximaal 95% van het nominale waterinhoudsvermogen als het gaat om een waarschuwingssysteem dat een akoestisch signaal geeft, of op maximaal 98% van het nominale waterinhoudsvermogen als het gaat om een beveiligingssysteem dat automatisch de vloeistoftoevoer zal afsluiten, als de houder de maximale vullingsgraad bereikt heeft.
Het nominale waterinhoudsvermogen van een houder is de berekende theoretische totale inhoud. Als het gaat om een houder met een conisch of bol dak, mag de inhoud van het dak niet meegerekend worden voor de bepaling van het nominale waterinhoudsvermogen tegenover dewelke de nuttige inhoud berekend moet worden.
Daarnaast moet rekening gehouden worden met het feit dat de nuttige inhoud of het nominale waterinhoudsvermogen om constructieredenen of normvereisten gelimiteerd kan zijn, onder andere om de volgende redenen:
1° de hoogte van de lekdetectieruimte bij dubbelwandige houders: in sommige gevallen is de hoogte van de buitenwand lager dan de hoogte van de binnenwand en is de houder dus niet volledig dubbelwandig;
2° de houder is voorzien van een overloop;
3° de norm laat maar een maximale vullingsgraad van 95% toe;
4° de sterkteberekening laat maar een lagere vulling toe.
Er moet ook rekening gehouden worden met de maximaal vergunde hoeveelheden en het nominale waterinhoudsvermogen, zoals opgenomen en toegestaan in de omgevingsvergunning.
Voor het vullen mag beginnen, moet de maximaal toegelaten toe te voegen hoeveelheid vloeistof van een houder voorafgaandelijk bepaald worden aan de hand van een geschikt niveaumetingssysteem en de eventueel bijbehorende peiltabel. Bijgevolg moet het vloeistofniveau in de houder beschikbaar zijn ter hoogte van de vulzone.
Een systeem tegen overvulling en een peilmeting zijn twee aparte, van elkaar onafhankelijke systemen.
De goede werking van het systeem tegen overvulling wordt jaarlijks getest door de exploitant of zijn aangestelde.
De controle van de goede werking van het systeem tegen overvulling maakt deel uit van het periodieke onderzoek door de erkende milieudeskundige, de bevoegde deskundige of de erkende technicus.
```

### flemish-vlarem-ii-1995 p-9f032c885f5f4c0eaf3a4c3f (context by lk-276e879f-643a-4627-91b3-ce215a5e31bc)

```text
originele einddatum prototypekeuring:
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging: van … tot …
geldigheidsgebied verlenging:
datum uitbreiding: van … tot …
geldigheidsgebied uitbreiding:
datum wijziging: van … tot …
geldigheidsgebied wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat het systeem tegen overvulling, gebouwd en onderzocht in de werkplaats in … (adres), conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- hoofdstuk 5.17;
- hoofdstuk 6.5;
- bijlage 5.17.7.
( *Schrap wat niet van toepassing is.)
De constructeur (met titel ondergetekende) De deskundige (handtekening)
Bijlagen: gebruikshandleiding met inbouw-, gebruiks- en onderhoudsaanwijzingen.
2.6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025.
Houders die gebouwd zijn vóór 1 januari 2025, met alleen een alarmfluit als systeem tegen overvulling, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 is de alarmfluit vervangen door een systeem tegen overvulling conform deze bijlage.
```

### flemish-vlarem-ii-1995 p-9ed01e47fe7b27bb9dc23111 (cited by lk-276e879f-643a-4627-91b3-ce215a5e31bc)

```text
In afwijking van het vorige lid mogen particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die gebouwd zijn vóór 1 januari 2025 verder gebruikmaken van louter een alarmfluit tot en met 31 december 2035.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
3. KWS-afscheiders en andere opvangsystemen
3.1. Algemeen
Omdat zelfs met al die voorzorgsmaatregelen lekincidenten niet uit te sluiten zijn, voorziet de reglementering in specifieke maatregelen om eventuele lekken zo goed mogelijk op te vangen en te verzamelen. Het meest geschikte middel daarvoor is al de verlaadoperaties (vullen van de houders, vullen van de tankwagens en bevoorrading bij de verdeelpompen) alleen te laten plaatsvinden op een vloeistofdichte standplaats. De vloeistofdichtheid kan verkregen worden door een kunststoffolie, een kleilaag of een evenwaardige afdichting onder de rijvloer aan te brengen. Een evenwaardige afdichting kan ook verwezenlijkt worden door de voegen tussen de tegels van de rijvloer vloeistofdicht te maken of door gebruik te maken van vloeistofdichte beton, vloeistofdichte asfalt of vloeistofdichte resistente coating. In beide gevallen moet in de nodige hellingen of greppels worden voorzien, zodat alle gemorste vloeistoffen afvloeien naar een opvangsysteem.
De opgevangen vloeistoffen worden verwijderd overeenkomstig de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen.
Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd. Tijdens de verlading worden rechtstreekse verbindingen met de openbare riolering voor afvoer van hemelwater of met oppervlaktewater afgesloten. Een koolwaterstofafscheider kan daarbij ook beschouwd worden als een ‘opvangsysteem’, met doorgaans voldoende capaciteit bij zones met beperkt risico. Bij grotere risico’s (bijvoorbeeld vullen van de tankwagen) is een uitgebreider opvangsysteem aangewezen, zoals een calamiteitenopvang. Een koolwaterstofafscheider is ook niet geschikt in combinatie met schuimblussing. Daarvoor is een calamiteitenopvang aangewezen.
Een calamiteitenopvang kan de volledige tankinhoud van de tankwagen of -wagon (tijdelijk) opvangen, hetzij in een afgelegen opvangvoorziening die zich niet in de vul- en loszone bevindt, hetzij door de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening.
De afgelegen opvangvoorziening is zo gedimensioneerd dat er geen overloop van vloeistof mogelijk is bij eventuele aankomst in de voorziening. De aanleg en de helling van de grond rondom de tankwagen of -wagon is zo dat lekkages van gevaarlijke of brandbare vloeistoffen alleen in de richting van de afgelegen opvangvoorziening geleid worden. Het traject van de accidentele stroom tussen de tankwagen of -wagon en de afgelegen opvangvoorziening kruist niet met een zone met open vuur en onderbreekt de toegangswegen tot de tanks niet.
Een andere manier om vloeistoffen op te vangen bij calamiteiten zoals een fatale tankbreuk is de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening. Dat kan door rond de los- of laadplaats in de nodige hellingen te voorzien of door een put aan te brengen onder de verlaadplaats van de tankwagen. Dat systeem bespaart plaats en kan om die reden interessanter zijn dan de afgelegen opvangvoorziening. Daarbij moet er wel bijzondere aandacht zijn voor het brandrisico en het risico op ongewenste chemische reacties.
In beide gevallen van calamiteitenopvang moeten het ruimtebeslag en de kostprijs afgewogen worden tegen het risico dat de volledige inhoud van de tankwagen vrijkomt. Het risico kan worden beperkt door onder andere preventieve maatregelen. In bepaalde gevallen waarbij zeer frequent grote hoeveelheden verladen worden (bijvoorbeeld installaties voor het vullen van tankwagens of - wagons bij op- en overslagbedrijven), en afhankelijk van de gevaareigenschappen van het product, kan het nodig zijn in een calamiteitenopvang voor de volledige inhoud van de tankwagen of -wagon te voorzien.
Bij overdekte vul- en loszones, waar geen hemelwater op de vloeistofdichte pistes kan komen, kan de capaciteit van het opvangsysteem beperkt worden.
3.2. KWS-afscheiders
Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders.
Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten.
3.2.1 Nominale afmeting van een KWS-afscheider
Om de goede werking van de KWS-afscheider te kunnen garanderen, wordt die aangepast aan de situatie waarin de KWS-afscheider gebruikt wordt. Als die te klein wordt gebouwd, zal er een risico op vervuiling van oppervlaktewateren of de riolering bestaan. Om die reden wordt rekening gehouden met een aantal parameters bij de berekening van de noodzakelijke nominale afmeting, zoals de hoeveelheid regen, het debiet van het effluent, de densiteit van de koolwaterstoffen en de aanwezigheid van substanties die de afscheiding kunnen vertragen (bijvoorbeeld detergent van een carwash).
Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar.
3.2.2. Installatie van een KWS-afscheider
```

### flemish-vlarem-ii-1995 p-4be669dc62386a80440ae33e (cited by lk-276e879f-643a-4627-91b3-ce215a5e31bc)

```text
Naast een correcte nominale afmeting is ook een correcte installatie van het grootste belang. De installatievoorschriften van de producent worden gerespecteerd.
Bij de installatie wordt ook rekening gehouden met het volgende:
1° het ondergrondse leidingwerk waardoor water loopt dat potentieel vervuild is met gevaarlijke vloeistoffen, voldoet aan de eisen van dit besluit;
2° aangezien KWS-afscheiders veelal enkelwandig zijn, worden ze conform de geldende normering binnen de daarin vastgelegde termijnen inwendig onderzocht op lekdichtheid en goede werking van de onderdelen. De installatie is zo geconstrueerd dat die onderzoeken uitgevoerd kunnen worden;
3° er wordt in een afname-/controlepunt voorzien waar op elk moment een monster van het effluent genomen kan worden;
4° KWS-afscheiders zijn uitgerust met een alarmsysteem.
3.2.3. Inspectie van een KWS-afscheider
De inspectie van de KWS-afscheider gebeurt overeenkomstig artikel 4.2.3.bis.4. en volgens de termijnen voor periodieke controles van dit besluit.
De enkelwandige KWS-afscheiders ondergaan minstens om de zes jaar tijdens het beperkte onderzoek een inwendig onderzoek door een deskundige om hun algemene toestand en lekdichtheid te controleren conform een code van goede praktijk. Dubbelwandige KWS-afscheiders die voorzien zijn van een sonore lekdetectie, een automatische afsluiter en een alarmsysteem, zijn vrijgesteld van dat inwendige onderzoek.
De exploitant registreert alle onderhoud en tussentijdse controles op de goede werking van de onderdelen (coalescentiefilter, afsluiter en dergelijke). Er wordt een logboek aangelegd waarin de reinigingsdata van de KWS-afscheider worden opgenomen, alsook de resultaten van de effluentmetingen ter hoogte van het afnamepunt.
De resultaten van die controles worden opgenomen in de verslagen van periodieke keuring.
De exploitant houdt de berekening van de nominale afmeting en de CE- prestatieverklaring ter beschikking van de deskundige die de indienststellingskeuring van de installatie uitvoert.
3.3. Andere opvangsystemen
KWS-afscheiders kunnen niet gebruikt worden voor hemelwater dat met andere stoffen dan koolwaterstoffen verontreinigd is, noch voor goed in water oplosbare koolwaterstoffen of voor koolwaterstoffen waarvan de dichtheid die van water benadert. In die gevallen wordt in alternatieven voor opvang voorzien.
Tijdens de verlaadoperatie is er geen rechtstreekse verbinding met de openbare riolering voor de afvoer van hemelwater of met oppervlaktewateren. De vloeistofdichte piste is voorzien van greppels, hellingen of opstaande randen voor opvang of afvoer van lekvloeistoffen. Alternatieven voor opvang op de piste zelf kunnen zijn: een piste die verbonden is met een calamiteitenopvang of de interne waterzuivering. Als de piste rechtstreeks in verbinding staat met de openbare riolering voor afvoer van hemelwater of met oppervlaktewateren, wordt die verbinding afgesloten vooraleer wordt gestart met de vuloperatie, zodat lekvloeistoffen niet in de riolering kunnen terechtkomen. Via een sluitkraan wordt de afvoer naar de riolering afgesloten ofwel automatisch, ofwel manueel met de nodige instructies om te verzekeren dat de lekvloeistoffen opgevangen worden.
Na het voltooien van de vuloperatie mag de afsluitkraan niet automatisch opnieuw geopend worden, maar alleen manueel, na controle op de aanwezigheid van vervuiling.
3.4 Overgangsbepaling
Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage.
```

### flemish-vlarem-ii-1995 p-e4620d838f664fc18710ea44 (context by lk-276e879f-643a-4627-91b3-ce215a5e31bc)

```text
ART 5.2.2.5bis.4. (vanaf 2025-06-02)
Afgedankte batterijen worden opgeslagen en verwerkt conform artikel 70, lid 1 tot en met lid 3, artikel 71, lid 1 tot en met lid 3, en bijlage XII van verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG.
Voor de opslag en verwerking van afgedankte lithiumbatterijen neemt de exploitant gepaste voorzorgs- en veiligheidsmaatregelen om de afgedankte batterijen te beschermen tegen blootstelling aan overmatige hitte, water, breken of andere fysieke schade, en om de risico’s op verhitting en brand te beheersen. De voorzorgs- en veiligheidsmaatregelen voldoen aan al de volgende voorwaarden:
1° ze zijn afgestemd op de activiteit;
2° ze zijn opgesteld in overleg met de hulpverleningszone of een onafhankelijke expert;
3° ze zijn minstens in overeenstemming met de voorschriften voor opslag en verwerking, vermeld in bijlage XII, deel A, van de voormelde verordening.
De voorzorgs- en veiligheidsmaatregelen, vermeld in het tweede lid, en de contactgegevens van de hulpverleningszone of de onafhankelijke expert, vermeld in het tweede lid, 2°, worden als document gevoegd bij het werkplan, vermeld in artikel 5.2.1.3 van dit besluit. Het document ligt ter inzage van de toezichthouder, en wordt geactualiseerd in geval van wijzigingen.
```

### flemish-vlarem-ii-1995 p-a0ab3a78ce993e442259a040 (cited by lk-2a1c7051-0ed6-41c8-864e-382d1aa4ccf6, lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
§ 4. De aan- en afvoer van het water zijn zodanig uitgevoerd dat in het bad geen dode hoeken met stagnerend water aanwezig zijn.
Het badwater wordt voor ten minste 30% gerecycleerd via de bovenafvoer.
Het diepste punt van de badbodem is voorzien van een afvoer om het bad volledig te ledigen. In baden van inrichtingen die voor 1 juli 2014 vergund of geakteerd zijn, mag het restwater ook verwijderd worden met een pomp of een alternatief systeem.
```

### flemish-vlarem-ii-1995 p-7abf0e23b10167dd5dc7bc9d (context by lk-2a1c7051-0ed6-41c8-864e-382d1aa4ccf6, lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
ART 5.32.8.2.1.3. (vanaf 2019-10-01)
Kaden en vloeren
```

### flemish-vlarem-ii-1995 p-8c947bf759a4d40ece351b1a (context by lk-32a050d0-dcfe-44ac-890c-dd3ea4235ab5)

```text
ART. 6.5.4.1. (vanaf 2025-01-01)
Opslaginstallaties worden geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Na de plaatsing maar vóór de ingebruikname stelt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een attest op waaruit ondubbelzinnig moet blijken dat de opslaginstallatie voldoet aan de bepalingen van dit hoofdstuk. Dit attest vermeldt de naam en het erkenningsnummer van de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-57f9242f2f2c88889da5e59f (cited by lk-32a050d0-dcfe-44ac-890c-dd3ea4235ab5)

```text
ART 6.5.4.1/1. (vanaf 2025-01-01)
De houder wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit, rekening houdend met de bepalingen, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-6afd0505d69ba0ef67324c24 (context by lk-32a050d0-dcfe-44ac-890c-dd3ea4235ab5)

```text
ART. 6.5.4.2. (vanaf 2025-01-01)
Voor de bouw van een opslaginstallatie mag enkel gebruik gemaakt zijn van producten en onderdelen waarvan ofwel de overeenkomst met de toepasselijke code van goede praktijk gecertificeerd is door een erkende certificeringsinstelling ofwel na een beproeving overeenkomstig de toepasselijke code van goede praktijk. Voor wat betreft de prefabconstructie bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, bestaat het attest op zijn minst uit een verklaring van de fabrikant welke hij gemachtigd is af te leveren na keuring van een prototype.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-32a050d0-dcfe-44ac-890c-dd3ea4235ab5)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-32a050d0-dcfe-44ac-890c-dd3ea4235ab5)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (context by lk-32a050d0-dcfe-44ac-890c-dd3ea4235ab5)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-04a9d01737665d6610f8ed43 (context by lk-61c469c7-4add-43a6-9ff7-74614e32ea17)

```text
§ 3. De milieucoördinator stelt ten behoeve van de bedrijfsleiding en, in voorkomend geval, ten behoeve van de ondernemingsraad en het comité voor preventie en bescherming op het werk, of bij ontstentenis van deze organen, van de vakbondsafvaardiging jaarlijks een verslag op over de wijze waarop hij zijn opdracht heeft vervuld. Dit verslag bevat onder meer een overzicht van de door hem uitgebrachte adviezen en het gevolg dat eraan werd gegeven.
Hij bezorgt het verslag vóór 1 april van het jaar volgend op het kalenderjaar waarop dit betrekking heeft, aan de bedrijfsleiding, de ondernemingsraad en het comité voor veiligheid, gezondheid en verfraaiing der werkplaatsen, of bij ontstentenis van deze organen, van de vakbondsafvaardiging. Voor inrichtingen die in bedrijf worden genomen, wordt het eerste verslag bezorgd voor 1 april van het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid.
Het verslag wordt ten minste gedurende vijf kalenderjaren volgend op het kalenderjaar waarop de gegevens betrekking hebben ter inzage gehouden van de afdeling Milieu, bevoegd voor de omgevingsvergunning alsook van de toezichthoudende overheid.
```

### flemish-vlarem-ii-1995 p-e2c17a683d18253824b0bf2e (cited by lk-61c469c7-4add-43a6-9ff7-74614e32ea17)

```text
ART. 4.2.1.3. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-e0e10f44d8d991926264bdb4 (context by lk-61c469c7-4add-43a6-9ff7-74614e32ea17)

```text
§ 1. De lozing van bedrijfsafvalwater in de kunstmatige afvoerwegen voor hemelwater of in het gedeelte van een gescheiden riolering voor de afvoer van hemelwater is verboden, behalve - mits uitdrukkelijke vergunning - indien het bedrijfsafvalwater betreft dat voldoet aan de bijzondere voorwaarden zoals bepaald in de vergunning.
```

### flemish-vlarem-ii-1995 p-2d5ecdb1b1193f4e9643fb90 (context by lk-61c469c7-4add-43a6-9ff7-74614e32ea17)

```text
§ 3. De lozing van huishoudelijk afvalwater in de gewone oppervlaktewateren of in een kunstmatige afvoerweg voor hemelwater is verboden, wanneer de openbare weg van openbare riolering is voorzien, tenzij dat uitdrukkelijk anders is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en op voorwaarde dat de lozingsvoorwaarden voor lozingen in het individueel te optimaliseren buitengebied, vermeld in subafdeling 4.2.8.1, worden nageleefd.
```

### flemish-vlarem-ii-1995 p-1a4c4b4a236960aa177e98a8 (cited by lk-61c469c7-4add-43a6-9ff7-74614e32ea17)

```text
§ 4. Een volledige scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, is verplicht op het ogenblik dat een gescheiden riolering wordt aangelegd of heraangelegd, tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in het uitvoeringsplan.
Voor bestaande gebouwen is de scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, enkel verplicht indien daarvoor geen leidingen onder of door het gebouw moeten worden aangelegd.
Onder bestaande gebouwen wordt verstaan: de gebouwen die gebouwd zijn voor de inwerkingtreding van de gewestelijke verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozen van afvalwater en hemelwater van 1 oktober 2004, zijnde 1 februari 2005, of de gebouwen die niet het voorwerp van die verordening uitmaken.
```

### flemish-vlarem-ii-1995 p-bac9655d73b7a06f5f25f927 (context by lk-61c469c7-4add-43a6-9ff7-74614e32ea17)

```text
§ 5. Onverminderd andere wettelijke bepalingen, bijzondere milieuvoorwaarden in de omgevingsvergunning uit dit reglement of milieuvergunningsvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-61c469c7-4add-43a6-9ff7-74614e32ea17)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-61c469c7-4add-43a6-9ff7-74614e32ea17)

```text
ART. 4.2.1.1. (vanaf 2025-04-08)
De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:
- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;
- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,
- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.
Zijn opgenomen in deel 6 :
- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;
- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-61c469c7-4add-43a6-9ff7-74614e32ea17)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (context by lk-b380981e-24ca-42cd-a683-95e77faaf170, lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (cited by lk-b380981e-24ca-42cd-a683-95e77faaf170, lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (cited by lk-b380981e-24ca-42cd-a683-95e77faaf170, lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (context by lk-b380981e-24ca-42cd-a683-95e77faaf170, lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (cited by lk-b380981e-24ca-42cd-a683-95e77faaf170, lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1c168efe819523938ba2b3a0 (cited by lk-b380981e-24ca-42cd-a683-95e77faaf170, lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (context by lk-b380981e-24ca-42cd-a683-95e77faaf170)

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

### flemish-vlarem-ii-1995 p-38d0ed5c817b306df9cbf997 (cited by lk-b380981e-24ca-42cd-a683-95e77faaf170)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan deze afdeling ;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Brandbare vloeistoffen | 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-21b3ce47e643b0f82c0add35 (context by lk-b380981e-24ca-42cd-a683-95e77faaf170)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-3db6330df5d8a3ab65656449 (context by lk-b380981e-24ca-42cd-a683-95e77faaf170)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging, de aard van de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | Binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2002 | 1 januari 2003
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.2.8 en 5.17.4.2.9.
In afwijking van het eerste en derde lid, worden voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, van de indelingslijst en bestemd zijn voor de verwarming van gebouwen, het algemeen onderzoek en het corrosiviteitsonderzoek of in vervanging de controlemethode zoals beschreven in artikel 5.17.4.2.8,§3, een eerste maal uitgevoerd vóór 1 augustus 2002.
```

### flemish-vlarem-ii-1995 p-f49ea190a66ab053235f03ab (cited by lk-b380981e-24ca-42cd-a683-95e77faaf170)

```text
§5. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan dit hoofdstuk;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1999 | 1 augustus 2001
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
```

### flemish-vlarem-ii-1995 p-435c3cb5be66d57deba089f5 (context by lk-b380981e-24ca-42cd-a683-95e77faaf170)

```text
§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-8a613ed7a2e04360c2a3b4c6 (context by lk-b9f30594-a877-43e6-8e2d-10d16d05c425)

```text
§4. Voor de toepassing van deze afdeling worden de gevaarlijke gassen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:
1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: gassen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: gassen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere gassen, die niet vermeld zijn in groep 1 tot en met groep 3.
```

### flemish-vlarem-ii-1995 p-7c85f0e9aabdb92f84780e21 (cited by lk-b9f30594-a877-43e6-8e2d-10d16d05c425)

```text
ART. 5.17.3.1.3. (vanaf 2015-06-01)
De voorschriften, vermeld in deze afdeling, inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming blijven de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd.
```

### flemish-vlarem-ii-1995 p-14c9c3d4410aef86bcd512f1 (context by lk-b9f30594-a877-43e6-8e2d-10d16d05c425)

```text
ART. 5.17.3.1.4. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-099eb7ec7d377d3a1f246522 (context by lk-bd43e489-d6e6-4588-8c06-c434dd734ab1)

```text
§4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing het zoneringsplan, ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-243232e6ddf8b41cee082a2c (cited by lk-bd43e489-d6e6-4588-8c06-c434dd734ab1)

```text
ART. 5.17.3.1.6. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-73bf616f1d909c1f1b2e9231 (cited by lk-bd43e489-d6e6-4588-8c06-c434dd734ab1)

```text
§1. Voor de installatieleidingen voor gevaarlijke gassen gelden de volgende voorschriften:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de pijpen en hun koppelingen zijn vervaardigd uit buizen met eigenschappen die verenigbaar zijn met de druk- en temperatuursvoorwaarden en het vervoerde fluïdum; voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan dienen zij van staal te zijn met hoge lasbaarheid conform een norm bedoeld voor gassen onder druk; een ander materiaal dat de vermelde hoedanigheden evenveel waarborgt, mag eveneens worden gebruikt;
2° voor de vaste leidingen is de maximale werkdruk als volgt te bepalen:
a) voor de elementen in contact met niet ontspannen gassen (vloeibare fase of gasvormige fase):
1) voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan is de maximale werkdruk de in bijlage 5.16.4 aangeduide waarde verhoogd met de grootste overdruk die door eventuele compressoren of pompen kan worden veroorzaakt;
2) voor de overige gassen is de maximaal toelaatbare werkdruk ten minste gelijk aan de maximale werkdruk van het aangesloten reservoir, vermeerderd met de overdruk veroorzaakt door de eventuele compressoren en pompen;
b) voor de elementen in contact met het ontspannen gas: de maximumdruk die na die ontspanner kan voorkomen;
3° eisen van maximaal toelaatbare druk (PS) en vervangtermijn voor buigbare vaste hydraulische slangen, voorzien van hun koppelingen:
a) ofwel zijn ze zo ontworpen en vervaardigd dat ze kunnen weerstaan aan een druk van:
1) 4 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) kleiner is dan 65;
2) 3 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) gelijk is aan of groter is dan 65;
dergelijke slangen worden ten minste vijf jaar na indienstneming vervangen door nieuwe;
b) ofwel mogen ze zijn ontworpen en vervaardigd voor een kleinere druk als ze sneller vervangen worden, of als ze na een bepaald aantal draaiuren automatisch buiten dienst gesteld worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;
c) ofwel mag hieromtrent de gebruiksaanwijzing van de fabrikant strikt gevolgd worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de gebruiksaanwijzing, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;
d) ofwel mag tenslotte een code van goede praktijk gevolgd worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de code van goede praktijk, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt.
4° de slangen voorzien van hun koppelingen en de vaste leidingen, worden, na het monteren, onderworpen aan een proefdruk gelijk aan 1,4 maal de maximale werkdruk met een minimum van 300 kPa; deze proef wordt zo uitgevoerd dat de dichtheid en ook de afwezigheid van vervormingen en van eventuele fouten die de veiligheid zouden kunnen schaden zo nauwkeurig mogelijk nagegaan worden;
mits akkoord van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, kunnen de hydrostatische druktesten vervangen worden door proeven met gas onder een druk van 1,2 maal de maximale werkdruk indien de pijpen bij de constructeur hydrostatisch werden getest op een druk van ten minste 1,5 maal de maximale werkdruk; Voor de aftapslangen voorzien van hun koppelingen aangesloten op de vloeibare fase is deze proef ten minste ieder jaar te hernieuwen; ze heeft plaats aan de maximale werkdruk;
5° de nodige maatregelen zijn getroffen om te voorkomen dat in de leidingen van de vloeibare fase een druk zou kunnen ontstaan die de druk PS van de leiding met meer dan 20 % overtreft;
De milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen kan andere maatregelen toestaan om te beletten dat overdrukken een onveilige toestand veroorzaken.
```

### flemish-vlarem-ii-1995 p-a732b6a0e8dee6ec7d6c2189 (context by lk-bd43e489-d6e6-4588-8c06-c434dd734ab1)

```text
§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-8a9c05863872fd03c8cd9894 (cited by lk-bd43e489-d6e6-4588-8c06-c434dd734ab1)

```text
ART. 5.16.1.6. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-d3888da469f4e3be5b7c1329 (cited by lk-bd43e489-d6e6-4588-8c06-c434dd734ab1)

```text
§ 1. Voor de installatieleidingen voor samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen gelden de volgende voorschriften :
1° de pijpen en hun koppelingen zijn vervaardigd uit buizen met eigenschappen die verenigbaar zijn met de druk- en temperatuursvoorwaarden en het vervoerde fluïdum; voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan dienen zij van staal te zijn met hoge lasbaarheid conform een norm bedoeld voor gassen onder druk; een ander materiaal dat de vermelde hoedanigheden evenveel waarborgt, mag eveneens worden gebruikt;
2° voor de vaste leidingen is de maximale werkdruk als volgt te bepalen :
a) voor de elementen in contact met niet ontspannen gassen (vloeibare fase en/of gasvormige fase), met uitzondering voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan, is de maximaal toelaatbare werkdruk ten minste gelijk aan de maximale werkdruk van het aangesloten reservoir, vermeerderd met de overdruk veroorzaakt door de eventuele compressoren en pompen;
b) voor de elementen in contact met het ontspannen gas : de maximumdruk die na die ontspanner kan voorkomen;
3° eisen van maximaal toelaatbare druk (PS) en vervangtermijn voor buigbare vaste hydraulische slangen, voorzien van hun koppelingen :
a) ofwel dienen ze zo te zijn ontworpen en vervaardigd dat ze kunnen weerstaan aan een druk van :
1) 4 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) kleiner is dan 65;
2) 3 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) gelijk is aan of groter is dan 65;
dergelijke slangen dienen ten minste vijf jaar na indienstneming vervangen door nieuwe;
b) ofwel mogen ze zijn ontworpen en vervaardigd voor een kleinere druk als ze sneller vervangen worden, of als ze na een bepaald aantal draaiuren automatisch buiten dienst gesteld worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;
c) ofwel mag hieromtrent de gebruiksaanwijzing van de fabrikant strikt gevolgd wordt; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de gebruiksaanwijzing, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;
d) ofwel mag tenslotte een code van goede praktijk gevolgd worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de code van goede praktijk, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt.
4° de slangen voorzien van hun koppelingen en de vaste leidingen, worden, na het monteren, onderworpen aan een proefdruk gelijk aan 1,4 maal de maximale werkdruk met een minimum van 300 kPa; deze proef wordt zo uitgevoerd dat de dichtheid en ook de afwezigheid van vervormingen en van eventuele fouten die de veiligheid zouden kunnen schaden zo nauwkeurig mogelijk nagegaan worden;
mits akkoord van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, kunnen de hydrostatische druktesten vervangen worden door proeven met gas onder een druk van 1,2 maal de maximale werkdruk indien de pijpen bij de constructeur hydrostatisch werden getest op een druk van ten minste 1,5 maal de maximale werkdruk; Voor de aftapslangen voorzien van hun koppelingen aangesloten op de vloeibare fase is deze proef ten minste ieder jaar te hernieuwen; ze heeft plaats aan de maximale werkdruk;
5° de nodige maatregelen zijn getroffen om te voorkomen dat in de leidingen van de vloeibare fase een druk zou kunnen ontstaan die de druk PS van de leiding met meer dan 20 % overtreft;
De milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen kan andere maatregelen toestaan om te beletten dat overdrukken een onveilige toestand veroorzaken.
```

### flemish-vlarem-ii-1995 p-e445e7821cb9408b55597320 (context by lk-bd43e489-d6e6-4588-8c06-c434dd734ab1)

```text
§2. Alle onderdelen van de installatie, zoals afsluitkranen, ontspanners, kleppen, ventielen, slangen, dichtingen, zijn ontworpen en vervaardigd rekening houdend met de eigenschappen van het gebruikte gas.
```

### flemish-vlarem-ii-1995 p-33d30e0258ba99e1d11f7d37 (context by lk-bd43e489-d6e6-4588-8c06-c434dd734ab1)

```text
§ 2. Alle onderdelen van de installatie, zoals afsluitkranen, ontspanners, kleppen, ventielen, slangen, dichtingen, zijn ontworpen en vervaardigd rekening houdend met de eigenschappen van het gebruikte gas.
```

### flemish-vlarem-ii-1995 p-72266b342b6e3c5927225b00 (cited by lk-bd43e489-d6e6-4588-8c06-c434dd734ab1)

```text
§3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en artikel 5.17.3.1.7 echter vervangen door de norm NBN D 51-006 “Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen”.
```

### flemish-vlarem-ii-1995 p-2f93e72319af4fe25d235fa4 (cited by lk-bd43e489-d6e6-4588-8c06-c434dd734ab1)

```text
§4. Paragraaf 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009.
```

### flemish-vlarem-ii-1995 p-da13fe2138ddc642a311ed9d (cited by lk-bd43e489-d6e6-4588-8c06-c434dd734ab1)

```text
§ 3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en de bepalingen van artikel 5.16.1.7 echter vervangen door de norm NBN D 51-006 « Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen.
```

### flemish-vlarem-ii-1995 p-97bec8d205a23630325cd0a6 (cited by lk-bd43e489-d6e6-4588-8c06-c434dd734ab1)

```text
§ 4. De bepalingen van de paragrafen 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009.
```

### flemish-vlarem-ii-1995 p-7ab08eeb4a18321553821fce (context by lk-bd43e489-d6e6-4588-8c06-c434dd734ab1)

```text
ART. 5.17.3.1.7. (vanaf 2015-06-01)
Voor ondergrondse gasreservoirs en gasleidingen gekoppeld aan deze reservoirs, geplaatst na 1 januari 2009, gelden bijkomend de volgende voorschriften:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de installatie, de bekleding en de uitrusting worden uitgevoerd volgens een code van goede praktijk;
2° bij gevaar voor overstroming of hoge waterstand worden de nodige voorzieningen aangebracht om te beletten dat een reservoir zou worden opgelicht;
3° de vereiste maatregelen worden getroffen om de ondergrondse reservoirs en leidingen maximaal te beschermen tegen mechanische beschadiging;
4° de ondergrondse houders worden met een ten minste 50 cm dikke laag grond of een ander aangepast inert materiaal bedekt. Voor LPG-houders met een maximaal inhoudsvermogen van 5.000 l volstaat een bedekking van 30 cm in plaats van 50 cm, mits de bovenzijde van de houder over de gehele lengte en over voldoende breedte tegen graafwerken wordt beschermd door een oordeelkundig geplaatst kunststofnet.
De ondergrondse metalen reservoirs en leidingen worden voorzien van een bekleding met een totale diëlektrische weerstand van ten minste 10 kV.
Vóór de plaatsing van een metalen houder en de erbij horende leidingen:
a) binnen een waterwingebied of een beschermingszone type I of II,
of
b) in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn,
wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5. Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief". De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van bovenvernoemde bepaling van corrosiviteit mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
Kathodische bescherming:
1° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek "weinig corrosief" is, is kathodische bescherming niet noodzakelijk.
Bij kathodische bescherming wordt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal gebracht van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt dit potentiaal ten minste -950 mV.
Bij kathodische bescherming zijn de bovengrondse leidingen geïsoleerd van de ondergrondse leidingen.
5° nadat het reservoir in de uitgraving is geplaatst en alvorens hij wordt bedekt, gaat de milieudeskundige in de discipline bodemcorrosie na of de bekleding van het reservoir nog in goede staat verkeert en of de diëlektrische weerstand ervan voldoende is; indien dit niet het geval is, wordt de oorzaak opgespoord en verholpen, waarna de diëlektrische weerstand opnieuw wordt gemeten; teneinde de bekleding niet te beschadigen, mag bij een controlemeting niet getest worden op een hogere diëlektrische weerstand dan de door de constructeur gewaarborgde diëlektrische weerstand;
```

### flemish-vlarem-ii-1995 p-b8685eeb55de17fb2d2ed40d (context by lk-bd43e489-d6e6-4588-8c06-c434dd734ab1)

```text
ART. 5.16.1.7. (vanaf 2015-06-01)
...
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (context by lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-8de4c898266316b00a8a4a4b (cited by lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-477abe92d5c5e8c01d510586 (context by lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-f306875d92221782b826f12f (context by lk-d2604189-55bb-4ebc-9e04-d7a606ccf81a)

```text
ART. 3.2.3.2. (vanaf 2014-10-04)
De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden.
```

### flemish-vlarem-ii-1995 p-161658459248d49218d28d1e (cited by lk-d2604189-55bb-4ebc-9e04-d7a606ccf81a)

```text
ART. 3.2.3.4. (vanaf 2014-10-04)
De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten.
Deze besluiten worden door de exploitant ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-16812f29051c0beab89aacdb (context by lk-d2604189-55bb-4ebc-9e04-d7a606ccf81a)

```text
ART. 4.1.9.2.7. (vanaf 2014-10-04)
```

