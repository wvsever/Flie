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
  "seconds": 10.6,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.3,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 }
]
```

## lk-30789505-2d6e-4d0c-9ed6-b9e54abeb9af

- inputSha256: `030c924cadf6c1878797cde40aaf3a241c791569d7ae199c12ea7056c5b2abc2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ffe9be45f2f62c8b7147f165 (context), flemish-vlarem-ii-1995/p-a334472ec31e9aea66d0eefe (cited), flemish-vlarem-ii-1995/p-b85f20988d718c1914a86c9c (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (cited), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context), flemish-vlarem-ii-1995/p-1021c5afddf735c2b3b08030 (cited), flemish-vlarem-ii-1995/p-68dbc574365c1f8526a3cffe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-30789505-2d6e-4d0c-9ed6-b9e54abeb9af","kind":"obligation","title":"VLAREM II art. 5.17.4.3.11 (stores of dangerous liquids in above-ground containers, subsection 5.17.4.3 of section 5.17.4, rubric 17; version from 1 June 2015): all necessary measures are taken to remove regularly any rainwater in the bund; before removing it the operator makes sure that the water contains no stored product, and if it does, the operator takes all measures to prevent pollution of soil, groundwater or surface water","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a334472ec31e9aea66d0eefe","versionStart":"2015-06-01","quote":"ART. 5.17.4.3.11. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a334472ec31e9aea66d0eefe","versionStart":"2015-06-01","quote":"Alle nodige maatregelen worden getroffen om het hemelwater dat zich eventueel in de inkuiping bevindt regelmatig te verwijderen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a334472ec31e9aea66d0eefe","versionStart":"2015-06-01","quote":"Alvorens het hemelwater te verwijderen, verzekert de exploitant zich van de afwezigheid van het opgeslagen product in het water. Ingeval het water opgeslagen producten bevat, treft hij alle maatregelen om verontreiniging van bodem, grond- of oppervlaktewater te voorkomen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-256c0827eccaf30608e03f3f","versionStart":"2015-06-01","quote":"Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1021c5afddf735c2b3b08030","quote":"Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders"}],"actor":{"text":"The operator of a store of dangerous liquids under section 5.17.4 of VLAREM II (installations of rubric 17 in so far as they concern dangerous solids or liquids), subsection 5.17.4.3 (storage of dangerous liquids in above-ground containers, 'bovengrondse houders', per the heading of that subsection).","evidenceIds":["e1","e3","e4","e7"]},"action":{"text":"Takes the necessary measures to remove rainwater from the bund regularly, after checking that it contains no stored product.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Before removal the operator makes sure that the water contains no stored product; if it does, the operator takes all measures to prevent pollution of soil, groundwater or surface water.","evidenceIds":["e3"]},{"text":"Section 5.17.4 applies to installations of rubric 17 in so far as they concern dangerous solids or liquids; for liquid fuels only hazard pictogram GHS02 counts (art. 5.17.4.1.2, § 1).","evidenceIds":["e4","e6"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer in ports, on quays or in rail yards, is not subject to these rules (art. 5.17.4.1.2, § 2; the second subparagraph brings back stores in ports, along quays or in rail yards intended for regular short-term storage, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4).","evidenceIds":["e5"]}],"timing":[{"text":"Regularly; the text sets no fixed interval. Article version recorded as in force from 1 June 2015.","evidenceIds":["e1","e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 5.17.4.1.1, 5.17.4.1.2, 5.17.4.3.10 and 5.17.4.3.11 in the versions from 1 June 2015 with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified.","The text does not say how the absence of product is to be checked or where the rainwater may be discharged.","For Flie: spill-response materials and the rainwater check fit an office-defined checklist for a depot store, and a spill could be logged as an incident with photos; Flie does not report to authorities and does not claim compliance.","LR5 improvement 2026-12-23: split from the compound record lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e) found joined separately amendable duties of arts. 5.17.4.3.10 and 5.17.4.3.11 with different triggers; this record states art. 5.17.4.3.11 (rainwater in the bund removed after checking for product). Quotations re-checked against the archived Codex text; the scope article 5.17.4.1.1 and the transport exclusion of art. 5.17.4.1.2, § 2 are added. The original keeps its text and history.","LR5 improvement 2026-12-24: after the INITIAL_REVIEW findings of claude-w25-rev-a and claude-w25-rev-b (package lp-a537b261eb8ca02ef7184274), the title and actor now state that subsection 5.17.4.3 concerns storage of dangerous liquids in above-ground containers, quoting the subsection heading from the archived Codex table of contents (replaced by BVR 16 May 2014, art. 271, from 1 June 2015); underground containers fall under subsection 5.17.4.2, which this record does not state. The rule itself is unchanged.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6","evidenceIds":["e1"],"note":"Atomic successor of the compound record on spills, leaking containers and rainwater in bunds; the heading quoted is the article this record states."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.17.4.3.11, art. 5.17.4.1.1 and art. 5.17.4.1.2. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c

- inputSha256: `31f6e90939643520d0175a09935ed96bdc79c54d0ac20b75412d27dabb8a5963`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bdc475b9562c224d0e22ab6a (context), flemish-vlarem-ii-1995/p-94066e064927facce81dce4f (cited), flemish-vlarem-ii-1995/p-37ffb3f522f0759e42209a97 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d962927103e28698ba772ae8 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c9e0fb7c6da089eb59498de1 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-a2813122220ef653add589ed (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c2125e48bb401ff99aa677e3 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-2a44b7d484f6d8240892251d (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-345a43da2228d6fe427e06ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c","kind":"obligation","title":"VLAREM II art. 5.2.1.2, § 5, first to third paragraphs (waste storage and treatment installations, rubric 2, version from 1 June 2020): only waste expressly named in the environmental permit may be accepted, and only the treatments for which the permit was granted may be carried out; where the permit does not say which waste or treatments, it is limited to those named in the application; the operator is responsible for acceptance, which rests on the waste the permit allows, on the technical processability of the waste in the installation and, where necessary and relevant, on regular waste analyses or tests","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94066e064927facce81dce4f","versionStart":"2020-06-01","quote":"§5. In de inrichting voor de opslag en verwerking van afvalstoffen mogen alleen die afvalstoffen worden aanvaard die uitdrukkelijk vermeld zijn in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit niet bepaald is welke afvalstoffen opgeslagen en verwerkt kunnen worden, is de vergunning beperkt tot de afvalstoffen die in de aanvraag zijn vermeld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94066e064927facce81dce4f","versionStart":"2020-06-01","quote":"In de inrichting voor de opslag en verwerking van afvalstoffen mogen alleen die behandelingen worden uitgevoerd waarvoor de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit niet bepaald is welke behandelingen kunnen worden toegepast, is de vergunning beperkt tot de behandelingen die in de aanvraag zijn vermeld."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94066e064927facce81dce4f","versionStart":"2020-06-01","quote":"De exploitant is verantwoordelijk voor de aanvaarding van de afvalstoffen. De aanvaarding van de afvalstoffen gebeurt op basis van de door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit toegelaten afvalstoffen en steunt op de technische verwerkbaarheid van de afvalstoffen in de inrichting en, indien nodig en relevant, op regelmatige afvalstoffenanalyses en/of -testen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-c9e0fb7c6da089eb59498de1","versionId":"1553161","versionStart":"2026-11-03","quote":"afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen"}],"actor":{"text":"Operator of an installation for the storage and treatment of waste (rubric 2).","evidenceIds":["e1","e3","e4"]},"action":{"text":"Accepts only waste expressly named in the environmental permit (or, if the permit does not say which waste may be stored and treated, the waste named in the application), carries out only the treatments for which the permit was granted (or, failing that, those named in the application), and is responsible for acceptance, which rests on the waste the permit allows, on the technical processability of the waste in the installation and, where necessary and relevant, on regular waste analyses or tests.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Chapter 5.2 applies to installations of rubric 2 of the classification list (art. 5.2.1.1, § 1).","evidenceIds":["e4"]}],"exceptions":[{"text":"Under art. 5.2.1.1, § 3 the conditions on acceptance of waste do not apply to storage of waste, pending its regular removal, at the installation where the waste is produced.","evidenceIds":["e5"]},{"text":"Under art. 5.2.1.1, § 6 the section does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list. In the classification list in force from 3 November 2026, rubric 2.2.2, h) (class 3) covers the storage and mechanical treatment of waste from one specific construction and demolition site or road work where at least 50% of the materials are usefully applied after treatment at their place of origin, the installation will be in operation for no longer than one year and it stands at most 1000 m from the road work or on the spot (on the parcel itself or an adjacent parcel) of the construction and demolition site; rubrics 2.3.2, f) and 2.3.3, b) cover residual liquids from filling and cleaning equipment for applying plant protection products (2.3.2, f) excluding hand and knapsack sprayers).","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["The duty rests on the receiving waste installation. A crusher or screen working on one construction and demolition site or road work is outside this section only if it meets every condition of rubric 2.2.2, h) (one specific site or road work, at least 50% of the materials usefully applied at their place of origin, operation of at most one year, location on or next to the site parcel or within 1000 m of the road work); one that does not is not excluded by § 6, and its classification under another heading of rubric 2 was not determined here. lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c also quotes rubric 2.2.2, h).","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.2.1.1 as (04/10/2014 - ...) and art. 5.2.1.2 as (01/06/2020 - ...) in its table of contents, with no later version, and contains the quoted text of those two articles unchanged. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","The fourth paragraph of § 5 (load inspection, non-conformity procedure, written confirmation) is stated in lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15 and § 6 (totals) in lk-74d7f256-994a-4011-b537-81cbfa0bafdb. Art. 5.2.1.1, § 2 (the chapter applies without prejudice to the Materials Decree of 23 December 2011 and its implementing decrees) was read and is not claimed.","LR5 improvement 2026-12-24: split from lk-cf30352b-e25c-4d92-8649-5199f0769c4a, which joined the permit limits on accepted waste and treatments (art. 5.2.1.2, § 5, first and second paragraphs), the load inspection and written acceptance (§ 5, fourth paragraph) and the totals on the supervisor's request (§ 6), rules with different triggers that are separately amendable; two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split. Following both blind Opus reviews and a GPT-6.2 review, the third paragraph of § 5 (responsibility for and basis of acceptance) is added.","LR5 improvement 2026-12-24: following a final review (claude-w25-rev-b, MAJOR; claude-w25-rev-a, MINOR) of package lp-ba25ee1f1f1e3bdecc460be6, the unconditional statement that a crusher brought to one site is outside this section is replaced by the conditions of rubric 2.2.2, h), now quoted from the classification list with rubrics 2.3.2, f) and 2.3.3, b); following both final reviews, the currency note is narrowed to the 13 December 2026 consolidation.","Research proposition reviewed by Fable against the saved texts (as part of lk-cf30352b-e25c-4d92-8649-5199f0769c4a), not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cf30352b-e25c-4d92-8649-5199f0769c4a","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 5.2.1.2, § 5, first to third paragraphs (permit limits on accepted waste and treatments; basis of acceptance)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e8","e9"],"note":"Start of the archived Codex Vlaanderen version of rubric 2 of the classification list (annex 1 of VLAREM II), the latest version start among the quoted passages. Art. 5.2.1.2 itself stands in its version from 1 June 2020. So for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-32a050d0-dcfe-44ac-890c-dd3ea4235ab5

- inputSha256: `8e7625e10832aa93a8ceb53d45f72e6000ab4ce1db8bbe3776c878a9af85cd55`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8c947bf759a4d40ece351b1a (context), flemish-vlarem-ii-1995/p-57f9242f2f2c88889da5e59f (cited), flemish-vlarem-ii-1995/p-6afd0505d69ba0ef67324c24 (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-32a050d0-dcfe-44ac-890c-dd3ea4235ab5","kind":"obligation","title":"VLAREM II art. 6.5.4.1/1 (private heating-oil storage, version from 1 January 2025): the tank is made under a code of good practice of annex 5.17.2; construction control follows annex 5.17.2, and the operator holds the construction-control report for an individually built tank or, for series-built tanks (whose control may be limited to one prototype inspection per model), a declaration of conformity for each tank; art. 6.5.7.1 excludes existing tanks first filled before 1 August 1995 from the chapter's construction and installation rules, while a replacement tank must comply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57f9242f2f2c88889da5e59f","versionStart":"2025-01-01","quote":"ART 6.5.4.1/1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57f9242f2f2c88889da5e59f","versionStart":"2025-01-01","quote":"De houder wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57f9242f2f2c88889da5e59f","versionStart":"2025-01-01","quote":"De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57f9242f2f2c88889da5e59f","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit, rekening houdend met de bepalingen, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"ART. 6.5.7.1. (vanaf 2025-01-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.\nOnverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.\nBij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."}],"actor":{"text":"Operator of a private heating-oil storage installation, who holds the construction-control documents; the manufacturing and control sentences are worded in the passive and do not name who carries them out.","evidenceIds":["e3","e4"]},"action":{"text":"Uses a tank made under a code of good practice of annex 5.17.2 and construction-controlled under that annex, and holds the control report or the declaration of conformity.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The operator holds the construction-control report (individually built tank) or a declaration of conformity per series-built tank.","evidenceIds":["e3","e4"]},{"text":"Construction control of series-built tanks may be limited to one prototype inspection per model, carried out under annex 5.17.2.","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. 6.5.7.1: without prejudice to the chapter's other provisions, its rules on prohibitions and distances and on construction and installation methods do not apply to existing tanks (first filled before 1 August 1995); a replacement tank must meet the chapter's rules except the prohibition and distance rules. Treating this article's rule as a construction rule in that sense is a reading of the text.","evidenceIds":["e10","e11"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), articles in their versions 'vanaf 2025-01-01'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passages p-2017aed61506e6027dc736dd, p-1d30507da1cb9fc087cb820c and p-59d3933244af80437ad06d9b) lists arts. 6.5.4.1/1, 6.5.4.2, 6.5.6.1 and 6.5.7.1 only as '(01/01/2025 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Annex 5.17.2 applies to tanks built from 1 January 2025 (annex point 6, separate proposition).","The use of certified or tested products and parts (art. 6.5.4.2) is stated in lk-8481d8b4-0fcb-40f8-b8d5-7a38a761ef3d.","LR5 improvement 2026-12-23: split from the compound record lk-bd46f66e-0b59-477d-a37f-9db270fe2f26, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states art. 6.5.4.1/1 (tank manufacture and construction control), with the art. 6.5.7.1 rule on existing tanks. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bd46f66e-0b59-477d-a37f-9db270fe2f26","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: art. 6.5.4.1/1 (tank manufacture and construction control)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3","e4","e11","e10"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 6.5.4.1/1 and art. 6.5.7.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-334c7319-5bca-4d73-b92a-bb9310350971

- inputSha256: `276b108456ea702c6fb84cfa587ed7465c1a27e8c6e503e5fa0cc547f1702952`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c6a377a23b99b2fcc7d1a9f0 (cited), flemish-vlarem-ii-1995/p-e791fc1461d7638bbbc49cf2 (cited), flemish-vlarem-ii-1995/p-a04747077dacd459c98c6ed1 (cited), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-e2bccd6c7890baa89f5a9dab (context), flemish-vlarem-ii-1995/p-7aa8ed764fc42c9522e1b621 (context), flemish-vlarem-ii-1995/p-856abbf196f87981d9073c1f (cited), flemish-vlarem-ii-1995/p-efef336957444a5005b069c4 (context), flemish-vlarem-ii-1995/p-89f7035e1410b6e3a3ecc445 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-334c7319-5bca-4d73-b92a-bb9310350971","kind":"obligation","title":"VLAREM II art. 5.16.4.4.10, § 1, 10° (buried LPG tanks at motor-fuel refuelling stations, subrubric 16.4; version from 1 October 2019): a wire-mesh fence at least 2 m high is placed at least 1 m from the tank and motor vehicles may not be let inside it; art. 5.16.4.4.0, 2° states the same as a general condition for LPG filling and refuelling","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"Met behoud van de toepassing van subafdeling 5.17.3.3 beantwoorden de ingegraven houders of ondergrondse leidingen die vloeibaar gemaakte petroleumgassen bevatten en aangewend worden in bevoorradingsstations voor motorbrandstof aan de volgende voorwaarden:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a04747077dacd459c98c6ed1","versionStart":"2019-10-01","quote":"§ 2. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoor­raden van motorvoertui­gen die binnen het bedrijf blijven en die ter plaatse met LPG worden bevoorraad, voor­waar­den worden opgelegd die afwijken van de bepa­lin­gen van onder­havige afdeling."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"10° op tenminste 1 m afstand van de houder wordt een hekwerk uit metaal­draad­vlecht­werk met een mini­mum­hoogte van 2 m aange­bracht; het is verbo­den binnen deze omhei­ning motorvoer­tuigen binnen te laten;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"2° op ten minste één meter afstand van de houder wordt een hekwerk uit metaaldraadvlechtwerk met een minimumhoogte van twee meter aangebracht; het is verboden binnen die omheining motorvoertuigen binnen te laten;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.0. (vanaf 2019-10-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6a377a23b99b2fcc7d1a9f0","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.10. (vanaf 2019-10-01)"}],"actor":{"text":"Operator of a motor-fuel refuelling station of subrubric 16.4 with a buried LPG tank; point 10° is worded passively and names no actor.","evidenceIds":["e1","e2","e6"]},"action":{"text":"Place a wire-mesh fence at least 2 m high at least 1 m from the tank, and let no motor vehicles inside the fence.","evidenceIds":["e6","e8"]},"conditions":[{"text":"Applies, without prejudice to subsection 5.17.3.3, to buried tanks or underground pipes containing liquefied petroleum gases that are used in motor-fuel refuelling stations (art. 5.16.4.4.10, § 1, opening words).","evidenceIds":["e1"]},{"text":"Section 5.16.4 applies to the installations of subrubric 16.4 of the classification list (art. 5.16.4.1.1).","evidenceIds":["e2"]},{"text":"Art. 5.16.4.4.0 sets the same fence rule as a general condition for non-domestic filling of portable containers and refuelling of motor vehicles with LPG.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and loading vessels (art. 5.16.4.1.1).","evidenceIds":["e3"]},{"text":"For refuelling motor vehicles that stay within the company and are refuelled there with LPG, the environmental permit may impose conditions that depart from the provisions of section 5.16.4 (art. 5.16.4.4.10, § 2) and of subsection 5.16.4.4 (art. 5.16.4.4.0, 6°).","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Fence at least 2 m high, at least 1 m from the tank.","evidenceIds":["e6","e8"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data, flemish-vlarem-ii-1995, SHA-256 1acee144…) as plain text; the headings of art. 5.16.4.4.0 and 5.16.4.4.10 read '(vanaf 2019-10-01)', the heading of art. 5.16.4.1.1 gives no start date ('(vanaf )'), and the passages carry no version ID. Force on the date of use, later amendments and the authentic Belgian Official Gazette text were not verified. Subsection 5.17.3.3, which § 1 leaves applicable, was not read for this record.","LR5 improvement 2026-12-24: split from the compound record lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd after blind Opus final review claude-w25-rev-b (package lp-b2d6855188f44e650d6fb369, finding f1, MAJOR) found that art. 5.16.4.4.10, § 1 joins requirements with distinct actors and triggers; this record states point 10° (fence) with the opening words of § 1, the section scope of art. 5.16.4.1.1 and the permit derogations of art. 5.16.4.4.10, § 2 and art. 5.16.4.4.0, 6°. Quotations re-checked against the archived text. The original keeps its text and history.","Art. 5.16.4.4.0, 2° restates the fence rule in the same terms as a general condition for non-domestic filling of portable containers and refuelling of motor vehicles with LPG; that general condition is not limited to buried tanks by its wording.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd","evidenceIds":["e6"],"note":"Atomic successor: art. 5.16.4.4.10, § 1, 10° (fence)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e9","e10","e1","e4","e5","e6","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.16.4.4.10 and art. 5.16.4.4.0. An earlier version may have applied before this date. The scope article 5.16.4.1.1 has no recorded start date and appears to be older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-343ef83a-34ed-4eff-a8b7-aa43c84175eb

- inputSha256: `26124863f2631d57ae3668c1be0f42672b77d2878e33d9e59e2a422ca044a233`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (cited), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context), flemish-vlarem-ii-1995/p-a611b130a66a7e094d9c46a2 (context), flemish-vlarem-ii-1995/p-4104a89df2d3248d5a143b8f (cited), flemish-vlarem-ii-1995/p-841cbaf349996066f6f0d3a1 (context), flemish-vlarem-ii-1995/p-71137739682a5404e5cde1e2 (context), flemish-vlarem-ii-1995/p-c8eb7cb63a5b359c049016fc (cited), flemish-vlarem-ii-1995/p-8502942c46fd4781339d9502 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-343ef83a-34ed-4eff-a8b7-aa43c84175eb","kind":"deadline","title":"VLAREM II art. 5.6.1.2.12, § 1, fourth subparagraph (stores of flammable liquids, rubric 6.4; version from 1 January 2025): for underground tanks first classified in rubric 6.4 on 1 June 2015, a corrosivity study under art. 5.6.1.2.4, § 3 was due by the same dates as the first general inspection (1 June 2016 inside water-catchment areas or protection zones, 1 June 2018 outside them) for buried metal tanks of 10,000 l or more and their pipes that are single-walled, or double-walled inside a water-catchment area or protection zone type I and II or near electrical conductors with significant stray currents","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"Het algemeen onderzoek als vermeld in artikel 5.6.1.2.8, §2 wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:\n1° enkelwandige houders;\n2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;\n3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4104a89df2d3248d5a143b8f","versionStart":"2025-01-01","quote":"§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8eb7cb63a5b359c049016fc","versionStart":"2025-01-01","quote":"wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8eb7cb63a5b359c049016fc","versionStart":"2025-01-01","quote":"Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht."}],"actor":{"text":"Operator of an underground tank holding flammable liquids that was not classified before 1 June 2015 and is classified from that date in rubric 6.4.","evidenceIds":["e5"]},"action":{"text":"Had a corrosivity study under art. 5.6.1.2.4, § 3 carried out on the listed buried metal tanks and their pipes by the transition dates.","evidenceIds":["e3"]},"conditions":[{"text":"The corrosivity study concerns buried metal tanks with an individual water capacity of 10,000 l or more and their pipes that are single-walled, or double-walled inside a water-catchment area or protection zone type I and II, or double-walled near electrical conductors where significant stray currents may be present.","evidenceIds":["e3"]},{"text":"The tank was not classified before 1 June 2015 and is classified from that date in rubric 6.4.","evidenceIds":["e5"]},{"text":"Under art. 5.6.1.2.4, § 3, to which the study refers, the corrosivity of the soil and of the backfill is determined and categorised by an environmental expert in the discipline of soil corrosion, using the methods of annex 5.17.5 (annex not read).","evidenceIds":["e7"]},{"text":"Alternative scope, not a cumulative condition (art. 5.6.1.2.12, § 6): tanks whose storage of flammable liquids was permitted on 1 June 2015 (or for which a permit application or notification of a small change was filed before that date) under former rubric 17.2 or 17.3, and which are classified from that date in rubric 6.4 and subject from then to stricter conditions, are a different population from the tanks of § 1 (not classified before 1 June 2015); for them the same transitional provisions as for the § 1 tanks apply only as regards the stricter conditions, without prejudice to special conditions imposed in the environmental permit.","evidenceIds":["e6"]}],"exceptions":[{"text":"Possible waiver, applicability not established: the last subparagraph of art. 5.6.1.2.4, § 3 lets that paragraph be dispensed with if the corrosivity of the soil and backfill was already determined in the last five years, or if cathodic protection is fitted without a prior soil-corrosivity study. Art. 5.6.1.2.12 asks for a study 'conform' § 3 but does not say whether this waiver applies to it.","evidenceIds":["e8"]}],"timing":[{"text":"By the same dates as the first general inspection: 1 June 2016 inside water-catchment areas or protection zones and 1 June 2018 outside them. Both dates are past.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"10,000 l individual water capacity for the corrosivity study.","evidenceIds":["e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 5.6.1.2.12 in the version from 1 January 2025 with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified. The same copy shows art. 5.6.1.2.4 only in the version from 1 January 2025.","Annex 5.17.5 was not read. Art. 5.6.1.2.4, § 3 was read for the method and the waiver only. What a tank whose study was missed must do now is not stated in this article.","Which regime applies to a given depot tank (rubric 6.4 and chapter 5.6, or rubric 17 and section 5.17.4) depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; 1 June 2015 is the date of a reform of the VLAREM classification of fuel and dangerous-substance storage, whose old and new rubric texts were not read here.","LR5 improvement 2026-12-24: split from lk-8486ce4e-5c0f-4d48-8a47-2ac228133220, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-e270cd106589c57194ffd7dd) found joined the first general inspection and the corrosivity study, two obligations with different scopes that share only their dates; this record states the corrosivity-study deadline with its capacity threshold and the three tank types. Added the method of art. 5.6.1.2.4, § 3 and its waiver as an unresolved point (passage p-c8eb7cb63a5b359c049016fc) and presented § 6 as an alternative scope instead of a cumulative condition. Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8486ce4e-5c0f-4d48-8a47-2ac228133220","evidenceIds":["e1"],"note":"Atomic successor for the corrosivity study of art. 5.6.1.2.12, § 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3","e5","e6","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.6.1.2.12 and art. 5.6.1.2.4. An earlier version may have applied before this date. The deadlines the article sets (1 June 2016 and 1 June 2018) are older and have passed."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-355d657b-c1e0-49d0-b445-7667de0580e8

- inputSha256: `c2661729e631cf100c32fd601f8f96caf21740558bddbfc7f7a8cd1c510424b9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (cited), flemish-vlarem-ii-1995/p-2442e479bc99704bd107da92 (cited), flemish-vlarem-ii-1995/p-9d97920c333f3fd60384b079 (cited), flemish-vlarem-ii-1995/p-870c71c51f6f557200b8b76f (cited), flemish-vlarem-ii-1995/p-df3169f40aa954844459463c (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (context), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (cited), flemish-vlarem-ii-1995/p-b749efec27c5d65606202d98 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-355d657b-c1e0-49d0-b445-7667de0580e8","kind":"obligation","title":"VLAREM II art. 6.2.2.4.1: domestic wastewater discharged in the individually optimised outlying area (individueel te optimaliseren buitengebied) of a municipality with a final zoning plan must meet general conditions (pH 6.5-9, BOD5 at most 25 mg/l, suspended solids at most 60 mg/l, leak-free and durable installation), deemed met by an individual treatment installation (IBA) sized to the connected population equivalents with at least 90% BOD and 70% suspended-solids removal; a building or rebuilding permitted after the final zoning plan must comply at once","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2442e479bc99704bd107da92","versionStart":"2017-02-23","quote":"De algemene voorwaarden voor de lozing van huishoudelijk afvalwater gelegen in het individueel te optimaliseren buitengebied luiden als volgt :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2442e479bc99704bd107da92","versionStart":"2017-02-23","quote":"2° de pH van het geloosde water mag niet meer dan 9 of niet minder dan 6,5 bedragen;\n3° het biochemisch zuurstofverbruik in vijf dagen bij 20°C van het geloosde water mag volgende waarden niet overschrijden :\n25 milligram zuurstofverbruik per liter\n4° in het geloosde afvalwater mag het volgende gehalte niet overschreden worden :\n60 milligram per liter voor de zwevende stoffen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2442e479bc99704bd107da92","versionStart":"2017-02-23","quote":"7° de installatie moet lekvrij zijn, structureel stabiel, duurzaam en corrosiebestendig."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d97920c333f3fd60384b079","versionStart":"2017-02-23","quote":"Voor lozingen gelegen in een individueel te optimaliseren buitengebied wordt geacht aan de voorwaarden vermeld in paragraaf 1 te zijn voldaan indien het water minstens wordt gezuiverd door middel van een individuele behandelingsinstallatie voor afvalwater, waarvan de capaciteit is afgestemd op het aangesloten IE. Het verwijderingspercentage van deze individuele behandelingsinstallatie bedraagt minimaal 90 % voor biochemisch zuurstofverbruik en minimaal 70 % voor zwevende stoffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-870c71c51f6f557200b8b76f","versionStart":"2017-02-23","quote":"De inrichtingen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend voor het bouwen of herbouwen van een gebouw na de vaststelling van het definitief zoneringsplan, moeten onmiddellijk aan de bepalingen van deze subafdeling voldoen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-870c71c51f6f557200b8b76f","versionStart":"2017-02-23","quote":"Evenwel wordt geacht dat in dit geval met een bestaande individuele behandelingsinstallatie wordt voldaan aan de voorwaarden, vermeld in paragraaf 1."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4a738f4a0c32c6646e41b2e","quote":"Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-870c71c51f6f557200b8b76f","versionStart":"2017-02-23","quote":"Voor de inrichtingen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor het bouwen of herbouwen van een gebouw werd verleend vóór de vaststelling van het definitief zoneringsplan, gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege op de datum vastgesteld in het uitvoeringsplan."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"ART. 6.1.0.1. (vanaf 2017-02-23)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5593a0901aff28677fd7f8c0","versionStart":"2017-02-23","quote":"ART. 6.2.2.4.1. (vanaf 2017-02-23)"}],"actor":{"text":"Person discharging non-classified domestic wastewater (dwellings, or other domestic wastewater up to 600 m3 per year) in the individually optimised outlying area; in practice the building owner, with the contractor or installer who builds the treatment installation.","evidenceIds":["e1","e2","e8"]},"action":{"text":"Meet the general discharge conditions, including a leak-free, structurally stable, durable and corrosion-resistant installation; they are deemed met when the water is treated at least by an individual treatment installation sized to the connected population equivalents.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The discharge is located in the individually optimised outlying area of a municipality whose zoning plan is final.","evidenceIds":["e2","e8"]}],"exceptions":[{"text":"For a building or rebuilding permitted before the final zoning plan, the conditions that are stricter than the earlier situation apply from the date set in the implementation plan, and an existing individual treatment installation is deemed to meet the conditions of § 1.","evidenceIds":["e9","e7"]}],"timing":[{"text":"A building or rebuilding with an urban-planning permit granted after the final zoning plan must comply immediately.","evidenceIds":["e6"]}],"quantities":[{"text":"pH between 6.5 and 9; BOD5 at 20 °C at most 25 mg O2/l; suspended solids at most 60 mg/l.","evidenceIds":["e3"]},{"text":"An individual treatment installation removes at least 90% of BOD and 70% of suspended solids.","evidenceIds":["e5"]}],"limitations":["Archived VLAREM II text from Codex Vlaanderen open data, read on 9 December 2026. The Codex table of contents gives the cited article version as valid from 23 February 2017 with no end date; whether a later amendment, an annulment or a transitional rule changes it on 9 December 2026 was not verified against the Belgian Official Gazette.","The section heading is quoted from the Codex table of contents in the archive. Conditions 1°, 5° and 6° of § 1 (disinfection, hazardous substances, floating layers) are not restated here. Subsection 6.2.2.5 (operation and maintenance), the classified counterpart in chapter 4.2.8 and the zoning plans themselves were not read; whether a given address lies in the individually optimised outlying area must come from the official zoning plan, not from Flie.","Research proposition only, not a legal conclusion and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines. The environmental permit of a specific installation can deviate where the article allows it."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e10","e11","e1","e2","e3","e4","e5","e6","e7","e9"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 6.2.2.4.1 and art. 6.1.0.1. An earlier version may have applied before this date. For buildings permitted before the final zoning plan, stricter conditions apply from the date in the implementation plan."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3a27eaed-b00a-4b35-a184-f82bb83803db

- inputSha256: `f426dcd021bf5aadca511d6914256fd39b4dedbb7643783cfa51d9e2d7dffa3f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c55341d9384d71e5657e7014 (context), flemish-vlarem-ii-1995/p-d66803386b2aecd9b324c1c1 (cited), flemish-vlarem-ii-1995/p-bdc475b9562c224d0e22ab6a (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-1995/p-af6b04fed955c0c8fdac7dae (context), flemish-vlarem-ii-1995/p-2888080a0056a5fe06800d1a (cited), flemish-vlarem-ii-1995/p-4f6f7a5c20fb22dd18b2511f (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context), flemish-vlarem-ii-1995/p-edef6a60f6b88f6b416fff8a (context), flemish-vlarem-ii-1995/p-96140621710067d00ca0a8dd (cited), flemish-vlarem-ii-1995/p-262808132d8c877f99e19a36 (context), flemish-vlarem-ii-1995/p-48e438d6dd083c8e2e069365 (context), flemish-vlarem-ii-1995/p-fb695ead319c87dd5b25711e (cited), flemish-vlarem-ii-1995/p-889ff8006ceff6d90f0be392 (context), flemish-vlarem-ii-1995/p-cadae8c29625742ca1f95c3d (context), flemish-vlarem-ii-1995/p-6c97d5bd5e6ab878fd0a33f8 (cited), flemish-vlarem-ii-1995/p-1c0733859d6ad887b4e07b0a (context), flemish-vlarem-ii-1995/p-7604d07165a50c7f9c530382 (context), flemish-vlarem-ii-1995/p-091cd523ca3b95d62702fb50 (cited), flemish-vlarem-ii-1995/p-ec9beb088d275946c7378df2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3a27eaed-b00a-4b35-a184-f82bb83803db","kind":"prohibition","title":"VLAREM II art. 5.2.1.2, § 3 (version from 1 June 2020), waste installations (rubric 2, section 5.2.1): unless the environmental permit provides otherwise, the normal supply and removal of waste may not take place before 7:00 or after 19:00","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d66803386b2aecd9b324c1c1","versionStart":"2020-06-01","quote":"§ 3. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit mag de normale afvalstoffenaanvoer en -afvoer niet vóór 7 uur en na 19 uur plaatsvinden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2888080a0056a5fe06800d1a","versionStart":"2017-02-23","quote":"Deze subafdeling is van toepassing op de inrichtingen die ingedeeld zijn in subrubriek 2.3.13 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2888080a0056a5fe06800d1a","versionStart":"2017-02-23","quote":"De algemene voorwaarden, vermeld in artikel 5.2.1.2, § 2 en § 3, en artikel 5.2.1.5, zijn niet van toepassing op de inrichtingen die alleen afvalstoffen behandelen die afkomstig zijn van bedrijfseigen activiteiten."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96140621710067d00ca0a8dd","quote":"De aanvaarding en registratie van afvalstoffen"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb695ead319c87dd5b25711e","versionStart":"2012-03-31","quote":"De aanvoer en de verwerking van afvalstoffen, alsook de afvoer van gerecycleerde granulaten en restfracties, zijn verboden op weekdagen tussen 19 uur en 7 uur, en op zaterdagen, zondagen en feestdagen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6c97d5bd5e6ab878fd0a33f8","versionStart":"2012-03-31","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.2.2, h), van de indelingslijst."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-091cd523ca3b95d62702fb50","versionStart":"2020-06-01","quote":"ART. 5.2.1.2. (vanaf 2020-06-01)"}],"actor":{"text":"The operator of an installation classified under rubric 2 of the classification list (waste installations) to which section 5.2.1 applies; in practice it limits when contractors can bring or collect waste there.","evidenceIds":["e1","e2"]},"action":{"text":"Does not let normal supply and removal of waste take place before 7:00 or after 19:00.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: chapter 5.2 applies to installations referred to in rubric 2 of the classification list (art. 5.2.1.1, § 1).","evidenceIds":["e2"]}],"exceptions":[{"text":"The environmental permit for the operation of the classified installation provides otherwise.","evidenceIds":["e1"]},{"text":"Section 5.2.1, including this paragraph, does not apply to installations under rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list (art. 5.2.1.1, § 6). Installations of rubric 2.2.2, h) fall instead under subsection 5.2.2.4bis, whose art. 5.2.2.4bis.6 has its own hours rule (no supply or processing of waste and no removal of recycled aggregates and residual fractions on weekdays between 19:00 and 7:00 or on Saturdays, Sundays and public holidays).","evidenceIds":["e3","e8","e9"]},{"text":"Storage of waste, with a view to its regular removal, at the installation where the waste is produced: art. 5.2.1.1, § 3 (version from 4 October 2014) provides that the following conditions on the acceptance of waste, the work plan and installation and infrastructure do not apply to it, and art. 5.2.1.2 (including § 3) stands in section 5.2.1 under the heading 'De aanvaarding en registratie van afvalstoffen', so the hours rule does not apply to such storage. This reading rests on the section headings of VLAREM II; § 3 concerns removal as well as supply of waste.","evidenceIds":["e6","e7"]},{"text":"For installations of subrubric 2.3.13 (subsection 5.2.2.13) that treat only waste from their own activities, art. 5.2.1.2, § 3 does not apply (art. 5.2.2.13.1, third paragraph, version from 23 February 2017).","evidenceIds":["e4","e5"]}],"timing":[{"text":"Window for normal supply and removal: from 7:00 to 19:00; the paragraph sets no weekday or public-holiday restriction.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-4981a3d9-e878-4c39-8b32-bf995af7eaf4 after the blind Opus initial reviews of package lp-65ef1edd8fa7c600a0cb3ef8 (sessions run-lr5-opus-w19-65ef-a and run-lr5-opus-w19-65ef-b); this successor holds only art. 5.2.1.2, § 3, with the scope of art. 5.2.1.1, § 1, the exclusion of art. 5.2.1.1, § 6 and the subrubric 2.3.13 exception of art. 5.2.2.13.1. The rubric 60 and rubric 63 hours rules are held in lk-6201fcd0-8ab6-4b1d-bd7a-369040713221 and lk-d344474a-3f44-4fb3-bee6-12a623bd4d94.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.2.1.2: passages p-8f806ffd7fd38bfc7ab8b130 and p-41eda0afc192b9124934542e; art. 5.2.1.1: passages p-1ff7a9bf870893ab148dd5ba and p-21a1a8f39d4ad1234eb0bcb9) list art. 5.2.1.2 and art. 5.2.1.1 in the version from 1 June 2020 (art. 5.2.1.1: 4 October 2014) with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Art. 5.2.1.1, § 3: in the table of contents of section 5.2.1 (passage p-96140621710067d00ca0a8dd, identical in the Codex copies of 10 and 13 December 2026) art. 5.2.1.2 is under 'De aanvaarding en registratie van afvalstoffen', art. 5.2.1.3 under 'Het werkplan' and arts. 5.2.1.4-5.2.1.5 under 'Inrichting en infrastructuur', the three groups that § 3 names; the exception for storage at the place of production is read from that structure. The rubric 2 classification and its title exceptions (for example temporary storage at the place of production, lk-d6c12e1c-9674-46c8-829e-599379e9cec3) decide whether an installation is classified at all. A search of the 13 December 2026 Codex copy for other references to art. 5.2.1.2 found only the weighbridge derogation of art. 5.2.2.11.2, § 1, a reference to § 5 in another article and a permit derogation from § 1 for supervision of removals outside the regular opening hours of a recycling park, none of which concerns § 3.","Installations of rubric 2.2.2, h), excluded from section 5.2.1 by art. 5.2.1.1, § 6, are governed instead by subsection 5.2.2.4bis (scope art. 5.2.2.4bis.1, quotation e9), whose art. 5.2.2.4bis.6 (version from 31 March 2012, unchanged in the Codex copy of 13 December 2026) prohibits the supply and processing of waste and the removal of recycled aggregates and residual fractions on weekdays between 19:00 and 7:00 and on Saturdays, Sundays and public holidays (quotation e8); the exclusion must not be read as 'no hours limit'. No separate record of art. 5.2.2.4bis.6 was found.","'Normal' supply and removal (normale afvalstoffenaanvoer en -afvoer) is not defined in the paragraph; exceptional movements were not researched. Art. 5.2.1.6, § 4 separately prohibits disturbing work at waste installations on working days before 7:00 and after 19:00 and on Sundays and public holidays, unless the permit provides otherwise; that rule is not restated here.","LR5 improvement 2026-12-16: blind Opus final review run-lr5-opus-w19-g6-fa (package lp-5ff989776499a67669a65120) found the art. 5.2.1.1, § 3 exclusion of storage at the place of production missing from the exceptions (review -fb raised the same point as MINOR and preferred keeping it open); verified against art. 5.2.1.1, § 3 and the section 5.2.1 headings and added as an exception with quotations e6 and e7, replacing the limitation that left it unresolved. The art. 5.2.2.4bis.6 hours rule for rubric 2.2.2, h) (review -fa MINOR) is pointed to with quotations e8 and e9.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4981a3d9-e878-4c39-8b32-bf995af7eaf4","evidenceIds":["e1"],"note":"Atomic successor for the art. 5.2.1.2, § 3 part (waste installations) of the compound delivery-hours record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-06-01","evidenceIds":["e10","e1"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.2.1.2, the latest version start among the quoted passages. The scope and exception articles are older. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3c767358-1a79-458a-9888-d8c49faa0269

- inputSha256: `fd05b3d0cb93ef3c1a464eafddadc23c3d5324a35a98c2fc45044d920ddd328f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2ee4d8bf7903dc8d94b6c228 (context), flemish-vlarem-ii-1995/p-46f5e9aff12824bf6d02c9a3 (cited), flemish-vlarem-ii-1995/p-0d6efa5e2e392e4905e18222 (context), flemish-vlarem-ii-1995/p-d4ead5ad16b8014282764032 (cited), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3c767358-1a79-458a-9888-d8c49faa0269","kind":"prohibition","title":"VLAREM II art. 5.17.4.3.21 § 2 (above-ground tanks for dangerous liquids, rubric 17, version from 1 January 2025): after a professional repair the tank may be used again only after a certificate from an environmental expert in the discipline of tanks for gases or dangerous substances, a competent expert or, for storage of group 2 dangerous liquids for heating buildings, a recognised fuel-oil technician, from which it clearly appears that the tank and the installation meet the decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46f5e9aff12824bf6d02c9a3","versionStart":"2025-01-01","quote":"ART. 5.17.4.3.21. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d4ead5ad16b8014282764032","versionStart":"2025-01-01","quote":"§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit blijkt ondubbelzinnig dat de houder en de installatie voldoen aan de voorschriften van dit besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."}],"actor":{"text":"Operator of a classified above-ground tank for dangerous liquids (section 5.17.4); the certificate is issued by an environmental expert in the discipline of tanks for gases or dangerous substances, a competent expert or, for storage of group 2 dangerous liquids for heating buildings, a recognised fuel-oil technician.","evidenceIds":["e2","e3"]},"action":{"text":"Does not use a professionally repaired tank again until such a certificate has been issued.","evidenceIds":["e2"]},"conditions":[{"text":"The certificate shows unambiguously that the tank and the installation meet the requirements of the decree (the text says 'blijkt', where art. 5.6.1.3.19 § 2 says 'moet blijken').","evidenceIds":["e2"]},{"text":"Section 5.17.4 applies to installations of rubric 17 in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1).","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.17.4.3.21 in its version from 1 January 2025 with no end date and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The original compound record named this paragraph as context only; it is stated here so that both regimes are covered. The flammable-liquid counterpart is lk-3d6f574b-bb6d-4582-bcf9-f174026bc25a; decommissioning (§ 3) is stated in lk-7497da47-b87d-4150-995d-8a3154d90e76.","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): created in the split of lk-22f89633-660f-4684-ac77-139c33896d7d after two Opus initial reviews (claude-w25-rev-a and -b) and a GPT-6.2 initial review (chatgpt-20261221-lr7c-ctx-b731) found that record covered re-use after repair only for flammable liquids; this record states art. 5.17.4.3.21 § 2 from its own quote.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-22f89633-660f-4684-ac77-139c33896d7d","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.17.4.3.21, the latest version start among the quoted passages. The scope article 5.17.4.1.1 stands in its version from 1 June 2015. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69

- inputSha256: `f534c82e3fb72d5f6bb577accc7139ce30bef75feed14a0a8ee1e218bffb313f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-81b6bad31d0cf4cf49f9650f (context), flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (cited), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-59d3933244af80437ad06d9b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (context), flemish-vlarel-2010/p-b28a630f39ac98c06d9a1b48 (context), flemish-vlarel-2010/p-bdb3167304c98d66eb7e1e69 (cited), flemish-vlarel-2010/p-80e28e756395ad9c5ef71178 (cited), flemish-vlarel-2010/p-a503433ca2eae0bdb00a12de (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-d62194cccf309d6badd7ce17 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (cited), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69","kind":"obligation","title":"Work on non-classified stationary refrigeration installations and heat pumps (VLAREM II art. 6.8.1.1, section 6.8.1, wording from 26 November 2022): installation, maintenance, repair, decommissioning, leak checks and recovery of fluorinated greenhouse gases or ozone-depleting substances may be done only by a refrigeration technician recognised under VLAREL with a certificate of the matching category; for installation, maintenance, repair and decommissioning the technician's company must also be recognised as a refrigeration company; for installations with fluorinated greenhouse gases only, a registered trainee may work for at most two years under a certified technician's supervision; four exemptions of art. 6.8.1.1, including the trainee exemption, lift only the technician requirement, and VLAREL art. 57 exempts temporary and incidental service providers from another EEA state or Belgian region from prior technician recognition; hermetically sealed refrigeration systems of 500 W installed motive power or less are outside chapter 6.8 (art. 6.8.1.2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :\n1° installatie, onderhoud, reparatie en buitendienststelling;\n2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;\n3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)][en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"6.8.1.1. (26/11/2022 - ...)"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-bdb3167304c98d66eb7e1e69","versionStart":"2013-05-03","quote":"§ 1. Dienstverrichters die zijn gevestigd in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, en die over een aantoonbare beroepskwalificatie beschikken die in hun lidstaat of gewest toegang geeft tot het uitoefenen van het beroep van technicus, vermeld in artikel 6, 2°, zijn voor de tijdelijke en incidentele uitoefening van dat beroep vrijgesteld van het verkrijgen van een voorafgaande erkenning."},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-80e28e756395ad9c5ef71178","versionStart":"2013-05-03","quote":"§ 2. De personen, vermeld in paragraaf 1, brengen de bevoegde afdeling door middel van een schriftelijke verklaring, met daarin de gegevens over de verzekeringsdekking of soortgelijke individuele of collectieve vormen van bescherming inzake beroepsaansprakelijkheid, vooraf op de hoogte van het feit dat ze de vermelde diensten gaan verrichten in het Vlaamse Gewest. Overeenkomstig artikel 7 van de EU-Richtlijn 2005/36/EG worden bij die verklaring van de volgende documenten gevoegd :\n1° een bewijs van de nationaliteit van de dienstverrichter;\n2° een attest dat de houder ervan rechtmatig in een lidstaat gevestigd is om er de werkzaamheden in kwestie uit te oefenen, en dat hem op het moment van afgifte van het attest geen beroepsuitoefeningsverbod is opgelegd, ook niet tijdelijk;\n3° een bewijs van beroepskwalificaties."},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-90dca65d0595dbe20a64e255","versionStart":"2027-01-01","quote":"e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;"}],"actor":{"text":"Persons and companies carrying out work on non-classified stationary refrigeration installations or heat pumps containing fluorinated greenhouse gases or ozone-depleting substances (section 6.8.1 of VLAREM II; classified installations fall under art. 5.16.3.3, § 1bis).","evidenceIds":["e1","e2","e8"]},"action":{"text":"Have the listed work done only by a recognised refrigeration technician (VLAREL art. 6, 2°, e) holding a certificate of the matching category; for installation, maintenance, repair or decommissioning, the technician's employer must be recognised as a refrigeration company (VLAREL art. 6, 7°, b).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Covered activities: installation, maintenance, repair and decommissioning; leak checks under art. 4 of Regulation (EU) No 517/2014 and art. 23 of Regulation (EC) No 1005/2009; recovery of the gases. The company recognition applies only to installation, maintenance, repair and decommissioning.","evidenceIds":["e1","e2"]},{"text":"Scope: section 6.8.1 of VLAREM II, non-classified stationary refrigeration installations and heat pumps.","evidenceIds":["e8"]}],"exceptions":[{"text":"Technician requirement of the first paragraph only: for fluorinated greenhouse gases, a person registered for training towards the certificate may do the work under supervision of a certified recognised technician who bears full responsibility, for at most two years from registration; proof of registration on request.","evidenceIds":["e3"]},{"text":"Technician requirement of the first paragraph only: a person recovering ozone-depleting substances (not fluorinated gases) from installations with a nominal refrigerant charge below three kilograms, with proof of suitable training.","evidenceIds":["e4"]},{"text":"Technician requirement of the first paragraph only: a person working on installations that contain fluorinated greenhouse gases but no ozone-depleting substances and who meets the condition of art. 3(3) of Implementing Regulation (EU) 2015/2067.","evidenceIds":["e6"]},{"text":"Technician requirement of the first paragraph only: manufacturing and repair activities at the manufacturer's sites for stationary refrigeration installations or heat pumps with fluorinated greenhouse gases.","evidenceIds":["e5"]},{"text":"Chapter 6.8, including this article, does not apply to hermetically sealed refrigeration systems with an installed motive power of 500 W or less (art. 6.8.1.2, first paragraph). The other rules of art. 6.8.1.2 are in lk-ab06291e-62fb-4c21-a646-8309e070764b (CFC and halon prohibition), lk-7f2f0cab-1e65-4283-b610-ae50d6195315 (operations before commissioning) and lk-d21f2907-e579-4274-b4ee-6bf044251d45 (application of art. 5.16.3.3). EU certification rules are not affected by this Flemish exclusion.","evidenceIds":["e7"]},{"text":"Technician recognition only (VLAREL art. 57): a service provider established in another EEA state or in another Belgian region, who has a demonstrable professional qualification giving access there to the profession of technician of VLAREL art. 6, 2° (which lists the refrigeration technician in e)), is exempt from obtaining prior recognition for the temporary and incidental exercise of that profession. Art. 57 does not mention the company recognition of art. 6, 7°, b), so it is not recorded as lifting that requirement.","evidenceIds":["e10","e12"]},{"text":"Persons using the art. 57 exemption notify the competent department beforehand, by a written declaration, that they will provide the services in the Flemish Region. The declaration contains the data on insurance cover or similar protection for professional liability, and comes with proof of nationality, an attestation of lawful establishment in a member state for the activity and of no (even temporary) ban on practising when it is issued, and proof of professional qualifications.","evidenceIds":["e11"]}],"timing":[{"text":"Trainee exemption lasts at most two years from the date of registration for the training and ends when the person obtains recognition.","evidenceIds":["e3"]},{"text":"Article wording from 26 November 2022, still the version listed in the Codex copy of the versions in force on 13 December 2026.","evidenceIds":["e9"]},{"text":"VLAREL art. 6, 2°, e), is quoted from the version of 11 to 31 December 2026 and has the same wording in the version from 1 January 2027.","evidenceIds":["e12","e13"]},{"text":"The written declaration under VLAREL art. 57, § 2, is made before the services are provided.","evidenceIds":["e11"]}],"quantities":[{"text":"Ozone-depleting recovery exemption applies below three kilograms of nominal refrigerant charge.","evidenceIds":["e4"]},{"text":"Chapter exclusion for hermetically sealed refrigeration systems of 500 W installed motive power or less.","evidenceIds":["e7"]}],"limitations":["The text still cites Regulation (EU) No 517/2014, Regulation (EC) No 1005/2009 and Implementing Regulation (EU) 2015/2067; see the currency lines below. EU-level F-gas duties are in the eu-f-gas-regulation-2024-573 propositions.","The VLAREL recognition conditions are not claimed here (see the last limitation for the records that state them); Flie could store a technician's certificate and category as the company's own data, not as verified recognition.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) shows arts. 6.8.1.1 and 6.8.1.2 still in the version from 26 November 2022, word for word the same. Later amendments were not verified against the Belgian Official Gazette.","LR5 improvement 2026-12-16 (currency of EU references): Regulation (EU) 2024/573, art. 37(1) and (5), repealed Regulation (EU) No 517/2014 and reads references to it under the correlation table of its annex X, which maps art. 4 (leak checks) to art. 5 of Regulation 2024/573 (eu-f-gas-regulation-2024-573); the EU leak-check thresholds and frequencies are not restated here. Whether Regulation (EC) No 1005/2009, cited for ozone-depleting substances, has been replaced (the wave notes name Regulation (EU) 2024/590) could not be verified because that regulation is not archived; the current ODS reference stays unknown. The Flemish text itself was not amended to the new references.","LR5 improvement 2026-12-16 (certification references): Implementing Regulation (EU) 2024/2215, art. 11, repealed Implementing Regulation (EU) 2015/2067 and reads references to it under the correlation table of its annex II (art. 3 to art. 3); its art. 3(3) carries the same two exemptions as the old art. 3(3) (brazing, soldering or welding under supervision of a certificate holder; recovery of F-gases from WEEE equipment under 3 kg and under 5 t CO2-eq in permitted premises by trained staff of the permit holder). Its art. 10 lets holders of category I to IV certificates under 2015/2067 keep using them only after upgrading to certificate A1, A2, D or E respectively; how the Flemish 'certificate of the matching category' maps to the new types was not verified (eu-fgas-certification-implementing-regulation-2024-2215).","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found the art. 6.8.1.2 chapter exclusion for hermetic systems of 500 W or less missing and the title extending the company recognition to leak checks and recovery and the trainee exemption to ozone-depleting substances; the exclusion is added with its quotation, the title follows the action and exceptions, the non-classified scope is stated with the Codex heading and the joined exception is split in two. Quotations re-checked against the archived text.","The four exemptions of art. 6.8.1.1 each say that 'het eerste lid' does not apply. The company recognition of the second paragraph is therefore not lifted by them; how it applies where an exempted person works is not stated in the article and is UNKNOWN.","VLAREL art. 57 does not define 'temporary and incidental'; whether a given provider's activity qualifies is UNKNOWN. Art. 57 exempts from obtaining the recognition; it does not say whether the provider must still hold the certificate of the matching category that VLAREM II names next to the recognition, so that is UNKNOWN. This exemption is separate from the recognition by right of holders of a certificate from another Belgian region or EEA state (VLAREL art. 32, § 2, 7°, b); see lk-253a81e8-61cd-470c-af0b-98a65d0cf544). VLAREL (flemish-vlarel-2010) is an archived Codex Vlaanderen consolidation without version IDs; art. 57 is shown from 3 May 2013 without an end date. Later amendments and the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23 (review findings of claude-20261223-rv947): added the VLAREL art. 57 exemption with its conditions, limited the four exemptions to the technician requirement and replaced the reference to the split record lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd with its successors. This revision is not yet independently reviewed.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked.","The VLAREL side (source flemish-vlarel-2010) was read later: recognition by right of refrigeration technicians per category, their registrations to the owner, the five-yearly actualisation exam, and the refrigeration company's conditions, five-year records and leak-loss notices are in lk-253a81e8-61cd-470c-af0b-98a65d0cf544, lk-5911cf88-dcb7-4f65-847b-939adb14c723, lk-e42e3712-a434-4791-9bef-c9c32a96ee9d, lk-0235126e-035f-4369-bd17-710737d820c2, lk-6e64fd9e-4903-484f-84f9-84586c33aea3 and lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e12"],"note":"Start of the archived Codex Vlaanderen version of VLAREL art. 6 (version of 11 to 31 December 2026), the latest version start among the quoted passages. VLAREM II art. 6.8.1.1 itself stands in its version from 26 November 2022. So for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version of VLAREL art. 6 ends on 31 December 2026, but its version from 1 January 2027 repeats the quoted words. No end date is shown for the other articles; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4222c590-2bb9-472a-aa66-9f30173b6555

