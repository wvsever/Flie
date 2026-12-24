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
  "detail": "run by the remote factory executor at 025ad299b6203a19c0db83e39851e8e05743697e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at 025ad299b6203a19c0db83e39851e8e05743697e"
 }
]
```

## lk-22f79df1-c622-46ce-ae0a-7de0f799f7be

- inputSha256: `826feecaa4502b09b461cf147e8d6f1e5ba7a977a7f9f9ef23d3243f3a82f1b7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-57053eb67f9c0f2d108f3151 (context), flemish-vlarem-ii-1995/p-e393b4caebe76ba31d281581 (cited), flemish-vlarem-ii-1995/p-9b604e5b1f1c0b1bdba72487 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22f79df1-c622-46ce-ae0a-7de0f799f7be","kind":"obligation","title":"VLAREM II art. 5.6.1.3.10 (above-ground storage of flammable liquids, rubric 6.4, version from 1 June 2015): all necessary measures are taken to remove regularly any rainwater in the bund; before removing it the operator makes sure that the water holds no stored product, and if it does, takes all measures to prevent pollution of soil, groundwater or surface water","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e393b4caebe76ba31d281581","versionStart":"2015-06-01","quote":"ART. 5.6.1.3.10. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e393b4caebe76ba31d281581","versionStart":"2015-06-01","quote":"Alle nodige maatregelen worden getroffen om het hemelwater dat zich eventueel in de inkuiping bevindt regelmatig te verwijderen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e393b4caebe76ba31d281581","versionStart":"2015-06-01","quote":"Alvorens het hemelwater te verwijderen, verzekert de exploitant zich van de afwezigheid van het opgeslagen product in het water. Als het water opgeslagen producten bevat, treft hij alle maatregelen om verontreiniging van bodem, grond- of oppervlaktewater te voorkomen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."}],"actor":{"text":"The operator of a store of flammable liquids classified in rubric 6.4 ('de exploitant').","evidenceIds":["e3","e4"]},"action":{"text":"Takes the necessary measures to remove rainwater from the bund regularly; before removing it, makes sure the water holds no stored product.","evidenceIds":["e2","e3"]},"conditions":[{"text":"If the water contains stored products, the operator takes all measures to prevent pollution of soil, groundwater or surface water.","evidenceIds":["e3"]},{"text":"Section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1).","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. 5.6.1.1.1, § 2: short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree; stores in ports, along quays or in railway yards that are intended to store such liquids regularly for a short time are subject to it.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Regularly; the text sets no fixed interval. The article is shown in its version from 1 June 2015.","evidenceIds":["e2","e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows arts. 5.6.1.3.9 and 5.6.1.3.10 in their versions from 1 June 2015 as current, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point; liquid fuels labelled GHS02 fall under rubric 17.3, for which chapter 5.17 has its own rules. The definitions and classification thresholds quoted in lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd are not repeated here; whether a particular depot, yard or site tank is classified is not concluded.","How contaminated bund water must be discharged or disposed of (VLAREM II part 4.2 and VLAREMA) was not read.","Existing-tank transitional rules (arts. 5.6.1.3.17, § 2 and 5.6.1.3.18, § 1) disapply construction and installation rules; this operational duty is not among the rules they name.","LR5 improvement 2026-12-24: split from lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd, which joined art. 5.6.1.3.9 §§ 1-3 and art. 5.6.1.3.10, four duties with different triggers (design, incident, routine emptying, rainwater); two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) asked for a split. Following a GPT-6.2 review, the transport exclusion of art. 5.6.1.1.1, § 2 and its counter-exception are added (passage p-deeabd71f8da32adc8be24fc).","Research proposition reviewed by Fable against the saved texts (as part of lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd), not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 5.6.1.3.10 (rainwater in the bund)."}]}
```

## lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c

- inputSha256: `0c736c0b718c16b0b9491dc03a823bcd72b0151cea5bba21a8da20e20af18662`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bdc475b9562c224d0e22ab6a (context), flemish-vlarem-ii-1995/p-94066e064927facce81dce4f (cited), flemish-vlarem-ii-1995/p-37ffb3f522f0759e42209a97 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c","kind":"obligation","title":"VLAREM II art. 5.2.1.2, § 5, first to third paragraphs (waste storage and treatment installations, rubric 2, version from 1 June 2020): only waste expressly named in the environmental permit may be accepted, and only the treatments for which the permit was granted may be carried out; where the permit does not say which waste or treatments, it is limited to those named in the application; the operator is responsible for acceptance, which rests on the waste the permit allows, on the technical processability of the waste in the installation and, where necessary and relevant, on regular waste analyses or tests","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94066e064927facce81dce4f","versionStart":"2020-06-01","quote":"§5. In de inrichting voor de opslag en verwerking van afvalstoffen mogen alleen die afvalstoffen worden aanvaard die uitdrukkelijk vermeld zijn in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit niet bepaald is welke afvalstoffen opgeslagen en verwerkt kunnen worden, is de vergunning beperkt tot de afvalstoffen die in de aanvraag zijn vermeld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94066e064927facce81dce4f","versionStart":"2020-06-01","quote":"In de inrichting voor de opslag en verwerking van afvalstoffen mogen alleen die behandelingen worden uitgevoerd waarvoor de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit niet bepaald is welke behandelingen kunnen worden toegepast, is de vergunning beperkt tot de behandelingen die in de aanvraag zijn vermeld."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94066e064927facce81dce4f","versionStart":"2020-06-01","quote":"De exploitant is verantwoordelijk voor de aanvaarding van de afvalstoffen. De aanvaarding van de afvalstoffen gebeurt op basis van de door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit toegelaten afvalstoffen en steunt op de technische verwerkbaarheid van de afvalstoffen in de inrichting en, indien nodig en relevant, op regelmatige afvalstoffenanalyses en/of -testen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."}],"actor":{"text":"Operator of an installation for the storage and treatment of waste (rubric 2).","evidenceIds":["e1","e3","e4"]},"action":{"text":"Accepts only waste expressly named in the environmental permit (or, if the permit does not say which waste may be stored and treated, the waste named in the application), carries out only the treatments for which the permit was granted (or, failing that, those named in the application), and is responsible for acceptance, which rests on the waste the permit allows, on the technical processability of the waste in the installation and, where necessary and relevant, on regular waste analyses or tests.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Chapter 5.2 applies to installations of rubric 2 of the classification list (art. 5.2.1.1, § 1).","evidenceIds":["e4"]}],"exceptions":[{"text":"Under art. 5.2.1.1, § 3 the conditions on acceptance of waste do not apply to storage of waste, pending its regular removal, at the installation where the waste is produced.","evidenceIds":["e5"]},{"text":"Under art. 5.2.1.1, § 6 the section does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list.","evidenceIds":["e6"]}],"limitations":["The duty rests on the receiving waste installation. Rubric 2.2.2, h) is the class 3 installation that treats waste of one building or demolition site or road work on the spot (quoted in lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c), so a crusher brought to one site is outside this section; rubrics 2.3.2, f) and 2.3.3, b) were not read.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. The quoted article versions are marked as applying from the date in their heading with no recorded end in the archived table of contents, but force on 9 December 2026, later amendments (several VLAREM II provisions change from 11 December 2026) and the authentic Belgian Official Gazette text were not verified.","The fourth paragraph of § 5 (load inspection, non-conformity procedure, written confirmation) is stated in lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15 and § 6 (totals) in lk-74d7f256-994a-4011-b537-81cbfa0bafdb. Art. 5.2.1.1, § 2 (the chapter applies without prejudice to the Materials Decree of 23 December 2011 and its implementing decrees) was read and is not claimed.","LR5 improvement 2026-12-24: split from lk-cf30352b-e25c-4d92-8649-5199f0769c4a, which joined the permit limits on accepted waste and treatments (art. 5.2.1.2, § 5, first and second paragraphs), the load inspection and written acceptance (§ 5, fourth paragraph) and the totals on the supervisor's request (§ 6), rules with different triggers that are separately amendable; two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split. Following both blind Opus reviews and a GPT-6.2 review, the third paragraph of § 5 (responsibility for and basis of acceptance) is added.","Research proposition reviewed by Fable against the saved texts (as part of lk-cf30352b-e25c-4d92-8649-5199f0769c4a), not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cf30352b-e25c-4d92-8649-5199f0769c4a","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 5.2.1.2, § 5, first to third paragraphs (permit limits on accepted waste and treatments; basis of acceptance)."}]}
```

