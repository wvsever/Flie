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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 }
]
```

## lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385

- inputSha256: `165a49a3ff8903ce21ae1b6ed50ec0723ddd6212f14628d5a087901b351963a3`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-dc6905821748d417dd27e29b (context), ghent-works-execution-police-regulation/p-c38a2411c7e029c8201065fe (cited), ghent-works-execution-police-regulation/p-5a4213e33637a3077b4ba3ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385","kind":"prohibition","title":"Ghent police regulation on the execution of works, art. 7 (wording after the 2023 amendment): throwing away or leaving waste or material from the works on the public road or letting it into drainage is prohibited; uncontaminated dewatering water is preferably returned into the soil, otherwise discharged into surface water, an artificial rainwater drain or a rainwater pipe, and into the public sewer only when best available techniques allow no other way; the contractor sprays demolition works and rubble against dust and cleans the public road without delay when the works or site transport soil it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-c38a2411c7e029c8201065fe","quote":"Het is verboden afval of materiaal afkomstig van de werken weg te gooien of achter\nte laten op de openbare weg of te laten terechtkomen in afwateringsinrichtingen."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-c38a2411c7e029c8201065fe","quote":"Niet-verontreinigd bemalingswater moet bij voorkeur opnieuw in de bodem\ngebracht worden. Wanneer dat redelijkerwijs niet mogelijk is, moet het niet-\nverontreinigd bemalingswater geloosd worden in een oppervlaktewater, een\nkunstmatige afvoerweg voor hemelwater of een leiding voor hemelwater. Het lozen\nin de openbare riolering is slechts toegestaan wanneer het conform de beste\nbeschikbare technieken niet mogelijk is zich op een andere manier van het water\nte ontdoen."},{"id":"e3","sourceId":"ghent-works-execution-police-regulation","passageId":"p-c38a2411c7e029c8201065fe","quote":"De aannemer is verplicht afbraakwerken en puin te besproeien ten einde het opjagen\nvan stof te vermijden.\nAls de openbare weg door de werken of door vervoer van of naar de bouwwerf\nbevuild wordt, moet de aannemer hem onverwijld schoonmaken."}],"actor":{"text":"The contractor (aannemer) and anyone handling waste or dewatering water from works in Ghent.","evidenceIds":["e1","e3"]},"action":{"text":"Does not throw away or leave waste or material from the works on the public road or let it enter drainage; returns uncontaminated dewatering water preferably to the soil; sprays demolition works and rubble against dust; cleans the public road without delay when soiled by the works or site transport.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"If returning uncontaminated dewatering water to the soil is not reasonably possible, it is discharged into surface water, an artificial rainwater drain or a rainwater pipe.","evidenceIds":["e2"]}],"exceptions":[{"text":"Discharge into the public sewer only when, under best available techniques, no other way of disposing of the water is possible.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","The dewatering-water order resembles but does not match the cascade of VLAREM II art. 5.53.6.1.3, § 1 (version from 8 April 2025, read for this review): that cascade puts limiting the extracted volume first and useful use second, then discharge into surface water, an artificial rainwater drain or the rainwater part of a separate sewer, and the public sewer last, while the municipal text starts with returning the water into the soil and names neither limiting the volume nor useful use. VLAREM II (see also art. 6.2.2.1.2, § 5) sets the regional conditions; the municipal text does not replace a permit or notification. Which amendment introduced the dewatering paragraph is not shown in the copy.","LR5 improvement 2026-12-24: split into lk-7fe88dc0-f471-49a4-abbf-d74b12e8df1c (waste and material ban), lk-89504bf9-ff9e-4147-b05e-da7855acc4f0 (dewatering-water order, with the corrected VLAREM II comparison), lk-d6923052-10af-440f-aeb4-a8f97e35681e (dust spraying) and lk-c4ad329b-4bec-4089-9823-e1a96056ce28 (road cleaning) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found this record compound (ATOMICITY, MAJOR). This record is kept unchanged as history; its successors carry the corrections."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining four independently amendable rules of art. 7 with different actors and triggers (waste and material ban; dewatering-water order; contractor's dust spraying; contractor's road cleaning). Two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) asked for a split. Original meaning and history are kept.","successorIds":["lk-7fe88dc0-f471-49a4-abbf-d74b12e8df1c","lk-89504bf9-ff9e-4147-b05e-da7855acc4f0","lk-d6923052-10af-440f-aeb4-a8f97e35681e","lk-c4ad329b-4bec-4089-9823-e1a96056ce28"]}}
```

## lk-4befe027-2b1c-434e-aac1-d95bf3acf874

