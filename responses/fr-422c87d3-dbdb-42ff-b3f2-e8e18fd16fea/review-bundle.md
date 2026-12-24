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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 05e6cdea1bf5909acefb873465a51d2dcbe07985"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.8,
  "detail": "run by the remote factory executor at 05e6cdea1bf5909acefb873465a51d2dcbe07985"
 }
]
```

## lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c

- inputSha256: `348863ab6bc6e7f175f1fe1104dc136dca45895d744d509e90aadd28fcbe6f6b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bdc475b9562c224d0e22ab6a (context), flemish-vlarem-ii-1995/p-94066e064927facce81dce4f (cited), flemish-vlarem-ii-1995/p-37ffb3f522f0759e42209a97 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d962927103e28698ba772ae8 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c9e0fb7c6da089eb59498de1 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-a2813122220ef653add589ed (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c2125e48bb401ff99aa677e3 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-2a44b7d484f6d8240892251d (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-345a43da2228d6fe427e06ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c","kind":"obligation","title":"VLAREM II art. 5.2.1.2, § 5, first to third paragraphs (waste storage and treatment installations, rubric 2, version from 1 June 2020): only waste expressly named in the environmental permit may be accepted, and only the treatments for which the permit was granted may be carried out; where the permit does not say which waste or treatments, it is limited to those named in the application; the operator is responsible for acceptance, which rests on the waste the permit allows, on the technical processability of the waste in the installation and, where necessary and relevant, on regular waste analyses or tests","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94066e064927facce81dce4f","versionStart":"2020-06-01","quote":"§5. In de inrichting voor de opslag en verwerking van afvalstoffen mogen alleen die afvalstoffen worden aanvaard die uitdrukkelijk vermeld zijn in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit niet bepaald is welke afvalstoffen opgeslagen en verwerkt kunnen worden, is de vergunning beperkt tot de afvalstoffen die in de aanvraag zijn vermeld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94066e064927facce81dce4f","versionStart":"2020-06-01","quote":"In de inrichting voor de opslag en verwerking van afvalstoffen mogen alleen die behandelingen worden uitgevoerd waarvoor de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit niet bepaald is welke behandelingen kunnen worden toegepast, is de vergunning beperkt tot de behandelingen die in de aanvraag zijn vermeld."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94066e064927facce81dce4f","versionStart":"2020-06-01","quote":"De exploitant is verantwoordelijk voor de aanvaarding van de afvalstoffen. De aanvaarding van de afvalstoffen gebeurt op basis van de door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit toegelaten afvalstoffen en steunt op de technische verwerkbaarheid van de afvalstoffen in de inrichting en, indien nodig en relevant, op regelmatige afvalstoffenanalyses en/of -testen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-c9e0fb7c6da089eb59498de1","versionId":"1553161","versionStart":"2026-11-03","quote":"afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen"}],"actor":{"text":"Operator of an installation for the storage and treatment of waste (rubric 2).","evidenceIds":["e1","e3","e4"]},"action":{"text":"Accepts only waste expressly named in the environmental permit (or, if the permit does not say which waste may be stored and treated, the waste named in the application), carries out only the treatments for which the permit was granted (or, failing that, those named in the application), and is responsible for acceptance, which rests on the waste the permit allows, on the technical processability of the waste in the installation and, where necessary and relevant, on regular waste analyses or tests.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Chapter 5.2 applies to installations of rubric 2 of the classification list (art. 5.2.1.1, § 1).","evidenceIds":["e4"]}],"exceptions":[{"text":"Under art. 5.2.1.1, § 3 the conditions on acceptance of waste do not apply to storage of waste, pending its regular removal, at the installation where the waste is produced.","evidenceIds":["e5"]},{"text":"Under art. 5.2.1.1, § 6 the section does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list. In the classification list in force from 3 November 2026, rubric 2.2.2, h) (class 3) covers the storage and mechanical treatment of waste from one specific construction and demolition site or road work where at least 50% of the materials are usefully applied after treatment at their place of origin, the installation will be in operation for no longer than one year and it stands at most 1000 m from the road work or on the spot (on the parcel itself or an adjacent parcel) of the construction and demolition site; rubrics 2.3.2, f) and 2.3.3, b) cover residual liquids from filling and cleaning equipment for applying plant protection products (2.3.2, f) excluding hand and knapsack sprayers).","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["The duty rests on the receiving waste installation. A crusher or screen working on one construction and demolition site or road work is outside this section only if it meets every condition of rubric 2.2.2, h) (one specific site or road work, at least 50% of the materials usefully applied at their place of origin, operation of at most one year, location on or next to the site parcel or within 1000 m of the road work); one that does not is not excluded by § 6, and its classification under another heading of rubric 2 was not determined here. lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c also quotes rubric 2.2.2, h).","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.2.1.1 as (04/10/2014 - ...) and art. 5.2.1.2 as (01/06/2020 - ...) in its table of contents, with no later version, and contains the quoted text of those two articles unchanged. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","The fourth paragraph of § 5 (load inspection, non-conformity procedure, written confirmation) is stated in lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15 and § 6 (totals) in lk-74d7f256-994a-4011-b537-81cbfa0bafdb. Art. 5.2.1.1, § 2 (the chapter applies without prejudice to the Materials Decree of 23 December 2011 and its implementing decrees) was read and is not claimed.","LR5 improvement 2026-12-24: split from lk-cf30352b-e25c-4d92-8649-5199f0769c4a, which joined the permit limits on accepted waste and treatments (art. 5.2.1.2, § 5, first and second paragraphs), the load inspection and written acceptance (§ 5, fourth paragraph) and the totals on the supervisor's request (§ 6), rules with different triggers that are separately amendable; two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split. Following both blind Opus reviews and a GPT-6.2 review, the third paragraph of § 5 (responsibility for and basis of acceptance) is added.","LR5 improvement 2026-12-24: following a final review (claude-w25-rev-b, MAJOR; claude-w25-rev-a, MINOR) of package lp-ba25ee1f1f1e3bdecc460be6, the unconditional statement that a crusher brought to one site is outside this section is replaced by the conditions of rubric 2.2.2, h), now quoted from the classification list with rubrics 2.3.2, f) and 2.3.3, b); following both final reviews, the currency note is narrowed to the 13 December 2026 consolidation.","Research proposition reviewed by Fable against the saved texts (as part of lk-cf30352b-e25c-4d92-8649-5199f0769c4a), not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cf30352b-e25c-4d92-8649-5199f0769c4a","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 5.2.1.2, § 5, first to third paragraphs (permit limits on accepted waste and treatments; basis of acceptance)."}]}
```

## lk-74d7f256-994a-4011-b537-81cbfa0bafdb

- inputSha256: `1e95f2dcb25183462e8364cb94711e2bb57f69b874f80dcd4be911d4b1772a2b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-94066e064927facce81dce4f (context), flemish-vlarem-ii-1995/p-37ffb3f522f0759e42209a97 (cited), flemish-vlarem-ii-1995/p-7d21b8fc42adfd3671fcf844 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d962927103e28698ba772ae8 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c9e0fb7c6da089eb59498de1 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-a2813122220ef653add589ed (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c2125e48bb401ff99aa677e3 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-2a44b7d484f6d8240892251d (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-345a43da2228d6fe427e06ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-74d7f256-994a-4011-b537-81cbfa0bafdb","kind":"obligation","title":"VLAREM II art. 5.2.1.2, § 6 (waste storage and treatment installations, rubric 2, version from 1 June 2020): the quantities of supplied, treated, stored and removed waste must be capable of being totalled, and on the supervisor's request the totals by heading number of the waste catalogue must be communicable within the shortest time","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37ffb3f522f0759e42209a97","versionStart":"2020-06-01","quote":"§ 6. De hoeveelheid aangevoerde, verwerkte, opgeslagen en afgevoerde afvalstoffen moet kunnen worden getotaliseerd. Op vraag van de toezichthouder moeten de totalen op basis van de rubrieknummers van de afvalstoffencatalogus binnen de kortste tijd kunnen worden meegedeeld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-c9e0fb7c6da089eb59498de1","versionId":"1553161","versionStart":"2026-11-03","quote":"afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen"}],"actor":{"text":"Operator of an installation for the storage and treatment of waste (rubric 2); the paragraph is passive and names no addressee.","evidenceIds":["e1","e2"]},"action":{"text":"Is able to total the quantities of supplied, treated, stored and removed waste and, on the supervisor's request, to communicate the totals by heading number of the waste catalogue within the shortest time.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.2 applies to installations of rubric 2 of the classification list (art. 5.2.1.1, § 1).","evidenceIds":["e2"]}],"exceptions":[{"text":"Under art. 5.2.1.1, § 6 the section does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list. In the classification list in force from 3 November 2026, rubric 2.2.2, h) (class 3) covers the storage and mechanical treatment of waste from one specific construction and demolition site or road work where at least 50% of the materials are usefully applied after treatment at their place of origin, the installation will be in operation for no longer than one year and it stands at most 1000 m from the road work or on the spot (on the parcel itself or an adjacent parcel) of the construction and demolition site; rubrics 2.3.2, f) and 2.3.3, b) cover residual liquids from filling and cleaning equipment for applying plant protection products (2.3.2, f) excluding hand and knapsack sprayers).","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"On the supervisor's request, 'binnen de kortste tijd' (within the shortest time); the text sets no fixed period.","evidenceIds":["e1"]}],"limitations":["Art. 5.2.1.1, § 3 disapplies the conditions on acceptance of waste, the work plan and the installation and infrastructure for storage of waste, pending its regular removal, at the installation where it is produced; whether the totals of § 6 count among those conditions is not stated, so that exception is not claimed for this rule. A crusher or screen working on one construction and demolition site or road work is outside this section only if it meets every condition of rubric 2.2.2, h) (one specific site or road work, at least 50% of the materials usefully applied at their place of origin, operation of at most one year, location on or next to the site parcel or within 1000 m of the road work); one that does not is not excluded by § 6, and its classification under another heading of rubric 2 was not determined here. lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c also quotes rubric 2.2.2, h).","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.2.1.1 as (04/10/2014 - ...) and art. 5.2.1.2 as (01/06/2020 - ...) in its table of contents, with no later version, and contains the quoted text of those two articles unchanged. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","The permit limits and basis of acceptance (§ 5, first to third paragraphs) are stated in lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c and the load inspection and written acceptance in lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15.","LR5 improvement 2026-12-24: split from lk-cf30352b-e25c-4d92-8649-5199f0769c4a, which joined the permit limits on accepted waste and treatments (art. 5.2.1.2, § 5, first and second paragraphs), the load inspection and written acceptance (§ 5, fourth paragraph) and the totals on the supervisor's request (§ 6), rules with different triggers that are separately amendable; two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split.","LR5 improvement 2026-12-24: following a final review (claude-w25-rev-b, MAJOR; claude-w25-rev-a, MINOR) of package lp-ba25ee1f1f1e3bdecc460be6, the unconditional statement that a crusher brought to one site is outside this section is replaced by the conditions of rubric 2.2.2, h), now quoted from the classification list with rubrics 2.3.2, f) and 2.3.3, b); following both final reviews, the currency note is narrowed to the 13 December 2026 consolidation.","Research proposition reviewed by Fable against the saved texts (as part of lk-cf30352b-e25c-4d92-8649-5199f0769c4a), not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cf30352b-e25c-4d92-8649-5199f0769c4a","evidenceIds":["e1"],"note":"Atomic successor: art. 5.2.1.2, § 6 (totals by waste-catalogue heading)."}]}
```

## lk-82218606-e5ee-41c9-b3c4-20c4777db0cd

- inputSha256: `e05b271f476bbd13e31738a6628c152a39c3aa5bac305f69109abf1237759f84`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-da0bde13ea778195a906182b (context), flemish-vlarem-ii-1995/p-b963a2e0f165614e34f7f6c2 (cited), flemish-vlarem-ii-1995/p-724aea24b1ab0d0541fd04fe (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82218606-e5ee-41c9-b3c4-20c4777db0cd","kind":"obligation","title":"VLAREM II annex 5.17.2, point 2.3.2 (construction control of a repair or modification of a tank, version from 1 January 2025): every repair or modification of a tank is submitted to the expert, who decides whether it calls for a new construction control and communicates the findings in writing to the builder or the operator; important modifications include replacing part of a tank because of corrosion, adding manholes, adding connections, adding a gas scrubber and changing essential construction parts; the construction control is carried out as set out in points 2.1 and 2.2, and the tank gets an additional identification plate under point 4.3 referring to that control","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Elke herstelling of wijziging aan de houder wordt voorgelegd aan de deskundige die bepaalt of die herstelling of wijziging aanleiding geeft tot een nieuwe controle op de bouw. De bevindingen worden schriftelijk meegedeeld aan de constructeur of de exploitant."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Belangrijke wijzigingen zijn onder meer het vervangen van een gedeelte van een houder vanwege corrosie, het toevoegen van mangat(en), het toevoegen van aansluitingen, het toevoegen van gaswasser, het aanpassen van essentiële constructieonderdelen.\nDe controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"De houder zal voorzien worden van een bijkomende kenplaat conform de eisen onder punt 4.3 en verwijzing naar de controle op de bouw."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025."}],"actor":{"text":"Not named: the paragraph is passive ('wordt voorgelegd') and does not say who submits the repair or modification; the expert decides and communicates the findings to the builder or the operator.","evidenceIds":["e2"]},"action":{"text":"Submits every repair or modification of the tank to the expert, who decides whether it calls for a new construction control and communicates the findings in writing to the builder or the operator; where a construction control follows, it is carried out under points 2.1 and 2.2 and the tank gets an additional identification plate referring to it.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Important modifications include replacing part of a tank because of corrosion, adding manholes, adding connections, adding a gas scrubber and changing essential construction parts.","evidenceIds":["e3"]},{"text":"The annex in this version applies to tanks built from 1 January 2025; unless otherwise provided, tanks built before that date meet annex 5.17.2 as it applied before 1 January 2025 (annex point 6).","evidenceIds":["e5","e6"]}],"timing":[{"text":"Annex version from 1 January 2025; the repair or modification is submitted to the expert, who then decides; the text sets no period.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. The later archived Codex copies of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and flemish-vlarem-ii-1995-codex-2026-12-13) show annex 5.17.2 under the same heading 'BIJLAGE 5.17.2. (vanaf 2025-01-01)' with identical text, and their table of contents lists it as '5.17.2. (01/01/2025 - ...)'. Art. 68 of the archived Flemish government decree of 6 September 2024 (flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06, Codex text) replaces annex 5.17.2 by annex 1 to that decree, and its art. 72 makes the decree enter into force on 1 January 2025. The Belgian Official Gazette texts were not read, and an amendment after 13 December 2026 was not checked.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them. Point 1 of the annex defines the expert ('deskundige') as a competent expert or an environmental expert in the discipline tanks for gases and dangerous substances recognised in the applicable (sub)domains (read, not quoted).","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Annex point 6 limits this version to tanks built from 1 January 2025; the former annex that governs older tanks is not in the archived text, so what it requires was not read.","Relevant to contractors who repair, cut into or modify tanks: the annex makes the expert's prior assessment the gate. Submission to the expert is required for every repair or modification; a new construction control follows only where the expert decides it is needed.","LR5 improvement 2026-12-24: split from lk-c4a7a0d1-dacc-4925-92ed-e8df3afcac24, which joined points 2.3.1 and 2.3.2 of annex 5.17.2 (different triggers and consequences); two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split. The actor now says that the paragraph does not name who submits.","LR5 improvement 2026-12-24: the currency limitation on annex 5.17.2 now states what the archived Codex copies of 10 and 13 December 2026 and the replacing decree of 6 September 2024 (art. 68 and 72) show, instead of saying that force was not verified (finding f1 of the final review claude-w25-rev-b, package lp-c84c9135b785a91176efd59a).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c4a7a0d1-dacc-4925-92ed-e8df3afcac24","evidenceIds":["e2","e3"],"note":"Atomic successor: annex 5.17.2, point 2.3.2 (repair or modification of a tank)."}]}
```

## lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479

- inputSha256: `e8f12ef25bf85825f18cc1715bac24fecced9b4fd2338acd957112ad99b2ac04`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-da0bde13ea778195a906182b (context), flemish-vlarem-ii-1995/p-b963a2e0f165614e34f7f6c2 (cited), flemish-vlarem-ii-1995/p-724aea24b1ab0d0541fd04fe (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context), flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479","kind":"obligation","title":"VLAREM II annex 5.17.2, point 2.3.1 (construction control after a change of destination of a built tank, version from 1 January 2025): where a tank was originally not classified and had no control of the built tank at construction, or no construction control was requested for a classified tank, and the operator wants to use it as a classified tank, or where the necessary documents are missing, the expert may still carry out a construction control under a code of good practice, as set out in points 2.1 and 2.2, judging whether an incomplete construction file suffices; a construction control that follows filling with another liquid than the one the tank was designed for is likewise carried out under points 2.1 and 2.2; such a control ends in a report approving or rejecting the tank, an approved tank gets a new identification plate under point 4.3 referring to the control, and if the builder is unknown the operator provides that plate himself without the builder's name and mark","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Als een houder oorspronkelijk niet ingedeeld was en geen controle op de gebouwde houder onderging bij de constructie of er geen controle op de bouw is aangevraagd voor een ingedeelde houder en als de exploitant die wil inzetten als ingedeelde\nhouder of als de noodzakelijke documenten ontbreken, kan de deskundige alsnog overgaan tot een controle op de bouw conform een code van goede praktijk."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"De controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2. Als het uitvoeringsdossier onvolledig is, is het aan de deskundige om te oordelen of de verkregen informatie volstaat om de houder te beoordelen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Als een houder een controle op de bouw ondergaat ten gevolge van vulling met een andere vloeistof dan die waarvoor hij is ontworpen, zal die controle uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Na een dergelijke controle op de bouw wordt een verslag opgesteld met de goedkeuring of de afkeuring van de houder. De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw. Als de constructeur niet bekend is, zorgt de exploitant zelf voor een kenplaat conform de eisen onder punt 4.3, met uitzondering van een verwijzing naar de naam en het merkteken van de constructeur."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit."}],"actor":{"text":"The expert (who may carry out the control and writes the report) and the operator of the tank (who wants to use it as a classified tank and, if the builder is unknown, provides the identification plate).","evidenceIds":["e2","e5"]},"action":{"text":"The expert may still carry out a construction control under a code of good practice, as set out in points 2.1 and 2.2, and judges whether an incomplete construction file gives enough information; after the control a report approves or rejects the tank, an approved tank gets a new identification plate under point 4.3 referring to the control, and where the builder is unknown the operator provides that plate himself.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"The tank was originally not classified and had no control of the built tank at construction, or no construction control was requested for a classified tank, and the operator wants to use it as a classified tank; or the necessary documents are missing.","evidenceIds":["e2"]},{"text":"Third paragraph: a construction control that a tank undergoes because it is filled with another liquid than the one it was designed for is carried out as set out in points 2.1 and 2.2. The paragraph says how such a control is done, not when it is required; for section 5.6.1 tanks, art. 5.6.1.1.10, first subparagraph, 8° (version from 1 January 2025) provides that a tank cannot be filled with another liquid than the one it was designed for unless an examination under annex 5.17.2 by an environmental expert in the discipline tanks for gases or dangerous substances, or by a competent expert, has shown that the tank is suitable and the installation meets the decree.","evidenceIds":["e4","e8"]},{"text":"The annex in this version applies to tanks built from 1 January 2025; unless otherwise provided, tanks built before that date meet annex 5.17.2 as it applied before 1 January 2025 (annex point 6).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. The later archived Codex copies of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and flemish-vlarem-ii-1995-codex-2026-12-13) show annex 5.17.2 under the same heading 'BIJLAGE 5.17.2. (vanaf 2025-01-01)' with identical text, and their table of contents lists it as '5.17.2. (01/01/2025 - ...)'. Art. 68 of the archived Flemish government decree of 6 September 2024 (flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06, Codex text) replaces annex 5.17.2 by annex 1 to that decree, and its art. 72 makes the decree enter into force on 1 January 2025. The Belgian Official Gazette texts were not read, and an amendment after 13 December 2026 was not checked.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them. Point 1 of the annex defines the expert ('deskundige') as a competent expert or an environmental expert in the discipline tanks for gases and dangerous substances recognised in the applicable (sub)domains (read, not quoted).","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Annex point 6 limits this version to tanks built from 1 January 2025; the former annex that governs older tanks is not in the archived text, so what it requires was not read.","Art. 5.6.1.1.10, first subparagraph, 8° is quoted only for section 5.6.1 tanks; whether chapter 5.17 and chapter 6.5 contain a similar rule was not read for this proposition.","LR5 improvement 2026-12-24: split from lk-c4a7a0d1-dacc-4925-92ed-e8df3afcac24, which joined points 2.3.1 and 2.3.2 of annex 5.17.2 (different triggers and consequences); two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split. The different-liquid paragraph is now stated as a rule on how the control is carried out, not as a separate ground for a late control, and the operative rule of art. 5.6.1.1.10, first subparagraph, 8° is added.","LR5 improvement 2026-12-24: the currency limitation on annex 5.17.2 now states what the archived Codex copies of 10 and 13 December 2026 and the replacing decree of 6 September 2024 (art. 68 and 72) show, instead of saying that force was not verified (finding f1 of the final review claude-w25-rev-b, package lp-c84c9135b785a91176efd59a).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c4a7a0d1-dacc-4925-92ed-e8df3afcac24","evidenceIds":["e2","e5"],"note":"Atomic successor: annex 5.17.2, point 2.3.1 (construction control after a change of destination)."}]}
```

## lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15

- inputSha256: `8ef4d63b68ae278b9d0f846d304c20f13855ca41c40354924b4949edae238454`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bdc475b9562c224d0e22ab6a (context), flemish-vlarem-ii-1995/p-94066e064927facce81dce4f (cited), flemish-vlarem-ii-1995/p-37ffb3f522f0759e42209a97 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d962927103e28698ba772ae8 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c9e0fb7c6da089eb59498de1 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-a2813122220ef653add589ed (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c2125e48bb401ff99aa677e3 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-2a44b7d484f6d8240892251d (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-345a43da2228d6fe427e06ef (context), flemish-vlarem-ii-1995/p-be1234e9a5ebb748a76f1e2c (context), flemish-vlarem-ii-1995/p-46c429cb0dc53b5e68d82258 (cited), flemish-vlarem-ii-1995/p-2ac7f84ab608666f916e98bb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15","kind":"obligation","title":"VLAREM II art. 5.2.1.2, § 5, fourth paragraph (waste storage and treatment installations, rubric 2, version from 1 June 2020): the operator checks the supplied waste for its provenance, origin, nature and quantity, inspects every load at least visually, acts under an internal non-conformity procedure when non-conformities are found, and confirms each accepted delivery of waste in writing","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94066e064927facce81dce4f","versionStart":"2020-06-01","quote":"De exploitant controleert de aangevoerde afvalstoffen op hun herkomst, oorsprong, aard en hoeveelheid. Elke vracht dient minstens visueel genspecteerd. Bij vaststelling van non-conformiteiten moet de exploitant handelen volgens een interne non-conformiteitsprocedure. De exploitant bevestigt elke aanvaarde aflevering van afvalstoffen schriftelijk."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-c9e0fb7c6da089eb59498de1","versionId":"1553161","versionStart":"2026-11-03","quote":"afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46c429cb0dc53b5e68d82258","versionStart":"2019-10-01","quote":"§3. In afwijking van de algemene bepalingen voor inrichtingen voor de verwerking van afvalstoffen zijn voor minirecyclageparken de volgende bepalingen niet van toepassing:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46c429cb0dc53b5e68d82258","versionStart":"2019-10-01","quote":"1° Artikel 5.2.1.2, § 5, vierde lid, inzake de controle van de aangevoerde afvalstoffen;"}],"actor":{"text":"Operator of an installation for the storage and treatment of waste (rubric 2).","evidenceIds":["e1","e2"]},"action":{"text":"Checks the supplied waste for its provenance, origin, nature and quantity, inspects every load at least visually, acts under an internal non-conformity procedure when non-conformities are found, and confirms each accepted delivery of waste in writing.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.2 applies to installations of rubric 2 of the classification list (art. 5.2.1.1, § 1).","evidenceIds":["e2"]}],"exceptions":[{"text":"Under art. 5.2.1.1, § 3 the conditions on acceptance of waste do not apply to storage of waste, pending its regular removal, at the installation where the waste is produced.","evidenceIds":["e3"]},{"text":"Under art. 5.2.1.1, § 6 the section does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list. In the classification list in force from 3 November 2026, rubric 2.2.2, h) (class 3) covers the storage and mechanical treatment of waste from one specific construction and demolition site or road work where at least 50% of the materials are usefully applied after treatment at their place of origin, the installation will be in operation for no longer than one year and it stands at most 1000 m from the road work or on the spot (on the parcel itself or an adjacent parcel) of the construction and demolition site; rubrics 2.3.2, f) and 2.3.3, b) cover residual liquids from filling and cleaning equipment for applying plant protection products (2.3.2, f) excluding hand and knapsack sprayers).","evidenceIds":["e4","e5","e6","e7"]},{"text":"Under art. 5.2.2.1.4, § 3, 1° (version from 1 October 2019) the fourth paragraph of art. 5.2.1.2, § 5, on the control of supplied waste, does not apply to mini recycling parks.","evidenceIds":["e8","e9"]}],"limitations":["The duty rests on the receiving waste installation. For a contractor the practical point is that each accepted load should come with a written acceptance confirmation that it can keep as evidence of disposal; whether the contractor must keep it is governed by VLAREMA (waste registers, identification forms), which was not read for this proposition. A crusher or screen working on one construction and demolition site or road work is outside this section only if it meets every condition of rubric 2.2.2, h) (one specific site or road work, at least 50% of the materials usefully applied at their place of origin, operation of at most one year, location on or next to the site parcel or within 1000 m of the road work); one that does not is not excluded by § 6, and its classification under another heading of rubric 2 was not determined here. lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c also quotes rubric 2.2.2, h).","The last sentence of the paragraph, by which the operator of a landfill notifies the supervising authority without delay of a refusal to accept waste, without prejudice to Regulation (EEC) No 259/93, applies to landfills only; it was read and is not claimed here.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.2.1.1 as (04/10/2014 - ...) and art. 5.2.1.2 as (01/06/2020 - ...) in its table of contents, with no later version, and contains the quoted text of those two articles unchanged. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","The permit limits and basis of acceptance (§ 5, first to third paragraphs) are stated in lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c and § 6 (totals) in lk-74d7f256-994a-4011-b537-81cbfa0bafdb.","LR5 improvement 2026-12-24: split from lk-cf30352b-e25c-4d92-8649-5199f0769c4a, which joined the permit limits on accepted waste and treatments (art. 5.2.1.2, § 5, first and second paragraphs), the load inspection and written acceptance (§ 5, fourth paragraph) and the totals on the supervisor's request (§ 6), rules with different triggers that are separately amendable; two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split.","LR5 improvement 2026-12-24: following a final review (claude-w25-rev-b, MAJOR; claude-w25-rev-a, MINOR) of package lp-ba25ee1f1f1e3bdecc460be6, the unconditional statement that a crusher brought to one site is outside this section is replaced by the conditions of rubric 2.2.2, h), now quoted from the classification list with rubrics 2.3.2, f) and 2.3.3, b); following both final reviews, the currency note is narrowed to the 13 December 2026 consolidation; the art. 5.2.2.1.4, § 3, 1° derogation for mini recycling parks, found when re-reading the instrument, is added as an exception.","Research proposition reviewed by Fable against the saved texts (as part of lk-cf30352b-e25c-4d92-8649-5199f0769c4a), not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cf30352b-e25c-4d92-8649-5199f0769c4a","evidenceIds":["e1"],"note":"Atomic successor: art. 5.2.1.2, § 5, fourth paragraph (load inspection and written acceptance)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-bdc475b9562c224d0e22ab6a (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

```text
§ 4. ...
```

### flemish-vlarem-ii-1995 p-94066e064927facce81dce4f (cited by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-74d7f256-994a-4011-b537-81cbfa0bafdb, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

```text
§5. In de inrichting voor de opslag en verwerking van afvalstoffen mogen alleen die afvalstoffen worden aanvaard die uitdrukkelijk vermeld zijn in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit niet bepaald is welke afvalstoffen opgeslagen en verwerkt kunnen worden, is de vergunning beperkt tot de afvalstoffen die in de aanvraag zijn vermeld.
In de inrichting voor de opslag en verwerking van afvalstoffen mogen alleen die behandelingen worden uitgevoerd waarvoor de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit niet bepaald is welke behandelingen kunnen worden toegepast, is de vergunning beperkt tot de behandelingen die in de aanvraag zijn vermeld.
De exploitant is verantwoordelijk voor de aanvaarding van de afvalstoffen. De aanvaarding van de afvalstoffen gebeurt op basis van de door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit toegelaten afvalstoffen en steunt op de technische verwerkbaarheid van de afvalstoffen in de inrichting en, indien nodig en relevant, op regelmatige afvalstoffenanalyses en/of -testen.
De exploitant controleert de aangevoerde afvalstoffen op hun herkomst, oorsprong, aard en hoeveelheid. Elke vracht dient minstens visueel genspecteerd. Bij vaststelling van non-conformiteiten moet de exploitant handelen volgens een interne non-conformiteitsprocedure. De exploitant bevestigt elke aanvaarde aflevering van afvalstoffen schriftelijk. In geval van stortplaatsen stelt de exploitant, onverminderd het bepaalde in Verordening (EEG) nr. 259/93, de toezichthoudende overheid onverwijld in kennis van een weigering afvalstoffen op zijn stortplaats te aanvaarden.
```

### flemish-vlarem-ii-1995 p-37ffb3f522f0759e42209a97 (cited by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-74d7f256-994a-4011-b537-81cbfa0bafdb, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

```text
§ 6. De hoeveelheid aangevoerde, verwerkte, opgeslagen en afgevoerde afvalstoffen moet kunnen worden getotaliseerd. Op vraag van de toezichthouder moeten de totalen op basis van de rubrieknummers van de afvalstoffencatalogus binnen de kortste tijd kunnen worden meegedeeld.
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-74d7f256-994a-4011-b537-81cbfa0bafdb, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-74d7f256-994a-4011-b537-81cbfa0bafdb, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-74d7f256-994a-4011-b537-81cbfa0bafdb, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-516a3862efc1c268a557b9e6 (cited by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

```text
§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd.
```

### flemish-vlarem-ii-1995 p-2f3a8665f4e0fdefa9d18311 (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

```text
§ 4. De hierna volgende algemene uitbatingsvoorwaarden worden, naargelang het type inrichting, aangevuld door de voorwaarden, opgenomen onder de afdelingen 5.2.2. (inrichtingen voor het opslaan en behandelen van afvalstoffen), 5.2.3. (verbrandingsinrichtingen voor afvalstoffen), 5.2.4. (stortplaatsen voor afvalstoffen in of op de bodem) en 5.2.5. (mono-stortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net).
```

### flemish-vlarem-ii-1995 p-a6f6c27e7fe7fd740188e995 (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-74d7f256-994a-4011-b537-81cbfa0bafdb, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

```text
§5. Dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, worden verzameld, behandeld en afgevoerd overeenkomstig de voorschriften van verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-5df3a91da09e0d979d427f31 (cited by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-74d7f256-994a-4011-b537-81cbfa0bafdb, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

```text
§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-829ca3649e674234ee115dee (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-74d7f256-994a-4011-b537-81cbfa0bafdb, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

```text
ART. 5.2.2.3ter.1. (vanaf 2014-10-04)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.3, e), 2.2.3, f), 2.3.3,a) en 2.3.7,d) van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d962927103e28698ba772ae8 (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-74d7f256-994a-4011-b537-81cbfa0bafdb, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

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

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c9e0fb7c6da089eb59498de1 (cited by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-74d7f256-994a-4011-b537-81cbfa0bafdb, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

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

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-a2813122220ef653add589ed (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-74d7f256-994a-4011-b537-81cbfa0bafdb, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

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

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c2125e48bb401ff99aa677e3 (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-74d7f256-994a-4011-b537-81cbfa0bafdb, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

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

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-2a44b7d484f6d8240892251d (cited by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-74d7f256-994a-4011-b537-81cbfa0bafdb, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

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

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-345a43da2228d6fe427e06ef (context by lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c, lk-74d7f256-994a-4011-b537-81cbfa0bafdb, lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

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

### flemish-vlarem-ii-1995 p-7d21b8fc42adfd3671fcf844 (context by lk-74d7f256-994a-4011-b537-81cbfa0bafdb)

```text
ART. 2.2.4.2.1. (vanaf 2022-04-11)
Met het oog op de uitvoering van de doelstelling, bedoeld in artikel 2.2.4.1.1, zorgt het bestuur voor:
1° het opstellen van lijsten met de agglomeraties, belangrijke wegen, belangrijke spoorwegen en belangrijke luchthavens;
2° het opstellen of laten opstellen van geluidsbelastingskaarten en strategische geluidsbelastingskaarten;
3° het opstellen van de geluidsactieplannen;
4° het in overweging nemen van en desgevallend voorstellen van beperkingsmaatregelen aan de Vlaamse Regering of andere autoriteiten en instanties, vermeld in bijlage 2.2.4.7 in geval van overschrijding van de toepasselijke drempelwaarden voor omgevingslawaai;
5° de samenwerking met de andere gewesten en de buurlanden voor de zones die grenzen aan hun grondgebied;
6° de raadpleging van het publiek over de voorgestelde geluidsactieplannen.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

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

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
10° de regels, uitgegeven door de constructeurs, aanvaard door een deskundige;
11° de regels, uitgegeven door een deskundige.
In geval van onderlinge tegenstrijdigheden is de voormelde volgorde bepalend.
Van de voormelde volgorde kan alleen afgeweken worden na een gedetailleerde schriftelijke motivering van de deskundige die de controle op de bouw of prototypekeuring uitvoert. De afwijking resulteert in een systeem dat op het vlak van bodem- en grondwaterverontreiniging gelijkwaardige bescherming als de toepassing van de bovenstaande volgorde. Het attest van de motivering wordt op verzoek van de toezichthouder voorgelegd door de deskundige of de exploitant. Het attest van de motivering wordt toegevoegd aan het verslag van de controle op de bouw of aan de prototypekeuring. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
Als in een geldende constructiecode een kruisreferentie wordt gemaakt naar intussen geschrapte of gewijzigde normen, worden de vervangende normen of de meest recente normen toegepast.
Supplementaire eisen:
1° ongeacht de eisen in de constructiecode wordt de houder uitgerust met ten minste één mangat per compartiment en twee mangaten zodra de mantellengte van het compartiment meer dan 10 meter bedraagt;
2° voor een horizontale houder is geen enkel punt meer dan 5 meter verwijderd van een mangat;
3° voor verticale houders met een nominale hoogte van meer dan 10 meter wordt in een mangat onderaan in de cilindrische wand voorzien (bij dubbelwandige houders is dat dubbelwandig uitgevoerd);
4° mangaten hebben een diameter van minimaal 600 millimeter, tenzij de uitvoering van de constructie dat niet toelaat;
5° voor houders met een inhoud < 3,5 m³ mag het mangat vervangen worden door een inspectieopening met een diameter tussen 120 en 300 millimeter;
6° de supplementaire eisen zijn van toepassing op houders gebouwd vanaf 1 januari 2025.
Verder wordt in een voldoende aantal buisstukken van voldoende grote diameter voorzien voor onder meer het leegpompen, de vulling, de ontluchting, het peilen, de overvulbeveiliging, de zuig- en terugvoerleiding.
Een dubbelwandige houder is een houder die voldoet aan de toepasselijke code van goede praktijk voor de bouw van houders met dubbele wand en die beschikt over een permanent lekdetectiesysteem conform bijlage 5.17.3.
Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd.
Bij aansluitingen via het dak moet hevelwerking voorkomen worden.
Aanzuigleidingen zijn bij voorkeur de enige doorvoer onder het vloeistofniveau. Het aantal bewaakte doorvoeren onder het vloeistofniveau wordt maximaal beperkt.
Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
Enkele voorbeelden:
1° mangat in de zijwand
```

### flemish-vlarem-ii-1995 p-da0bde13ea778195a906182b (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
a) het type van de in- of uitwendige bescherming tegen corrosie die aangebracht zal worden, samen met de technische richtlijnen hieromtrent;
b) de oppervlaktetoestand van de houder voor de bekleding aangebracht is;
c) de compatibiliteit van de uitwendige bescherming met de kathodische bescherming (als dat van toepassing is);
d) de methode waarop de kwaliteit van aanhechting en de dikte van de bekleding wordt onderzocht;
14° de mogelijke wijzen van verankering van de houder boven of onder de grond (als dat van toepassing is);
15° de naam van de derde partijen die bepaalde productiestappen (inclusief kwaliteitscontroles als dat van toepassing is) uitvoeren. Een geschreven instructie/procedure, opgesteld door de derde partij, wordt bijgevoegd;
16° een overzicht en beschrijving van alle testen en de resultaten van de controles, uitgevoerd volgens de normvereisten;
17° een voorbeeld van de kenplaat volgens punt 4.3;
18° een kopie van het model van de handleiding in het Nederlands, die ten minste de volgende informatie bevat:
a) het verslag van de keuring door de deskundige;
b) de transport-, plaatsings-, montage- en onderhoudsvoorschriften;
c) een peiltabel;
d) het constructieplan.
Het uitvoeringsdossier wordt door de deskundige geëvalueerd. Deze evaluatie kan supplementaire eisen bevatten.
2.2. Controle op de bouw
Na de goedkeuring van het uitvoeringsdossier gaat de deskundige op de plaats van constructie over tot de controle op de bouw volgens het voorgelegde dossier.
De controle op de bouw omvat ten minste de volgende controles van de houder:
1° de visuele controle;
2° de controle van de onderzoeken en proeven en de eigen metingen volgens de constructiecode (als dat van toepassing is);
3° de controle van de materiaalcertificaten;
```

### flemish-vlarem-ii-1995 p-b963a2e0f165614e34f7f6c2 (cited by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
4° de controle van de lasmaterialen en lasserskwalificaties;
5° de diktemetingen;
6° de maatcontrole (met onder meer ovaliteit, peaking, bending, aansluitingen);
7° de dichtheidscontrole (of eventueel weerstandsproef);
8° voor houders met een bekleding: de oppervlaktetoestand van de houder vóór de bekleding is aangebracht;
9° voor houders met een bekleding: de toestand van de bekleding (hechting, gladheid, visueel aspect, diëlektrische metingen, controle van de instructie op conformiteit met de technische documentatie van de constructeur);
10° de kenplaat volgens punt 4.3.
De deskundige stelt een gedetailleerd verslag op dat alle informatie bevat over de controles, de resultaten van de door de deskundige uitgevoerde metingen en controles, de locatie en de datum van de uitgevoerde controles, de eigen controles van de constructeur en het geldigheidsgebied van de houder. Die metingen en controles zijn traceerbaar. Het verslag wordt ondertekend door de deskundige. Het verslag van de deskundige geldt als verklaring van conformiteit van de houder.
2.3. Bijkomende bepalingen
2.3.1. De controle op de bouw na wijziging van bestemming van een gebouwde houder
Als een houder oorspronkelijk niet ingedeeld was en geen controle op de gebouwde houder onderging bij de constructie of er geen controle op de bouw is aangevraagd voor een ingedeelde houder en als de exploitant die wil inzetten als ingedeelde
houder of als de noodzakelijke documenten ontbreken, kan de deskundige alsnog overgaan tot een controle op de bouw conform een code van goede praktijk.
De controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2. Als het uitvoeringsdossier onvolledig is, is het aan de deskundige om te oordelen of de verkregen informatie volstaat om de houder te beoordelen.
Als een houder een controle op de bouw ondergaat ten gevolge van vulling met een andere vloeistof dan die waarvoor hij is ontworpen, zal die controle uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2.
Na een dergelijke controle op de bouw wordt een verslag opgesteld met de goedkeuring of de afkeuring van de houder. De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw. Als de constructeur niet bekend is, zorgt de exploitant zelf voor een kenplaat conform de eisen onder punt 4.3, met uitzondering van een verwijzing naar de naam en het merkteken van de constructeur.
2.3.2. Controle op de bouw van een herstelling of wijziging aan de constructie van een houder
Elke herstelling of wijziging aan de houder wordt voorgelegd aan de deskundige die bepaalt of die herstelling of wijziging aanleiding geeft tot een nieuwe controle op de bouw. De bevindingen worden schriftelijk meegedeeld aan de constructeur of de exploitant.
Belangrijke wijzigingen zijn onder meer het vervangen van een gedeelte van een houder vanwege corrosie, het toevoegen van mangat(en), het toevoegen van aansluitingen, het toevoegen van gaswasser, het aanpassen van essentiële constructieonderdelen.
De controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2.
De houder zal voorzien worden van een bijkomende kenplaat conform de eisen onder punt 4.3 en verwijzing naar de controle op de bouw.
```

### flemish-vlarem-ii-1995 p-724aea24b1ab0d0541fd04fe (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
2.3.3. De controle op de bouw van op de werf gebouwde of geassembleerde houder
De controle op de bouw behelst een volledig bouwtoezicht tijdens de constructie volgens de bepalingen van de gevolgde constructiecode. Daarnaast wordt het uitvoeringsdossier samengesteld en de controle op de bouw uitgevoerd zoals aangegeven onder punt 2.1 en 2.2. Een finaal dichtheidsonderzoek op de werf volgens de gebruikte constructiecode, na voltooiing van de constructie, maakt deel uit van de controle op de bouw. De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw.
2.3.4. Houders die ingevoerd zijn in het Vlaamse Gewest
Indien de exploitant gebruik maakt van een ingevoerde houder, voldoet deze aan de bepalingen van deze bijlage.
Het uitvoeringsdossier wordt samengesteld en de controle op de bouw wordt uitgevoerd zoals aangegeven onder punt 2.1 en 2.2.
De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw.
Alle documenten die bestemd zijn voor de exploitant (de handleiding en de kenplaat volgens punt 4.3), worden in het Nederlands opgesteld. De andere elementen in het uitvoeringsdossier worden aangeleverd in het Nederlands, Frans, Engels of Duits.
Alle verslagen van controles van afzonderlijk gebouwde houders worden opgesteld in het Nederlands. Het is toegestaan vertalingen daarvan te maken. Vertalingen zijn altijd ondergeschikt aan de Nederlandstalige brontekst.
3. Controle van in serie gebouwde houders
De controle van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Het verkrijgen van een prototypekeuring ontslaat niet van andere wettelijke verplichtingen.
3.1. De initiële controle van een prototypehouder
3.1.1. Voorafgaand onderzoek van het uitvoeringsdossier van de prototypehouder Per model bevat het uitvoeringsdossier ten minste het volgende:
1° de naam en het adres van de constructielocatie;
2° het geldigheidsgebied van het model van de houder waarvoor de aanvraag ingediend wordt:
a) de gekozen constructiecode;
b) het type (horizontaal of verticaal, enkel- of dubbelwandig, rechthoekig of cilindrisch, het type bodem en dak, het type ondersteuning, boven- of ondergronds);
c) de toegelaten totale afmetingen;
d) het minimale / maximale nominale waterinhoudsvermogen;
e) het materiaal;
```

### flemish-vlarem-ii-1995 p-521422fd200c1c2bbc84c1ed (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
veiligheidsfactor:
afminderingsfactoren:
ontwerptemperatuur:
ontwerpdruk:
ontwerpdichtheid:
4. Deze houder is gebouwd conform het prototypekeuringsverslag nr. …, afgeleverd door de bevoegd deskundige of milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen (naam en erkenningsnummer en eventueel naam controleorgaan):
originele aanvangsdatum:
originele einddatum:
Het geldigheidsgebied van het model van de houder waarvoor de prototypekeuring is toegekend:
constructiecode:
type (horizontaal of verticaal, enkel- of dubbelwandig, rechthoekig of cilindrisch, type bodem en dak, type ondersteuning, boven- of ondergronds):
toegestane totale afmetingen:
toegestane minimale/maximale nominale inhoud:
maximale ontwerpdichtheid:
maximale ontwerpdruk:
materiaal:
toegelaten producten:
opstelling (binnen of buiten):
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging van ... tot
```

### flemish-vlarem-ii-1995 p-f23226341a3f3e74ef99d384 (cited by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
geldigheidsgebied van de verlenging:
datum uitbreiding van … tot
geldigheidsgebied van de uitbreiding:
datum wijziging van … tot
geldigheidsgebied van de wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat de houder, gebouwd en onderzocht in de werkplaats in …, conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- afdeling 5.17.4;
- hoofdstuk 6.5;
- bijlage 5.17.2.
( *Schrap wat niet van toepassing is.)
De constructeur, (handtekening) De deskundige, (handtekening)
Bijlagen:
- een overzichtslijst met de uitrusting en beveiligingen (lekdetectie ...) met hun verklaringen van conformiteit (als dat van toepassing is);
- een instructiehandleiding voor transport, plaatsing, onderhoud en montage.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025.
In afwijking van het vorige lid voldoen dubbelwandige houders die vóór 1 januari 2025 gebouwd zijn, vanaf het eerstvolgende algemene onderzoek na 1 januari 2026 aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau. Als alternatief voor het bewaakt uitvoeren van doorboringen onder het vloeistofniveau kan in een inkuiping voorzien worden.
Particuliere stookolietanks met een inhoud van minder dan 5000 kilogram hoeven niet te voldoen aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau.
```

### flemish-vlarem-ii-1995 p-f5bef836f6ddc9fc88b4faa5 (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk 1 januari 2026.
BIJLAGE 5.17.3. (vanaf 2025-01-01)
Bijlage 5.17.3. Bouw en controle van een permanent lekdetectiesysteem
1. Algemeen
Om de aangerichte schade door en het verlies van opgeslagen product te beperken, moet een lek zo vlug mogelijk worden ontdekt en is een permanente lekcontrole noodzakelijk.
Een permanent lekdetectiesysteem is een systeem dat de houder op continue basis bewaakt en een signaal geeft zodra er een lek ontstaat in de houder. Het leksignaal van lekdetectiesystemen moet akoestisch én visueel zijn en is waarneembaar op een plaats waar personen aanwezig zijn of toezicht is verzekerd.
Een kijkglas en gelijkaardige systemen (zoals vlotters en expansievaten) worden per definitie niet beschouwd als een systeem voor permanente lekdetectie.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw of prototypekeuring van alle lekdetectiesystemen voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, wordt verwezen naar punt 1 van bijlage 5.17.2 en de daar aangegeven te gebruiken volgorde.
Het verkrijgen van een prototypekeuring ontslaat de constructeur niet van andere wettelijke verplichtingen.
Gezien het brand- en ontploffingsgevaar moet het lekdetectiesysteem voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
Naast het bestendige toezicht door de exploitanten of hun aangestelden maakt het onderzoek van de goede werking van het lekdetectiesysteem deel uit van het verplichte periodieke onderzoek door de controlerende deskundigen. Bij het onderzoek kunnen ze steunen op de verder toegelichte richtlijnen voor de verschillende systemen.
Het is de taak van de constructeur en de installateur om de dikwijls moeilijk bereikbare systemen zo te ontwerpen en te bouwen dat het initiële en periodieke onderzoek op een snelle, betrouwbare en veilige manier kan verlopen zonder dat de functionaliteit ervan geschaad wordt.
Lekdetectiesystemen geven geen informatie over de staat van onderhoud van de houder of van de leidingen en sluiten de vereiste aanwezigheid van andere beveiligingen zoals de overvulbeveiliging, de kathodische bescherming, de niveaumetingen alsook een goed onderhoud niet uit.
Een lekdetectiesysteem op basis van een vloeistof, een fluïdum, in de dubbele wand van de houder is alleen toegelaten onder de volgende voorwaarden:
1° het fluïdum, waarvan de aard afhangt van het lekdetectiesysteem, mag het staal niet aantasten en mag niet stollen, zelfs niet bij de laagst mogelijke voorziene wintertemperatuur, rekening houdend met de eventuele ingraafdiepte en de plaats van het reservoir en het detectiesysteem;
2° het fluïdum is een vloeistof die door titel II van het VLAREM als niet gevaarlijk wordt beschouwd en die bodem en grondwater niet verontreinigt;
3° het fluïdum mag niet reageren met de opgeslagen vloeistof.
Bij opstelling van een houder in een zone waar geen elektriciteitsvoorziening voorhanden is, kan gebruikgemaakt worden van een lekdetectiesysteem met batterijen. In een dergelijk geval zal het lekdetectiesysteem uitgerust moeten zijn met een auditief alarm als de batterijen niet meer voldoende spanning aanleveren (low battery).
```

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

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

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-be1234e9a5ebb748a76f1e2c (context by lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

```text
§2. Inzameling van asbesthoudend materiaal is niet toegestaan op het minirecyclagepark.
```

### flemish-vlarem-ii-1995 p-46c429cb0dc53b5e68d82258 (cited by lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

```text
§3. In afwijking van de algemene bepalingen voor inrichtingen voor de verwerking van afvalstoffen zijn voor minirecyclageparken de volgende bepalingen niet van toepassing:
1° Artikel 5.2.1.2, § 5, vierde lid, inzake de controle van de aangevoerde afvalstoffen;
2° Artikel 5.2.1.5, § 2, inzake de toegankelijkheid en verkeersveiligheid van de inrichting;
3° Artikel 5.2.1.5, § 3, inzake de aanleg van parkeerruimte;
4° Artikel 5.2.1.5, § 5, inzake het groenscherm. Er wordt wel maximaal gestreefd naar de afscherming van het minirecyclagepark.
```

### flemish-vlarem-ii-1995 p-2ac7f84ab608666f916e98bb (context by lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15)

```text
§4. Buiten de openingsuren wordt het minirecyclagepark afgesloten voor onbevoegden. Binnen de openingsuren is er een gelimiteerde en gecontroleerde toegankelijkheid door middel van een bewakingssysteem.
```