- inputSha256: `57e4067437b39d126aa3bfffb7765da037e890554247da6899ad232d01490855`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c6a377a23b99b2fcc7d1a9f0 (cited), flemish-vlarem-ii-1995/p-e791fc1461d7638bbbc49cf2 (cited), flemish-vlarem-ii-1995/p-a04747077dacd459c98c6ed1 (cited), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-e2bccd6c7890baa89f5a9dab (context), flemish-vlarem-ii-1995/p-7aa8ed764fc42c9522e1b621 (context), flemish-vlarem-ii-1995/p-856abbf196f87981d9073c1f (cited), flemish-vlarem-ii-1995/p-efef336957444a5005b069c4 (context), flemish-vlarem-ii-1995/p-89f7035e1410b6e3a3ecc445 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4222c590-2bb9-472a-aa66-9f30173b6555","kind":"obligation","title":"VLAREM II art. 5.16.4.4.10, § 1, 8° (buried LPG tanks and underground LPG pipes at motor-fuel refuelling stations, subrubric 16.4; version from 1 October 2019): a recognised environmental expert checks at least once a year whether the cathodic protection still meets 4° (polarisation potential of -850 mV or more negative, -950 mV with sulphate-reducing bacteria; coating of at least 3 kV/mm); if not, or in doubt, the expert checks the coating's dielectric resistance, a damaged coating leads to an ultrasonic test of the tank for external corrosion, and appropriate measures are taken where needed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"Met behoud van de toepassing van subafdeling 5.17.3.3 beantwoorden de ingegraven houders of ondergrondse leidingen die vloeibaar gemaakte petroleumgassen bevatten en aangewend worden in bevoorradingsstations voor motorbrandstof aan de volgende voorwaarden:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a04747077dacd459c98c6ed1","versionStart":"2019-10-01","quote":"§ 2. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoor­raden van motorvoertui­gen die binnen het bedrijf blijven en die ter plaatse met LPG worden bevoorraad, voor­waar­den worden opgelegd die afwijken van de bepa­lin­gen van onder­havige afdeling."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"8° de erkende milieudeskundige gaat tenminste een­maal per jaar na of de kathodische bescher­ming nog aan de in sub 4° gestel­de eisen vol­doet; indien de milieudes­kundige vaststelt dat de kathodische be­scher­ming niet meer voldoet aan de bepalingen van sub 4° of indien hij twijfels heeft over de goede werking van de katho­di­sche be­scher­ming, gaat hij na of de diëlek­tri­sche weer­stand van de bekleding nog voldoet aan de in sub 4° gestelde eisen; bij vaststel­ling van bescha­diging van de bekle­ding wordt de houder ultrasoon onderzocht om na te gaan of er geen uitwen­dige corrosie is opge­tre­den; in voorko­mend geval dienen pas­sende maatre­gelen getroffen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"a) de bekleding van de houder en de ondergrondse leidin­gen heeft een diëlektrische weerstand van ten­min­ste 3 kV/mm;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"b) de kathodische bescherming is zodanig dat het te be­scher­men opper­vlak een polarisatiepotentiaal heeft van -850 mV of een meer negatieve waarde, geme­ten ten op­zichte van een Cu/Cu SO4-referen­tieëlek­tro­de; het potentiaal be­draagt -950 mV of een meer negatieve waarde, wanneer sul­faatredu­ce­rende bacte­riën in de bodem aanwezig zijn;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.0. (vanaf 2019-10-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6a377a23b99b2fcc7d1a9f0","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.10. (vanaf 2019-10-01)"}],"actor":{"text":"The recognised environmental expert carries out the check; the text does not name who commissions it, and the follow-up measures are worded passively.","evidenceIds":["e6"]},"action":{"text":"Check at least once a year whether the cathodic protection still meets the requirements of 4°; if it no longer does or its proper working is in doubt, check whether the dielectric resistance of the coating still meets 4°; where the coating is found damaged, examine the tank ultrasonically for external corrosion; where needed, take appropriate measures.","evidenceIds":["e6","e7","e8"]},"conditions":[{"text":"Applies, without prejudice to subsection 5.17.3.3, to buried tanks or underground pipes containing liquefied petroleum gases that are used in motor-fuel refuelling stations (art. 5.16.4.4.10, § 1, opening words).","evidenceIds":["e1"]},{"text":"Section 5.16.4 applies to the installations of subrubric 16.4 of the classification list (art. 5.16.4.1.1).","evidenceIds":["e2"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and loading vessels (art. 5.16.4.1.1).","evidenceIds":["e3"]},{"text":"For refuelling motor vehicles that stay within the company and are refuelled there with LPG, the environmental permit may impose conditions that depart from the provisions of section 5.16.4 (art. 5.16.4.4.10, § 2) and of subsection 5.16.4.4 (art. 5.16.4.4.0, 6°).","evidenceIds":["e4","e5"]}],"timing":[{"text":"At least once a year.","evidenceIds":["e6"]}],"quantities":[{"text":"Requirements of 4° against which the check is made: polarisation potential of -850 mV or more negative against a Cu/CuSO4 reference electrode (-950 mV or more negative with sulphate-reducing bacteria); coating dielectric resistance of at least 3 kV/mm.","evidenceIds":["e7","e8"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data, flemish-vlarem-ii-1995, SHA-256 1acee144…) as plain text; the headings of art. 5.16.4.4.0 and 5.16.4.4.10 read '(vanaf 2019-10-01)', the heading of art. 5.16.4.1.1 gives no start date ('(vanaf )'), and the passages carry no version ID. Force on the date of use, later amendments and the authentic Belgian Official Gazette text were not verified. Subsection 5.17.3.3, which § 1 leaves applicable, was not read for this record.","LR5 improvement 2026-12-24: split from the compound record lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd after blind Opus final review claude-w25-rev-b (package lp-b2d6855188f44e650d6fb369, finding f1, MAJOR) found that art. 5.16.4.4.10, § 1 joins requirements with distinct actors and triggers; this record states point 8° (yearly check of the cathodic protection and its follow-up) with the opening words of § 1, the section scope of art. 5.16.4.1.1 and the permit derogations of art. 5.16.4.4.10, § 2 and art. 5.16.4.4.0, 6°. Quotations re-checked against the archived text. The original keeps its text and history.","Who must order the check and who must take the 'appropriate measures' is not stated in 8°; the operator's general duty to keep the installation in good state (9°) is not stated here. Whether the yearly check is separate from the five-yearly check of art. 5.16.4.4.9, § 2 is not said in the text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd","evidenceIds":["e6"],"note":"Atomic successor: art. 5.16.4.4.10, § 1, 8° (yearly cathodic-protection check)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e9","e10","e1","e4","e5","e6","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.16.4.4.10 and art. 5.16.4.4.0. An earlier version may have applied before this date. The scope article 5.16.4.1.1 has no recorded start date and appears to be older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e