- inputSha256: `bc72412c9f4db34881d489455c1f0a1c28830e1e57ff6518d4c1142959a14083`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-27d96df0f92d568c1216d5fe (context), ghent-works-execution-police-regulation/p-3612cafe1d032664333c1a42 (cited), ghent-works-execution-police-regulation/p-9e22508a80e4cb80c521558d (context), ghent-works-execution-police-regulation/p-dc6905821748d417dd27e29b (cited), ghent-works-execution-police-regulation/p-c38a2411c7e029c8201065fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4befe027-2b1c-434e-aac1-d95bf3acf874","kind":"obligation","title":"Ghent police regulation on the execution of works, arts. 4 and 6: excavations are shored to prevent movement of the road or underground pipes and to prevent accidents; works that may spread dust or waste onto surrounding properties or the public road start only after impermeable screens are in place, save an exception granted by the mayor","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-3612cafe1d032664333c1a42","quote":"De uitgravingen moeten gestut worden om beweging in de weg of de ondergrondse\nleidingen te beletten en om ongevallen te voorkomen."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-dc6905821748d417dd27e29b","quote":"Behoudens uitzondering toegestaan door de burgemeester, mogen de werken\ndie stof of afval op de omringende eigendommen of op de openbare weg kunnen\nverspreiden, slechts aangevat worden na het aanbrengen van ondoordringbare\nschermen."}],"actor":{"text":"Whoever carries out excavations or dust- or waste-producing works.","evidenceIds":["e1","e2"]},"action":{"text":"Shores excavations to prevent movement in the road or underground pipes and accidents; places impermeable screens before starting works that may spread dust or waste onto surrounding properties or the public road.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The screen requirement yields to an exception granted by the mayor.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","LR5 improvement 2026-12-24: split into lk-5e284861-b8e9-4dce-9ffe-2aa981b3b745 (art. 4, shoring) and lk-858cdf60-be4f-479a-ab5c-240473cd7a36 (art. 6, screens with the mayor's exception) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found this record compound (ATOMICITY, MAJOR). This record is kept unchanged as history; its successors carry the corrections."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining two separate articles with different triggers: art. 4 (shoring of excavations, no exception) and art. 6 (impermeable screens before dust- or waste-producing works, save the mayor's exception). Two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) asked for a split. Original meaning and history are kept.","successorIds":["lk-5e284861-b8e9-4dce-9ffe-2aa981b3b745","lk-858cdf60-be4f-479a-ab5c-240473cd7a36"]}}
```

## lk-75bfcb40-92bc-4b9c-959c-ed57b1714d15

- inputSha256: `2efcc77504faeceea3779633f7307f9f8fa6c7e3f5d350ae63cf1b1359a8584a`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-83bbcc458605bcf5a8a50d8e (context), ghent-works-execution-police-regulation/p-4882cf8abb994123fc980afb (cited), ghent-works-execution-police-regulation/p-db1cc38212a8dc9c781a43f0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-75bfcb40-92bc-4b9c-959c-ed57b1714d15","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 1: all possible precautions are taken so that passers-by and neighbours are not injured, soiled or hindered, traffic safety is not endangered and the public road is not damaged or soiled; for new buildings and major renovations a hoarding at least 2.40 m high is erected, if possible sloping outward at 45° at the top, with doors that do not open outward, have locks and are closed every day at the end of the working day","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-4882cf8abb994123fc980afb","quote":"Alle mogelijke voorzorgen dienen te worden genomen om te beletten dat\nvoorbijgangers en omwonenden worden gewond, bevuild of gehinderd of dat\nhet gemak en de veiligheid van het verkeer in het gedrang wordt gebracht en\nde openbare weg wordt beschadigd en/of bevuild."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-4882cf8abb994123fc980afb","quote":"Bij nieuwbouw en belangrijke verbouwingswerken moet een afsluiting van tenminste\n2m40 hoog opgericht worden, zo mogelijk bovenaan naar buiten hellend in een hoek\nvan 45°. De deuren aangebracht in de afsluiting mogen niet naar buiten opengaan;\nze moeten voorzien zijn van sloten en worden iedere dag gesloten bij het beëindigen\nvan de werkdag."}],"actor":{"text":"Whoever carries out works in Ghent (the regulation names no specific actor in art. 1).","evidenceIds":["e1"]},"action":{"text":"Takes all possible precautions to prevent passers-by and neighbours being injured, soiled or hindered, traffic convenience and safety being endangered and the public road being damaged or soiled.","evidenceIds":["e1"]},"conditions":[{"text":"For new buildings and major renovation works: a hoarding of at least 2.40 m high, sloping outward at 45° at the top where possible; its doors do not open outward, have locks and are closed every day at the end of the working day.","evidenceIds":["e2"]}],"quantities":[{"text":"Hoarding height at least 2.40 m; top slope 45°.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","What counts as 'belangrijke verbouwingswerken' is not defined.","LR5 improvement 2026-12-24: split into lk-ac50eb13-9a64-4957-b81b-1437399903dd (general precautions) and lk-92142b5f-e688-4514-bacd-51d31fdf34b4 (hoarding for new buildings and major renovations) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found this record compound (ATOMICITY, MAJOR). This record is kept unchanged as history; its successors carry the corrections."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the general precaution duty of art. 1 with the separate hoarding duty for new buildings and major renovations, which it filed as a condition. Two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) asked for a split. Original meaning and history are kept.","successorIds":["lk-ac50eb13-9a64-4957-b81b-1437399903dd","lk-92142b5f-e688-4514-bacd-51d31fdf34b4"]}}
```

## lk-7fe88dc0-f471-49a4-abbf-d74b12e8df1c

- inputSha256: `1580c4d3d0f52ee0293bf6c124faf5a325d5e1b7fe03dd93af4e8438563e100e`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-dc6905821748d417dd27e29b (context), ghent-works-execution-police-regulation/p-c38a2411c7e029c8201065fe (cited), ghent-works-execution-police-regulation/p-5a4213e33637a3077b4ba3ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7fe88dc0-f471-49a4-abbf-d74b12e8df1c","kind":"prohibition","title":"Ghent police regulation on the execution of works, art. 7, first paragraph (wording after the 2023 amendment): throwing away or leaving waste or material from the works on the public road, or letting it end up in drainage facilities, is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-c38a2411c7e029c8201065fe","quote":"Het is verboden afval of materiaal afkomstig van de werken weg te gooien of achter\nte laten op de openbare weg of te laten terechtkomen in afwateringsinrichtingen."}],"actor":{"text":"Anyone carrying out or involved in works in Ghent (the first paragraph of art. 7 names no actor).","evidenceIds":["e1"]},"action":{"text":"Does not throw away or leave waste or material from the works on the public road and does not let it end up in drainage facilities ('afwateringsinrichtingen').","evidenceIds":["e1"]},"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from the compound record lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the prohibition of the first paragraph of art. 7 only. Quotations re-checked against the archived text.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385","evidenceIds":["e1"],"note":"Atomic successor: art. 7, first paragraph (waste and material ban)."}]}
```

## lk-89504bf9-ff9e-4147-b05e-da7855acc4f0

- inputSha256: `03f0d154a22f7dbc78d491e1aa3c9e66190e2d59765b8175fdb243a33973388c`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-dc6905821748d417dd27e29b (context), ghent-works-execution-police-regulation/p-c38a2411c7e029c8201065fe (cited), ghent-works-execution-police-regulation/p-5a4213e33637a3077b4ba3ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89504bf9-ff9e-4147-b05e-da7855acc4f0","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 7, second paragraph (wording after the 2023 amendment): uncontaminated dewatering water is preferably returned into the soil; where that is not reasonably possible it is discharged into surface water, an artificial rainwater drain or a rainwater pipe; discharge into the public sewer is allowed only when, under best available techniques, there is no other way to dispose of the water","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-c38a2411c7e029c8201065fe","quote":"Niet-verontreinigd bemalingswater moet bij voorkeur opnieuw in de bodem\ngebracht worden."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-c38a2411c7e029c8201065fe","quote":"Wanneer dat redelijkerwijs niet mogelijk is, moet het niet-\nverontreinigd bemalingswater geloosd worden in een oppervlaktewater, een\nkunstmatige afvoerweg voor hemelwater of een leiding voor hemelwater."},{"id":"e3","sourceId":"ghent-works-execution-police-regulation","passageId":"p-c38a2411c7e029c8201065fe","quote":"Het lozen\nin de openbare riolering is slechts toegestaan wanneer het conform de beste\nbeschikbare technieken niet mogelijk is zich op een andere manier van het water\nte ontdoen."}],"actor":{"text":"Whoever disposes of uncontaminated dewatering water from works in Ghent (the paragraph names no actor).","evidenceIds":["e1"]},"action":{"text":"Returns uncontaminated dewatering water into the soil by preference.","evidenceIds":["e1"]},"conditions":[{"text":"If returning it into the soil is not reasonably possible, the uncontaminated dewatering water is discharged into surface water, an artificial rainwater drain or a rainwater pipe.","evidenceIds":["e2"]},{"text":"Discharge into the public sewer is the last option: it is allowed only when, under best available techniques, it is not possible to dispose of the water in another way.","evidenceIds":["e3"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from the compound record lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the dewatering-water order of the second paragraph of art. 7 only. Quotations re-checked against the archived text. The VLAREM II comparison was corrected: returning the water into the ground is part of the first regional step (art. 5.53.6.1.3, § 2), and only useful use (step 2) and limiting the volume are absent from art. 7.","The municipal order resembles but does not match the dewatering cascade of VLAREM II art. 5.53.6.1.3 (version from 8 April 2025, listed as current '08/04/2025 - ...' in the archived Codex Vlaanderen consolidation of 13 December 2026, flemish-vlarem-ii-1995-codex-2026-12-13, passages p-883da8326431dfea955dddd4 to p-51e15e1bc7bad57c3a8bb6c2): § 1 sets, in order of priority, step 1 limiting the extracted volume of dewatering water as set in § 2, step 2 useful use (§ 3), step 3 discharge into surface water, an artificial rainwater drain or the part of a separate sewer intended for rainwater (§ 4), and step 4 discharge into the public sewer (§ 5); § 2 says the net extracted volume is 'maximaal beperkt of maximaal weer in de ondergrond gebracht', so returning the water into the ground belongs to the first regional step, and § 5 allows the public sewer only where best available techniques leave no other way. Art. 7 starts with returning the water into the soil, does not name limiting the volume or useful use, and names 'een leiding voor hemelwater' rather than the rainwater part of a separate sewer. VLAREM II sets the regional conditions; the municipal text does not replace a permit or notification. Which amendment introduced the dewatering paragraph is not shown in the copy.","The regulation does not define 'niet-verontreinigd bemalingswater'.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385","evidenceIds":["e1"],"note":"Atomic successor: art. 7, second paragraph (dewatering-water order)."}]}
```

## lk-93cf6fce-dd0b-434a-b3f2-215023fbc526

- inputSha256: `8f40f639a7ae326d3cbcb495e4d8904bbed9809e0950cbfe666c944ba26ab3f9`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-bffe24dce684bc21b33769d5 (context), ghent-public-domain-works-tax-2026/p-78d7b7494c6d3380331c8693 (cited), ghent-public-domain-works-tax-2026/p-187f29a3b8ad3a108e64514a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93cf6fce-dd0b-434a-b3f2-215023fbc526","kind":"exception","title":"Ghent public-domain works occupation tax 2026, art. 6 (version from 1 February 2026): the first calendar day from the permitted (or duly notified later) start is exempt from the base tax and the parking-strip surcharge, but not for a site that started without a permit, and again for the same location only after the last occupation ended 3 months earlier; occupations by Groep Gent, recognised worship and social housing projects (pro rata for mixed projects) are exempt for the first three assessment years, as are occupations covered by a cooperation agreement that expressly grants the exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de basisbelasting en de toeslag ingenomen parkeerstrook voor de\neerste kalenderdag te rekenen vanaf de aanvangsdatum van de werf voorzien in de\nvergunning, of vanaf de latere startdatum indien deze conform Artikel 3 werd gemeld. De werf\ndie start zonder vergunning kan niet genieten van deze vrijstelling, zelfs al zou zij later alsnog\neen vergunning verkrijgen. Om opnieuw voor eenzelfde locatie van deze vrijstelling te genieten,\nmoet de laatste inname reeds 3 maanden beëindigd zijn."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de belasting voor de innames:\na. door leden van Groep Gent\nb. door de erkende erediensten waar Stad Gent verplicht is de tekorten bij te passen conform\nhet Decreet betreffende de materiële organisatie en werking van de erkende erediensten,\nc. die plaatsvinden in het kader van een sociaal woonproject zoals bedoeld in Artikel 2.§ 5.\nWanneer de inname om een gemengd bouwproject gaat, is de vrijstelling pro rata van\ntoepassing in verhouding tot de bruto vloeroppervlakte.\nDeze vrijstellingen zijn beperkt tot de eerste drie aanslagjaren waarin de werf loopt."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de belasting voor innames die zijn opgenomen en afgebakend in een\nsamenwerkingsovereenkomst of addendum aan een dergelijke samenwerkingsovereenkomst,\nvoor zover daarin uitdrukkelijk de vrijstelling van deze belasting is voorzien als aandeel van de\nStad Gent in de samenwerking, en dit tegenover de uitzonderlijke, concrete inspanningen of\ninvesteringen van de aannemer of bouwheer in functie van het MinderHinder-beleid of andere"},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Artikel 6. Vrijstellingen [gewijzigd gemeenteraad januari 2026; treedt in werking 01/02/2026]"}],"actor":{"text":"Taxpayers for occupations of the public domain for works in Ghent (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Are exempt from the base tax and the parking-strip surcharge for the first calendar day counted from the permitted start date, or from a later start date notified under art. 3.","evidenceIds":["e1"]},"conditions":[{"text":"A site that starts without a permit cannot benefit, even if a permit is obtained later; for the same location the exemption applies again only if the last occupation ended at least 3 months earlier.","evidenceIds":["e1"]}],"exceptions":[{"text":"Full exemption for occupations by members of Groep Gent, by recognised worship institutions whose deficits the city must cover, and for social housing projects (pro rata to gross floor area for mixed projects), limited to the first three assessment years of the site; and for occupations defined in a cooperation agreement or addendum that expressly grants this exemption as the city's share against the contractor's or client's exceptional efforts for the MinderHinder policy or other city policy objectives.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Art. 6 marked as amended by the council in January 2026, in force 1 February 2026.","evidenceIds":["e4"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","LR5 improvement 2026-12-24: split into lk-f48c9d03-4b3e-489c-b8b2-957176d15830 (one-day exemption), lk-db0f7221-43a8-4274-a64d-af8a5f5af37f (Groep Gent, worship and social housing, with the art. 2 definition) and lk-893616b6-6385-4a72-b7c5-30ab4510e8de (cooperation agreement) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found this record compound (ATOMICITY, MAJOR). This record is kept unchanged as history; its successors carry the corrections."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining three independent exemptions of art. 6 with different beneficiaries, triggers and extents (one-day exemption; Groep Gent, worship and social housing exemption limited to three assessment years; cooperation-agreement exemption), with the second and third filed as an exception to the first. Two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) asked for a split. Original meaning and history are kept.","successorIds":["lk-f48c9d03-4b3e-489c-b8b2-957176d15830","lk-db0f7221-43a8-4274-a64d-af8a5f5af37f","lk-893616b6-6385-4a72-b7c5-30ab4510e8de"]}}
```

## lk-aa19facf-60a6-4907-87de-0c497303fbd5

- inputSha256: `2f4b31bbe13e7bc2d860b3974582be287d6185d201700d4329fb4c281e4383d0`
- dependencyDigests: `{"lk-4a39188c-ed04-4655-b3e9-187007d8d19c": "f9608e18045e10601d5afe1796a92aaf8629ad490b44406eb9777a8eafabb834", "lk-b4fbffc8-606a-41f7-8647-b0eff378670b": "716d8111ed59a0dee16fe1818fdedd477fda39dbef0b0ee010153d400c40dae5"}`
- passages: ghent-works-execution-police-regulation/p-ffed25ab68a9f5388834b10b (context), ghent-works-execution-police-regulation/p-7c625551aba8685cd5784181 (cited), ghent-works-execution-police-regulation/p-0f7ed3412bf88e27e3623301 (context), ghent-public-road-occupation-police-regulation/p-730d9301a23e40d2e147cf3c (context), ghent-public-road-occupation-police-regulation/p-335f73dac3e5810809d55969 (cited), ghent-public-road-occupation-police-regulation/p-f314f8f27704d7f778bca723 (context), ghent-public-road-occupation-police-regulation/p-279673d9e1ec0cd8532513a9 (context), ghent-public-road-occupation-police-regulation/p-e49ee7b1d5cfaed702659469 (cited), ghent-public-road-occupation-police-regulation/p-62d0062aa4ea2d64879c3f65 (context), ghent-public-road-occupation-police-regulation/p-cb19bc4a7fae699348ae3d6c (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-aa19facf-60a6-4907-87de-0c497303fbd5","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 10, first and second paragraphs: works on the public road and works involving a private occupation of the public road are allowed only with a prior permit from the mayor, as provided in the police regulation on private occupation of the public road or public domain, which may set conditions to keep hindrance for road users and residents to a minimum; under that regulation no separate occupation permit is needed where another decision of the competent authority, such as the environmental permit, already expressly includes the authorisation, and art. 1bis, § 2 exempts listed occupations","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"De werken op de openbare weg, alsook de werken die gepaard gaan met een\nprivatieve ingebruikneming van de openbare weg, zijn slechts toegelaten mits een\nvoorafgaande vergunning, afgeleverd door de burgemeester, zoals bepaald in het\npolitiereglement op de privatieve inname van de openbare weg of het openbaar\ndomein."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"In deze vergunning kunnen voorwaarden opgelegd worden teneinde de hinder tot\neen minimum te beperken, zowel voor de weggebruikers als voor de omwonenden."},{"id":"e3","sourceId":"ghent-public-road-occupation-police-regulation","passageId":"p-335f73dac3e5810809d55969","quote":"§1. Niemand mag de openbare weg of het openbaar domein van of in beheer van\nde Stad Gent op privatieve wijze innemen zonder voorafgaande schriftelijke\nvergunning van de bevoegde overheid, tenzij de inname overeenkomstig artikel\n1bis,§2 van dit reglement vrijgesteld is van vergunning."},{"id":"e4","sourceId":"ghent-public-road-occupation-police-regulation","passageId":"p-e49ee7b1d5cfaed702659469","quote":"§1. Een afzonderlijke vergunning voor de privatieve inname van de openbare weg\nof het openbaar domein is niet vereist wanneer de toelating op basis van\nonderhavig reglement reeds uitdrukkelijk opgenomen is in een ander besluit van de\nbevoegde overheid, zoals de omgevingsvergunning."},{"id":"e5","sourceId":"ghent-public-road-occupation-police-regulation","passageId":"p-cb19bc4a7fae699348ae3d6c","quote":"§3. Dit reglement doet geen afbreuk aan de specifieke regels die van toepassing\nkunnen zijn op bepaalde innames van de openbare weg of het openbaar domein,\nzoals nut- en infrastructuurwerken, bouwwerven,"}],"actor":{"text":"Whoever carries out works on the public road, or works involving a private occupation of the public road, in Ghent.","evidenceIds":["e1"]},"action":{"text":"Carries out such works only with a prior permit issued by the mayor, as provided in the police regulation on private occupation of the public road or public domain.","evidenceIds":["e1"]},"conditions":[{"text":"The permit may set conditions to keep hindrance to a minimum, for road users as well as residents.","evidenceIds":["e2"]}],"exceptions":[{"text":"Art. 10 refers to the permit 'zoals bepaald in' the private-occupation police regulation. Under that regulation nobody may privately occupy the public road or public domain of or managed by the city without prior written permission unless the occupation is exempt under its art. 1bis, § 2 (art. 1, § 1), and no separate occupation permit is required where the authorisation under that regulation is already expressly included in another decision of the competent authority, such as the environmental permit (art. 1bis, § 1).","evidenceIds":["e3","e4"]},{"text":"The private-occupation regulation leaves unaffected the specific rules that may apply to certain occupations of the public road or public domain, such as utility and infrastructure works and building sites (art. 1, § 3).","evidenceIds":["e5"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","Private-occupation police regulation: City of Ghent, 'Politiereglement op de privatieve inname van de openbare weg of het openbaar domein' (chapter 6; council 19 March 1990, amended 21 March 2005, 24 March 2014, 24 November 2014, 20 February 2017 and 20 December 2021, last published 22 December 2021), archived as ghent-public-road-occupation-police-regulation; later amendments not verified.","LR5 improvement 2026-12-24: split from the compound record lk-3429a2d5-47c0-4e63-b348-be7c61595bf6, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the general prior-permit rule of the first two paragraphs of art. 10 only. Quotations re-checked against the archived text. Following the same reviews (EXCEPTIONS, MAJOR), the exemptions of art. 1bis of the private-occupation police regulation are added from that archived text.","Whether the exemptions of art. 1bis also lift the art. 10 permit duty for works on the public road that involve no private occupation is not stated in either text. Art. 1bis, § 1 is also stated in lk-4a39188c-ed04-4655-b3e9-187007d8d19c and the list of art. 1bis, § 2 in lk-b4fbffc8-606a-41f7-8647-b0eff378670b; the utility annual permit of art. 10 is a separate successor.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3429a2d5-47c0-4e63-b348-be7c61595bf6","evidenceIds":["e1"],"note":"Atomic successor: art. 10, first and second paragraphs (prior permit from the mayor)."},{"type":"DEPENDS_ON","target":"lk-4a39188c-ed04-4655-b3e9-187007d8d19c","evidenceIds":["e1","e3","e4"],"note":"Art. 10 requires the permit 'zoals bepaald in het politiereglement op de privatieve inname'; the target states that regulation's permit duty (art. 1) and the art. 1bis, § 1 rule that no separate permit is needed where another decision already includes it."},{"type":"DEPENDS_ON","target":"lk-b4fbffc8-606a-41f7-8647-b0eff378670b","evidenceIds":["e1","e3"],"note":"Art. 1, § 1 of the private-occupation regulation makes the permit duty yield to the exemptions of its art. 1bis, § 2, which the target lists."}]}
```

## lk-aee653a9-f834-468a-9715-51efc863e3ad

- inputSha256: `84d1015bf7faee95afe618561ccdb0c2e7d1fbc260f9cc3e0f898599966cfc25`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context), ghent-public-domain-works-tax-2026/p-3e07410383b2dc4ba49bb2f4 (cited), ghent-public-domain-works-tax-2026/p-8df0d2472e57c4da48909bc8 (cited), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context), ghent-public-domain-works-tax-2026/p-cf2ce98eeec874c041a78cad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aee653a9-f834-468a-9715-51efc863e3ad","kind":"obligation","title":"Ghent public-domain works occupation tax 2026, art. 3: the tax is computed from the duration and area of the occupation, the parking strip taken and traffic-flow hindrance; successive overlapping occupations at the same location count as one site; start, end and area are presumed to be those in the site permit unless proven otherwise; a later start counts only from a request to change the permit start made before the permitted start, an earlier end only from a request to stop the permit made after the occupation fully ended, and the permit's number of calendar days counts only if the start and end were notified in writing to the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"De belasting wordt berekend in functie van de duur en de oppervlakte van de inname van het\nopenbaar domein, de ingenomen parkeerstrook en de doorstromingshinder. De\nopeenvolgende overlappende inname van het openbaar domein door eenzelfde of\nverschillende aannemers op eenzelfde locatie of adres wordt beschouwd als één werf."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Er wordt vermoed – tenzij het tegendeel bewezen wordt – dat het begin, het einde en de\noppervlakte van de inname overeenkomen met wat in de werfvergunning(en) is vastgelegd."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Met het later starten van de werf kan slechts rekening worden gehouden vanaf het verzoek aan\nde bevoegde administratie, vóór de vergunde start van de inname, om de aanvangsdatum van\nde vergunning te wijzigen. Met het vroeger beëindigen van de werf kan slechts rekening\nworden gehouden vanaf het verzoek aan de bevoegde administratie, nà de volledige\nbeëindiging van de inname, om de vergunning vroegtijdig stop te zetten."},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Met het op de vergunning vermelde aantal kalenderdagen kan slechts rekening worden\ngehouden op voorwaarde van de schriftelijke melding van de start en het einde van de inname\naan de bevoegde Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte.\nDeze kennisgeving gebeurt conform de verdere bepalingen opgenomen in de\nvergunningsvoorwaarden."},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Voor het berekenen van de belasting wordt de oppervlakte in vierkante meter afgerond naar\nde bovenliggende vierkante meter. De oppervlaktes in lopende meters worden afgerond naar\nde bovenliggende meter."},{"id":"e6","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e7","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"},{"id":"e8","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-8df0d2472e57c4da48909bc8","quote":"Indien een grotere oppervlakte wordt ingenomen dan in de vergunning wordt vermeld, dan\nwordt bij de berekening van de belasting de oppervlakte in aanmerking genomen die in het\nproces-verbaal staat vermeld."}],"actor":{"text":"The City of Ghent assessing the tax on occupation of the public domain for works, and the taxpayer whose site occupation is assessed.","evidenceIds":["e1"]},"action":{"text":"The tax is calculated on the duration and area of the occupation, the parking strip taken and traffic-flow hindrance; successive overlapping occupations by the same or different contractors at the same location or address count as one site.","evidenceIds":["e1"]},"conditions":[{"text":"Start, end and area are presumed, unless the contrary is proven, to match the site permit(s); a larger area than permitted is taxed on the area in the official report.","evidenceIds":["e2","e8"]},{"text":"A later start is taken into account only from a request to the competent administration, before the permitted start, to change the permit start date; an earlier end only from a request, after the occupation has fully ended, to stop the permit early.","evidenceIds":["e3"]},{"text":"The number of calendar days on the permit is taken into account only on condition of written notification of the start and end of the occupation to the Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte, as further set in the permit conditions.","evidenceIds":["e4"]}],"timing":[{"text":"The copy states validity from 1 February 2026 to 31 December 2026 and no validity from 1 January 2027.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"Areas in square metres are rounded up to the next square metre and lengths in running metres to the next metre.","evidenceIds":["e5"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","The taxpayer in 2026 is the 'bouwheer' (art. 5, not in this batch's passages); a contractor applying as 'bouwheer' is irrefutably the taxpayer, and all listed persons are jointly liable. Whether the contractor or the client sends the start and end notices is not stated in art. 3; the permit conditions govern the notice.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","LR5 improvement 2026-12-24: split into lk-56288edb-65e4-4c4a-948f-8244ef2620bf (basis and one-site rule), lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d (presumption and official-report area, including occupations without a valid permit), lk-b1190254-123a-41c3-8971-97d0eed7b8d9 (rounding), lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d (later-start and earlier-end requests) and lk-314f8d31-a053-4599-8b8d-ff6dac47de10 (written start and end notification) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found this record compound (ATOMICITY, MAJOR). This record is kept unchanged as history; its successors carry the corrections."],"lifecycle":{"state":"SPLIT","reason":"Compound calculation article joining independently amendable rules with different actors (tax basis and one-site rule; presumption from the permit and official-report area; rounding; later-start and earlier-end requests; written start and end notification), filed as one obligation of the city. Two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) asked for a split. Original meaning and history are kept.","successorIds":["lk-56288edb-65e4-4c4a-948f-8244ef2620bf","lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d","lk-b1190254-123a-41c3-8971-97d0eed7b8d9","lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d","lk-314f8d31-a053-4599-8b8d-ff6dac47de10"]}}
```

## lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4

- inputSha256: `e56ddbb40e7697015d2b77a696a9f48c505c48bc22f5b8b88e14133e143d90b0`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-0f7ed3412bf88e27e3623301 (context), ghent-works-execution-police-regulation/p-b0d7ccd56f66e0517b189624 (cited), ghent-works-execution-police-regulation/p-dec8d94ab1a7880a1ef0ed76 (cited), ghent-works-execution-police-regulation/p-f51b6c262851184bc1201a51 (cited), ghent-works-execution-police-regulation/p-6a816a381324403efd3963fd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 11, §§ 1-3: an occupation of the public road for works may in no way serve as parking space for passenger cars; the road may not be occupied earlier than one working day before the works begin (save a justified exception by the mayor) and the occupation ends immediately after the works and at the latest on the permit's expiry date; where less than 1.20 m of free passage remains on the pavement, an obstacle-free, wheelchair-accessible emergency pavement of 1.20 m is laid, save exceptional deviations by the mayor","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-b0d7ccd56f66e0517b189624","quote":"§1.De privatieve ingebruikneming van de openbare weg voor het uitvoeren\nvan werken mag op geen enkele manier dienen als parkeerruimte voor\npersonenvoertuigen."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-dec8d94ab1a7880a1ef0ed76","quote":"§2. De openbare weg mag niet vroeger worden ingenomen dan één werkdag voor\nde aanvang van de werken. In behoorlijk verantwoorde omstandigheden kan de\nburgemeester hierop een uitzondering toestaan.\nNa de uitvoering van de werken en uiterlijk op de vervaldag van de vergunning\ndient de inname onmiddellijk op te houden."},{"id":"e3","sourceId":"ghent-works-execution-police-regulation","passageId":"p-f51b6c262851184bc1201a51","quote":"§3.Indien door de ingebruikneming van het trottoir geen 1m20 vrije doorgang meer\naanwezig is voor de voetgangers, dient een obstakelvrij noodtrottoir te worden\naangelegd tot 1m20 vrije breedte, dat eveneens toegankelijk is voor\nrolstoelgebruikers. In uitzonderlijke gevallen kan de burgemeester afwijkingen\ntoestaan."}],"actor":{"text":"The holder of an occupation of the public road for works.","evidenceIds":["e1","e2"]},"action":{"text":"Does not use the occupation as parking space for passenger cars; occupies the road no earlier than one working day before the works and ends the occupation immediately after the works; lays an obstacle-free emergency pavement where the pavement occupation leaves less than 1.20 m free passage.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The mayor may allow an earlier occupation in duly justified circumstances, and deviations from the emergency pavement in exceptional cases.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Occupation at the earliest one working day before the works start; it ends after the works and at the latest on the permit's expiry date.","evidenceIds":["e2"]}],"quantities":[{"text":"Minimum free pedestrian passage of 1.20 m, wheelchair-accessible.","evidenceIds":["e3"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","LR5 improvement 2026-12-24: split into lk-67ebad50-4854-42a5-8ae5-63510d5b46c1 (§ 1, no parking), lk-d44ee91a-4d52-4852-b440-7f36c259b3b5 (§ 2, start and end of the occupation) and lk-d39daded-7d91-4041-b088-44ff1ff423aa (§ 3, emergency pavement) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found this record compound (ATOMICITY, MAJOR). This record is kept unchanged as history; its successors carry the corrections."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining three separately numbered paragraphs of art. 11 with different triggers and their own mayor's derogations (§ 1 no parking; § 2 start and end of the occupation; § 3 emergency pavement), with the two derogations merged into one exception. Two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) asked for a split. Original meaning and history are kept.","successorIds":["lk-67ebad50-4854-42a5-8ae5-63510d5b46c1","lk-d44ee91a-4d52-4852-b440-7f36c259b3b5","lk-d39daded-7d91-4041-b088-44ff1ff423aa"]}}
```