## lk-74d7f256-994a-4011-b537-81cbfa0bafdb

- inputSha256: `e13421545e3ca316942ef6df08e40a0fb6cee18cbcb9e8e9d6cd17a220cc12a4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-94066e064927facce81dce4f (context), flemish-vlarem-ii-1995/p-37ffb3f522f0759e42209a97 (cited), flemish-vlarem-ii-1995/p-7d21b8fc42adfd3671fcf844 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-74d7f256-994a-4011-b537-81cbfa0bafdb","kind":"obligation","title":"VLAREM II art. 5.2.1.2, § 6 (waste storage and treatment installations, rubric 2, version from 1 June 2020): the quantities of supplied, treated, stored and removed waste must be capable of being totalled, and on the supervisor's request the totals by heading number of the waste catalogue must be communicable within the shortest time","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37ffb3f522f0759e42209a97","versionStart":"2020-06-01","quote":"§ 6. De hoeveelheid aangevoerde, verwerkte, opgeslagen en afgevoerde afvalstoffen moet kunnen worden getotaliseerd. Op vraag van de toezichthouder moeten de totalen op basis van de rubrieknummers van de afvalstoffencatalogus binnen de kortste tijd kunnen worden meegedeeld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."}],"actor":{"text":"Operator of an installation for the storage and treatment of waste (rubric 2); the paragraph is passive and names no addressee.","evidenceIds":["e1","e2"]},"action":{"text":"Is able to total the quantities of supplied, treated, stored and removed waste and, on the supervisor's request, to communicate the totals by heading number of the waste catalogue within the shortest time.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.2 applies to installations of rubric 2 of the classification list (art. 5.2.1.1, § 1).","evidenceIds":["e2"]}],"exceptions":[{"text":"Under art. 5.2.1.1, § 6 the section does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list.","evidenceIds":["e3"]}],"timing":[{"text":"On the supervisor's request, 'binnen de kortste tijd' (within the shortest time); the text sets no fixed period.","evidenceIds":["e1"]}],"limitations":["Art. 5.2.1.1, § 3 disapplies the conditions on acceptance of waste, the work plan and the installation and infrastructure for storage of waste, pending its regular removal, at the installation where it is produced; whether the totals of § 6 count among those conditions is not stated, so that exception is not claimed for this rule. Rubric 2.2.2, h) is the class 3 installation that treats waste of one building or demolition site or road work on the spot (quoted in lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c), so a crusher brought to one site is outside this section; rubrics 2.3.2, f) and 2.3.3, b) were not read.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. The quoted article versions are marked as applying from the date in their heading with no recorded end in the archived table of contents, but force on 9 December 2026, later amendments (several VLAREM II provisions change from 11 December 2026) and the authentic Belgian Official Gazette text were not verified.","The permit limits and basis of acceptance (§ 5, first to third paragraphs) are stated in lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c and the load inspection and written acceptance in lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15.","LR5 improvement 2026-12-24: split from lk-cf30352b-e25c-4d92-8649-5199f0769c4a, which joined the permit limits on accepted waste and treatments (art. 5.2.1.2, § 5, first and second paragraphs), the load inspection and written acceptance (§ 5, fourth paragraph) and the totals on the supervisor's request (§ 6), rules with different triggers that are separately amendable; two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split.","Research proposition reviewed by Fable against the saved texts (as part of lk-cf30352b-e25c-4d92-8649-5199f0769c4a), not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cf30352b-e25c-4d92-8649-5199f0769c4a","evidenceIds":["e1"],"note":"Atomic successor: art. 5.2.1.2, § 6 (totals by waste-catalogue heading)."}]}
```

## lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be

- inputSha256: `24590aea73b40022c947a0ff26783cb17b5bb9073d94ab8f423443b107a9065c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-48ead7d927e1c88ddc1ddafc (context), flemish-vlarem-ii-1995/p-a783767d004529cb8cfae335 (cited), flemish-vlarem-ii-1995/p-f774c254dc9bd083620d9643 (cited), flemish-vlarem-ii-1995/p-ebf0de7125a59d718274109e (context), flemish-vlarem-ii-1995/p-c1b8263da9b39dd08ffdd0bd (cited), flemish-vlarem-ii-1995/p-f37022dfce21877f1d50eaf6 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be","kind":"deadline","title":"VLAREM II art. 6.5.5.2, § 3 (private heating-oil storage, chapter 6.5, version from 1 January 2025): an orange plate, given after the periodic control under § 1, means that the storage installation does not meet chapter 6.5 but that the defects found cannot cause pollution outside the tank; it can be given once for the defects found and is followed by a green or red plate; the installation may be filled or topped up during a transition period of at most six months from the first day of the month after the month on the plate, during which the operator takes all necessary measures under the report of the recognised technician or environmental expert to restore it, and it is controlled again before the period ends; by derogation, the technician or expert may exceptionally extend the period for measures that cannot be carried out within six months, recording measures and terms in writing, continues to follow up their implementation and decides whether more frequent interim controls are needed; if the period ends with the initial defects unrepaired, tank and installation get a red sticker or plate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a783767d004529cb8cfae335","versionStart":"2025-01-01","quote":"ART. 6.5.5.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f774c254dc9bd083620d9643","versionStart":"2025-01-01","quote":"§1. Na de controle, vermeld in artikel 6.5.5.1, reikt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een attest uit waaruit ondubbelzinnig blijkt of de opslaginstallatie voldoet aan de bepalingen, vermeld in dit hoofdstuk."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f774c254dc9bd083620d9643","versionStart":"2025-01-01","quote":"Naargelang het resultaat van de controle wordt de houder gemerkt met een duidelijk leesbare en onuitwisbare groene, oranje of rode merkplaat."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1b8263da9b39dd08ffdd0bd","versionStart":"2025-01-01","quote":"§3. Een oranje merkplaat als vermeld in paragraaf 1, vierde lid, betekent dat de opslaginstallatie niet voldoet aan de bepalingen, vermeld in dit hoofdstuk, maar dat de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1b8263da9b39dd08ffdd0bd","versionStart":"2025-01-01","quote":"Er kan één keer een oranje merkplaat worden verleend voor de vastgestelde gebreken. Het voormelde betekent dat de oranje merkplaat, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit hoofdstuk, gevolgd wordt door een groene of rode merkplaat."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1b8263da9b39dd08ffdd0bd","versionStart":"2025-01-01","quote":"De opslaginstallatie kan worden gevuld of bijgevuld tijdens een overgangsperiode van maximaal zes maanden, die ingaat op de eerste dag van de maand die volgt op de maand die is vermeld op de oranje merkplaat. De exploitant treft alle nodige maatregelen, overeenkomstig het verslag van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen om de opslaginstallatie weer in goede staat te brengen. Vóór de overgangsperiode is verstreken, wordt de opslaginstallatie opnieuw aan een controle onderworpen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1b8263da9b39dd08ffdd0bd","versionStart":"2025-01-01","quote":"In afwijking van het derde lid kan de overgangsperiode van zes maanden door de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen uitzonderlijk verlengd worden voor maatregelen die niet binnen die zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dat geval schriftelijk vastgelegd. De erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles van de betrokken houder en de installatie nodig zijn. Als de overgangsperiode is afgelopen en de initieel vastgestelde gebreken niet zijn verholpen, krijgen de houder en de installatie een rode klever of plaat."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."}],"actor":{"text":"The operator of a private heating-oil storage installation that received an orange plate; the recognised technician or environmental expert in the discipline tanks for gases or dangerous substances who controls it.","evidenceIds":["e6","e7","e8"]},"action":{"text":"During the transition period, takes all necessary measures under the technician's or expert's report to restore the installation, which may still be filled or topped up, and has it controlled again before the period ends.","evidenceIds":["e4","e6"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose fuel-oil tank holds less than 5,000 kg, the installation serving to heat a building used mainly as a dwelling (art. 6.5.1.1).","evidenceIds":["e8"]},{"text":"Precondition (art. 6.5.5.2, § 1): after the periodic control of art. 6.5.5.1 the technician or expert issues a certificate showing unambiguously whether the installation meets chapter 6.5, and the tank is marked with a clearly legible, indelible green, orange or red plate according to the result.","evidenceIds":["e2","e3"]},{"text":"Orange means the installation does not meet chapter 6.5 but the defects cannot cause pollution outside the tank; it can be given once for the defects found and is followed by green or red depending on whether those defects then meet the chapter.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The technician or expert may exceptionally extend the six-month period for measures that cannot be carried out within it; measures and terms are then recorded in writing, the technician or expert continues to follow up their implementation and decides whether more frequent interim controls of the tank and installation are needed. If the period ends and the initial defects are not remedied, tank and installation get a red sticker or plate.","evidenceIds":["e7"]}],"timing":[{"text":"Filling allowed for at most six months from the first day of the month following the month on the orange plate; new control before the period ends.","evidenceIds":["e6"]},{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Six months.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the quoted articles are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 24 December 2026, and any later amendment, was not verified.","Chapter 6.5 is in part 6 (rules for installations that are not classified); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Art. 6.5.5.2, §§ 2 and 4-6 (passages p-ebf0de7125a59d718274109e, p-f37022dfce21877f1d50eaf6, p-bd4ee306f6371a70a33b263d, p-16b379fdfbeda21d91791e40) were read for context in the original record and are not claimed. The certificate and plate rule of § 1 is quoted only as the precondition of this regime; no record states it as its own rule. The five-yearly periodic control is stated in lk-9416b8b4-ea67-4093-b390-e3681d0cf08c.","For Flie: the plate colour and the end of the transition period could be stored as the company's own notes for a client's tank; Flie must not decide the colour or claim that a tank may be filled.","LR5 improvement 2026-12-24: split from lk-cba02c0f-c6b1-4717-b899-b922b9785039, which joined the five-yearly periodic control of art. 6.5.5.1, § 1 with the orange-plate regime of art. 6.5.5.2, § 3 (different triggers and consequences); a blind Opus initial review (claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split, and both blind Opus reviews and a GPT-6.2 review found the art. 6.5.7.2 transitional rule missing. Following a GPT-6.2 review, the technician's or expert's follow-up of the measures and the decision on more frequent interim controls are now stated in the exception.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cba02c0f-c6b1-4717-b899-b922b9785039","evidenceIds":["e4","e6"],"note":"Atomic successor: art. 6.5.5.2, § 3 (orange-plate regime)."}]}
```

