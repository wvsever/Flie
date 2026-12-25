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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 }
]
```

## lk-075ee496-ef2d-46b4-a6cf-8c6130125402

- inputSha256: `7cd9851c82a6be8ae468433502b35ada4c6260c080eb95bce4e70173e313042f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-83e08858f98daa37d500e100 (context), flemish-vlarem-ii-1995/p-375bf48a47d8423da93e5437 (cited), flemish-vlarem-ii-1995/p-1ca963a84c7bc9fb9dbc9d02 (cited), flemish-vlarem-ii-1995/p-ff1b6d6de8f38aedbeed046c (context), flemish-vlarem-ii-1995/p-f325ab9a0420e92926d68045 (cited), flemish-vlarem-ii-1995/p-dda17933196615c0874f8859 (context), flemish-vlarem-ii-1995/p-3bb42b0e213471dd661c5486 (context), flemish-vlarem-ii-1995/p-b1247c6feb969ab80e2f4e4b (context), flemish-vlarem-ii-1995/p-324cd789d45b6f698ef64d1a (cited), flemish-vlarem-ii-1995/p-a524a4fb5ada49b4727ecf03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-075ee496-ef2d-46b4-a6cf-8c6130125402","kind":"obligation","title":"VLAREM II art. 5.32.8.2.1.2 (version from 1 October 2019, classified swimming pools, therapy baths and natural swimming pools, rubric 32.8): § 1: the walls have a grab rail or rope from 1.35 m depth","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-375bf48a47d8423da93e5437","versionStart":"2019-10-01","quote":"ART 5.32.8.2.1.2. (vanaf 2019-10-01)\nHet bad"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f325ab9a0420e92926d68045","quote":"[Onderafdeling 5.32.8.2.1. Zwembaden, therapiebaden en natuurlijke zwembaden (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]"},{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ca963a84c7bc9fb9dbc9d02","versionStart":"2019-10-01","quote":"§ 1. De wanden zijn vanaf 1,35 meter diep voorzien van een grijprand of touw."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ca963a84c7bc9fb9dbc9d02","versionStart":"2019-10-01","quote":"Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën."}],"actor":{"text":"Operator of a classified swimming pool, therapy bath or natural swimming pool (rubric 32.8); the article is worded in the passive and names no addressee.","evidenceIds":["e11","e7"]},"action":{"text":"Provides the basin walls with a grab rail or rope from a water depth of 1.35 m.","evidenceIds":["e1"]},"conditions":[{"text":"Subsection 5.32.8.2.1 covers swimming pools, therapy baths and natural swimming pools; section 5.32.8 applies to installations in rubric 32.8, except baths of hotels or apartment buildings not open to the public (art. 5.32.8.1.1, version from 9 March 2024), which must still meet the section's provisions on the water treatment system, the water quality requirements and the storage of chemicals.","evidenceIds":["e12","e7","e8"]}],"timing":[{"text":"For indoor swimming pools and therapy baths first permitted before 1 October 2019 the article applies from 1 October 2022; that date has passed.","evidenceIds":["e13"]}],"quantities":[{"text":"From 1.35 m depth.","evidenceIds":["e1"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","Read in the Codex copy of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.32.8.2.1.2 in its version from 1 October 2019 and art. 5.32.8.1.1 in its version from 9 March 2024. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passages p-7eb144a37f7e7545035c20ee and p-b09df2fa23cdb08b9185d02c) lists them only as '(01/10/2019 - ...)' and '(09/03/2024 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text, the classification rubric and any permit-specific conditions were not checked.","Register entry: the environmental permit conditions of a classified installation (REG-21d350fa). The rules bind the operator; a contractor who builds or renovates such a pool is bound only through the operator's order.","LR5 improvement 2026-12-23: split from the compound record lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states § 1 (grab rail or rope from 1.35 m depth). Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d","evidenceIds":["e1"],"note":"Atomic successor: art. 5.32.8.2.1.2, § 1 (grab rail or rope from 1.35 m depth)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-09","evidenceIds":["e7"],"note":"Latest start among the quoted parts: art. 5.32.8.1.1 of VLAREM II (scope of the section) is archived in the version from 9 March 2024. The duty in art. 5.32.8.2.1.2 is archived from 1 October 2019, and for indoor pools and therapy baths first permitted before that day it applies from 1 October 2022. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-09652428-f5c6-47e2-b57a-d4736ac6834a

- inputSha256: `6e4972b5055bb2d663403bfcf81bf51f1fb6b38cbc97b6e3c9b61c33fedd5b61`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-81827862c9182e212fe3c5c9 (context), flemish-vlarem-ii-1995/p-1cd6af8dc25f36d5b355607b (cited), flemish-vlarem-ii-1995/p-dac1acae218525d6006261cf (context), flemish-vlarem-ii-1995/p-d8b283e45af50db78b687298 (context), flemish-vlarem-ii-1995/p-f6f1d0c5c643b217b9c92173 (cited), flemish-vlarem-ii-1995/p-a9a20aa582339b61ef56d3f1 (context), flemish-vlarem-ii-1995/p-bd79acb8b16ec50968d6c9bf (context), flemish-vlarem-ii-1995/p-e8b83401d97fa00c81dfe5af (cited), flemish-vlarem-ii-1995/p-a0649d6b6fa10acd6ef4d3a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09652428-f5c6-47e2-b57a-d4736ac6834a","kind":"obligation","title":"VLAREM II art. 5.2.4.1.3, 1°, fifth subparagraph (acceptance of waste at landfills, basic characterisation; version from 4 October 2014): the operator keeps the required characterisation information for 10 years","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"ART. 5.2.4.1.3. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"De exploitant bewaart de vereiste informatie gedurende een periode van 10 jaar."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f6f1d0c5c643b217b9c92173","versionStart":"2006-08-01","quote":"§ 2. Punt A van deze subafdeling schrijft de procedure voor het bepalen van de aanvaardbaarheid van afvalstoffen op stortplaatsen voor. Deze procedure bestaat uit de basiskarakterisering, een controletest en de verificatie ter plaatse."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"ART. 5.2.4.0.1. (vanaf 2013-09-20)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst."}],"actor":{"text":"The operator ('de exploitant'); in this subsection on the acceptance of waste at landfills, read as the landfill operator, which the sentence does not state expressly.","evidenceIds":["e2","e3"]},"action":{"text":"Keeps the required characterisation information.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.2.4 (landfills) applies to the installations listed in rubrics 2.3.6 and 2.4.4 of the classification list (art. 5.2.4.0.1, version from 20 September 2013).","evidenceIds":["e4","e5"]}],"timing":[{"text":"For a period of 10 years; the text does not say from when the period runs. Article version from 4 October 2014.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Retention: 10 years.","evidenceIds":["e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 5.2.4.1.3 in the version from 4 October 2014 and art. 5.2.4.1.1 in the version from 1 August 2006 with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified.","Point 3°, a), 2) distinguishes the operator of the producing installation ('exploitant van de installatie') from the landfill operator ('exploitant van de stortplaats'); the retention sentence uses the bare term. The control-test results of art. 5.2.4.1.4, § 4 are also kept 10 years (not claimed).","For Flie: a contractor delivering waste is not the landfill operator; this duty is shown for context only.","LR5 improvement 2026-12-23: split from the compound record lk-8f85051e-b249-49f1-9076-95981c65d304, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e) found joined duties of different actors in art. 5.2.4.1.3; this record states the operator's 10-year retention of the characterisation information (1°, fifth subparagraph). Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after the INITIAL_REVIEW finding of claude-w25-rev-a (package lp-a537b261eb8ca02ef7184274), the scope article of section 5.2.4, art. 5.2.4.0.1 (installations of rubrics 2.3.6 and 2.4.4 of the classification list), is added as a condition with its quotation; the content of those rubrics was not read here. The rule itself is unchanged.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8f85051e-b249-49f1-9076-95981c65d304","evidenceIds":["e1"],"note":"Atomic successor of the compound record on basic characterisation of waste at landfills (art. 5.2.4.1.3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the version of art. 5.2.4.1.3 of VLAREM II printed in the Codex Vlaanderen text, the latest start among the quoted parts; art. 5.2.4.0.1 is archived from 20 September 2013 and art. 5.2.4.1.1 from 1 August 2006. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0ba49559-a224-4ad7-bfef-a296e1abab4a

- inputSha256: `49b475cb531d64647949430f99c27fafceefbf0da7e67855091bddd791a94efa`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-828b6d89193f148c522bcffa (context), flemish-vlarem-ii-1995/p-38e747cdd88a032a0754061f (cited), flemish-vlarem-ii-1995/p-3b4ff4bb309230fb60244dbf (context), flemish-vlarem-ii-1995/p-ec755265b95d8210434dc9a2 (cited), flemish-vlarem-ii-1995/p-ffe9be45f2f62c8b7147f165 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (cited), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context), flemish-vlarem-ii-1995/p-1021c5afddf735c2b3b08030 (cited), flemish-vlarem-ii-1995/p-68dbc574365c1f8526a3cffe (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0ba49559-a224-4ad7-bfef-a296e1abab4a","kind":"obligation","title":"VLAREM II art. 5.17.4.3.10, § 2, first and second sentences (stores of dangerous liquids in above-ground containers, subsection 5.17.4.3 of section 5.17.4, rubric 17; version from 1 June 2015): the contents of a leaking container are pumped or transferred without delay into another suitable container, and spilled liquids are immobilised without delay and put into a drum intended for that purpose","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38e747cdd88a032a0754061f","versionStart":"2015-06-01","quote":"ART. 5.17.4.3.10. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ec755265b95d8210434dc9a2","versionStart":"2015-06-01","quote":"§2. De inhoud van een lekkende houder wordt onverwijld in een andere geschikte houder overgepompt of overgeladen. Gemorste vloeistoffen worden onverwijld geïmmobiliseerd en in een speciaal daartoe bestemd vat gebracht."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-256c0827eccaf30608e03f3f","versionStart":"2015-06-01","quote":"Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1021c5afddf735c2b3b08030","quote":"Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"}],"actor":{"text":"The operator of a store of dangerous liquids under section 5.17.4 of VLAREM II (installations of rubric 17 in so far as they concern dangerous solids or liquids), subsection 5.17.4.3 (storage of dangerous liquids in above-ground containers, 'bovengrondse houders', per the heading of that subsection).","evidenceIds":["e1","e3","e6"]},"action":{"text":"Pumps or transfers the contents of a leaking container into another suitable container, and immobilises spilled liquids and puts them into a drum intended for that purpose.","evidenceIds":["e2"]},"conditions":[{"text":"The duty arises when a container leaks or liquid is spilled.","evidenceIds":["e2"]},{"text":"Section 5.17.4 applies to installations of rubric 17 in so far as they concern dangerous solids or liquids; for liquid fuels only hazard pictogram GHS02 counts (art. 5.17.4.1.2, § 1).","evidenceIds":["e3","e5"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer in ports, on quays or in rail yards, is not subject to these rules (art. 5.17.4.1.2, § 2; the second subparagraph brings back stores in ports, along quays or in rail yards intended for regular short-term storage, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4).","evidenceIds":["e4"]}],"timing":[{"text":"Without delay ('onverwijld'); article version recorded as in force from 1 June 2015.","evidenceIds":["e1","e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 5.17.4.1.1, 5.17.4.1.2, 5.17.4.3.10 and 5.17.4.3.11 in the versions from 1 June 2015 with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified.","The third sentence of § 2 (intervention materials kept present) is a separate record split from the same original.","For Flie: spill-response materials and the rainwater check fit an office-defined checklist for a depot store, and a spill could be logged as an incident with photos; Flie does not report to authorities and does not claim compliance.","LR5 improvement 2026-12-23: split from the compound record lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e) found joined separately amendable duties of arts. 5.17.4.3.10 and 5.17.4.3.11 with different triggers; this record states art. 5.17.4.3.10, § 2, first and second sentences (leaking containers and spills dealt with without delay). Quotations re-checked against the archived Codex text; the scope article 5.17.4.1.1 and the transport exclusion of art. 5.17.4.1.2, § 2 are added. The original keeps its text and history.","LR5 improvement 2026-12-24: after the INITIAL_REVIEW findings of claude-w25-rev-a and claude-w25-rev-b (package lp-a537b261eb8ca02ef7184274), the title and actor now state that subsection 5.17.4.3 concerns storage of dangerous liquids in above-ground containers, quoting the subsection heading from the archived Codex table of contents (replaced by BVR 16 May 2014, art. 271, from 1 June 2015); underground containers fall under subsection 5.17.4.2, which this record does not state. The rule itself is unchanged.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6","evidenceIds":["e1"],"note":"Atomic successor of the compound record on spills, leaking containers and rainwater in bunds; the heading quoted is the article this record states."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e2","e3","e4","e5","e7"],"note":"Start of the versions of arts. 5.17.4.1.1, 5.17.4.1.2 and 5.17.4.3.10 of VLAREM II printed in the Codex Vlaanderen text. Storage that already existed on 1 June 2015 under less strict conditions had to meet the stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0cac25e5-5765-4383-a931-2466db01d502

- inputSha256: `4a77371c2be36b705b446a6c7d9aee6a3fdb43d1a40ba5897f31c9dac5ad198c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-103af03dc7b4ab3c5f8b12b5 (context), flemish-vlarem-ii-1995/p-f3e18bb2072c720a89cd0738 (cited), flemish-vlarem-ii-1995/p-aa4f958cb65447bb0bc594dc (context), flemish-vlarem-ii-1995/p-b450be85c9d09d3ac9634d51 (context), flemish-vlarem-ii-1995/p-e5105981344cd985ee9aa7db (cited), flemish-vlarem-ii-1995/p-add271578a63200e28dfba34 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0cac25e5-5765-4383-a931-2466db01d502","kind":"deadline","title":"Data after drilling a large groundwater extraction (VLAREM II art. 5.53.4.8, wording from 24 June 2021): at the latest ninety days after drilling, re-drilling, constructing, modifying or rebuilding a groundwater extraction or extraction unit with a permitted volume of more than 30,000 m3 a year, the operator sends data, including the quality of the pumped groundwater, to the VMM entity competent for groundwater advice; from 1,000,000 m3 a year a pumping-test report is added","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3e18bb2072c720a89cd0738","versionStart":"2021-06-24","quote":"Ten laatste negentig dagen na het boren respectievelijk het herboren of de aanleg, wij­ziging of verbouwing van een grondwaterwinning of grondwater­winningseenheid, waarvan het vergunde volume meer dan 30.000 m3 per jaar bedraagt, be­zorgt de exploitant de volgende gegevens aan de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3e18bb2072c720a89cd0738","versionStart":"2021-06-24","quote":"7° de kwaliteit van het opgepompte grondwater aan de hand van de analyseresultaten bedoeld in artikel 5.53.4.5. § 1;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3e18bb2072c720a89cd0738","versionStart":"2021-06-24","quote":"10° vanaf een vergund debiet van 1.000.000 m3 per jaar, het verslag van een deskundig uitgevoerde pomp­proef;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e5105981344cd985ee9aa7db","versionStart":"2025-04-08","quote":"§ 1. Deze afdeling is alleen van toepassing op activiteiten die in de eerste klasse ingedeeld zijn van rubriek 53.5.2°, c), 53.6, 53.7, 53.8 en 53.12."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen"}],"actor":{"text":"The operator of a groundwater extraction or groundwater extraction unit (rubric 53).","evidenceIds":["e1"]},"action":{"text":"Send the listed data to the entity of the Flemish Environment Agency competent for groundwater advice, including the quality of the pumped groundwater based on the analyses of art. 5.53.4.5 § 1.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Section 5.53.4, which contains this article, applies only to activities classified in the first class of rubrics 53.5.2°, c), 53.6, 53.7, 53.8 and 53.12.","evidenceIds":["e4"]},{"text":"The permitted volume exceeds 30,000 m3 a year.","evidenceIds":["e1"]},{"text":"Triggered by drilling or re-drilling, or by the construction, modification or rebuilding of the extraction or extraction unit.","evidenceIds":["e1"]}],"exceptions":[{"text":"Dewatering technically needed to carry out works or lay utilities is rubric 53.2 of the classification list (version from 3 November 2026), which art. 5.53.4.1, § 1 does not list, so section 5.53.4 and this duty do not apply to it.","evidenceIds":["e4","e5"]}],"timing":[{"text":"At the latest ninety days after the drilling, re-drilling, construction, modification or rebuilding.","evidenceIds":["e1"]}],"quantities":[{"text":"Threshold of more than 30,000 m3 a year of permitted volume.","evidenceIds":["e1"]},{"text":"From a permitted flow of 1,000,000 m3 a year, the report of an expertly performed pumping test is also sent.","evidenceIds":["e3"]}],"limitations":["Items 1° to 6°, 8°, 9° and 11° are shown as '...' (repealed or not reproduced) in the archived text; the full list of data in force must be checked in the official text.","Construction dewatering: dewatering technically needed to carry out works or lay utilities is rubric 53.2 of the classification list (annex 1, rubrics 46 to 56.2, version from 3 November 2026 to 25 September 2027, Codex version 1553171), and art. 5.53.4.1, § 1 limits section 5.53.4 to first-class activities of rubrics 53.5.2°, c), 53.6, 53.7, 53.8 and 53.12, so this duty does not reach a rubric 53.2 dewatering. Whether a particular pumping is rubric 53.2 or another rubric follows from the site's permit or notification and was not verified; the classification-list version from 26 September 2027 was not compared.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","LR5 improvement 2026-12-23: after a blind Opus review (claude-w25-rev-b) the open question whether construction dewatering is covered is answered from the texts: rubric 53.2 is not among the rubrics of art. 5.53.4.1, § 1.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5"],"note":"Latest start among the quoted parts: rubric 53 of the classification list (annex 1 of VLAREM II) is archived in the version from 3 November 2026 to 25 September 2027; the version from 26 September 2027 repeats the quoted parts. The duty in art. 5.53.4.8 is archived from 24 June 2021 and its scope in art. 5.53.4.1 from 8 April 2025, so the rule probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version of rubric 53 ends on 25 September 2027, but the next version repeats the quoted parts; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0d239501-5d3b-41e2-be46-0388dfc76d6c

- inputSha256: `848c4418da5f327b1f2569987e139a1cc4b8283e5b0120d749ed6793eb2e16db`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-76ada976dabee51405961405 (context), flemish-vlarem-ii-1995/p-b9df34378171a26e81b9b36d (cited), flemish-vlarem-ii-1995/p-d2c6233d5f77b873cd28916e (context), flemish-vlarem-ii-1995/p-3345515c47d45ce2666b30a7 (context), flemish-vlarem-ii-1995/p-4a670db8708e3fb17d08efb8 (cited), flemish-vlarem-ii-1995/p-2a81824dcea2fa57d8d5fe02 (context), flemish-vlarem-ii-1995/p-d022b594267c49b159220165 (context), flemish-vlarem-ii-1995/p-87fd1d1174fb9dab07442b57 (cited), flemish-vlarem-ii-1995/p-63fd265cf3468851b75d0c71 (context), flemish-vlarem-ii-1995/p-31eb648680af7e78a60457e3 (context), flemish-vlarem-ii-1995/p-fd355f6b8c5aa3b9e6eca6b0 (cited), flemish-vlarem-ii-1995/p-dfa05101451144b877e58355 (cited), flemish-vlarem-ii-1995/p-ac549ce3116ebb21404893c2 (context), flemish-vlarem-ii-1995/p-b02719ff4d4c63be4aa3f3ed (context), flemish-vlarem-ii-1995/p-bba69c450484a67ccd845958 (cited), flemish-vlarem-ii-1995/p-b95b106c96f5ee35348b7ce6 (cited), flemish-vlarem-ii-1995/p-9a380d236452f66cc3cf9e09 (context), flemish-vlarem-ii-1995/p-d088c7e86d113785730a343c (cited), flemish-vlarem-ii-1995/p-aae6ff484820d53a326d2261 (cited), flemish-vlarem-ii-1995/p-47a5a6205711e214ab9e730b (context), flemish-vlarem-ii-1995/p-7449c19f7a1e012d8e492100 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d239501-5d3b-41e2-be46-0388dfc76d6c","kind":"threshold","title":"Flemish VLAREM II art. 4.4.7.2.2bis (non-channelled dust emissions): silos for dusty substances of dust category SC1 (dust-sensitive, not wettable) or SC2 (dust-sensitive, wettable) are fitted with a dust removal installation, with a dust emission limit value of 10 mg/Nm followed by a character shown as '®' in the archived text (evidently mg/Nm³, not confirmed against the Belgian Official Gazette); for installations permitted before 1 July 2014 this applies from 1 July 2017","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9df34378171a26e81b9b36d","versionStart":"2014-10-02","quote":"Silo's voor de opslag van stuivende stoffen van stuifcategorie SC1 en SC2 worden uitgerust met een stofverwijderingsinstallatie."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9df34378171a26e81b9b36d","versionStart":"2014-10-02","quote":"Voor installaties vergund voor 1 juli 2014, geldt deze bepaling vanaf 1 juli 2017."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"1° SC1 : stuifgevoelig, niet bevochtigbaar;\n2° SC2 : stuifgevoelig, wel bevochtigbaar;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9df34378171a26e81b9b36d","versionStart":"2014-10-02","quote":"ART. 4.4.7.2.2bis. (vanaf 2014-10-02)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87fd1d1174fb9dab07442b57","versionStart":"2013-04-19","quote":"§ 1. De exploitant neemt maatregelen om de stofemissies die afkomstig zijn van de opslag van stuivende stoffen en van installaties waarbij stuivende stoffen worden getransporteerd of behandeld, zo laag mogelijk te houden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9df34378171a26e81b9b36d","versionStart":"2014-10-02","quote":"Er geldt een emissiegrenswaarde voor stof van 10 mg/Nm"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd355f6b8c5aa3b9e6eca6b0","versionStart":"2019-10-01","quote":"Bijlage 4.4.7.1. - Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dfa05101451144b877e58355","versionStart":"2019-10-01","quote":"Cement | vochtgehalte 0,3 % | SC1 | 5)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bba69c450484a67ccd845958","versionStart":"2019-10-01","quote":"Gips | | SC1"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d088c7e86d113785730a343c","versionStart":"2019-10-01","quote":"Vliegas | vochtgehalte < 1 % | SC2 | 4) 5)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aae6ff484820d53a326d2261","versionStart":"2019-10-01","quote":"| grof zand (waaronder beton-, metsel- en filterzand voor de betonmortel en betonproductenindustrie) | SC2"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b95b106c96f5ee35348b7ce6","versionStart":"2019-10-01","quote":"Grof toeslagmateriaal voor de betonmortel en betonproductenindustrie (waaronder grind, lytag, kalksteen, lava, granulaat) | | SC3"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :\n1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld."}],"actor":{"text":"The operator of a classified installation with silos storing SC1 or SC2 dusty substances.","evidenceIds":["e1","e5","e4"]},"action":{"text":"Fits the silos with a dust removal installation meeting the dust emission limit value.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to silos storing dusty substances of dust category SC1 or SC2.","evidenceIds":["e1","e3"]},{"text":"Annex 4.4.7.1 (version from 1 October 2019) places cement (moisture 0.3 %) and gypsum in SC1 and fly ash (moisture < 1 %) and coarse sand for concrete, masonry and filter use in SC2, and coarse aggregate for concrete (gravel, limestone, granulate) in SC3; silos of SC1 or SC2 products fall under the rule unless the operator determines another category under art. 4.4.7.2.1.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"Since 1 January 2014 the operator itself determines the dust category, on the basis of comparable substances in annex 4.4.7.1 or a test developed for it, where a listed substance's physico-chemical properties during its stay on the site consistently place it in another category, or where the substance is not listed; the operator records the category and its reasons for the supervising authority (art. 4.4.7.2.1). The annex listing is therefore not conclusive for a given silo.","evidenceIds":["e13","e14"]}],"timing":[{"text":"For installations permitted before 1 July 2014, the rule applies from 1 July 2017.","evidenceIds":["e2"]}],"quantities":[{"text":"Dust emission limit value 10 mg/Nm³ (the source shows 'mg/Nm®'; the quote stops before that character; see the limitations).","evidenceIds":["e6"]}],"limitations":["Research package rq-294c1b34fbdcf3b344f145678c4f00bc (flemish-vlarem-ii-1995). Assigned passage p-b9df34378171a26e81b9b36d; context passages p-4a670db8708e3fb17d08efb8 (art. 4.4.7.2.1, version from 1 October 2019, dust categories) and p-87fd1d1174fb9dab07442b57 (art. 4.4.7.1.1 § 1).","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 4.4.7.1.1 (version from 19 April 2013), art. 4.4.7.2.1 (version from 1 October 2019) and art. 4.4.7.2.2bis (version from 2 October 2014) as the current versions, with no later or announced future version. Annex 4.4.7.1 is cited in its version from 1 October 2019, also current on that date. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Unit (phase-2 follow-up): the character after 'mg/Nm' is U+00AE ('®') in Codex Vlaanderen itself, both in the consolidated article (WetgevingArtikelVersie 1250473, read on 9 December 2026) and in Codex's copy of the inserting provision (art. 4.1.2.4 of the Flemish government decree of 16 May 2014, 'titel III van het VLAREM', Belgian Official Gazette 22 September 2014, p. 74170, numac 2014035934); it is not an error of Flie's conversion. The Gazette original could not be read (the Gazette site answered with a bot challenge). VLAREM II writes every comparable limit as 'mg/Nm³' or 'mg/Nm3' and the same character appears once more, in an NOx limit, so 'mg/Nm³' is the evident reading, but it stays unconfirmed against the Gazette; the quote stops before the character. Section 4.4.7 applies to classified installations; whether a mobile cement silo on a construction site is part of a classified installation was not verified (art. 5.30.0.1 § 2 excludes concrete and mortar mixers and works-linked mineral treatment from chapter 5.30, and rubric 30.3 classifies mortar and concrete plants by installed power, see lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf).","Art. 4.4.7.2.3 (version from 23 February 2017; the passage index labels the text range p-43a2c3799b69fe5f7930a825 'Art. 4.4.7.2.4' mechanically) limits only arts. 4.4.7.2.4 to 4.4.7.2.9 to installations with more than 5,000 m2 of storage area or more than 70,000 tonnes a year of transhipment, unless the permit provides otherwise; by its terms it does not limit art. 4.4.7.2.2bis, and its thresholds are not a condition of this rule. The scope record is lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213.","For Flie: no measurement belongs in Flie; a company that runs a classified depot with silos could record the permit condition as its own data.","LR5 improvement 2026-12-23: after a GPT-6.2 review (chatgpt-p1020-20261214-2105) and two blind Opus reviews (claude-w25-rev-a and -b), the title no longer states the unit as mg/Nm³ but as the archived text shows it (the reading mg/Nm³ stays unconfirmed), the operator's own determination of the dust category under art. 4.4.7.2.1, third paragraph, is added as an exception to the annex listing, and the limitation on art. 4.4.7.2.3 now states that it names only arts. 4.4.7.2.4 to 4.4.7.2.9.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e3","e7","e8","e9","e10","e11","e12"],"note":"Latest start among the quoted parts: art. 4.4.7.2.1 and annex 4.4.7.1 of VLAREM II (dust categories) are archived in the versions from 1 October 2019. The silo rule in art. 4.4.7.2.2bis is archived from 2 October 2014; for installations permitted before 1 July 2014 it applies from 1 July 2017. The rule probably applied earlier than the date given here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0d86dee8-b1c5-4ff0-9b04-ec834539a6bf

- inputSha256: `dbebb240f8ba25721be5aa47f7df3a522e1972844df774b209ac70823631e800`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3304f06ada8dd3fa2367dc80 (context), flemish-vlarem-ii-1995/p-8c69e1ba40654eceb8de26d0 (cited), flemish-vlarem-ii-1995/p-f5025b86828b8bc26ada89cd (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d86dee8-b1c5-4ff0-9b04-ec834539a6bf","kind":"deadline","title":"Filling of quarries, excavations and other pits, instability survey and report (VLAREM II art. 5.60.7): after an instability of more than 500 m³ that affected a final slope or the plot boundary, the operator surveys the slope geometry within seven calendar days and sends it with a detailed instability report to the natural resources division within ninety calendar days; the report states where work was going on at the time and contains at least a photo report, a survey plan with at least three profiles before and after, data on the filling and its method, the estimated cause, a stability study, measures taken and proposed further measures with a timetable","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c69e1ba40654eceb8de26d0","versionStart":"2014-10-04","quote":"In geval van een instabiliteit met een volume van meer dan 500 m³ waarbij een definitieve helling of de perceelgrens werd aangetast, meet de exploitant binnen zeven kalenderdagen de geometrie van de hellingen op."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c69e1ba40654eceb8de26d0","versionStart":"2014-10-04","quote":"De exploitant bezorgt de opgemeten geometrie samen met een omstandig instabiliteitsrapport binnen negentig kalenderdagen aan de afdeling, bevoegd voor natuurlijke rijkdommen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c69e1ba40654eceb8de26d0","versionStart":"2014-10-04","quote":"Het instabiliteitsrapport vermeldt duidelijk waar er werkzaamheden werden uitgevoerd op het ogenblik dat de instabiliteit zich voordeed, en bevat ten minste de volgende informatie:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c69e1ba40654eceb8de26d0","versionStart":"2014-10-04","quote":"1° een fotoreportage;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c69e1ba40654eceb8de26d0","versionStart":"2014-10-04","quote":"2° een opmetingsplan van de zone ter hoogte van de instabiliteit, met inbegrip van ten minste drie profielen waaronder de situatie voor en na de instabiliteit, en met vermelding van alle beschikbare informatie uit eerder uitgevoerde grondonderzoeken;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c69e1ba40654eceb8de26d0","versionStart":"2014-10-04","quote":"3° gegevens over de opvulling en opvullingswijze;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c69e1ba40654eceb8de26d0","versionStart":"2014-10-04","quote":"4° een inschatting van de oorzaak van de instabiliteit;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c69e1ba40654eceb8de26d0","versionStart":"2014-10-04","quote":"5° een stabiliteitsstudie;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c69e1ba40654eceb8de26d0","versionStart":"2014-10-04","quote":"6° een overzicht van de reeds genomen maatregelen;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c69e1ba40654eceb8de26d0","versionStart":"2014-10-04","quote":"7° een voorstel van de bijkomende te nemen maatregelen en een tijdsschema."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld."},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"}],"actor":{"text":"The operator of a rubric 60 installation for filling quarries, excavations or other pits.","evidenceIds":["e1","e11"]},"action":{"text":"Surveys the geometry of the slopes and sends it with a detailed instability report to the division responsible for natural resources.","evidenceIds":["e1","e2"]},"conditions":[{"text":"An instability with a volume above 500 m³ that affected a final slope or the plot boundary.","evidenceIds":["e1"]},{"text":"The filling is classified under rubric 60: the deepest point of the pit lies at least 1.5 m below ground level (measured before the first filling), and the capacity is 1,000 to 10,000 m³ (class 2) or more than 10,000 m³ (class 1); the rubric lists no class below 1,000 m³.","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"Survey within seven calendar days; survey and report delivered within ninety calendar days.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"More than 500 m³.","evidenceIds":["e1"]},{"text":"Minimum report content: where work was being carried out when the instability occurred; a photo report; a survey plan with at least three profiles including the situation before and after and all available information from earlier soil investigations; data on the filling and filling method; an estimate of the cause; a stability study; an overview of measures already taken; a proposal of further measures with a timetable.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Research package rq-d604c0ca7e5d103f1112413fb55abbf7 (flemish-vlarem-ii-1995). Assigned passages p-8c69e1ba40654eceb8de26d0; context passages p-28136c51a8ff752e516df673. Phase 2 (9 December 2026) added the rubric 60 thresholds from the per-rubric source (p-ed608898a619ca194c9ecd1c) as a scope condition.","Force (P1-079 phase 2, 9 December 2026): the Codex Vlaanderen consolidation on 9 December 2026 shows this version of art. 5.60.7 (from 4 October 2014) as current, with no later or future version; Official Gazette amending decrees not read, and the authentic Gazette text was not checked.","Art. 5.60.1 (scope of chapter 5.60, context passage p-28136c51a8ff752e516df673): Codex gives no start date for its version (the archive shows '(vanaf )'); Codex on 9 December 2026 shows that version as current with no later or future version, so from when the scope wording applies is unknown.","Scope as in the art. 5.60.6 proposition of this batch (lk-3b414e0a-2d51-428d-9ab5-77291bc8765f): functional raising above ground level and filling exposed cellars during building or demolition works with soil fit for use fall outside rubric 60, and filling with waste falls under rubric 2. Rubric 60 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, annex 1 'Rubriek 57 tot 63', from 3 November 2026), whose table rows keep their columns (rubric | sub-item | ... | description | class | ...); Codex on 9 December 2026 shows that version as current with no later version. The same text is in the old plain-text copy (p-0b077416676500f4ad1f5524, mechanically labelled 'Art. 5.59.1.2') with ambiguous columns. Whether a given filling is classified depends on the pit depth before the first filling, the capacity and the filling material, which the company or its permit establishes; Flie must not conclude that a company or site is classified.","Whether the seven and ninety days run from the occurrence or the discovery of the instability is not stated in the passage.","For Flie: the photo report and the record of where work was going on at the time are the parts a field app could help collect (site photos with time, work orders active that day); the stability study and survey are specialist work outside Flie.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e12"],"note":"Latest start among the quoted parts: rubric 60 of the classification list (annex 1 of VLAREM II), which sets the scope, is archived in the version from 3 November 2026. The duty in art. 5.60.7 is archived from 4 October 2014, so it probably applied earlier. Art. 5.60.1 has no printed start date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0e36440c-21fd-4a27-816b-95aec6f18c8e

- inputSha256: `2bcad513ae14807f73df215ad00dbcc3f973069e9ad15b582e58d510a3925e2a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-71769b721271d454f9ad3a02 (context), flemish-vlarem-ii-1995/p-28087a67bb3a6c2f77d3d958 (cited), flemish-vlarem-ii-1995/p-e3e9f070588e63ce582bb01d (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (cited), flemish-vlarem-ii-1995/p-e5105981344cd985ee9aa7db (context), flemish-vlarem-ii-1995/p-add271578a63200e28dfba34 (cited), flemish-vlarem-ii-1995/p-937b9f0f68830b2270d5dd03 (context), flemish-vlarem-ii-1995/p-a8b6ecdf5bb49eccf7dff64f (context), flemish-vlarem-ii-1995/p-464746ec4d83dd7210468eb0 (cited), flemish-vlarem-ii-1995/p-026bb255a560453825cf219a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-76d00d45014823a3166ae1f0 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e1549afe69e01a3c7a3eb9b9 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4220667155f539c1545c86 (context), flemish-vlarem-ii-1995/p-231bb9ab807d78c21f35c16c (context), flemish-vlarem-ii-1995/p-5b539a484b5d330c5db0b562 (cited), flemish-vlarem-ii-1995/p-998d2c6ee921c6e952179e6c (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (cited), flemish-vlarem-ii-1995/p-50a3b23eef18fac2d3379951 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e36440c-21fd-4a27-816b-95aec6f18c8e","kind":"obligation","title":"VLAREM II art. 5.53.2.1 (groundwater extraction, rubric 53): clay plugs at the separating layers or cementing of the space between the inserted pipes and the borehole wall is mandatory","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Winning van grondwater"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-add271578a63200e28dfba34","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-464746ec4d83dd7210468eb0","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"(ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e1549afe69e01a3c7a3eb9b9","quote":"5.53.2.1. (... - ...)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5b539a484b5d330c5db0b562","versionStart":"2017-02-23","quote":"(In afwijking van artikel 3.2.1.2, § 3, en tenzij anders vermeld in de desbetreffende bepalingen moeten bestaande inrichtingen aan de strengere en bijkomende voorschriften die door het B.V.R. 19 januari 1999 aan dit besluit worden toegevoegd, voldoen:\n1° vanaf 1 januari 2003 voor de strengere of bijkomende voorschriften die emissie- of constructienormen betreffen;\n2° vanaf 1 januari 2000 voor de strengere of bijkomende voorschriften die geen emissie- of constructienormen betreffen;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06e50ffb12389ad913b211ba","versionStart":"2010-03-05","quote":"Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de waterbeheersing van mijnverzakkingsgebieden"}],"actor":{"text":"Operator of a classified groundwater extraction (rubric 53) and the company that drills or builds the well. The article names no addressee; both are inferred.","evidenceIds":["e1","e2"]},"action":{"text":"Place clay plugs at the level of the separating layers, or cement the space between the inserted pipes and the wall of the borehole (alternatives; one of them is mandatory).","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.53 applies to the installations of rubric 53 of the classification list, groundwater extraction, which includes dewatering for works and utilities (rubric 53.2) (art. 5.53.1.1 § 1, version from 26 November 2022).","evidenceIds":["e2","e3","e4"]},{"text":"The rules also apply to the monitoring wells (peilputten) that arts. 5.53.4.1 and 5.53.6.2.5 require (versions from 8 April 2025).","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Not classified in rubric 53, and so outside chapter 5.53, if they lie outside protection zone type III: extraction only with a hand, foot or nose pump; extraction of at most 150 m³ a year used only for household purposes; dewatering of at most 150 m³ net a year needed to make or keep the use or operation of structures or sites possible, or for maintenance works on the structures on the site, except the dewatering classified in rubric 53.5, 1° (operation of public roads, tunnels included, or public transport infrastructure) or 53.5, 2° (water control in mining subsidence areas); and dewatering technically necessary for works, utilities or preliminary archaeological research with less than 1,000 m³ a day and less than 10,000 m³ a year, a lowering of the groundwater to at most 4 m below ground level and a period of at most 14 days after start-up (annex 1, version from 3 November 2026). This is no exemption from the rule itself: art. 6.9.1.2 (version from 5 March 2010) imposes the same rule, in the same words, on groundwater extractions and boreholes that are not classified (art. 6.9.0.1).","evidenceIds":["e7","e2","e12","e13","e14","e15"]},{"text":"Drainage at private housing units, or to comply with legal duties for operating installations, public roads (tunnels included) or public transport infrastructure, is not classified in any zone. Chapter 5.53 then does not apply, but art. 6.9.1.2 imposes the same rule where non-classified groundwater extraction or a borehole is involved.","evidenceIds":["e8","e2","e12","e13"]}],"timing":[{"text":"Inserted by the decree of 19 January 1999, art. 240, in force on 1 May 1999 according to the Codex annotation.","evidenceIds":["e9"]},{"text":"The archived Codex lists art. 5.53.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026.","evidenceIds":["e1","e10"]},{"text":"Existing installations had to meet the stricter or additional rules added by the decree of 19 January 1999 from 1 January 2003 for emission or construction standards and from 1 January 2000 for other rules, unless otherwise provided (art. 3.2.1.2 § 3).","evidenceIds":["e11"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.53.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Drilling, building or changing the well may only be done by a recognised drilling company, unless the activity is outside that recognition: lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80 (art. 5.53.1.2). The code of good practice of annex 5.53.1 gives technical detail and was not compared here.","Groundwater extractions and boreholes that are not classified fall under chapter 6.9: lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f (art. 6.9.1.1, good practice, recognised drilling company and notification) and lk-06e50ffb-1238-4ad9-a3b2-11baa7c49b2b (art. 6.9.1.2, the same three rules as art. 5.53.2.1, in one record). Other borings are the subject of chapter 5.55: lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d.","Whether this rule is a construction standard (1 January 2003) or another rule (1 January 2000) under the transition for existing installations is not settled by the text; both dates have passed.","The other rules of the article are the separate records lk-df018c77-af11-41cb-8d6b-fc47c68560c7 and lk-f55b626d-3033-44ed-8e1b-583cfce84d88.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000033; scope, start date and transition added.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-fr8): the first exception now states that art. 6.9.1.2 imposes the same rule on non-classified extractions and boreholes, and names the dewatering of rubric 53.5, 1° and 2°, that the 150 m³ exemption leaves out.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000033","evidenceIds":["e1"],"note":"Atomic successor: art. 5.53.2.1, third sentence (clay plugs or cementing)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e14"],"note":"Latest start among the quoted parts: rubric 53 of the classification list (annex 1 of VLAREM II) is archived in the version from 3 November 2026 to 25 September 2027; the version from 26 September 2027 repeats the quoted parts. The duty in art. 5.53.2.1 was inserted by art. 240 of the decree of 19 January 1999, in force on 1 May 1999 according to the Codex annotation, so it applied earlier; the exclusions from rubric 53 are what fixes the later date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version of rubric 53 ends on 25 September 2027, but the next version repeats the quoted parts; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0e5b314a-e21c-42f0-b01f-526caee4ca0b

- inputSha256: `7b5c7680c15d4393e005daa20a6a74d571eda1c09112a8c5b1d714458d851ef8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-099eb7ec7d377d3a1f246522 (context), flemish-vlarem-ii-1995/p-243232e6ddf8b41cee082a2c (cited), flemish-vlarem-ii-1995/p-73bf616f1d909c1f1b2e9231 (cited), flemish-vlarem-ii-1995/p-a732b6a0e8dee6ec7d6c2189 (context), flemish-vlarem-ii-1995/p-8a9c05863872fd03c8cd9894 (cited), flemish-vlarem-ii-1995/p-d3888da469f4e3be5b7c1329 (cited), flemish-vlarem-ii-1995/p-e445e7821cb9408b55597320 (context), flemish-vlarem-ii-1995/p-33d30e0258ba99e1d11f7d37 (context), flemish-vlarem-ii-1995/p-72266b342b6e3c5927225b00 (cited), flemish-vlarem-ii-1995/p-2f93e72319af4fe25d235fa4 (cited), flemish-vlarem-ii-1995/p-da13fe2138ddc642a311ed9d (cited), flemish-vlarem-ii-1995/p-97bec8d205a23630325cd0a6 (cited), flemish-vlarem-ii-1995/p-7ab08eeb4a18321553821fce (context), flemish-vlarem-ii-1995/p-b8685eeb55de17fb2d2ed40d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e5b314a-e21c-42f0-b01f-526caee4ca0b","kind":"obligation","title":"VLAREM II art. 5.17.3.1.6 § 1, 4°, and art. 5.16.1.6 § 1, 4° (gas installations placed after 1 January 2009): after assembly, hoses with their couplings and fixed pipes undergo a test pressure of 1.4 times the maximum working pressure with a minimum of 300 kPa, carried out so that tightness and the absence of deformations and safety-relevant defects are checked as accurately as possible; with the agreement of the environmental expert in the discipline tanks for gases or dangerous substances, the hydrostatic tests may be replaced by gas tests at 1.2 times the maximum working pressure if the constructor tested the pipes hydrostatically at at least 1.5 times; for draw-off hoses with couplings connected to the liquid phase the test is renewed at least every year at the maximum working pressure; for the expanded-gas side of propane and butane stores in fixed unrefrigerated tanks standard NBN D 51-006 replaces these rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-243232e6ddf8b41cee082a2c","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.6. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a9c05863872fd03c8cd9894","versionStart":"2014-10-04","quote":"ART. 5.16.1.6. (vanaf 2014-10-04)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"§1. Voor de installatieleidingen voor gevaarlijke gassen gelden de volgende voorschriften:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3888da469f4e3be5b7c1329","versionStart":"2014-10-04","quote":"§ 1. Voor de installatieleidingen voor samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen gelden de volgende voorschriften :"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-72266b342b6e3c5927225b00","versionStart":"2015-06-01","quote":"§3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en artikel 5.17.3.1.7 echter vervangen door de norm NBN D 51-006 “Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen”."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da13fe2138ddc642a311ed9d","versionStart":"2014-10-04","quote":"§ 3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en de bepalingen van artikel 5.16.1.7 echter vervangen door de norm NBN D 51-006 « Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f93e72319af4fe25d235fa4","versionStart":"2015-06-01","quote":"§4. Paragraaf 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-97bec8d205a23630325cd0a6","versionStart":"2014-10-04","quote":"§ 4. De bepalingen van de paragrafen 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"4° de slangen voorzien van hun koppelingen en de vaste leidingen, worden, na het monteren, onderworpen aan een proefdruk gelijk aan 1,4 maal de maximale werkdruk met een minimum van 300 kPa; deze proef wordt zo uitgevoerd dat de dichtheid en ook de afwezigheid van vervormingen en van eventuele fouten die de veiligheid zouden kunnen schaden zo nauwkeurig mogelijk nagegaan worden;\nmits akkoord van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, kunnen de hydrostatische druktesten vervangen worden door proeven met gas onder een druk van 1,2 maal de maximale werkdruk indien de pijpen bij de constructeur hydrostatisch werden getest op een druk van ten minste 1,5 maal de maximale werkdruk; Voor de aftapslangen voorzien van hun koppelingen aangesloten op de vloeibare fase is deze proef ten minste ieder jaar te hernieuwen; ze heeft plaats aan de maximale werkdruk;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3888da469f4e3be5b7c1329","versionStart":"2014-10-04","quote":"4° de slangen voorzien van hun koppelingen en de vaste leidingen, worden, na het monteren, onderworpen aan een proefdruk gelijk aan 1,4 maal de maximale werkdruk met een minimum van 300 kPa; deze proef wordt zo uitgevoerd dat de dichtheid en ook de afwezigheid van vervormingen en van eventuele fouten die de veiligheid zouden kunnen schaden zo nauwkeurig mogelijk nagegaan worden;\nmits akkoord van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, kunnen de hydrostatische druktesten vervangen worden door proeven met gas onder een druk van 1,2 maal de maximale werkdruk indien de pijpen bij de constructeur hydrostatisch werden getest op een druk van ten minste 1,5 maal de maximale werkdruk; Voor de aftapslangen voorzien van hun koppelingen aangesloten op de vloeibare fase is deze proef ten minste ieder jaar te hernieuwen; ze heeft plaats aan de maximale werkdruk;"}],"actor":{"text":"The operator of a store of dangerous gases (section 5.17.3) or of an installation under chapter 5.16, for its installation pipes and hoses.","evidenceIds":["e3","e4"]},"action":{"text":"Has hoses and fixed pipes pressure-tested after assembly and renews the test of liquid-phase draw-off hoses at least every year.","evidenceIds":["e9","e10"]},"conditions":[{"text":"Paragraphs 1 to 3 of both articles apply to installations placed after 1 January 2009 (§ 4).","evidenceIds":["e7","e8"]},{"text":"The test is carried out so that tightness and the absence of deformations and of defects that could harm safety are checked as accurately as possible.","evidenceIds":["e9","e10"]},{"text":"Gas tests at 1.2 times the maximum working pressure may replace the hydrostatic tests only with the expert's agreement and if the pipes were tested hydrostatically by the constructor at at least 1.5 times the maximum working pressure.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"For pipelines and hoses for liquefied commercial propane, butane or mixtures at stores of these gases in fixed unrefrigerated tanks, the elements in contact with the expanded gas follow standard NBN D 51-006 instead of these provisions and art. 5.17.3.1.7 or art. 5.16.1.7 (§ 3).","evidenceIds":["e5","e6"]}],"timing":[{"text":"After assembly; for liquid-phase draw-off hoses with couplings, renewed at least every year at the maximum working pressure.","evidenceIds":["e9","e10"]},{"text":"For installations placed after 1 January 2009; article versions from 1 June 2015 (art. 5.17.3.1.6) and 4 October 2014 (art. 5.16.1.6).","evidenceIds":["e7","e8","e1","e2"]}],"quantities":[{"text":"Test pressure after assembly 1.4 x maximum working pressure, minimum 300 kPa; gas-test alternative 1.2 x, with a constructor's hydrostatic test of at least 1.5 x.","evidenceIds":["e9","e10"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 9 December 2026, carried over from lk-450cce78): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.16.1.6 (from 4 October 2014) and arts. 5.17.3.1.3 and 5.17.3.1.6 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Who carries out the tests is not stated in § 1, 4°, and was not researched.","For Flie: a company with its own gas tank could keep the date of the last draw-off hose test as a reminder; Flie must not certify a test.","LR5 improvement 2026-12-23: split from the compound record lk-450cce78-8881-4f92-bc84-d692d004390f, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined several independently amendable requirements of two regimes; this record states the pressure test after assembly and the yearly retest of liquid-phase draw-off hoses (§ 1, 4°), now with the gas-test alternative. The identically worded rules of art. 5.17.3.1.6 (section 5.17.3) and art. 5.16.1.6 (chapter 5.16) are kept together. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-450cce78-8881-4f92-bc84-d692d004390f","evidenceIds":["e9"],"note":"Atomic successor: § 1, 4° (pressure tests)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e3","e5","e7","e9"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.17.3.1.6, the latest version start among the quoted passages. Art. 5.16.1.6 stands in its version from 4 October 2014. Both cover installations placed after 1 January 2009. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0ed5eac7-3054-48d3-b327-35df478cc161

- inputSha256: `51476b7a99163ad3224912b1b15aa3da7b003f7494599ccfa439dffbb5c8050c`
- dependencyDigests: `{"lk-ae0bc4f1-359c-4106-be16-b08ea012be19": "81cf59bf8ac4ab194e49680bb21dbfb3ba05e2e1656057b15725d0c6268ccae2"}`
- passages: flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0ed5eac7-3054-48d3-b327-35df478cc161","kind":"obligation","title":"VLAREM II, art. 5.17.3.3.17: rules for stores of dangerous gases in fixed tanks existing on 1 May 1999","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"3° met het oog op dat eerste onderzoek bezorgt de eigenaar van de houder aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen alle documenten die het mogelijk kunnen maken over de veiligheid van de houders te oordelen;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"2° het onderzoek, vermeld in punt 1°, omvat:\na) het nazicht van de naleving van de voorschriften van dit besluit en van de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;\nb) het nazien van de veiligheidstoestellen;\nc) het onderzoek van de houder om zich ervan te verzekeren dat hij voldoende veiligheidswaarborgen biedt;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de houder en tot elke andere controle die hij nodig acht; ter gelegenheid van dat onderzoek stelt de milieudeskundige een verslag op met zijn vaststellingen betreffende de naleving van de reglementaire voorschriften en van de opgelegde voorwaarden;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"tenzij de houder reeds bij de bouw door een erkend milieudeskundige werd nagezien en voorzien is van de voormelde letter E gevolgd door de datum van de proef en de ijkstempel van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.17. (vanaf 2017-02-23)"}],"actor":{"text":"The operator of a store of dangerous gases referred to in art. 5.17.3.3.1, § 2. The owner of the tank has a separate duty under point 3°.","evidenceIds":["e1","e2"]},"action":{"text":"Meets the articles listed in art. 5.17.3.3.17 and its points 1° to 4°.","evidenceIds":["e1"]},"conditions":[{"text":"1° The tank carries a number, the maximum working pressure, the test pressure and the letter E followed by the test date and the stamp of the recognised environmental expert.","evidenceIds":["e3"]},{"text":"2° The first examination covers compliance with the rules and the permit conditions, the safety devices, and the tank itself.","evidenceIds":["e4"]},{"text":"3° For that examination the owner gives the expert all documents that help to judge the safety of the tank. Without conclusive documents the expert examines the tank thoroughly. The expert records the findings in a report and sets the period in which the tank can still be used safely before a new examination.","evidenceIds":["e2","e5","e6"]},{"text":"4° The operator keeps any approval certificate of the tank and the examination report available for the mayor and the supervisor.","evidenceIds":["e7"]}],"exceptions":[{"text":"The marks need not be applied at the first examination if an expert already checked the tank at construction and it carries the letter E with the test date and the stamp.","evidenceIds":["e8"]}],"timing":[{"text":"The marks are applied at the latest at the first examination by the expert.","evidenceIds":["e9"]},{"text":"The first examination takes place within the periods of art. 5.17.3.3.8 after the entry into force of the decree.","evidenceIds":["e10"]},{"text":"The quoted article version is dated from 23 February 2017.","evidenceIds":["e11"]}],"limitations":["The listed articles, including the periods of art. 5.17.3.3.8, are not restated here.","For liquefied commercial propane and butane, VLAREM II refers to the royal decree of 21 October 1968. Whether that decree still applies in Flanders is unsettled in the archived sources: Justel records its repeal from 1993 and also the annulment of the repealing decree by the Council of State (judgment 52.260 of 16 March 1995). The matter stays UNKNOWN here (open question Q-1b9e957f-df6d-4612-8d9b-2cb628dfbbb0).","The record does not show that a particular tank or depot is classified or complies.","Read in the archived Codex text of VLAREM II. The Official Gazette texts of the decrees that set these article versions were not read.","Split on 23 December 2026 from lk-2a2ca13d-80ad-407d-9928-14c72c57f101; this record states only the rules for stores existing on 1 May 1999 (art. 5.17.3.3.17).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2a2ca13d-80ad-407d-9928-14c72c57f101","evidenceIds":["e1"],"note":"Atomic successor: the rules for stores existing on 1 May 1999 (art. 5.17.3.3.17)."},{"type":"EXCEPTION_TO","target":"lk-ae0bc4f1-359c-4106-be16-b08ea012be19","evidenceIds":["e1"],"note":"Applies to the stores that art. 5.17.3.3.1, § 2, otherwise excludes."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.17.3.3.17. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-12c4df22-1bff-4966-a57b-d6326688b8d9

- inputSha256: `491d5a4f1c56218adf8e66c790d20d5303ffc6dd91b76b34cd892f339c817db1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context), flemish-vlarem-ii-1995/p-2503894e3898e48b4f663c7d (context), flemish-vlarem-ii-1995/p-9c3e08af0a2cc7b4008aedf3 (cited), flemish-vlarem-ii-1995/p-d2886907eabd4cafa052d4e6 (cited), flemish-vlarem-ii-1995/p-e7ab73393f9f0c9301736f07 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12c4df22-1bff-4966-a57b-d6326688b8d9","kind":"obligation","title":"VLAREM II, annex 5.28, chapter I, § 3: finishing of manure cellars and stores for other liquid fertilisers","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c3e08af0a2cc7b4008aedf3","versionStart":"2019-10-01","quote":"In geval van metselwerk wordt aan beide zijden een cementpleister aangebracht welke ofwel door zijn dikte en samenstelling een mestdichtheid verzekert ofwel voorzien wordt van een speciale afdichtingslaag."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c3e08af0a2cc7b4008aedf3","versionStart":"2019-10-01","quote":"De afwerking moet bestand zijn tegen sulfaten en is in afgesloten bewaarplaatsen zuurbestendig."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c3e08af0a2cc7b4008aedf3","versionStart":"2019-10-01","quote":"In geval van stortbeton zal het al dan niet aanbrengen van een afdichtingslaag (2 tot 6 mm) afhangen van de aanwezigheid van zichtbare scheuren en hun risico van mestdoorlatendheid."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c3e08af0a2cc7b4008aedf3","versionStart":"2019-10-01","quote":"In geval van metselwerk van kalkzandsteen met mortel van categorie M3 of met lijmmortel, wordt enkel aan de buitenzijde een cementpleister aangebracht welke ofwel door zijn dikte en samenstelling een waterdichtheid verzekert ofwel voorzien wordt van een speciale afdichtingslaag"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2886907eabd4cafa052d4e6","versionStart":"2019-10-01","quote":"In geval van andere materialen en uitvoeringen dient de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022."}],"actor":{"text":"The operator of a slurry store in an installation of subrubric 28.2, or of a store for other liquid fertilisers under art. 5.28.4.3.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Has the walls finished according to § 3 of chapter I of annex 5.28.","evidenceIds":["e3","e5","e6"]},"conditions":[{"text":"Masonry is rendered with cement on both sides, manure-tight by its thickness and composition or with a special sealing layer.","evidenceIds":["e6"]},{"text":"The finish resists sulphates and, in closed stores, acids.","evidenceIds":["e7"]},{"text":"For cast concrete, whether a sealing layer of 2 to 6 mm is applied depends on the presence of visible cracks and their risk of letting manure through.","evidenceIds":["e8"]}],"exceptions":[{"text":"Sand-lime masonry with mortar of category M3 or with glue mortar is rendered only on the outside, watertight by its thickness and composition or with a special sealing layer.","evidenceIds":["e9"]},{"text":"Other materials and designs are possible if an expert study shows that they are sound.","evidenceIds":["e10"]},{"text":"Section 5.28.2 does not apply to manure stores attached to an installation of subrubrics 9.3 to 9.8.","evidenceIds":["e11"]}],"timing":[{"text":"The quoted version of the annex is dated from 1 October 2019.","evidenceIds":["e6"]}],"limitations":["The annex binds through art. 5.28.2.3, § 2, a), and art. 5.28.4.3, § 2, 1°. It places no separate duty on the builder.","Art. 5.28.2.3, § 9, on stores that already existed, was not restated. Check it before applying the annex to an existing store.","Art. 5.9.2.3, § 2, for stores attached to installations of subrubrics 9.3 to 9.8 still refers to the repealed annex 5.9. Whether annex 5.28 binds for those stores is UNKNOWN.","The sentence on other materials and designs stands at the end of § 4. Reading it as covering the whole of chapter I is an interpretation.","Read in the archived Codex text of VLAREM II. The Official Gazette texts of the decrees that set these article versions were not read.","Split on 23 December 2026 from lk-af021c3a-98ca-4855-9ed0-f06dc7252d23; this record states only the finishing (§ 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-af021c3a-98ca-4855-9ed0-f06dc7252d23","evidenceIds":["e3"],"note":"Atomic successor: the finishing (§ 3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-01","evidenceIds":["e12"],"note":"VLAREM II art. 5.28.4.3, § 2, which makes the annex binding for stores of other liquid fertilisers, applies to installations permitted before 1 October 2019 from 1 October 2022. Annex 5.28 and arts. 5.28.2.3 and 5.28.4.3 stand in their versions from 1 October 2019, so for slurry stores of subrubric 28.2 and for newer installations the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-15694e69-38aa-4299-8663-5f19ae70dda4

- inputSha256: `ac1b81ae959aea8f14e0f0b2431a9cdf8cfb633b31ed3f8247e03b4559ca91f8`
- dependencyDigests: `{"lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da": "bfed834030b294ad4b5634351230babe7f13d466922938d6a559b78ac10980ad"}`
- passages: flemish-vlarem-ii-1995/p-7b40982828d8ec64ad03fa23 (context), flemish-vlarem-ii-1995/p-da61c8f00bf927f7bcbc6c11 (cited), flemish-vlarem-ii-1995/p-c462901c78f480a5c0c5d1bb (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cb76c6223931f657d2208031 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-ce52cfd9497f351fdaef3518 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-081202e24445298f0ca0ddb3 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4bf4b06b5480e65b89710d1e (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-13f7484cf3f6215e8987e104 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-cd775e2d40ac5f12f7873719 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-15694e69-38aa-4299-8663-5f19ae70dda4","kind":"threshold","title":"VLAREM II art. 4.4.1.2, b) (classified installations in air protection zones): liquid fuel for heating buildings contains at most 1 % sulphur by weight, whatever its type","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da61c8f00bf927f7bcbc6c11","quote":"In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da61c8f00bf927f7bcbc6c11","quote":"b) het zwavelgehalte van vloeibare brandstoffen mag niet meer bedragen dan 1 % van het gewicht, ongeacht het type van de gebruikte vloeibare brandstof;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-ce52cfd9497f351fdaef3518","quote":"4.4.1.2. (... - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4bf4b06b5480e65b89710d1e","versionId":"1533300","versionStart":"2026-12-12","quote":"2° beschermingszone: een geografisch afgebakende zone die vanuit milieu-oogpunt bijzonder moet worden beschermd, namelijk:"},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-13f7484cf3f6215e8987e104","versionId":"1533300","versionStart":"2026-12-12","quote":"18° speciale beschermingszone: de volgende zones waarin de te verwachten toename van de verontreiniging ten gevolge van stedelijke en industriële ontwikkelingen moet worden beperkt of voorkomen:"}],"actor":{"text":"Operator of a classified installation in a protection zone or special protection zone that uses fuel for heating buildings. The article names no addressee; the operator is inferred.","evidenceIds":["e1","e3"]},"action":{"text":"Use only liquid fuel with a sulphur content of at most 1 % by weight for heating buildings, whatever the type of liquid fuel.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The rule covers fuel intended for heating buildings, used in a protection zone or a special protection zone as defined in art. 1.1.2.","evidenceIds":["e1"]},{"text":"The article is in part 4 of VLAREM II, general environmental conditions for classified installations.","evidenceIds":["e3"]},{"text":"The rule applies without prejudice to the provisions of VLAREM II that apply to the whole territory, these zones included.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 4.4.1.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Sulphur content of liquid fuel: at most 1 % of the weight (inclusive maximum).","evidenceIds":["e2"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 4.4.1.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The definitions of 'beschermingszone' and 'speciale beschermingszone' in art. 1.1.2 that this rule relies on were re-enacted as points 2° and 18° of the general air-pollution definitions by art. 2, 3°, of the Flemish government decree of 12 September 2025 (Belgisch Staatsblad 25 November 2025), not deferred by its art. 100 and probably in force from 5 December 2025 (start date not recorded): the special protection zone Antwerp now names the sub-municipalities Zwijndrecht and Burcht and no longer Borsbeek; see lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da.","Product rules on heating fuels were not read: a keyword search of the archive for fuel sulphur content found none. They may set stricter limits than this article, so the practical effect of its sulphur limits is UNKNOWN.","Heating of a building that is not part of a classified installation: part 4 does not reach it by its heading; whether other rules apply was not checked.","The other points of the article are the separate records lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5 and lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000059; limited to classified installations, content of the point stated in full, unread product rules named.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000059","evidenceIds":["e2"],"note":"Atomic successor: art. 4.4.1.2, b) (sulphur in liquid fuels)."},{"type":"DEPENDS_ON","target":"lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da","evidenceIds":["e1"],"note":"The rule applies only in the protection zones and special protection zones defined in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e5","e6"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 1.1.2, which defines the protection zones to which art. 4.4.1.2 refers. The archived text gives art. 4.4.1.2 no start date; there, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. The rule therefore applied earlier, with an earlier definition of the zones."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17560c7f-4fc1-424d-91f1-18edac7b3f0b

- inputSha256: `c4f9d0319afbb8af1c2eebf1ada3a90b9753f71770024e9b59a095510c5a658b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-70b52d584cba3c1f34e5f66e (context), flemish-vlarem-ii-1995/p-91bc893f83584fa577bba9d1 (cited), flemish-vlarem-ii-1995/p-64ef32f62e7ec7914f0fd324 (context), flemish-vlarem-ii-1995/p-6a3bd49f96fdb3952fc362ab (context), flemish-vlarem-ii-1995/p-2b117a3c631a218be58e4879 (cited), flemish-vlarem-ii-1995/p-ca42a605987291f637c72337 (context), flemish-vlarem-ii-1995/p-7aa8ed764fc42c9522e1b621 (context), flemish-vlarem-ii-1995/p-856abbf196f87981d9073c1f (cited), flemish-vlarem-ii-1995/p-efef336957444a5005b069c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17560c7f-4fc1-424d-91f1-18edac7b3f0b","kind":"prohibition","title":"VLAREM II art. 5.16.4.4.7, § 5, first subparagraph, second sentence (LPG refuelling stations that are not publicly accessible; version from 1 October 2019): the dispenser may be put into service only by the operator or the operator's appointee","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-91bc893f83584fa577bba9d1","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.7. (vanaf 2019-10-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b117a3c631a218be58e4879","versionStart":"2019-10-01","quote":"Bij niet publiek toegankelijke bevoorradingsstations mag de verdeelzuil alleen in dienst gesteld worden door de exploitant of zijn aangestelde."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling."}],"actor":{"text":"Operator of an LPG refuelling station that is not publicly accessible, or the operator's appointee.","evidenceIds":["e2","e4"]},"action":{"text":"Nobody other than the operator or the appointee puts the dispenser into service.","evidenceIds":["e2"]},"conditions":[{"text":"The station is not publicly accessible; for self-service LPG stations the dispenser is put into service only from the control cabin, which is not claimed here.","evidenceIds":["e2"]},{"text":"Subsection 5.16.4.4 sets conditions for the non-household filling of portable containers and the refuelling of motor vehicles with LPG (art. 5.16.4.4.0, opening words).","evidenceIds":["e4"]}],"exceptions":[{"text":"The environmental permit may impose, for refuelling vehicles that stay within the company and are refuelled with LPG on site, conditions that deviate from subsection 5.16.4.4 (art. 5.16.4.4.0, 6°).","evidenceIds":["e5"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 5.16.4.4.0, 5.16.4.4.4 and 5.16.4.4.7 in the versions from 1 October 2019 (art. 5.16.4.4.7 also as an undated copy with the same wording) with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified.","The archive holds art. 5.16.4.4.7 twice with identical wording (a version headed '(vanaf 2019-10-01)' and one headed '(vanaf )'); this record cites the dated version. The extract does not define 'niet publiek toegankelijk bevoorradingsstation' or 'gepaste opleiding'; whether a given company station is classified, in which rubric and class, and whether a permit sets other conditions was not determined. For underground tanks or pipes, art. 5.16.4.4.10, § 2 also lets the permit deviate for vehicles that stay within the company (read as context).","For Flie: whether a company fuelling point is such a station depends on its classification and permit, which Flie cannot verify; Flie may at most show these conditions as advice and record the office's own data on the station.","LR5 improvement 2026-12-24: split from lk-a2f8abd3-ea81-4516-bff3-d9dde7111ffe, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-e270cd106589c57194ffd7dd) found joined two independently amendable rules of art. 5.16.4.4.7, § 5 (who may put the dispenser into service, first subparagraph, and the interruption by the controlled valve, second subparagraph); this record states the commissioning rule of the first subparagraph, second sentence. Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a2f8abd3-ea81-4516-bff3-d9dde7111ffe","evidenceIds":["e1"],"note":"Atomic successor for who may put the dispenser into service at a station that is not publicly accessible."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e1","e2","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.16.4.4.7 and art. 5.16.4.4.0. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c

- inputSha256: `962d7c3d168f12f34e2c6ad03e645564af8e07f956b76d613536f6cdad63a6d5`
- dependencyDigests: `{"lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc": "81aa241011e8bfa852446a33b8b086c8ceccc8fe6f45a7dc287f4676232ea8af"}`
- passages: flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (cited), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-a18d37738d655e332f8a2a0e (context), flemish-vlarem-ii-1995/p-2baa2427b24a0171c9ae06fb (cited), flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5c0d9e370c39e0b3a60adb8a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c","kind":"prohibition","title":"VLAREM II art. 5.16.4.2.1, 1° (installations of subrubric 16.4): movable containers for compressed, liquefied or dissolved gases may not be filled above the permitted load","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a376648d0ab0d76ba372635d","quote":"Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:\n1° boven de toegelaten lading te vullen;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2baa2427b24a0171c9ae06fb","versionStart":"2015-06-01","quote":"Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9250e64cd084b951f8e0775","quote":"5.16.4.2.1. (... - ...)"}],"actor":{"text":"Operator of an installation of subrubric 16.4 that fills movable gas containers. The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2"]},"action":{"text":"Do not fill movable containers filled or intended to be filled with compressed, liquefied or dissolved gases above the permitted load.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e3"]},{"text":"Subsection 5.16.4.2 also applies to the movable containers present or stored in the stores of dangerous gases in movable containers that art. 5.17.3.2.11 covers (version from 1 June 2015).","evidenceIds":["e4"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e5"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The permitted load and the product rules are set by other instruments, which were not read. Transport rules (ADR) and pressure-equipment rules were not checked.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000020; scope, exclusion and the extension of art. 5.17.3.2.11 added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000020","evidenceIds":["e1"],"note":"Atomic successor: art. 5.16.4.2.1, 1° (permitted load)."},{"type":"DEPENDS_ON","target":"lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc","evidenceIds":["e4"],"note":"Art. 5.17.3.2.11 extends subsection 5.16.4.2 to the containers in the gas stores described in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3"],"note":"Start of the archived Codex Vlaanderen version of rubric 16.4 of the classification list (annex 1 of VLAREM II), the latest version start among the quoted passages. The archived text gives arts. 5.16.4.2.1 and 5.16.4.1.1 no start date; there, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. So for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-189406a7-bc38-4f11-a484-00abfcd5bf3d

- inputSha256: `6e60343c0cde415049d1ef197885243ffdcf62a8efa7f70f804716aa9cbeb8f2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-17031be3c8fba332794300aa (context), flemish-vlarem-ii-1995/p-f522ea02bfad44a43dd99d94 (cited), flemish-vlarem-ii-1995/p-e50cdda28c7dbd3483c85b83 (context), flemish-dabm-decree-1995/p-726c8a726f96d8ab662d07fe (cited), flemish-dabm-decree-1995/p-3ba4554a7fab5e107f0d3313 (cited), flemish-dabm-decree-1995/p-291f56bf02cf85c506305669 (context), flemish-dabm-decree-1995/p-84e5359dabbc4990780a137a (context), flemish-dabm-decree-1995/p-6a099354249c1d25f63e3842 (cited), flemish-dabm-decree-1995/p-9fc061322dd01a0afa67f13e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-189406a7-bc38-4f11-a484-00abfcd5bf3d","kind":"threshold","title":"VLAREM II annex 1, rubric 55.1 (version from 3 November 2026; the archived version from 26 September 2027 has the same rubric 55.1 and 55.2 text): foundation borings, borings for monitoring wells for soil and groundwater analyses or for environmental conditions, borings to meet legal obligations and geotechnical borings up to 2.5 m below ground level are not classified under rubric 55.1; outside protection zone type III deeper geotechnical borings and borehole thermal energy storage borings no deeper than the depth criterion of annex 2quinquies are not classified either; other vertical borings are class 3 up to the depth criterion outside zone III, class 2 if deeper or inside zone III (less than 500 m), and borings from 500 m are class 1 (rubric 55.2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"1° | tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; | 3\n2° | dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | 2 | W | N"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | 1 | W,N | N"},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist"},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist"},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-6a099354249c1d25f63e3842","versionStart":"2017-02-23","quote":"In voorkomend geval omvat een ingedeelde inrichting of activiteit van de eerste klasse ook alle inrichtingen of activiteiten van de tweede en de derde klasse die samen op de locatie worden geëxploiteerd."},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-9fc061322dd01a0afa67f13e","versionStart":"2017-02-23","quote":"In voorkomend geval omvat een ingedeelde inrichting of activiteit van de tweede klasse ook alle inrichtingen of activiteiten van de derde klasse die samen op de locatie worden geëxploiteerd."},{"id":"e9","sourceId":"flemish-dabm-decree-1995","passageId":"p-726c8a726f96d8ab662d07fe","versionStart":"2017-02-23","quote":"§ 5. Een ingedeelde inrichting of activiteit van de derde klasse bestaat uitsluitend uit inrichtingen of activiteiten van de derde klasse."}],"actor":{"text":"Whoever has a vertical boring made that is not a boring of rubric 52, 53, 54 or 55.3 (for example a geothermal heat-pump borehole or a geotechnical boring for a building project).","evidenceIds":["e1"]},"action":{"text":"Must notify (class 3) or obtain an environmental permit (class 2 or 1) for the boring according to rubric 55.1 or 55.2, unless the boring is one of the non-classified types; the notification or permit duty attaches to the classified installation or activity as a whole (DABM art. 5.2.1, §§ 3 to 5).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"The notification or permit duty attaches to the classified installation or activity as a whole (DABM art. 5.2.1, §§ 3 to 5): an installation of the first or second class also covers all installations or activities of a lower class operated together at the location, and an installation of the third class consists only of third-class installations or activities, so a class 3 boring operated together with class 1 or class 2 parts at the location falls under the environmental permit of that installation rather than a separate notification.","evidenceIds":["e7","e8","e9","e5","e6"]}],"exceptions":[{"text":"Not classified under rubric 55.1: borings for monitoring wells for soil and groundwater analyses, borings for monitoring wells to meet environmental conditions for operating installations, borings to meet legal obligations, foundation borings, and geotechnical borings for ground-stability research up to 2.5 m below ground level.","evidenceIds":["e1"]},{"text":"Not classified under rubric 55.1 outside protection zone type III: geotechnical borings deeper than 2.5 m, and borings for borehole thermal energy storage no deeper than the depth criterion on the map of annex 2quinquies.","evidenceIds":["e2"]}],"quantities":[{"text":"Other vertical borings: class 3 up to the depth criterion and outside protection zone type III; class 2 if deeper than the criterion or inside protection zone type III, with a depth of less than 500 m.","evidenceIds":["e3"]},{"text":"Borings from 500 m below ground level not classified in 53.6.3: class 1 (rubric 55.2).","evidenceIds":["e4"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubrics 46 to 56.2 are quoted from the annex 1 version headed 'Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)', which the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists as running from 3 November 2026 to 25 September 2027. The later version from 26 September 2027 is archived (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, Codex version 1517813, passage p-87f7b308521ef41c52100c60, and in the 13 December 2026 consolidation); in it the text of rubrics 55.1, 55.2 and 55.3 reads word for word as the version quoted here, so the archived texts show no change to rubric 55 on that date. Whether the archived versions are in force was not verified against the Belgian Official Gazette.","Only the description and the class (1, 2 or 3; class 3 is a notification, classes 1 and 2 need an environmental permit) are read from each row; the further columns (codes such as W, T, N, M, A, B, O) were not interpreted.","The depth criterion is a map in annex 2quinquies, not part of the quoted text. Drilling for these borings may be reserved to a VLAREL-recognised drilling company (discipline for vertical borings of rubric 55.1, lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b); non-classified borings also fall under part 6 of VLAREM II (art. 6.9.1.x, see research result P1-090). Neither was re-checked here.","The non-classified borings are taken out of rubric 55.1 only; a related activity can still fall under another rubric (for example pumping groundwater from a well under rubric 53).","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","LR5 improvement 2026-12-23: the earlier note that the version from 26 September 2027 is not archived was wrong (Opus initial reviews claude-w25-rev-a and -b); that version was compared and leaves rubric 55 unchanged, and the title no longer ends the rule on 25 September 2027.","LR5 improvement 2026-12-24: after blind Opus final review claude-w25-rev-a (package lp-b2d6855188f44e650d6fb369, finding f1), DABM art. 5.2.1, §§ 3 to 5 (version from 23 February 2017 in the archived DABM text) are added: the class of a classified installation or activity follows its highest-class part, and first- or second-class installations also cover the lower-class installations operated together at the location. Whether the boring and other activities form one classified installation at a location depends on the facts and was not decided.","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of rubrics 46 to 56.2 of the classification list (annex 1 of VLAREM II). An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of these rubrics ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted rules. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-19189dfb-c7fd-4f1e-a975-84746416710a

- inputSha256: `e1c9481e9bef4d923cb93f50b23c58800e11ae6a9886877c0220099cd50e60ff`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-83e08858f98daa37d500e100 (context), flemish-vlarem-ii-1995/p-375bf48a47d8423da93e5437 (cited), flemish-vlarem-ii-1995/p-1ca963a84c7bc9fb9dbc9d02 (cited), flemish-vlarem-ii-1995/p-ff1b6d6de8f38aedbeed046c (context), flemish-vlarem-ii-1995/p-f325ab9a0420e92926d68045 (cited), flemish-vlarem-ii-1995/p-dda17933196615c0874f8859 (context), flemish-vlarem-ii-1995/p-3bb42b0e213471dd661c5486 (cited), flemish-vlarem-ii-1995/p-7c7852cc8c59ebee2e49227c (context), flemish-vlarem-ii-1995/p-b1247c6feb969ab80e2f4e4b (context), flemish-vlarem-ii-1995/p-324cd789d45b6f698ef64d1a (cited), flemish-vlarem-ii-1995/p-a524a4fb5ada49b4727ecf03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19189dfb-c7fd-4f1e-a975-84746416710a","kind":"obligation","title":"VLAREM II art. 5.32.8.2.1.2 (version from 1 October 2019, classified swimming pools, therapy baths and natural swimming pools, rubric 32.8): § 2: the bottom of the bath is slip-resistant in its shallow part at least to a depth of 1.35 m","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-375bf48a47d8423da93e5437","versionStart":"2019-10-01","quote":"ART 5.32.8.2.1.2. (vanaf 2019-10-01)\nHet bad"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f325ab9a0420e92926d68045","quote":"[Onderafdeling 5.32.8.2.1. Zwembaden, therapiebaden en natuurlijke zwembaden (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]"},{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3bb42b0e213471dd661c5486","versionStart":"2019-10-01","quote":"§ 2. De bodem van het bad is in zijn ondiepe gedeelte ten minste tot op een diepte van 1,35 meter slipwerend."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ca963a84c7bc9fb9dbc9d02","versionStart":"2019-10-01","quote":"Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"ART. 5.32.8.1.1. (vanaf 2024-03-09)"}],"actor":{"text":"Operator of a classified swimming pool, therapy bath or natural swimming pool (rubric 32.8); the article is worded in the passive and names no addressee.","evidenceIds":["e11","e7"]},"action":{"text":"Makes the bottom of the bath slip-resistant in its shallow part, at least to a depth of 1.35 m.","evidenceIds":["e1"]},"conditions":[{"text":"Subsection 5.32.8.2.1 covers swimming pools, therapy baths and natural swimming pools; section 5.32.8 applies to installations in rubric 32.8, except baths of hotels or apartment buildings not open to the public (art. 5.32.8.1.1, version from 9 March 2024), which must still meet the section's provisions on the water treatment system, the water quality requirements and the storage of chemicals.","evidenceIds":["e12","e7","e8"]}],"timing":[{"text":"For indoor swimming pools and therapy baths first permitted before 1 October 2019 the article applies from 1 October 2022; that date has passed.","evidenceIds":["e13"]}],"quantities":[{"text":"Slip-resistant at least to a depth of 1.35 m.","evidenceIds":["e1"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","Read in the Codex copy of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.32.8.2.1.2 in its version from 1 October 2019 and art. 5.32.8.1.1 in its version from 9 March 2024. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passages p-7eb144a37f7e7545035c20ee and p-b09df2fa23cdb08b9185d02c) lists them only as '(01/10/2019 - ...)' and '(09/03/2024 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text, the classification rubric and any permit-specific conditions were not checked.","Register entry: the environmental permit conditions of a classified installation (REG-21d350fa). The rules bind the operator; a contractor who builds or renovates such a pool is bound only through the operator's order.","LR5 improvement 2026-12-23: split from the compound record lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states § 2 (slip-resistant bottom in the shallow part to at least 1.35 m). Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d","evidenceIds":["e1"],"note":"Atomic successor: art. 5.32.8.2.1.2, § 2 (slip-resistant bottom in the shallow part to at least 1.35 m)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-09","evidenceIds":["e14","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.32.8.1.1 (scope), the latest version start among the quoted passages. Art. 5.32.8.2.1.2 itself stands in its version from 1 October 2019; for indoor pools and therapy baths first permitted before that date it applies from 1 October 2022. So for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1

- inputSha256: `82ec30909d7b903c5aca7050a32d0c27a0f7009ecc5d3cda7d86c7c16420383e`
- dependencyDigests: `{"lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5": "272ddab096122686430517e4cccf096e6774bd89aeb83664cfd64e760376a3e2"}`
- passages: flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (context), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (cited), flemish-vlarem-ii-1995/p-38d0ed5c817b306df9cbf997 (context), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (context), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (cited), flemish-vlarem-ii-1995/p-f49ea190a66ab053235f03ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1","kind":"deadline","title":"VLAREM II art. 5.6.1.2.11 § 3 and art. 5.17.4.2.11 § 4 (existing underground tanks, versions from 1 January 2025): the first general inspection of art. 5.6.1.2.8 § 2 or 5.17.4.2.8 § 2 was due by dates depending on location (inside or outside water-catchment areas or protection zones), class and, for dangerous liquids, group, between 1 August 1997 and 1 August 2000 for flammable liquids and between 1 August 1997 and 1 January 2003 for dangerous liquids (for heating gas-oil or fuel-oil tanks of rubric 17.3.2.1.1, 1°, before 1 August 2002); by the same dates a corrosivity investigation was due for buried metal tanks with an individual capacity from 10,000 l (flammable liquids) or from 5,000 l, or 10,000 l for group 2 (dangerous liquids), and their pipes, if single-walled, double-walled within a water-catchment area or protection zone type I or II, or double-walled near electrical conductors with significant stray currents; from the first general inspection, periodic inspections follow arts. 5.6.1.2.8-5.6.1.2.9 or 5.17.4.2.8-5.17.4.2.9","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e58056b7286e2a3a785795fe","versionStart":"2025-01-01","quote":"§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging en de klasse."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e58056b7286e2a3a785795fe","versionStart":"2025-01-01","quote":"Brandbare vloeistoffen | 1, 2 | 1 augustus 1997 | 1 augustus 1999\nBrandbare vloeistoffen | 3 | 1 augustus 1998 | 1 augustus 2000"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e58056b7286e2a3a785795fe","versionStart":"2025-01-01","quote":"In afwachting van dit algemeen onderzoek mogen de houders in werking worden gehouden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e58056b7286e2a3a785795fe","versionStart":"2025-01-01","quote":"Voor dezelfde data wordt een corrosiviteitsonderzoek overeenkomstig artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:\n1° enkelwandige houders;\n2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;\n3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e58056b7286e2a3a785795fe","versionStart":"2025-01-01","quote":"Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.6.1.2.8 en 5.6.1.2.9."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3db6330df5d8a3ab65656449","versionStart":"2025-01-01","quote":"§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging, de aard van de opgeslagen vloeistof en de klasse:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3db6330df5d8a3ab65656449","versionStart":"2025-01-01","quote":"Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1997 | 1 augustus 1999\nGevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1997 | 1 augustus 1999\nGevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1998 | 1 augustus 2000\nGevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2002 | 1 januari 2003"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3db6330df5d8a3ab65656449","versionStart":"2025-01-01","quote":"Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:\n1° enkelwandige houders;\n2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;\n3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3db6330df5d8a3ab65656449","versionStart":"2025-01-01","quote":"Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.2.8 en 5.17.4.2.9."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3db6330df5d8a3ab65656449","versionStart":"2025-01-01","quote":"In afwijking van het eerste en derde lid, worden voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, van de indelingslijst en bestemd zijn voor de verwarming van gebouwen, het algemeen onderzoek en het corrosiviteitsonderzoek of in vervanging de controlemethode zoals beschreven in artikel 5.17.4.2.8,§3, een eerste maal uitgevoerd vóór 1 augustus 2002."}],"actor":{"text":"The operator of an existing underground tank for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4).","evidenceIds":["e3","e8"]},"action":{"text":"Has the first general inspection and, for the listed buried metal tanks and their pipes, the corrosivity investigation carried out by the dates in the tables, and from then on the periodic inspections.","evidenceIds":["e3","e6","e7","e8","e10","e11"]},"conditions":[{"text":"Flammable liquids (art. 5.6.1.2.11 § 3): classes 1 and 2 by 1 August 1997 inside and 1 August 1999 outside water-catchment areas or protection zones; class 3 by 1 August 1998 inside and 1 August 2000 outside.","evidenceIds":["e4"]},{"text":"Dangerous liquids (art. 5.17.4.2.11 § 4): group 1 (classes 1-3) and group 2 (classes 1-2) by 1 August 1997 inside and 1 August 1999 outside; group 2 class 3 by 1 August 1998 inside and 1 August 2000 outside; group 3 (classes 1-3) by 1 January 2002 inside and 1 January 2003 outside.","evidenceIds":["e9"]},{"text":"Corrosivity investigation (under art. 5.6.1.2.4 § 3 or 5.17.4.2.4 § 3), by the same dates, for buried metal tanks with an individual capacity from 10,000 l (flammable liquids) or from 5,000 l, or from 10,000 l for group 2 (dangerous liquids), and their pipes: single-walled tanks; double-walled tanks within a water-catchment area or protection zone type I or II; double-walled tanks near electrical conductors where significant stray currents may occur.","evidenceIds":["e6","e10"]},{"text":"For flammable liquids the tanks may be kept in operation pending the first general inspection.","evidenceIds":["e5"]}],"exceptions":[{"text":"By derogation, for existing gas-oil or fuel-oil tanks under rubric 17.3.2.1.1, 1°, intended for heating buildings, the general inspection and the corrosivity investigation, or instead the control method of art. 5.17.4.2.8 § 3, were first due before 1 August 2002.","evidenceIds":["e12"]}],"timing":[{"text":"First general inspection and corrosivity investigation by the dates in the tables (1 August 1997 to 1 January 2003; before 1 August 2002 for heating gas-oil or fuel-oil tanks); periodic inspections from the date of the first general inspection under arts. 5.6.1.2.8-5.6.1.2.9 or 5.17.4.2.8-5.17.4.2.9.","evidenceIds":["e4","e9","e6","e10","e7","e11","e12"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Corrosivity investigation from an individual capacity of 10,000 l (flammable liquids) or 5,000 l, or 10,000 l for group 2 (dangerous liquids).","evidenceIds":["e6","e10"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); arts. 5.6.1.2.11 and 5.17.4.2.11 are shown in the version 'vanaf 2025-01-01'. Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both as '01/01/2025 - ...' (no end date, no later or future version) and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The rules for existing tanks are split into lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5 (definition), lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a (exemption from distance, prohibition, construction and installation rules, with the replacement rule), lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1 (first general inspection, corrosivity investigation, periodic inspections) and lk-b380981e-24ca-42cd-a683-95e77faaf170 (retrofit of overfill protection, leak detection and cathodic protection); the leak-detection exemptions of art. 5.6.1.2.11 § 5 and art. 5.17.4.2.11 § 6 are in lk-da869569-47a9-4349-a4ba-d0e85838fd20.","All first-inspection dates lie in the past; the periodic inspections of arts. 5.6.1.2.8-5.6.1.2.9 and 5.17.4.2.8-5.17.4.2.9 and the corrosivity method of arts. 5.6.1.2.4 § 3 and 5.17.4.2.4 § 3 are not described here. The general and periodic inspections alone do not show that the corrosivity investigation was done.","For Flie: the office may keep the date of the last inspection certificate as a reminder; Flie must not decide that a tank's inspections are in order.","LR5 improvement 2026-12-23: split from the compound record lk-45e3b5d9-db66-4fba-8950-92ca394f8299, which a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) and two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined a definition, an exemption and inspection duties and omitted the corrosivity investigation, the retrofit duties and the replacement rule; this record states the first general inspection deadlines, the corrosivity investigation and the move to periodic inspections. The parallel provisions of chapter 5.6 and section 5.17.4 are kept together with their differences stated. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-29312abc7e2d9c96e7ea0a32), the currency limitation now relies on the archived Codex consolidation of 13 December 2026, which lists arts. 5.6.1.2.11 and 5.17.4.2.11 in the version from 1 January 2025 with no end date.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-45e3b5d9-db66-4fba-8950-92ca394f8299","evidenceIds":["e3"],"note":"Atomic successor: first general inspection, corrosivity investigation and periodic inspections of existing tanks."},{"type":"DEPENDS_ON","target":"lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5","evidenceIds":["e3","e8"],"note":"'Bestaande houders' are defined in § 1 (and, for group 3, § 2) of the same articles."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.6.1.2.11 and art. 5.17.4.2.11. An earlier version may have applied before this date. The deadlines the articles set (1 August 1997 to 1 January 2003) are all older and have passed."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae

- inputSha256: `771c5a03bacbbbc204b4ed1278295f50ec546800e29352795a33ff4d69c8dd32`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8fd9bf1f5938e6455e0a5c59 (context), flemish-vlarem-ii-1995/p-eaa4555c75b276f1ba6e29dc (cited), flemish-vlarem-ii-1995/p-600883dd85b882527207f3e8 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (cited), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (cited), flemish-vlarem-ii-1995/p-2a1e70f94722b5347f742966 (context), flemish-vlarem-ii-1995/p-7a35ec4dea494716b8d145bf (cited), flemish-vlarem-ii-1995/p-2f86736cd593167aa248f475 (context), flemish-vlarem-ii-1995/p-793d3fd5fc485f34c5110bdd (cited), flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-c102f23fcde897b56dab7d1f (context), flemish-vlarem-ii-1995/p-4bd7e81b3c7c82088b1a2b02 (cited), flemish-vlarem-ii-1995/p-5d5140be6ee69c7640a2aee3 (context), flemish-vlarem-ii-1995/p-4844d8152bb0904ece1d735b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae","kind":"obligation","title":"VLAREM II art. 4.1.7.1 (version from 23 February 2017): unless the applicable rules or the environmental permit provide otherwise, bulk solids that contain leachable substances of annex 2B and hazardous products under the CLP Regulation (the text joins the two with 'en'; whether both must be present is not settled) must be stored on a liquid-tight floor with a collection system; not applicable to landfills","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eaa4555c75b276f1ba6e29dc","versionStart":"2017-02-23","quote":"Tenzij anders bepaald in de toepasselijke reglementering of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eaa4555c75b276f1ba6e29dc","versionStart":"2017-02-23","quote":"moeten vaste stoffen in bulk, die uitloogbare stoffen van bijlage 2B en gevaarlijke producten volgens de CLP-verordening bevatten, worden opgeslagen op een vloeistofdichte ondergrond, voorzien van een opvangsysteem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eaa4555c75b276f1ba6e29dc","versionStart":"2017-02-23","quote":"Deze bepaling is niet van toepassing op afvalstortplaatsen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7a35ec4dea494716b8d145bf","versionStart":"2017-02-23","quote":"Bijlage 2B LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN GRONDWATER"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7a35ec4dea494716b8d145bf","versionStart":"2017-02-23","quote":"7. | minerale oliën en koolwaterstoffen"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7a35ec4dea494716b8d145bf","versionStart":"2017-02-23","quote":"1) | De volgende metalloïden en metalen, alsook verbindingen ervan: 1. | zink 2. | koper 3. | nikkel 4. | chroom 5. | lood"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7a35ec4dea494716b8d145bf","versionStart":"2017-02-23","quote":"4. | stoffen die in of via het water een kankerverwekkende, mutagene of teratogene werking hebben"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5d820cbdf247c4823fea65f","versionStart":"2017-02-23","quote":"§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-793d3fd5fc485f34c5110bdd","versionStart":"2017-02-23","quote":"§ 3. Voor bestaande inrichtingen en veranderingen aan bestaande inrichtingen gelden ze overeenkomstig de overgangsbepalingen in Hoofdstuk 3.2. van dit deel, of overeenkomstig de daarvan afwijkende bepalingen in de delen 4 en 5 van dit besluit."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4bd7e81b3c7c82088b1a2b02","quote":"De bepalingen van dit deel gelden voor de volledige milieutechnische eenheid."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e9d7bc21b66e92bc2bce96d","versionStart":"2017-02-23","quote":"ART. 3.1.1. (vanaf 2017-02-23)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eaa4555c75b276f1ba6e29dc","versionStart":"2017-02-23","quote":"ART. 4.1.7.1. (vanaf 2017-02-23)"}],"actor":{"text":"The operator of a classified installation or activity that stores solids in bulk; under art. 4.1.0.1 the provisions of part 4 apply to the whole environmental-technical unit (milieutechnische eenheid), so the rule can reach a bulk store within that unit even where the store is not itself a classified activity.","evidenceIds":["e2","e4","e11"]},"action":{"text":"Stores bulk solids that contain leachable substances of annex 2B and hazardous products under the CLP Regulation on a liquid-tight floor with a collection system.","evidenceIds":["e2"]},"conditions":[{"text":"Annex 2B (list of dangerous substances for discharge into groundwater) names, among others, in list I mineral oils and hydrocarbons and substances with a carcinogenic, mutagenic or teratogenic effect in or via water, and in list II metals and their compounds such as zinc, copper, nickel, chromium and lead.","evidenceIds":["e5","e6","e7","e8"]}],"exceptions":[{"text":"Other applicable rules or the environmental permit may provide otherwise.","evidenceIds":["e1"]},{"text":"Not applicable to landfills.","evidenceIds":["e3"]}],"timing":[{"text":"Under art. 3.1.1 §§ 2 and 3 the provisions of parts 3 to 5 apply at once to new installations; to existing installations and changes to them they apply under the transitional provisions of chapter 3.2 or the derogating provisions of parts 4 and 5. Chapter 3.2 was not read for this record.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-eaa4555c75b276f1ba6e29dc; context passages p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.7.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.1.7.1 and art. 3.1.1 (both from 23 February 2017) and of annex 2 with annex 2B (from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.7.1, art. 3.1.1 or annex 2 with annex 2B (the industrial-emissions decree repeals annex 1.1.2, not annex 2B). The versions from 23 February 2017 come from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 202 (p-900424043dbf1fbbc48d7a8d) only replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in art. 4.1.7.1, its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1, and its art. 544 (p-a03333d2323e911495279edd) inserts annex 2 into VLAREM II, but the archived copy holds only the headings of that decree's annexes, not their text. The decrees that wrote the rest of art. 4.1.7.1 were not traced in the archive, so that wording and the text of annex 2 with annex 2B still rest on Codex.","The Dutch text joins the two kinds of content with 'en' ('uitloogbare stoffen van bijlage 2B en gevaarlijke producten'); whether both must be present or either suffices is not clear from the passage and was not resolved by reading annex 2B. Phase 2 (9 December 2026): annex 2B was read (p-7a35ec4dea494716b8d145bf and p-2f86736cd593167aa248f475 of flemish-vlarem-ii-1995). It lists families and groups of substances, not concentrations, so it does not say from which content a bulk material counts as containing 'leachable substances'; that threshold was not found in the archive.","For Flie: relevant to a yard storing, for example, contaminated soil, tar-containing rubble or metal-bearing residues in bulk; Flie can record the storage location the office enters, not classify the material.","LR5 improvement 2026-12-23: the title rendered the text's 'en' as 'or', a broader scope than the text supports (Opus initial review claude-w25-rev-a); it now uses 'and' and names the open question, which stays in the limitations. The timing rule of art. 3.1.1 §§ 2-3 for new and existing installations is added (Opus initial review claude-w25-rev-b). The Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 4.1.7.1 and 3.1.1 in their versions from 23 February 2017 with no end date.","LR5 improvement 2026-12-24: after blind Opus final review claude-w25-rev-b (package lp-b2d6855188f44e650d6fb369, finding f1), the actor names art. 4.1.0.1 ('De bepalingen van dit deel gelden voor de volledige milieutechnische eenheid'), passage p-4bd7e81b3c7c82088b1a2b02. The archived heading of art. 4.1.0.1 gives no start date ('(vanaf )'), so its version is not dated; the definition of 'milieutechnische eenheid' was not read for this record.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e12","e13","e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 4.1.7.1, art. 3.1.1 and annex 2B. An earlier version may have applied before this date. For storage that already existed on 1 June 2015, art. 3.2.3.3 let stricter rules of art. 4.1.7.1 apply only from 1 June 2018. Art. 4.1.0.1, quoted for the territorial scope, has no recorded start date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-83e08858f98daa37d500e100 (context by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a)

```text
§ 6. Alle lokaalvloeren hebben een helling van 1 tot en met 2%.
Een alternatief voor de hellingsgraad, vermeld in het eerste lid, is aanvaardbaar in inrichtingen die voor 1 juli 2014 vergund of geakteerd zijn, als een hygiëneplan, goedgekeurd door de afdeling, bevoegd voor het toezicht op de volksgezondheid, in de inrichting aanwezig is.
```

### flemish-vlarem-ii-1995 p-375bf48a47d8423da93e5437 (cited by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a)

```text
ART 5.32.8.2.1.2. (vanaf 2019-10-01)
Het bad
```

### flemish-vlarem-ii-1995 p-1ca963a84c7bc9fb9dbc9d02 (cited by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a)

```text
§ 1. De wanden zijn vanaf 1,35 meter diep voorzien van een grijprand of touw. Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-ff1b6d6de8f38aedbeed046c (context by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a)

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

### flemish-vlarem-ii-1995 p-f325ab9a0420e92926d68045 (cited by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a)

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

### flemish-vlarem-ii-1995 p-dda17933196615c0874f8859 (context by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a)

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

### flemish-vlarem-ii-1995 p-3bb42b0e213471dd661c5486 (cited by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a)

```text
§ 2. De bodem van het bad is in zijn ondiepe gedeelte ten minste tot op een diepte van 1,35 meter slipwerend.
```

### flemish-vlarem-ii-1995 p-b1247c6feb969ab80e2f4e4b (context by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a)

```text
§3. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, van toepassing op de inrichtingen, vermeld in paragraaf 1.
De exploitant treft de nodige maatregelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken en vermeldt die in een register of, in voorkomend geval, in een project-MER. Ook de controle en de wijze van de controle op de maatregelen worden in het register, in voorkomend geval in het project-MER, vermeld. Naargelang van de omstandigheden en de technologisch verantwoorde mogelijkheden volgens de huidige stand van de techniek wordt daarbij gebruikgemaakt van de oordeelkundige schikking van de geluidsbronnen, geluidsarme installaties, geluidsisolatie of -absorptie of -afscherming.
In afwijking van het eerste lid, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, niet van toepassing op de inrichtingen bedoeld in punt 1° van subrubriek 32.9 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-324cd789d45b6f698ef64d1a (cited by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a)

```text
ART. 5.32.8.1.1. (vanaf 2024-03-09)
Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld. De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën.
Specifiek voor open zwemgelegenheden en zones voor waterrecreatie zijn, wat deze subafdeling betreft, alleen artikel 5.32.8.1.1 en artikel 5.32.8.1.10, §1 en §4, van toepassing.
Specifiek voor vrije zwemzones is, wat deze subafdeling betreft, alleen dit artikel van toepassing.
```

### flemish-vlarem-ii-1995 p-a524a4fb5ada49b4727ecf03 (context by lk-075ee496-ef2d-46b4-a6cf-8c6130125402, lk-19189dfb-c7fd-4f1e-a975-84746416710a)

```text
ART 5.32.8.4.1.5. (vanaf 2024-03-09)
Als er stortbaden aanwezig zijn, zijn die voorzien van water met aangepaste temperatuur, dat afkomstig is van een warmwaterinstallatie met water van ten minste 60°C. Het mengventiel is in de onmiddellijke nabijheid van het stortbad geplaatst.
```

### flemish-vlarem-ii-1995 p-81827862c9182e212fe3c5c9 (context by lk-09652428-f5c6-47e2-b57a-d4736ac6834a)

```text
§ 2. De bevoegde overheid controleert of alle automatische bewakings-apparatuur naar behoren is genstalleerd en functioneert.
```

### flemish-vlarem-ii-1995 p-1cd6af8dc25f36d5b355607b (cited by lk-09652428-f5c6-47e2-b57a-d4736ac6834a)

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

### flemish-vlarem-ii-1995 p-dac1acae218525d6006261cf (context by lk-09652428-f5c6-47e2-b57a-d4736ac6834a)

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

### flemish-vlarem-ii-1995 p-d8b283e45af50db78b687298 (context by lk-09652428-f5c6-47e2-b57a-d4736ac6834a)

```text
§ 1. Deze subafdeling schrijft de uniforme indeling en de aanvaardingsprocedure voor afvalstoffen voor overeenkomstig de bijlage bij de Europese Beschikking 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II bij EG-richtlijn 1999/31/EG betreffende het storten van afvalstoffen, zoals vastgesteld door deze subafdeling.
```

### flemish-vlarem-ii-1995 p-f6f1d0c5c643b217b9c92173 (cited by lk-09652428-f5c6-47e2-b57a-d4736ac6834a)

```text
§ 2. Punt A van deze subafdeling schrijft de procedure voor het bepalen van de aanvaardbaarheid van afvalstoffen op stortplaatsen voor. Deze procedure bestaat uit de basiskarakterisering, een controletest en de verificatie ter plaatse.
```

### flemish-vlarem-ii-1995 p-a9a20aa582339b61ef56d3f1 (context by lk-09652428-f5c6-47e2-b57a-d4736ac6834a)

```text
§ 3. Punt B van deze subafdeling schrijft de aanvaardingsplicht voor elke stortplaats voor. Afvalstoffen mogen alleen op een stortplaats worden aanvaard als zij voldoen aan de aanvaardingscriteria van de desbetreffende stortplaatscategorie.
```

### flemish-vlarem-ii-1995 p-bd79acb8b16ec50968d6c9bf (context by lk-09652428-f5c6-47e2-b57a-d4736ac6834a)

```text
ART. 5.2.3bis.4.22. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-e8b83401d97fa00c81dfe5af (cited by lk-09652428-f5c6-47e2-b57a-d4736ac6834a)

```text
ART. 5.2.4.0.1. (vanaf 2013-09-20)
De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a0649d6b6fa10acd6ef4d3a1 (context by lk-09652428-f5c6-47e2-b57a-d4736ac6834a)

```text
ART. 5.2.4.1.11/1. (vanaf 2013-09-20)
Criteria voor de tijdelijke opslag van metallisch kwik gedurende meer dan een jaar
```

### flemish-vlarem-ii-1995 p-828b6d89193f148c522bcffa (context by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
ART. 5.17.4.3.9. (vanaf 2015-06-01)
Met behoud van de toepassing van andere bepalingen van dit besluit voldoen opslagplaatsen voor gevaarlijke vloeistoffen van groep 1 in verplaatsbare recipiënten aan de volgende voorwaarden:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de opslag wordt tegen de nadelige gevolgen van de inwerking van zonnestraling of de uitstraling van gelijk welke warmtebron beschermd;
2° opslag van gevaarlijke vloeistoffen van groep 1 samen met andere vloeistoffen is toegelaten mits deze laatste vloeistoffen het risico op of bij ongeval niet verhogen;
3° opslagplaatsen in een gebouw worden gebouwd zoals voorgeschreven in artikel 52 van het Algemeen Reglement voor de arbeidsbescherming;
4° opslagplaatsen buiten gebouwen die speciaal worden gebouwd voor de opslag van deze vloeistoffen en die niet beantwoorden aan artikel 52 van het Algemeen Reglement voor de arbeidsbescherming moeten zich op ten minste 10 m afstand bevinden van elk naburig gebouw;
5° de deuren van gesloten opslagplaatsen gaan open in de vluchtzin en zijn zelfsluitend; bij dubbele deuren blijft één deur continu vergrendeld; de andere deur moet zelfsluitend zijn; de deuren mogen tijdelijk geopend blijven als dit om bedrijfstechnische redenen vereist is. In geval van brand moeten ze evenwel automatisch sluiten. Het gebruik van schuifwanden is toegelaten op voorwaarde dat deze wanden, of het opslaglokaal, een of meer deuren tellen die aan bovenstaande voorschriften beantwoorden;
6° alle opslagplaatsen worden op afdoende wijze, hetzij natuurlijk, hetzij kunstmatig geventileerd.
```

### flemish-vlarem-ii-1995 p-38e747cdd88a032a0754061f (cited by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
ART. 5.17.4.3.10. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3b4ff4bb309230fb60244dbf (context by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
§1. De constructie van alle ruimten voor de behandeling van gevaarlijke producten is zodanig uitgevoerd dat accidenteel gemorste stoffen of lekvloeistoffen kunnen opgevangen worden.
Om brandverspreiding te voorkomen wordt de constructie van alle ruimten voor de behandeling van ontvlambare vloeistoffen van gevarencategorie 1 of 2 zodanig uitgevoerd dat accidenteel gemorste stoffen en lekvloeistoffen in een opvanginrichting terechtkomen en vervolgens via opvanggoten naar één of meerdere opvangputten geleid worden.
De vermelde opvanginrichting mag op geen enkele manier, noch onrechtstreeks noch rechtstreeks, in verbinding staan met een openbare riolering, een oppervlaktewater, een verzamelbekken voor oppervlaktewater, een gracht of een grondwaterlaag.
```

### flemish-vlarem-ii-1995 p-ec755265b95d8210434dc9a2 (cited by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
§2. De inhoud van een lekkende houder wordt onverwijld in een andere geschikte houder overgepompt of overgeladen. Gemorste vloeistoffen worden onverwijld geïmmobiliseerd en in een speciaal daartoe bestemd vat gebracht. In de inrichting zijn de nodige interventiemiddelen, zoals absorptie- en neutralisatiemateriaal, overmaatse vaten, beschermingsmiddelen, en dergelijke, aanwezig om in geval van lekkages, ondeugdelijke verpakking, morsen, en andere incidenten dadelijk te kunnen ingrijpen om de mogelijke schadelijke gevolgen maximaal te beperken.
```

### flemish-vlarem-ii-1995 p-ffe9be45f2f62c8b7147f165 (context by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
§3. De opvanginrichtingen en de opvangputten worden regelmatig, en ten minste na elke calamiteit, geledigd. De verkregen afvalstroom wordt op een aangepaste manier verwijderd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (context by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (cited by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (context by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b30bef1f81f2714c4bf3fd8f (context by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
5.17.4.2.3.
5.17.4.2.3. (01/06/2015 - ...)
5.17.4.2.4.
5.17.4.2.4. (01/01/2025 - ...)
5.17.4.2.5.
5.17.4.2.5. (01/01/2025 - ...)
5.17.4.2.6.
5.17.4.2.6. (01/01/2025 - ...)
5.17.4.2.7.
5.17.4.2.7. (01/01/2025 - ...)
5.17.4.2.8.
5.17.4.2.8. (01/01/2025 - ...)
5.17.4.2.9.
5.17.4.2.9. (01/01/2025 - ...)
5.17.4.2.10.
5.17.4.2.10. (01/01/2025 - ...)
5.17.4.2.11.
5.17.4.2.11. (01/01/2025 - ...)
5.17.4.2.12.
5.17.4.2.12. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-1021c5afddf735c2b3b08030 (cited by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
5.17.4.2.13.
5.17.4.2.13. (01/01/2025 - ...)
[Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]
5.17.4.3.1.
5.17.4.3.1. (01/01/2025 - ...)
5.17.4.3.2.
5.17.4.3.2. (01/06/2015 - ...)
5.17.4.3.3.
5.17.4.3.3. (01/01/2025 - ...)
5.17.4.3.4.
5.17.4.3.4. (01/01/2025 - ...)
5.17.4.3.5.
5.17.4.3.5. (01/01/2025 - ...)
5.17.4.3.6.
5.17.4.3.6. (01/06/2015 - ...)
5.17.4.3.7.
5.17.4.3.7. (01/06/2015 - ...)
5.17.4.3.8.
5.17.4.3.8. (23/02/2017 - ...)
5.17.4.3.9.
```

### flemish-vlarem-ii-1995 p-68dbc574365c1f8526a3cffe (context by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
5.17.4.3.9. (01/06/2015 - ...)
5.17.4.3.10.
5.17.4.3.10. (01/06/2015 - ...)
5.17.4.3.11.
5.17.4.3.11. (01/06/2015 - ...)
5.17.4.3.12.
5.17.4.3.12. (01/10/2019 - ...)
5.17.4.3.13.
5.17.4.3.13. (01/06/2015 - ...)
5.17.4.3.14.
5.17.4.3.14. (01/10/2019 - ...)
5.17.4.3.15.
5.17.4.3.15. (01/06/2015 - ...)
5.17.4.3.16.
5.17.4.3.16. (01/01/2025 - ...)
5.17.4.3.17.
5.17.4.3.17. (01/01/2025 - ...)
5.17.4.3.18.
5.17.4.3.18. (01/01/2025 - ...)
5.17.4.3.19.
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-0ba49559-a224-4ad7-bfef-a296e1abab4a)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-103af03dc7b4ab3c5f8b12b5 (context by lk-0cac25e5-5765-4383-a931-2466db01d502)

```text
ART. 4.1.5.4. (vanaf 2021-06-24)
Als een inrichting die bestemd is voor het winnen of het kunstmatig aanvullen van grondwater, of een gedeelte ervan, definitief buiten gebruik wordt gesteld, is de exploitant verplicht dat binnen een termijn van drie maanden te melden aan De entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor lucht, ongeacht de klasse waarin de inrichting is ingedeeld. De voormelde afdeling bezorgt onverwijld een kopie van die melding aan de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014.
```

### flemish-vlarem-ii-1995 p-f3e18bb2072c720a89cd0738 (cited by lk-0cac25e5-5765-4383-a931-2466db01d502)

```text
ART. 5.53.4.8. (vanaf 2021-06-24)
Ten laatste negentig dagen na het boren respectievelijk het herboren of de aanleg, wij­ziging of verbouwing van een grondwaterwinning of grondwater­winningseenheid, waarvan het vergunde volume meer dan 30.000 m3 per jaar bedraagt, be­zorgt de exploitant de volgende gegevens aan de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering:
1° ...;
2° ...;
3° ...;
4° ...;
5° ...;
6° ...;
7° de kwaliteit van het opgepompte grondwater aan de hand van de analyseresultaten bedoeld in artikel 5.53.4.5. § 1;
8° ...;
9° ...;
10° vanaf een vergund debiet van 1.000.000 m3 per jaar, het verslag van een deskundig uitgevoerde pomp­proef;
11° ....
```

### flemish-vlarem-ii-1995 p-aa4f958cb65447bb0bc594dc (context by lk-0cac25e5-5765-4383-a931-2466db01d502)

```text
ART 2.17.2. (vanaf 2021-07-10)
Er wordt een Administratief Team Luchtemissies Veeteelt opgericht.
Het Administratief Team Luchtemissies Veeteelt bestaat naast het Wetenschappelijk Comité Luchtemissies Veeteelt, vermeld in artikel 2.17.1, en adviseert over alle administratieve aangelegenheden inzake luchtemissies door veehouderijen en mestverwerking, inclusief de volgende luchtemissies: ammoniak, fijn stof, geur, biologische agentia en broeikasgassen. Dat gebeurt zowel op verzoek van de minister, het wetenschappelijk Comité Luchtemissies Veeteelt of de Mestbank, als op eigen initiatief.
Het Administratief Team Luchtemissies Veeteelt stelt een huishoudelijk reglement op en richt een secretariaat op.
Het Administratief Team Luchtemissies Veeteelt is samengesteld uit ambtenaren met expertise op het gebied van omgevingsvergunningen, milieueffectrapportage, handhaving van het omgevingsrecht, VLIF-steun, stallenbouw, emissiemodellering en het mestbeleid.
De minister benoemt de leden van het Administratief Team Luchtemissies Veeteelt op grond van hun expertise inzake de betreffende materies.
De minister benoemt voor elk van de leden, vermeld in het vierde lid, een plaatsvervanger.
```

### flemish-vlarem-ii-1995 p-b450be85c9d09d3ac9634d51 (context by lk-0cac25e5-5765-4383-a931-2466db01d502)

```text
ART. 5.53.4.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-e5105981344cd985ee9aa7db (cited by lk-0cac25e5-5765-4383-a931-2466db01d502, lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
§ 1. Deze afdeling is alleen van toepassing op activiteiten die in de eerste klasse ingedeeld zijn van rubriek 53.5.2°, c), 53.6, 53.7, 53.8 en 53.12.
```

### flemish-vlarem-ii-1995 p-add271578a63200e28dfba34 (cited by lk-0cac25e5-5765-4383-a931-2466db01d502, lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
§ 2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de aanleg van de volgende peilputten verplicht:
1° voor grondwaterwinningen uitsluitend uit freatische watervoerende lagen:
a) voor de schijf van 30001 m³ tot 1 miljoen m³ per jaar vergund debiet: één peilput per begonnen eenheid van 200.000 m³ per jaar vergund debiet;
b) voor de schijf van 1 miljoen of meer m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet;
2° voor grondwaterwinningen uitsluitend uit afgesloten watervoerende lagen:
a) voor de schijf van 30.001 m³ tot 500.000 m³ per jaar vergund debiet: één peilput;
b) voor de schijf van 500.000 of meer m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet met een maximum van drie peilputten;
3° voor grondwaterwinningen zowel uit freatische als uit afgesloten watervoerende lagen:
a) voor zowel de freatische watervoerende laag als de afgesloten watervoerende lagen wordt met toepassing van punt 1° en 2° het aantal peilputten vastgelegd;
b) onafhankelijk van het aantal peilputten dat met toepassing van punt a) verkregen wordt, moet er minimaal één peilput zijn met filters in de diepste watervoerende laag waaruit grondwater gewonnen wordt en alle bovenliggende watervoerende lagen;
4° voor grondwaterwinningen uit verschillende afgesloten watervoerende lagen:
a) voor elk van de afgesloten watervoerende lagen afzonderlijk worden met toepassing van punt 2° het aantal peilputten vastgelegd;
b) onafhankelijk van het aantal peilputten dat met toepassing van punt a) verkregen wordt, moet er minimaal één peilput zijn met filters in de diepste watervoerende laag waaruit grondwater gewonnen wordt en alle bovenliggende watervoerende lagen.
De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2. Elke peilput wordt voorzien van peilbuizen met filters in de watervoerende laag waaruit grondwater gewonnen wordt en in alle daarboven gelegen watervoerende lagen. Als de peilbuizen in meerdere peilputten worden geïnstalleerd, worden de gesplitste peilputten maar als één peilput beschouwd bij het bepalen van het aantal peilputten. De ligging van de peilputten moet in overleg met een MER-deskundige in de discipline water, deeldomein geohydrologie als vermeld in artikel 6, 1°, d), 4), van het VLAREL, zo worden bepaald dat de afpompingskegel van de waterwinning in de aangesproken watervoerende laag en de invloed in de bovenliggende watervoerende lagen door meting bepaald kan worden. De diameter van de peilbuis in de watervoerende laag waaruit water gewonnen wordt, moet ook het nemen van waterstalen mogelijk maken.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-0cac25e5-5765-4383-a931-2466db01d502, lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-0cac25e5-5765-4383-a931-2466db01d502, lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (cited by lk-0cac25e5-5765-4383-a931-2466db01d502, lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-vlarem-ii-1995 p-76ada976dabee51405961405 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 4.1.13.5. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-b9df34378171a26e81b9b36d (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 4.4.7.2.2bis. (vanaf 2014-10-02)
Silo's voor de opslag van stuivende stoffen van stuifcategorie SC1 en SC2 worden uitgerust met een stofverwijderingsinstallatie. Er geldt een emissiegrenswaarde voor stof van 10 mg/Nm®.
Voor installaties vergund voor 1 juli 2014, geldt deze bepaling vanaf 1 juli 2017.
```

### flemish-vlarem-ii-1995 p-d2c6233d5f77b873cd28916e (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 5.20.3.1. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-3345515c47d45ce2666b30a7 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 4.4.6.2.5. (vanaf 2019-10-01 tot 2026-12-11)
Jaarlijks en uiterlijk op 14 maart wordt voor de volledige inrichting het rapporteringsdocument, vermeld in hoofdstuk VI van bijlage 4.4.6, over het vorige kalenderjaar ingevuld. Als het meet- en beheersprogramma wordt toegepast per individuele productie-eenheid, wordt het rapporteringsdocument ingevuld per productie-eenheid.
Als conform afdeling 4.1.8 een integraal emissiejaarverslag opgemaakt moet worden, wordt dat document als bijlage bij het milieujaarverslag gevoegd.
Per productie-eenheid wordt een overzichtslijst ter beschikking gehouden van alle apparaten die nog te herstellen zijn, met daarin ten minste de volgende gegevens:
1° de identificatie van het apparaat;
2° de datum van de identificatie van het lek;
3° de geplande hersteltermijn, zijnde één, drie of meer dan drie maanden);
4° de oorzaak dat het apparaat niet hersteld kan worden binnen een termijn van één of drie maanden en de emissie per jaar (in kg/jaar) die daarmee gepaard gaat, als dat van toepassing is.
De video-opnames van alle lekkende apparaten die nog te herstellen zijn, en de controle-opnames na herstelling, worden ter beschikking gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-4a670db8708e3fb17d08efb8 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 4.4.7.2.1. (vanaf 2019-10-01)
Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :
1° SC1 : stuifgevoelig, niet bevochtigbaar;
2° SC2 : stuifgevoelig, wel bevochtigbaar;
3° SC3 : nauwelijks stuifgevoelig;
De minister kan bijlage 4.4.7.1 aanvullen of wijzigen.
Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :
1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;
2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen. Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-2a81824dcea2fa57d8d5fe02 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 4.4.7.2.4. (vanaf 2019-10-01)
Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-d022b594267c49b159220165 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 4.4.7.1.1. (vanaf 2013-04-19)
```

### flemish-vlarem-ii-1995 p-87fd1d1174fb9dab07442b57 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
§ 1. De exploitant neemt maatregelen om de stofemissies die afkomstig zijn van de opslag van stuivende stoffen en van installaties waarbij stuivende stoffen worden getransporteerd of behandeld, zo laag mogelijk te houden.
De maatregelen houden rekening met het type en de eigenschappen van de stuivende stoffen of zijn componenten, de (ont)ladingsinstallatie en -methode, de massastroom, de meteorologische omstandigheden, storingen aan installaties en de locatie van de (ont)laadplaats. Ook veiligheidsaspecten worden in rekening gebracht.
```

### flemish-vlarem-ii-1995 p-63fd265cf3468851b75d0c71 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
§ 2. De technische installaties die stofemissies kunnen veroorzaken, en de installaties voor de reductie van de stofemissies worden tijdig onderhouden en gecontroleerd om stofemissies te minimaliseren. Stoffilters worden tijdig vervangen om de goede werking te verzekeren.
```

### flemish-vlarem-ii-1995 p-31eb648680af7e78a60457e3 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
Voor de berekening van de fugitieve emissie van de apparaten, waarover wordt gerapporteerd in het rapporteringsdocument, vermeld in hoofdstuk VI, wordt de volgende berekeningsmethodiek gehanteerd.
Andere methoden kunnen aanvaard worden indien hiervoor de schriftelijke toestemming van de toezichthoudende overheid werd verkregen.
Berekening fugitieve VOS-emissies per apparaat in kg/uur/apparaat
Voor de jaarlijkse berekening van de fugitieve VOS-emissie per apparaat in kg/uur wordt de correlatiemethode gebruikt. Hierbij worden de emissies per apparaat ingeschat door gebruik te maken van een vergelijking waarin de emissie (uitgedrukt in massa VOS / uur / apparaat) uitgedrukt wordt als een functie van de meetwaarde van een bepaald type apparaat.
De volgende methoden uit het document 'protocol for equipment leaks emission estimates'(EPA- 453/R-95-017) worden hierbij toegepast :
1° de correlation approach;
2° de unit-specific correlation approach.
Berekening jaarlijkse fugitieve VOS-emissies per apparaat in kg/jaar/apparaat
1) De fugitieve emissies van een apparaat in kg/uur/apparaat, berekend volgens bovenstaande methode, moet vermenigvuldigd worden met het aantal werkingsuren van het apparaat in kwestie.
2) Als één meetwaarde beschikbaar is gedurende het jaar dan moet de omrekening naar jaaremissies gebeuren op basis van die ene meetwaarde, waarbij verondersteld wordt dat de afgeleide emissiefactor (kg/uur/apparaat) constant is gedurende het hele jaar.
3) Als twee of meer meetwaarden beschikbaar zijn gedurende het jaar, met name voor en na een reparatie, dan moet het voorbeeld in de onderstaande figuur 1 gevolgd worden als benadering van de jaarlijkse emissie van het betreffende apparaat.
Figuur 1 : Voorbeeld verrekening naar jaaremissies bij een reparatie
(niet opgenomen: figuur)
Berekening jaarlijkse fugitieve VOS-emissies van de inrichting in kg/jaar/apparaat
1) Per type apparaat wordt een inschatting gemaakt van de jaarlijkse fugitieve emissies volgens de bovenvermelde methoden.
2) Als niet alle apparaten van het type werden opgemeten tijdens het jaar, moet het resultaat geëxtrapoleerd worden naar de volledige populatie van dit type.
3) De totale jaarlijkse emissie van de inrichting wordt verkregen door de som te maken van de jaarlijkse emissie van elk type apparaat voor alle apparaten van de inrichting.
HOOFDSTUK VI.
RAPPORTERINGSDOCUMENT
bedrijf:
```

### flemish-vlarem-ii-1995 p-fd355f6b8c5aa3b9e6eca6b0 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
Inrichting:
productie-eenheid:
jaar controle:
toegepaste techniek[1]:
uitvoerder:
toegepast meetprogramma[2]:
type apparaat | aantal gecontroleerde apparaten | aantal apparaten boven herstelcriterium of gevisualiseerd met IR camera | aantal apparaten met meetwaarde groter dan 100.000 ppm [3] | Geschatte fugitieve emissie van alle apparaten [4] (in kg)
| type 1 | type 2 | type 1 | type 2 | type1 | type2 | type 1 | type 2
overige kleppen
regelkleppen open einden
veiligheidskleppen, pompen, compressoren, roerwerken, monsternamepunten
flenzen en andere verbindingen
TOTAAL
[1] EN15446:2008, NTA8399:2015 of een andere methodiek, goedgekeurd door de toezichthouder
[2] paragraaf 4, 5 of 7 van artikel 4.4.6.2.3
[3] alleen in geval van controle met EN15446:2008 in te vullen
[4] voor apparaten, gecontroleerd met behulp van een IR-camera wordt de emissie ingeschat op basis van de laatste controle met EN15446:2008
BIJLAGE 4.4.7.1. (vanaf 2019-10-01)
Bijlage 4.4.7.1. - Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1
Product | Specificatie | Stuifcategorie | Voetnoot
```