## lk-c4ad329b-4bec-4089-9823-e1a96056ce28

- inputSha256: `cf8c034557099d97342c79ac4c43cc4b3c02a7a70f141044600e76d7814c3730`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-dc6905821748d417dd27e29b (context), ghent-works-execution-police-regulation/p-c38a2411c7e029c8201065fe (cited), ghent-works-execution-police-regulation/p-5a4213e33637a3077b4ba3ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4ad329b-4bec-4089-9823-e1a96056ce28","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 7, last paragraph (wording after the 2023 amendment): when the public road is soiled by the works or by transport to or from the building site, the contractor cleans it without delay","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-c38a2411c7e029c8201065fe","quote":"Als de openbare weg door de werken of door vervoer van of naar de bouwwerf\nbevuild wordt, moet de aannemer hem onverwijld schoonmaken."}],"actor":{"text":"The contractor (aannemer) carrying out works in Ghent.","evidenceIds":["e1"]},"action":{"text":"Cleans the public road without delay.","evidenceIds":["e1"]},"conditions":[{"text":"The public road is soiled by the works or by transport to or from the building site.","evidenceIds":["e1"]}],"timing":[{"text":"Without delay ('onverwijld'); no further term is set.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from the compound record lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the road-cleaning duty of the contractor in the last paragraph of art. 7 only. Quotations re-checked against the archived text.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385","evidenceIds":["e1"],"note":"Atomic successor: art. 7, last paragraph (cleaning the soiled public road)."}]}
```

## lk-d6923052-10af-440f-aeb4-a8f97e35681e

- inputSha256: `49df9917187a3d93d71cea03efa3a436bd761e1daf9273b1e1bae87685f4b2d9`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-dc6905821748d417dd27e29b (context), ghent-works-execution-police-regulation/p-c38a2411c7e029c8201065fe (cited), ghent-works-execution-police-regulation/p-5a4213e33637a3077b4ba3ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6923052-10af-440f-aeb4-a8f97e35681e","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 7, third paragraph (wording after the 2023 amendment): the contractor sprays demolition works and rubble to avoid raising dust","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-c38a2411c7e029c8201065fe","quote":"De aannemer is verplicht afbraakwerken en puin te besproeien ten einde het opjagen\nvan stof te vermijden."}],"actor":{"text":"The contractor (aannemer) carrying out works in Ghent.","evidenceIds":["e1"]},"action":{"text":"Sprays demolition works and rubble to avoid raising dust.","evidenceIds":["e1"]},"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from the compound record lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the dust-spraying duty of the contractor in the third paragraph of art. 7 only. Quotations re-checked against the archived text.","Art. 7 sets no method, frequency or water quantity for the spraying.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385","evidenceIds":["e1"],"note":"Atomic successor: art. 7, third paragraph (spraying demolition works and rubble)."}]}
```