- inputSha256: `023922a04252448c544ae72f1c2a929ae4a996e1546646063cb24aa64e753278`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bc30cc60d5c9a4cc6a569292 (context), flemish-vlarem-ii-1995/p-2fac2781995b20d44ec1be77 (cited), flemish-vlarem-ii-1995/p-7c1088b4d3b8eaa7979a1f8f (context), flemish-vlarem-ii-1995/p-2f55ef72404561fe9459554f (cited), flemish-vlarem-ii-1995/p-57053eb67f9c0f2d108f3151 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e","kind":"obligation","title":"VLAREM II art. 5.6.1.3.9, § 2 (above-ground storage of flammable liquids, rubric 6.4, version from 1 June 2015): the contents of a leaking tank are pumped or transferred without delay into another suitable tank, spilled liquids are immobilised without delay and put into a drum intended for that purpose, and the installation holds the necessary intervention means, such as absorbent and neutralising material, overpack drums and protective equipment, to intervene at once in case of leaks, faulty packaging, spills and other incidents and limit the possible harmful consequences as far as possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2fac2781995b20d44ec1be77","versionStart":"2015-06-01","quote":"ART. 5.6.1.3.9. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f55ef72404561fe9459554f","versionStart":"2015-06-01","quote":"§2. De inhoud van een lekkende houder wordt onverwijld in een andere geschikte houder overgepompt of overgeladen. Gemorste vloeistoffen worden onverwijld geïmmobiliseerd en in een speciaal daartoe bestemd vat gebracht."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f55ef72404561fe9459554f","versionStart":"2015-06-01","quote":"In de inrichting zijn de nodige interventiemiddelen, zoals absorptie- en neutralisatiemateriaal, overmaatse vaten, beschermingsmiddelen, en dergelijke, aanwezig om in geval van lekkages, ondeugdelijke verpakking, morsen en andere incidenten dadelijk te kunnen ingrijpen om de mogelijke schadelijke gevolgen maximaal te beperken."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."}],"actor":{"text":"The operator of a store of flammable liquids classified in rubric 6.4; the paragraph is passive and names no addressee.","evidenceIds":["e1","e4"]},"action":{"text":"Pumps or transfers the contents of a leaking tank into another suitable tank without delay, immobilises spilled liquids without delay and puts them in a drum intended for that purpose, and keeps the necessary intervention means in the installation.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1).","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. 5.6.1.1.1, § 2: short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree; stores in ports, along quays or in railway yards that are intended to store such liquids regularly for a short time are subject to it.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Without delay ('onverwijld') for the leaking tank and for spills; the intervention means are present at all times so that intervention can be immediate.","evidenceIds":["e2","e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows arts. 5.6.1.3.9 and 5.6.1.3.10 in their versions from 1 June 2015 as current, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point; liquid fuels labelled GHS02 fall under rubric 17.3, for which chapter 5.17 has its own rules. The definitions and classification thresholds quoted in lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd are not repeated here; whether a particular depot, yard or site tank is classified is not concluded.","Existing-tank transitional rules (arts. 5.6.1.3.17, § 2 and 5.6.1.3.18, § 1) disapply construction and installation rules; this operational duty is not among the rules they name.","For Flie: a depot or site incident note (leak, spill) with photo and date fits Flie's existing work-order photos and notes; the company decides what it must report to whom.","LR5 improvement 2026-12-24: split from lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd, which joined art. 5.6.1.3.9 §§ 1-3 and art. 5.6.1.3.10, four duties with different triggers (design, incident, routine emptying, rainwater); two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) asked for a split. Following a GPT-6.2 review, the transport exclusion of art. 5.6.1.1.1, § 2 and its counter-exception are added (passage p-deeabd71f8da32adc8be24fc).","Research proposition reviewed by Fable against the saved texts (as part of lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd), not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 5.6.1.3.9, § 2 (leak and spill response and intervention means)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.6.1.3.9 and art. 5.6.1.1.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0

- inputSha256: `343189c4e52b127cbbb7091e105f1298e12533ae085352182a585ff7fe6f5029`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5c55f993247e4c3872de6dee (context), flemish-vlarem-ii-1995/p-ba0b0de9b2f5ff9755e3678c (cited), flemish-vlarem-ii-1995/p-1feb00f985dafda0c2b9a34d (cited), flemish-vlarem-ii-1995/p-319024e51a70d8bfa3b292e9 (context), flemish-vlarem-ii-1995/p-70c0024b3babbd976ae52dc5 (context), flemish-vlarem-ii-1995/p-7994c675b60f28b2be8bcd8a (cited), flemish-vlarem-ii-1995/p-880f808d7ad283d5f0e9d0ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0","kind":"obligation","title":"VLAREM II chapter 6.12 (arts. 6.12.1, 6.12.2 and 6.12.8): for all outdoor building, demolition and infrastructure works carried out by a contractor, the executor of the works takes the necessary measures to keep dust emissions as low as possible; the duties of arts. 6.12.2 to 6.12.7 apply from 1 January 2017","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba0b0de9b2f5ff9755e3678c","versionStart":"2016-09-05","quote":"Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1feb00f985dafda0c2b9a34d","versionStart":"2016-09-05","quote":"De uitvoerder van de werken neemt de nodige maatregelen om stofemissies tijdens bouw-, sloop- en infrastructuurwerken zo laag mogelijk te houden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7994c675b60f28b2be8bcd8a","versionStart":"2016-09-05","quote":"De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7."}],"actor":{"text":"The executor of the works (uitvoerder van de werken).","evidenceIds":["e2"]},"action":{"text":"Take the necessary measures to keep dust emissions during building, demolition and infrastructure works as low as possible.","evidenceIds":["e2"]},"conditions":[{"text":"Outdoor building, demolition or infrastructure works carried out by a contractor.","evidenceIds":["e1"]}],"timing":[{"text":"The duties of arts. 6.12.2 to 6.12.7 apply to the executor from 1 January 2017.","evidenceIds":["e3"]}],"limitations":["Chapter 6.12 sits in part 6 (conditions for non-classified installations); the source's heading records its insertion by the Flemish government decree of 18 March 2016 with effect from 5 September 2016. Who the 'uitvoerder van de werken' is when a main contractor subcontracts was not researched.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","LR5 improvement 2026-12-23: compared with the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13): its table of contents lists arts. 6.12.1, 6.12.2 and 6.12.8 as '05/09/2016 - ...' (no end date) under the chapter heading that records insertion by the Flemish government decree of 18 March 2016 (art. 168) from 5 September 2016, and the quoted wording reads the same there. The specific measures are separate records: art. 6.12.3 (lk-656bcec1-028e-4fd5-893b-60c4cf1f5396), art. 6.12.4 (lk-2e357e8a-9bf4-41df-8d25-fdf4d0ef631d), art. 6.12.6 (lk-c28ed0a5-245d-4c85-8913-53d04132c9a6) and art. 6.12.7 with annex 6.12 (lk-1ec33937-3aae-4fac-9572-6c731d53ea80); art. 6.12.5 (maintenance and control of technical installations that cause or reduce dust emissions, listed as '... - ...' in that copy) has no record. The Gazette text of the decree of 18 March 2016 was not read, and the split of the executor's duties between a main contractor and subcontractors remains unresearched.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e3"],"note":"The executor of the works must meet arts. 6.12.2 to 6.12.7 from 1 January 2017 (VLAREM II art. 6.12.8). The quoted articles stand in their version from 5 September 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-48ad296a-d2f6-4506-9564-d8983b3461f5