### flemish-vlarem-ii-1995 p-dfa05101451144b877e58355 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
Abbrände (pyrietas) | | SC2
Aluinaarde | | SC1
Bariet | | SC1
Bariet (gemalen) | | SC1
Bauxiet | China gecalcineerd | SC1
| gecalcineerd | SC1
| ruw bauxiet | SC3
Bimskies | | SC2
Borax | | SC1
Bodemas | vochtgehalte 30 % | SC2 | 4)
Bruinsteen | | SC2
Calcium Carbid | | SC1
Carborundum | | SC3
Cement | vochtgehalte 0,3 % | SC1 | 5)
| Klinker (grondstof) | SC1
Cokes | steenkoolcokes | SC2
| petroleumcokes, grof | SC2
| petroleumcokes, fijn | SC2
| petroleumcokes, gecalcineerd | SC1
| petroleumcokes oiled/non-oiled | SC2 | 5)
```

### flemish-vlarem-ii-1995 p-ac549ce3116ebb21404893c2 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| fluid cokes | SC1
Derivaten en aanverwante producten | aardappelmeel | SC1
| aardappelschijfjes | SC1
| alfalfapellets | SC1
| amandelmeel | SC1
| appelpulppellets | SC1
| babassupellets | SC1
| babassuschroot | SC1
| beendermeel | SC1
| beenderschroot | SC1
| bierbostelpellets | SC1
| bladmeelpellets | SC1
| boekweitmeel | SC1
| cacaobonen | SC1 | 3)
| corndistillergrainpellets | SC1
| corndistillergrainmeel | SC1
| corncobpellets | SC1
| cornplantpellets | SC1
| citruspellets | SC1
| D.F.G. pellets (maiskiempellets) | SC1
```