## lk-f0402c2e-533e-4109-a2af-d1e3b6380764

- inputSha256: `122c74c8ca8680e09787181b1dc46bf435b6b0a5ad94dbc230a9049652a9dc61`
- dependencyDigests: `{}`
- passages: ghent-public-space-occupation-general-conditions/p-ef8fcde9a420c56d31868d46 (context), ghent-public-space-occupation-general-conditions/p-62075e0ea8740e95b256eb31 (cited), ghent-public-space-occupation-general-conditions/p-b34a6dc234f24bef79bc07a6 (cited), ghent-public-space-occupation-general-conditions/p-583a56d8a7a7682025d92ebc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f0402c2e-533e-4109-a2af-d1e3b6380764","kind":"obligation","title":"Ghent general conditions for public-space occupations (not law), 2.3-2.4: the applicant is responsible for all damage due to the occupation and pays its repair, reporting damage to the Dienst Wegen, Bruggen en Waterlopen for repair; ground anchors in the road and soiling or damage of paving are not allowed, and street furniture and signs are not moved on one's own initiative; special incidents or changes are reported immediately to the Afdeling Innames Publieke Ruimte, and costs of the city's intervention when the holder fails to correct signalling are charged to the holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-62075e0ea8740e95b256eb31","quote":"> de aanvrager is steeds verantwoordelijk voor elke beschadiging te wijten aan de inname en\ndraagt de kosten voor de nodige herstellingen. Gebeurlijke schade wordt voor herstel gemeld\naan de Dienst Wegen, Bruggen en Waterlopen (wegen@stad.gent );\n> grondverankeringen in de openbare weg, bevuiling van of schade aan de straatbevloering zijn\nniet toegelaten;\n> fietsstallingen, verankerd wegmeubilair en verkeersborden mogen niet op eigen initiatief\nworden verplaatst of weggenomen. Deze worden door de betrokken stadsdiensten weggehaald,"},{"id":"e2","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-b34a6dc234f24bef79bc07a6","quote":"indien goedgekeurd in bijhorende vergunning."},{"id":"e3","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-b34a6dc234f24bef79bc07a6","quote":"> ingevolge de evolutie van de werken in tijd en ruimte kunnen onvoorziene aanpassingen\nnoodzakelijk zijn. Ingeval de houder van de toelating in gebreke blijft kunnen de burgemeester of\nzijn gemachtigde de vereiste verbeteringen aan de signalisatie opleggen. Indien het\ngemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,\nzijn alle daaruit voortvloeiende kosten ten laste van deze laatste;\n> bijzondere voorvallen of wijzigingen zullen onmiddellijk ter kennis worden gebracht aan Dienst\nWegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte."}],"actor":{"text":"The applicant and holder of a Ghent occupation permit.","evidenceIds":["e1"]},"action":{"text":"Bears responsibility and the repair costs for any damage due to the occupation and reports any damage to the Dienst Wegen, Bruggen en Waterlopen for repair ('voor herstel gemeld'); reports special incidents or changes immediately to the Afdeling Innames Publieke Ruimte.","evidenceIds":["e1","e3"]},"conditions":[{"text":"No ground anchors in the public road, no soiling or damage to the paving; bicycle racks, anchored street furniture and traffic signs are not moved or removed on one's own initiative but by the city services if approved in the permit.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"If the holder fails to make required signalling corrections, the mayor or delegate may impose them, and all costs of an ex officio intervention are borne by the holder.","evidenceIds":["e3"]}],"timing":[{"text":"Special incidents and changes are reported immediately; no term is set for reporting damage.","evidenceIds":["e1","e3"]}],"limitations":["Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.","Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records.","LR5 improvement 2026-12-24: split into lk-36d8ed7d-2579-45f9-9942-d6b8276ca883 (damage liability and reporting), lk-1ef1351b-c8d4-4f2b-8ad9-8504a439c97e (ground anchors and paving), lk-f2179501-bd91-4434-9622-a287a3278508 (street furniture and signs), lk-601ce02f-7a5f-4d15-965c-a604b69afb69 (signalling corrections and ex officio costs) and lk-ad9fe821-fc63-4fa9-85ec-1660c164819d (immediate report of incidents or changes) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found this record compound (ATOMICITY, MAJOR). This record is kept unchanged as history; its successors carry the corrections."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining five independently amendable conditions of 2.3 and 2.4 (damage liability and reporting; ground anchors and paving; street furniture and signs; signalling corrections and ex officio costs; immediate report of incidents or changes), with the cost consequence filed as an exception. Two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) asked for a split. Original meaning and history are kept.","successorIds":["lk-36d8ed7d-2579-45f9-9942-d6b8276ca883","lk-1ef1351b-c8d4-4f2b-8ad9-8504a439c97e","lk-f2179501-bd91-4434-9622-a287a3278508","lk-601ce02f-7a5f-4d15-965c-a604b69afb69","lk-ad9fe821-fc63-4fa9-85ec-1660c164819d"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-works-execution-police-regulation p-dc6905821748d417dd27e29b (cited by lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385, lk-4befe027-2b1c-434e-aac1-d95bf3acf874, lk-7fe88dc0-f471-49a4-abbf-d74b12e8df1c, lk-89504bf9-ff9e-4147-b05e-da7855acc4f0, lk-c4ad329b-4bec-4089-9823-e1a96056ce28, lk-d6923052-10af-440f-aeb4-a8f97e35681e)