- inputSha256: `5e350a6eb2f10881ca16e204d831e881b0673ba08a6628282915274b3ce654e6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-83e08858f98daa37d500e100 (context), flemish-vlarem-ii-1995/p-375bf48a47d8423da93e5437 (cited), flemish-vlarem-ii-1995/p-1ca963a84c7bc9fb9dbc9d02 (cited), flemish-vlarem-ii-1995/p-ff1b6d6de8f38aedbeed046c (context), flemish-vlarem-ii-1995/p-f325ab9a0420e92926d68045 (cited), flemish-vlarem-ii-1995/p-dda17933196615c0874f8859 (context), flemish-vlarem-ii-1995/p-7c7852cc8c59ebee2e49227c (context), flemish-vlarem-ii-1995/p-a0ab3a78ce993e442259a040 (cited), flemish-vlarem-ii-1995/p-7abf0e23b10167dd5dc7bc9d (context), flemish-vlarem-ii-1995/p-3bb42b0e213471dd661c5486 (context), flemish-vlarem-ii-1995/p-b1247c6feb969ab80e2f4e4b (context), flemish-vlarem-ii-1995/p-324cd789d45b6f698ef64d1a (cited), flemish-vlarem-ii-1995/p-a524a4fb5ada49b4727ecf03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48ad296a-d2f6-4506-9564-d8983b3461f5","kind":"obligation","title":"VLAREM II art. 5.32.8.2.1.2 (version from 1 October 2019, classified swimming pools, therapy baths and natural swimming pools, rubric 32.8): § 4, first paragraph: the water inflow and outflow are designed so that there are no dead corners with stagnant water in the bath","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-375bf48a47d8423da93e5437","versionStart":"2019-10-01","quote":"ART 5.32.8.2.1.2. (vanaf 2019-10-01)\nHet bad"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f325ab9a0420e92926d68045","quote":"[Onderafdeling 5.32.8.2.1. Zwembaden, therapiebaden en natuurlijke zwembaden (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0ab3a78ce993e442259a040","versionStart":"2019-10-01","quote":"§ 4. De aan- en afvoer van het water zijn zodanig uitgevoerd dat in het bad geen dode hoeken met stagnerend water aanwezig zijn."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ca963a84c7bc9fb9dbc9d02","versionStart":"2019-10-01","quote":"Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"ART. 5.32.8.1.1. (vanaf 2024-03-09)"}],"actor":{"text":"Operator of a classified swimming pool, therapy bath or natural swimming pool (rubric 32.8); the article is worded in the passive and names no addressee.","evidenceIds":["e11","e7"]},"action":{"text":"Designs the water inflow and outflow so that the bath has no dead corners with stagnant water.","evidenceIds":["e6"]},"conditions":[{"text":"Subsection 5.32.8.2.1 covers swimming pools, therapy baths and natural swimming pools; section 5.32.8 applies to installations in rubric 32.8, except baths of hotels or apartment buildings not open to the public (art. 5.32.8.1.1, version from 9 March 2024), which must still meet the section's provisions on the water treatment system, the water quality requirements and the storage of chemicals.","evidenceIds":["e12","e7","e8"]}],"timing":[{"text":"For indoor swimming pools and therapy baths first permitted before 1 October 2019 the article applies from 1 October 2022; that date has passed.","evidenceIds":["e13"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","Read in the Codex copy of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.32.8.2.1.2 in its version from 1 October 2019 and art. 5.32.8.1.1 in its version from 9 March 2024. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passages p-7eb144a37f7e7545035c20ee and p-b09df2fa23cdb08b9185d02c) lists them only as '(01/10/2019 - ...)' and '(09/03/2024 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text, the classification rubric and any permit-specific conditions were not checked.","Register entry: the environmental permit conditions of a classified installation (REG-21d350fa). The rules bind the operator; a contractor who builds or renovates such a pool is bound only through the operator's order.","LR5 improvement 2026-12-23: split from the compound record lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states § 4, first paragraph (no dead corners). Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d","evidenceIds":["e6"],"note":"Atomic successor: art. 5.32.8.2.1.2, § 4, first paragraph (no dead corners)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-09","evidenceIds":["e14","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.32.8.1.1 (scope), the latest version start among the quoted passages. Art. 5.32.8.2.1.2 itself stands in its version from 1 October 2019; for indoor pools and therapy baths first permitted before that date it applies from 1 October 2022. So for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4adcb8ed-93fe-4789-bd92-420914f986b9

- inputSha256: `51d7acc54a9a848e1dd719d6d5afa8cafac26d2ae4ad7edbadf6c4bf1df09229`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-508ee31959387dcf8bf1b521 (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (cited), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-fb5bc78eb57f5bc59ee7b01a (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-dba01d42fe7e97d7493dfb54 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-67215c4bd8760ce2f1571957 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-cd45e198db8686fbdd1d25f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4adcb8ed-93fe-4789-bd92-420914f986b9","kind":"definition","title":"VLAREM II art. 3.2.3.1 (version from 4 October 2014; section 3.2.3, transitional rules for storage of dangerous products and flammable liquids after the CLP adaptation): for that section, 'existing storage of dangerous products and flammable liquids' is storage that was permitted for the products or liquids concerned on 1 June 2015 or for which an environmental permit application or a notification of a minor change for them was filed before 1 June 2015; storage in class 3 installations that, on 1 June 2015, had been put into service for them (was in service on that date) and was notified before 1 June 2015; or storage present on 1 June 2015 that becomes subject to a permit or notification under rubric 6.4 or rubric 17 as applicable from 1 June 2015","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"ART. 3.2.3.1. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015."},{"id":"e6","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-dba01d42fe7e97d7493dfb54","quote":"Aan hoofdstuk 3.2 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt een afdeling 3.2.3, die bestaat uit artikel 3.2.3.1 tot en met 3.2.3.4 toegevoegd, die luidt als volgt:"},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-67215c4bd8760ce2f1571957","quote":"Art. 3.2.3.1. Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:"}],"actor":{"text":"The operator of storage of dangerous products or flammable liquids, for the application of section 3.2.3.","evidenceIds":["e2"]},"action":{"text":"Storage counts as 'existing storage of dangerous products and flammable liquids' for section 3.2.3 if it falls under one of the three cases of art. 3.2.3.1.","evidenceIds":["e2"]},"conditions":[{"text":"Case 1°: on 1 June 2015 the storage was permitted for the products or liquids concerned, or an environmental permit application or a notification of a minor change for them had been filed before 1 June 2015.","evidenceIds":["e3"]},{"text":"Case 2°: for installations classified in class 3, the storage had, on 1 June 2015, been put into service for the products or liquids concerned ('op 1 juni 2015 ... in bedrijf is gesteld', that is, it was in service on that date) and had been notified before 1 June 2015.","evidenceIds":["e4"]},{"text":"Case 3°: the storage was present on 1 June 2015 and becomes subject to a permit or notification under rubric 6.4 or rubric 17 as applicable from 1 June 2015.","evidenceIds":["e5"]}],"timing":[{"text":"Article version from 4 October 2014; art. 3.2.3.1 was inserted by art. 60 of the Flemish government decree of 16 May 2014.","evidenceIds":["e1","e6","e7"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026, carried over from lk-3743e9a6): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 3.2.3.1 (version from 4 October 2014), art. 3.2.3.2 (version from 4 October 2014), art. 3.2.3.3 (version from 5 September 2016) and art. 3.2.3.4 (version from 4 October 2014) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Rubrics 6.4 and 17 of the classification list are not quoted here (see lk-1c56c10c and lk-a8c8df04 for their thresholds); whether a particular store is 'existing' is not concluded. Origin: art. 60 of the Flemish government decree of 16 May 2014 adapting environmental decrees to the CLP Regulation (flemish-environment-clp-technical-update-decree-2014-05-16, read) added section 3.2.3, consisting of arts. 3.2.3.1 to 3.2.3.4, to chapter 3.2; the inserted art. 3.2.3.1 has the wording quoted here (e6, e7). The archived copy of that decree gives no date in the heading of art. 60 ('vanaf' is blank); the article version date of 4 October 2014 comes from the VLAREM II consolidation.","The definition is used by arts. 3.2.3.2 to 3.2.3.4 (lk-5c921a57, lk-529e9ceb, lk-d2604189) and by the third paragraph of art. 3.1.1 § 5 (lk-8aa2aafe).","For Flie: a company that keeps an older depot fuel or chemical store could record the permit or notification date as its own permit data; Flie must not decide whether storage is 'existing'.","LR5 improvement 2026-12-23: split from the compound record lk-3743e9a6-f647-4ec1-a247-d8727da5766f, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined four independently amendable articles of section 3.2.3; this record states the art. 3.2.3.1 definition. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after a blind Opus initial review (claude-w25-rev-a, package lp-29312abc7e2d9c96e7ea0a32), the origin of art. 3.2.3.1 in art. 60 of the archived decree of 16 May 2014 is cited and quoted, and case 2° says that the storage was in service on 1 June 2015 rather than suggesting commissioning on that day.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3743e9a6-f647-4ec1-a247-d8727da5766f","evidenceIds":["e2"],"note":"Atomic successor: art. 3.2.3.1 (definition of existing storage)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 3.2.3.1, inserted by art. 60 of the Flemish Government decree of 16 May 2014. The definition looks at the situation on 1 June 2015, so it had practical effect only from that day."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4cc88f44-1e63-4c0c-b51a-a86728784161

- inputSha256: `135ac74412b8cff365947aec4925e99f683d2f726aa11dd20d705d1e527757ab`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4411380cae45dd9afbe2dacc (context), flemish-vlarem-ii-1995/p-7731d5b223eff5621f830f7f (cited), flemish-vlarem-ii-1995/p-7342487f745b6fe9297611e4 (context), flemish-vlarem-ii-1995/p-7dd52f5af161c5e386c953b0 (context), flemish-vlarem-ii-1995/p-8c6590ee880f7a94eb9e9b61 (cited), flemish-vlarem-ii-1995/p-89e4683ae3557a04d5534fc0 (context), flemish-vlarem-ii-1995/p-6989e4aff26ab555d3b2a62b (context), flemish-vlarem-ii-1995/p-fa3cdc80bb33c92285de2833 (cited), flemish-vlarem-ii-1995/p-cea91233db06dd29c3064a5c (context), flemish-vlarem-ii-1995/p-7a35ec4dea494716b8d145bf (context), flemish-vlarem-ii-1995/p-2f86736cd593167aa248f475 (cited), flemish-vlarem-ii-1995/p-499c57cce53305d51c239173 (cited), flemish-vlarem-ii-1995/p-c4880f4c17af41a37506e2ed (context), flemish-vlarem-ii-1995/p-4140b83a8ad20e7b1d9dadf6 (context), flemish-vlarem-ii-1995/p-3d112a522461e64f6d17efe1 (cited), flemish-vlarem-ii-1995/p-9b5a378b2a2061b2b0f0841c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4cc88f44-1e63-4c0c-b51a-a86728784161","kind":"prohibition","title":"VLAREM II art. 4.2.2.1 (version from 23 February 2017), industrial wastewater without hazardous substances: industrial wastewater discharged under section 4.2.2, into surface water or the public sewer, may not contain substances of annex 2C (or of its families and groups) in concentrations above the classification criteria in the column 'indelingscriterium GS' of annex 2.3.1, art. 3, nor any other substance at a level harmful to human health, flora or fauna; for discharge into surface water the same applies to substances that can cause eutrophication; annex 2C substances may be discharged in concentrations higher than those criteria only where the permit sets emission limits for them (art. 4.2.3.1, 3°); both articles say 'hoger dan' (higher than) while the annex 2.3.1 legend makes the criterion the concentration from which ('vanaf wanneer') the water counts as industrial wastewater with hazardous substances, so a concentration exactly equal to a criterion is not settled by the text","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7731d5b223eff5621f830f7f","versionStart":"2017-02-23","quote":"ART. 4.2.2.1. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7731d5b223eff5621f830f7f","versionStart":"2017-02-23","quote":"Het onder deze afdeling bedoelde bedrijfsafvalwater, ongeacht of het in gewone oppervlak-tewateren dan wel in de openbare riolering wordt geloosd, mag binnen de in art. 1.1.2. gegeven omschrijving, geen stoffen bevatten in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, die conform bijlage 2C als gevaarlijke stof zijn te beschouwen of die behoren tot de families en groepen van stoffen vermeld in deze bijlage 2C,"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7731d5b223eff5621f830f7f","versionStart":"2017-02-23","quote":"noch enige andere stoffen met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, van de flora of de fauna."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7731d5b223eff5621f830f7f","versionStart":"2017-02-23","quote":"Hetzelfde geldt eveneens voor de lozing in oppervlaktewateren van stoffen die eutrofiring van de ontvangende wateren kunnen veroorzaken."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c6590ee880f7a94eb9e9b61","quote":"Afdeling 4.2.2. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa3cdc80bb33c92285de2833","versionStart":"2019-01-01","quote":"4° kolom \"Indelingscriterium GS\": de concentratie vanaf wanneer het afvalwater beschouwd moet worden als \"bedrijfsafvalwater met gevaarlijke stoffen\";"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f86736cd593167aa248f475","versionStart":"2017-02-23","quote":"LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN AQUATISCH MILIEU"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f86736cd593167aa248f475","versionStart":"2017-02-23","quote":"7) | metalen en metaalverbindingen"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f86736cd593167aa248f475","versionStart":"2017-02-23","quote":"5) | persistente koolwaterstoffen en persistente en bioaccumuleerbare organische toxische stoffen"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-499c57cce53305d51c239173","versionStart":"2017-02-23","quote":"Lijst II omvat de stoffen, vermeld in artikel 3, in de kolom ‘Parameter’, van bijlage 2.3.1 van titel II van het VLAREM."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d112a522461e64f6d17efe1","versionStart":"2019-01-01","quote":"3° Van de gevaarlijke stoffen als bedoeld in bijlage 2C, mogen in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, enkel die stoffen worden geloosd waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrenswaarden zijn vastgesteld overeenkomstig het bepaalde in art. 2.3.6.1."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d112a522461e64f6d17efe1","versionStart":"2019-01-01","quote":"ART. 4.2.3.1. (vanaf 2019-01-01)"}],"actor":{"text":"The operator of a classified installation that discharges industrial wastewater without hazardous substances (section 4.2.2), into ordinary surface water or the public sewer.","evidenceIds":["e2","e5"]},"action":{"text":"Ensures that the discharged industrial wastewater contains no annex 2C substances above the classification criteria (GS column of annex 2.3.1, art. 3) and no other substance at a level harmful to human health, flora or fauna.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The annex 2.3.1 legend describes the GS classification criterion as the concentration from which ('vanaf wanneer') wastewater must be treated as 'industrial wastewater with hazardous substances', while art. 4.2.2.1 and art. 4.2.3.1, 3° use concentrations 'hoger dan' (higher than) the criteria; the texts do not say which applies at a concentration exactly equal to a criterion.","evidenceIds":["e6","e2","e11"]},{"text":"Annex 2C covers, among others, list I families and groups such as metals and metal compounds and persistent hydrocarbons, and list II the substances named in the 'Parameter' column of annex 2.3.1, art. 3.","evidenceIds":["e7","e8","e9","e10"]},{"text":"For discharge into surface water, the ban also covers substances that can cause eutrophication of the receiving water.","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. 4.2.3.1, 3°: hazardous substances of annex 2C above the GS criteria may be discharged only where the environmental permit sets emission limits for them; such water then falls under section 4.2.3, not 4.2.2.","evidenceIds":["e11"]}],"limitations":["Written in the phase 2 follow-up of batch P1-080 (9 December 2026), which resolves the report's open point that art. 4.2.2.1 (assigned passage p-7731d5b223eff5621f830f7f, package rq-8f4beda718ca93cf4f8ba0a754dc463a) needed annexes 2C and 2.3.1. Context passages of flemish-vlarem-ii-1995: the table of contents (section 4.2.2 heading), annex 2C (p-2f86736cd593167aa248f475, p-499c57cce53305d51c239173), annex 2.3.1 art. 3 § 4 legend (p-fa3cdc80bb33c92285de2833) and art. 4.2.3.1 (p-3d112a522461e64f6d17efe1).","Source: Codex Vlaanderen open-data consolidation of VLAREM II archived as plain text; the passages carry no version ID. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.2.2.1 (from 23 February 2017), annex 2 with annex 2C (from 23 February 2017), annex 2.3.1 art. 3 (from 1 January 2019) and art. 4.2.3.1 (from 1 January 2019) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.2.2.1, art. 4.2.3.1, annex 2 with annex 2C or annex 2.3.1. The industrial-emissions decree replaces rubric 3.6 of the classification list (waste-water treatment installations, art. 41, 43°) and adds art. 4.2.1.4 (account taken of an external treatment plant when emission limits for indirect discharges are set in a permit); neither changes the rule quoted here. The versions from 23 February 2017 come from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 215 (p-e4d33f4c05e832596a7fbe87) only deletes the words 'van titel II van het Vlarem' from art. 4.2.2.1, and its art. 544 (p-a03333d2323e911495279edd) inserts annex 2 into VLAREM II, but the archived copy holds only the headings of that decree's annexes, not their text. The decree behind the versions from 1 January 2019 of art. 4.2.3.1 and annex 2.3.1, art. 3 is not archived, and the decrees that wrote the rest of art. 4.2.2.1 were not traced in the archive, so that wording and the text of annex 2 with annex 2C still rest on Codex.","The per-substance GS values (for example for benzene, metals or mineral oil) are in the long table of annex 2.3.1, art. 3, parts 1 to 5, which was read only for its legend; no value is proposed here. § 3 of that article adds that where a criterion is below the reporting limit of annex 4.2.5.2, the reporting limit applies. The quoted article text contains extraction artefacts ('oppervlak-tewateren', 'eutrofiring'); quotes keep them.","Scope: section 4.2.2 applies to discharges of classified installations; whether a company's vehicle or machine wash area or yard drainage is a classified discharge (rubric 3 of the classification list) was not checked. The general discharge limits of art. 4.2.2.1.1 (surface water) and 4.2.2.3.1 (public sewer, see lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725) apply alongside.","For Flie: if a depot has a wash bay with a discharge permit, Flie could hold the permit and any sampling reports as documents; Flie must not judge whether water contains hazardous substances.","LR5 improvement 2026-12-23: the equality case is recorded as unresolved, after a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c): arts. 4.2.2.1 and 4.2.3.1, 3° speak of concentrations 'hoger dan' the GS criteria, the legend of annex 2.3.1, art. 3, § 4, 4° of the concentration 'vanaf wanneer' the water counts as industrial wastewater with hazardous substances. No reading is chosen here; a concentration equal to a criterion needs the company's own decision or an authoritative answer before any discharge or classification rule is built on it. The Codex consolidation of 13 December 2026 lists art. 4.2.2.1 as '23/02/2017 - ...' and art. 4.2.3.1 as '01/01/2019 - ...' (no end date).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e12","e6","e11"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 4.2.3.1 and annex 2.3.1, art. 3, the latest version start among the quoted passages. Art. 4.2.2.1 itself and annex 2C stand in their versions from 23 February 2017. So for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14

- inputSha256: `be4e4359012d2830e1a3af315d316ea76e892fe397e9f2ff2ce54093ff1149c2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c39c298723d08d9be2fb5b34 (context), flemish-vlarem-ii-1995/p-2ab328d4b08fb733dae4bd93 (cited), flemish-vlarem-ii-1995/p-04b9574253140d50a1312347 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-8a3f2bbbb5eb8d9759824ae6 (context), flemish-vlarem-ii-1995/p-44e9973dcf21be4c7b1a2020 (cited), flemish-vlarem-ii-1995/p-38541cd67662003d455be2d0 (context), flemish-vlarem-ii-1995/p-c010b21e46f8964f1d336461 (context), flemish-vlarem-ii-1995/p-4618df812c03922a2eee3461 (cited), flemish-vlarem-ii-1995/p-5d2ef5fe76f7d45d0855075e (cited), flemish-vlarem-ii-1995/p-e1961126c2102ffaadb4764c (cited), flemish-vlarem-ii-1995/p-14bb781225c6837ce1709d66 (context), flemish-vlarem-ii-1995/p-8a8d08413bff1aae8efb638f (cited), flemish-vlarem-ii-1995/p-030301d4f9e9ab5b88e93c49 (cited), flemish-vlarem-ii-1995/p-0751baa7d49015bbe83d08cf (context), flemish-vlarem-ii-1995/p-ccc2a32aaa60b4b0a82f8207 (context), flemish-vlarem-ii-1995/p-7c562769709e03d36e1ee5c1 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (cited), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (cited), flemish-vlarem-ii-1995/p-0f953bc9c6a25f629f47bff2 (context), flemish-vlarem-ii-1995/p-506eade7d1273ebd5b0ea34a (cited), flemish-vlarem-ii-1995/p-cb9b329b7f66f0dbfae1c07d (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14","kind":"obligation","title":"VLAREM II art. 5.6.1.3.8 (above-ground storage of flammable liquids): unless the environmental permit provides otherwise, tanks stand at least 0.5 m from each other and at least half their height from the inner walls of the bund or the foot of the dykes; the second distance lapses for storage of dangerous liquids in double-walled tanks, tanks with a ring jacket or equivalent shielding that makes leaked liquid end up inside the bund, and for storage of flammable liquids with a flash point above 100 °C or of extra heavy fuel oil regardless of flash point, with a viscosity sufficient for leaked liquid to end up inside the bund; existing tanks and tanks first classified on 1 June 2015 follow transitional rules (arts. 5.6.1.3.17 and 5.6.1.3.18)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ab328d4b08fb733dae4bd93","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bedraagt de afstand tussen de houders onderling ten minste 0,5 m en tussen de houders en de binnenwanden van de inkuiping of de onderkant van de dammen ten minste de helft van de hoogte van de houders."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ab328d4b08fb733dae4bd93","versionStart":"2017-02-23","quote":"Deze laatste verplichting vervalt:\n1° bij opslag van gevaarlijke vloeistoffen in dubbelmantelhouders of houders met ringmantel of een gelijkwaardige afscherming, die er voor zorgt dat eventuele lekvloeistof binnen de inkuiping terechtkomt, of\n2° bij opslag van brandbare vloeistoffen met een vlampunt van meer dan 100 °C of extra zware stookolie, ongeacht het vlampunt, en een voldoende viscositeit waardoor de eventuele lekvloeistof binnen de inkuiping terechtkomt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44e9973dcf21be4c7b1a2020","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44e9973dcf21be4c7b1a2020","versionStart":"2026-11-03","quote":"| 1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4618df812c03922a2eee3461","versionStart":"2019-10-01","quote":"ART. 5.6.1.3.17. (vanaf 2019-10-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5d2ef5fe76f7d45d0855075e","versionStart":"2019-10-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1961126c2102ffaadb4764c","versionStart":"2019-10-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-030301d4f9e9ab5b88e93c49","versionStart":"2019-10-01","quote":"§6. In afwijking van paragraaf 4, voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a8d08413bff1aae8efb638f","versionStart":"2019-10-01","quote":"§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b0bd9ce08a897a0098c7b03","versionStart":"2017-02-23","quote":"ART. 5.6.1.3.18. (vanaf 2017-02-23)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-506eade7d1273ebd5b0ea34a","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1, voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ecec0351acc30204b3b3fd4","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."}],"actor":{"text":"The operator of a classified installation storing flammable liquids in above-ground containers.","evidenceIds":["e1"]},"action":{"text":"Keep the stated distances between containers and between containers and the bund walls.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.6.1 applies to storage places for flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1).","evidenceIds":["e3"]},{"text":"Rubric 6.4 (classification list, version from 3 November 2026) covers storage places for flammable liquids from a total capacity of 200 litres; its lowest class excludes joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels at a property used mainly as a dwelling.","evidenceIds":["e4","e5"]},{"text":"Liquid fuels labelled with GHS02 are not within this section: the rubric 17 note classifies liquid fuels without the GHS02 pictogram under rubric 6.4 instead of rubric 17.3, so GHS02-labelled fuels stay under rubric 17.3 and chapter 5.17, whose art. 5.17.4.3.8 sets the parallel spacing (lk-ee62cb3a-f326-47d0-8b3c-314e4649cc38).","evidenceIds":["e15"]}],"exceptions":[{"text":"Other provisions in the environmental permit.","evidenceIds":["e1"]},{"text":"The distance to the bund walls (not the 0.5 m between tanks) lapses for storage of dangerous liquids in double-walled tanks, tanks with a ring jacket or equivalent shielding that makes any leaked liquid end up inside the bund (second subparagraph, 1°).","evidenceIds":["e2"]},{"text":"The distance to the bund walls also lapses for storage of flammable liquids with a flash point above 100 °C, or of extra heavy fuel oil regardless of its flash point, with a viscosity sufficient for any leaked liquid to end up inside the bund (second subparagraph, 2°).","evidenceIds":["e2"]},{"text":"Existing tanks (art. 5.6.1.3.17, § 1: tanks whose operation was permitted on 1 January 1993 or whose permit renewal was then pending, tanks in use on 1 September 1991 that were not classified under title I of the General Regulation for Labour Protection, and tanks notified before 1 July 1993 under title I of VLAREM): the distance and prohibition rules do not apply to them (§ 2), but in derogation from § 4 existing tanks that are not part of a tank park had to comply with art. 5.6.1.3.8 by 1 January 2003 (§ 6). Read together, this suggests that the exemption from art. 5.6.1.3.8 remains only for existing tanks that are part of a tank park; the text does not say so expressly.","evidenceIds":["e6","e7","e8","e9"]},{"text":"When an existing tank is replaced, the new tank meets all rules of the chapter except the separation distances (art. 5.6.1.3.17, § 5); the text does not say whether the spacing of art. 5.6.1.3.8 counts as a separation distance.","evidenceIds":["e10"]},{"text":"Above-ground tanks not classified before 1 June 2015 and classified in rubric 6.4 from that date: the distance and prohibition rules and the separation distances do not apply (art. 5.6.1.3.18, § 1), but those that are not part of a tank park comply with art. 5.6.1.3.8 by 1 June 2020 at the latest, unless the permit says otherwise (§ 4); a replacement tank meets all rules of the section except the distance and prohibition rules and the separation distances (§ 2).","evidenceIds":["e11","e12","e13","e14"]}],"quantities":[{"text":"At least 0.5 m between containers; at least half the container height between containers and the bund's inner walls.","evidenceIds":["e1"]}],"limitations":["The article belongs to subsection 5.6.1.3 (above-ground storage of flammable liquids) per the source's table of contents, which shows this version (from 23 February 2017) as current; other articles of the subsection have versions from 1 January 2025. Art. 5.6.1.3.7 sets the bund capacity and art. 5.6.1.3.1 exempts double-walled containers with permanent leak detection from the bund; they are not claimed here. Art. 5.6.1.1.1, § 2 excludes short storage linked to transport.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","LR5 improvement 2026-12-23: the two exceptions of the second subparagraph now keep their exact qualifiers (dangerous liquids; ring jacket or equivalent shielding; regardless of flash point; sufficient viscosity), after a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c); the transitional rules of arts. 5.6.1.3.17, §§ 1, 2, 5 and 6, and 5.6.1.3.18, §§ 1, 2 and 4, and the rubric 17.3 boundary for GHS02 fuels were added after a blind Opus initial review (claude-w25-rev-a). Art. 5.6.1.3.18, § 7 (tanks permitted under the former rubrics 17.2 or 17.3 before 1 June 2015) was read but not claimed. The Codex consolidation of 13 December 2026 lists art. 5.6.1.3.8 as '23/02/2017 - ...', art. 5.6.1.3.17 as '01/10/2019 - ...' and art. 5.6.1.3.18 as '23/02/2017 - ...' (no end date).","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e5","e15"],"note":"Start of the archived Codex Vlaanderen version of rubrics 6.4 and 17 of the classification list (annex 1 of VLAREM II), the latest version start among the quoted passages. Art. 5.6.1.3.8 itself stands in its version from 23 February 2017. So for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5023e19c-639d-49f0-9051-89ff3c3ce65b

- inputSha256: `bdb9bfa6a220ca1722ab1b4a319c8bbdb9b20f6cffeb2fd5f6ae43d7fbd3d428`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-88ac6cdbf5634a15a1417559 (context), flemish-vlarem-ii-1995/p-7031adb5640329e6c78901f1 (cited), flemish-vlarem-ii-1995/p-c67e0db8ea46bb7d9310854e (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context), flemish-vlarem-ii-1995/p-26aca010dd1b4f3d13163a56 (context), flemish-vlarem-ii-1995/p-71769b721271d454f9ad3a02 (cited), flemish-vlarem-ii-1995/p-28087a67bb3a6c2f77d3d958 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5023e19c-639d-49f0-9051-89ff3c3ce65b","kind":"obligation","title":"Groundwater extraction, damage to nearby buildings (VLAREM II art. 6.9.1.1bis, from 1 October 2019): the user of a groundwater extraction that is not classified (chapter 6.9, art. 6.9.0.1) takes all precautions to avoid damage to immovable property within the extraction's radius of influence","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7031adb5640329e6c78901f1","versionStart":"2019-10-01","quote":"De gebruiker van de grondwaterwinning neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedstraal van een grondwaterwinning te vermijden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71769b721271d454f9ad3a02","quote":"De exploitant neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedsstraal van een grondwaterwinning te vermijden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7031adb5640329e6c78901f1","versionStart":"2019-10-01","quote":"ART 6.9.1.1bis. (vanaf 2019-10-01)"}],"actor":{"text":"The user ('gebruiker') of a groundwater extraction.","evidenceIds":["e1"]},"action":{"text":"Take all precautions to avoid damage to immovable property (buildings, structures) within the radius of influence of the groundwater extraction.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 6.9 applies to non-classified ('niet ingedeelde') discharges into groundwater, groundwater extraction and drilling (art. 6.9.0.1), in part 6 of VLAREM II on non-classified installations. A classified groundwater extraction (chapter 5.53, 'Winning van grondwater') is outside chapter 6.9; for it art. 5.53.1.3 puts a parallel duty on the operator.","evidenceIds":["e2","e3"]},{"text":"Applies within the radius of influence ('invloedstraal') of the extraction; the provision gives no distance or method to determine that radius.","evidenceIds":["e1"]}],"limitations":["Chapter 6.9 sits in part 6 of VLAREM II (environmental conditions for non-classified installations). Whether construction dewatering ('bemaling') of a given site is a classified extraction under the classification list (annex 1 to VLAREM II), and so falls under chapter 5.53 instead of chapter 6.9, depends on facts and on the classification thresholds and exemptions, which were not read here.","The provision states a duty of care but no specific measure (monitoring of settlement, condition surveys, recharge); what counts as 'all precautions' is not defined here.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","LR5 improvement 2026-12-23: the chapter 6.9 scope (art. 6.9.0.1) is now a condition and the classified counterpart is named, after a blind Opus initial review (claude-w25-rev-b): art. 5.53.1.3 makes the operator ('exploitant') of a classified extraction take all precautions against damage to immovable property within the radius of influence and, where settlement-sensitive soils such as peat may be drained, have a condition survey made at its own cost before the extraction is put into use of the constructions in such soils whose stability drainage endangers within the zone of influence; settlement markers are fitted on those constructions and levelled against a reference point outside that zone. That article is shown without a start date ('vanaf ' in flemish-vlarem-ii-1995, '... - ...' in the copy of 13 December 2026) and has no record of its own. The earlier note that a dewatering may fall under 'both' chapters was dropped. Art. 6.9.0.1 is also stated in lk-3891b22d-79b7-46bd-be93-370db8d51c25. The Codex consolidation of 13 December 2026 lists art. 6.9.0.1 as '05/03/2010 - ...' and art. 6.9.1.1bis as '01/10/2019 - ...' (no end date).","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e4","e1"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 6.9.1.1bis, the latest version start among the quoted passages. The scope article 6.9.0.1 stands in its version from 5 March 2010. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-ffe9be45f2f62c8b7147f165 (context by lk-30789505-2d6e-4d0c-9ed6-b9e54abeb9af)

```text
§3. De opvanginrichtingen en de opvangputten worden regelmatig, en ten minste na elke calamiteit, geledigd. De verkregen afvalstroom wordt op een aangepaste manier verwijderd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-a334472ec31e9aea66d0eefe (cited by lk-30789505-2d6e-4d0c-9ed6-b9e54abeb9af)

```text
ART. 5.17.4.3.11. (vanaf 2015-06-01)
Alle nodige maatregelen worden getroffen om het hemelwater dat zich eventueel in de inkuiping bevindt regelmatig te verwijderen.
Alvorens het hemelwater te verwijderen, verzekert de exploitant zich van de afwezigheid van het opgeslagen product in het water. Ingeval het water opgeslagen producten bevat, treft hij alle maatregelen om verontreiniging van bodem, grond- of oppervlaktewater te voorkomen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-b85f20988d718c1914a86c9c (context by lk-30789505-2d6e-4d0c-9ed6-b9e54abeb9af)