### flemish-vlarem-ii-1995 p-b02719ff4d4c63be4aa3f3ed (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| sweetpotatopellets | SC1
| tapiochips | SC1
| tapiocabrokjes | SC1
| tapiocapellets, hard | SC1
| tapiocapellets, natives | SC1
| tarwemeel | SC1
| tarwepellets | SC1
| theepellets | SC1
| tucumschroot | SC1
| veevoederpellets | SC1
| zonnebloemzaadpellets | SC1
| zonnebloemzaadschroot | SC1
Dolomiet | brokken | SC3
| gemalen | SC1
Erts | amarilerts, brokken | SC3
| chroomerts | SC2
| ijzererts (zie IJzererts)
| kopererts | SC2
| looderts | SC2
| mangaanerts | SC3 | 1)
```

### flemish-vlarem-ii-1995 p-bba69c450484a67ccd845958 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| tantalieterts | SC2
| titaanerts (zie Titaan)
| zinkblende | SC2
Ferrochroom, brokken | | SC3
Ferrofosfor, brokken | | SC3
Ferromangaan, brokken | | SC3
Ferrosilicium, brokken | | SC1
Fosfaat | gehalte vrij vocht >4 gew % | SC2
| gehalte vrij vocht <1 gew % | SC1
Gips | | SC1
| gipsstof grof (vochtgehalte 33,5 %) | SC2 | 4)
Glasafval | | SC3
Graan | boekweit | SC1
| gerst (vochtgehalte 4,2 %) | SC1 | 5)
| gort | SC1
| haver | SC3
| haverscreenings | SC1
| kaficorn | SC1
| lijnzaadscreenings | SC1
| maïs | SC1
```