```text
Artikel 6
Behoudens uitzondering toegestaan door de burgemeester, mogen de werken
die stof of afval op de omringende eigendommen of op de openbare weg kunnen
verspreiden, slechts aangevat worden na het aanbrengen van ondoordringbare
schermen.
```

### ghent-works-execution-police-regulation p-c38a2411c7e029c8201065fe (cited by lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385, lk-4befe027-2b1c-434e-aac1-d95bf3acf874, lk-7fe88dc0-f471-49a4-abbf-d74b12e8df1c, lk-89504bf9-ff9e-4147-b05e-da7855acc4f0, lk-c4ad329b-4bec-4089-9823-e1a96056ce28, lk-d6923052-10af-440f-aeb4-a8f97e35681e)

```text
Artikel 7
Het is verboden afval of materiaal afkomstig van de werken weg te gooien of achter
te laten op de openbare weg of te laten terechtkomen in afwateringsinrichtingen.
Niet-verontreinigd bemalingswater moet bij voorkeur opnieuw in de bodem
gebracht worden. Wanneer dat redelijkerwijs niet mogelijk is, moet het niet-
verontreinigd bemalingswater geloosd worden in een oppervlaktewater, een
kunstmatige afvoerweg voor hemelwater of een leiding voor hemelwater. Het lozen
in de openbare riolering is slechts toegestaan wanneer het conform de beste
beschikbare technieken niet mogelijk is zich op een andere manier van het water
te ontdoen.
De aannemer is verplicht afbraakwerken en puin te besproeien ten einde het opjagen
van stof te vermijden.
Als de openbare weg door de werken of door vervoer van of naar de bouwwerf
bevuild wordt, moet de aannemer hem onverwijld schoonmaken.
```