```text
ART. 5.17.4.3.13. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-30789505-2d6e-4d0c-9ed6-b9e54abeb9af, lk-3c767358-1a79-458a-9888-d8c49faa0269)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-30789505-2d6e-4d0c-9ed6-b9e54abeb9af, lk-3c767358-1a79-458a-9888-d8c49faa0269)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (context by lk-30789505-2d6e-4d0c-9ed6-b9e54abeb9af, lk-3c767358-1a79-458a-9888-d8c49faa0269)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (cited by lk-30789505-2d6e-4d0c-9ed6-b9e54abeb9af)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-30789505-2d6e-4d0c-9ed6-b9e54abeb9af)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (context by lk-30789505-2d6e-4d0c-9ed6-b9e54abeb9af)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b30bef1f81f2714c4bf3fd8f (context by lk-30789505-2d6e-4d0c-9ed6-b9e54abeb9af)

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

### flemish-vlarem-ii-1995 p-1021c5afddf735c2b3b08030 (cited by lk-30789505-2d6e-4d0c-9ed6-b9e54abeb9af)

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

### flemish-vlarem-ii-1995 p-68dbc574365c1f8526a3cffe (context by lk-30789505-2d6e-4d0c-9ed6-b9e54abeb9af)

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

### flemish-vlarem-ii-1995 p-bdc475b9562c224d0e22ab6a (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
§ 4. ...
```

### flemish-vlarem-ii-1995 p-94066e064927facce81dce4f (cited by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c)

```text
§5. In de inrichting voor de opslag en verwerking van afvalstoffen mogen alleen die afvalstoffen worden aanvaard die uitdrukkelijk vermeld zijn in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit niet bepaald is welke afvalstoffen opgeslagen en verwerkt kunnen worden, is de vergunning beperkt tot de afvalstoffen die in de aanvraag zijn vermeld.
In de inrichting voor de opslag en verwerking van afvalstoffen mogen alleen die behandelingen worden uitgevoerd waarvoor de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit niet bepaald is welke behandelingen kunnen worden toegepast, is de vergunning beperkt tot de behandelingen die in de aanvraag zijn vermeld.
De exploitant is verantwoordelijk voor de aanvaarding van de afvalstoffen. De aanvaarding van de afvalstoffen gebeurt op basis van de door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit toegelaten afvalstoffen en steunt op de technische verwerkbaarheid van de afvalstoffen in de inrichting en, indien nodig en relevant, op regelmatige afvalstoffenanalyses en/of -testen.
De exploitant controleert de aangevoerde afvalstoffen op hun herkomst, oorsprong, aard en hoeveelheid. Elke vracht dient minstens visueel genspecteerd. Bij vaststelling van non-conformiteiten moet de exploitant handelen volgens een interne non-conformiteitsprocedure. De exploitant bevestigt elke aanvaarde aflevering van afvalstoffen schriftelijk. In geval van stortplaatsen stelt de exploitant, onverminderd het bepaalde in Verordening (EEG) nr. 259/93, de toezichthoudende overheid onverwijld in kennis van een weigering afvalstoffen op zijn stortplaats te aanvaarden.
```

### flemish-vlarem-ii-1995 p-37ffb3f522f0759e42209a97 (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c)

```text
§ 6. De hoeveelheid aangevoerde, verwerkte, opgeslagen en afgevoerde afvalstoffen moet kunnen worden getotaliseerd. Op vraag van de toezichthouder moeten de totalen op basis van de rubrieknummers van de afvalstoffencatalogus binnen de kortste tijd kunnen worden meegedeeld.
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-516a3862efc1c268a557b9e6 (cited by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd.
```

### flemish-vlarem-ii-1995 p-2f3a8665f4e0fdefa9d18311 (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
§ 4. De hierna volgende algemene uitbatingsvoorwaarden worden, naargelang het type inrichting, aangevuld door de voorwaarden, opgenomen onder de afdelingen 5.2.2. (inrichtingen voor het opslaan en behandelen van afvalstoffen), 5.2.3. (verbrandingsinrichtingen voor afvalstoffen), 5.2.4. (stortplaatsen voor afvalstoffen in of op de bodem) en 5.2.5. (mono-stortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net).
```

### flemish-vlarem-ii-1995 p-a6f6c27e7fe7fd740188e995 (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
§5. Dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, worden verzameld, behandeld en afgevoerd overeenkomstig de voorschriften van verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-5df3a91da09e0d979d427f31 (cited by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-829ca3649e674234ee115dee (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
ART. 5.2.2.3ter.1. (vanaf 2014-10-04)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.3, e), 2.2.3, f), 2.3.3,a) en 2.3.7,d) van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d962927103e28698ba772ae8 (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c)

```text
| e) | | 4° | | | | | meer dan 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 1 | O,T | N | | B
2.2.2. | opslag en mechanische behandeling van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen. Het is onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven. Het persen van papier, karton, textiel, kunststoffen, rubber en metaal in een perscontainer op de plaats van inzameling (containerpark) van die afvalstoffen wordt in deze context niet beschouwd als een behandeling van afvalstoffen.
2.2.2. | a) | | inerte afvalstoffen, met een opslagcapaciteit van:
2.2.2. | a) | | 1° | | | | | maximaal 1000 m3 | | | | | | 2 | O,T | | | A
2.2.2. | a) | | 2° | | | | | meer dan 1000 m3 | | | | | | 1 | O,T | B | M2 | A
2.2.2. | b) | | niet-gevaarlijke afvalstoffen uit 2.2.1.c, met een opslagcapaciteit van:
2.2.2. | b) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | b) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | c) | | niet-gevaarlijk schroot, met een opslagcapaciteit van:
2.2.2. | c) | | 1° | | | | | maximaal 10 ton | | | | | | 3 | | | | O
2.2.2. | c) | | 2° | | | | | meer dan 10 ton tot en met 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | c) | | 3° | | | | | meer dan 100 ton tot en met 500 ton | | | | | | 2 | O,T | B | | B
2.2.2. | | | 4° | | | | | meer dan 500 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | d) | | voertuigwrakken met een opslagcapaciteit van:
2.2.2. | d) | | | | | | | uitzonderingen:
2.2.2. | d) | | | | | | | 1° | | | | | ...
2.2.2. | d) | | | | | | | 2° | | | | | In afwijking van de algemeen geldende uitzondering, vermeld in rubriekstitel 2, is het demonteren, klieven, knippen, persen of zagen van voertuigwrakken op de plaats van de productie ingedeeld in deze rubriek 2.2.2.d).
2.2.2. | d) | | 1° | | | | | a)maximaal 25 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 3 | | | | O
2.2.2. | d) | | 1° | | | | | b) maximaal 5 ton voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 3 | | | | O
2.2.2. | d) | | 2° | | | | | a) meer dan 25 ton tot maximaal 100 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 2 | O,T | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c9e0fb7c6da089eb59498de1 (cited by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c)

```text
2.2.2. | d) | | 2° | | | | | b) meer dan 5 ton tot maximaal 100 ton voertuigwrakken die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 2 | O,T | | | A
2.2.2. | d) | | 3° | | | | | meer dan 100 ton voertuigwrakken die al dan niet vloeistoffen of andere gevaarlijke onderdelen bevatten (afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten zijn alleen afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen. | | | | | | 1 | O,T | B | M2 | B
2.2.2. | e) | | scheepssloperijen en andere sloperijen dan de sloperijen, vermeld in c) en d) | | | | | | | | | | | 1 | O,T | B | M2 | B
2.2.2. | f) | | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
2.2.2. | f) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | f) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | A
2.2.2. | g) | | andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2.2.2. | g) | | 1° | | | | | maximaal 1 ton | | | | | | 2 | O,T
2.2.2. | g) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | O,T | A | M2 | B
| h) | | afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | | | | | | | | | | | 3
2.2.3. | opslag en biologische behandeling van: plantaardig materiaal dat vrijkomt bij een particulier of op een boerderij en dat wordt gecomposteerd bij respectievelijk die particulier of op die boerderij, is geen afvalstof als de geproduceerde compost uitsluitend bestemd is voor gebruik op de eigen percelen
2.2.3. | a) | | compostering van uitsluitend groenafval met:
2.2.3. | a) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ | | | | | | 3
2.2.3. | a) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | O,T | N
2.2.3. | a) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | b) | | compostering van groente-, fruit- en tuinafval (gft-afval) met:
2.2.3. | b) | | 1° | | | | | opslag- of composteerruimte, inclusief wijkcompostering, compostpaviljoen en dergelijke, van maximaal 25 m³ | | | | | | 3
2.2.3. | b) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | b) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | c) | | compostering van organisch-biologische bedrijfsafvalstoffen:
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-a2813122220ef653add589ed (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c)

```text
2.2.3. | c) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ met uitsluitend bedrijfseigen uitgangsmateriaal | | | | | | 3
2.2.3. | c) | | 2° | | | | | andere opslag- of composteerruimte dan de opslag- en composteerruimte, vermeld in 1°, van maximaal 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | d) | | opslag en voorbehandeling van maaisel in afwachting van een nuttige toepassing met een opslagcapaciteit:
2.2.3. | d) | | 1° | | | | | tot en met 1000 m³ | | | | | | 3
2.2.3. | d) | | 2° | | | | | meer dan 1000 m³ | | | | | | 2 | O,T
2.2.3. | e) | | vergistingsinstallatie van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | | | maximaal 25 m3 | | | | | 2 | G,M,O,T, | B
2.2.3. | | | 2° | | | | | | meer dan 25 m3 | | | | | 1 | G,M,O,T | B | M2
2.2.3. | f) | | andere biologische behandelingsinstallaties van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | maximaal 25 m3 | | | | | | | 2 | G,M,O,T | B
2.2.3. | | | 2° | | | | meer dan 25 m3 | | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | g) | | biologische behandeling van gevaarlijke afvalstoffen | | | | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.4. | Dierlijke bijproducten worden beschouwd als afvalstoffen zoals vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Voor de toepassing van deze rubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011. Voor andere dierlijke bijproducten dan afvalstoffen: zie inzonderheid rubriek 45.18. Het composteren en vergisten van dierlijk afval valt onder de toepassing van rubriek 2.2.3. De verwijdering van krengen van gezelschapsdieren door begraving valt onder de toepassing van rubriek 2.3.12. De verwijdering van dierlijk afval door verbranding valt onder de toepassing van rubriek 2.3.4. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag valt onder de toepassing van rubriek 2.4.7. De bewerking en verwerking van dierlijke mest vallen onder de toepassing van de rubriek 28.3.
2.2.4. | 1° | | op- en overslag van dierlijke bijproducten | | | | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | 2° | | opslag en activiteiten van:
2.2.4. | | | a) | | | categorie 3-materiaal | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | | | b) | | | categorie 2-materiaal | | | | | | | | 1 | G,M,O,T | B | M2 | A
2.2.4. | | | c) | | | categorie 1-materiaal | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.5. | opslag en fysisch-chemische behandeling, al of niet in combinatie met een mechanische behandeling, van: Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, reduceren, regenereren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.3.2. uitzondering: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins,nabezinktanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c2125e48bb401ff99aa677e3 (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c)

```text
2.2.6. | opslag en inwendige reiniging van lege (op hun ladingsresten na) recipiënten waarin stoffen zijn opgeslagen, die getransporteerd worden over de weg, het spoor of het water, en die als afvalstoffen zijn gerangschikt bij de:
2.2.6. | a) | | inerte afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.6. | b) | | niet-gevaarlijke biologische afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.6. | c) | | andere niet-gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.2.6. | d) | | gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.2.6. | Recipiënten zijn verpakkingen, containers, laadkisten voor vervoer, vaten, tanks, tankwagens, bulkwagens, spoorwagons en scheepsruimen, exclusief kratten en rolcontainers voor niet-gevaarlijke afvalstoffen, huisvuilwagens en veegmachines.
2.2.6. | uitzondering: het wassen - bij de vuller of gebruiker - van recipiënten die bestemd en ontworpen zijn om binnen hun levensduur een aantal omlopen te maken, dat wil zeggen die opnieuw gevuld of gebruikt worden voor hetzelfde doel als waarvoor ze zijn ontworpen, is geen inrichting voor de verwerking van afvalstoffen.
2.2.6. | Uitzondering: Reinigen van scheepsruimen, waarbij, voor wat betreft het lozen door schepen van deze eigen waswaters, blijvend, voor zover cumulatief, wordt voldaan aan: 1° de lozingsvoorwaarden voorzien in het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart ondertekend te Straatsburg op 9 september 1996 (CDNI-verdrag); 2° de uitzonderingen op de losstandaarden voorzien door de havenkapiteindiensten binnen de Vlaamse havenbesturen.
2.2.7. | […]
2.2.8. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
2.2.8. | a) | | opslag in afwachting van behandeling | | | | | | | | | | | 3 | | | | A
2.2.8. | b) | | mechanische, fysisch-chemisch of biologische behandeling | | | | | | | | | | | 3 | | | | A
2.2.9. | Ontginning van een stortplaats, voor de valorisatie van gestorte afvalstoffen | | | | | | | | | | | | | 1 | G,O,M | A | M2
2.3. | opslag en verwijdering van afvalstoffen Alle inrichtingen onder 2.3 zijn inrichtingen waarin handelingen gebeuren die leiden tot de vernietiging of de definitieve opslag in of op de bodem van afvalstoffen, met uitzondering van subrubriek 2.3.11. Het verbranden en meeverbranden van afvalstoffen alsook het reinigen van recipiënten door uitbranden zijn ingedeeld onder deze rubriek 2.3, ook als die handeling als een nuttige toepassing (terugwinning van energie of stoffen) wordt beschouwd.
2.3.1. | andere opslag en mechanische behandeling dan de opslag en mechanische behandeling, vermeld in rubriek 2.3.7, van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen, onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven.
2.3.1. | a) | | niet-gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | B | M2 | A
2.3.1. | b) | | gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | A | M2 | B
2.3.2. | opslag en fysisch-chemische behandeling, al of niet in combinatie met andere mechanische behandeling dan de mechanische behandeling, vermeld in rubriek 2.3.7, van : Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, regenereren, reduceren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.2.5 . Uitzonderingen: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins, nabezinkstanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties, betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2. De opslag en behandeling van restvloeistoffen, afkomstig van het vullen en het schoonmaken van hand- en rugspuitapparatuur, is niet ingedeeld. opmerking: de behandeling van risicohoudende medische afvalstoffen die in aanmerking komen voor decontaminatie met vochtige hitte, is niet ingedeeld in rubriek 2.3.2, maar in rubriek 2.3.13.
2.3.2. | a) | | niet-gevaarlijke slibs met een opslagcapaciteit van:
2.3.2. | a) | | 1° | | | | | | | | maximaal 25 ton | | | 2 | M,O,T | A | | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-2a44b7d484f6d8240892251d (cited by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c)

```text
2.3.2. | a) | | 2° | | | | | | | | meer dan 25 ton | | | 1 | M,O,T | A | M2 | A
2.3.2. | b) | | gevaarlijke slibs | | | | | | | | | | | 1 | M,O,T | A | M2 | A
2.3.2. | c) | | afgewerkte olie | | | | | | | | | | | 1 | M,O,T | A | M2 | A
2.3.2. | d) | | organische oplosmiddelen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.3.2. | e) | | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
2.3.2. | e) | | 1° | | | | | | | | maximaal 25 ton | | | 2 | O,T | A | | A
2.3.2. | e) | | 2° | | | | | | | | meer dan 25 ton | | | 1 | O,T | A | M2 | A
2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur, met uitzondering van hand- en rugspuitapparatuur | | | | | | | | | | | 2 | O,T
2.3.2. | g) | | andere gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.3.3. | andere opslag en biologische behandeling dan de opslag en biologische behandeling, vermeld in rubriek 2.3.7, van : Uitzondering: De opslag en behandeling van restvloeistoffen, afkomstig van het vullen en het schoonmaken van hand- en rugspuitapparatuur, is niet ingedeeld.
2.3.3. | a) | | niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.3.3. | | | 1° | | | | | | | | | maximaal 25 m³ | | 2 | O,T | A
2.3.3. | | | 2° | | | | | | | | | meer dan 25 m³ | | 1 | O,T | A | M2
2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen | | | | | | | | | | | 2 | O,T
2.3.3. | c) | | andere gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | A | M2 | B
2.3.4. | opslag en verbranding of meeverbranding, al dan niet als experiment, met of zonder energiewinning en met of zonder terugwinning van stoffen van:
2.3.4. | uitzondering: De volgende activiteiten zijn niet ingedeeld:
2.3.4. | 1. | | het verbranden van de hierna vermelde stoffen in toestellen, voor de verwarming van woonverblijven en werkplaatsen, in sfeerverwarmers en gelijksoortige toestellen met een nominaal thermisch vermogen van maximaal 300 kW: onbehandeld houtafval met een watergehalte van maximaal 20%, uitgezonderd zaagsel, krullen, schaafsel, stof en spanen
2.3.4. | 2. | | het maken van vuur in openlucht indien nodig bij het beheer van bossen, als beheersmaatregel, als fytosanitaire maatregel of als onderdeel van een wetenschappelijk experiment, in overeenstemming met de bepalingen van het Bosdecreet van 13 juni 1990
2.3.4. | 3. | | het maken van vuur in openlucht in natuurgebieden, als beheermaatregel, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als fytosanitaire maatregel
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-345a43da2228d6fe427e06ef (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c)

```text
2.3.4. | 4. | | de verbranding in openlucht van plantaardige afvalstoffen, afkomstig van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als dat vanuit fytosanitair oogpunt noodzakelijk is
2.3.4. | 5. | | het verbranden van droog onbehandeld hout bij het maken van een open vuur
2.3.4. | 6. | | het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer
2.3.4. | 7. | | het verbranden van dierlijke bijproducten die worden beschouwd als afvalstoffen zoals vermeld in het Materialendecreet, in overeenstemming met de bepalingen, vermeld in artikel 7 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten
2.3.4. | 8. | | het verbranden van droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen
2.3.4.1. | opslag en verbranding van:
2.3.4.1. | a) | | Biomassa-afval :
2.3.4.1. | a) | | 1° | | | | | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval - onbehandeld houtafval,met een nominaal thermisch vermogen van:
2.3.4.1. | a) | | 1° | | | | | 1° tot en met 5 MW | | | | | | 2 | ,O,T
2.3.4.1. | a) | | 1° | | | | | 2° meer dan 5 MW | | | | | | 1 | M,O,T | B | M2
2.3.4.1. | a) | | 2° | | | | | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.1. | a) | | 2° | | | | | 1° tot en met 5 MW | | | | | | 2 | M,O,T
2.3.4.1. | a) | | 2° | | | | | 2° meer dan 5 MW | | | | | | 1 | M,O,T | B | M2
2.3.4.1. | b) | | verontreinigd behandeld houtafval | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | c) | | afgewerkte olie | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | d) | | […]
2.3.4.1. | e) | | niet-gevaarlijke huishoudelijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | f) | | niet-gevaarlijke bedrijfsafvalstoffen die vergelijkbaar zijn met huishoudelijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | g) | | vast niet-risicohoudend medisch afval | | | | | | | | | | | 1 | G,M,O,T | B | M2
2.3.4.1. | h) | | risicohoudend medisch afval en vloeibaar en pasteus niet-risicohoudend medisch afval | | | | | | | | | | | 1 | G,M,O,T | A | M2 | A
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

### flemish-vlarem-ii-1995 p-c6a377a23b99b2fcc7d1a9f0 (cited by lk-334c7319-5bca-4d73-b92a-bb9310350971, lk-4222c590-2bb9-472a-aa66-9f30173b6555)

```text
ART. 5.16.4.4.10. (vanaf 2019-10-01)
Ondergrondse houder of ondergrondse leidingen
```

### flemish-vlarem-ii-1995 p-e791fc1461d7638bbbc49cf2 (cited by lk-334c7319-5bca-4d73-b92a-bb9310350971, lk-4222c590-2bb9-472a-aa66-9f30173b6555)

```text
§ 1. Met behoud van de toepassing van subafdeling 5.17.3.3 beantwoorden de ingegraven houders of ondergrondse leidingen die vloeibaar gemaakte petroleumgassen bevatten en aangewend worden in bevoorradingsstations voor motorbrandstof aan de volgende voorwaarden:
1° de installatie, de bekleding, de kathodische be­scher­ming en de uitrus­ting van ingegraven houders worden uitgevoerd vol­gens een code van goede prak­tijk;
2° de minimumafstand in horizontale projectie gemeten, die de houders, de kranen, de kleppen, de pompen en de vulopeningen van die houders moet scheiden van elke opening van een woonlokaal, van elke opening van een werklokaal dat niet onderworpen is aan het open vuurverbod, van elke openbare weg, van elke naburige eigendom en van riolen, bedraagt 5 m;
3° de nodige voorzieningen worden getroffen om de houder en de onder­grond­se leidin­gen, tegen corrosie te beschermen; de aard en de omvang van deze voorzieningen worden bepaald door de exploitant in overleg met en op basis van het advies van een bevoegd deskundi­ge of van een milieudes­kundige erkend in de discipline bodem­cor­rosie; dit advies steunt ondermeer op een onder­zoek van de bodem­gesteld­heid, dat tenminste betrek­king heeft op de soort­ge­lijke weerstand en de zuurte­graad (pH) van de bodem, alsook het al dan niet aanwezig zijn van zwerf­stromen en sulfaat­reduceren­de bacteri­ën; in elk geval dient de houder voor­zien van een bekle­ding en van een kathodische bescher­ming;
4° de sub 3° bedoelde kathodische beschermingen dienen tenmin­ste aan volgen­de regels te voldoen:
a) de bekleding van de houder en de ondergrondse leidin­gen heeft een diëlektrische weerstand van ten­min­ste 3 kV/mm;
b) de kathodische bescherming is zodanig dat het te be­scher­men opper­vlak een polarisatiepotentiaal heeft van -850 mV of een meer negatieve waarde, geme­ten ten op­zichte van een Cu/Cu SO4-referen­tieëlek­tro­de; het potentiaal be­draagt -950 mV of een meer negatieve waarde, wanneer sul­faatredu­ce­rende bacte­riën in de bodem aanwezig zijn;
5° de houder wordt verankerd in een onvervormbare funde­ring aange­bracht op de bodem van de uitgra­ving; nadat de houder in de uitgraving is ge­plaatst en alvo­rens hij wordt bedekt gaat een erkend milieudes­kundige na of de bekle­ding van de houder nog in goede staat verkeert en de diëlek­tri­sche weer­stand tenminste gelijk is aan deze die door de bevoegde deskundige goedge­keurd is; indien dit niet het geval is, wordt de oor­zaak opgespoord en verholpen, waar­na de diëlektrische weer­stand opnieuw gemeten wordt; de houder wordt bedekt met een 50 cm dikke laag inerte en onbrandbare ge­zeefde materia­len; in­dien andere methoden van ver­ankering een gelijk­waardige waarborg verzeke­ren zijn deze eveneens toegelaten;
6° de houder is elektrisch geïsoleerd van het boven­grondse deel van de installatie; het geheel van de bo­vengrondse lei­din­gen wordt stroomop­waarts van deze isolatie elektrisch geaard;
7° het attest van goedkeuring dat de erkende milieu­deskundige afle­vert na kennis genomen te hebben van het onderzoek van de bodemge­steld­heid vermeldt eveneens:
a) de goedkeuring van de bekleding van de houder en van de onder­grondse leidingen, rekening hou­dend met de bodem­ge­steld­heid;
b) de goedkeuring van de keuze van de kathodi­sche be­scher­ming;
c) het resultaat van de sub 5° vermelde meting van de di­ëlek­tri­sche weerstand van de bekleding;
d) de polarisatiepotentiaal van het te beschermen opper­vlak gemeten ten opzichte van de Cu/CuSO4 referentie­lek­tro­de;
8° de erkende milieudeskundige gaat tenminste een­maal per jaar na of de kathodische bescher­ming nog aan de in sub 4° gestel­de eisen vol­doet; indien de milieudes­kundige vaststelt dat de kathodische be­scher­ming niet meer voldoet aan de bepalingen van sub 4° of indien hij twijfels heeft over de goede werking van de katho­di­sche be­scher­ming, gaat hij na of de diëlek­tri­sche weer­stand van de bekleding nog voldoet aan de in sub 4° gestelde eisen; bij vaststel­ling van bescha­diging van de bekle­ding wordt de houder ultrasoon onderzocht om na te gaan of er geen uitwen­dige corrosie is opge­tre­den; in voorko­mend geval dienen pas­sende maatre­gelen getroffen;
9° de exploitant houdt de installatie in goede staat;
10° op tenminste 1 m afstand van de houder wordt een hekwerk uit metaal­draad­vlecht­werk met een mini­mum­hoogte van 2 m aange­bracht; het is verbo­den binnen deze omhei­ning motorvoer­tuigen binnen te laten;
11° de exploitant is verplicht de houder te verwijde­ren, wanneer deze definitief buiten dienst gesteld wordt of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft, bijvoor­beeld door de houder op te vullen met zand.
```

### flemish-vlarem-ii-1995 p-a04747077dacd459c98c6ed1 (cited by lk-334c7319-5bca-4d73-b92a-bb9310350971, lk-4222c590-2bb9-472a-aa66-9f30173b6555)

```text
§ 2. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoor­raden van motorvoertui­gen die binnen het bedrijf blijven en die ter plaatse met LPG worden bevoorraad, voor­waar­den worden opgelegd die afwijken van de bepa­lin­gen van onder­havige afdeling.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-334c7319-5bca-4d73-b92a-bb9310350971, lk-4222c590-2bb9-472a-aa66-9f30173b6555)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-334c7319-5bca-4d73-b92a-bb9310350971, lk-4222c590-2bb9-472a-aa66-9f30173b6555)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (context by lk-334c7319-5bca-4d73-b92a-bb9310350971, lk-4222c590-2bb9-472a-aa66-9f30173b6555)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-e2bccd6c7890baa89f5a9dab (context by lk-334c7319-5bca-4d73-b92a-bb9310350971, lk-4222c590-2bb9-472a-aa66-9f30173b6555)