### flemish-vlarem-ii-1995 p-b95b106c96f5ee35348b7ce6 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| milicorn | SC1
| mout | SC1
| raapzaadscreenings | SC1
| ricehusk | SC1
| rogge | SC1
| rijst | SC3
| sojagrits | SC1
| sorghumzaad | SC1
| tarwe | SC1
Graniet | | SC2 | 4)
Grind
Grof toeslagmateriaal voor de betonmortel en betonproductenindustrie (waaronder grind, lytag, kalksteen, lava, granulaat) | | SC3
Grond | grond (vochtgehalte 4,5 %) | SC2 | 4)
| leemgrond (vochtgehalte 3,6 %) | SC2 | 4)
| veengrond (vochtgehalte 50 %) | SC2 | 5)
| veengrond (vochtgehalte 60 %) | SC3 | 5)
| Klei- en leemgrond | SC2
Hoogovenslakken | | SC2
| slakken (vochtgehalte 0,2 %) | SC2 | 5)
Huisvuil | | ..
```

### flemish-vlarem-ii-1995 p-9a380d236452f66cc3cf9e09 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| linzen | SC1
| lupinezaad | SC1
| paardenbonen | SC1
| sojabonen | SC1
| sojabeanhusk | SC1
| sojascreenings | SC1
| wikken | SC1
Piekijzer | | SC2
Puin | te breken en te zeven - bevochtigbaar | SC2
| te breken en te zeven - niet bevochtigbaar | SC1
Puingranulaat | | SC3 | 5)
Pyrietas | | SC2
Polymeerprodukten | kunststofpoeder | SC1
Potas | | SC1
Puimsteen | | SC3
Roet | | SC1
Schroot | ferrometaal met een belangrijke mate van roestvorming | SC2
| schroot als reststof uit een afvalverbrandingsinstallatie | SC2
Shredderafval | lichte fractie (fluff en fines) en zware fractie | SC2
Shreddervoormateriaal | schroot en metaalhoudende materialen die bestemd zijn om verwerkt te worden in een metaalshredder | SC3 | 1)
```