## lk-9416b8b4-ea67-4093-b390-e3681d0cf08c

- inputSha256: `bc1172094eb507e02c198ebbffe134880db80431233a88949e76d220f2bea756`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a415c60624b0f3d74a573ed0 (context), flemish-vlarem-ii-1995/p-9133059840163eac5e6d5a88 (cited), flemish-vlarem-ii-1995/p-78498d83e9de3a3fd789bb48 (cited), flemish-vlarem-ii-1995/p-48ead7d927e1c88ddc1ddafc (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9416b8b4-ea67-4093-b390-e3681d0cf08c","kind":"deadline","title":"VLAREM II art. 6.5.5.1, § 1 (private heating-oil storage, chapter 6.5, version from 1 January 2025): storage installations with underground tanks undergo a periodic control every five years from the date of placement, carried out by a recognised technician or an environmental expert in the discipline tanks for gases or dangerous substances; by derogation (art. 6.5.7.2), installations with underground tanks put into use before 1 January 2025 keep the date of their next control and follow the five-yearly periodicity after that control","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9133059840163eac5e6d5a88","versionStart":"2025-01-01","quote":"ART. 6.5.5.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78498d83e9de3a3fd789bb48","versionStart":"2025-01-01","quote":"§1. Opslaginstallaties met ondergrondse houders worden vanaf de datum van de plaatsing vijfjaarlijks onderworpen aan een periodieke controle."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78498d83e9de3a3fd789bb48","versionStart":"2025-01-01","quote":"De periodieke controle, vermeld in het eerste lid, wordt uitgevoerd door een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.\nNa de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."}],"actor":{"text":"Not named: the paragraph is passive ('worden ... onderworpen'); the control is carried out by a recognised technician or an environmental expert in the discipline tanks for gases or dangerous substances. The installation is a private heating-oil storage installation of chapter 6.5.","evidenceIds":["e2","e3","e5"]},"action":{"text":"Storage installations with underground tanks undergo a periodic control every five years from the date of placement, carried out by a recognised technician or an environmental expert in the discipline tanks for gases or dangerous substances.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose fuel-oil tank holds less than 5,000 kg, the installation serving to heat a building used mainly as a dwelling (art. 6.5.1.1).","evidenceIds":["e5"]}],"exceptions":[{"text":"Art. 6.5.7.2: by derogation from art. 6.5.5.1, storage installations with underground tanks put into use before 1 January 2025 keep the date of their next control; after that control the periodic controls follow the periodicity of art. 6.5.5.1. For those installations the next due date is not computed from the date of placement.","evidenceIds":["e4"]}],"timing":[{"text":"Every five years from the date of placement; for installations with underground tanks put into use before 1 January 2025, first the next control date they already had, then every five years.","evidenceIds":["e2","e4"]},{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Five years.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the quoted articles are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 24 December 2026, and any later amendment, was not verified.","Chapter 6.5 is in part 6 (rules for installations that are not classified); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","The derogation of art. 6.5.7.2 is also stated in lk-2d3cfaa0-27cc-4bd9-b9a8-ceb160d28f96; it is quoted here so that this record does not present the five-year interval without it. No typed edge is added from that record, which is outside this package.","§ 2 of art. 6.5.5.1 (what the control covers) and the certificate and plate rules of art. 6.5.5.2 were read and are not claimed here; the orange-plate regime of art. 6.5.5.2, § 3 is stated in lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be. The control interval for above-ground private tanks is not stated in these passages and was not established. The duty-holder for having the control carried out is not named in § 1; art. 6.5.5.4 (read, not quoted) addresses the operator's general care for the installation.","For Flie: the next-control date could be stored as the company's own note for a client's tank; Flie must not compute it from the placement date for an installation put into use before 1 January 2025.","LR5 improvement 2026-12-24: split from lk-cba02c0f-c6b1-4717-b899-b922b9785039, which joined the five-yearly periodic control of art. 6.5.5.1, § 1 with the orange-plate regime of art. 6.5.5.2, § 3 (different triggers and consequences); a blind Opus initial review (claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split, and both blind Opus reviews and a GPT-6.2 review found the art. 6.5.7.2 transitional rule missing. This successor states art. 6.5.5.1, § 1 with art. 6.5.7.2 as an exception (passage p-fd31c82a7a5c35d1e4e534e7).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cba02c0f-c6b1-4717-b899-b922b9785039","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 6.5.5.1, § 1 (five-yearly periodic control), with the art. 6.5.7.2 derogation."}]}
```

## lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15

- inputSha256: `a8c6267931347d16090d73a460fb3019b34fff5ab37be26c219c5e699f769ddf`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bdc475b9562c224d0e22ab6a (context), flemish-vlarem-ii-1995/p-94066e064927facce81dce4f (cited), flemish-vlarem-ii-1995/p-37ffb3f522f0759e42209a97 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15","kind":"obligation","title":"VLAREM II art. 5.2.1.2, § 5, fourth paragraph (waste storage and treatment installations, rubric 2, version from 1 June 2020): the operator checks the supplied waste for its provenance, origin, nature and quantity, inspects every load at least visually, acts under an internal non-conformity procedure when non-conformities are found, and confirms each accepted delivery of waste in writing","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94066e064927facce81dce4f","versionStart":"2020-06-01","quote":"De exploitant controleert de aangevoerde afvalstoffen op hun herkomst, oorsprong, aard en hoeveelheid. Elke vracht dient minstens visueel genspecteerd. Bij vaststelling van non-conformiteiten moet de exploitant handelen volgens een interne non-conformiteitsprocedure. De exploitant bevestigt elke aanvaarde aflevering van afvalstoffen schriftelijk."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."}],"actor":{"text":"Operator of an installation for the storage and treatment of waste (rubric 2).","evidenceIds":["e1","e2"]},"action":{"text":"Checks the supplied waste for its provenance, origin, nature and quantity, inspects every load at least visually, acts under an internal non-conformity procedure when non-conformities are found, and confirms each accepted delivery of waste in writing.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.2 applies to installations of rubric 2 of the classification list (art. 5.2.1.1, § 1).","evidenceIds":["e2"]}],"exceptions":[{"text":"Under art. 5.2.1.1, § 3 the conditions on acceptance of waste do not apply to storage of waste, pending its regular removal, at the installation where the waste is produced.","evidenceIds":["e3"]},{"text":"Under art. 5.2.1.1, § 6 the section does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list.","evidenceIds":["e4"]}],"limitations":["The duty rests on the receiving waste installation. For a contractor the practical point is that each accepted load should come with a written acceptance confirmation that it can keep as evidence of disposal; whether the contractor must keep it is governed by VLAREMA (waste registers, identification forms), which was not read for this proposition. Rubric 2.2.2, h) is the class 3 installation that treats waste of one building or demolition site or road work on the spot (quoted in lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c), so a crusher brought to one site is outside this section; rubrics 2.3.2, f) and 2.3.3, b) were not read.","The last sentence of the paragraph, by which the operator of a landfill notifies the supervising authority without delay of a refusal to accept waste, without prejudice to Regulation (EEC) No 259/93, applies to landfills only; it was read and is not claimed here.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. The quoted article versions are marked as applying from the date in their heading with no recorded end in the archived table of contents, but force on 9 December 2026, later amendments (several VLAREM II provisions change from 11 December 2026) and the authentic Belgian Official Gazette text were not verified.","The permit limits and basis of acceptance (§ 5, first to third paragraphs) are stated in lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c and § 6 (totals) in lk-74d7f256-994a-4011-b537-81cbfa0bafdb.","LR5 improvement 2026-12-24: split from lk-cf30352b-e25c-4d92-8649-5199f0769c4a, which joined the permit limits on accepted waste and treatments (art. 5.2.1.2, § 5, first and second paragraphs), the load inspection and written acceptance (§ 5, fourth paragraph) and the totals on the supervisor's request (§ 6), rules with different triggers that are separately amendable; two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split.","Research proposition reviewed by Fable against the saved texts (as part of lk-cf30352b-e25c-4d92-8649-5199f0769c4a), not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cf30352b-e25c-4d92-8649-5199f0769c4a","evidenceIds":["e1"],"note":"Atomic successor: art. 5.2.1.2, § 5, fourth paragraph (load inspection and written acceptance)."}]}
```

## lk-f8382acb-d041-4379-983c-7b702441b88a

- inputSha256: `8880b1b7288f16e5162a9b14960e651c0172bfd2f3ce6c8ddbeb6659c6900659`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bc30cc60d5c9a4cc6a569292 (context), flemish-vlarem-ii-1995/p-2fac2781995b20d44ec1be77 (cited), flemish-vlarem-ii-1995/p-7c1088b4d3b8eaa7979a1f8f (context), flemish-vlarem-ii-1995/p-2f55ef72404561fe9459554f (context), flemish-vlarem-ii-1995/p-57053eb67f9c0f2d108f3151 (cited), flemish-vlarem-ii-1995/p-e393b4caebe76ba31d281581 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8382acb-d041-4379-983c-7b702441b88a","kind":"obligation","title":"VLAREM II art. 5.6.1.3.9, § 3 (above-ground storage of flammable liquids, rubric 6.4, version from 1 June 2015): collection devices and collection pits are emptied regularly and at least after every incident, and the resulting waste stream is removed in an appropriate manner","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2fac2781995b20d44ec1be77","versionStart":"2015-06-01","quote":"ART. 5.6.1.3.9. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57053eb67f9c0f2d108f3151","versionStart":"2015-06-01","quote":"§3. De opvanginrichtingen en de opvangputten worden regelmatig, en ten minste na elke calamiteit, geledigd. De verkregen afvalstroom wordt op een aangepaste manier verwijderd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."}],"actor":{"text":"The operator of a store of flammable liquids classified in rubric 6.4; the paragraph is passive and names no addressee.","evidenceIds":["e1","e3"]},"action":{"text":"Empties the collection devices and collection pits regularly and at least after every incident, and removes the resulting waste stream in an appropriate manner.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1).","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. 5.6.1.1.1, § 2: short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree; stores in ports, along quays or in railway yards that are intended to store such liquids regularly for a short time are subject to it.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Regularly, and at least after every incident ('calamiteit'); the text sets no fixed interval.","evidenceIds":["e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows arts. 5.6.1.3.9 and 5.6.1.3.10 in their versions from 1 June 2015 as current, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point; liquid fuels labelled GHS02 fall under rubric 17.3, for which chapter 5.17 has its own rules. The definitions and classification thresholds quoted in lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd are not repeated here; whether a particular depot, yard or site tank is classified is not concluded.","The paragraph does not say what an appropriate manner of removal is; the waste rules (VLAREMA) and VLAREM II part 4.2 were not read for this proposition.","Existing-tank transitional rules (arts. 5.6.1.3.17, § 2 and 5.6.1.3.18, § 1) disapply construction and installation rules; this operational duty is not among the rules they name.","LR5 improvement 2026-12-24: split from lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd, which joined art. 5.6.1.3.9 §§ 1-3 and art. 5.6.1.3.10, four duties with different triggers (design, incident, routine emptying, rainwater); two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) asked for a split. Following a GPT-6.2 review, the transport exclusion of art. 5.6.1.1.1, § 2 and its counter-exception are added (passage p-deeabd71f8da32adc8be24fc).","Research proposition reviewed by Fable against the saved texts (as part of lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd), not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd","evidenceIds":["e2"],"note":"Atomic successor: art. 5.6.1.3.9, § 3 (emptying collection devices and pits)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-57053eb67f9c0f2d108f3151 (cited by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be, lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§3. De opvanginrichtingen en de opvangputten worden regelmatig, en ten minste na elke calamiteit, geledigd. De verkregen afvalstroom wordt op een aangepaste manier verwijderd.
```

### flemish-vlarem-ii-1995 p-e393b4caebe76ba31d281581 (cited by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be, lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
ART. 5.6.1.3.10. (vanaf 2015-06-01)
Alle nodige maatregelen worden getroffen om het hemelwater dat zich eventueel in de inkuiping bevindt regelmatig te verwijderen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Alvorens het hemelwater te verwijderen, verzekert de exploitant zich van de afwezigheid van het opgeslagen product in het water. Als het water opgeslagen producten bevat, treft hij alle maatregelen om verontreiniging van bodem, grond- of oppervlaktewater te voorkomen.
```

### flemish-vlarem-ii-1995 p-9b604e5b1f1c0b1bdba72487 (context by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be)

```text
ART. 5.6.1.3.12. (vanaf 2015-06-01)
De bereikbaarheid van het tankenpark wordt zodanig opgevat dat:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° het verkeer in de zones waar redelijkerwijze brand- en ontploffingsgevaar bestaat tot een minimum wordt beperkt;
2° het tankenpark op een gemakkelijke wijze toegankelijk is;
3° een gemakkelijke toegang bestaat voor het interventiematerieel;
4° de voertuigen waarmee de producten worden af- of aangevoerd zich tijdens het laden of lossen, voorzover dit technisch mogelijk is, bevinden op een laad-losplaats gelegen buiten de reglementaire grootte van de rijbaan.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be, lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be, lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be, lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be, lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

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

### flemish-vlarem-ii-1995 p-48ead7d927e1c88ddc1ddafc (context by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be, lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
§2. De periodieke controle, vermeld in paragraaf 1, omvat:
1° een controle van de opslaginstallatie met inbegrip van een controle van de wanden van de houder als dat niet het uitgraven van de houder of het verwijderen van het aanvullingsmateriaal vereist;
2° een controle op verontreiniging in de directe omgeving van de opslaginstallatie;
3° een controle van het systeem tegen overvulling;
4° een controle op de aanwezigheid van water en slib in de houder;
5° een controle van de doeltreffendheid van het eventueel aanwezige lekdetectiesysteem;
6° een controle van het attest van de vorige controle;
7° als dat mogelijk is, een meting van het potentiaalverschil tussen de rechtstreeks in de grond ingegraven metalen houder en de omhullende bodem of aanvulling;
8° de uitvoering van een dichtheidsbeproeving op rechtstreeks in de grond ingegraven houders die niet zijn uitgerust met een permanent lekdetectiesysteem en de niet-toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar het detecteren van niet-dichte houders of het classificeren van houders naargelang de kwaliteitstoestand. De voormelde dichtheidsbeproeving wordt uitgevoerd conform een code van goede praktijk die de afdeling Milieu, bevoegd voor de omgevingsvergunning, heeft aanvaard.
```

### flemish-vlarem-ii-1995 p-a783767d004529cb8cfae335 (cited by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
ART. 6.5.5.2. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f774c254dc9bd083620d9643 (cited by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
§1. Na de controle, vermeld in artikel 6.5.5.1, reikt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een attest uit waaruit ondubbelzinnig blijkt of de opslaginstallatie voldoet aan de bepalingen, vermeld in dit hoofdstuk.
Het attest, vermeld in het eerste lid, vermeldt al de volgende gegevens:
1° de naam, het erkenningsnummer van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen die de controle heeft uitgevoerd;
2° de datum van de controle en de uiterste datum van de eerstvolgende controle.
De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
Naargelang het resultaat van de controle wordt de houder gemerkt met een duidelijk leesbare en onuitwisbare groene, oranje of rode merkplaat. Op de voormelde merkplaat wordt onuitwisbaar het erkenningsnummer van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, de datum van de controle en de uiterste datum van de eerstvolgende controle aangebracht.
```

### flemish-vlarem-ii-1995 p-ebf0de7125a59d718274109e (context by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
§2. Een groene merkplaat als vermeld in paragraaf 1, vierde lid, betekent dat de opslaginstallatie voldoet aan de bepalingen, vermeld in dit hoofdstuk, en kan worden gevuld, bijgevuld en verder gebruikt.
```

### flemish-vlarem-ii-1995 p-c1b8263da9b39dd08ffdd0bd (cited by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
§3. Een oranje merkplaat als vermeld in paragraaf 1, vierde lid, betekent dat de opslaginstallatie niet voldoet aan de bepalingen, vermeld in dit hoofdstuk, maar dat de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder.
Er kan één keer een oranje merkplaat worden verleend voor de vastgestelde gebreken. Het voormelde betekent dat de oranje merkplaat, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit hoofdstuk, gevolgd wordt door een groene of rode merkplaat.
De opslaginstallatie kan worden gevuld of bijgevuld tijdens een overgangsperiode van maximaal zes maanden, die ingaat op de eerste dag van de maand die volgt op de maand die is vermeld op de oranje merkplaat. De exploitant treft alle nodige maatregelen, overeenkomstig het verslag van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen om de opslaginstallatie weer in goede staat te brengen. Vóór de overgangsperiode is verstreken, wordt de opslaginstallatie opnieuw aan een controle onderworpen.
In afwijking van het derde lid kan de overgangsperiode van zes maanden door de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen uitzonderlijk verlengd worden voor maatregelen die niet binnen die zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dat geval schriftelijk vastgelegd. De erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles van de betrokken houder en de installatie nodig zijn. Als de overgangsperiode is afgelopen en de initieel vastgestelde gebreken niet zijn verholpen, krijgen de houder en de installatie een rode klever of plaat.
```

### flemish-vlarem-ii-1995 p-f37022dfce21877f1d50eaf6 (context by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
§4. Een rode merkplaat als vermeld in paragraaf 1, vierde lid, betekent dat de opslaginstallatie niet voldoet aan de bepalingen, vermeld in dit hoofdstuk, of dat volgend op een periode van maximaal zes maanden met oranje merkplaat nog altijd dezelfde gebreken aan de houder en de installatie worden vastgesteld. De exploitant treft alle nodige maatregelen, overeenkomstig het verslag van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, om de opslaginstallatie weer in goede staat te brengen. Daarna wordt de opslaginstallatie opnieuw aan een controle onderworpen. Binnen veertien dagen nadat een rode merkplaat is aangebracht, brengt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de toezichthouder daarvan op de hoogte en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, wordt ook de betrokken drinkwatermaatschappij op de hoogte gebracht.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be, lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be, lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be, lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-a415c60624b0f3d74a573ed0 (context by lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
ART. 6.5.4.4. (vanaf 2025-01-01)
Bij de oplevering van de opslaginstallatie bezorgt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen aan de eigenaar het attest van de installatie samen met de attesten of de beproevingsverslagen van de onderdelen ervan. De eigenaar van de opslaginstallatie draagt er zorg voor dat de exploitant(en) in het bezit is (zijn) van een kopie van het attest van de installatie.
```

### flemish-vlarem-ii-1995 p-9133059840163eac5e6d5a88 (cited by lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
ART. 6.5.5.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-78498d83e9de3a3fd789bb48 (cited by lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
§1. Opslaginstallaties met ondergrondse houders worden vanaf de datum van de plaatsing vijfjaarlijks onderworpen aan een periodieke controle.
De periodieke controle, vermeld in het eerste lid, wordt uitgevoerd door een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (context by lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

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

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (context by lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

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

### flemish-vlarem-ii-1995 p-bc30cc60d5c9a4cc6a569292 (context by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§3. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van brandbare vloeistoffen in verplaatsbare recipiënten mag de capaciteit van de inkuiping worden beperkt tot 10% van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten. In ieder geval is de capaciteit van de inkuiping minstens gelijk aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping.
```

### flemish-vlarem-ii-1995 p-2fac2781995b20d44ec1be77 (cited by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
ART. 5.6.1.3.9. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-7c1088b4d3b8eaa7979a1f8f (context by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§1. De constructie van alle ruimten voor de behandeling van brandbare vloeistoffen is zodanig uitgevoerd dat accidenteel gemorste stoffen of lekvloeistoffen kunnen opgevangen worden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-2f55ef72404561fe9459554f (context by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§2. De inhoud van een lekkende houder wordt onverwijld in een andere geschikte houder overgepompt of overgeladen. Gemorste vloeistoffen worden onverwijld geïmmobiliseerd en in een speciaal daartoe bestemd vat gebracht. In de inrichting zijn de nodige interventiemiddelen, zoals absorptie- en neutralisatiemateriaal, overmaatse vaten, beschermingsmiddelen, en dergelijke, aanwezig om in geval van lekkages, ondeugdelijke verpakking, morsen en andere incidenten dadelijk te kunnen ingrijpen om de mogelijke schadelijke gevolgen maximaal te beperken.
```