```text
ART. 5.16.4.4.11. (vanaf 2019-10-01)
Risico-afstandsregels
```

### flemish-vlarem-ii-1995 p-7aa8ed764fc42c9522e1b621 (context by lk-334c7319-5bca-4d73-b92a-bb9310350971, lk-4222c590-2bb9-472a-aa66-9f30173b6555)

```text
§ 11. Minstens de vloeistofafname van de opslag­tanks dient voorzien te zijn van op afstand gestuurde afslui­ters.
```

### flemish-vlarem-ii-1995 p-856abbf196f87981d9073c1f (cited by lk-334c7319-5bca-4d73-b92a-bb9310350971, lk-4222c590-2bb9-472a-aa66-9f30173b6555)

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

### flemish-vlarem-ii-1995 p-efef336957444a5005b069c4 (context by lk-334c7319-5bca-4d73-b92a-bb9310350971, lk-4222c590-2bb9-472a-aa66-9f30173b6555)

```text
ART. 5.16.4.4.2. (vanaf 2019-10-01)
Vulplaats
```

### flemish-vlarem-ii-1995 p-89f7035e1410b6e3a3ecc445 (context by lk-334c7319-5bca-4d73-b92a-bb9310350971, lk-4222c590-2bb9-472a-aa66-9f30173b6555)

```text
§ 2. De controle op de naleving van onderhavige voor­schriften door een erkend milieudeskundige wordt tenminste vijfjaarlijks her­nieuwd. Er dient eveneens een controle plaats te vinden na elke be­langrijke wijzi­ging van de betrokken installa­ties.
```

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (context by lk-343ef83a-34ed-4eff-a8b7-aa43c84175eb)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (cited by lk-343ef83a-34ed-4eff-a8b7-aa43c84175eb)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f246dbecdaaa85efcb04bbb9 (cited by lk-343ef83a-34ed-4eff-a8b7-aa43c84175eb)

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

### flemish-vlarem-ii-1995 p-f9634dd5049db60a734833dd (context by lk-343ef83a-34ed-4eff-a8b7-aa43c84175eb)

```text
§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2.
```

### flemish-vlarem-ii-1995 p-a611b130a66a7e094d9c46a2 (context by lk-343ef83a-34ed-4eff-a8b7-aa43c84175eb)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.6.1.2.11, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-4104a89df2d3248d5a143b8f (cited by lk-343ef83a-34ed-4eff-a8b7-aa43c84175eb)