### flemish-vlarem-ii-1995 p-d088c7e86d113785730a343c (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
Sillimaniet | | SC3
Sintels, slakken | | SC2
Sintermagnesiet | | SC1
Soda | | SC1
Suiker | | SC3
Talk | gemalen | SC1
| gebroken | SC1
Tapioca (zie Derivaten)
Titaan | ilmeniet | SC3
| rutiel | SC1
| rutielzand | SC1
| rutielslakken | SC3
Toonaarde (zie Aluinaarde)
Ureum | | SC1
Vanadiumslakken | | SC2
Veltspaat | | SC3
Vermiculiet | brokken | SC1
| gemalen | SC1
Vliegas | vochtgehalte < 1 % | SC2 | 4) 5)
Vloeispaat | | SC3
```

### flemish-vlarem-ii-1995 p-aae6ff484820d53a326d2261 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
Wolastonie | | SC3
Wegenzout | | SC3
Zaden en aanverwante produkten | darizaad | SC1
| kanariezaad | SC3
| kardizaad | SC1
| koolzaad | SC1
| lijnzaad | SC3
| maanzaad | SC3
| millietzaad | SC3
| mosterdzaad | SC3
| negerzaad | SC3
| paricumzaad | SC1
| raapzaad | SC3
| safflowerzaad | SC3
| sesamzaad | SC3
| tamarinzaad | SC1
| zonnebloemzaad | SC3
Zand | fijn zand | SC2
| grof zand (waaronder beton-, metsel- en filterzand voor de betonmortel en betonproductenindustrie) | SC2
| olivinzand | SC2
```

### flemish-vlarem-ii-1995 p-47a5a6205711e214ab9e730b (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| rutielzand (zie Titaan)
| speelzand (grof zand, vochtgehalte 2,5 %) | SC2 | 5)
| zilverzand (vochtgehalte 2,0 %) | SC2 | 5)
| zilverzand (vochtgehalte 3,8 %) | SC3 | 5)
| zirconzand | SC1
Zwaarspaat | | SC3
Zwavel | grof | SC2
| Fijn | SC1
Voetnoten
1. geldt voor opslag; laden en lossen SC2
2. geldt voor opslag; laden en lossen SC3
3. voorlopige indeling
4. ingedeeld op basis van meting met methode EPA-microwindtunnel
5. ingedeeld op basis van meting met Lundgrenmethode
BIJLAGE 5. (vanaf 2019-10-01)
Bijlage 5. Inrichtingen als bedoeld in de indelingsrubrieken 17.2 of 48.1.1.1°
Voor gevaarlijke stoffen die vallen onder de gevarencategorieën, opgenomen in kolom 1 van deel 1 van deze bijlage, gelden de drempelwaarden die zijn opgenomen in kolom 2 en 3 van deel 1.
Als een gevaarlijke stof onder deel 1 van deze bijlage valt en ook is opgenomen in deel 2, zijn de drempelwaarden die zijn opgenomen in kolom 2 en 3 van deel 2 van toepassing.
DEEL 1
Categorieën gevaarlijke stoffen
```

### flemish-vlarem-ii-1995 p-7449c19f7a1e012d8e492100 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
IJzererts | Beeshoek, fijn erts | SC3 | 1)
| Beeshoek, stuk erts | SC3 | 1)
| Bomi Hill, stuk erts | SC2
| Bong Range pellets | SC3 | 1)
| Bong Range concentraat | SC2 | 2)
| Braz. Nat. erts | SC2
| Carol Lake pellets | SC3 | 1)
| Carol Lake concentraat | SC2 | 2)
| Cassinga, fijn erts | SC2
| Cassinga, stuk erts | SC3 | 1)
| Cassinga pellets | SC3
| Cerro Bolivar erts | SC2
| Coto Wagner erts | SC3 | 2)
| Dannemora erts | SC2
| El Pao, fijn erts | SC2
| Fabrica pellets | SC3 | 1)
| Fabrica Sinter Feed | SC3
| Fabrica Special pellet ore | SC3
| F'Derik Ho | SC2
| Fire Lake pellets | SC3 | 1)
```

### flemish-vlarem-ii-1995 p-3304f06ada8dd3fa2367dc80 (context by lk-0d86dee8-b1c5-4ff0-9b04-ec834539a6bf)

```text
ART. 5.60.6. (vanaf 2014-10-04)
De exploitant meldt elke dreigende instabiliteit die een gevaar voor de omgeving kan vormen, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen.
De exploitant meldt elke effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-8c69e1ba40654eceb8de26d0 (cited by lk-0d86dee8-b1c5-4ff0-9b04-ec834539a6bf)

```text
ART. 5.60.7. (vanaf 2014-10-04)
In geval van een instabiliteit met een volume van meer dan 500 m³ waarbij een definitieve helling of de perceelgrens werd aangetast, meet de exploitant binnen zeven kalenderdagen de geometrie van de hellingen op. De exploitant bezorgt de opgemeten geometrie samen met een omstandig instabiliteitsrapport binnen negentig kalenderdagen aan de afdeling, bevoegd voor natuurlijke rijkdommen.
Het instabiliteitsrapport vermeldt duidelijk waar er werkzaamheden werden uitgevoerd op het ogenblik dat de instabiliteit zich voordeed, en bevat ten minste de volgende informatie:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° een fotoreportage;
2° een opmetingsplan van de zone ter hoogte van de instabiliteit, met inbegrip van ten minste drie profielen waaronder de situatie voor en na de instabiliteit, en met vermelding van alle beschikbare informatie uit eerder uitgevoerde grondonderzoeken;
3° gegevens over de opvulling en opvullingswijze;
4° een inschatting van de oorzaak van de instabiliteit;
5° een stabiliteitsstudie;
6° een overzicht van de reeds genomen maatregelen;
7° een voorstel van de bijkomende te nemen maatregelen en een tijdsschema.
```

### flemish-vlarem-ii-1995 p-f5025b86828b8bc26ada89cd (context by lk-0d86dee8-b1c5-4ff0-9b04-ec834539a6bf)

```text
ART. 5.60.8. (vanaf 2014-10-04)
De exploitant herstelt definitieve hellingen of perceelgrenzen die aangetast zijn, zo snel mogelijk.
De exploitant meldt elke herstelling van een effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, binnen 24 uur per fax, e-mail of brief aan de afdeling, bevoegd voor milieuhandhaving, en aan de afdeling, bevoegd voor natuurlijke rijkdommen.
```

### flemish-vlarem-ii-1995 p-f6480546b3323e0e3525f091 (context by lk-0d86dee8-b1c5-4ff0-9b04-ec834539a6bf)

```text
ART. 5.53.4.4. (vanaf )
[Gedurende ten minste twee maanden voorafgaand aan het oppompen van grondwater moe­ten wekelijkse peilme­tingen worden uitgevoerd in de peilputten, bedoeld in artikel 5.53.4.1. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-28136c51a8ff752e516df673 (cited by lk-0d86dee8-b1c5-4ff0-9b04-ec834539a6bf)

```text
ART. 5.60.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst. (ing. B.V.R. 31 mei 2002, art. 4, I: 29 juni 2002)]
```

### flemish-vlarem-ii-1995 p-dfc476515043af462dff1c4d (context by lk-0d86dee8-b1c5-4ff0-9b04-ec834539a6bf)

```text
ART. 6.3.0.2. (vanaf )
Het gebruik en de intensiteit van licht­bronnen in open lucht zijn beperkt tot de noodwen­digheden inzake uitba­ting en vei­ligheid. De verlich­ting is dermate geconcipieerd dat niet-functionele lichtover­dracht naar de omgeving maximaal wordt beperkt.
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-9691dbddea79ed479596f1e5 (context by lk-0d86dee8-b1c5-4ff0-9b04-ec834539a6bf)

```text
59.9. | impregneren van houten oppervlakken elke activiteit waarbij een houtverduurzamingsmiddel in het hout wordt gebracht
59.9. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.10. | coating van leder Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
59.10. | 1° | | | met een jaarlijks oplosmiddelverbruik van 10 ton tot en met 25 ton | 2 | | | | B
59.10. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.11. | fabricage van schoeisel elke activiteit met betrekking tot de fabricage van volledig schoeisel of delen daarvan
59.11. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.12. | lamineren van hout en kunststof elke activiteit met het oog op het aaneenhechten van hout of kunststof voor de vervaardiging van laminaten
59.12. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.13. | aanbrengen van lijmlagen activiteiten waarbij een kleefstof op een oppervlak wordt aangebracht, met uitzondering van het aanbrengen van lijmlagen en lamineren samenhangend met drukprocessen
59.13. | 1° | | | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
59.13. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.14. | vervaardiging van coatingmengsels, lak, inkt en kleefstoffen de vervaardiging van de bovenvermelde eindproducten en, als dat in dezelfde inrichting gebeurt, van halffabrikaten door het mengen van pigmenten, hars en kleefstoffen met organische oplosmiddelen of andere draagstoffen, waaronder dispergeren en predispergeren, aanpassen van de viscositeit en de kleur en bewerkingen om de verpakking te vullen met het eindproduct
59.14. | 1° | | | met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton | 2 | | | | B
59.14. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton | 1 | | A | M2 | B
59.15. | bewerking van natuurlijke of synthetische rubber elke activiteit met betrekking tot het mengen, malen, vermengen, kalanderen, extruderen en vulkaniseren van natuurlijke of synthetische rubber en alle nevenbewerkingen om natuurlijke of synthetische rubber te bewerken tot eindproduct
59.15. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.16. | extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën alle activiteiten waarbij plantaardige olie uit zaden en ander plantaardig materiaal wordt geëxtraheerd, droge residuen tot diervoeder worden verwerkt, of vetten en plantaardige olie uit zaden, plantaardig materiaal of dierlijk materiaal worden geraffineerd
59.16. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 10 ton | 1 | | A | M2 | A
59.17. | vervaardiging van geneesmiddelen de chemische synthese, fermentatie, extractie, formulering en afwerking van geneesmiddelen en de vervaardiging van halffabrikaten, voor zover die op dezelfde plaats gebeuren
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ed608898a619ca194c9ecd1c (cited by lk-0d86dee8-b1c5-4ff0-9b04-ec834539a6bf)

```text
59.17. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 50 ton | 1 | | A | M2 | B
60. | volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend. Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling. Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2. Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vallen in deze rubriek en zijn niet vergunningsplichtig volgens rubriek 30. Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek.
60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2 | N,O,W
60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1 | N,O,W | N | | O
61. | Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Dit zijn permanente inrichtingen (die langer dan 1 jaar in exploitatie zullen zijn) voor grondpartijen die er tijdelijk worden gestockeerd. Beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
61.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
61.1. | 1° intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 500 ton | | | | 2 | M
61.1. | 2° intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 500 ton of meer | | | | 1 | M | B | M1
61.2 | tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007
61.2 | 1° | | | met een capaciteit van 1000 m³ tot en met 10.000 m³ | 3
61.2 | 2° | | | met een capaciteit van meer dan 10.000 m³ | 2 | N,O | N | | O
62. | aquacultuur
62.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
62.1. | 1° | | intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 1000 ton | | 2 | M
62.1. | 2° | | intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 1000 ton of meer | | 1 | M | N
62.2. | Gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur als vermeld in de verordening aquacultuur Uitzondering: vallen niet onder deze indelingsrubriek: • het houden van (niet kweken of telen) sierwaterdieren of -planten: • in dierenwinkels, tuincentra, afgesloten tuinvijvers of aquaria die voldoen aan artikel 6 van beschikking 2006/656/EG van de Commissie van 20 september 2006; • in voorzieningen die zijn uitgerust met effluentbehandelingssystemen die aan de doelstellingen van artikel 1 van de verordening aquacultuur voldoen; • translocaties van plaatselijk niet-voorkomende soorten binnen een lidstaat, tenzij wetenschappelijk advies duidt op mogelijke gevaren voor het milieu als gevolg van de translocatie. (Er kan overlapping zijn met rubriek 62.1.)
62.2. | 1° | | in gesloten aquacultuurvoorziening | | 2 | M
62.2. | 2° | | in open aquacultuurvoorziening | | 1 | | N
63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007: Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bagger- of ruimingsspecie zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
| 1° opslag in afwachting van ontwatering | | | | 2 | O,T
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ee0280d08b9e5c6b36bd2608 (context by lk-0d86dee8-b1c5-4ff0-9b04-ec834539a6bf)

```text
| 2° opslag en ontwatering | | | | 2 | O,T
64 | irrigatie voor landbouwdoeleinden Irrigatie door bevloeiing en beregening, zowel oppervlakkig als rechtstreeks in de wortelzone
64 | een irrigatieproject van 100 ha en meer voor landbouwdoeleinden | | | | 1 | W | N
65 | droogleggingsprojecten via regelbare constructies voor landbouwdoeleinden Droogleggingsprojecten via een andere regelbare constructie voor landbouwdoeleinden dan de constructies, vermeld in rubriek 53.3. Er kan overlapping zijn met een of meer subrubrieken van rubriek 56. Uitzondering: projecten die onder het toepassingsgebied vallen van, en in overeenstemming zijn met, een goedgekeurd peilbesluit als vermeld in artikel 26/2 van het besluit van de Vlaamse Regering van 5 mei 2023 over het peilbeheer op onbevaarbare waterlopen en grachten.
65 | 1° een droogleggingsproject via regelbare constructie van 50 ha of meer | | | | 1 | | N
65 | 2° een droogleggingsproject via regelbare constructie van 15 ha of meer, dat een aanzienlijke verlaging van de freatische grondwatertafel in een bijzonder beschermd gebied tot gevolg kan hebben | | | | 1 | | N
noot: A. Maximale grenswaarden voor het VOS-gehalte van verven en vernissen
| productsubcategorie | type | fase I (VOS g/l gebruiksklaar product) vanaf 1 januari 2007 | fase II (VOS g/l gebruiksklaar product) vanaf 1 januari 2010
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | WG | 75 | 30
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | SG | 400 | 30
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | WG | 150 | 100
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | SG | 400 | 100
c) | buitenmuren met minerale ondergrond | WG | 75 | 40
c) | buitenmuren met minerale ondergrond | SG | 450 | 430
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | WG | 150 | 130
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | SG | 400 | 300
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | WG | 150 | 130
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | SG | 500 | 400
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | WG | 150 | 130
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | SG | 700 | 700
```

### flemish-vlarem-ii-1995 p-71769b721271d454f9ad3a02 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
ART. 5.53.1.3. (vanaf )
De exploitant neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedsstraal van een grondwaterwinning te vermijden. Indien door het onttrekken van het grondwater zet-tingsgevoelige gronden, inzonderheid veen en turf, ontwaterd kunnen worden, laat hij op zijn kosten voor de ingebruikname van de grondwaterwinning een plaatsbeschrijving uitvoeren van al de constructies gelegen in zettingsgevoelige gronden die door ontwatering een gevaar zijn voor de stabiliteit van deze constructies binnen de invloedszone. Op deze constructies worden zettingsbakens aangebracht en genivelleerd ten opzichte van een referentiepunt buiten de invloedszone. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-28087a67bb3a6c2f77d3d958 (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
ART. 5.53.2.1. (vanaf )
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voor-komen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-e3e9f070588e63ce582bb01d (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
ART. 5.53.4.3. (vanaf )
In het geval van afgesloten watervoerende lagen mag het grondwaterpeil in een centraal aangelegde peilput of bij ontstentenis daarvan in elke grondwaterwinningsput van de grondwaterwinning niet dalen beneden een door de vergunningverlenende overheid bepaald peil (in meters onder het maaiveld). De ver-gunningverlenende overheid kan de plaatsing van een contactelektrode in een centraal aangelegde peilput of bij ontstentenis daarvan in elke grondwaterwinningsput die de winning stillegt wanneer dit peil bereikt wordt, opleggen. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-428476a844aaeede9f702335 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
ART. 5.53.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-c72543cbe603ddb9a990141e (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-68bbf34722ac16e9d3759fd5 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
§ 2....
```