### ghent-works-execution-police-regulation p-5a4213e33637a3077b4ba3ef (context by lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385, lk-7fe88dc0-f471-49a4-abbf-d74b12e8df1c, lk-89504bf9-ff9e-4147-b05e-da7855acc4f0, lk-c4ad329b-4bec-4089-9823-e1a96056ce28, lk-d6923052-10af-440f-aeb4-a8f97e35681e)

```text
Artikel 8
De hydranten, kabels, leidingen, riolen, riooldeksels en dergelijke die zich op of
onder de in gebruik genomen oppervlakte bevinden moeten ingeval van defect
onmiddellijk bereikbaar zijn voor de betrokken diensten. Indien die diensten zelf
de plaats vrij moeten maken of indien er omwille van het niet nakomen van dit
voorschrift grotere schade aangericht wordt, zullen alle daaruit voortvloeiende
kosten aangerekend worden.
De straatnaamborden, pictogrammen, enz. ... die niet meer zichtbaar zouden zijn,
moeten zonder beschadiging verplaatst en op de omheining bevestigd worden.
Op het einde van de werken zullen zij door het stadsbestuur op kosten van de
belanghebbende teruggeplaatst worden.
```

### ghent-works-execution-police-regulation p-27d96df0f92d568c1216d5fe (context by lk-4befe027-2b1c-434e-aac1-d95bf3acf874)

```text
Artikel 3
De werken worden begonnen onmiddellijk na het uitvoeren van de
voorgeschreven veiligheidsmaatregelen. Ze worden - behoudens overmacht -
zonder onderbreking voortgezet ten einde binnen de kortst mogelijke termijn
beëindigd te zijn.
```

### ghent-works-execution-police-regulation p-3612cafe1d032664333c1a42 (cited by lk-4befe027-2b1c-434e-aac1-d95bf3acf874)

```text
Artikel 4
De uitgravingen moeten gestut worden om beweging in de weg of de ondergrondse
leidingen te beletten en om ongevallen te voorkomen.
```

### ghent-works-execution-police-regulation p-9e22508a80e4cb80c521558d (context by lk-4befe027-2b1c-434e-aac1-d95bf3acf874)

```text
Artikel 5
Onverminderd de bewerkingen nodig voor hun plaatsing, moeten de materialen
derwijze op de bouwwerf aangevoerd worden dat ze met een minimum van stof
en lawaai kunnen worden verwerkt.
Het is verboden om bouwmaterialen op de bouwwerven te leveren tussen 22 uur en
6 uur, behalve met toelating van de burgemeester.
```

### ghent-works-execution-police-regulation p-83bbcc458605bcf5a8a50d8e (context by lk-75bfcb40-92bc-4b9c-959c-ed57b1714d15)

```text
Politiereglement betreffende de uitvoering van werken
Goedgekeurd in de gemeenteraad van 3 december 1991
Gewijzigd in de gemeenteraad van 21 maart 2005, 24 november 2014, 20 februari
2017, 27 juni 2023
Bekendgemaakt op 13 december 1991, 27 maart 2005, 1 december 2014,
23 februari 2017, 29 juni 2023
```

### ghent-works-execution-police-regulation p-4882cf8abb994123fc980afb (cited by lk-75bfcb40-92bc-4b9c-959c-ed57b1714d15)

```text
Artikel 1
Alle mogelijke voorzorgen dienen te worden genomen om te beletten dat
voorbijgangers en omwonenden worden gewond, bevuild of gehinderd of dat
het gemak en de veiligheid van het verkeer in het gedrang wordt gebracht en
de openbare weg wordt beschadigd en/of bevuild.
Bij nieuwbouw en belangrijke verbouwingswerken moet een afsluiting van tenminste
2m40 hoog opgericht worden, zo mogelijk bovenaan naar buiten hellend in een hoek
van 45°. De deuren aangebracht in de afsluiting mogen niet naar buiten opengaan;
ze moeten voorzien zijn van sloten en worden iedere dag gesloten bij het beëindigen
van de werkdag.
```

### ghent-works-execution-police-regulation p-db1cc38212a8dc9c781a43f0 (context by lk-75bfcb40-92bc-4b9c-959c-ed57b1714d15)

```text
Artikel 2
Behoudens overmacht, is de uitvoerder van de werken verplicht de burgemeester of
zijn gevolmachtigde over de aard van de werken in te lichten minstens 14 dagen vóór
het begin van de werken.
Bij overmacht dient de burgemeester of zijn gevolmachtigde nog dezelfde
dag ingelicht te worden.
```

### ghent-public-domain-works-tax-2026 p-bffe24dce684bc21b33769d5 (context by lk-93cf6fce-dd0b-434a-b3f2-215023fbc526)

```text
Artikel 5. Belastingplichtige
De belastingplichtige is de bouwheer van de uit te voeren werken. De aanvrager van de
vergunning tot inname van het openbaar domein of andere toelating, die zichzelf als bouwheer
aanduidt, wordt onweerlegbaar als belastingplichtige aangeduid.
Als de bouwheer niet gekend is, is de belastingplichtige de zakelijk gerechtigde van het
onroerend goed waaraan de werken worden uitgevoerd.
Als de zakelijk gerechtigde een vruchtgebruiker is en de werken ten laste vallen van de naakte
eigenaar, is de belastingplichtige de naakte eigenaar.
Allen zijn hoofdelijk aansprakelijk tot het betalen van de belasting.
```

### ghent-public-domain-works-tax-2026 p-78d7b7494c6d3380331c8693 (cited by lk-93cf6fce-dd0b-434a-b3f2-215023fbc526)

```text
Artikel 6. Vrijstellingen [gewijzigd gemeenteraad januari 2026; treedt in werking 01/02/2026]
Er is een vrijstelling van de basisbelasting en de toeslag ingenomen parkeerstrook voor de
eerste kalenderdag te rekenen vanaf de aanvangsdatum van de werf voorzien in de
vergunning, of vanaf de latere startdatum indien deze conform Artikel 3 werd gemeld. De werf
die start zonder vergunning kan niet genieten van deze vrijstelling, zelfs al zou zij later alsnog
een vergunning verkrijgen. Om opnieuw voor eenzelfde locatie van deze vrijstelling te genieten,
moet de laatste inname reeds 3 maanden beëindigd zijn.
Er is een vrijstelling van de belasting voor de innames:
a. door leden van Groep Gent
b. door de erkende erediensten waar Stad Gent verplicht is de tekorten bij te passen conform
het Decreet betreffende de materiële organisatie en werking van de erkende erediensten,
c. die plaatsvinden in het kader van een sociaal woonproject zoals bedoeld in Artikel 2.§ 5.
Wanneer de inname om een gemengd bouwproject gaat, is de vrijstelling pro rata van
toepassing in verhouding tot de bruto vloeroppervlakte.
Deze vrijstellingen zijn beperkt tot de eerste drie aanslagjaren waarin de werf loopt.
Er is een vrijstelling van de belasting voor innames die zijn opgenomen en afgebakend in een
samenwerkingsovereenkomst of addendum aan een dergelijke samenwerkingsovereenkomst,
voor zover daarin uitdrukkelijk de vrijstelling van deze belasting is voorzien als aandeel van de
Stad Gent in de samenwerking, en dit tegenover de uitzonderlijke, concrete inspanningen of
investeringen van de aannemer of bouwheer in functie van het MinderHinder-beleid of andere
```

### ghent-public-domain-works-tax-2026 p-187f29a3b8ad3a108e64514a (context by lk-93cf6fce-dd0b-434a-b3f2-215023fbc526)

```text
beleidsdoelstellingen van Stad Gent.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 3 van 4
```

### ghent-works-execution-police-regulation p-ffed25ab68a9f5388834b10b (context by lk-aa19facf-60a6-4907-87de-0c497303fbd5)