```text
§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-841cbaf349996066f6f0d3a1 (context by lk-343ef83a-34ed-4eff-a8b7-aa43c84175eb)

```text
ART. 5.6.1.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-71137739682a5404e5cde1e2 (context by lk-343ef83a-34ed-4eff-a8b7-aa43c84175eb)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c8eb7cb63a5b359c049016fc (cited by lk-343ef83a-34ed-4eff-a8b7-aa43c84175eb)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-8502942c46fd4781339d9502 (context by lk-343ef83a-34ed-4eff-a8b7-aa43c84175eb)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval dient een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd te worden; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-4afabf6a720482c9c46581ce (context by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
ART. 5.62.3.2. (vanaf 2017-02-23)
Uitheemse soorten worden na hun introductie in open aquacultuurvoorzieningen opgevolgd gedurende een periode van minstens twee jaar of de duur van een volledige generatiecyclus als die langer dan twee jaar is, om te beoordelen of de gevolgen juist zijn voorspeld en of er zich aanvullende of afwijkende gevolgen hebben voorgedaan. In het bijzonder wordt de graad van verspreiding of verspreidingsbeperking bestudeerd.
De exploitant bezorgt de resultaten van het opvolgingsprogramma na afloop van de toezichtperiode aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de toezichthouder.
```

### flemish-vlarem-ii-1995 p-9976044fa3d49ebaa757daec (cited by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
ART. 6.1.0.1. (vanaf 2017-02-23)
Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing.
```

### flemish-vlarem-ii-1995 p-5593a0901aff28677fd7f8c0 (cited by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
ART. 6.2.2.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-2442e479bc99704bd107da92 (cited by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
§ 1. De algemene voorwaarden voor de lozing van huishoudelijk afvalwater gelegen in het individueel te optimaliseren buitengebied luiden als volgt :
1° het te lozen afvalwater dat in zodanige hoeveelheden pathogene kiemen bevat dat het ontvangende water er gevaarlijk door kan worden besmet, moet ontsmet worden;
2° de pH van het geloosde water mag niet meer dan 9 of niet minder dan 6,5 bedragen;
3° het biochemisch zuurstofverbruik in vijf dagen bij 20°C van het geloosde water mag volgende waarden niet overschrijden :
25 milligram zuurstofverbruik per liter
4° in het geloosde afvalwater mag het volgende gehalte niet overschreden worden :
60 milligram per liter voor de zwevende stoffen;
5° bovendien mag het geloosde afvalwater geen stoffen bevatten van bijlage 2C, in concentraties die hoger zijn dan tien keer de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1 van dit besluit, noch alle andere stoffen, met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, voor de flora of fauna;
6° een representatief monster van het geloosde afvalwater mag geen oliën, vetten of andere drijvende stoffen bevatten in zulke hoeveelheden dat een drijvende laag op ondubbelzinnige wijze kan vastgesteld worden; in geval van twijfel, kan dit vastgesteld worden door het monster over te gieten in een scheitrechter en door vervolgens na te gaan of twee fasen gescheiden kunnen worden
7° de installatie moet lekvrij zijn, structureel stabiel, duurzaam en corrosiebestendig.
```

### flemish-vlarem-ii-1995 p-9d97920c333f3fd60384b079 (cited by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
§ 2. Voor lozingen gelegen in een individueel te optimaliseren buitengebied wordt geacht aan de voorwaarden vermeld in paragraaf 1 te zijn voldaan indien het water minstens wordt gezuiverd door middel van een individuele behandelingsinstallatie voor afvalwater, waarvan de capaciteit is afgestemd op het aangesloten IE. Het verwijderingspercentage van deze individuele behandelingsinstallatie bedraagt minimaal 90 % voor biochemisch zuurstofverbruik en minimaal 70 % voor zwevende stoffen.
```

### flemish-vlarem-ii-1995 p-870c71c51f6f557200b8b76f (cited by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
§ 3. De inrichtingen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend voor het bouwen of herbouwen van een gebouw na de vaststelling van het definitief zoneringsplan, moeten onmiddellijk aan de bepalingen van deze subafdeling voldoen.
Voor de inrichtingen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor het bouwen of herbouwen van een gebouw werd verleend vóór de vaststelling van het definitief zoneringsplan, gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege op de datum vastgesteld in het uitvoeringsplan. Evenwel wordt geacht dat in dit geval met een bestaande individuele behandelingsinstallatie wordt voldaan aan de voorwaarden, vermeld in paragraaf 1.
BIJLAGE 4.5.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-df3169f40aa954844459463c (context by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
Artikel 1. Inhoud
Een volledig akoestisch onderzoek omvat ten minste :
1° een beschrijving van de bestaande akoestische situatie op basis van immissieniveaus op enkele representatieve meetplaatsen, gemeten onder representatieve meetomstandigheden die voldoen aan de bepalingen van bijlage 4.5.1. bij dit besluit;
2° een weergave en bespreking van de meetresultaten en van de meetomstandigheden met vermelding van de heersende windrichting en windsnelheid op het ogenblik van de metingen;
3° een grondplan met aanduiding van de schaal, waarop de meetpunten zijn aangeduid;
4° een verantwoording van de meetperiode en meetduur van de metingen en van de keuze van de meetpunten en van de meetgrootheden;
5° een beoordeling van de meetresultaten volgens de bepalingen van artikel 4 van bijlage 4.5.1 bij dit besluit en van de artikelen 4.5.1.1 tot en met 4.5.6.1 van dit besluit;
6° een weergave van de door de inrichting veroorzaakte overschrijding van de richtwaarden en/of van de volgens artikel 4.5.6.1 van dit besluit opgelegde bijzondere grenswaarden;
7° een beoordeling of aan de bepalingen van art. 4.5.1.1, § 1, van dit besluit is voldaan indien het specifieke geluid voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden met minder dan 10 dB(A) overschrijdt.
```

### flemish-vlarem-ii-1995 p-b91530af477835aa355d543a (context by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
Dieselmotoren
5bis.19.8.4.14.3.
5bis.19.8.4.14.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.15. Elektrische installatie behorende bij elektrische noodgroep
5bis.19.8.4.15.1.
5bis.19.8.4.15.1. (01/10/2019 - ...)
5bis.19.8.4.15.2.
5bis.19.8.4.15.2. (01/10/2019 - ...)
5bis.19.8.4.15.3.
5bis.19.8.4.15.3. (01/10/2019 - ...)
DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
HOOFDSTUK 6.1. TOEPASSINGSGEBIED VAN DE MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
6.1.0.1.
6.1.0.1. (23/02/2017 - ...)
6.1.0.2.
6.1.0.2. (01/01/2019 - ...)
6.1.0.3.
6.1.0.3. (25/06/2009 - ...)
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995 p-f4a738f4a0c32c6646e41b2e (cited by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
Subafdeling 6.2.2.3. De lozing van huishoudelijk afvalwater in het collectief te optimaliseren buitengebied
6.2.2.3.1.
```

### flemish-vlarem-ii-1995 p-b749efec27c5d65606202d98 (context by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
6.2.2.3.1. (05/09/2016 - ...)
Subafdeling 6.2.2.4. De lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied
6.2.2.4.1.
6.2.2.4.1. (23/02/2017 - ...)
Subafdeling 6.2.2.5. Werking en onderhoud van individuele voorbehandelingsinstallaties
6.2.2.5.1.
6.2.2.5.1. (04/10/2014 - ...)
[Afdeling 6.2.3. Lozing van bedrijfsafvalwater afkomstig van zwembaden (ing. BVR 7 juni 2013, art. 198, I: 20 september 2013)]
6.2.3.1.
6.2.3.1. (20/09/2013 - ...)
HOOFDSTUK 6.3. BEHEERSING VAN HINDER DOOR LICHT
6.3.0.1.
6.3.0.1. (... - ...)
6.3.0.2.
6.3.0.2. (... - ...)
6.3.0.3.
6.3.0.3. (... - ...)
6.3.0.4.
6.3.0.4. (... - ...)
6.3.0.5.
```

### flemish-vlarem-ii-1995 p-c55341d9384d71e5657e7014 (context by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
§ 2. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in dit besluit is de installatie en het gebruik van een geijkte weegbrug met automatische registratie verplicht. De installatie en het gebruik van een geijkte weegbrug is in ieder geval verplicht voor inrichtingen waar bedrijfs- of huishoudelijke afvalstoffen afkomstig van derden worden verwijderd. De ijking gebeurt overeenkomstig de ijkwet. De toegang van de aanvoerende vrachtwagens is slechts toegelaten over de in werking zijnde weegbrug.
```

### flemish-vlarem-ii-1995 p-d66803386b2aecd9b324c1c1 (cited by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
§ 3. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit mag de normale afvalstoffenaanvoer en -afvoer niet vóór 7 uur en na 19 uur plaatsvinden.
```

### flemish-vlarem-ii-1995 p-af6b04fed955c0c8fdac7dae (context by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
§ 3. ...
```

### flemish-vlarem-ii-1995 p-2888080a0056a5fe06800d1a (cited by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
ART. 5.2.2.13.1. (vanaf 2017-02-23)
Deze subafdeling is van toepassing op de inrichtingen die ingedeeld zijn in subrubriek 2.3.13 van de indelingslijst.
In de inrichtingen, vermeld in het eerste lid, mogen uitsluitend de volgende afvalstoffen worden verwerkt :
1° infectieuze afvalstoffen die in aanmerking komen voor decontaminatie als vermeld in artikel 1.2.1, § 2, 74° /1, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
2° infectieuze afvalstoffen afkomstig van GGO's en pathogene organismen van inrichtingen die ingedeeld zijn onder de rubriek 51 van de indelingslijst, behalve wanneer ze behoren tot inperkingsniveau 3 of 4. Decontaminatie sluit de mogelijkheden waarin voorzien is voor ingeperkt gebruik niet uit.
De algemene voorwaarden, vermeld in artikel 5.2.1.2, § 2 en § 3, en artikel 5.2.1.5, zijn niet van toepassing op de inrichtingen die alleen afvalstoffen behandelen die afkomstig zijn van bedrijfseigen activiteiten.
```

### flemish-vlarem-ii-1995 p-4f6f7a5c20fb22dd18b2511f (context by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
ART. 5.2.3bis.1.6. (vanaf 2017-02-23)
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen afwijkingen van artikel 5.2.3bis.1.4 en artikel 5.2.3bis.1.5 worden toegestaan voor industriële installaties en ondernemingen die uitsluitend de door henzelf geproduceerde afvalstoffen verbranden of meeverbranden op de plaats waar ze werden geproduceerd, op voorwaarde dat wordt voldaan aan de voorschriften van deze afdeling.
```

### flemish-vlarem-ii-1995 p-edef6a60f6b88f6b416fff8a (context by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
4.10.1.1.
4.10.1.1. (01/01/2021 - ...)
4.10.1.2.
4.10.1.2. (08/01/2026 - ...)
4.10.1.3.
4.10.1.3. (01/01/2024 - ...)
4.10.1.4.
4.10.1.4. (01/01/2024 - ...)
4.10.1.5.
4.10.1.5. (20/07/2026 - ...)
4.10.1.6.
4.10.1.6. (01/01/2024 - ...)
4.10.1.7.
4.10.1.7. (01/07/2024 - ...)
HOOFDSTUK 4.11. BEHEERSING VAN VERONTREINIGING DOOR KUNSTSTOF GRANULAAT
4.11.1.
4.11.1. (01/01/2025 - ...)
4.11.2.
4.11.2. (01/01/2025 - ...)
4.11.3.
```

### flemish-vlarem-ii-1995 p-96140621710067d00ca0a8dd (cited by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
4.11.3. (01/01/2025 - ...)
4.11.4.
4.11.4. (01/01/2025 - ...)
DEEL 5 SECTORALE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN
HOOFDSTUK 5.1. AARDOLIE OF AARDOLIEPRODUKTEN
5.1.0.1.
5.1.0.1. (03/11/2026 - ...)
HOOFDSTUK 5.2. INRICHTINGEN VOOR DE VERWERKING VAN AFVALSTOFFEN
Afdeling 5.2.1. Algemene bepalingen
Toepassingsgebied
5.2.1.1.
5.2.1.1. (04/10/2014 - ...)
De aanvaarding en registratie van afvalstoffen
5.2.1.2.
5.2.1.2. (01/06/2020 - ...)
Het werkplan
5.2.1.3.
5.2.1.3. (20/09/2013 - ...)
Inrichting en infrastructuur
5.2.1.4.
```

### flemish-vlarem-ii-1995 p-262808132d8c877f99e19a36 (context by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
5.2.1.4. (01/01/2019 - ...)
5.2.1.5.
5.2.1.5. (01/10/2019 - ...)
De uitbating
5.2.1.6.
5.2.1.6. (01/10/2019 - ...)
5.2.1.7.
5.2.1.7. (26/11/2022 - ...)
5.2.1.8.
5.2.1.8. (23/02/2017 - ...)
Brandvoorkoming en brandbestrijding
5.2.1.9.
5.2.1.9. (23/02/2017 - ...)
Afdeling 5.2.2. Inrichtingen voor het opslaan en behandelen van afvalstoffen
Subafdeling 5.2.2.1. [Recyclageparken (verv. BVR 3 mei 2019, art. 41, I: 1 oktober 2019)]
5.2.2.1.0.
5.2.2.1.0. (01/10/2019 - ...)
De aanvaarding van afvalstoffen
5.2.2.1.1.
5.2.2.1.1. (26/11/2022 - ...)
```

### flemish-vlarem-ii-1995 p-48e438d6dd083c8e2e069365 (context by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
ART. 5.2.2.4bis.5. (vanaf 2012-03-31)
De opslag van te breken puin en gerecycleerde granulaten is beperkt tot maximaal één jaar na de datum van de melding.
De verwerking van de afvalstoffen is beperkt tot maximaal zestig werkdagen binnen de periode van één jaar, vermeld in het eerste lid.
De termijnen, vermeld in het eerste en tweede lid, kunnen niet verlengd worden.
```

### flemish-vlarem-ii-1995 p-fb695ead319c87dd5b25711e (cited by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
ART. 5.2.2.4bis.6. (vanaf 2012-03-31)
De aanvoer en de verwerking van afvalstoffen, alsook de afvoer van gerecycleerde granulaten en restfracties, zijn verboden op weekdagen tussen 19 uur en 7 uur, en op zaterdagen, zondagen en feestdagen.
```

### flemish-vlarem-ii-1995 p-889ff8006ceff6d90f0be392 (context by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
ART. 5.2.2.4bis.7. (vanaf 2012-03-31)
De inrichting wordt gedurende de volledige periode van exploitatie voorzien van een vaste of tijdelijke afsluiting die de toegang voor rollend materieel onmogelijk maakt. Ook de toegangsweg wordt voorzien van een afsluitmogelijkheid.
```

### flemish-vlarem-ii-1995 p-cadae8c29625742ca1f95c3d (context by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
ART. 5.2.2.6.1. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-1995 p-6c97d5bd5e6ab878fd0a33f8 (cited by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
ART. 5.2.2.4bis.1. (vanaf 2012-03-31)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.2.2, h), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-1c0733859d6ad887b4e07b0a (context by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
ART. 5.2.2.4bis.2. (vanaf 2012-03-31)
In de inrichting worden alleen afvalstoffen aanvaard, opgeslagen en behandeld, afkomstig van de specifieke bouw- en sloopwerf of het specifieke wegenwerk dat expliciet in het meldingsdossier is vermeld en geïdentificeerd.
De opgeslagen hoeveelheid afvalstoffen en gerecycleerde granulaten is beperkt tot de hoeveelheden, vermeld in het meldingsformulier.
In de inrichting worden alleen de volgende soorten afvalstoffen opgeslagen en behandeld :
1° inerte afvalstoffen die bestaan uit de steenachtige fractie van bouw- en sloopafval, afkomstig van het bouwen en slopen van gebouwen, kunstwerken en constructies en van wegenwerken;
2° niet-teerhoudend asfalt, afkomstig van het bouwen en slopen van gebouwen, kunstwerken en constructies en van wegenwerken.
De volgende afvalstoffen mogen niet verwerkt worden in de inrichting :
1° teerhoudend asfalt;
2° bouw- en sloopafval dat asbestcementafval of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is, bevat;
3° bouw- en sloopafval dat vrije asbestvezels of asbeststof bevat;
4° andere gevaarlijke afvalstoffen;
5° andere niet-gevaarlijke afvalstoffen, niet vermeld in het tweede lid van dit artikel.
```

### flemish-vlarem-ii-1995 p-7604d07165a50c7f9c530382 (context by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
ART 5.63.5.9. (vanaf 2019-04-01)
Een afschrift van alle vergunningen waarover de inrichting beschikt, en het goedgekeurde werkplan worden, tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, in de inrichting ter beschikking gehouden van de toezichthouder.
Het register en de resultaten of verslagen van de metingen en analyses die voorgeschreven zijn in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, worden ter beschikking gehouden van de toezichthouder en van de OVAM gedurende de volledige periode van de uitbating. Bij de beëindiging van de uitbating worden de registers bezorgd aan de OVAM.
```

### flemish-vlarem-ii-1995 p-091cd523ca3b95d62702fb50 (cited by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
ART. 5.2.1.2. (vanaf 2020-06-01)
```

### flemish-vlarem-ii-1995 p-ec9beb088d275946c7378df2 (context by lk-3a27eaed-b00a-4b35-a184-f82bb83803db)

```text
§ 1. De aanvoer, de aanvaarding, de opslag, de verwerking en de afvoer van afvalstoffen zijn enkel toegelaten mits toezicht van de exploitant of zijn bevoegde afgevaardigde. De exploitant deelt de naam van de bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid.
```

### flemish-vlarem-ii-1995 p-2ee4d8bf7903dc8d94b6c228 (context by lk-3c767358-1a79-458a-9888-d8c49faa0269)

```text
ART. 5.17.4.3.18. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, zoals vermeld in artikel 5.17.4.3.17, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.3.17, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden. Die gaat in op de eerste van de maand die volgt op de maand, vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.3.17, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle dient onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.3.17, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-46f5e9aff12824bf6d02c9a3 (cited by lk-3c767358-1a79-458a-9888-d8c49faa0269)

```text
ART. 5.17.4.3.21. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-0d6efa5e2e392e4905e18222 (context by lk-3c767358-1a79-458a-9888-d8c49faa0269)

```text
§1. Als er lekken worden vastgesteld, treft de exploitant de nodige maatregelen om explosiegevaar te voorkomen en om verdere bodem- en grondwaterverontreiniging zoveel mogelijk te beperken.
```

### flemish-vlarem-ii-1995 p-d4ead5ad16b8014282764032 (cited by lk-3c767358-1a79-458a-9888-d8c49faa0269)

```text
§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit blijkt ondubbelzinnig dat de houder en de installatie voldoen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-3c767358-1a79-458a-9888-d8c49faa0269)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-81b6bad31d0cf4cf49f9650f (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
ART. 5.60.2. (vanaf 2022-11-26)
Groeven, graverijen, uitgravingen of andere putten mogen geheel of gedeeltelijk opgevuld worden met niet-verontreinigde bodemmaterialen, meer bepaald bodemmaterialen die een fysische scheiding hebben ondergaan en gereinigde bodemmaterialen die voor de fysische samenstelling voldoen aan de voorwaarden, vermeld in artikel 162 van het VLAREBO-besluit van 14 december 2007. In den droge wordt er opgevuld met steekvaste bodemmaterialen.
Wat de chemische samenstelling betreft, voldoen de bodematerialen aan de waarden voor vrij gebruik van bodemmaterialen, vermeld in bijlage V van het VLAREBO-besluit van 14 december 2007.
Behalve voor de bovenste laag van 150 cm waarvoor met toepassing van het standstillbeginsel de actuele milieukwaliteit moet worden gerespecteerd, kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit van de waarden, vermeld in het tweede lid, afgeweken worden :
1° voor groeven, graverijen, uitgravingen of andere putten die conform hun nabestemming ingedeeld worden in bestemmingstype I, II en III, tot maximaal 80 % van de overeenstemmende bodemsaneringsnormen van het overeenkomstige bestemmingstype, vermeld in bijlage IV van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
2° voor groeven, graverijen, uitgravingen of andere putten die conform hun nabestemming ingedeeld worden in bestemmingstype IV en V, tot maximaal de waarden voor bestemmingstype III, vermeld in bijlage IV van hetzelfde besluit.
Voor elke opvulling levert de bouwheer via een studie, die een bodemsaneringsdeskundige volgens de standaardprocedure uitgevoerd heeft, het bewijs van de volgende elementen:
1° het gebruik van de bodemmaterialen als bodem heeft geen negatieve effecten op het watersysteem en kan geen bijkomende verontreiniging van het grondwater veroorzaken;
2° mogelijke blootstelling aan de verontreinigde stoffen levert geen extra risico op.
In die studie worden de milieukenmerken van de bodemmaterialen geëvalueerd afhankelijk van de milieukenmerken van de ontvangende grond.
Tevens kunnen op basis van de geologische en hy­dro­geolo­gische gegevens van de inplantingsplaats of op basis van de kwetsbaarheid van het grondwater in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit strengere waarden worden be­paald.
In functie van de plaatselijke omstandigheden en de beoogde vegetatie kan in de vergunning de bovenste laag van 150 cm waarvoor met toepassing van het standstillbeginsel de actuele milieukwaliteit moet worden gerespecteerd, tot 2 meter uitgebreid worden.
```

### flemish-vlarem-ii-1995 p-47b41c6dcc4cef7f7b796aea (cited by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
ART 6.8.1.1. (vanaf 2022-11-26)
De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (cited by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-59d3933244af80437ad06d9b (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
6.5.6.2. (01/01/2011 - ...)
6.5.6.3.
6.5.6.3. (03/05/2013 - ...)
6.5.6.4.
6.5.6.4. (03/05/2013 - ...)
6.5.6.5.
6.5.6.5. (01/01/2011 - ...)
6.5.6.6.
6.5.6.6. (01/01/2011 - ...)
Afdeling 6.5.7. Voorwaarden voor bestaande houders
6.5.7.1.
6.5.7.1. (01/01/2025 - ...)
6.5.7.2.
6.5.7.2. (01/01/2025 - ...)
HOOFDSTUK 6.6. NIET-INGEDEELDE INRICHTINGEN VOOR VERWARMING VAN GEBOUWEN
6.6.0.1.
6.6.0.1. (03/05/2013 - ...)
6.6.0.2.
6.6.0.2. (03/05/2013 - ...)
[HOOFDSTUK 6.7. NIET INGEDEELDE MUZIEKACTIVITEITEN]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-51bbddf11ef40c0360f1cb2d (cited by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
6.7.1.
6.7.1. (01/01/2013 - ...)
6.7.2.
6.7.2. (01/01/2013 - ...)
6.7.3.
6.7.3. (04/10/2014 - ...)
6.7.4.
6.7.4. (04/10/2014 - ...)
[HOOFDSTUK 6.8. NIET INGEDEELDE INSTALLATIES MET BETREKKING TOT GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (verv. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.0.
6.8.0. (05/09/2016 - ...)
6.8.1.
6.8.1. (05/09/2016 - ...)
6.8.2.
6.8.2. (03/05/2013 - ...)
6.8.3.
6.8.3. (03/05/2013 - ...)
[Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)][en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)]
6.8.1.1.
6.8.1.1. (26/11/2022 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-814a94a09a6922dd4e00b772 (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
6.8.1.2.
6.8.1.2. (26/11/2022 - ...)
6.8.1.3.
6.8.1.3. (05/09/2016 - ...)
[Afdeling 6.8.2. Niet-ingedeelde stationaire brandbeveiligingsapparatuur (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.2.1.
6.8.2.1. (05/09/2016 - ...)
[Afdeling 6.8.3. Niet-ingedeelde elektrische schakelinrichtingen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.3.1.
6.8.3.1. (05/09/2016 - ...)
[Afdeling 6.8.4. Niet-ingedeelde stationaire apparatuur die oplosmiddelen bevat (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.4.1.
6.8.4.1. (05/09/2016 - ...)
[Afdeling 6.8.5. Niet-ingedeelde klimaatregelingsapparatuur in bepaalde motorvoertuigen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.5.1.
6.8.5.1. (05/09/2016 - ...)
[Afdeling 6.8.6. Niet-ingedeelde koeleenheden op koelwagens en koelaanhangwagens (ing. BVR 16 december 2016, art. 13, I: 1 juli 2017)]
6.8.6.1.
6.8.6.1. (01/07/2017 - ...)
[HOOFDSTUK 6.9. BEHEERSING VAN BODEM- EN GRONDWATERVERONTREINIGING (ing. BVR 20 november 2009, art.43)]
```

### flemish-vlarel-2010 p-b28a630f39ac98c06d9a1b48 (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
ART. 57. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-bdb3167304c98d66eb7e1e69 (cited by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
§ 1. Dienstverrichters die zijn gevestigd in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, en die over een aantoonbare beroepskwalificatie beschikken die in hun lidstaat of gewest toegang geeft tot het uitoefenen van het beroep van technicus, vermeld in artikel 6, 2°, zijn voor de tijdelijke en incidentele uitoefening van dat beroep vrijgesteld van het verkrijgen van een voorafgaande erkenning.
```

### flemish-vlarel-2010 p-80e28e756395ad9c5ef71178 (cited by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
§ 2. De personen, vermeld in paragraaf 1, brengen de bevoegde afdeling door middel van een schriftelijke verklaring, met daarin de gegevens over de verzekeringsdekking of soortgelijke individuele of collectieve vormen van bescherming inzake beroepsaansprakelijkheid, vooraf op de hoogte van het feit dat ze de vermelde diensten gaan verrichten in het Vlaamse Gewest. Overeenkomstig artikel 7 van de EU-Richtlijn 2005/36/EG worden bij die verklaring van de volgende documenten gevoegd :
1° een bewijs van de nationaliteit van de dienstverrichter;
2° een attest dat de houder ervan rechtmatig in een lidstaat gevestigd is om er de werkzaamheden in kwestie uit te oefenen, en dat hem op het moment van afgifte van het attest geen beroepsuitoefeningsverbod is opgelegd, ook niet tijdelijk;
3° een bewijs van beroepskwalificaties.
```

### flemish-vlarel-2010 p-a503433ca2eae0bdb00a12de (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
ART. 91. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-2c1c256e6620333a0ccd02fe (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
ART. 6. (vanaf 2026-12-11 tot 2026-12-31)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-9b5e68cee2f72f0f9e49c5c4 (cited by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-d62194cccf309d6badd7ce17 (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
ART. 6. (vanaf 2027-01-01)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-90dca65d0595dbe20a64e255 (cited by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3°...;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.2.2, §2 en 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
```

### flemish-vlarel-2010 p-8cf2fac7aba6445c6e654217 (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
```

### flemish-vlarem-ii-1995 p-bc30cc60d5c9a4cc6a569292 (context by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e)

```text
§3. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van brandbare vloeistoffen in verplaatsbare recipiënten mag de capaciteit van de inkuiping worden beperkt tot 10% van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten. In ieder geval is de capaciteit van de inkuiping minstens gelijk aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping.
```

### flemish-vlarem-ii-1995 p-2fac2781995b20d44ec1be77 (cited by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e)

```text
ART. 5.6.1.3.9. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-7c1088b4d3b8eaa7979a1f8f (context by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e)

```text
§1. De constructie van alle ruimten voor de behandeling van brandbare vloeistoffen is zodanig uitgevoerd dat accidenteel gemorste stoffen of lekvloeistoffen kunnen opgevangen worden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-2f55ef72404561fe9459554f (cited by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e)

```text
§2. De inhoud van een lekkende houder wordt onverwijld in een andere geschikte houder overgepompt of overgeladen. Gemorste vloeistoffen worden onverwijld geïmmobiliseerd en in een speciaal daartoe bestemd vat gebracht. In de inrichting zijn de nodige interventiemiddelen, zoals absorptie- en neutralisatiemateriaal, overmaatse vaten, beschermingsmiddelen, en dergelijke, aanwezig om in geval van lekkages, ondeugdelijke verpakking, morsen en andere incidenten dadelijk te kunnen ingrijpen om de mogelijke schadelijke gevolgen maximaal te beperken.
```

### flemish-vlarem-ii-1995 p-57053eb67f9c0f2d108f3151 (context by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e)

```text
§3. De opvanginrichtingen en de opvangputten worden regelmatig, en ten minste na elke calamiteit, geledigd. De verkregen afvalstroom wordt op een aangepaste manier verwijderd.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e, lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e, lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e, lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-5c55f993247e4c3872de6dee (context by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART. 6.11.1. (vanaf 2016-09-05)
Met behoud van de toepassing van het Veldwetboek, het Bosdecreet van 13 juni 1990 en het decreet Natuurbehoud van 21 oktober 1997, is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :
1° het maken van vuur in open lucht in bos- en natuurgebieden, als beheermaatregel wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven of als die activiteit als beheermaatregel is opgenomen in een goedgekeurd beheerplan of vergund door het Agentschap voor Natuur en Bos zoals voorzien in het Bosdecreet en het decreet Natuurbehoud;
2° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
3° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van het onderhoud van landschapselementen, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
4° de verbranding in open lucht van plantaardige afvalstoffen als dat vanuit fytosanitair oogpunt noodzakelijk is;
5° het verbranden van droog onbehandeld hout bij het maken van een kampvuur;
6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7° het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 6 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten. Die activiteit mag pas plaatsvinden met schriftelijke toestemming van de toezichthouder;
8° het verbranden van droog brandbaar materiaal, met uitzondering van afvalstoffen, droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven en de activiteit op een afstand van meer dan 100 meter van bewoning plaatsvindt;
9° de verbranding in open lucht, met uitzondering van afvalstoffen, in het kader van blusoefeningen, uitgevoerd door de brandweer van een gemeente, regio of bedrijf of door de civiele bescherming.
```

### flemish-vlarem-ii-1995 p-ba0b0de9b2f5ff9755e3678c (cited by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART 6.12.1. (vanaf 2016-09-05)
Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer.
```

### flemish-vlarem-ii-1995 p-1feb00f985dafda0c2b9a34d (cited by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART 6.12.2. (vanaf 2016-09-05)
De uitvoerder van de werken neemt de nodige maatregelen om stofemissies tijdens bouw-, sloop- en infrastructuurwerken zo laag mogelijk te houden.
```

### flemish-vlarem-ii-1995 p-319024e51a70d8bfa3b292e9 (context by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART 6.12.3. (vanaf 2016-09-05)
De uitvoerder van de werken neemt maatregelen om de stofemissies die afkomstig zijn van breekwerken, zandstralen, polijsten, slijpen, boren, frezen, zagen en slopen, te voorkomen. Daarvoor neemt de uitvoerder van de werken, rekening houdend met de lokale situatie, minstens een van de volgende maatregelen, voor zover ze realiseerbaar zijn rekening houdend met de veiligheidsvoorschriften en met de veiligheid van gebruikers van de openbare weg :
1° de afscherming van de locatie waar de activiteiten worden uitgevoerd, met doeken of zeilen zodat stofverspreiding naar de omgeving wordt voorkomen;
2° de beneveling van de locatie waar de activiteiten worden uitgevoerd;
3° de bevochtiging ter hoogte van de apparatuur die leidt tot stofvorming;
4° het gebruik van een rechtstreekse stofafzuiging op breekhamers, polijstmachines, slijpschijven, boormachines, freesmachines en schuurmachines.
Dit artikel is niet van toepassing op werven waarvan de totale duur van de werken minder dan een dag bedraagt.
```

### flemish-vlarem-ii-1995 p-70c0024b3babbd976ae52dc5 (context by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART 6.12.7. (vanaf 2016-09-05)
De uitvoerder van de werken stelt voor het eigen personeel en het personeel van derden procedures en instructies ter beschikking voor het transport, laden en lossen van stuivende stoffen en voor sloopwerken, breekwerken, zandstralen, polijsten, slijpen, boren, frezen en zagen. Die procedures en instructies bevatten minstens de relevante elementen die worden vermeld in bijlage 6.12.
```

### flemish-vlarem-ii-1995 p-7994c675b60f28b2be8bcd8a (cited by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART 6.12.8. (vanaf 2016-09-05)
De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7.
BIJLAGE 4.4.3. (vanaf 2016-09-05)
Bijlage 4.4.3 Lucht : meetfrequenties
Parameter | meetfrequentie
algemeen (artikel 4.4.4.1.) | SOx, NOx, totaal stof | zie artikel 4.4.4.1.
de volgende stoffen, bij een massastroom van 0,5g/h of meer : | - benzo(a)pyreen - dibenzo(a,h)antraceen - 2-naftylamine - beryllium en zijn verbindingen - chroom VI-verbindingen, - ethyleenimine | maandelijks
de volgende anorganische stoffen, bij een massastroom van 1 g/h of meer : | - cadmium en zijn verbindingen - kwik en zijn verbindingen - thallium en zijn verbindingen | maandelijks
de volgende stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseentrioxide en arseenpentoxide - arseenzuren en hun zouten - 3,3'-dichloorbenzidine - dimethylsulfaat - nikkel (nikkelmetaal, nikkelsulfide en sulfidische ertsen, nikkeloxide en nikkelcarbonaat, nikkeltetracarbonyl) | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseen en zijn verbindingen, met uitzondering van arseenwaterstof - nikkel en zijn verbindingen - seleen en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 10 g/h of meer : | - arseenwaterstof -chloorcyaan - fosgeen - fosforwaterstof | maandelijks
de volgende stoffen, bij een massastroom per stof van 25 g/h of meer : | - acrylonitril - benzeen - 1,3-butadieen - 1-chloor-2,3-epoxypropaan (epichloorhydrine) - 1,2- dibroomethaan - 1,2-epoxypropaan - ethyleenoxide - hydrazine - vinylchloride | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 25 g/h of meer : | - antimoon en zijn verbindingen - lood en zijn verbindingen - chroom en zijn verbindingen - kobalt en zijn verbindingen - gemakkelijk oplosbare cyaniden - gemakkelijk oplosbare fluoriden - koper en zijn verbindingen - mangaan en zijn verbindingen - platina en zijn verbindingen - vanadium en zijn verbindingen - tin en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 50 g/h of meer : | - broom en zijn gasvormige verbindingen - chloorgas - cyaanwaterstof - fluor en zijn gasvormige verbindingen - zwavelwaterstof | maandelijks
de volgende organische stoffen, bij een massastroom per stof van 100 g/h of meer : | - acetaldehyde - acrylzuur - alkylloodverbindingen - aniline - bifenyl - chlooraceetaldehyde - chloorazijnzuur - chloormethaan - a -chloortolueen - 1,2-dichloorbenzeen - 1,2-dichloorethaan - 1,1-dichloorethyleen - dichloorfenolen - di-ethylamine - dimethylamine - 1,4-dioxaan - ethylacrylaat - ethylamine - fenol - formaldehyde - 2-furaldehyde - cresolen - maleïnezuuranhydride - methylacrylaat - 2,4-tolueendi-isocyanaat - mierenzuur - nitrobenzeen -nitrocresolen - nitrofenolen - nitrotoluenen - 2-propenal - pyridine - 1,1,2,2-tetrachloorethaan - tetrachloormethaan - thioalcoholen (mercaptanen) - thio-ethers - o-toluïdine - 1,1,2-trichloorethaan - trichloormethaan - trichloorfenolen - tri-ethylamine - xylenolen (behalve 2,4-xylenol) | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom van 300 g/h of meer : | - gasvormige anorganische chloorverbindingen (met uitzondering van chloorcyanide en chloorgas) | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 2000 g/h of meer : | - azijnzuur - 2-butoxyethanol - butyraldehyde - chloorbenzeen - 2-chloor-1,3-butadieen - 2-chloorpropaan - cyclohexanon - 1,4-dichloorbenzeen - 1,1-dichloorethaan - bis(2-ethylhexyl)ftalaat - N,N-dimethylformamide - 2,6-dimethylheptaan-4-on - 2-ethoxyethanol - ethylbenzeen - furfurylalcohol - 2,2'-iminodiethanol - isopropenylbenzeen - isopropylbenzeen - 2-methoxyethanol - methylacetaat - methylcyclohexanon - methylformiaat - methylmethacrylaat - naftaleen - propionaldehyde - propionzuur - styreen - tetrachloorethyleen - tetrahydrofuraan - tolueen - 1,1,1-trichloorethaan - trichloorethyleen - trimethylbenzeen - vinylacetaat - 2,4-xylenol - xylenen - zwavelkoolstof | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 3000 g/h of meer : | - aceton - alkylalcohol - butanon - butylacetaat - chloorethaan - dibutylether - dichloordifluormethaan - 1,2-dichloorethyleen - dichloormethaan - di-ethylether - di-isopropylether - dimethylether - ethylacetaat - ethyleenglycol - 4-hydroxy-4-methyl-2-pentanon - methylbenzoaat - 4-methyl-2-pentanon - N-methylpyrrolidon - olefinische koolwaterstoffen (behalve 1,3-butadieen) - paraffinische koolwaterstoffen (behalve methaan) - pinenen - trichloorfluormethaan | halfjaarlijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 5000 g/h of meer : | - koolstofmonoxide | maandelijks
de volgende vezelachtige silicaten, bij een afgasstroom van 5000 m3/uur of meer : | de volgende vezelachtige silicaten (asbest) : - actinoliet - amosiet (bruin asbest) - anthofylliet - chrysotiel (wit asbest) - crocidoliet (blauw asbest) - tremoliet | maandelijks
```

### flemish-vlarem-ii-1995 p-880f808d7ad283d5f0e9d0ad (context by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
BIJLAGE 4.5.7.1. (vanaf 2016-09-05)
Grenswaarden voor het gemiddelde niveau van de kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA05,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 10 | toepasselijke waarde + 5 | toepasselijke waarde + 5
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.2. (vanaf 2016-09-05)
Grenswaarden voor het niveau van de hoogste kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA01,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 15 | toepasselijke waarde + 10 | toepasselijke waarde + 10
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.3. (vanaf 2016-09-05)
Code van goede praktijk inzake laad- en losverrichtingen in de dagrand
1. Factoren inzake het menselijke handelen
In wat hierna volgt, wordt een niet-limitatieve lijst van maatregelen weergegeven voor de bestuurder van de vrachtwagen en andere personen.
1° De bestuurder van de vrachtwagen :
a) is op de hoogte van de opbouw van de inrichting als die een invloed heeft op de belevering (toegangswegen, ligging van de laad- en losplaats ...);
b) is op de hoogte van de wettelijke vereisten die op de inrichting en de directe omgeving van toepassing zijn en die een invloed kunnen hebben op de belevering;
c) volgt de vooraf overeengekomen route van en naar de inrichting, alsook op het terrein van de inrichting;
```

### flemish-vlarem-ii-1995 p-83e08858f98daa37d500e100 (context by lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
§ 6. Alle lokaalvloeren hebben een helling van 1 tot en met 2%.
Een alternatief voor de hellingsgraad, vermeld in het eerste lid, is aanvaardbaar in inrichtingen die voor 1 juli 2014 vergund of geakteerd zijn, als een hygiëneplan, goedgekeurd door de afdeling, bevoegd voor het toezicht op de volksgezondheid, in de inrichting aanwezig is.
```

### flemish-vlarem-ii-1995 p-375bf48a47d8423da93e5437 (cited by lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
ART 5.32.8.2.1.2. (vanaf 2019-10-01)
Het bad
```

### flemish-vlarem-ii-1995 p-1ca963a84c7bc9fb9dbc9d02 (cited by lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
§ 1. De wanden zijn vanaf 1,35 meter diep voorzien van een grijprand of touw. Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-ff1b6d6de8f38aedbeed046c (context by lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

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

### flemish-vlarem-ii-1995 p-f325ab9a0420e92926d68045 (cited by lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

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

### flemish-vlarem-ii-1995 p-dda17933196615c0874f8859 (context by lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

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

### flemish-vlarem-ii-1995 p-7c7852cc8c59ebee2e49227c (context by lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
§ 3. De diepte van het bad voldoet aan de volgende voorwaarden:
1° de diepte van het water wordt op regelmatige afstanden aangeduid. Elke plotse verandering van diepte wordt op een opvallende wijze zichtbaar gemaakt. Bij therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt deze bepaling vanaf 1 oktober 2022;
2° de diepte in het therapiebad is maximaal 1,5 meter.
```

### flemish-vlarem-ii-1995 p-a0ab3a78ce993e442259a040 (cited by lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
§ 4. De aan- en afvoer van het water zijn zodanig uitgevoerd dat in het bad geen dode hoeken met stagnerend water aanwezig zijn.
Het badwater wordt voor ten minste 30% gerecycleerd via de bovenafvoer.
Het diepste punt van de badbodem is voorzien van een afvoer om het bad volledig te ledigen. In baden van inrichtingen die voor 1 juli 2014 vergund of geakteerd zijn, mag het restwater ook verwijderd worden met een pomp of een alternatief systeem.
```

### flemish-vlarem-ii-1995 p-7abf0e23b10167dd5dc7bc9d (context by lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
ART 5.32.8.2.1.3. (vanaf 2019-10-01)
Kaden en vloeren
```

### flemish-vlarem-ii-1995 p-3bb42b0e213471dd661c5486 (context by lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
§ 2. De bodem van het bad is in zijn ondiepe gedeelte ten minste tot op een diepte van 1,35 meter slipwerend.
```

### flemish-vlarem-ii-1995 p-b1247c6feb969ab80e2f4e4b (context by lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
§3. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, van toepassing op de inrichtingen, vermeld in paragraaf 1.
De exploitant treft de nodige maatregelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken en vermeldt die in een register of, in voorkomend geval, in een project-MER. Ook de controle en de wijze van de controle op de maatregelen worden in het register, in voorkomend geval in het project-MER, vermeld. Naargelang van de omstandigheden en de technologisch verantwoorde mogelijkheden volgens de huidige stand van de techniek wordt daarbij gebruikgemaakt van de oordeelkundige schikking van de geluidsbronnen, geluidsarme installaties, geluidsisolatie of -absorptie of -afscherming.
In afwijking van het eerste lid, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, niet van toepassing op de inrichtingen bedoeld in punt 1° van subrubriek 32.9 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-324cd789d45b6f698ef64d1a (cited by lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
ART. 5.32.8.1.1. (vanaf 2024-03-09)
Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld. De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën.
Specifiek voor open zwemgelegenheden en zones voor waterrecreatie zijn, wat deze subafdeling betreft, alleen artikel 5.32.8.1.1 en artikel 5.32.8.1.10, §1 en §4, van toepassing.
Specifiek voor vrije zwemzones is, wat deze subafdeling betreft, alleen dit artikel van toepassing.
```

### flemish-vlarem-ii-1995 p-a524a4fb5ada49b4727ecf03 (context by lk-48ad296a-d2f6-4506-9564-d8983b3461f5)

```text
ART 5.32.8.4.1.5. (vanaf 2024-03-09)
Als er stortbaden aanwezig zijn, zijn die voorzien van water met aangepaste temperatuur, dat afkomstig is van een warmwaterinstallatie met water van ten minste 60°C. Het mengventiel is in de onmiddellijke nabijheid van het stortbad geplaatst.
```

### flemish-vlarem-ii-1995 p-508ee31959387dcf8bf1b521 (context by lk-4adcb8ed-93fe-4789-bd92-420914f986b9)

```text
ART. 2.14.3.3. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-1995 p-9c53f5c95fcfaf584dbafa82 (cited by lk-4adcb8ed-93fe-4789-bd92-420914f986b9)

```text
ART. 3.2.3.1. (vanaf 2014-10-04)
Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:
1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of
2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of
3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-f306875d92221782b826f12f (context by lk-4adcb8ed-93fe-4789-bd92-420914f986b9)

```text
ART. 3.2.3.2. (vanaf 2014-10-04)
De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-fb5bc78eb57f5bc59ee7b01a (context by lk-4adcb8ed-93fe-4789-bd92-420914f986b9)

```text
ART. 59. (vanaf )
In artikel 3.2.1.2, §3, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 19 januari 1999 en 15 juni 1999, wordt punt a) opgeheven.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-dba01d42fe7e97d7493dfb54 (cited by lk-4adcb8ed-93fe-4789-bd92-420914f986b9)

```text
ART. 60. (vanaf )
Aan hoofdstuk 3.2 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt een afdeling 3.2.3, die bestaat uit artikel 3.2.3.1 tot en met 3.2.3.4 toegevoegd, die luidt als volgt:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
“Afdeling 3.2.3. Overgangsbepalingen voor bestaande opslag van gevaarlijke producten en brandbare vloeistoffen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-67215c4bd8760ce2f1571957 (cited by lk-4adcb8ed-93fe-4789-bd92-420914f986b9)

```text
Art. 3.2.3.1. Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:
1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of
2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of
3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-cd45e198db8686fbdd1d25f6 (context by lk-4adcb8ed-93fe-4789-bd92-420914f986b9)

```text
Art. 3.2.3.2. De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden.
```

### flemish-vlarem-ii-1995 p-4411380cae45dd9afbe2dacc (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
§ 2. De gevalideerde milieuaudit moet door de exploitant gedurende ten minste 5 jaar bewaard worden en ter beschikking gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-7731d5b223eff5621f830f7f (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
ART. 4.2.2.1. (vanaf 2017-02-23)
Het onder deze afdeling bedoelde bedrijfsafvalwater, ongeacht of het in gewone oppervlak-tewateren dan wel in de openbare riolering wordt geloosd, mag binnen de in art. 1.1.2. gegeven omschrijving, geen stoffen bevatten in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, die conform bijlage 2C als gevaarlijke stof zijn te beschouwen of die behoren tot de families en groepen van stoffen vermeld in deze bijlage 2C, noch enige andere stoffen met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, van de flora of de fauna. Hetzelfde geldt eveneens voor de lozing in oppervlaktewateren van stoffen die eutrofiring van de ontvangende wateren kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-7342487f745b6fe9297611e4 (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
ART. 4.2.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-7dd52f5af161c5e386c953b0 (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
4.1.12.5. (20/09/2013 - ...)
[Afdeling 4.1.13. GPBV-installaties (ing. BVR 7 juni 2013, art. 74, I: 1 september 2013)]
4.1.13.1.
4.1.13.1. (02/10/2014 - ...)
4.1.13.2.
4.1.13.2. (02/10/2014 - ...)
4.1.13.3.
4.1.13.3. (02/10/2014 - ...)
4.1.13.4.
4.1.13.4. (02/10/2014 - ...)
4.1.13.5.
4.1.13.5. (02/10/2014 - ...)
HOOFDSTUK 4.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 4.2.1. Toepassingsgebied en algemene bepalingen
4.2.1.1.
4.2.1.1. (08/04/2025 - ...)
4.2.1.2.
4.2.1.2. (08/04/2025 - ...)
4.2.1.3.
4.2.1.3. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-8c6590ee880f7a94eb9e9b61 (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
4.2.1.4.
4.2.1.4. (03/11/2026 - ...)
TUSSENTITEL: LOZING VAN BEDRIJFSAFVALWATER EN KOELWATER
Afdeling 4.2.2. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat
4.2.2.1.
4.2.2.1. (23/02/2017 - ...)
Subafdeling 4.2.2.1. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat in de gewone oppervlaktewateren [... (geschr. BVR 23 december 2011, art. 40, I: 31 maart 2012)]
4.2.2.1.1.
4.2.2.1.1. (31/03/2012 - ...)
Subafdeling 4.2.2.2. [... (opgeh. BVR 23 december 2011, art. 42, I: 31 maart 2012)]
4.2.2.2.1.
4.2.2.2.1. (31/03/2012 - ...)
4.2.2.2.2.
4.2.2.2.2. (31/03/2012 - ...)
Subafdeling 4.2.2.3. [Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering (verv. BVR 23 december 2011, art. 43, I: 31 maart 2012)]
4.2.2.3.1.
4.2.2.3.1. (19/04/2014 - ...)
4.2.2.3.2.
4.2.2.3.2. (01/08/2008 - ...)
4.2.2.3.3.
```

### flemish-vlarem-ii-1995 p-89e4683ae3557a04d5534fc0 (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
4.2.2.3.3. (01/08/2008 - ...)
Afdeling 4.2.3. Lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat
4.2.3.1.
4.2.3.1. (01/01/2019 - ...)
[Afdeling 4.2.3bis. Werking en onderhoud van een koolwaterstofafscheider (ing. BVR 3 mei 2019, art. 18, I: 1 oktober 2019)]
4.2.3bis.1.
4.2.3bis.1. (01/10/2019 - ...)
4.2.3bis.2.
4.2.3bis.2. (01/10/2019 - ...)
4.2.3bis.3.
4.2.3bis.3. (01/10/2019 - ...)
4.2.3bis.4.
4.2.3bis.4. (01/10/2019 - ...)
4.2.3bis.5.
4.2.3bis.5. (01/01/2025 - ...)
Afdeling 4.2.4. Lozing van koelwater
4.2.4.1.
4.2.4.1. (23/02/2017 - ...)
TUSSENTITEL: METINGEN EN CONTROLE BIJ LOZING VAN BEDRIJFSAFVALWATER, BEMALINGSWATER, KOELWATER EN INFLUENT/EFFLUENT VAN WATERZUIVERINGSINSTALLATIES
Afdeling 4.2.5. Metingen en controle
```

### flemish-vlarem-ii-1995 p-6989e4aff26ab555d3b2a62b (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
§ 3. Voor de indelingscriteria die lager liggen dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van titel II van het VLAREM, geldt dat de bedrijven vergunningsplichtig zijn voor deze parameter zodra de concentratie in het afvalwater boven de rapportagegrens ligt. Als de rapportagegrens in de toekomst evolueert tot onder het indelingscriterium, geldt uiteraard het indelingscriterium.
```

### flemish-vlarem-ii-1995 p-fa3cdc80bb33c92285de2833 (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
§ 4. Voor de onderstaande tabel geldt de onderstaande legende:
1° kolommen "Milieukwaliteitsnorm gemiddelde" (JG-MKN): in deze kolommen is de milieukwaliteitsnorm uitgedrukt als jaargemiddelde. Tenzij anders is aangegeven, is die van toepassing op de totale concentratie van alle isomeren;
2° kolommen "Milieukwaliteitsnorm maximum" (MAC-MKN): in deze kolommen is de milieukwaliteitsnorm uitgedrukt als maximaal aanvaardbare concentratie. Als voor de MAC-MKN "niet van toepassing" wordt aangegeven, worden de JG-MKN-waarden verondersteld bescherming te bieden tegen kortdurende verontreinigingspieken in continue lozingen, aangezien die aanzienlijk lager liggen dan de op basis van acute toxiciteit afgeleide waarden. Als voetnoot (D) van toepassing is, betekent dit dat er onvoldoende data beschikbaar waren om een MAC-MKN af te leiden;
3° kolom "Biotanorm": in deze kolom wordt de biotanorm vermeld;
4° kolom "Indelingscriterium GS": de concentratie vanaf wanneer het afvalwater beschouwd moet worden als "bedrijfsafvalwater met gevaarlijke stoffen";
5° kolom "Europese context": daarin wordt aangegeven of de stof genormeerd is vanuit Europa, en wordt vastgelegd wat de prioritaire stoffen zijn en de prioritair gevaarlijke stoffen conform lijst III van bijlage 2C;
6° PS = prioritaire stof: voor deze stoffen moeten conform artikel 1.2.2, eerste lid, 2°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 maatregelen getroffen worden die gericht zijn op progressieve vermindering;
7° PGS = prioritair gevaarlijke stof: daarvoor moeten conform artikel 1.2.2, eerste lid, 2°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 maatregelen getroffen worden met het oog op stopzetting of geleidelijke beëindiging van lozingen, emissies en verliezen;
8° VS = een aantal verontreinigende stoffen: bij de Europese richtlijn Gevaarlijke Stoffen (2006/11/EG - dat is de gecodificeerde versie van de vroegere richtlijn 76/464/EEG) werden indertijd via een aantal dochterrichtlijnen voor achttien parameters milieukwaliteitsnormen opgelegd. Tien van die stoffen zijn opnieuw opgenomen als prioritaire stof en krijgen een nieuwe norm op Europees niveau. De acht overige parameters worden niet aangeduid als prioritaire stof (en vallen dus onder "andere verontreinigende stoffen"); hun bestaande norm is overgenomen in richtlijn 2008/105/EG;
9° () = het volgnummer van de stof of stofgroep, vermeld in de richtlijnen 2008/105/EG en 2013/39/EG en overgenomen in lijst III van bijlage 2C.
10° kolom "CAS-nummer": het nummer van de stof of stofgroep volgens de CAS-nummering (Chemical Abstract Services).
| | | RIVIEREN EN MEREN | OVERGANGSWATER
CAS- nummer | Parameter | Eenheid | Milieu-kwaliteitsnorm gemiddelde (JG-MKN) | Milieu-kwaliteitsnorm maximum (MAC-MKN) | Milieu-kwaliteitsnorm gemiddelde (JG-MKN) | Milieu-kwaliteitsnorm maximum (MAC-MKN) | Biota-norm (µg/kg nat gewicht) | Indelings-criterium GS | Europese Context
gevaarlijke stoffen: organische stoffen
309-00-2 | aldrin | µg/l | Σ = 0,01 | niet van toepassing | Σ = 0,005 | niet van toepassing | | Σ = 0,01 | VS
60-57-1 | dieldrin
72-20-8 | endrin
465-73-6 | isodrin
95-85-2 | 2-amino-4-chloorfenol | µg/l | 10 | niet van toepassing | 10 | niet van toepassing | | 10
2642-71-9 | azinfos-ethyl | µg/l | 0,01 | 0,1 | 0,01 | 0,1 | | 0,01
```

### flemish-vlarem-ii-1995 p-cea91233db06dd29c3064a5c (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
86-50-0 | azinfos-methyl | µg/l | 0,002 | 0,01 | 0,002 | 0,01 | | 0,002
71-43-2 | benzeen | µg/l | 10 | 50 | 8 | 50 | | 10 | PS (4)
92-87-5 | benzidine | µg/l | 0,6 | 6 | 0,6 | 6 | | 0,6
100-44-7 | alfa-chloortolueen (benzylchloride) | µg/l | 1 | 10 | 1 | 10 | | 1
98-87-3 | alfa-alfa-dichloortolueen (benzalchloride) | µg/l | 5 | niet van toepassing | 5 | niet van toepassing | | 5
74070-46-5 | aclonifen | µg/l | 0,12 | 0,12 | 0,012 | 0,012 | | 0,12 | PS (38)
42576-02-3 | bifenox | µg/l | 0,012 | 0,04 | 0,0012 | 0,004 | | 0,012 | PS (39)
28159-98-0 | cybutryne | µg/l | 0,0025 | 0,016 | 0,0025 | 0,016 | | 0,0025 | PS (40)
52315-07-8 | cypermethrin | µg/l | 0,00008 | 0,0006 | 0,000008 | 0,00006 | | 0,00008 | PS (41)
(A) | dioxinen en dioxineachtige verbindingen | µg/l | | | | | 0,0065 (B)(C) | rapportagegrens | PGS (37)
92-52-4 | difenyl | µg/l | 2 | 10 | 2 | 10 | | 2
56-23-5 | koolstoftetra- chloride | µg/l | 12 | niet van toepassing | 12 | niet van toepassing | | 12 | VS
302-17-0 | trichlooracetal-dehyde-hydraat | µg/l | 500 | 5000 | 500 | 5000 | | 500
57-74-9 | cis-chloordaan trans-chloordaan | µg/l | Σ = 0,002 | Σ = 0,04 | Σ = 0,002 | Σ = 0,04 | | Σ = 0,002
79-11-8 | chloorazijnzuur | µg/l | 0,6 | 3 | 0,6 | 3 | | 0,6
95-51-2 | o-chlooraniline | µg/l | Σ = 1 | Σ = 5 | Σ = 1 | Σ = 5 | | Σ = 1
108-42-9 | m-chlooraniline
106-47-8 | p-chlooraniline
108-90-7 | chloorbenzeen | µg/l | 6 | 40 | 6 | 40 | | 6
97-00-7 | 1-chloor-2,4-dinitrobenzeen | µg/l | 5 | 20 | 5 | 20 | | 5
```

### flemish-vlarem-ii-1995 p-7a35ec4dea494716b8d145bf (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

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

### flemish-vlarem-ii-1995 p-2f86736cd593167aa248f475 (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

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

### flemish-vlarem-ii-1995 p-499c57cce53305d51c239173 (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
Lijst II omvat de stoffen, vermeld in artikel 3, in de kolom ‘Parameter’, van bijlage 2.3.1 van titel II van het VLAREM.
Lijst III Lijst van prioritaire stoffen op het gebied van het waterbeleid
Lijst III Lijst van prioritaire stoffen op het gebied van het waterbeleid, ter gedeeltelijke omzetting van richtlijn 2013/39/EU van het Europees Parlement en de Raad van 12 augustus 2013 tot wijziging van Richtlijn 2000/60/EG en Richtlijn 2008/105/EG wat betreft prioritaire stoffen op het gebied van het waterbeleid
LIJST VAN PRIORITAIRE STOFFEN OP HET GEBIED VAN HET WATERBELEID
Nummer | CAS-nummer (1) | EU-nummer (2) | Naam van de prioritaire stof (3) | Aangewezen alsprioritair gevaarlijke stof
(1) | 15972-60-8 | 240-110-8 | alachloor
(2) | 120-12-7 | 204-371-1 | antraceen | X
(3) | 1912-24-9 | 217-617-8 | atrazine
(4) | 71-43-2 | 200-753-7 | benzeen
(5) | n.v.t. | n.v.t. | gebromeerde difenylethers | X (4)
(6) | 7440-43-9 | 231-152-8 | cadmium en cadmiumverbindingen | X
(7) | 85535-84-8 | 287-476-5 | chlooralkanen C 10-13 | X
(8) | 470-90-6 | 207-432-0 | chloorfenvinfos
(9) | 2921-88-2 | 220-864-4 | chloorpyrifos (chloorpyrifosethyl)
(10) | 107-06-2 | 203-458-1 | 1,2-dichloorethaan
(11) | 75-09-2 | 200-838-9 | dichloormethaan
(12) | 117-81-7 | 204-211-0 | di(2-ethylhexyl)ftalaat (DEHP) | X
(13) | 330-54-1 | 206-354-4 | diuron
(14) | 115-29-7 | 204-079-4 | endosulfan | X
(15) | 206-44-0 | 205-912-4 | fluoranteen
```

### flemish-vlarem-ii-1995 p-c4880f4c17af41a37506e2ed (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
(16) | 118-74-1 | 204-273-9 | hexachloorbenzeen | X
(17) | 87-68-3 | 201-765-5 | hexachloorbutadieen | X
(18) | 608-73-1 | 210-168-9 | hexachloorcyclohexaan | X
(19) | 34123-59-6 | 251-835-4 | isoproturon
(20) | 7439-92-1 | 231-100-4 | lood en loodverbindingen
(21) | 7439-97-6 | 231-106-7 | kwik en kwikverbindingen | X
(22) | 91-20-3 | 202-049-5 | naftaleen
(23) | 7440-02-0 | 231-111-4 | nikkel en nikkelverbindingen
(24) | n.v.t. | n.v.t. | nonylfenolen | X (5)
(25) | n.v.t. | n.v.t. | octylfenolen (6)
(26) | 608-93-5 | 210-172-0 | pentachloorbenzeen | X
(27) | 87-86-5 | 201-778-6 | pentachloorfenol
(28) | n.v.t. | n.v.t. | polycyclische aromatische koolwaterstoffen (PAK) (7) | X
(29) | 122-34-9 | 204-535-2 | simazine
(30) | n.v.t. | n.v.t. | tributyltinverbindingen | X (8)
(31) | 12002-48-1 | 234-413-4 | trichloorbenzenen
(32) | 67-66-3 | 200-663-8 | trichloormethaan (chloroform)
(33) | 1582-09-8 | 216-428-8 | trifluraline | X
(34) | 115-32-2 | 204-082-0 | dicofol | X
(35) | 1763-23-1 | 217-179-8 | perfluoroctaansulfonzuur en de derivaten ervan (PFOS) | X
```

### flemish-vlarem-ii-1995 p-4140b83a8ad20e7b1d9dadf6 (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
ART. 2.3.6.2. (vanaf 2019-01-01)
Overeenkomstig de bepalingen van de Richtlijn 91/271/EEG:
- worden de controlegegevens met betrekking tot de naleving van de door dit reglement aan stedelijke water-zuiveringsinstallaties gestelde eisen bewaard en binnen 6 maanden na ontvangst van een verzoek daartoe door de Vlaamse Milieumaatschappij via de geëigende kanalen ter beschikking gesteld van de EU-Commissie;
- wordt door de Vlaamse Milieumaatschappij via de geëigende kanalen aan de EU-Commissie uiterlijk op 1 januari 1996 informatie verstrekt over het programma dat voor de tenuitvoerlegging van de Richtlijn 91/271/EEG inzake de behandeling van stedelijk afvalwater dient opgesteld.
- dient de Vlaamse Milieumaatschappij om de twee jaar een rapport te publiceren over de situatie inzake de afvoer van stedelijk afvalwater en slib in het Vlaamse Gewest. De in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap moet hiertoe aan de Vlaamse Milieumaatschappij de nodige informatie betreffende de afvoer van slib verstrekken. Deze rapporten worden be-schikbaar gehouden voor overmaking aan de Commissie.
- stelt de Vlaamse Milieumaatschappij om de twee jaar het programma voor de behandeling van stedelijk afvalwater voor het Vlaamse Gewest op overeenkomstig de tabellen in Beschikking 93/481/EU. Deze informatie wordt conform artikel 17 van de richtlijn via de geigende kanalen aan de Commissie ter beschikking gesteld telkens uiterlijk op 30 juni en het volgende programma uiterlijk op 30 juni 1996.
- moet de Vlaamse Milieumaatschappij het net voor het meten van de waterkwaliteit van de oppervlaktewateren permanent afstemmen op de lozingen van de zuiveringsinstallaties en op de rechtstreekse lozingen van bedrijven wan-neer mag worden verwacht dat het ontvangende milieu significant zal worden benvloed, en dit indien het lozingen betreft van installaties die tenminste 4.000 i.e. vertegenwoordigen (onder rechtstreekse lozing wordt verstaan elke lo-zing die niet via openbare waterzuiveringssystemen in ontvangende wateren wordt geloosd).
- organiseert de Vlaamse Milieumaatschappij, indien het Vlaams Gewest in kennis wordt gesteld van een nadelige beïnvloeding van wateren die onder de jurisdictie van een Lidstaat van de EU of de bevoegdheid van het Brusselse Hoofdstedelijk Gewest of het Waalse Gewest vallen door lozingen van stedelijk afvalwater uit het Vlaamse Gewest, het nodige overleg om na te gaan om welke lozingen het gaat en welke maatregelen aan de bron moeten worden genomen om de getroffen wateren te beschermen.
- worden alle oppervlaktewateren van het Vlaamse Gewest overeenkomstig art. 5, lid 1 van Richtlijn 91/271/EEG aan-geduid als "kwetsbaar gebied". In het Vlaamse Gewest worden geen "minder kwetsbare gebieden" als bedoeld in art. 6, lid 1 van dezelfde Richtlijn, aangewezen.
- wordt op het gehele grondgebied van het Vlaamse Gewest een minimumpercentage van de vermindering van de totale vracht voor de totaliteit van de openbare waterzuiveringsinstallaties vastgelegd van tenminste 75 % voor de totale fosfor en tenminste 75 % voor de totale stikstof.
- indien de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap gebruik wenst te maken van de uitzonderingsbepaling opgenomen in voetnoot (5) bij bijlage 5.3.1.a. van titel II van het VLAREM, is deze vennootschap gelast op basis van een wetenschappelijke studie aan te tonen dat hiermee op jaarbasis hetzelfde beschermingsniveau wordt verkregen; in dit geval stelt de Vlaamse Mi-lieumaatschappij, via de geëigende kanalen, de Commissie hiervan in kennis.
```

### flemish-vlarem-ii-1995 p-3d112a522461e64f6d17efe1 (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
ART. 4.2.3.1. (vanaf 2019-01-01)
1° Onverminderd de in dit besluit vastgestelde emissiegrenswaarden dient de lozing van gevaarlijke stoffen van bijlage 2C maximaal te worden voorkomen door de toepassing van de beste beschikbare technieken.
2° Voor de lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen van bijlage 2C bevat gelden dezelfde algemene emissiegrenswaarden als in de Afdeling 4.2.2. voorgeschreven voor de lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, behoudens het bepaalde onder 3° hierna.
3° Van de gevaarlijke stoffen als bedoeld in bijlage 2C, mogen in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, enkel die stoffen worden geloosd waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrenswaarden zijn vastgesteld overeenkomstig het bepaalde in art. 2.3.6.1.
Deze emissiegrenswaarden bepalen:
a) de in de lozingen toelaatbare maximumconcentratie van een stof; in geval van verdunning moet de in dit besluit voor bedoelde stof vastgestelde emissiegrenswaarde worden gedeeld door de verdunningsfactor;
b) de in de lozingen toelaatbare maximumhoeveelheid van een stof tijdens een of meer bepaalde perioden; zo nodig kan deze hoeveelheid bovendien worden uitgedrukt in een gewichtseenheid van de verontreinigende stof per eenheid van het element dat kenmerkend is voor de verontreinigende werkzaamheid (bijvoorbeeld gewichtseenheid per grondstof of per eenheid produkt).
c) als het geloosde bedrijfsafvalwater afkomstig is van het gebruik van gewoon oppervlaktewater of van grondwater of van water bestemd voor menselijke consumptie als vermeld in artikel 2.1.2, 32°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, kunnen de emissiegrenswaarden, vermeld in punt a) en b), vermeerderd worden met het gehalte of de hoeveelheid in het opgenomen water, als dat principe vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit bijkomend aan de opgelegde norm.
```

### flemish-vlarem-ii-1995 p-9b5a378b2a2061b2b0f0841c (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
ART. 5.2.1.4. (vanaf 2019-01-01)
```

### flemish-vlarem-ii-1995 p-c39c298723d08d9be2fb5b34 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§ 9. De afwatering van de beëindigde stortvakken gebeurt zo dat het regenwater zonder te worden verontreinigd kan afvloeien of worden weggepompt.
```

### flemish-vlarem-ii-1995 p-2ab328d4b08fb733dae4bd93 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
ART. 5.6.1.3.8. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bedraagt de afstand tussen de houders onderling ten minste 0,5 m en tussen de houders en de binnenwanden van de inkuiping of de onderkant van de dammen ten minste de helft van de hoogte van de houders.
Deze laatste verplichting vervalt:
1° bij opslag van gevaarlijke vloeistoffen in dubbelmantelhouders of houders met ringmantel of een gelijkwaardige afscherming, die er voor zorgt dat eventuele lekvloeistof binnen de inkuiping terechtkomt, of
2° bij opslag van brandbare vloeistoffen met een vlampunt van meer dan 100 °C of extra zware stookolie, ongeacht het vlampunt, en een voldoende viscositeit waardoor de eventuele lekvloeistof binnen de inkuiping terechtkomt.
```

### flemish-vlarem-ii-1995 p-04b9574253140d50a1312347 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
ART. 5.6.2.3.3. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8a3f2bbbb5eb8d9759824ae6 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
1° | a) | meer dan 0,5 ton tot en met 1 ton | 3
| b) | meer dan 1 ton tot en met 2 ton | 3 | | | | A
2° | meer dan 2 ton | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | 1 | G,M,X | A | M1 | B,S
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
```

### flemish-vlarem-ii-1995 p-44e9973dcf21be4c7b1a2020 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
a) | maximaal 2,5 ha | 2 | | | | O
b) | meer dan 2,5 ha | 1 | | B | M2 | A
2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
a) | maximaal 10 ha | 2 | | | | O
b) | meer dan 10 ha | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
| 2° | meer dan 50.000 l tot en met 5.000.000 l | 2 | | | | A*
| 3° | meer dan 5.000.000 l | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
1° | inrichtingen met maximaal 2 verdeelslangen | 3
2° | overige inrichtingen | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
1° | tot en met 1000 ton | 3 | | | | B
2° | van meer dan 1000 ton tot en met 10.000 ton | 2 | G | | | B
3° | van meer dan 10.000 ton | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
```

### flemish-vlarem-ii-1995 p-38541cd67662003d455be2d0 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
1° | organisch-chemische producten, zoals:
| a) | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | 1 | G,M,X | A | M1 | B,S
| b) | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | 1 | G,M,X | A | M1 | B,S
| c) | zwavelhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| d) | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | 1 | G,M,X | A | M1 | B,S
| e) | fosforhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| f) | halogeenhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| g) | Organometaalverbindingen | 1 | G,M,X | A | M1 | B,S
| h) | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | 1 | G,M,X | A | M1 | B,S
| i) | synthetische rubber | 1 | G,M,X | A | M1 | B,S
| j) | kleurstoffen en pigmenten | 1 | G,M,X | A | M1 | B,S
| k) | tensioactieve stoffen en tensiden | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-1995 p-c010b21e46f8964f1d336461 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§2. ...
```

### flemish-vlarem-ii-1995 p-4618df812c03922a2eee3461 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
ART. 5.6.1.3.17. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-5d2ef5fe76f7d45d0855075e (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-e1961126c2102ffaadb4764c (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-14bb781225c6837ce1709d66 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-8a8d08413bff1aae8efb638f (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-030301d4f9e9ab5b88e93c49 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§6. In afwijking van paragraaf 4, voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-0751baa7d49015bbe83d08cf (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§7. In bestaande tankenparken voor de opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone zijn sinds 1 augustus 1997 waarnemingsbuizen geplaatst overeenkomstig artikel 5.6.1.3.11.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-ccc2a32aaa60b4b0a82f8207 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de milieuvergunning, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:
1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan wordt aan paragraaf 3;
2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-7c562769709e03d36e1ee5c1 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§8. De producten mogen niet buiten de opslagruimte, die daartoe bestemd is, worden opgeslagen. De verplaatsbare lege gecontamineerde recipiënten die gevaarlijke producten hebben bevat, worden opgeslagen op een plaats, die hiervoor voorbehouden is en die duidelijk is aangegeven.
```

### flemish-vlarem-ii-1995 p-1b0bd9ce08a897a0098c7b03 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
ART. 5.6.1.3.18. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-0f953bc9c6a25f629f47bff2 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn, zoals vermeld in artikel 5.6.1.3.17, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-506eade7d1273ebd5b0ea34a (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§4. In afwijking van paragraaf 1, voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-cb9b329b7f66f0dbfae1c07d (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§5. In tankenparken met houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.6.1.3.11 tenzij deze reeds geplaatst zijn op basis van dit besluit.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-1995 p-88ac6cdbf5634a15a1417559 (context by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
Artikel 6.3.0.2, 6.3.0.3 en 6.3.0.4 zijn niet van toepassing bij muziekactiviteiten in openlucht als een toelating is verkregen van het college van burgemeester en schepenen voor die muziekactiviteit als vermeld in artikel 6.7.3, § 3. Die uitzondering geldt alleen voor lichtbronnen die worden gebruikt voor het optreden en, als dat nodig is, voor de testperiodes die nodig zijn om de lichtbronnen voorafgaand aan de muziekactiviteit af te stellen.
De lichtbronnen worden zo afgesteld dat ze maximaal de doelzone voor het podium verlichten en naburige percelen en panden niet aanstralen. Het is verboden het luchtruim met sky-tracers, zoeklichten of vergelijkbare armaturen te verlichten.
```

### flemish-vlarem-ii-1995 p-7031adb5640329e6c78901f1 (cited by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
ART 6.9.1.1bis. (vanaf 2019-10-01)
De gebruiker van de grondwaterwinning neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedstraal van een grondwaterwinning te vermijden.
```

### flemish-vlarem-ii-1995 p-c67e0db8ea46bb7d9310854e (context by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
ART 6.9.1.1ter. (vanaf 2019-10-01)
Het is verboden grondwaterwinningen en boringen, met uitzondering van peilputten, aan te leggen of te gebruiken als deze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones.
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (context by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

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

### flemish-vlarem-ii-1995 p-26aca010dd1b4f3d13163a56 (context by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
ART. 5.52.0.1. (vanaf )
Voor inrichtingen, bedoeld onder rubriek 52 van de indelingslijst, worden geen sectorale voorschriften bepaald. De algemene bepalingen (en in het bijzonder de voorschriften van hoofdstuk 4.3.) en eventueel toepasselijke sectorale en bijzondere voorwaarden zijn onverminderd van toepassing.
```

### flemish-vlarem-ii-1995 p-71769b721271d454f9ad3a02 (cited by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
ART. 5.53.1.3. (vanaf )
De exploitant neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedsstraal van een grondwaterwinning te vermijden. Indien door het onttrekken van het grondwater zet-tingsgevoelige gronden, inzonderheid veen en turf, ontwaterd kunnen worden, laat hij op zijn kosten voor de ingebruikname van de grondwaterwinning een plaatsbeschrijving uitvoeren van al de constructies gelegen in zettingsgevoelige gronden die door ontwatering een gevaar zijn voor de stabiliteit van deze constructies binnen de invloedszone. Op deze constructies worden zettingsbakens aangebracht en genivelleerd ten opzichte van een referentiepunt buiten de invloedszone. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-28087a67bb3a6c2f77d3d958 (context by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
ART. 5.53.2.1. (vanaf )
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voor-komen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