### flemish-vlarem-ii-1995 p-937b9f0f68830b2270d5dd03 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
ART. 5.53.4.7. (vanaf 2024-10-06)
De exploitant van een grondwaterwinning, waarvan het vergunde volume meer dan 30.000 m³ per jaar bedraagt, deelt elk jaar op elektronische wijze de resultaten van het voorgaande kalenderjaar mee van de gewonnen volumes grondwater per watervoerende laag, de analyses van het grondwater en de peilmetingen. De exploitant doet die mededeling conform de bepalingen van het besluit van de Vlaamse Regering van 2 april 2004 betreffende het integrale milieujaarverslag. Voor grondwaterwinningen voor openbare watervoorziening kunnen de resultaten, in afwijking van de modelformulieren, vermeld in het voormelde besluit, elektronisch worden bezorgd aan de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering, op een wijze die die entiteit vaststelt.
```

### flemish-vlarem-ii-1995 p-a8b6ecdf5bb49eccf7dff64f (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
ART. 5.53.6.2.5. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-464746ec4d83dd7210468eb0 (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
§1. In afwijking van artikel 5.53.4.1, §2, en artikel 5.53.4.2 is voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, van de indelingslijst, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, de aanleg van de volgende peilputten verplicht:
1° voor de schijf van 100.001 m³ tot en met 500.000 m³ per jaar vergund debiet: één peilput;
2° voor de schijf van meer dan 500.000 m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet met een maximum van drie peilputten.
De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2. Elke peilput wordt voorzien van peilbuizen met filters in de watervoerende laag waaruit grondwater gewonnen wordt en in alle watervoerende lagen die daarboven liggen. Als de peilbuizen in verschillende peilputten worden geïnstalleerd, worden de gesplitste peilputten maar als één peilput beschouwd bij het bepalen van het aantal peilputten. De ligging van de peilputten moet in overleg met een MER-deskundige in de discipline water, deeldomein geohydrologie, als vermeld in artikel 6, 1°, d), 4), van het VLAREL, zo worden bepaald dat minstens in één peilput de thermische interferentie van het geothermiesysteem door meting bepaald kan worden. Bij meerdere peilputten wordt de ligging van de bijkomende peilputten zo bepaald dat ofwel de thermische interferentie van het geothermiesysteem door meting bepaald kan worden ofwel de afpompingskegel van de waterwinning in de aangesproken watervoerende laag en de invloed in de bovenliggende watervoerende lagen door meting bepaald kunnen worden. De diameter van de peilbuis in de watervoerende laag waaruit water gewonnen wordt, moet ook het nemen van waterstalen mogelijk maken.
Voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, van de indelingslijst, die aangelegd zijn voor 1 juli 2025, worden peilputten die aangelegd zijn in overeenstemming met artikel 5.53.4.1, §2, ook aanvaard.
```

### flemish-vlarem-ii-1995 p-026bb255a560453825cf219a (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
§2. In afwijking van artikel 5.53.4.1, §2, en artikel 5.53.4.2 is, voor de grondwaterwinningen, vermeld in rubriek 53.6, 4°, van de indelingslijst, de aanleg van peilputten niet verplicht.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-76d00d45014823a3166ae1f0 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
5.51.2.2.
5.51.2.2. (01/08/2006 - ...)
Afdeling 5.51.3. [Risicoanalyse. Inperkings- en andere beschermingsmaatregelen (verv. B.V.R. 6 februari 2004, art. 9)]
5.51.3.1.
5.51.3.1. (... - ...)
Afdeling 5.51.4 [Verplichtingen van de gebruiker en toezicht (verv. B.V.R. 6 februari 2004, art. 9)]
5.51.4.1.
5.51.4.1. (20/09/2013 - ...)
5.51.4.2.
5.51.4.2. (23/02/2017 - ...)
5.51.4.3.
5.51.4.3. (... - ...)
Afdeling 5.51.5. [Ongevallen]
5.51.5.1.
5.51.5.1. (20/09/2013 - ...)
Afdeling 5.51.6. [Bijlagen]
5.51.6.1.
5.51.6.1. (... - ...)
HOOFDSTUK 5.52. [LOZINGEN IN GRONDWATER]
5.52.0.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e1549afe69e01a3c7a3eb9b9 (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
5.52.0.1. (... - ...)
[HOOFDSTUK 5.53. WINNING VAN GRONDWATER]
[Afdeling 5.53.1. Algemene bepalingen]
5.53.1.1.
5.53.1.1. (26/11/2022 - ...)
5.53.1.2.
5.53.1.2. (06/10/2024 - ...)
5.53.1.3.
5.53.1.3. (... - ...)
5.53.1.4.
5.53.1.4. (31/03/2012 - ...)
[Afdeling 5.53.2. Algemene voorwaarden (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.2.1.
5.53.2.1. (... - ...)
5.53.2.2.
5.53.2.2. (06/10/2024 - ...)
5.53.2.3.
5.53.2.3. (04/10/2014 - ...)
[Afdeling 5.53.3. Meetinrichtingen voor het opgepompte grondwater (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.3.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cf4220667155f539c1545c86 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
5.53.3.1. (26/11/2022 - ...)
5.53.3.2.
5.53.3.2. (06/10/2024 - ...)
5.53.3.3.
5.53.3.3. (06/10/2024 - ...)
[Afdeling 5.53.4. Grondwaterwinningen waarvan het vergunde volume meer dan 30.000 kubieke meter per jaar bedraagt (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.4.1.
5.53.4.1. (08/04/2025 - ...)
5.53.4.2.
5.53.4.2. (23/02/2017 - ...)
5.53.4.3.
5.53.4.3. (... - ...)
5.53.4.4.
5.53.4.4. (... - ...)
5.53.4.5.
5.53.4.5. (23/02/2017 - ...)
5.53.4.6.
5.53.4.6. (01/10/2019 - ...)
5.53.4.7.
5.53.4.7. (06/10/2024 - ...)
```

### flemish-vlarem-ii-1995 p-231bb9ab807d78c21f35c16c (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
§ 2. De voorwaarden uit lopende vergunningen die strenger zijn dan de voorschriften van dit besluit blijven onverminderd van kracht voor de duur van de lopende vergunning. De bevoegde vergunningverlenende overheid kan deze bestaande voorwaarden evenwel wijzigen, ondermeer door ze op verzoek van de exploitant aan te passen aan de voorwaarden van dit besluit.
```

### flemish-vlarem-ii-1995 p-5b539a484b5d330c5db0b562 (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
§ 3. Zijn (bepaalde) voorwaarden uit lopende vergunningen minder streng dan de voorschriften van dit besluit, dan dienen de strengere voorschriften van dit besluit, en de eventuele bijkomende voorschriften ervan, nageleefd met ingang van 1 januari 1996 behalve voor de hierna bepaalde voorschriften, die van toepassing zijn vanaf:
a) ...
b) 1 januari 1999 voor de door dit besluit voor nieuwe inrichtingen voorgeschreven emissie- of constructienormen, andere dan onder a vermelde, wanneer geen specifieke regelingen voor bestaande inrichtingen zijn vastgesteld;
c) 1 januari 1997 voor de door dit besluit voor bestaande inrichtingen voorgeschreven specifieke emissiegrenswaarden; deze voor bestaande inrichtingen geldende normen blijven van toepassing, tot de desbetreffende inrichting door een nieuwe wordt vervangen, ongeacht eventuele tussentijdse hernieuwing van de vergunning maar onverminderd de bevoegdheid van de vergunningverlenende overheid om de vergunningsvoorwaarden te wijzigen.
(In afwijking van artikel 3.2.1.2, § 3, en tenzij anders vermeld in de desbetreffende bepalingen moeten bestaande inrichtingen aan de strengere en bijkomende voorschriften die door het B.V.R. 19 januari 1999 aan dit besluit worden toegevoegd, voldoen:
1° vanaf 1 januari 2003 voor de strengere of bijkomende voorschriften die emissie- of constructienormen betreffen;
2° vanaf 1 januari 2000 voor de strengere of bijkomende voorschriften die geen emissie- of constructienormen betreffen;
zie: B.V.R. 19 januari 1999, art. 301, B.S., 31 maart 1999)
```

### flemish-vlarem-ii-1995 p-998d2c6ee921c6e952179e6c (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
§ 4. In afwijking op de voorgaande paragrafen worden alle bepalingen in de lopende vergunningen met betrekking tot emissiejaarverslagen, meetstrategieen en meetfrequenties onmiddellijk vervangen door de bepalingen van dit besluit.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
ART. 6.9.1.2. (vanaf 2010-03-05)
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht.
BIJLAGE 4.2.5.2.(deel 2) (vanaf 2010-03-05)
Pesticiden
Organochloorpesticiden (OCP)
α-hexachloorcyclohexaan (alpha-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-hexachloorcyclohexaan (ss-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
γ-hexachloorcyclohexaan (gamma-HCH, lindaan) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
δ-hexachloorcyclohexaan (delta-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
aldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
isodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
dieldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endrin | 1000 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
telodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
hexachloorbenzeen (HCB) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloor | 500 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloorepoxide | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
α-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endosulfansulfaat | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-50a3b23eef18fac2d3379951 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
trans-chloordaan | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
cis-chloordaan | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDD | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDT | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDE | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDD | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDT | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDE | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
2,3,5,6-tetrachloornitrobenzeen (tecnazene) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
pentachloornitrobenzeen (quintozene) | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
methoxychlor | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
Organofosforpesticiden (OPP)
azinfos-ethyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
azinfos-methyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
bromophos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
bromophos-ethyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorfenvinphos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorpyrifos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorpyrifos-methyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
diazinon | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-b9dbddf4eef21b1827f6c1d6 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e)

```text
53.6. | 2° | | | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m³/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
| 3° | | | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | | | | 1 | W | N
| 4° | | | met een diepte van 500 m of meer ten opzichte van het maaiveld. | | | | 1 | W, N | N
53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | | | | | | | 1 | W | N
53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan
53.8. | 1° | | | het totaal opgepompte debiet kleiner is dan of gelijk is aan 5000 m³ per jaar en
53.8. | 1° | | | a) alle putten een diepte hebben die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 3
53.8. | 1° | | | b) minimaal één put een diepte heeft die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 2 | T, W | N
53.8. | | | | c) het grondwater uitsluitend met een hand-, voet- of neuspomp wordt gewonnen, en die gelegen zijn binnen beschermingszone type III | | | | 3
53.8. | 2° | | | het totaal opgepompte debiet groter is dan 5000 m³ per jaar en kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | T, W | N
53.8. | 3° | | | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | T, W | N
53.9. | [...]
53.10. | ...
53.11. | werken voor het onttrekken van grondwater: Er kan overlapping zijn met een of meer subrubrieken van rubriek 53.
53.11. | 1° | | | | onttrekken van grondwater, met inbegrip van het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m³ per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° | | | 1 | W | N
53.11. | 2° | | | | onttrekken van grondwater met een debiet van 1000 m3 per dag of meer als de activiteit gelegen is in of een aanzienlijke invloed kan hebben op een gebied, zoals aangeduid ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen ter bescherming van de kustduinen, of als de activiteit een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone kan veroorzaken | | | 1 | W | N
53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:
53.12. | 1° | | | het totale netto opgepompte debiet kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | W | N
53.12. | 2° | | | het totale netto opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | W | N
54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
```

### flemish-vlarem-ii-1995 p-099eb7ec7d377d3a1f246522 (context by lk-0e5b314a-e21c-42f0-b01f-526caee4ca0b)

```text
§4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing het zoneringsplan, ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-243232e6ddf8b41cee082a2c (cited by lk-0e5b314a-e21c-42f0-b01f-526caee4ca0b)

```text
ART. 5.17.3.1.6. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-73bf616f1d909c1f1b2e9231 (cited by lk-0e5b314a-e21c-42f0-b01f-526caee4ca0b)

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

### flemish-vlarem-ii-1995 p-a732b6a0e8dee6ec7d6c2189 (context by lk-0e5b314a-e21c-42f0-b01f-526caee4ca0b)

```text
§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-8a9c05863872fd03c8cd9894 (cited by lk-0e5b314a-e21c-42f0-b01f-526caee4ca0b)

```text
ART. 5.16.1.6. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-d3888da469f4e3be5b7c1329 (cited by lk-0e5b314a-e21c-42f0-b01f-526caee4ca0b)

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

### flemish-vlarem-ii-1995 p-e445e7821cb9408b55597320 (context by lk-0e5b314a-e21c-42f0-b01f-526caee4ca0b)

```text
§2. Alle onderdelen van de installatie, zoals afsluitkranen, ontspanners, kleppen, ventielen, slangen, dichtingen, zijn ontworpen en vervaardigd rekening houdend met de eigenschappen van het gebruikte gas.
```

### flemish-vlarem-ii-1995 p-33d30e0258ba99e1d11f7d37 (context by lk-0e5b314a-e21c-42f0-b01f-526caee4ca0b)

```text
§ 2. Alle onderdelen van de installatie, zoals afsluitkranen, ontspanners, kleppen, ventielen, slangen, dichtingen, zijn ontworpen en vervaardigd rekening houdend met de eigenschappen van het gebruikte gas.
```

### flemish-vlarem-ii-1995 p-72266b342b6e3c5927225b00 (cited by lk-0e5b314a-e21c-42f0-b01f-526caee4ca0b)

```text
§3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en artikel 5.17.3.1.7 echter vervangen door de norm NBN D 51-006 “Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen”.
```

### flemish-vlarem-ii-1995 p-2f93e72319af4fe25d235fa4 (cited by lk-0e5b314a-e21c-42f0-b01f-526caee4ca0b)

```text
§4. Paragraaf 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009.
```

### flemish-vlarem-ii-1995 p-da13fe2138ddc642a311ed9d (cited by lk-0e5b314a-e21c-42f0-b01f-526caee4ca0b)

```text
§ 3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en de bepalingen van artikel 5.16.1.7 echter vervangen door de norm NBN D 51-006 « Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen.
```

### flemish-vlarem-ii-1995 p-97bec8d205a23630325cd0a6 (cited by lk-0e5b314a-e21c-42f0-b01f-526caee4ca0b)

```text
§ 4. De bepalingen van de paragrafen 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009.
```

### flemish-vlarem-ii-1995 p-7ab08eeb4a18321553821fce (context by lk-0e5b314a-e21c-42f0-b01f-526caee4ca0b)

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

### flemish-vlarem-ii-1995 p-b8685eeb55de17fb2d2ed40d (context by lk-0e5b314a-e21c-42f0-b01f-526caee4ca0b)

```text
ART. 5.16.1.7. (vanaf 2015-06-01)
...
```

### flemish-vlarem-ii-1995 p-5e6c12d37dc06a8a44cb0ee7 (context by lk-0ed5eac7-3054-48d3-b327-35df478cc161)

```text
ART. 5.17.3.3.16. (vanaf 2017-02-23)
Inbedrijfstelling van de opslagplaatsen
De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-5aaf83faa9b0096411424869 (cited by lk-0ed5eac7-3054-48d3-b327-35df478cc161)

```text
ART. 5.17.3.3.17. (vanaf 2017-02-23)
Bestaande opslagplaatsen
De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:
1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige; deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht, tenzij de houder reeds bij de bouw door een erkend milieudeskundige werd nagezien en voorzien is van de voormelde letter E gevolgd door de datum van de proef en de ijkstempel van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;
2° het onderzoek, vermeld in punt 1°, omvat:
a) het nazicht van de naleving van de voorschriften van dit besluit en van de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
b) het nazien van de veiligheidstoestellen;
c) het onderzoek van de houder om zich ervan te verzekeren dat hij voldoende veiligheidswaarborgen biedt;
3° met het oog op dat eerste onderzoek bezorgt de eigenaar van de houder aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen alle documenten die het mogelijk kunnen maken over de veiligheid van de houders te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de houder en tot elke andere controle die hij nodig acht; ter gelegenheid van dat onderzoek stelt de milieudeskundige een verslag op met zijn vaststellingen betreffende de naleving van de reglementaire voorschriften en van de opgelegde voorwaarden; hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;
4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-a1634b1c944b114de6e20a7b (context by lk-0ed5eac7-3054-48d3-b327-35df478cc161)

```text
ART. 5.17.4.1.4. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-5cfc8b8dba7fcb98c24337a6 (context by lk-12c4df22-1bff-4966-a57b-d6326688b8d9)

```text
ART. 5.28.2.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b4ee10c1565793dd75f466db (cited by lk-12c4df22-1bff-4966-a57b-d6326688b8d9)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-120de6f30151304b06751eb8 (context by lk-12c4df22-1bff-4966-a57b-d6326688b8d9)

```text
§2. De niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten worden als categorie 1-, categorie 2- of categorie 3-materiaal behandeld, verzameld en afgevoerd overeenkomstig de voorschriften, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-dcc5abfed1870279cd6c866b (context by lk-12c4df22-1bff-4966-a57b-d6326688b8d9)

```text
§ 1. Opslagplaatsen voor vaste dierlijke mest dienen uitgevoerd te worden zoals beschreven is in hoofdstuk 5.9., artikel 5.9.2.2 en artikel 5.9.8.5, § 1, § 2 en § 3.
```

### flemish-vlarem-ii-1995 p-c073a1522e039932ae74d02a (cited by lk-12c4df22-1bff-4966-a57b-d6326688b8d9)

```text
§ 2. Opslagplaatsen voor mengmest moeten voldoen aan volgende voor­waarden:
a) de opslagplaats moet zijn vervaardigd van kunststof, hout, metaal, beton of een evenwaardig materiaal of uit een combinatie van deze materialen. De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak.
b) de opslagplaats dient volledig te worden afgedekt. De afdekking moet bestaan uit, ofwel:
i) een betonnen, stalen of houten afdekking;
ii) een afdekking met vlakke of gegolfde platen van vezelce­ment of van kunststof;
iii) een drijvende afdekking;
iv) een afdekking uit kunststofzeilen;
De afdekking moet worden uitgevoerd overeenkomstig de bepalingen van bijlage 5.28, hoofdstuk 4, of enige andere code van goede praktijk, mits aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning. Voor de opslagplaatsen bestemd voor opslag van effluenten met een laag gehalte aan ammoniakale stikstof, zoals bepaald in het meststoffendecreet, afkomstig van mestbe- of mestverwerkingsinstallaties kan hiervan worden afgeweken in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
c) de opslagplaats moet zijn voorzien van een ontluchting met een voldoende grote diameter derwijze dat bij het verladen geen drukveranderingen in de opslagplaats kunnen ontstaan;
d) de constructie van een mengmestopslagplaats moet zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden vermeden; daartoe moeten de openingen voor het mengen van de mest en/of mangaten worden afge-dekt met een stevig deksel;
e) de opslagplaats mag niet voorzien zijn van overstorten noch afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een besterfput;
f) ter plaatse van de vul- en zuigleiding moet een mestdichte morsput van tenminste 125 l aanwezig zijn; leidingen en afsluiters die niet op vorstvrije diepte zijn aangelegd moeten tegen bevriezen zijn beschermd; in een vul- of aftapleiding die onder druk staat van de inhoud van de mestopslagplaats moeten tenminste twee afsluiters aanwezig zijn; de buitenste afsluiter moet met een veiligheidsslot kunnen worden afgesloten; in leidingen waarin hevelwerking kan optre-den, moeten afsluiters of ontluchtingsvoorzieningen zijn aangebracht;
g) voor mestopslag die bij een mestverwerkingsinstallatie hoort: De aanvoerdarm voor vloeibare mest vanuit de betreffende vrachtwagen beschikt over een vloeistofdichte snelkoppeling die past op de gesloten voorraadkelder of een gelijkwaardig alternatief. Ter hoogte van de koppelingen wordt ook in lekbakken voorzien die de mest alsnog kunnen opvangen. De vrachtwagen staat tijdens het lossen op een verharde vloer, voldoende dicht is zodat de bodem en het grond- en of oppervlaktewater niet verontreinigd kunnen worden. Alle run-off van deze verharding wordt opgevangen. Voor inrichtingen die voor 1 juli 2014 vergund zijn, gelden deze verplichtingen vanaf 1 juli 2017.
```

### flemish-vlarem-ii-1995 p-807547792634a26c2587b41d (context by lk-12c4df22-1bff-4966-a57b-d6326688b8d9)

```text
§ 3. In afwijking van de bepalingen van § 1 mag voor een periode vanaf de datum van inwerkingtreding van dit besluit en verstrijkend op 1 januari 2000 dierlijke mest worden opgeslagen in een open mestsilo of open foliebassin, mits deze opslagplaatsen voldoen aan de volgende voorwaarden:
1° de opslagplaats mag niet zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
2° de opslagplaats:
a) dient volledig te zijn gelegen in een agrarisch gebied;
3° de opslagplaats, dient daarenboven gelegen te zijn op een afstand van tenminste:
a) 1.000 m van een woongebied en 500 m van een bevaarbare waterloop of een onbevaarbare geklasseerde waterloop en van een groengebied wanneer het een inrichting als bedoeld in subrubriek 28.2.c.1 betreft;
b) 1.500 m van een woongebied en 500 m van een bevaarbare waterloop of een onbevaarbare geklasseerde waterloop en van een groengebied wanneer het een inrichting als bedoeld in subrubriek 28.2.c.2 betreft;
4° de oplagplaats mag niet voorzien zijn van overstorten noch afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een besterfput.
```

### flemish-vlarem-ii-1995 p-a76736d960b205d6fccc71ea (context by lk-12c4df22-1bff-4966-a57b-d6326688b8d9)

```text
§ 1. Opslagplaatsen voor andere vaste meststoffen voldoen aan al de volgende voorwaarden:
1° permanente opslagplaatsen voor andere vaste meststoffen zijn voorzien van een vloer die uitgevoerd is in verhard materiaal. De vloer is mestdicht. Als dat nodig is, wordt de mestdichtheid verzekerd door een mestbestendige afdichtingslaag. De opslagplaatsen zijn aan drie kanten omgeven door mestdichte wanden van voldoende hoogte die aan dezelfde eisen voldoen als de vloer. De vierde kant is zo aangelegd dat afspoeling van het drain- en regenwater uit die permanente opslagplaats niet mogelijk is;
2° de vloer is zo uitgevoerd dat uitloogwater en afvloeiwater worden opgevangen en verzameld in mestdichte, gesloten opslagruimten;
3° de opslagplaatsen worden zo geplaatst dat geurhinder voor de omgeving wordt voorkomen of beperkt tot de normale burenlast;
4° de opslagplaatsen voor andere vaste meststoffen en de bijbehorende opslagruimten zijn niet voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een verliesput.
```

### flemish-vlarem-ii-1995 p-b1a32f77de84946d0b901a41 (cited by lk-12c4df22-1bff-4966-a57b-d6326688b8d9)

```text
§ 2. Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden:
1° de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur, zodat de hinder voor het leefmilieu wordt voorkomen of beperkt tot de normale burenlast. Binnen een waterwingebied of beschermingszones type I, II of III mogen alleen opslagruimten met bodem en opstaande muren uit gewapend beton, overeenkomstig de huidige Belgische of Europese normen en voorschriften of mestsilo's, worden geëxploiteerd. Als andere materialen worden gebruikt, wordt de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond. Die studie wordt ter beschikking gehouden van de toezichthouder;
2° de opslagplaats wordt volledig afgedekt. De afdekking is op een van de volgende manieren uitgevoerd:
a) een betonnen, stalen of houten afdekking;
b) een afdekking met vlakke of gegolfde platen van vezelcement of van kunststof;
c) een drijvende afdekking;
d) een afdekking uit kunststofzeilen;
3° de opslagplaats is voorzien van een ontluchting met een voldoende grote diameter zodat bij het verladen geen drukveranderingen in de opslagplaats kunnen ontstaan;
4° de constructie van een opslagplaats voor andere vloeibare meststoffen is zo uitgevoerd dat risico's voor de bedienende personen en derden worden vermeden, waardoor de openingen voor het mengen van de andere meststof of mangaten worden afgedekt met een stevig deksel;
5° de opslagplaats is niet voorzien van overstorten, noch van afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een besterfput;
6° ter hoogte van de vul- en zuigleiding is een mestdichte morsput van ten minste 125 liter aanwezig. De leidingen en afsluiters die niet op vorstvrije diepte zijn aangelegd, zijn beschermd tegen bevriezen. In een vul- of aftapleiding die onder druk staat van de inhoud van de opslagplaats voor andere vloeibare meststoffen zijn ten minste twee afsluiters aanwezig. De buitenste afsluiter kan met een veiligheidsslot worden afgesloten. In de leidingen waarin hevelwerking kan optreden, zijn afsluiters of ontluchtingsvoorzieningen aangebracht;
7° voor de opslag van andere vloeibare meststoffen die bij een mestverwerkingsinstallatie horen, beschikt de aanvoerdarm voor andere vloeibare meststoffen vanuit de betreffende vrachtwagen over een vloeistofdichte snelkoppeling die past op de gesloten voorraadkelder of een gelijkwaardig alternatief. Ter hoogte van de koppelingen wordt in lekbakken voorzien die de andere vloeibare meststoffen alsnog kunnen opvangen. De vrachtwagen staat tijdens het lossen op een verharde vloer, die voldoende dicht is zodat de bodem en het grond- of oppervlaktewater niet verontreinigd kunnen worden. Alle run-off van die verharding wordt opgevangen.
De afdekking, vermeld in het eerste lid, 2°, wordt uitgevoerd conform bijlage 5.28, hoofdstuk 4, of een andere code van goede praktijk, als dat aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. Voor de opslagplaatsen die bestemd zijn voor de opslag van effluenten met een laag gehalte aan ammoniakale stikstof als vermeld in het Meststoffendecreet, afkomstig van mestbewerkings- of mestverwerkingsinstallaties, kan van die verplichting worden afgeweken in een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-0edc39d8a4e5a0572b2626ee (context by lk-12c4df22-1bff-4966-a57b-d6326688b8d9)

```text
§ 3. Exploitatie opslagplaatsen
De exploitant onderhoudt en controleert de mestopslagplaatsen regelmatig.
Bij definitieve buitengebruikstelling van een mestopslagplaats wordt die volledig leeggemaakt. Daarbij worden de nodige maatregelen getroffen voor explosiebeveiliging en om van bodem-, oppervlakte- en grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-2503894e3898e48b4f663c7d (context by lk-12c4df22-1bff-4966-a57b-d6326688b8d9)

```text
het beton dient nabehandeld te worden zoals voorgeschreven in hoofdstuk 10.6 van NBN B 15-001.
het beton moet drager zijn van het merk van overeenkomstigheid BENOR.
De aansluiting tussen de grondplaat en de opstaande muren is met een bepleistering op een aan beide delen vastgemaakt roestvrij versterkingsnet of een andere gelijkwaardige methode dichtgemaakt.
Binnen de beschermingszones mogen alleen mestkelders met bodem en opstaande muren uit gewapend beton overeenkomstig de hoger vermelde normen en voorschriften worden opgericht.
Een duurzame verbinding tussen de grondplaat en de opstaande muren wordt verwezenlijkt door een aangepaste wapening.
```

### flemish-vlarem-ii-1995 p-9c3e08af0a2cc7b4008aedf3 (cited by lk-12c4df22-1bff-4966-a57b-d6326688b8d9)

```text
§3. Afwerking
In geval van metselwerk wordt aan beide zijden een cementpleister aangebracht welke ofwel door zijn dikte en samenstelling een mestdichtheid verzekert ofwel voorzien wordt van een speciale afdichtingslaag. De afwerking moet bestand zijn tegen sulfaten en is in afgesloten bewaarplaatsen zuurbestendig.
In geval van metselwerk van kalkzandsteen met mortel van categorie M3 of met lijmmortel, wordt enkel aan de buitenzijde een cementpleister aangebracht welke ofwel door zijn dikte en samenstelling een waterdichtheid verzekert ofwel voorzien wordt van een speciale afdichtingslaag
In geval van stortbeton zal het al dan niet aanbrengen van een afdichtingslaag (2 tot 6 mm) afhangen van de aanwezigheid van zichtbare scheuren en hun risico van mestdoorlatendheid.
```

### flemish-vlarem-ii-1995 p-d2886907eabd4cafa052d4e6 (cited by lk-12c4df22-1bff-4966-a57b-d6326688b8d9)

```text
§4. Leidingen
Doorvoeringen van leidingen en voorzieningen voor behandeling van de meststoffen door de constructie moeten steeds zodanig zijn uitgevoerd dat:
geen lekken kunnen optreden;
doorgevoerde onderdelen steeds gemonteerd en gedemonteerd kunnen worden, tenzij deze onderdelen een verwachte levensduur hebben die tenminste gelijk is aan deze van de opslagplaats.
In geval van andere materialen en uitvoeringen dient de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond.
HOOFDSTUK II REGELS VAN GOED VAKMANSCHAP VOOR HET BOUWEN VAN MESTSILO'S
```

### flemish-vlarem-ii-1995 p-e7ab73393f9f0c9301736f07 (context by lk-12c4df22-1bff-4966-a57b-d6326688b8d9)

```text
§1. Levensduur
De constructie van een mestsilo of delen ervan moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste:
20 jaar voor betonnen, stalen of houten constructies;
10 jaar voor folieconstructies voor binnenafdichtingsfolies;
10 jaar voor overige constructies.
```

### flemish-vlarem-ii-1995 p-7b40982828d8ec64ad03fa23 (context by lk-15694e69-38aa-4299-8663-5f19ae70dda4)

```text
ART. 4.1.9.1.5. (vanaf )
De exploitant is gehouden het nodige te doen opdat de milieucoördinator zijn taak naar behoren kan vervullen. Hij stelt hem hulppersoneel, lokalen, materiaal en middelen ter beschikking voor zover vereist.
De milieucoördinator die een werknemer is van de exploitant, mag geen nadeel ondervinden van de taak die hij als milieucoördinator vervult. (ing. B.V.R. 26 juni 1996, art. 9, I: 3 juli 1996) ]
```

### flemish-vlarem-ii-1995 p-da61c8f00bf927f7bcbc6c11 (cited by lk-15694e69-38aa-4299-8663-5f19ae70dda4)

```text
ART. 4.4.1.2. (vanaf )
In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:
a) [de verbranding van turf, van bruinkool en van niet-rookloze kolenagglomeraten is verboden; (verv. B.V.R. 19 januari 1999, art. 43, I: 1 mei 1999) ]
b) het zwavelgehalte van vloeibare brandstoffen mag niet meer bedragen dan 1 % van het gewicht, ongeacht het type van de gebruikte vloeibare brandstof;
c) het gehalte aan vluchtige zwavel van vaste brandstoffen mag niet meer bedragen dan 1 % van het gewicht.
```

### flemish-vlarem-ii-1995 p-c462901c78f480a5c0c5d1bb (context by lk-15694e69-38aa-4299-8663-5f19ae70dda4)

```text
ART. 4.4.5.2. (vanaf )
Maatregelen bij smog
Gedurende de periodes van wegens ongunstige meteorologische omstandigheden tijdelijk verhoogde luchtverontreiniging dient de exploitant van een in artikel 4.4.5.1. bedoelde inrichting alle mogelijke maatregelen te treffen om de emissies van verontreinigende stoffen maximaal te beperken. Deze maatregelen zullen inzonderheid betrekking hebben op:
1° de tijdelijke beperking van produktieprocessen alsook van verbrandingsprocessen die aanleiding geven tot bedoelde emissies;
2° de tijdelijke overschakeling naar zwavelarme brandstof en zo mogelijk naar aardgas als brandstof;
3° de tijdelijke opschorting van uitstelbare luchtverontreinigende activiteiten;
4° het uitstellen van het opstarten van bepaalde processen wanneer dit met een extra emissie zou gepaard gaan.
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-15694e69-38aa-4299-8663-5f19ae70dda4)

```text
DEEL 3 TOEPASSINGSGEBIED VAN EN OVERGANGSBEPALINGEN VOOR DE MILIEUVOORWAARDEN VOOR INGEDEELDE IN-RICHTINGEN; HET OPLEGGEN VAN BIJZONDERE VER-GUNNINGSVOORWAARDEN
HOOFDSTUK 3.1. TOEPASSINGSGEBIED
3.1.1.
3.1.1. (23/02/2017 - ...)
HOOFDSTUK 3.2. OVERGANGSBEPALINGEN
Afdeling 3.2.1. Overgangsbepalingen voor bestaande inrichtingen
3.2.1.1.
3.2.1.1. (31/03/2012 - ...)
3.2.1.2.
3.2.1.2. (23/02/2017 - ...)
Afdeling 3.2.2. Veranderingen aan bestaande inrichtingen
3.2.2.1.
3.2.2.1. (31/03/2012 - ...)
3.2.2.2.
3.2.2.2. (23/02/2017 - ...)
[Afdeling 3.2.3. Overgangsbepalingen voor bestaande opslag van gevaarlijke producten en brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 60, I: 4 oktober 2014)]
3.2.3.1.
3.2.3.1. (04/10/2014 - ...)
3.2.3.2.
3.2.3.2. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-15694e69-38aa-4299-8663-5f19ae70dda4)