```text
Artikel 9
Op de afsluitingen moet goed leesbaar door de uitvoerder van de werken een bord
worden aangebracht met zijn naam, adres en telefoonnummer. Bij gebrek aan
afsluiting dienen de gegevens elders op de werf goed leesbaar aangebracht te
worden.
```

### ghent-works-execution-police-regulation p-7c625551aba8685cd5784181 (cited by lk-aa19facf-60a6-4907-87de-0c497303fbd5)

```text
Artikel 10
De werken op de openbare weg, alsook de werken die gepaard gaan met een
privatieve ingebruikneming van de openbare weg, zijn slechts toegelaten mits een
voorafgaande vergunning, afgeleverd door de burgemeester, zoals bepaald in het
politiereglement op de privatieve inname van de openbare weg of het openbaar
domein.
In deze vergunning kunnen voorwaarden opgelegd worden teneinde de hinder tot
een minimum te beperken, zowel voor de weggebruikers als voor de omwonenden.
Voor de kleine werken of permanente onderhoudswerken uitgevoerd door of in
opdracht van nutsbedrijven wordt, zowel inzake tijdsduur als omvang, een globale
jaarvergunning afgeleverd.
Ongeacht de opdrachtgever of uitvoerder moet een afzonderlijke
vergunning aangevraagd worden wanneer de werken meer dan 5
kalenderdagen duren.
De nutsbedrijven dienen hierbij het stadsbestuur contractueel te vrijwaren
tegen aanspraken van derden.
Ongeacht de opdrachtgever of uitvoerder kan de burgemeester, bij werken met
belangrijke verkeershinder en na overleg met de aanvrager, de uitvoering geheel
of gedeeltelijk buiten de normale werkuren opleggen.
```

### ghent-works-execution-police-regulation p-0f7ed3412bf88e27e3623301 (context by lk-aa19facf-60a6-4907-87de-0c497303fbd5, lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4)

```text
Artikel 11
```

### ghent-public-road-occupation-police-regulation p-730d9301a23e40d2e147cf3c (context by lk-aa19facf-60a6-4907-87de-0c497303fbd5)

```text
Artikel 1
```

### ghent-public-road-occupation-police-regulation p-335f73dac3e5810809d55969 (cited by lk-aa19facf-60a6-4907-87de-0c497303fbd5)

```text
§1. Niemand mag de openbare weg of het openbaar domein van of in beheer van
de Stad Gent op privatieve wijze innemen zonder voorafgaande schriftelijke
vergunning van de bevoegde overheid, tenzij de inname overeenkomstig artikel
1bis,§2 van dit reglement vrijgesteld is van vergunning.
```

### ghent-public-road-occupation-police-regulation p-f314f8f27704d7f778bca723 (context by lk-aa19facf-60a6-4907-87de-0c497303fbd5)

```text
§2. Onder ‘privatieve’ inname wordt verstaan: elke inrichting, constructie of activiteit
op of over de openbare weg of het openbaar domein, afwijkend van hetzij het
normale gemeenschappelijke gebruik daarvan, hetzij het beheer en de inrichting
daarvan door de bevoegde overheid zelf. Innames door andere overheden en
instanties op het openbaar domein van de Stad Gent voor publiek of privaat gebruik
zijn ook vergunningsplichtig.
```

### ghent-public-road-occupation-police-regulation p-279673d9e1ec0cd8532513a9 (context by lk-aa19facf-60a6-4907-87de-0c497303fbd5)

```text
Artikel 1bis
```

### ghent-public-road-occupation-police-regulation p-e49ee7b1d5cfaed702659469 (cited by lk-aa19facf-60a6-4907-87de-0c497303fbd5)

```text
§1. Een afzonderlijke vergunning voor de privatieve inname van de openbare weg
of het openbaar domein is niet vereist wanneer de toelating op basis van
onderhavig reglement reeds uitdrukkelijk opgenomen is in een ander besluit van de
bevoegde overheid, zoals de omgevingsvergunning.
```

### ghent-public-road-occupation-police-regulation p-62d0062aa4ea2d64879c3f65 (context by lk-aa19facf-60a6-4907-87de-0c497303fbd5)

```text
§2. Zijn vrijgesteld van de vergunningsplicht onder dit reglement, onverminderd de
eventuele toepassing van specifieke regels zoals bedoeld de laatste paragraaf van
```

### ghent-public-road-occupation-police-regulation p-cb19bc4a7fae699348ae3d6c (cited by lk-aa19facf-60a6-4907-87de-0c497303fbd5)

```text
§3. Dit reglement doet geen afbreuk aan de specifieke regels die van toepassing
kunnen zijn op bepaalde innames van de openbare weg of het openbaar domein,
zoals nut- en infrastructuurwerken, bouwwerven, horecaterrassen, ambulante
activiteiten, openbare markten, feesten, …, noch aan andere regelgeving op het
vlak van onder meer stedenbouwkundige handelingen, erfgoed, milieu, reinheid en
gezondheid, toegankelijkheid, veiligheid en openbare orde.
```

### ghent-public-domain-works-tax-2026 p-4af6eb5cdb8ee82af408bb3c (context by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Zakelijk gerechtigde: de houder van één van de volgende zakelijke rechten:
a. de volle eigendom;
b. het recht van opstal of van erfpacht;
c. het vruchtgebruik.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 1 van 4
```

### ghent-public-domain-works-tax-2026 p-3e07410383b2dc4ba49bb2f4 (cited by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Artikel 3. Berekeningsgrondslag
De belasting wordt berekend in functie van de duur en de oppervlakte van de inname van het
openbaar domein, de ingenomen parkeerstrook en de doorstromingshinder. De
opeenvolgende overlappende inname van het openbaar domein door eenzelfde of
verschillende aannemers op eenzelfde locatie of adres wordt beschouwd als één werf.
Er wordt vermoed – tenzij het tegendeel bewezen wordt – dat het begin, het einde en de
oppervlakte van de inname overeenkomen met wat in de werfvergunning(en) is vastgelegd.
Voor het berekenen van de belasting wordt de oppervlakte in vierkante meter afgerond naar
de bovenliggende vierkante meter. De oppervlaktes in lopende meters worden afgerond naar
de bovenliggende meter.
Met het later starten van de werf kan slechts rekening worden gehouden vanaf het verzoek aan
de bevoegde administratie, vóór de vergunde start van de inname, om de aanvangsdatum van
de vergunning te wijzigen. Met het vroeger beëindigen van de werf kan slechts rekening
worden gehouden vanaf het verzoek aan de bevoegde administratie, nà de volledige
beëindiging van de inname, om de vergunning vroegtijdig stop te zetten.
Met het op de vergunning vermelde aantal kalenderdagen kan slechts rekening worden
gehouden op voorwaarde van de schriftelijke melding van de start en het einde van de inname
aan de bevoegde Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte.
Deze kennisgeving gebeurt conform de verdere bepalingen opgenomen in de
vergunningsvoorwaarden.
```

### ghent-public-domain-works-tax-2026 p-8df0d2472e57c4da48909bc8 (cited by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Indien een grotere oppervlakte wordt ingenomen dan in de vergunning wordt vermeld, dan
wordt bij de berekening van de belasting de oppervlakte in aanmerking genomen die in het
proces-verbaal staat vermeld.
Als de inname zonder geldige stedelijke vergunning gebeurt wordt de oppervlakte in
aanmerking genomen die in het betreffend proces-verbaal staat vermeld.
```

### ghent-public-domain-works-tax-2026 p-ab7d065d548b1916e576fd23 (cited by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Belasting op de inname van het
openbaar domein voor het
uitvoeren van werken
OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027
Goedgekeurd in de gemeenteraad van 17 december 2025
Gewijzigd door de gemeenteraad van 27 januari 2026
Bekendgemaakt op 18 december 2025, 29 januari 2026
Geldig van 1 februari 2026 tot en met 31 december 2026
```

### ghent-public-domain-works-tax-2026 p-60272f386187ece97cbba5d6 (context by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Artikel 1. Belastbaar feit
De Stad Gent heft voor de aanslagjaren 2026 tot en met 2031 een belasting op de inname van het
openbaar domein voor het uitvoeren van werken.
Elke inname naar aanleiding van werken in of aan het openbaar domein zelf is uitgesloten van de
toepassing van dit belastingreglement.
Elke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement.
Het heffen van deze belasting houdt geen toelating in om het openbaar domein in gebruik te
nemen.
```

### ghent-public-domain-works-tax-2026 p-cf2ce98eeec874c041a78cad (context by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Artikel 4. Tarief
De tarieven zijn als volgt:
2026 2027 2028 2029 2030 2031
BASISTARIEVEN
t/m 15m² (€/dag) 1,68 1,72 1,75 1,75 1,79 1,86
>15m²-100m² (€/m²/dag) 0,28 0,29 0,29 0,30 0,31 0,31
>100m²-300m² (€/m²/dag) 0,42 0,43 0,44 0,45 0,46 0,47
>300m² (€/m²/dag) 0,56 0,58 0,59 0,60 0,61 0,62
TOESLAGEN
Ingenomen parkeerstrook
(€/m/dag) 0,63 0,64 0,66 0,67 0,68 0,70
Doorstroomhinder (€/dag) 90,00 92,00 94,00 96,00 98,00 100,00
Minimumbelasting
(€/werf/aanslagjaar) 51,00 52,00 53,00 54,00 55,00 56,00
Maximumbelasting
(€/werf/1e aanslagjaar) 89.000 91.500 92.500 94.500 96.500 98.500
Maximumbelasting
(€/werf/2de aanslagjaar) 133.000 135.500 138.500 141.000 144.000 147.000
Maximumbelasting
(€/werf/3de en volgende
```

### ghent-works-execution-police-regulation p-b0d7ccd56f66e0517b189624 (cited by lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4)

```text
§1.De privatieve ingebruikneming van de openbare weg voor het uitvoeren
van werken mag op geen enkele manier dienen als parkeerruimte voor
personenvoertuigen.
```

### ghent-works-execution-police-regulation p-dec8d94ab1a7880a1ef0ed76 (cited by lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4)

```text
§2. De openbare weg mag niet vroeger worden ingenomen dan één werkdag voor
de aanvang van de werken. In behoorlijk verantwoorde omstandigheden kan de
burgemeester hierop een uitzondering toestaan.
Na de uitvoering van de werken en uiterlijk op de vervaldag van de vergunning
dient de inname onmiddellijk op te houden.
```

### ghent-works-execution-police-regulation p-f51b6c262851184bc1201a51 (cited by lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4)

```text
§3.Indien door de ingebruikneming van het trottoir geen 1m20 vrije doorgang meer
aanwezig is voor de voetgangers, dient een obstakelvrij noodtrottoir te worden
aangelegd tot 1m20 vrije breedte, dat eveneens toegankelijk is voor
rolstoelgebruikers. In uitzonderlijke gevallen kan de burgemeester afwijkingen
toestaan.
```

### ghent-works-execution-police-regulation p-6a816a381324403efd3963fd (context by lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4)

```text
§4.Onverminderd het algemeen reglement op de politie van het wegverkeer en
de bepalingen betreffende het signaleren van werken en verkeersbelemmeringen
op de openbare weg, moet bij de vergunningsaanvraag een beschrijving
opgegeven worden met betrekking tot de verkeerssignalisatie.
```

### ghent-public-space-occupation-general-conditions p-ef8fcde9a420c56d31868d46 (context by lk-f0402c2e-533e-4109-a2af-d1e3b6380764)

```text
belasting. Als een reglementair geparkeerd voertuig wordt getakeld dat hinder veroorzaakt voor
de uitvoering van de activiteiten waarvoor een vergunning tot private ingebruikneming van de
openbare weg werd afgeleverd dan moet de belasting betaald worden door de houder van de
vergunning.
2.2. Algemene verkeersveiligheid
> ongeacht de opdrachtgever of de uitvoerder kan de burgemeester, bij werken met belangrijke
verkeershinder na overleg met de aanvrager, de uitvoering geheel of gedeeltelijk buiten de
normale werkuren opleggen;
> toegangswegen tot woningen mogen niet gevaarlijk zijn. Putten en gevaarlijke plaatsen worden
gesignaleerd, ook ’s nachts, conform wettelijke bepalingen;
> de houder van het besluit zal zorgen dat alle woningen steeds bereikbaar zijn voor de
hulpdiensten;
> indien door de inname de toegang tot een erf van een andere eigenaar wordt gehinderd, dient
de aanvrager in het bezit te zijn van een schriftelijk onderling akkoord;
> alle verlichting dient te functioneren vanaf het invallen van de duisternis tot zonsopgang en bij
mist, sneeuwval en hevige regen en telkens wanneer de zichtbaarheid minder dan 200 meter
bedraagt. Er wordt terdege aandacht besteed aan het functioneren van de
signalisatieverlichting;
> wanneer geen verlichting is voorgeschreven en wanneer het tijdens de dag niet meer mogelijk is
te zien tot op een afstand van ongeveer 200m, moet het werk gestaakt worden en het normale
```

### ghent-public-space-occupation-general-conditions p-62075e0ea8740e95b256eb31 (cited by lk-f0402c2e-533e-4109-a2af-d1e3b6380764)

```text
verkeer worden hersteld;
> de houder van dit besluit zorgt voor een duidelijke, volledige en ondubbelzinnige aanduiding van
alle vereiste wegomleggingen;
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 3
> de arbeiders die werken uitvoeren op de openbare weg waar nog gemotoriseerd verkeer is
toegestaan, moeten signaalkleding dragen;
> de houder van dit besluit evalueert de signalisatie voortdurend, zowel op vlak van
verkeersveiligheid als die van mobiliteit. Hij zal noodzakelijke aanpassingen, opgelegd door het
bevoegde stadspersoneel, zoals herstellingen en bijsturingen onmiddellijk realiseren;
> de hulpdiensten dienen steeds over een obstakelvrije doorgang van 4m te beschikken,
behoudens een afwijking hierop expliciet in de vergunning is opgenomen.
2.3. Infrastructuur en schade
> de aanvrager is steeds verantwoordelijk voor elke beschadiging te wijten aan de inname en
draagt de kosten voor de nodige herstellingen. Gebeurlijke schade wordt voor herstel gemeld
aan de Dienst Wegen, Bruggen en Waterlopen (wegen@stad.gent );
> grondverankeringen in de openbare weg, bevuiling van of schade aan de straatbevloering zijn
niet toegelaten;
> fietsstallingen, verankerd wegmeubilair en verkeersborden mogen niet op eigen initiatief
worden verplaatst of weggenomen. Deze worden door de betrokken stadsdiensten weggehaald,
```

### ghent-public-space-occupation-general-conditions p-b34a6dc234f24bef79bc07a6 (cited by lk-f0402c2e-533e-4109-a2af-d1e3b6380764)

```text
indien goedgekeurd in bijhorende vergunning.
2.4. Wijzigende omstandigheden van de werken
> ingevolge de evolutie van de werken in tijd en ruimte kunnen onvoorziene aanpassingen
noodzakelijk zijn. Ingeval de houder van de toelating in gebreke blijft kunnen de burgemeester of
zijn gemachtigde de vereiste verbeteringen aan de signalisatie opleggen. Indien het
gemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,
zijn alle daaruit voortvloeiende kosten ten laste van deze laatste;
> bijzondere voorvallen of wijzigingen zullen onmiddellijk ter kennis worden gebracht aan Dienst
Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte.
2.5. Timing van uitvoering
> er geldt een algemeen verbod om te leveren of nachtrumoer te veroorzaken tussen 22u en 6u,
(artikel 6 van de Politieverordening betreffende de uitvoering van werken, alsook artikel 7 van
de politieverordening op de openbare rust en de veiligheid). Elke afwijking hiervan dient
expliciet opgenomen in de afgeleverde vergunning;
> de aanvang der werken, incl. het plaatsen van de signalisatie, vindt plaats buiten de spitsuren,
tussen 9u en 16u. Elke afwijking hiervan dient expliciet opgenomen in de afgeleverde
vergunning.
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 4
2.6. Informatieverplichting
```

### ghent-public-space-occupation-general-conditions p-583a56d8a7a7682025d92ebc (context by lk-f0402c2e-533e-4109-a2af-d1e3b6380764)

```text
> de houder van de toelating verwittigt de buurtbewoners en de handelaars dewelke hinder
kunnen ondervinden tijdig schriftelijk van de aard en duur der werken. Hij doet dit minstens 5
dagen voor de aanvang der werken;
> indien de rijbaan volledig wordt afgesloten zodat er geen doorgang meer mogelijk is, dient de
houder van de toelating de bewoners van de betrokken straten 10 dagen vooraf, per nota, in
kennis te stellen van deze tijdelijke verkeersmaatregel.
2.7. Verkeerd geplaatste of foutieve signalisatie
> verkeerssignalisatie geplaatst zonder vergunning kan ambtshalve verwijderd worden op kosten
en risico van de overtreder;
> verkeerd geplaatste signalisatie of foutieve verkeerssignalisatie dient binnen 24 uur na de
vaststelling ervan conform de vergunning te worden geplaatst. Indien bij een tweede controle
(na 24uur) blijkt dat de verkeerssignalisatie ter plaatse nog niet conform de vergunning is zal
ambtshalve de nodige signalisatie worden aangebracht op kosten en risico van de overtreder.
2.8. Verlenging
> minstens 7 dagen vóór de einddatum dient de vergunninghouder een nieuwe aanvraag tot
verlenging in te dienen.
3. Beroepsprocedure
Ter voldoening aan artikel 19, tweede lid van de gecoördineerde wetten op de Raad van
State wordt hierbij gewezen op de mogelijkheid een vordering tot nietigverklaring en/of tot
schorsing in te stellen, tegen de beslissing die u heden wordt betekend.
```