```text
3.2.3.3.
3.2.3.3. (05/09/2016 - ...)
3.2.3.4.
3.2.3.4. (04/10/2014 - ...)
[Afdeling 3.2.4. Overgangsbepalingen voor bestaande vaste baden, open zwemgelegenheden en zones voor waterrecreatie (ing. BVR 3 mei 2019, art. 9, I: 1 oktober 2019)]
3.2.4.1.
3.2.4.1. (01/10/2019 - ...)
3.2.4.2.
3.2.4.2. (01/10/2019 - ...)
[HOOFDSTUK 3.3. BIJZONDERE MILIEUVOORWAARDEN (verv. BVR 27 november 2015, art. 192, I: 23 februari 2017)]
3.3.0.1.
3.3.0.1. (23/02/2017 - ...)
3.3.0.2.
3.3.0.2. (03/11/2026 - ...)
3.3.0.3.
3.3.0.3. (03/11/2026 - ...)
DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN
HOOFDSTUK 4.1. ALGEMENE VOORSCHRIFTEN
4.1.0.1.
4.1.0.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-15694e69-38aa-4299-8663-5f19ae70dda4)

```text
Afdeling 4.1.1. Algemeen inplantingsvoorschrift voor inrichtingen van derde klasse.
4.1.1.1.
4.1.1.1. (... - ...)
Afdeling 4.1.2. Beste Beschikbare Technieken (BBT)
4.1.2.1.
4.1.2.1. (23/02/2017 - ...)
Afdeling 4.1.3. [Hygiëne en hinderbeheersing (verv. BVR7 juni 2013, art. 65, I: 20 september 2013)]
4.1.3.1.
4.1.3.1. (01/10/2019 - ...)
4.1.3.2.
4.1.3.2. (20/09/2013 - ...)
4.1.3.3.
4.1.3.3. (20/09/2013 - ...)
4.1.3.4.
4.1.3.4. (20/09/2013 - ...)
Afdeling 4.1.4. [Meet- en registratieverplichtingen]
4.1.4.1.
4.1.4.1. (23/02/2017 - ...)
4.1.4.2.
4.1.4.2. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cb76c6223931f657d2208031 (context by lk-15694e69-38aa-4299-8663-5f19ae70dda4)

```text
4.3.1.3.
4.3.1.3. (08/04/2025 - ...)
Afdeling 4.3.2. Indirecte lozing in grondwater van bedrijfsafvalwater dat stoffen van lijst II van bijlage 2B bevat
4.3.2.1.
4.3.2.1. (06/10/2024 - ...)
4.3.2.2.
4.3.2.2. (06/10/2024 - ...)
4.3.2.3.
4.3.2.3. (06/10/2024 - ...)
Afdeling 4.3.3. Indirecte lozing in grondwater van huishoudelijk afvalwater
4.3.3.1.
4.3.3.1. (08/04/2025 - ...)
Afdeling 4.3.4 Metingen en controle
Subafdeling 4.3.4.1 Beoordeling van de meetresultaten bij controle door de toezichthoudende overheid
4.3.4.1.1.
4.3.4.1.1. (06/10/2024 - ...)
HOOFDSTUK 4.4. BEHEERSING VAN LUCHTVERONTREINIGING
Afdeling 4.4.1. Algemene bepalingen
4.4.1.1.
4.4.1.1. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-ce52cfd9497f351fdaef3518 (cited by lk-15694e69-38aa-4299-8663-5f19ae70dda4)

```text
4.4.1.2.
4.4.1.2. (... - ...)
Afdeling 4.4.2. Algemene installatievoorschriften
BBT
4.4.2.1.
4.4.2.1. (04/10/2014 - ...)
Evacuatie afvalgassen
4.4.2.2.
4.4.2.2. (23/02/2017 - ...)
Minimumhoogte schoorstenen of geleide kanalen
4.4.2.3.
4.4.2.3. (23/02/2017 - ...)
Mededelingsplicht
4.4.2.4.
4.4.2.4. (04/10/2014 - ...)
Overgangsregeling voor bestaande installaties
4.4.2.5.
4.4.2.5. (04/10/2014 - ...)
Afdeling 4.4.3. [Emissiegrenswaarden (verv. BVR 16 mei 2014, art. 84, I: 6 oktober 2014)]
4.4.3.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-081202e24445298f0ca0ddb3 (context by lk-15694e69-38aa-4299-8663-5f19ae70dda4)

```text
4.4.3.1. (23/02/2017 - ...)
4.4.3.2.
4.4.3.2. (23/02/2017 - ...)
4.4.3.3.
4.4.3.3. (12/12/2026 - ...)
Afdeling 4.4.4. Meetstrategie en toetsing meetwaarden
4.4.4.1.
4.4.4.1. (01/10/2019 - ...)
4.4.4.2.
4.4.4.2. (01/10/2019 - ...)
4.4.4.3.
4.4.4.3. (03/09/2022 - ...)
4.4.4.4.
4.4.4.4. (01/10/2019 - ...)
4.4.4.5.
4.4.4.5. (23/02/2017 - ...)
Afdeling 4.4.5. Wintersmogperiodes
4.4.5.1.
4.4.5.1. (04/10/2014 - ...)
4.4.5.2.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4eedb8a127291e7d94c33c59 (context by lk-15694e69-38aa-4299-8663-5f19ae70dda4)

```text
-"overslaginstallatie": het geheel van leidingen, pompen, laadarmen, tellers en injectiesystemen op een terminal of in een verdeelinstallatie - met uitzondering van de ermee verbonden opslaginstallatie(s) - waardoor benzine in mobiele tanks kan worden geladen en overgeslagen; overslaginstallaties voor tankwagens omvatten één of meer laadportalen;
- "laadportaal": een constructie op een terminal waarmee te allen tijde benzine in een tankwagen kan worden geladen;
- "terminal": een geheel van voorzieningen omvattende opslaginstallaties, overslaginstallaties en alle toebehoren, die voor de opslag en het laden of overslaan van benzine in tankwagens, tankwagons of schepen wordt gebruikt;
- "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie waarvan de exploitatie op 1 augustus 1995 is vergund of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op deze datum in behandeling was;
- "nieuwe opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie die niet beantwoordt aan de criteria van een "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie";
- "doorzet": de in de vermelde referentiejaren gemeten grootste totale jaarlijkse hoeveelheid benzine die vanuit of via de opslag- of overslaginstallatie van een terminal of van een verdeelinstallatie wordt overgeslagen in mobiele tanks;
- "dampterugwinningseenheid": een installatie voor de terugwinning van benzine uit damp, met inbegrip van eventuele buffertanksystemen van een terminal;
- "streefreferentiewaarde": het richtsnoer dat is vastgesteld voor de algemene beoordeling van de overeenstemming met de technische voorschriften in de bijlagen en dat niet bedoeld is als een grenswaarde waaraan de prestaties van afzonderlijke installaties, terminals en verdeelinstallaties voor benzine zullen worden afgemeten;
- "voorlopige dampopslag": de voorlopige dampopslag in een houder met vast dak op een terminal voor latere overbrenging naar en terugwinning op een andere terminal; de overbrenging van damp van de ene naar de andere opslaginstallatie op een terminal wordt niet beschouwd als voorlopige dampopslag zoals in dit besluit gedefinieerd;
-"fase II-benzinedampterugwinningssysteem" : apparatuur die bestemd is om benzinedamp die uit de brandstoftank van een motorvoertuig ontsnapt tijdens het tanken in een benzinestation, terug te winnen, en waarmee die benzinedamp naar een opslagtank bij het benzinestation wordt gevoerd of weer naar de benzinepomp om te worden verkocht;
- onafhankelijk opslagdepot : inrichting waar enkel opslagtanks gebruikt worden voor de tijdelijke opslag van gevaarlijke producten in opdracht van derden, die noch het product, noch de grondstof zijn van of voor een procesinstallatie van dezelfde exploitant;
- "benzinestation" : een installatie waar brandstoftanks van motorvoertuigen met benzine uit vaste opslagtanks worden gevuld;
- "bestaand benzinestation" : een benzinestation waarvoor de eerste omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend vóór 1 januari 2012;
- "nieuw benzinestation" : een benzinestation waarvoor de eerst omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend op of na 1 januari 2012;
- "uitgebreid gerenoveerd benzinestation" : een benzinestation waarvan de infrastructuur, namelijk de tanks en de leidingen, sterk wordt gewijzigd of vernieuwd;
- "benzinedampafvangrendement" : de hoeveelheid benzinedamp die door het fase II-benzinedampterugwinningssysteem is afgevangen, vergeleken met de hoeveelheid benzinedamp die in de atmosfeer zou zijn uitgestoten zonder een dergelijk systeem, uitgedrukt als percentage;
- "damp-benzineverhouding" : de verhouding tussen het volume bij atmosferische druk van benzinedamp die door een fase II-benzinedampterugwinningssysteem loopt en het volume van de geleverde benzine;
- "automatisch bewakingssysteem" : een bewakingssysteem dat storingen in het juiste functioneren van het fase II-benzinedampterugwinningssysteem en in het automatische bewakingssysteem zelf automatisch opspoort, dat storingen aan de benzinestationhouder meldt en dat de benzinetoevoer naar de defecte pomp automatisch stopt als de storing niet binnen de zeven kalenderdagen is verholpen;
- "debiet" : de totale jaarlijkse hoeveelheid benzine die uit mobiele tanks aan een benzinestation wordt geleverd;
DEFINITIES LICHTHINDER (Hoofdstukken 4.6. en 6.3.)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4bf4b06b5480e65b89710d1e (cited by lk-15694e69-38aa-4299-8663-5f19ae70dda4)

```text
- "lichthinder": hinder tengevolge van kunstlicht;
- "klemtoonverlichting": verlichting, bedoeld om de aandacht te trekken of om het verlichte onderwerp te accentueren;
- "lichtreclame": door middel van lichtgevende boodschappen de aandacht vestigen op een produkt, een merknaam of de naam van een inrichting.
DEFINITIES LUCHTVERONTREINIGING (deel 2, 3, 4, 5 en 6)
ALGEMENE DEFINITIES LUCHTVERONTREINIGING
1° bepalingsdrempel: het/de kleinste met een bepaalde werkwijze in een monster kwantitatief bepaalbare gehalte of concentratie van een gegeven stof die nog van nul kan worden onderscheiden;
2° beschermingszone: een geografisch afgebakende zone die vanuit milieu-oogpunt bijzonder moet worden beschermd, namelijk:
a) de natuurgebieden met wetenschappelijke waarde of natuurreservaten, vermeld in artikel 13 van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen;
b) de bosreservaten, vermeld in het Bosdecreet van 13 juni 1990;
c) de natuurreservaten en natuurparken, vermeld in de wet van 12 juli 1973 op het natuurbehoud;
3° daggemiddelde: het gemiddelde over een periode van 24 uur op basis van geldige uur- of halfuurgemiddelden uit continue metingen;
4° diffuse emissie: niet-geleide emissie naar de lucht. Diffuse emissies kunnen afkomstig zijn van puntbronnen of oppervlaktebronnen en omvatten fugitieve en niet-fugitieve emissies;
5° emissie: het vrijkomen van verontreinigende stoffen in de atmosfeer uit een geleide of een diffuse bron;
6° fugitieve emissie: niet-geleide emissies naar de lucht als gevolg van verminderde dichtheid van apparatuur die is ontworpen of gemonteerd om dicht te zijn;
7° geleide emissie: een emissie afkomstig van een schoorsteen waarvoor bepaalde fysische kenmerken bestaan (ligging, afmetingen) en waarvan het debiet kan worden bepaald;
8° jaargemiddelde: het voortschrijdend gemiddelde van alle geldige uur- of halfuurgemiddelden in geval van continue meting, of het voortschrijdend gemiddelde van alle meetwaarden gedurende de referentieperiode in geval van periodieke metingen die worden verkregen gedurende een jaar;
9° maandgemiddelde: het gemiddelde van alle geldige uur- of halfuurgemiddelden in geval van continue meting, of het gemiddelde van alle meetwaarden gedurende de referentieperiode in geval van periodieke metingen die worden verkregen gedurende een maand;
10° meetwaarde: een zo nauwkeurig mogelijke benadering van de werkelijke gemiddelde concentratie of massa van een verontreinigende stof over een volledige referentieperiode;
11° niet-fugitieve emissie: andere diffuse emissie dan fugitieve emissie. Een niet-fugitieve emissie kan bijvoorbeeld voortvloeien uit atmosferische ventilatieopeningen, bulkopslag, laad- en lossystemen, vaten en tanks, open goten, bemonsteringssystemen, tankontluchting, afval, riolering en afvalwaterzuiveringsinstallaties;
12° Nm³: normaal kubieke meter, of het volume gas, dat is herleid tot de genormaliseerde temperatuur (273,15°K) en druk (101,3 kPa), na aftrek van het waterdampgehalte, tenzij anders vermeld;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-13f7484cf3f6215e8987e104 (cited by lk-15694e69-38aa-4299-8663-5f19ae70dda4)

```text
13° normale bedrijfsomstandigheden: bedrijfsomstandigheden buiten de opstart- of stillegprocedures, tenzij anders vermeld;
14° referentiemeetmethode: de methode die voor de bepaling van een bepaalde parameter toegepast moet worden. De methode wordt beschreven in het compendium voor analyse van lucht (LUC), tenzij anders vermeld. Het compendium is een bundel met methoden om monsters te nemen en metingen en analyses uit te voeren, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die het referentielaboratorium van het Vlaamse Gewest gevalideerd heeft in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het LUC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad;
15° referentieperiode: tenzij het anders is vermeld, één uur of negentig minuten, behalve voor metingen bij discontinue productieactiviteiten, ook wel batchprocedés genoemd, waarvoor als referentieperiode de tijdsduur van de batch met een maximum van vier uur geldt;
16° schoorsteen: een structuur met een of meer afgaskanalen voor de afvoer van afgassen met het oog op de uitstoot ervan in de lucht;
17° sfeerverwarmer: vrijstaande of ingebouwde installatie waarvan de brandstof vast is en die bedoeld is om buitenshuis te verwarmen;
18° speciale beschermingszone: de volgende zones waarin de te verwachten toename van de verontreiniging ten gevolge van stedelijke en industriële ontwikkelingen moet worden beperkt of voorkomen:
a) zone Antwerpen: de gemeenten Antwerpen, Edegem, Mortsel, Schoten, Wijnegem, Wommelgem en de deelgemeenten Zwijndrecht en Burcht;
b) zone Gent: de gemeenten Destelbergen, Evergem en Gent;
c) zone Brussel-rand: de gemeenten Drogenbos, Kraainem, Machelen, Vilvoorde, Wezembeek-Oppem en Zaventem;
19° vluchtige organische stof (VOS): een organische verbinding en de fractie creosoot die bij 293,15 K een dampspanning van 0,01 kPa of meer of onder de specifieke gebruiksomstandigheden een vergelijkbare vluchtigheid heeft;
20° waarnemingsdrempel: het laagste gehalte of de laagste concentratie voor de parameter in kwestie die kan worden waargenomen.
DEFINITIES LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)
1° agglomeratie: een verstedelijkte zone met een bevolking van meer dan 250.000 inwoners of, in geval van een bevolking van 250.000 inwoners of minder, met een door de Vlaamse Milieumaatschappij vast te stellen bevolkingsdichtheid per km²;
2° alarmdrempel: een niveau waarboven een kortstondige blootstelling risico’s inhoudt voor de gezondheid van de bevolking als geheel;
3° antropogene emissie: emissie in de atmosfeer van verontreinigende stoffen door menselijke activiteiten;
4° AOT40: het gesommeerde verschil, uitgedrukt in (μg/m³).uur, tussen de uurconcentraties boven 80 μg/m³ (= 40 deeltjes per miljard) en 80 μg/m³ over een bepaalde periode. Alleen de uurwaarden worden gebruikt die elke dag tussen 8 en 20 uur Midden-Europese tijd worden gemeten;
5° arseen, cadmium, lood, nikkel en benzo(a)pyreen: het totale gehalte aan die elementen en verbindingen in de PM10-fractie;
6° beoordeling: een methode die wordt gebruikt om een niveau te meten, te berekenen, te voorspellen of te ramen;
7° beoordelingsdrempel: het niveau dat bepaalt welk beoordelingsregime moet worden gebruikt voor de beoordeling van de luchtkwaliteit;
8° bijdragen van natuurlijke bronnen: emissies van verontreinigende stoffen die niet direct of indirect zijn veroorzaakt door menselijke activiteiten, met inbegrip van natuurverschijnselen, zoals vulkanische uitbarstingen, seismische activiteiten, geothermische activiteiten, bosbranden, stormen, zeezout als gevolg van verstuivend zeewater of de atmosferische opwerveling of verplaatsing van natuurlijke deeltjes uit droge regio’s;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-cd775e2d40ac5f12f7873719 (context by lk-15694e69-38aa-4299-8663-5f19ae70dda4)

```text
9° concentratiedoelstelling voor gemiddelde blootstelling: een niveau van de gemiddelde-blootstellingsindex dat moet worden bereikt met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen;
10° gemiddelde-blootstellingsindex (GBI): een gemiddeld niveau dat wordt bepaald op basis van metingen op stedelijkeachtergrondlocaties, verspreid over de territoriale eenheid voor gemiddelde blootstelling, of, als die territoriale eenheid geen stedelijk gebied omvat, op ruraleachtergrondlocaties, en dat de blootstelling van de bevolking weergeeft en wordt gebruikt om te controleren of aan de verplichting om de gemiddelde blootstelling te verminderen en aan de concentratiedoelstelling voor de gemiddelde blootstelling voor die territoriale eenheid is voldaan;
11° grenswaarde: een niveau dat op basis van wetenschappelijke kennis wordt vastgesteld met als doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen, en dat binnen een bepaalde termijn moet worden bereikt en, als het eenmaal is bereikt, niet meer mag worden overschreden;
12° immissieniveau of immissieconcentratie: de concentratie van een bepaalde stof in de omgevingslucht op een bepaalde plaats, als resultante van verschillende bronnen, inclusief natuurlijke en meteorologische verspreidingskarakteristieken;
13° inadembaar stof: de inadembare fractie van stof, namelijk de deeltjes die tot in de alveolen van de longen doordringen. Die fractie wordt gedefinieerd als de cumulatieve lognormale verdeling met een aerodynamische mediane diameter van 4,25 μm en een geometrische standaardafwijking van 1,5;
14° indicatieve metingen: metingen die hetzij met regelmatige tussenpozen gedurende een kalenderjaar, hetzij door middel van aselecte bemonstering worden gedaan om de niveaus vast te stellen overeenkomstig gegevenskwaliteitsdoelstellingen die minder strikt zijn
dan die waaraan vaste metingen moeten voldoen;
15° informatiedrempel: een niveau waarboven kortstondige blootstelling een gezondheidsrisico inhoudt voor bijzonder gevoelige bevolkingsgroepen en kwetsbare groepen en waarbij een onmiddellijke en toereikende informatievoorziening noodzakelijk is;
16° internationale zeevaart: reizen over zee en in de kustwateren door vaartuigen van alle vlaggen, uitgezonderd vissersvaartuigen, die vertrekken van het grondgebied van het ene land en aankomen op het grondgebied van een ander land;
17° kritiek niveau: een niveau waarboven directe ongunstige gevolgen kunnen optreden voor sommige receptoren, zoals bomen, andere planten of natuurlijke ecosystemen, maar niet voor de mens;
18° landings- en startcyclus: de cyclus die het taxiën na landing en voor vertrek, starten, opstijgen, aanvliegen en landen en alle andere manoeuvres van het vliegtuig die plaatsvinden onder een hoogte van
3000 voet, omvat;
19° langetermijndoelstelling: een niveau dat op lange termijn moet worden bereikt, behalve als dat door proportionele maatregelen niet kan worden bereikt, met het doel de gezondheid van de mens en het milieu een doeltreffende bescherming te bieden;
20° LRTAP-verdrag: het verdrag betreffende grensoverschrijdende luchtverontreiniging over lange afstand, gedaan te Genève op 13 november 1979;
21° lucht: de buitenlucht in de troposfeer, met uitsluiting van plaatsen als gedefinieerd in artikel III.1-1.2, eerste lid van de Codex over het welzijn op het werk van 28 april 2017, waarop bepalingen over gezondheid en veiligheid op de arbeidsplaats van toepassing zijn en waartoe leden van het publiek gewoonlijk geen toegang hebben;
22° luchtverontreinigingshotspots: locaties binnen een zone met de hoogste concentraties waaraan de bevolking waarschijnlijk direct of indirect wordt blootgesteld gedurende een periode die significant is in verhouding tot de middelingstijd van de grenswaarden of de streefwaarden, ook als het verontreinigingsniveau sterk wordt beïnvloed door de emissies uit bronnen van zware verontreiniging, zoals nabijgelegen drukke en overbelaste wegen, één industriële bron of een industriegebied met veel bronnen, havens, luchthavens, intensieve verwarming van woningen, of een combinatie daarvan;
23° modelleringstoepassing: toepassing van een modelleringssysteem, opgevat als een keten van modellen en submodellen, met inbegrip van alle noodzakelijke inputgegevens, en de eventuele naverwerking;
24° monitoringsupersite: een meetstation op een stedelijkeachtergrondlocatie of ruraleachtergrondlocatie dat meerdere bemonsteringspunten combineert om langetermijngegevens over verschillende verontreinigende stoffen te verzamelen;
25° niveau: de concentratie van een verontreinigende stof in de lucht of de depositie daarvan op oppervlakken binnen een bepaalde tijd;
26° objectieve raming: informatie over het concentratie- of depositieniveau van een specifieke verontreinigende stof die door een analyse van deskundigen is verkregen en die het gebruik van statistische instrumenten kan omvatten;
```

### flemish-vlarem-ii-1995 p-70b52d584cba3c1f34e5f66e (context by lk-17560c7f-4fc1-424d-91f1-18edac7b3f0b)

```text
ART. 5.16.4.4.5. (vanaf 2019-10-01)
Elektrische installatie
Onverminderd de bepalingen van artikel 5.16.1.2. zijn de volgende bepalingen van toepassing op de elektrische installatie in de inrichting:
1° het aantal elektrische apparaten in de zone van open vuurverbod moet beperkt zijn tot het strikte minimum; de beschermingsgraad van het elektrisch materieel is ten minste I.P. 44 volgens het A.R.E.I.; dit voorschrift is echter niet van toepassing op het materieel voor ontploffingsgevaarlijke ruimten;
2° de elektrische installatie moet met laagspanning gevoed worden;
3° een algemene alpolige schakelaar, steeds bereikbaar en buiten de open vuurverbodzone geplaatst, moet toelaten de elektrische installatie volledig van de verdeelzuil af te zonderen met uitzondering van een intrinsiek veilig circuit 12 of 24 volt, gebruikt voor sturingen;
4° stroomaansluitingen en looplampen mogen noch geplaatst, noch gebruikt worden op de vulplaats;
5° de elektrische uitrusting van de verdeelzuil is uitgevoerd volgens een van de beschermingswijzen vermeld in artikel artikels 106 en 107 van het Algemeen Reglement op de elektrische installaties (A.R.E.I.); het gedeelte van de verdeelzuil dat het telwerk bevat mag nochtans uitgevoerd zijn met gewoon materieel met een beschermingsgraad van tenminste I.P. 44 wanneer bedoeld gedeelte hermetisch gescheiden is van het onderste gedeelte van de zuil waar de toevoer- en tankleidingen van de brandstof zijn ondergebracht;
6° alle metalen delen van de installatie alsook de massa's van het elektrisch materieel ander dan van klasse II, zijn geaard volgens de voorwaarden voorzien in het A.R.E.I.;
7° tijdens de vulling moet een antistatische verbinding tot stand gebracht worden tussen de verdeelzuil en het motorvoertuig.
```

### flemish-vlarem-ii-1995 p-91bc893f83584fa577bba9d1 (cited by lk-17560c7f-4fc1-424d-91f1-18edac7b3f0b)

```text
ART. 5.16.4.4.7. (vanaf 2019-10-01)
Vuloperaties
```

### flemish-vlarem-ii-1995 p-64ef32f62e7ec7914f0fd324 (context by lk-17560c7f-4fc1-424d-91f1-18edac7b3f0b)

```text
§ 1. Het is verboden de LPG-tank te vullen van een motorvoertuig ingeschreven in België, zo de montage van de LPG-installatie van dit motorvoertuig niet voldoet aan de voorschriften van het koninklijk besluit van 9 mei 2001 betreffende het gebruik van vloeibaar gemaakte petroleumgassen (LPG) voor de aandrijving van motorvoertuigen. Voor de naleving van deze bepalingen, kan de exploitant of zijn aangestelde vragen hem het bij het motorvoertuig horende getuigschrift, bedoeld in artikel 10 van voormeld koninklijk besluit, voor te leggen.
In het geval van bevoorradingsstations met selfservice moet dit verbod, duidelijk zichtbaar uitgehangen worden op het niveau van de verdeelzuil.
```

### flemish-vlarem-ii-1995 p-6a3bd49f96fdb3952fc362ab (context by lk-17560c7f-4fc1-424d-91f1-18edac7b3f0b)

```text
§ 4. De nodige maatregelen worden getroffen opdat de motorvoertuigen niet kunnen bevoorraad worden bij afwezigheid van de exploitant van het bevoorradingsstation of zijn aangestelde.
Wanneer het bevoorradingsstation niet in dienst is, moet de schakelaar waarvan sprake onder artikel 5.16.4.4.5., 3° zich in de stand "open" bevinden.
```

### flemish-vlarem-ii-1995 p-2b117a3c631a218be58e4879 (cited by lk-17560c7f-4fc1-424d-91f1-18edac7b3f0b)

```text
§5. Bij lpg-stations met selfservice mag de verdeelzuil alleen vanuit de controlecabine in dienst gesteld worden. Bij niet publiek toegankelijke bevoorradingsstations mag de verdeelzuil alleen in dienst gesteld worden door de exploitant of zijn aangestelde.
Het gebruik van de verdeelzuil in een lpg-station wordt automatisch in de controlecabine gemeld, en moet van daaruit op elk ogenblik onderbroken kunnen worden door de gestuurde afsluiter te sluiten, vermeld in artikel 5.16.4.4.4, § 10, 1°. Bij niet publiek toegankelijke bevoorradingsstations moet de verdeelzuil op elk ogenblik onderbroken kunnen worden door de gestuurde afsluiter te sluiten, vermeld in artikel 5.16.4.4.4, § 10, 1°.
Als er zich benzine- of dieselpompen bevinden op minder dan drie meter van de lpg-verdeelzuil van een lpg-station, moet hun werking ook onderbroken kunnen worden vanuit de controlecabine. Voor niet publiek toegankelijke bevoorradingsstations moet de werking van benzine- of dieselpompen die zich op minder dan drie meter van de lpg-verdeelzuil bevinden, vanop een veilige afstand onderbroken kunnen worden.
```

### flemish-vlarem-ii-1995 p-ca42a605987291f637c72337 (context by lk-17560c7f-4fc1-424d-91f1-18edac7b3f0b)

```text
§6. Bij lpg-stations met selfservice worden duidelijke instructies, met verklarende tekeningen, goed zichtbaar voor de verbruiker, aan de verdeelzuil en ook in de controlecabine opgehangen. Bij niet publiek toegankelijke bevoorradingsstations is die verplichting alleen van toepassing op de verdeelzuil.
```

### flemish-vlarem-ii-1995 p-7aa8ed764fc42c9522e1b621 (context by lk-17560c7f-4fc1-424d-91f1-18edac7b3f0b)

```text
§ 11. Minstens de vloeistofafname van de opslag­tanks dient voorzien te zijn van op afstand gestuurde afslui­ters.
```

### flemish-vlarem-ii-1995 p-856abbf196f87981d9073c1f (cited by lk-17560c7f-4fc1-424d-91f1-18edac7b3f0b)

```text
ART. 5.16.4.4.0. (vanaf 2019-10-01)
Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:
1° de exploitant houdt de installatie in goede staat;
2° op ten minste één meter afstand van de houder wordt een hekwerk uit metaaldraadvlechtwerk met een minimumhoogte van twee meter aangebracht; het is verboden binnen die omheining motorvoertuigen binnen te laten;
3° als de houder definitief buiten dienst gesteld wordt, is de exploitant verplicht de houder te verwijderen, of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft en er voor te zorgen dat de stabiliteit van de houder gewaarborgd blijft;
4° lpg-stations die na 1 juli 2014 vergund zijn, voldoen wat de bouw van het station betreft onmiddellijk aan de voorwaarden, vermeld in bijlage 5.16.6.2;
5° de lpg-stations die voor 1 juli 2014 vergund zijn, voldoen aan de voorwaarden vermeld in bijlage 5.16.6.2, tegen uiterlijk 1 januari 2019;
6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling.
```

### flemish-vlarem-ii-1995 p-efef336957444a5005b069c4 (context by lk-17560c7f-4fc1-424d-91f1-18edac7b3f0b)

```text
ART. 5.16.4.4.2. (vanaf 2019-10-01)
Vulplaats
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (cited by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-ba11f56aec238238b457aeb8 (context by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c)

```text
ART. 5.16.4.3.1. (vanaf )
Vulpost
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-b69f0973f014722afc544290 (context by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c)

```text
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
16.1 | 1° gasraffinaderijen | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 3
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | | B | M2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 3
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 2
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | | | | | | 1 | | A | P
16.2. | Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
16.2. | 1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | | | | | | 3
16.2. | 2° andere gassen dan vermeld in punt 1° en punt 3° | | | | | | 2
16.2. | 3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | | | | | | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
16.3. | 1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | | | | | | 1
16.3. | 2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (cited by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (context by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-1995 p-a18d37738d655e332f8a2a0e (context by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c)

```text
§2. Een duidelijk zichtbaar bericht verbiedt de toegang tot de opslagplaats aan de personen die vreemd zijn aan de inrichting en aan diegenen die er niet door hun beroepsbezigheden geroepen zijn.
```

### flemish-vlarem-ii-1995 p-2baa2427b24a0171c9ae06fb (cited by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c)

```text
ART. 5.17.3.2.11. (vanaf 2015-06-01)
Verplaatsbare recipiënten<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting.
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (context by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5c0d9e370c39e0b3a60adb8a (context by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c)

```text
5.16.2.1.2.
5.16.2.1.2. (04/10/2014 - ...)
[Subafdeling 5.16.2.2. Productie van biogas door vergisting (ing. BVR 16 mei 2014, art. 206, I: 4 oktober 2014)]
5.16.2.2.1.
5.16.2.2.1. (04/10/2014 - ...)
5.16.2.2.2.
5.16.2.2.2. (23/02/2017 - ...)
5.16.2.2.3.
5.16.2.2.3. (04/10/2014 - ...)
5.16.2.2.4.
5.16.2.2.4. (04/10/2014 - ...)
5.16.2.2.5.
5.16.2.2.5. (23/02/2017 - ...)
5.16.2.2.6.
5.16.2.2.6. (23/02/2017 - ...)
5.16.2.2.7.
5.16.2.2.7. (15/10/2020 - ...)
Afdeling 5.16.3. Installaties voor het fysisch behandelen van gassen
5.16.3.1.
5.16.3.1. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9250e64cd084b951f8e0775 (cited by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c)

```text
5.16.3.2.
5.16.3.2. (05/09/2016 - ...)
5.16.3.3.
5.16.3.3. (01/01/2026 - ...)
5.16.3.4.
5.16.3.4. (26/11/2022 - ...)
Afdeling 5.16.4. [Niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg(verv. BVR 16 mei 2014, art. 210, I: 4 oktober 2014)]
Subafdeling 5.16.4.1. Algemene bepalingen
5.16.4.1.1.
5.16.4.1.1. (... - ...)
5.16.4.1.2.
5.16.4.1.2. (31/03/2012 - ...)
5.16.4.1.3.
5.16.4.1.3. (23/02/2017 - ...)
Subafdeling 5.16.4.2. Verplaatsbare recipiënten
5.16.4.2.1.
5.16.4.2.1. (... - ...)
5.16.4.2.2.
5.16.4.2.2. (01/06/2015 - ...)
Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-12b7640fec58a742f7080d15 (context by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c)

```text
5.16.4.3.1.
5.16.4.3.1. (... - ...)
5.16.4.3.2.
5.16.4.3.2. (... - ...)
5.16.4.3.3.
5.16.4.3.3. (... - ...)
5.16.4.3.4.
5.16.4.3.4. (... - ...)
5.16.4.3.5.
5.16.4.3.5. (01/10/2019 - ...)
5.16.4.3.6.
5.16.4.3.6. (04/10/2014 - ...)
5.16.4.3.7.
5.16.4.3.7. (... - ...)
[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]
5.16.4.4.0.
5.16.4.4.0. (01/10/2019 - ...)
5.16.4.4.1.
5.16.4.4.1. (04/10/2014 - ...)
5.16.4.4.2.
```

### flemish-vlarem-ii-1995 p-17031be3c8fba332794300aa (context by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
1° | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
| a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | 3
| b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 2 | W | N
2° | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m³/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 2 | W | N
| 3° | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | 1 | W | N
| 4° | met een diepte van 500 m of meer ten opzichte van het maaiveld. | 1 | W, N | N
53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | 1 | W | N
53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan
1° | het totaal opgepompte debiet kleiner is dan of gelijk is aan 5000 m³ per jaar en
a) alle putten een diepte hebben die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | 3
b) minimaal één put een diepte heeft die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | 2 | T, W | N
| c) het grondwater uitsluitend met een hand-, voet- of neuspomp wordt gewonnen, en die gelegen zijn binnen beschermingszone type III | 3
2° | het totaal opgepompte debiet groter is dan 5000 m³ per jaar en kleiner is dan of gelijk is aan 30.000 m³ per jaar | 2 | T, W | N
3° | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | 1 | T, W | N
53.9. | [...]
53.10. | ...
53.11. | werken voor het onttrekken van grondwater: Er kan overlapping zijn met een of meer subrubrieken van rubriek 53.
1° | onttrekken van grondwater, met inbegrip van het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m³ per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° | 1 | W | N
2° | onttrekken van grondwater met een debiet van 1000 m3 per dag of meer als de activiteit gelegen is in of een aanzienlijke invloed kan hebben op een gebied, zoals aangeduid ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen ter bescherming van de kustduinen, of als de activiteit een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone kan veroorzaken | 1 | W | N
53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:
```

### flemish-vlarem-ii-1995 p-f522ea02bfad44a43dd99d94 (cited by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
1° | het totale netto opgepompte debiet kleiner is dan of gelijk is aan 30.000 m³ per jaar | 2 | W | N
2° | het totale netto opgepompte debiet groter is dan 30.000 m³ per jaar | 1 | W | N
54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
het kunstmatig aanvullen van grondwater Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone.
| a) met een debiet van minder dan 2500 m³ per dag, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 2 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N
| b) met een debiet van 2500 m³ per dag of meer, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 1 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N
55. | Boringen
55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd.
1° | tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; | 3
2° | dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | 2 | W | N
55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | 1 | W,N | N
55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | 1 | W,N | N
56. | Stuwen en overbrenging van water
56.1. | andere overbrenging van water dan de overbrenging van via leidingen aangevoerd drinkwater
```

### flemish-vlarem-ii-1995 p-e50cdda28c7dbd3483c85b83 (context by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
1° | projecten voor de overbrenging van water tussen de stroomgebieden als die overbrenging tot doel heeft eventuele waterschaarste te voorkomen en de hoeveelheid overgebracht water 75 miljoen m³ of meer per jaar bedraagt | 1 | W | B | M2
2° | in alle andere gevallen, projecten voor de overbrenging van water tussen stroomgebieden als het meerjarige gemiddelde jaardebiet van het bekken waaraan het water wordt onttrokken, meer bedraagt dan 2000 miljoen m3 en de hoeveelheid overgebracht water 5% van dat debiet overschrijdt | 1 | W | B | M2
56.2. | stuwdammen en andere inrichtingen voor het stuwen of permanent of voor lange termijn opslaan van water
1° | als een nieuwe of extra hoeveelheid water:
a) van 1 tot en met 10 miljoen m³ wordt gestuwd of opgeslagen | 2 | W | N
b) van meer dan 10 miljoen m³ wordt gestuwd of opgeslagen | 1 | W | B | M2
2° | met een oppervlakte van 15 ha of meer of met een nuttige inhoud van 1 miljoen m³ of meer | 1 | W | B | M2
Art. Rubriek 57 tot 63. (vanaf 2026-11-03)
57. | Vliegvelden
57.1. | terreinen voor vliegvelden met een start- en landingsbaan: Voor de toepassing van deze rubriek wordt onder vliegvelden verstaan de vliegvelden die beantwoorden aan de definitie van het verdrag van Chicago van 1944 tot oprichting van de internationale burgerluchtvaartorganisatie (bijlage 14 begrip “aerodrome”)
1° | van minder dan 800 meter | 2 | G | | | A
2° | van ten minste 800 meter | 1 | G | B | M2 | A
57.2. | terreinen voor opstijg- of landingsplaats voor uitsluitend ultralichte motorluchtvaartuigen (ULM's), zoals gedefinieerd in het koninklijk besluit van 25 mei 1999 tot vaststelling der bijzondere voorwaarden opgelegd voor de toelating tot het luchtverkeer van ULM's | 2 | G
57.3. | terreinen voor opstijg- of landingsplaats voor uitsluitend zweefluchtvaartuigen zonder motor | 3
57.4. | helihavens Voor de toepassing van deze rubriek wordt onder helihavens verstaan terreinen of plaatsen op constructies die niet alleen occasioneel gebruikt worden voor de aankomst, het vertrek en de verplaatsing van helikopters. Als afwisselend of opeenvolgend percelen die, al dan niet aan elkaar grenzend, in elkaars nabijheid zijn gelegen, worden gebruikt, worden die als één terrein beschouwd. Onder het toepassingsgebied van deze rubriek vallen in ieder geval de helihavens die beantwoorden aan de definitie van het verdrag van Chicago van 1944 tot oprichting van de internationale burgerluchtvaartorganisatie (bijlage 14 begrip “helistation”). | 2 | G
58. | Crematoria en andere lijkbezorging
1° crematoria | 1 | G | N
2° Alkalische hydrolyse | 1 | | N
59. | Activiteiten die gebruikmaken van organische oplosmiddelen De in deze rubriek vermelde activiteiten omvatten de reiniging van de procesapparatuur, maar niet de reiniging van de producten, tenzij andersluidende vermeldingen zijn opgenomen.
59.1. | drukken een activiteit waarbij tekst of afbeeldingen worden gereproduceerd door met behulp van een beelddrager inkt op ongeacht welk soort oppervlak aan te brengen. Hieronder vallen ook daarmee samenhangende lak-, coating- en lamineertechnieken.
```

### flemish-dabm-decree-1995 p-726c8a726f96d8ab662d07fe (cited by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
§ 5. Een ingedeelde inrichting of activiteit van de derde klasse bestaat uitsluitend uit inrichtingen of activiteiten van de derde klasse.
```

### flemish-dabm-decree-1995 p-3ba4554a7fab5e107f0d3313 (cited by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
§ 6. Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist als vermeld in artikel 6, eerste lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist als vermeld in artikel 6, tweede lid, van het voormelde decreet.
```

### flemish-dabm-decree-1995 p-291f56bf02cf85c506305669 (context by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
ART. 5.2.2. (vanaf 2017-02-23)
De Vlaamse overheid houdt een databank bij van de omgevingsvergunningen die toelating verlenen voor de exploitatie van ingedeelde inrichtingen en activiteiten.
De Vlaamse Regering bepaalt de inhoud van die databank, de gegevens die door de gemeenten en de provincies aan de voormelde afdeling worden aangeleverd en de wijze waarop dat gebeurt.
```

### flemish-dabm-decree-1995 p-84e5359dabbc4990780a137a (context by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
§ 2. In de indelingslijst bepaalt de Vlaamse Regering voor elke inrichting of activiteit of ze van de eerste, tweede of derde klasse is. Van de eerste klasse zijn de inrichtingen of activiteiten met de grootste risico's of hinder. Van de derde klasse zijn de inrichtingen of activiteiten met de minste risico's of hinder.
In de indelingslijst wijst de Vlaamse Regering ook de inrichtingen en activiteiten aan die tijdelijk, mobiel of verplaatsbaar zijn.
```

### flemish-dabm-decree-1995 p-6a099354249c1d25f63e3842 (cited by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
§ 3. Een ingedeelde inrichting of activiteit is van de eerste klasse als ze bestaat uit minstens één inrichting of activiteit die van de eerste klasse is.
In voorkomend geval omvat een ingedeelde inrichting of activiteit van de eerste klasse ook alle inrichtingen of activiteiten van de tweede en de derde klasse die samen op de locatie worden geëxploiteerd.
```

### flemish-dabm-decree-1995 p-9fc061322dd01a0afa67f13e (cited by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
§ 4. Een ingedeelde inrichting of activiteit is van de tweede klasse als ze bestaat uit minstens één inrichting of activiteit die van de tweede klasse is, maar geen inrichting of activiteit omvat die van de eerste klasse is.
In voorkomend geval omvat een ingedeelde inrichting of activiteit van de tweede klasse ook alle inrichtingen of activiteiten van de derde klasse die samen op de locatie worden geëxploiteerd.
```

### flemish-vlarem-ii-1995 p-7c7852cc8c59ebee2e49227c (context by lk-19189dfb-c7fd-4f1e-a975-84746416710a)

```text
§ 3. De diepte van het bad voldoet aan de volgende voorwaarden:
1° de diepte van het water wordt op regelmatige afstanden aangeduid. Elke plotse verandering van diepte wordt op een opvallende wijze zichtbaar gemaakt. Bij therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt deze bepaling vanaf 1 oktober 2022;
2° de diepte in het therapiebad is maximaal 1,5 meter.
```

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (context by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (cited by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (context by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (context by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (cited by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1c168efe819523938ba2b3a0 (context by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (context by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (cited by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1)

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

### flemish-vlarem-ii-1995 p-38d0ed5c817b306df9cbf997 (context by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1)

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

### flemish-vlarem-ii-1995 p-477abe92d5c5e8c01d510586 (context by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-3db6330df5d8a3ab65656449 (cited by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1)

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

### flemish-vlarem-ii-1995 p-f49ea190a66ab053235f03ab (context by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1)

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

### flemish-vlarem-ii-1995 p-8fd9bf1f5938e6455e0a5c59 (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
ART. 4.1.6.3. (vanaf 2017-02-23)
Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moeten de definitief door de exploitant buiten bedrijf gestelde installaties of onderdelen ervan, binnen de 36 maanden na de buitengebruikstelling zo zijn aangepast dat schade aan het milieu of hinder uitgesloten zijn.
```

### flemish-vlarem-ii-1995 p-eaa4555c75b276f1ba6e29dc (cited by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
ART. 4.1.7.1. (vanaf 2017-02-23)
Vaste stoffen in bulk
Tenzij anders bepaald in de toepasselijke reglementering of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten vaste stoffen in bulk, die uitloogbare stoffen van bijlage 2B en gevaarlijke producten volgens de CLP-verordening bevatten, worden opgeslagen op een vloeistofdichte ondergrond, voorzien van een opvangsysteem. Deze bepaling is niet van toepassing op afvalstortplaatsen.
```

### flemish-vlarem-ii-1995 p-600883dd85b882527207f3e8 (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
ART. 4.1.9.1. (vanaf 2017-02-23)
De bepalingen van deze afdeling zijn getroffen in uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
Zij zijn van toepassing op de inrichtingen die in de indelingslijst zijn ingedeeld in de eerste of tweede klasse.
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (cited by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (cited by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-2a1e70f94722b5347f742966 (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
d) een beschrijving van de aan de werknemers verstrekte informatie;
e) de informatie die nodig is om de bevoegde overheid in staat te stellen om de nodige rampenplannen voor gebruik buiten de installatie op te stellen;
7. een uitgebreide evaluatie van de risico’s voor de menselijke gezondheid en het milieu van het voorgestelde ingeperkte gebruik.
BIJLAGE 2. (vanaf 2017-02-23)
Bijlage 2. Lozing van verontreinigende stoffen, prioritaire stoffen en gevaarlijke stoffen
Bijlage 2A INDICATIEVE LIJST VAN DE BELANGRIJKSTE VERONTREINIGENDE STOFFEN IN AFVALWATER
BIJLAGE 2A
INDICATIEVE LIJST VAN DE BELANGRIJKSTE VERONTREINIGENDE STOFFEN IN AFVALWATER
(Bijlage VIII bij de EG-richtlijn 2000/60/EG van 23 oktober 2000 tot vaststelling van een kader voor communautaire maatregelen betreffende het waterbeleid)
1) | organische halogeenverbindingen en stoffen die in water dergelijke verbindingen kunnen vormen
2) | organische fosforverbindingen
3) | organische tinverbindingen
4) | stoffen en preparaten, of de afbraakproducten daarvan, waarvan is aangetoond dat ze carcinogene of mutagene eigenschappen hebben, of eigenschappen die in of via het aquatische milieu gevolgen kunnen hebben voor steroïdogene functies, schildklierfuncties, de voortplanting of andere hormonale functies
5) | persistente koolwaterstoffen en persistente en bioaccumuleerbare organische toxische stoffen
6) | cyaniden
7) | metalen en metaalverbindingen
8) | arseen en arseenverbindingen
9) | biociden en gewasbeschermingsmiddelen
10) | stoffen in suspensie
11) | stoffen die bijdragen tot de eutrofiëring (namelijk nitraten en fosfaten)
```

### flemish-vlarem-ii-1995 p-7a35ec4dea494716b8d145bf (cited by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
12) | stoffen die een ongunstige invloed uitoefenen op de zuurstofbalans (en die kunnen worden gemeten met behulp van parameters zoals BZV en CZV)
Bijlage 2B LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN GRONDWATER
2B LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN GRONDWATER (EG-richtlijn 2000/60/EG van 23 oktober 2000):
Lijst I - Families en groepen van stoffen
Lijst I omvat de afzonderlijke stoffen van de onderstaande families of groepen van stoffen, met uitzondering van de stoffen die, gezien het geringe risico van toxiciteit, persistentie en bioaccumulatie, niet geschikt voor lijst I worden geacht.
Dergelijke stoffen die, gezien de toxiciteit, de persistentie en de bioaccumulatie, geschikt zijn voor lijst II, moeten op die lijst worden opgenomen.
1. | organische halogeenverbindingen en stoffen waaruit in water dergelijke verbindingen kunnen ontstaan
2. | organische fosforverbindingen
3. | organische tinverbindingen
4. | stoffen die in of via het water een kankerverwekkende, mutagene of teratogene werking hebben
5. | kwik en kwikverbindingen
6. | cadmium en cadmiumverbindingen
7. | minerale oliën en koolwaterstoffen
8. | cyaniden
Lijst II - Families en groepen van stoffen
Lijst II omvat afzonderlijke stoffen en categorieën van stoffen van de onderstaande families en groepen van stoffen die een schadelijke werking op het grondwater zouden kunnen hebben.
1) | De volgende metalloïden en metalen, alsook verbindingen ervan: 1. | zink 2. | koper 3. | nikkel 4. | chroom 5. | lood 6. | selenium 7. | arsenicum 8. | antimoon 9 | molybdeen 10. | titaan 11. | tin 12. | barium 13 | beryllium 14. | borium 15. | uranium 16. | vanadium 17. | kobalt 18. | thallium 19. | tellurium 20. | zilver
2. | biociden en derivaten daarvan, die niet in lijst I vermeld zijn
3. | stoffen met een schadelijke werking op de smaak of de geur van het grondwater, alsook verbindingen waaruit dergelijke stoffen in het water kunnen ontstaan, en die het water ongeschikt voor menselijke consumptie kunnen maken.
4. | organische siliciumverbindingen die toxisch of persistent zijn, en stoffen waaruit dergelijke verbindingen in het water kunnen ontstaan, met uitzondering van de stoffen die biologisch onschadelijk zijn of die in het water snel worden omgezet in onschadelijke stoffen
```

### flemish-vlarem-ii-1995 p-2f86736cd593167aa248f475 (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
5. | anorganische fosforverbindingen en elementair fosfor
6. | fluoriden
7. | ammoniak en nitrieten
Bijlage 2C LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN AQUATISCH MILIEU
BIJLAGE 2C.
LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN AQUATISCH MILIEU
(EG-richtlijn 2000/60/EG van 23 oktober 2000)
Lijst I. Families en groepen van stoffen
Lijst I omvat sommige afzonderlijke stoffen die deel uitmaken van de volgende families en groepen van stoffen die in hoofdzaak moeten worden gekozen op basis van hun toxiciteit, persistentie en bioaccumulatie, met uitzondering van de stoffen die biologisch onschadelijk zijn of die snel worden omgezet in biologisch onschadelijke stoffen:
1) | organische halogeenverbindingen en stoffen die in water dergelijke verbindingen kunnen vormen
2) | organische fosforverbindingen
3) | organische tinverbindingen
4) | stoffen en preparaten, of de afbraakproducten daarvan, waarvan is aangetoond dat ze carcinogene of mutagene eigenschappen hebben, of eigenschappen die in of via het aquatische milieu gevolgen kunnen hebben voor steroïdogene functies, schildklierfuncties, de voortplanting of andere hormonale functies
5) | persistente koolwaterstoffen en persistente en bioaccumuleerbare organische toxische stoffen
6) | cyaniden
7) | metalen en metaalverbindingen
8) | arseen en arseenverbindingen
9) | biociden en gewasbeschermingsmiddelen
10) | stoffen die rechtstreeks of onrechtstreeks schadelijk kunnen zijn voor de gezondheid van de mens, van de flora of de fauna
Lijst II. Bij naam genoemde gevaarlijke stoffen
```

### flemish-vlarem-ii-1995 p-793d3fd5fc485f34c5110bdd (cited by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
§ 3. Voor bestaande inrichtingen en veranderingen aan bestaande inrichtingen gelden ze overeenkomstig de overgangsbepalingen in Hoofdstuk 3.2. van dit deel, of overeenkomstig de daarvan afwijkende bepalingen in de delen 4 en 5 van dit besluit.
```

### flemish-vlarem-ii-1995 p-b2c6c787eed1d70c7bacdfda (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
§ 4. Voor nieuwe inrichtingen die op datum van inwerkingtreden van dit besluit regelmatig vergund dan wel gemeld zijn, gelden ze eveneens overeenkomstig de in § 3 bedoelde overgangsbepalingen, maar enkel voor wat die voorwaarden betreft die strenger zijn dan de voorwaarden die op datum van inwerkingtreden van dit besluit reeds van toepassing waren op hun uitbating.
```

### flemish-vlarem-ii-1995 p-c102f23fcde897b56dab7d1f (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
ART. 2.7.0.3. (vanaf )
(ing. B.V.R. 24 maart 1998, art. 5) ] [... (opgeh. B.V.R. 5 december 2003, art. 10.2.1, I: 1 juni 2004) ]
```

### flemish-vlarem-ii-1995 p-4bd7e81b3c7c82088b1a2b02 (cited by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
ART. 4.1.0.1. (vanaf )
De bepalingen van dit deel gelden voor de volledige milieutechnische eenheid.
```

### flemish-vlarem-ii-1995 p-5d5140be6ee69c7640a2aee3 (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
ART. 4.1.1.1. (vanaf )
Behoudens afwijkende bepaling in de desbetreffende hoofdstukken is de exploitatie van een in de derde klasse ingedeelde inrichting slechts toegestaan in zoverre de inplantingsplaats verenigbaar is met de algemene en aanvullende stedebouwkundige voorschriften zoals vastgesteld in [het goedgekeurde gewestplan of een ruimtelijk uitvoeringsplan (verv. B.V.R. 19 januari 1999, art. 18, I: 1 mei 1999) ] of in een ander plan van aanleg.
Deze bepaling is niet van toepassing op de inrichtingen van derde klasse die deel uitmaken van een inrichting van eerste of tweede klasse.
```

### flemish-vlarem-ii-1995 p-4844d8152bb0904ece1d735b (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
§ 3. De informatie die is opgenomen in een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit die de indelingsrubriek 2.3.11 omvat, met uitzondering van wat betrekking heeft op het inert afval, afval uit de winning, de behandeling en de opslag van turf en het niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van categorie A, en met uitzondering van de afvalvoorzieningen vermeld in artikel 5.2.6.10.1, § 3, wordt beschikbaar gesteld aan de bevoegde nationale en communautaire statistische autoriteiten als dat voor statistische doeleinden wordt verlangd. Gevoelige informatie van louter commerciële aard, zoals informatie over zakelijke relaties en kostencomponenten en de omvang van economische mineralenreserves, wordt niet openbaar gemaakt.
```

