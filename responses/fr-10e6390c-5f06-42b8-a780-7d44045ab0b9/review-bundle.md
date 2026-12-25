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
  "seconds": 11.8,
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

## lk-8aa2aafe-a849-4757-988e-7333e58abe21

- inputSha256: `61e5ffc386aeec6d5f2126f18c436d273a2c85fd5ccd2c033585c28ca9ff3c81`
- dependencyDigests: `{"lk-4adcb8ed-93fe-4789-bd92-420914f986b9": "51d7acc54a9a848e1dd719d6d5afa8cafac26d2ae4ad7edbadf6c4bf1df09229"}`
- passages: flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-78a75d56aafbb7ca60a2131d (cited), flemish-vlarem-ii-1995/p-88ce722e096d2f1c8205818f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-1fcbbd894b08312933ad9daa (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-70cbef968a2903144a3f26fb (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-fb5bc78eb57f5bc59ee7b01a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8aa2aafe-a849-4757-988e-7333e58abe21","kind":"exception","title":"VLAREM II art. 3.1.1 § 5, third paragraph (version from 23 February 2017): siting rules for dangerous products or flammable liquids that become applicable or stricter solely through the entry into force of the provisions of VLAREM II relating to the adaptation to the CLP Regulation do not apply to existing storage of dangerous products and flammable liquids as referred to in art. 3.2.3.1, nor at renewal of the environmental permit for the operation of the classified installation or activity","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e3","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-70cbef968a2903144a3f26fb","quote":"In artikel 3.1.1, §5, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt een lid toegevoegd, dat luidt als volgt:"},{"id":"e4","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-70cbef968a2903144a3f26fb","quote":"Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de milieuvergunning."}],"actor":{"text":"The operator of existing storage of dangerous products and flammable liquids (art. 3.2.3.1).","evidenceIds":["e1"]},"action":{"text":"Is not subject to siting rules that became applicable or stricter solely through the CLP adaptation, also at renewal of the environmental permit.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The siting rule became applicable or stricter for dangerous products or flammable liquids solely through the entry into force of the CLP-adaptation provisions.","evidenceIds":["e1"]},{"text":"The storage is existing storage as referred to in art. 3.2.3.1.","evidenceIds":["e1"]}],"timing":[{"text":"The paragraph was added by art. 58 of the Flemish government decree of 16 May 2014, ending then 'bij hernieuwing van de milieuvergunning'; the wording quoted (version from 23 February 2017) refers to the 'omgevingsvergunning'.","evidenceIds":["e3","e4","e2"]}],"limitations":["Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 3.1.1 quoted here as applying from 23 February 2017 with no end date. Force (carried over from lk-4183d9ab): the Codex Vlaanderen consolidation, compared on 9 December 2026, shows that version as current, with no later or future version; the VLAREM II amending decrees of 1 October 2026 (industrial emissions; air quality) and of 12 September 2025 (chemical waste gas) saved in December 2026 do not amend art. 3.1.1. Force rests on the Codex consolidation.","Origin: art. 58 of the Flemish government decree of 16 May 2014 adapting environmental decrees to the CLP Regulation (flemish-environment-clp-technical-update-decree-2014-05-16, read) added this paragraph to art. 3.1.1 § 5 (e3); as inserted, its second sentence ended 'bij hernieuwing van de milieuvergunning' (e4), whereas the version from 23 February 2017 quoted here reads 'bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit'. The provision that made this wording change was not identified (art. 188 of the decree of 27 November 2015, read for the second paragraph, does not amend the third). The archived copy of the 2014 decree gives no date in the heading of art. 58.","For Flie: the date a store was authorised matters for which siting rules apply; Flie can keep the permit date and reference the office enters, not decide which rule applies.","LR5 improvement 2026-12-23: split from the compound record lk-4183d9ab-3497-4013-acc8-fed04e61e406, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined three siting exemptions of art. 3.1.1 § 5 with different triggers and amendment histories; this record states the third paragraph and binds the art. 3.2.3.1 definition with a DEPENDS_ON relationship. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after a blind Opus initial review (claude-w25-rev-a, package lp-29312abc7e2d9c96e7ea0a32), the limitation no longer says the amending decree is not archived: art. 58 of the archived decree of 16 May 2014 is cited and quoted as the origin of the paragraph, with the later change from 'milieuvergunning' to 'omgevingsvergunning'.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4183d9ab-3497-4013-acc8-fed04e61e406","evidenceIds":["e1"],"note":"Atomic successor: art. 3.1.1 § 5, third paragraph (CLP-related siting rules and existing storage)."},{"type":"DEPENDS_ON","target":"lk-4adcb8ed-93fe-4789-bd92-420914f986b9","evidenceIds":["e1"],"note":"'Bestaande opslag ... als vermeld in artikel 3.2.3.1' is defined in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Art. 3.1.1. Art. 58 of the decree of 16 May 2014 added the paragraph earlier, with the old name of the permit in its second sentence. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8c77a728-0fdd-4533-92af-0dba058a63ab

- inputSha256: `2fc07d960ec898ac826cd36ed381263c2add7e744baf7b5fe3aa15f28dffc31a`
- dependencyDigests: `{"lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385": "9eef06b900caf14e818a158fc125106658191f3218a152bb3d972d274d4b9de5"}`
- passages: flemish-vlarem-ii-1995/p-3a6d192b84dcdb5e83ea6b86 (context), flemish-vlarem-ii-1995/p-59ce9ca44525dc3de2016390 (cited), flemish-vlarem-ii-1995/p-d06f68e6f91a5127c2d98cd6 (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c77a728-0fdd-4533-92af-0dba058a63ab","kind":"obligation","title":"VLAREM II art. 5.60.3, § 2 (version from 1 April 2019), rubric 60 pit fillings: soil materials may be accepted only if they are non-polluted soil materials under art. 5.60.2, all provisions of VLAREBO title III, chapter XIII are complied with, and their origin is known and their composition established; on delivery their conformity with the intended use is checked, with representative sampling and analysis where relevant (no permit reservation in the text)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-59ce9ca44525dc3de2016390","versionStart":"2019-04-01","quote":"§ 2. De bodemmaterialen mogen in de inrichting alleen worden aanvaard als aan al de volgende voorwaarden is voldaan :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-59ce9ca44525dc3de2016390","versionStart":"2019-04-01","quote":"1° het betreft niet-verontreinigde bodemmaterialen als vermeld in artikel 5.60.2;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-59ce9ca44525dc3de2016390","versionStart":"2019-04-01","quote":"2° alle bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007 zijn nageleefd;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-59ce9ca44525dc3de2016390","versionStart":"2019-04-01","quote":"3° de oorsprong en herkomst van de bodemmaterialen zijn bekend en de samenstelling ervan is vastgelegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-59ce9ca44525dc3de2016390","versionStart":"2019-04-01","quote":"Bij de aanvoer van de bodemmaterialen wordt de conformiteit van de aangevoerde bodemmaterialen met het beoogde gebruik nagegaan. Als dat relevant is, worden de aangevoerde bodemmaterialen daarvoor op een representatieve wijze bemonsterd en geanalyseerd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren."},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek."},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend."}],"actor":{"text":"The operator of an installation classified under rubric 60 that wholly or partly fills a quarry, excavation or other pit.","evidenceIds":["e1","e6"]},"action":{"text":"Accepts soil materials only when all three acceptance conditions are met, and checks on delivery that the delivered soil materials conform to the intended use, sampling and analysing them representatively where relevant.","evidenceIds":["e1","e5"]},"conditions":[{"text":"All three conditions must be met: (1) the soil materials are non-polluted soil materials as referred to in art. 5.60.2; (2) all provisions of title III, chapter XIII of the VLAREBO decree of 14 December 2007 are complied with; (3) the origin and provenance of the soil materials are known and their composition is established.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Scope: chapter 5.60 of VLAREM II applies only to installations classified under rubric 60 of the classification list (art. 5.60.1).","evidenceIds":["e6"]},{"text":"Rubric 60 (version from 3 November 2026) covers the whole or partial filling of quarries, excavations and other pits, a pit being a hollow made in the ground (including water bodies and ponds, with or without water) whose deepest point, measured before the first filling, lies at least 1.5 m below ground level; capacity 1,000 to 10,000 m³ is class 2 and more than 10,000 m³ class 1. The rubric lists no class below 1,000 m³.","evidenceIds":["e13","e7","e8","e9"]}],"exceptions":[{"text":"Not rubric 60 (and so not chapter 5.60): filling with waste, which falls under rubric 2.","evidenceIds":["e10"]},{"text":"Not rubric 60: the use of soil materials for functional raising and backfilling above ground level to make land ready for building or to build an earthwork or building.","evidenceIds":["e11"]},{"text":"Not rubric 60: filling, with soil materials that meet the Soil Decree and VLAREBO conditions for use as soil, of below-ground structures (for example cellars) exposed, temporarily or not, during building or demolition works. Backfilling such a structure during building or demolition works with soil fit for use is therefore not a rubric 60 filling.","evidenceIds":["e12"]}],"timing":[{"text":"The conformity check takes place at the delivery of the soil materials.","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-0eb3ad8f-ba22-4b86-89d6-a226dabcc395 after the blind Opus initial reviews of package lp-65ef1edd8fa7c600a0cb3ef8 (sessions run-lr5-opus-w19-65ef-a and run-lr5-opus-w19-65ef-b); this successor holds only § 2. It is also the surviving record for the § 2 part of lk-501532f6-85d9-4289-85fd-06bbff45140b (package lp-532444defb52af1c39d4d0dc, sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b), which stated the same rule and is retired as MERGED into this record and lk-783027f4-8a6a-4c86-9020-33f16ea58c08. § 2 contains no reservation for the environmental permit, unlike §§ 3 and 4.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.60.3: passages p-e40e07145333a5c3d05bfea8 and p-ac6e17dea0cdbb1a9dcd058c; art. 5.60.1: passages p-6ff7f8fd95e7e24cd0dc8e2b and p-a9623a5508c473317d0b3977) list art. 5.60.3 and art. 5.60.1 in the version from 1 April 2019 (art. 5.60.1: undated version) with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Art. 5.60.1 (scope): the archived copies show no start date for its version ('(vanaf )'); its bracketed note says it was inserted by the decree of 31 May 2002, art. 4, in force 29 June 2002, and the chapter heading was replaced by the decree of 16 May 2014, art. 415, in force 4 October 2014 (table of contents passage p-1b493723d3a4f33914d905eb). A search of the 13 December 2026 Codex copy for references to chapter 5.60 found no transitional rule for existing installations.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","Non-polluted soil materials are those of art. 5.60.2 (operator rule in lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385). VLAREBO title III, chapter XIII ('Het gebruik en de traceerbaarheid van bodemmaterialen', replaced from 1 April 2019) and its section IV on traceability were not read for this record; the documents a delivering contractor must hand over follow from those provisions, not from this article. What counts as 'relevant' for sampling is not defined in the paragraph.","For Flie: a contractor delivering excavated soil to such an installation may record the delivery and the soil-movement documents as company-entered data; Flie must not decide that soil is non-polluted or conforming.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0eb3ad8f-ba22-4b86-89d6-a226dabcc395","evidenceIds":["e1"],"note":"Atomic successor for art. 5.60.3, § 2 (acceptance conditions and conformity check)."},{"type":"MERGED_FROM","target":"lk-501532f6-85d9-4289-85fd-06bbff45140b","evidenceIds":["e1","e5"],"note":"lk-501532f6-85d9-4289-85fd-06bbff45140b stated art. 5.60.3, § 2 together with § 4 with the same quotations; its § 2 part is merged into this record."},{"type":"DEPENDS_ON","target":"lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385","evidenceIds":["e2"],"note":"Condition 1° refers to the non-polluted soil materials of art. 5.60.2, stated in lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e1","e6"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubric 60), which sets the scope, is quoted in its version from 3 November 2026. Art. 5.60.3 stands in the archived Codex Vlaanderen in its version from 1 April 2019, so for the main rule the date is later than strictly necessary. The scope article 5.60.1 has no version date in the Codex, but its own marker says that it was inserted with effect from 29 June 2002. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8c9f5827-9a0f-4278-add2-c74dfd976e08

- inputSha256: `7efc296bc7ff885be8c6e9329a0c109b22d8348bb962a77738e0ba4277572e6a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-67783ff8494ce5fe1851413a (context), flemish-vlarem-ii-1995/p-23f61801eb71a4811de05018 (cited), flemish-vlarem-ii-1995/p-5d2dcf858fe6ee34cbc8ace2 (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context), flemish-vlarem-ii-1995/p-9046add945185ef6c345ae03 (context), flemish-vlarem-ii-1995/p-e4be754619e4d6dc77cb3d6c (cited), flemish-vlarem-ii-1995/p-f025b51c22ab46692c19b9b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c9f5827-9a0f-4278-add2-c74dfd976e08","kind":"prohibition","title":"VLAREM II art. 5.28.4.3, § 2, 1° (stores of other liquid fertilisers, rubric 28.4, version from 1 October 2019): within a water-catchment area or protection zones type I, II or III only stores with a floor and upright walls of reinforced concrete under the current Belgian or European standards and rules, or manure silos, may be operated; if other materials are used, an expert study shows that the proposed design is sound and is kept available for the supervisor; the sentence operates only for rubric 28.4 installations that escape the art. 5.28.4.2 ban on operating wholly or partly in a water-catchment area, protection zone I, II or III or residential area, or within 100 m of a residential area (installations already permitted for storing animal manure under rubric 28.2, or parts of them); for installations permitted before 1 October 2019 the § 2 obligations apply from 1 October 2022","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23f61801eb71a4811de05018","versionStart":"2022-11-26","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in de rubriek 28.4 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Binnen een waterwingebied of beschermingszones type I, II of III mogen alleen opslagruimten met bodem en opstaande muren uit gewapend beton, overeenkomstig de huidige Belgische of Europese normen en voorschriften of mestsilo's, worden geëxploiteerd. Als andere materialen worden gebruikt, wordt de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond. Die studie wordt ter beschikking gehouden van de toezichthouder;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4be754619e4d6dc77cb3d6c","versionStart":"2019-10-01","quote":"Het is verboden een inrichting als bedoeld in artikel 5.28.4.1. te exploiteren die aan een van de volgende voorwaarden voldoet:\n1° ze ligt geheel of gedeeltelijk in een waterwingebied, in een beschermingszone I, II of III of in een woongebied;\n2° ze ligt op minder dan 100 meter afstand van een woongebied."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4be754619e4d6dc77cb3d6c","versionStart":"2019-10-01","quote":"Het eerste lid geldt niet voor inrichtingen die al vergund zijn voor de opslag van dierlijke mest (rubriek 28.2 van de indelingslijst) of gedeelten ervan als vermeld in artikel 1.1."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022."}],"actor":{"text":"The operator of an installation of rubric 28.4 with stores of other liquid fertilisers; the stores are built under the control of an architect or one of the engineers § 2, 1° lists.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Within a water-catchment area or protection zone type I, II or III, operates only stores with a reinforced-concrete floor and upright walls under the current Belgian or European standards, or manure silos; where other materials are used, has an expert study show that the design is sound and keeps it available for the supervisor.","evidenceIds":["e4"]},"conditions":[{"text":"Section 5.28.4 applies to installations of rubric 28.4 of the classification list (art. 5.28.4.1).","evidenceIds":["e1"]},{"text":"§ 2, 1°: the floor, walls and channel connections of stores of other liquid fertilisers are built of durable and sound materials according to the rules of good workmanship of annex 5.28, chapter 1, 2 or 3, under the control of an architect or one of the listed engineers.","evidenceIds":["e2","e3"]},{"text":"Art. 5.28.4.2 prohibits operating a rubric 28.4 installation that lies wholly or partly in a water-catchment area, a protection zone I, II or III or a residential area, or less than 100 m from a residential area; the ban does not apply to installations already permitted for storing animal manure (rubric 28.2), or parts of them as referred to in art. 1.1. The protection-zone sentence therefore operates only for rubric 28.4 stores that fall under that saving.","evidenceIds":["e5","e6"]}],"timing":[{"text":"For installations permitted before 1 October 2019 the obligations of § 2 apply from 1 October 2022.","evidenceIds":["e7"]}],"limitations":["The text places the expert-study sentence directly after the zone sentence; whether it is confined to stores in those areas or zones, or reaches every store of § 2, 1°, is not stated. Art. 1.1, to which the art. 5.28.4.2 saving refers for 'parts' of installations, was not read for this proposition.","VLAREM II art. 1.1.2 defines 'waterwingebied' and 'beschermingszone type I, II en III' as the area and zones delimited under the groundwater decree of 24 January 1984 (read at an earlier review in the version ending 10 December 2026 and in the version from 11 December 2026; not quoted here).","The annex 5.28, chapter I protection-zone sentence for subrubric 28.2 slurry stores, which does not name manure silos, is stated in lk-6cc5b67b-96ed-443c-874b-6c01e3328b38.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026; the quoted passages carry no end date. Earlier reviews found that the table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date and that the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them; a text search of the saved decrees of 12 September 2025 (chemical waste gas) and 1 October 2026 (industrial emissions, air quality) on 24 December 2026 found no reference to arts. 5.28.4.1 or 5.28.4.2. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","LR5 improvement 2026-12-24: split from lk-c6d9215f-896b-4fa2-8f0d-9fe5d9aabe99, where this rule was an exception to the rubric 28.2 annex rule; a GPT-6.2 review asked to separate it, a blind Opus initial review (claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) asked to add the art. 5.28.4.2 ban (passage p-e4be754619e4d6dc77cb3d6c), and both blind Opus reviews (claude-w25-rev-a, claude-w25-rev-b) asked to add the 1 October 2022 start date for installations permitted before 1 October 2019. The scope article (art. 5.28.4.1, version from 26 November 2022) and the duty to keep the expert study available are added.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c6d9215f-896b-4fa2-8f0d-9fe5d9aabe99","evidenceIds":["e2","e4"],"note":"Atomic successor: the art. 5.28.4.3, § 2, 1° protection-zone rule for rubric 28.4 stores, with the art. 5.28.4.2 ban."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e1","e2","e7"],"note":"Latest start among the parts the record relies on: the scope article 5.28.4.1 stands in its version from 26 November 2022. Art. 5.28.4.3 stands in the archived Codex Vlaanderen in its version from 1 October 2019, so for the main rule the date is later than strictly necessary. For installations permitted before 1 October 2019 the duties of § 2 applied from 1 October 2022, which is also earlier. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8e8f155e-d451-4942-ad8e-1d1913385c4b

- inputSha256: `98e2e9145c681b40de722059e3cd25dc54a51c1d4ebf7ce7bd8080380e0dfe78`
- dependencyDigests: `{"lk-5e15ae5c-27fd-4b32-bf04-beae1d834248": "8043b657ed6362ce505f6cecc133853bae0f5b822b42ac1514978904c4bd23e7"}`
- passages: flemish-vlarem-ii-1995/p-7129ccafae14db76a2b47a44 (context), flemish-vlarem-ii-1995/p-f4c6e7add427974e0a8752f5 (cited), flemish-vlarem-ii-1995/p-93aa58bf82172f74882bb71d (context), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (context), flemish-vlarem-ii-1995/p-03bb45cd283eda9c97502b53 (cited), flemish-vlarem-ii-1995/p-92279ebd0cde43d48ec0d600 (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a969a7b615e4aa654c03e17e (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-1d36e56dc9d1e611c8d8e99e (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-8c8f4a37d3cee0bcfccd9a14 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-39b336b16847afda14b7141e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e8f155e-d451-4942-ad8e-1d1913385c4b","kind":"obligation","title":"VLAREM II art. 5.36.0.2 § 2, second sentence (classified rubber installations, rubric 36): the operator keeps the inspection certificates of the electrical installations available for the supervising official","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4c6e7add427974e0a8752f5","quote":"De desbe­treffende keuringsat­tes­ten worden door de exploitant ter inzage gehou­den van de toe­zicht­hou­den­de ambtenaar."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03bb45cd283eda9c97502b53","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"Rubber (rubber en andere elastomeren)"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4c6e7add427974e0a8752f5","quote":"§ 2. Onverminderd de bepalingen van het Algemeen Reglement op de Elektri­sche Instal­laties dienen de elektrische installaties van de inrichting re­gelmatig gecontroleerd door een ter zake bevoegde deskun­dige."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-945987c178061e6f5023bffc","quote":"5.36.0.2. (... - ...)"}],"actor":{"text":"Operator of a classified rubber installation (rubric 36).","evidenceIds":["e1","e2"]},"action":{"text":"Keep the inspection certificates of the electrical installations available for inspection by the supervising official.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.36 applies to the installations of rubric 36 of the classification list, rubber and other elastomers (art. 5.36.0.1). Storage of rubber (subrubric 36.4) is only one of them.","evidenceIds":["e2","e3","e4"]},{"text":"The certificates are those of the regular inspection of the electrical installations required by the first sentence.","evidenceIds":["e5","e1"]}],"timing":[{"text":"The archived Codex lists art. 5.36.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.36.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The article gives no retention period and no form for the certificates.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000025; scope corrected from rubber storage to all rubric 36 installations.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000025","evidenceIds":["e1"],"note":"Atomic successor: art. 5.36.0.2 § 2, second sentence (certificates)."},{"type":"DEPENDS_ON","target":"lk-5e15ae5c-27fd-4b32-bf04-beae1d834248","evidenceIds":["e5","e1"],"note":"'De desbetreffende keuringsattesten' are the certificates of the inspection stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e1","e2","e6"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubric 36), which sets the scope, is quoted in its version from 3 November 2026. The Codex Vlaanderen prints Art. 5.36.0.2 and the scope article 5.36.0.1 as a single version without a start date, so the rule itself is older and the date is later than strictly necessary; since when it has applied is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8f7ddf83-e67c-4cd9-97b1-3eb0c50a5367

- inputSha256: `3db32d8fa5d0fcb90ae9d0ed11aa944ae81d247f3ff3d3546e0df3c0feaab103`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-83e08858f98daa37d500e100 (context), flemish-vlarem-ii-1995/p-375bf48a47d8423da93e5437 (cited), flemish-vlarem-ii-1995/p-1ca963a84c7bc9fb9dbc9d02 (cited), flemish-vlarem-ii-1995/p-ff1b6d6de8f38aedbeed046c (context), flemish-vlarem-ii-1995/p-f325ab9a0420e92926d68045 (cited), flemish-vlarem-ii-1995/p-dda17933196615c0874f8859 (context), flemish-vlarem-ii-1995/p-7c7852cc8c59ebee2e49227c (context), flemish-vlarem-ii-1995/p-a0ab3a78ce993e442259a040 (cited), flemish-vlarem-ii-1995/p-7abf0e23b10167dd5dc7bc9d (context), flemish-vlarem-ii-1995/p-3bb42b0e213471dd661c5486 (context), flemish-vlarem-ii-1995/p-b1247c6feb969ab80e2f4e4b (context), flemish-vlarem-ii-1995/p-324cd789d45b6f698ef64d1a (cited), flemish-vlarem-ii-1995/p-a524a4fb5ada49b4727ecf03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8f7ddf83-e67c-4cd9-97b1-3eb0c50a5367","kind":"obligation","title":"VLAREM II art. 5.32.8.2.1.2 (version from 1 October 2019, classified swimming pools, therapy baths and natural swimming pools, rubric 32.8): § 4, third paragraph: the deepest point of the bath bottom has a drain to empty the bath completely; in baths of installations permitted or acknowledged before 1 July 2014 the residual water may also be removed by a pump or an alternative system","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-375bf48a47d8423da93e5437","versionStart":"2019-10-01","quote":"ART 5.32.8.2.1.2. (vanaf 2019-10-01)\nHet bad"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f325ab9a0420e92926d68045","quote":"[Onderafdeling 5.32.8.2.1. Zwembaden, therapiebaden en natuurlijke zwembaden (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0ab3a78ce993e442259a040","versionStart":"2019-10-01","quote":"Het diepste punt van de badbodem is voorzien van een afvoer om het bad volledig te ledigen. In baden van inrichtingen die voor 1 juli 2014 vergund of geakteerd zijn, mag het restwater ook verwijderd worden met een pomp of een alternatief systeem."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ca963a84c7bc9fb9dbc9d02","versionStart":"2019-10-01","quote":"Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën."}],"actor":{"text":"Operator of a classified swimming pool, therapy bath or natural swimming pool (rubric 32.8); the article is worded in the passive and names no addressee.","evidenceIds":["e11","e7"]},"action":{"text":"Provides a drain at the deepest point of the bath bottom so that the bath can be emptied completely.","evidenceIds":["e5"]},"conditions":[{"text":"Subsection 5.32.8.2.1 covers swimming pools, therapy baths and natural swimming pools; section 5.32.8 applies to installations in rubric 32.8, except baths of hotels or apartment buildings not open to the public (art. 5.32.8.1.1, version from 9 March 2024), which must still meet the section's provisions on the water treatment system, the water quality requirements and the storage of chemicals.","evidenceIds":["e12","e7","e8"]}],"exceptions":[{"text":"Baths of installations permitted or acknowledged before 1 July 2014 may also remove the residual water with a pump or an alternative system.","evidenceIds":["e5"]}],"timing":[{"text":"For indoor swimming pools and therapy baths first permitted before 1 October 2019 the article applies from 1 October 2022; that date has passed.","evidenceIds":["e13"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","Read in the Codex copy of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.32.8.2.1.2 in its version from 1 October 2019 and art. 5.32.8.1.1 in its version from 9 March 2024. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passages p-7eb144a37f7e7545035c20ee and p-b09df2fa23cdb08b9185d02c) lists them only as '(01/10/2019 - ...)' and '(09/03/2024 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text, the classification rubric and any permit-specific conditions were not checked.","Register entry: the environmental permit conditions of a classified installation (REG-21d350fa). The rules bind the operator; a contractor who builds or renovates such a pool is bound only through the operator's order.","LR5 improvement 2026-12-23: split from the compound record lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states § 4, third paragraph (drain at the deepest point, with the pre-1 July 2014 alternative). Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d","evidenceIds":["e5"],"note":"Atomic successor: art. 5.32.8.2.1.2, § 4, third paragraph (drain at the deepest point, with the pre-1 July 2014 alternative)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-09","evidenceIds":["e7","e11","e13"],"note":"Latest start among the parts the record relies on: the scope article 5.32.8.1.1 stands in its version from 9 March 2024. Art. 5.32.8.2.1.2 stands in the archived Codex Vlaanderen in its version from 1 October 2019, so for the main rule the date is later than strictly necessary. For indoor pools and therapy baths first permitted before 1 October 2019 the article applied from 1 October 2022, which is also earlier. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-910f502f-5d67-4930-a03c-85dcdc6a481b

- inputSha256: `dfc9ab005cd11c85b895f17847f78661d5c14639ff2dc7beca1c62bbdbe59ec4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c5f4b7eabea63239b772b123 (context), flemish-vlarem-ii-1995/p-2b6f00368beb26670be05275 (cited), flemish-vlarem-ii-1995/p-de8440efc0ed7a8a85333b39 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (context), flemish-water-catchment-activities-decree-1985/p-cffc124eaa6637b16eef6c5a (cited), flemish-water-catchment-activities-decree-1985/p-91403191b54437be8b997a28 (cited), flemish-water-catchment-activities-decree-1985/p-d55bf7c4a66ae024c0ecbe42 (context), flemish-water-catchment-activities-decree-1985/p-d00e896e3ab464ce1ecc982d (cited), flemish-water-catchment-activities-decree-1985/p-a9209bfe4a3b843a56a674a7 (context), flemish-water-catchment-activities-decree-1985/p-5c83d20e92824fc138baf3ee (context), flemish-water-catchment-activities-decree-1985/p-6dfefa481af95077a88b2796 (context), flemish-water-catchment-activities-decree-1985/p-dc8f97b9824d5261ebc0ba88 (cited), flemish-water-catchment-activities-decree-1985/p-2c23db7b867ae67cb3117ef2 (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-910f502f-5d67-4930-a03c-85dcdc6a481b","kind":"obligation","title":"Flemish VLAREM II art. 6.5.2.1 (private heating-oil tanks under 5,000 kg, above-ground): without prejudice to the rules for water-catchment and protection zones, fuel may be stored above ground only in tanks of metal, reinforced thermosetting plastic or stainless steel, in prefabricated concrete cylinders containing a metal tank, in other plastic tanks that passed a pressure test of at least one hour at 30 kPa over- or underpressure after placement and before use, or in storage systems offering the same guarantees against soil and groundwater pollution as accepted by an environmental expert recognised for tanks, whose signed certificate is kept for the supervisor","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b6f00368beb26670be05275","versionStart":"2013-09-20","quote":"Onverminderd de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in bovengronds geplaatste houders toegelaten in :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b6f00368beb26670be05275","versionStart":"2013-09-20","quote":"1° houders uit metaal;\n2° houders uit gewapend thermohardende kunststoffen;\n3° houders uit roestvrij staal;\n4° prefabconstructies bestaande uit een prefab betonnen cilindrische houder waarin een metalen houder is geplaatst;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b6f00368beb26670be05275","versionStart":"2013-09-20","quote":"5° houders uit kunststoffen andere dan gewapende thermohardende kunststoffen, op voorwaarde dat zij na de plaatsing en voor het in gebruik nemen ervan een drukproef hebben doorstaan gedurende ten minste één uur bij een overdruk of een onderdruk van 30 kPa."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b6f00368beb26670be05275","versionStart":"2013-09-20","quote":"6° opslagsystemen die naar voorkoming van bodem- en/of grondwaterverontreiniging toe dezelfde waarborgen bieden als voormelde houders; deze opslagsystemen moeten worden aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e11","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-cffc124eaa6637b16eef6c5a","versionId":"1035713","quote":"2° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:"},{"id":"e12","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-cffc124eaa6637b16eef6c5a","versionId":"1035713","quote":"- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;"},{"id":"e13","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-d00e896e3ab464ce1ecc982d","versionId":"1213119","versionStart":"2015-01-01","quote":"7. Minerale oliën en koolwaterstoffen."},{"id":"e14","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-91403191b54437be8b997a28","versionId":"1035714","quote":"3° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:"},{"id":"e15","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-dc8f97b9824d5261ebc0ba88","versionId":"1213117","versionStart":"2015-01-01","quote":"In de waterwingebieden en beschermingszones type I zijn uitsluitend volgende handelingen toegelaten:\n1° de handelingen die noodzakelijk zijn voor de produktie van drinkwater;\n2° de handelingen die de bescherming van het grondwater tot doel hebben;\n3° de handelingen die de kwaliteit van het grondwater niet kunnen verontreinigen op voorwaarde dat:"},{"id":"e16","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-dc8f97b9824d5261ebc0ba88","versionId":"1213117","versionStart":"2015-01-01","quote":"a) de betrokken drinkwatermaatschappij een gunstig advies verleent;"},{"sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-dc8f97b9824d5261ebc0ba88","versionId":"1213117","versionStart":"2015-01-01","id":"e17","quote":"b) het geen behandeling betreft, verboden overeenkomstig artikel 3 en artikel 5."},{"sourceId":"flemish-vlarem-ii-1995","id":"e18","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"sourceId":"flemish-vlarem-ii-1995","id":"e19","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"sourceId":"flemish-vlarem-ii-1995","id":"e20","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."}],"actor":{"text":"The text of art. 6.5.2.1 names no addressee; it is a permission rule for the storage of heating fuel in private storage installations of chapter 6.5 (heating-oil tank under 5,000 kg serving a building mainly used as a dwelling), whose owner or user stores the fuel. Installers are relevant to the construction and placement rules, not named here.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Heating fuel is stored above ground only in one of the permitted tank types.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Chapter 6.5 covers private storage installations whose heating-oil tank holds less than 5,000 kg and that heat a building mainly used as a dwelling.","evidenceIds":["e5","e6"]},{"text":"Other plastic tanks need a pressure test after placement and before use; alternative systems need acceptance and a signed certificate by a recognised environmental expert, kept for the supervisor.","evidenceIds":["e3","e4"]},{"text":"The permission applies without prejudice to the decree of 27 March 1985 on activities within water-catchment areas and protection zones: in a water-catchment area or protection zone type I only acts necessary for drinking-water production, acts aimed at protecting groundwater, or acts that cannot pollute groundwater with a favourable opinion of the drinking-water company (and not treatments banned by its arts. 3 and 5) are allowed; in protection zones type II and III storing list I or II substances (list I includes mineral oils and hydrocarbons) on or in the soil is banned, except storage of hydrocarbons where the tank meets VLAREM II title II. The hydrocarbon exception is worded for zones type II and III only; whether a heating-oil tank is allowed in a type I zone depends on the type I rule and is not settled here (see lk-95a32afc-74fa-4947-bb5d-29ad08132e4c).","evidenceIds":["e1","e15","e16","e17","e11","e12","e13","e14"]}],"exceptions":[{"text":"Art. 6.5.7.1 (version from 1 January 2025): tanks first filled before 1 August 1995 are existing tanks; without prejudice to the chapter's other provisions, its provisions on prohibition and distance rules and on construction and installation methods do not apply to them. When an existing tank is replaced, the new tank must meet the chapter's rules except the prohibition and distance rules. Reading the permitted tank types of art. 6.5.2.1 as a construction or installation method within art. 6.5.7.1 is this record's reading (lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa reads the bund rule of art. 6.5.2.2 the same way); the articles do not classify art. 6.5.2.1, and if it were read as a prohibition rule a replacement tank would not have to meet it.","evidenceIds":["e18","e19","e20"]}],"timing":[{"text":"The pressure test for other plastic tanks is done after placement and before first use.","evidenceIds":["e3"]}],"quantities":[{"text":"Pressure test of at least one hour at 30 kPa over- or underpressure.","evidenceIds":["e3"]}],"limitations":["Research package rq-a56d1e1a1d9539d84ec20ed2585c767e (flemish-vlarem-ii-1995). Assigned passage p-2b6f00368beb26670be05275 (the passage also carries the start of annex 5.51.5, not relevant); context passage p-0f774482b41e248fe316019b (art. 6.5.1.1, version from 1 January 2025).","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 6.5.1.1 (version from 1 January 2025) and art. 6.5.2.1 (version from 20 September 2013) as the current versions, with no later or announced future version. Annex 5.17.2 is cited in its version from 1 January 2025, also current on that date. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Art. 6.5.2.2 (version from 1 January 2025, context passage p-4c038979db98f02370a19dbc) requires above-ground tanks to stand in or above a bund unless double-walled or prefabricated with permanent leak detection; art. 6.5.1.3 (overfill system, vent, level gauge) and section 6.5.4 (checks on construction and placement) were not claimed. Separate construction rules are not conditions of this permission rule: art. 6.5.1.1, second subparagraph, requires the installations to be built, transported, placed and connected under annex 5.17.2 and codes of good practice (passage p-0f774482b41e248fe316019b; see lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee), and art. 6.5.1.4 (version from 1 March 2009, passage p-8de5ce5db15598241ea54e7e) and annex 5.17.2 (version from 1 January 2025, passage p-da22ed0b9544e428d3702f4d) require all openings and connections above the maximum fuel level, except above-ground tanks serving heaters without suction such as stoves. Codex shows art. 6.5.2.1 unchanged since 20 September 2013 (see the force check above).","Phase-2 follow-up: the two 1985 water-catchment decrees are now archived (flemish-water-catchment-activities-decree-1985, arts. 3-4 with no start date in Codex; flemish-water-catchment-delineation-decree-1985). Codex shows no future version on 9 December 2026. Whether a dwelling lies in a protection zone depends on separate delineation decisions and maps that are not archived. The broader zone bans are proposed in lk-95a32afc-74fa-4947-bb5d-29ad08132e4c.","For Flie: heating installers (field service) place such tanks. The work order could carry the tank type, the pressure-test report or the expert's certificate as documents for handover to the client; Flie must not decide whether a tank is permitted.","Applicability context, not a condition of the rule: the classification list (annex 1, version from 3 November 2026) excepts joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling from rubric 6.4 class 3, and rubric 17.3.2.1.1 starts its class 3 for such storage at 5 tonnes (e9, e10, now cited under applicability).","Force (re-checked): the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 6.5.2.1 (from 20 September 2013), art. 6.5.1.1 (from 1 January 2025) and art. 6.5.1.4 (from 1 March 2009) with an open end; force on 23 December 2026 was not verified.","LR5 improvement 2026-12-23: following two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e), the actor no longer names the installer and states that the article names no addressee; the openings-and-connections duty (art. 6.5.1.4 and annex 5.17.2) and the annex 5.17.2 construction rule were moved out of the conditions as separate rules and their quotations (former e7, e8) removed with them; the classification thresholds moved to a limitation as applicability context; the water-catchment reservation now states the type I rule (e15, e16, e17) and that the hydrocarbon exception is worded only for zones type II and III.","LR5 improvement 2026-12-24: after a blind Opus final review (claude-w25-rev-b f1, f2; claude-w25-rev-a f1, package lp-8e09609e22f7115d53809a94), added the existing-tank exception of art. 6.5.7.1 (archived VLAREM II passage p-ad2057b3fb29f367f1e29850, version from 1 January 2025; the Codex copy of 13 December 2026 has the same text) with quotations e18 to e20, added the quotation of art. 2, 3°, b) of the decree of 27 March 1985 as e17 for the type I condition, and corrected the evidence reference of the previous improvement note to e15, e16 and e17.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"applicability":{"status":"UNKNOWN","jurisdiction":"BE-VLG","evidenceIds":["e5","e6","e9","e10"],"limits":"Chapter 6.5 covers private storage installations whose heating-oil tank holds less than 5,000 kg and that heat a building mainly used as a dwelling; the classification list excepts such joint storage of less than 5 tonnes from rubric 6.4 class 3 and starts rubric 17.3.2.1.1 class 3 at 5 tonnes. Whether a given installation falls under chapter 6.5 was not verified."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e9","e10","e1","e5","e18"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubrics 6.4 and 17.3.2.1.1), quoted only to place the tanks under chapter 6.5, stands in its version from 3 November 2026. Art. 6.5.2.1 stands in the archived Codex Vlaanderen in its version from 20 September 2013, so for the main rule the date is later than strictly necessary. The scope and existing-tank rules of Arts. 6.5.1.1 and 6.5.7.1 date from 1 January 2025. The quoted parts of the decree of 27 March 1985 are older: Arts. 3 and 4 carry markers with effect from 31 July 1995, Art. 2 and list I are versions from 1 January 2015. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-911b8950-ec86-4a6e-87b7-38646efaaec6

- inputSha256: `2969bb972403793ec371c214f93e0225d7d593af6d912d465e46b5a8caf7ad17`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-febb129f11bede889110a7f2 (context), flemish-vlarem-ii-1995/p-d5c6d60db8ebe82314cea22c (cited), flemish-vlarem-ii-1995/p-3907a264618b643191ed40f2 (context), flemish-vlarem-ii-1995/p-66cdd80be9a58f8f4dc226cf (context), flemish-vlarem-ii-1995/p-e1a937e271eb4082f070f297 (cited), flemish-vlarem-ii-1995/p-afccabccf53dbfaff318e710 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-911b8950-ec86-4a6e-87b7-38646efaaec6","kind":"threshold","title":"VLAREM II annex 1, classification list, rubrics 15.2 and 15.3 (version from 3 November 2026): a workshop for the inspection, repair and maintenance of motor vehicles (including bodywork) is class 3, but class 2 when it uses more than 10 inspection pits or lifts and lies wholly in an industrial area, or more than 4 when it lies wholly or partly in another area","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d5c6d60db8ebe82314cea22c","versionStart":"2026-11-03","quote":"Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1a937e271eb4082f070f297","versionStart":"2026-11-03","quote":"15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | 3 | | | | A\n15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:\n1° | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A\n2° | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | 2 | | | | A"}],"actor":{"text":"The operator of a workshop for the inspection, repair and maintenance of motor vehicles, for example a contractor's own vehicle or machine workshop at a depot.","evidenceIds":["e2"]},"action":{"text":"Classifies the workshop under rubric 15.2 or 15.3 by the number of inspection pits or lifts used and the area in which it lies.","evidenceIds":["e2"]},"conditions":[{"text":"Rubric 15.3: class 2 with more than 10 inspection pits or lifts if the installation lies wholly in an industrial area, or more than 4 if it lies wholly or partly in another area.","evidenceIds":["e2"]},{"text":"Rubric 15.2: other workshops of this kind than those of rubric 15.3: class 3.","evidenceIds":["e2"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"More than 10 pits or lifts (wholly in an industrial area) or more than 4 (wholly or partly elsewhere) for class 2.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs. The rubric block is headed 'Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)'; the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists 'Rubriek 10 tot 15.6. (03/11/2026 - ...)' with no end date. The amending decree behind the version from 3 November 2026 and the authentic annex as published were not compared.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Whether an installation lies 'volledig' in an industrial area or 'volledig of gedeeltelijk' in another area follows the 'gebied' definition (companion proposition) and the zoning of the site, which Flie does not know.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Parking (rubric 15.1) and washing installations (rubric 15.4) are separate records (lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be, lk-6c041baa-495b-44fe-96e6-bedc11bee9af).","LR5 improvement 2026-12-23: split from the compound record lk-4c823001-9cb7-413a-903b-32e3bfbb98e5, which blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) and a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) found joined three independent classification rules of rubric 15 for different installations; this record states rubrics 15.2 and 15.3 (workshops). Quotations re-checked against the archived VLAREM II text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4c823001-9cb7-413a-903b-32e3bfbb98e5","evidenceIds":["e1"],"note":"Atomic successor: rubrics 15.2 and 15.3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of annex 1 (classification list), rubrics 10 to 15.6, shown in its own heading. When the quoted text of rubrics 15.2 and 15.3 first applied was not determined. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8

- inputSha256: `f0f4cfa5624077ff65062ba08b5b568e4f4cca3b67599ad943b9f50d173871cf`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4104a89df2d3248d5a143b8f (context), flemish-vlarem-ii-1995/p-841cbaf349996066f6f0d3a1 (cited), flemish-vlarem-ii-1995/p-d6ab3ac438921bd6c2a9942f (context), flemish-vlarem-ii-1995/p-90ed657e14799e3bee4d4026 (context), flemish-vlarem-ii-1995/p-b44353b65dbb1b6a364c55e3 (cited), flemish-vlarem-ii-1995/p-66a7852019cb9842bb5a814a (context), flemish-vlarem-ii-1995/p-e945e4d3081aa222e4ec1c06 (context), flemish-vlarem-ii-1995/p-3d65297ed886fe814c21c2b9 (cited), flemish-vlarem-ii-1995/p-1e7231f6be7d459387cb735e (context), flemish-vlarem-ii-1995/p-dd4d491f365dbc468e47c5f7 (context), flemish-vlarem-ii-1995/p-31b3bc72f222f22882ba606f (cited), flemish-vlarem-ii-1995/p-f8d0bf10539dc2ec82eda533 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8","kind":"deadline","title":"VLAREM II arts. 5.6.1.2.13 § 3 and 5.17.4.2.13 § 3 (underground tanks for flammable liquids and for dangerous liquids, versions from 1 January 2025): on permanent decommissioning of a tank, whether or not because of leaks, the tank is emptied, cleaned and removed within 36 months, without prejudice to the VLAREMA (Flemish government decree of 17 February 2012); if removal is materially impossible it is, within the same period and in consultation with an environmental expert in the discipline tanks for gases or dangerous substances, a competent expert or, for storage intended for heating buildings, a recognised fuel-oil technician, emptied, cleaned and filled with sand, foam or an equivalent inert material, with the necessary measures for explosion protection and against groundwater pollution (art. 5.6.1.2.13) or soil and groundwater pollution (art. 5.17.4.2.13); from 1 June 2015 the expert or technician draws up a certificate that the decommissioning followed the rules of the trade, stating their name and recognition number; the Flemish minister may set the further minimum content and form of the certificate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-841cbaf349996066f6f0d3a1","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.13. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b44353b65dbb1b6a364c55e3","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.13. (vanaf 2025-01-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d65297ed886fe814c21c2b9","versionStart":"2025-01-01","quote":"§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d65297ed886fe814c21c2b9","versionStart":"2025-01-01","quote":"Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. Hierbij worden de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d65297ed886fe814c21c2b9","versionStart":"2025-01-01","quote":"Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31b3bc72f222f22882ba606f","versionStart":"2025-01-01","quote":"§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31b3bc72f222f22882ba606f","versionStart":"2025-01-01","quote":"Bij materiële onmogelijkheid tot verwijderen van de houder, wordt, binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31b3bc72f222f22882ba606f","versionStart":"2025-01-01","quote":"Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen."}],"actor":{"text":"The operator of a classified underground tank for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4) that is permanently taken out of service; the expert or recognised fuel-oil technician who draws up the certificate.","evidenceIds":["e3","e5","e6","e8"]},"action":{"text":"Empties, cleans and removes the tank within 36 months of permanent decommissioning or, if removal is materially impossible, empties, cleans and fills it with inert material within the same period; the expert or technician draws up the decommissioning certificate.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Applies to permanent decommissioning, whether or not because of leaks; removal is without prejudice to the VLAREMA (decree of 17 February 2012 on materials and waste).","evidenceIds":["e3","e6"]},{"text":"Filling in place only where removal is materially impossible, in consultation with an environmental expert in the discipline tanks for gases or dangerous substances, a competent expert or a recognised fuel-oil technician (the last only for storage of flammable liquids, or of group 2 dangerous liquids, intended for heating buildings), with the necessary measures for explosion protection and against groundwater pollution (art. 5.6.1.2.13) or soil and groundwater pollution (art. 5.17.4.2.13).","evidenceIds":["e4","e7"]},{"text":"The certificate must show unambiguously that the decommissioning followed the rules of the trade and states the name and recognition number of the expert or technician; the Flemish minister may set its further minimum content and form.","evidenceIds":["e5","e8"]}],"timing":[{"text":"Within 36 months of permanent decommissioning; decommissioning certificates from 1 June 2015; article versions from 1 January 2025.","evidenceIds":["e3","e6","e5","e8","e1","e2"]}],"quantities":[{"text":"36 months.","evidenceIds":["e3","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); arts. 5.6.1.2.13 and 5.17.4.2.13 are shown in the version 'vanaf 2025-01-01'. Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both as '01/01/2025 - ...' (no end date, no later or future version) and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether the Flemish minister has set the further content and form of the certificate is UNKNOWN: no such ministerial decree was read.","Highly relevant to demolition and renovation jobs that remove old tanks: the tank, residues and cleaning waste are waste under the VLAREMA, and a contractor removing a tank does not itself issue the certificate unless recognised. Soil-investigation duties under the Soil Decree may apply separately and were not checked.","For Flie: a job could carry the 36-month deadline and the expected certificate as an office checklist item; Flie must not mark the tank as legally decommissioned.","LR5 improvement 2026-12-23: split from the compound record lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined two rules with different triggers (re-use after repair, permanent decommissioning); this record states permanent decommissioning within 36 months with the certificate (§ 3), now quoting the ministerial power. The parallel wording of chapter 5.6 and section 5.17.4 is kept together, with the regime differences stated. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-29312abc7e2d9c96e7ea0a32), the currency limitation now relies on the archived Codex consolidation of 13 December 2026, which lists arts. 5.6.1.2.13 and 5.17.4.2.13 in the version from 1 January 2025 with no end date.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10","evidenceIds":["e3"],"note":"Atomic successor: § 3 of both articles (permanent decommissioning)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3","e6"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Arts. 5.6.1.2.13 and 5.17.4.2.13. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9416b8b4-ea67-4093-b390-e3681d0cf08c

- inputSha256: `3e8b39f60d1457f0b50dd686369eb053ef570198b33c5db2bbfc67232ea46b25`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a415c60624b0f3d74a573ed0 (context), flemish-vlarem-ii-1995/p-9133059840163eac5e6d5a88 (cited), flemish-vlarem-ii-1995/p-78498d83e9de3a3fd789bb48 (cited), flemish-vlarem-ii-1995/p-48ead7d927e1c88ddc1ddafc (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9416b8b4-ea67-4093-b390-e3681d0cf08c","kind":"deadline","title":"VLAREM II art. 6.5.5.1, § 1 (private heating-oil storage, chapter 6.5, version from 1 January 2025): storage installations with underground tanks undergo a periodic control every five years from the date of placement, carried out by a recognised technician or an environmental expert in the discipline tanks for gases or dangerous substances; by derogation (art. 6.5.7.2), installations with underground tanks put into use before 1 January 2025 keep the date of their next control and follow the five-yearly periodicity after that control","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9133059840163eac5e6d5a88","versionStart":"2025-01-01","quote":"ART. 6.5.5.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78498d83e9de3a3fd789bb48","versionStart":"2025-01-01","quote":"§1. Opslaginstallaties met ondergrondse houders worden vanaf de datum van de plaatsing vijfjaarlijks onderworpen aan een periodieke controle."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78498d83e9de3a3fd789bb48","versionStart":"2025-01-01","quote":"De periodieke controle, vermeld in het eerste lid, wordt uitgevoerd door een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.\nNa de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."}],"actor":{"text":"Not named: the paragraph is passive ('worden ... onderworpen'); the control is carried out by a recognised technician or an environmental expert in the discipline tanks for gases or dangerous substances. The installation is a private heating-oil storage installation of chapter 6.5.","evidenceIds":["e2","e3","e5"]},"action":{"text":"Storage installations with underground tanks undergo a periodic control every five years from the date of placement, carried out by a recognised technician or an environmental expert in the discipline tanks for gases or dangerous substances.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose fuel-oil tank holds less than 5,000 kg, the installation serving to heat a building used mainly as a dwelling (art. 6.5.1.1).","evidenceIds":["e5"]}],"exceptions":[{"text":"Art. 6.5.7.2: by derogation from art. 6.5.5.1, storage installations with underground tanks put into use before 1 January 2025 keep the date of their next control; after that control the periodic controls follow the periodicity of art. 6.5.5.1. For those installations the next due date is not computed from the date of placement.","evidenceIds":["e4"]}],"timing":[{"text":"Every five years from the date of placement; for installations with underground tanks put into use before 1 January 2025, first the next control date they already had, then every five years.","evidenceIds":["e2","e4"]},{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Five years.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the quoted articles are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 6.5.1.1, 6.5.5.1, 6.5.5.2 and 6.5.7.2 as (01/01/2025 - ...) in its table of contents, with no later version, and contains the quoted text of those articles unchanged; the archived Codex text of the amending decree of 6 September 2024 (numac 2024009829, Belgisch Staatsblad 30 October 2024) replaces arts. 6.5.5.1, 6.5.5.2 and 6.5.7.2 with the quoted wording and, under its art. 72, enters into force on 1 January 2025. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","Chapter 6.5 is in part 6 (rules for installations that are not classified); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","The derogation of art. 6.5.7.2 is also stated in lk-2d3cfaa0-27cc-4bd9-b9a8-ceb160d28f96; it is quoted here so that this record does not present the five-year interval without it. No typed edge is added from that record, which is outside this package.","§ 2 of art. 6.5.5.1 (what the control covers) and the certificate and plate rules of art. 6.5.5.2 were read and are not claimed here; the orange-plate regime of art. 6.5.5.2, § 3 is stated in lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be. The control interval for above-ground private tanks is not stated in these passages and was not established. The duty-holder for having the control carried out is not named in § 1; art. 6.5.5.4 (read, not quoted) addresses the operator's general care for the installation.","For Flie: the next-control date could be stored as the company's own note for a client's tank; Flie must not compute it from the placement date for an installation put into use before 1 January 2025.","LR5 improvement 2026-12-24: split from lk-cba02c0f-c6b1-4717-b899-b922b9785039, which joined the five-yearly periodic control of art. 6.5.5.1, § 1 with the orange-plate regime of art. 6.5.5.2, § 3 (different triggers and consequences); a blind Opus initial review (claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split, and both blind Opus reviews and a GPT-6.2 review found the art. 6.5.7.2 transitional rule missing. This successor states art. 6.5.5.1, § 1 with art. 6.5.7.2 as an exception (passage p-fd31c82a7a5c35d1e4e534e7).","LR5 improvement 2026-12-24: following both final reviews of package lp-ba25ee1f1f1e3bdecc460be6 (claude-w25-rev-a, claude-w25-rev-b), the currency note is narrowed to the 13 December 2026 consolidation and the amending decree of 6 September 2024.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cba02c0f-c6b1-4717-b899-b922b9785039","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 6.5.5.1, § 1 (five-yearly periodic control), with the art. 6.5.7.2 derogation."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Arts. 6.5.5.1, 6.5.7.2 and 6.5.1.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a

- inputSha256: `742318c3c2763531acc892b4ed285a71933ba11606cb79810b5ac5f5c0c412df`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fc6d92a2ddc00c23bc8ea71d (context), flemish-vlarem-ii-1995/p-de097f91043df45d9feee1bd (cited), flemish-vlarem-ii-1995/p-6937b77f7161c1fc4e674c44 (context), flemish-vlarem-ii-1995/p-0d360aef8d6f876b6acc606e (context), flemish-vlarem-ii-1995/p-74f921c8b9790b0ffe307425 (cited), flemish-vlarem-ii-1995/p-46bc517d024009b6d26da1ee (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7cecbd5679aef46285dea741 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-97ad954ef01bfd461d07cb05 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-159c6f8b2c506a1ff14ea4d7 (context), flemish-vlarem-ii-1995/p-d4badc442194ca9d97b27d39 (context), flemish-vlarem-ii-1995/p-33344d3a85fbcffa53c3f039 (cited), flemish-vlarem-ii-1995/p-8956fdedcd0ea3201b87faf1 (cited), flemish-vlarem-ii-1995/p-b01703d4ebd0ddb668b0d53e (context), flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10/p-77f140d3d9d81eaed546af08 (cited), flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription/p-483fed57e8cf04517424d180 (cited), flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription/p-6c3eada7bbe199c083360f19 (cited), flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription/p-9c328e64b25759bb338695c1 (cited), flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription/p-775b54b3272e330d79961937 (cited), flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription/p-73ac063aba98e9e3c9570973 (cited), flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription/p-fcce70bb5ae1a070cc7a38b2 (cited), flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription/p-31bda3be5e35985a7ab15ace (cited), flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription/p-4154af7055dc5bda39e1c1fc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a","kind":"obligation","title":"VLAREM II art. 4.1.12.3, incident information: without prejudice to the incident notification of art. 4.1.12.2 § 2, after an incident the operator gives the division responsible for environmental enforcement as soon as possible general data on the operator, the time, nature, circumstances and causes, the products involved, available data to assess the effects on people and the environment, and the measures taken to contain it, on the form of annex 4.1.12 or another medium with the same information, and updates it when further investigation changes the information or conclusions; the annex 4.1.12 form as published in the Official Gazette of 10 September 2013 marks twelve of its 22 questions (*) as information to give in any case (date and time of the notice, operator, contact person, activity, Seveso, GPBV and soil-risk status, nature, time and duration, whether it is ongoing, circumstances and products involved) and leaves causes, possible and actual effects and measures unmarked","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de097f91043df45d9feee1bd","versionStart":"2013-09-20","quote":"verstrekt de exploitant bij een voorval zo spoedig mogelijk de volgende informatie aan de afdeling, bevoegd voor milieuhandhaving :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de097f91043df45d9feee1bd","versionStart":"2013-09-20","quote":"algemene gegevens over de exploitant;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de097f91043df45d9feee1bd","versionStart":"2013-09-20","quote":"tijdstip, aard, omstandigheden en oorzaken van het voorval;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de097f91043df45d9feee1bd","versionStart":"2013-09-20","quote":"betrokken producten;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de097f91043df45d9feee1bd","versionStart":"2013-09-20","quote":"beschikbare gegevens aan de hand waarvan de gevolgen van het voorval voor mens en milieu kunnen worden beoordeeld;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de097f91043df45d9feee1bd","versionStart":"2013-09-20","quote":"de getroffen maatregelen om het voorval te bedwingen en te beheersen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de097f91043df45d9feee1bd","versionStart":"2013-09-20","quote":"De exploitant gebruikt daarvoor het formulier, vermeld in bijlage 4.1.12, of een andere informatiedrager die dezelfde informatie bevat."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de097f91043df45d9feee1bd","versionStart":"2013-09-20","quote":"Als uit nader onderzoek nieuwe gegevens naar voren komen die de verstrekte informatie of de daaruit getrokken conclusies wijzigen, werkt de exploitant die informatie bij en bezorgt hij ze aan de afdeling, bevoegd voor milieuhandhaving."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-74f921c8b9790b0ffe307425","versionStart":"2026-11-03","quote":"zo spoedig mogelijk, en met gebruikmaking van de meest passende middelen, melding van het voorval en van de genomen en geplande maatregelen bij de afdeling, bevoegd voor milieuhandhaving."},{"id":"e10","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-97ad954ef01bfd461d07cb05","versionId":"1533300","versionStart":"2026-12-12","quote":"« voorval » : gebeurtenis zoals brand, explosie of accidentele emissie, die wordt veroorzaakt door ongecontroleerde ontwikkelingen tijdens de exploitatie van een inrichting, die hetzij onmiddellijk, hetzij na verloop van tijd gevolgen kan hebben voor de mens of voor het leefmilieu;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33344d3a85fbcffa53c3f039","versionStart":"2019-10-01","quote":"BIJLAGE 4.1.12. (vanaf 2019-10-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8956fdedcd0ea3201b87faf1","versionStart":"2019-10-01","quote":"Bezorg deze melding aan de omgevingsinspectie van de afdeling Handhaving van de provincie waarin de inrichting gelegen is."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8956fdedcd0ea3201b87faf1","versionStart":"2019-10-01","quote":"exploitatieadres:"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10","passageId":"p-77f140d3d9d81eaed546af08","quote":"Bijlage 4.1.12. — Melding van een voorval"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-483fed57e8cf04517424d180","quote":"U bezorgt daarbij zeker de informatie waarop de velden die zijn gemarkeerd met een (*) betrekking hebben."},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-483fed57e8cf04517424d180","quote":"1 Vul de datum en het tijdstip van de melding in.(*)"},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-6c3eada7bbe199c083360f19","quote":"2 Vul de gegevens van de exploitant in.(*)"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-6c3eada7bbe199c083360f19","quote":"3 Vul de gegevens van de contactpersoon voor de melding in.(*)"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-6c3eada7bbe199c083360f19","quote":"4 Wat is de activiteit van de inrichting? (*)"},{"id":"e20","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-6c3eada7bbe199c083360f19","quote":"5 Is de inrichting een Seveso-inrichting? (*)"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-6c3eada7bbe199c083360f19","quote":"6 Is de betrokken installatie een GPBV-installatie? (*)"},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-9c328e64b25759bb338695c1","quote":"7 Is de inrichting een risico-inrichting in de zin van het Bodemdecreet (bijlage I van het Vlarebo)? (*)"},{"id":"e23","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-9c328e64b25759bb338695c1","quote":"8 Wat is de aard van het voorval? (*)"},{"id":"e24","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-9c328e64b25759bb338695c1","quote":"9 Vul de gegevens over het tijdstip en de duur van het voorval in. (*)"},{"id":"e25","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-9c328e64b25759bb338695c1","quote":"10 Is het voorval nog aan de gang? (*)"},{"id":"e26","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-9c328e64b25759bb338695c1","quote":"11 Omschrijf de omstandigheden van het voorval. (*)"},{"id":"e27","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-775b54b3272e330d79961937","quote":"13 Vul de gegevens in van de producten die betrokken zijn bij het voorval. (*)"},{"id":"e28","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-775b54b3272e330d79961937","quote":"12 Wat zijn de oorzaken van het voorval?"},{"id":"e29","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-775b54b3272e330d79961937","quote":"14 Waar gaat de mogelijke verontreiniging naartoe?"},{"id":"e30","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-73ac063aba98e9e3c9570973","quote":"15 Voor welke gebieden kan het voorval gevolgen hebben?"},{"id":"e31","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-73ac063aba98e9e3c9570973","quote":"16 Zijn de hulp- en interventiediensten gewaarschuwd?"},{"id":"e32","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-73ac063aba98e9e3c9570973","quote":"17 Werd Aquafin op de hoogte gebracht van het voorval?"},{"id":"e33","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-73ac063aba98e9e3c9570973","quote":"18 Werden derden voor het voorval gewaarschuwd?"},{"id":"e34","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-fcce70bb5ae1a070cc7a38b2","quote":"19 Werd het voorval gemeld aan andere instanties?"},{"id":"e35","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-fcce70bb5ae1a070cc7a38b2","quote":"20 Welke noodmaatregelen werden al genomen?"},{"id":"e36","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-fcce70bb5ae1a070cc7a38b2","quote":"21 Zijn er effectief gevolgen opgetreden door het voorval?"},{"id":"e37","sourceId":"flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription","passageId":"p-31bda3be5e35985a7ab15ace","quote":"22 Bezorg deze melding aan de buitendienst van de afdeling Milieu-inspectie van de provincie waarin de inrichting gelegen is."}],"actor":{"text":"The operator of a classified installation in Flanders where an incident occurs.","evidenceIds":["e1"]},"action":{"text":"Gives the environmental enforcement division the listed information on the incident and updates it when new findings change it.","evidenceIds":["e1","e2","e3","e4","e5","e6","e8"]},"conditions":[{"text":"An incident (voorval) is an event such as a fire, explosion or accidental emission caused by uncontrolled developments during the operation of an installation that may affect people or the environment immediately or later (art. 1.1.2).","evidenceIds":["e10"]},{"text":"Uses the form of annex 4.1.12 or another medium with the same information.","evidenceIds":["e7"]},{"text":"Comes on top of the notification of the incident and of the measures taken and planned under art. 4.1.12.2 § 2.","evidenceIds":["e9"]},{"text":"From 1 October 2019 the form asks in point 2 also for the operating address (exploitatieadres) and is delivered to the environmental inspectorate (omgevingsinspectie) of the Afdeling Handhaving of the province where the installation is located; the form as published in 2013 sends it to the provincial outer service of the Afdeling Milieu-inspectie (point 22). The 2019 changes are known only from the Codex amendment note, not from a published text of the form.","evidenceIds":["e11","e12","e13","e37"]},{"text":"The form of annex 4.1.12 (code LNE-01-120905, as published on 10 September 2013) has 22 questions. The information for the fields marked (*) is to be given in any case ('zeker'): 1 date and time of the notice; 2 operator (name, enterprise number, address, telephone, e-mail); 3 contact person for the notice; 4 activity of the installation (sector); 5 whether it is a Seveso establishment; 6 whether the installation is a GPBV (IPPC) installation; 7 whether it is a risk installation under the Soil Decree (annex I of VLAREBO); 8 nature of the incident (fire, explosion, accidental emission to air, water or soil, other); 9 date, time and estimated duration; 10 whether it is still ongoing; 11 circumstances; 13 products involved (name, state, hazard properties, estimated quantity and flow).","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27"]},{"text":"Not marked (*) on the form: 12 causes; 14 where possible pollution may go (surface water, sewage treatment plant, soil with the parcels' address and cadastral data, groundwater, air); 15 areas that may be affected; 16 whether emergency and intervention services were warned; 17 whether Aquafin was informed (only for a discharge that may affect a sewage treatment plant); 18 whether third parties were warned; 19 whether other authorities were informed; 20 emergency measures already taken; 21 actual effects on people and the environment.","evidenceIds":["e28","e29","e30","e31","e32","e33","e34","e35","e36"]}],"timing":[{"text":"As soon as possible; the art. 4.1.12.2 § 2 notification is immediate for installations under the Industrial Emissions Directive and otherwise as soon as possible.","evidenceIds":["e1","e9"]}],"limitations":["Research package rq-080cf3e16f608c5f4bbdd97dd35b701f (flemish-vlarem-ii-1995). Assigned passages p-de097f91043df45d9feee1bd; context passages p-74f921c8b9790b0ffe307425.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. The Codex consolidation on 9 December 2026 shows the cited versions (art. 4.1.12.3, from 20 September 2013, and art. 4.1.12.2, from 3 November 2026) as current, with no later or announced version. The follow-up of 10 December 2026 (round 3) read the three saved amending decrees in their Codex text (industrial emissions decree of 1 October 2026, in force 3 November 2026; air-quality decree of 1 October 2026; chemical waste-gas decree of 12 September 2025): none amends art. 4.1.12.3 or annex 4.1.12, and the version of art. 4.1.12.2 from 3 November 2026 comes from art. 16 of the industrial emissions decree, which replaces only § 3, third subparagraph. Art. 4.1.12.3 in its version from 20 September 2013 was inserted by the decree of 7 June 2013, whose articles were not read (only its annex 5, the form). A Codex consolidation is not the Belgian Official Gazette.","Part 4 of VLAREM II sets general environmental conditions for classified installations or activities (ingedeelde inrichtingen) and applies to the whole environmental-technical unit (art. 4.1.0.1, not cited). The duty is the operator's (exploitant) under the environmental permit or notification; whether a company depot, workshop, fuel storage or a temporary site installation (for example dewatering) is a classified installation, and who its operator is, was not checked.","Context passage p-74f921c8b9790b0ffe307425 is art. 4.1.12.2 § 2 in the version from 3 November 2026. That version comes from art. 16 of the industrial emissions decree of 1 October 2026, which replaces only § 3, third subparagraph (warning the manager of waste-water infrastructure or a drinking-water source; proposed in lk-723bd37b-8c35-461c-adfb-842edda7b253); § 2, quoted here, is not amended by it. The wording before 3 November 2026 is not saved, so it was not compared word for word. Annex 4.1.12 is quoted from the Official Gazette of 10 September 2013 (flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10, annex 5 to the decree of 7 June 2013; the form is printed as images, so only the heading is in its text layer) and from the hand transcription of those pages (flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription), which is not a byte-identical copy; the question wording and the (*) marks quoted here were compared with the rendered page images on 10 December 2026. The published form is the 2013 version: the changes from 1 October 2019 (Flemish government decree of 3 May 2019, art. 193: departement Omgeving and Afdeling Handhaving - Omgevingsinspectie instead of LNE and Afdeling Milieu-inspectie, the operating address added to point 2, point 22 replaced with new provincial addresses) appear only in Codex's note; the amending decree of 2019 and an official consolidated form were not read. Its point 22 addresses are therefore outdated. Codex shows no later or announced version of the annex.","Art. 4.1.12.3 lists the causes, the data to assess the effects and the measures taken among the information the operator gives as soon as possible, while the form marks only twelve fields (*) as information to give in any case and leaves causes (12), possible and actual effects (14, 15, 21) and measures and warnings (16 to 20) unmarked. Reading A: the (*) fields are the minimum for the first notice, and the other items follow as soon as they are known, with updates under the last sentence of art. 4.1.12.3. Reading B: art. 4.1.12.3 requires all five items as soon as possible, and the marks only show what the form treats as indispensable without postponing the rest. Both rules are in VLAREM II itself (the form is its annex); neither reading is chosen here. This is recorded as documentation only, not as an open question: the two texts are one instrument and do not give different values, and no Flie behaviour depends on the choice, since Flie shows the form's questions and its (*) marks and blocks on no field.","For Flie: an incident record on a depot or site can hold the form's 22 questions, show which fields the form marks (*), and keep an 'updated' history, so the office can fill the official form or another medium with the same information; Flie must not file it, claim it was filed, or block a worker on a missing field.","Art. 1.1.2 (definitions) is cited in its version from 12 December 2026; the versions for 11 December 2026 only and from 12 December 2026 are now saved, and the follow-up of 10 December 2026 found this definition unchanged in both (last limitation).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same. The version of 11 December 2026 comes from the air-quality decree of 1 October 2026, and the version from 12 December 2026 from art. 2, 4° to 14°, of the chemical waste-gas decree of 12 September 2025 (in force on 12 December 2026 under its art. 100); neither touches the definition of 'voorval'."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e10","e1","e9","e11"],"note":"Latest start among the parts the record relies on: the definition of an incident quoted from Art. 1.1.2 stands in its version from 12 December 2026. Art. 4.1.12.3 stands in the archived Codex Vlaanderen in its version from 20 September 2013, so for the main rule the date is later than strictly necessary. Art. 4.1.12.2 is quoted in its version from 3 November 2026 and the heading of annex 4.1.12 gives 1 October 2019. The form is quoted as published in 2013; its consolidated text from 1 October 2019 was not read. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f

- inputSha256: `18aea040089a7e7766dfc30a47191520e9dbadb88e2393234d7dfa5e5f7c7a33`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-828d7ad8ea2c749d7bd6f9c3 (context), flemish-vlarem-ii-1995/p-e4e8467aea254ac8e24cf2f6 (cited), flemish-vlarem-ii-1995/p-f4ac3bfd3860f038edeae7ea (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-2116fe1b55741ced553bbc78 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-0b9961b55d50a8cd7d9752a5 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-a83c70ba1da00867e769ec68 (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f","kind":"obligation","title":"VLAREM II art. 5.60.5, second paragraph, 2° (version from 23 February 2017), rubric 60 filling of ponds by dry earth moving (droog grondverzet): unless the environmental permit provides otherwise, the parts of the final slopes and fill above water level are compacted and the slope parts above water sown or planted within three months; when filling from the crest of the slope onto an existing underwater berm, the berm width is set using the breach profile (bresprofiel) of art. 1.1.2 and increased by a safety zone at least as wide as the pond depth below the berm, minimum 10 m","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn voor de exploitant bij een opvulling van waterplassen de volgende voorwaarden van toepassing:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"2° bij een opvulling door middel van droog grondverzet:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"a) de delen van de definitieve hellingen en opvulling die boven het waterpeil komen, worden voldoende verdicht zodat de stabiliteit ervan verzekerd is;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"b) de delen van de definitieve hellingen die boven het waterpeil komen, worden binnen drie maanden na de realisatie ervan ingezaaid of aangeplant;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"c) als er wordt opgevuld vanaf de kruin van de te realiseren helling tot op een bestaande berm onder water, wordt er voor het bepalen van de breedte van deze berm rekening gehouden met het bresprofiel, vermeld in artikel 1.1.2 onder de subtitel “definities ontginningen”. Deze berekende breedte wordt vermeerderd met een veiligheidszone die minstens even breed is als de diepte van de plas onder de berm, met een minimum van tien meter."},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-0b9961b55d50a8cd7d9752a5","versionId":"1533300","versionStart":"2026-12-12","quote":"2° « bresprofiel » : een profiel met de volgende hellingsgraden :\na) van 0 tot 5 meter diepte : hellingsgraad 1:2\nb) van 5 tot 10 meter diepte : hellingsgraad 1:3\nc) van 10 tot 20 meter diepte : hellingsgraad 1:4\nd) van 20 tot 30 meter diepte : hellingsgraad 1:8\ne) van 30 tot 40 meter diepte : hellingsgraad 1:15\nf) van 40 tot 50 meter diepte : hellingsgraad 1:25."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2."},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren."},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek."},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend."}],"actor":{"text":"The operator of an installation classified under rubric 60 that fills a pond (waterplas) by dry earth moving.","evidenceIds":["e1","e2","e7"]},"action":{"text":"Compacts the parts of the final slopes and fill above water level sufficiently to ensure stability, sows or plants the parts of the final slopes above water level, and, when filling from the crest of the slope onto an existing underwater berm, sizes the berm with the breach profile plus the safety zone.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The pond is filled by dry earth moving (droog grondverzet).","evidenceIds":["e2"]},{"text":"The berm rule applies when filling from the crest of the slope to be made onto an existing underwater berm.","evidenceIds":["e5"]},{"text":"Scope: chapter 5.60 of VLAREM II applies only to installations classified under rubric 60 of the classification list (art. 5.60.1).","evidenceIds":["e7"]},{"text":"Rubric 60 (version from 3 November 2026) covers the whole or partial filling of quarries, excavations and other pits, a pit being a hollow made in the ground (including water bodies and ponds, with or without water) whose deepest point, measured before the first filling, lies at least 1.5 m below ground level; capacity 1,000 to 10,000 m³ is class 2 and more than 10,000 m³ class 1. The rubric lists no class below 1,000 m³.","evidenceIds":["e14","e8","e9","e10"]}],"exceptions":[{"text":"The environmental permit for the operation of the classified installation provides otherwise.","evidenceIds":["e1"]},{"text":"Not rubric 60 (and so not chapter 5.60): filling with waste, which falls under rubric 2.","evidenceIds":["e11"]},{"text":"Not rubric 60: the use of soil materials for functional raising and backfilling above ground level to make land ready for building or to build an earthwork or building.","evidenceIds":["e12"]},{"text":"Not rubric 60: filling, with soil materials that meet the Soil Decree and VLAREBO conditions for use as soil, of below-ground structures (for example cellars) exposed, temporarily or not, during building or demolition works. Backfilling such a structure during building or demolition works with soil fit for use is therefore not a rubric 60 filling.","evidenceIds":["e13"]}],"timing":[{"text":"Parts of the final slopes above water level are sown or planted within three months after they are made.","evidenceIds":["e4"]}],"quantities":[{"text":"Berm width: the width resulting from the breach profile of art. 1.1.2 (gradients 1:2 from 0 to 5 m depth, 1:3 from 5 to 10 m, 1:4 from 10 to 20 m, 1:8 from 20 to 30 m, 1:15 from 30 to 40 m, 1:25 from 40 to 50 m), increased by a safety zone at least as wide as the pond depth below the berm, minimum 10 m.","evidenceIds":["e5","e6"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-e7fcf27f-a4bb-49b1-8081-b2f591bc40cd after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only pond filling by dry earth moving (second paragraph, 2°) with the breach-profile berm rule, which the earlier record did not distinguish from the spraying safety zone; dry filling and spraying are held in lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00 and lk-f19501a5-8b3c-4da5-bab6-cf4581c2a784.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.60.5: passages p-416237a464471d35d8601260 and p-4f6bc0869ad801850d8e5d89; art. 5.60.1: passages p-6ff7f8fd95e7e24cd0dc8e2b and p-a9623a5508c473317d0b3977) list art. 5.60.5 and art. 5.60.1 in the version from 23 February 2017 (art. 5.60.1: undated version) with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Art. 5.60.1 (scope): the archived copies show no start date for its version ('(vanaf )'); its bracketed note says it was inserted by the decree of 31 May 2002, art. 4, in force 29 June 2002, and the chapter heading was replaced by the decree of 16 May 2014, art. 415, in force 4 October 2014 (table of contents passage p-1b493723d3a4f33914d905eb). A search of the 13 December 2026 Codex copy for references to chapter 5.60 found no transitional rule for existing installations.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","The breach profile is quoted from VLAREM II art. 1.1.2 in its version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12, Codex version 1533300); earlier versions were not compared. How the profile translates into a berm width for a given pond is a technical calculation not described in the article.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e7fcf27f-a4bb-49b1-8081-b2f591bc40cd","evidenceIds":["e2","e5"],"note":"Atomic successor for pond filling by dry earth moving, art. 5.60.5, second paragraph, 2°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e6","e1","e7","e8"],"note":"Latest start among the parts the record relies on: the breach profile quoted from Art. 1.1.2 stands in its version from 12 December 2026. Art. 5.60.5 stands in the archived Codex Vlaanderen in its version from 23 February 2017, so for the main rule the date is later than strictly necessary. Rubric 60, which sets the scope, is quoted in its version from 3 November 2026. The scope article 5.60.1 has no version date in the Codex, but its own marker says that it was inserted with effect from 29 June 2002. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-998c645f-8679-4893-ae9b-40f341935d1b

- inputSha256: `db1d20dd390d8281ccb6137a34ca0f3105b091875a27c6b91ae0a5e217a5d7a0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8715f897616a558e7d5273fd (cited), flemish-vlarem-ii-1995/p-adee974d881f76337baa10bc (cited), flemish-vlarem-ii-1995/p-711b080b97a75dabf60a47c5 (cited), flemish-vlarem-ii-1995/p-3458083146227f9fa471b1ee (cited), flemish-vlarem-ii-1995/p-3f631e0c1fc312888cde6236 (context), flemish-vlarem-ii-1995/p-2c556eeecbebdf4e631b0135 (context), flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-998c645f-8679-4893-ae9b-40f341935d1b","kind":"obligation","title":"VLAREM II annex 5.28, chapter IV (version from 1 October 2019): covers on slurry stores; headed 'recommendations', but art. 5.28.2.3, § 2, b) and art. 5.28.4.3, § 2 require the cover to follow chapter IV or another code of good practice accepted by the Environment department","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-adee974d881f76337baa10bc","versionStart":"2019-10-01","quote":"20 jaar voor een betonnen, metalen en houten afdekking;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-adee974d881f76337baa10bc","versionStart":"2019-10-01","quote":"Een afdekking moet volledig op of tegen de randen van de opslagplaats voor mengmest of vloeibare andere meststoffen aansluiten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-711b080b97a75dabf60a47c5","versionStart":"2019-10-01","quote":"Een niet drijvende vaste afdekking moet voorzien zijn van ten minste twee mangaten. Een mangat moet ten minste 600 mm x 600 mm groot zijn"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-711b080b97a75dabf60a47c5","versionStart":"2019-10-01","quote":"Openingen van meer dan 200 mm x 200 mm en mangaten moeten van een extra uitneembaar rooster, (gaas-)constructie, of een hieraan gelijkwaardige constructie zijn voorzien om het naar binnen vallen van personen te voorkomen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3458083146227f9fa471b1ee","versionStart":"2019-10-01","quote":"In een uit één deel bestaande drijvende afdekking moeten voorzieningen zijn aangebracht om ophoping van gas onder de afdekking te voorkomen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8715f897616a558e7d5273fd","versionStart":"2019-10-01","quote":"HOOFDSTUK IV AANBEVELINGEN VOOR HET AFDEKKEN VAN OPSLAGPLAATSEN VOOR MENGMEST OF VLOEIBARE ANDERE MESTSTOFFEN"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De afdekking moet worden uitgevoerd overeenkomstig de bepalingen van bijlage 5.28, hoofdstuk 4, of enige andere code van goede praktijk, mits aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"De afdekking, vermeld in het eerste lid, 2°, wordt uitgevoerd conform bijlage 5.28, hoofdstuk 4, of een andere code van goede praktijk, als dat aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Voor de opslagplaatsen bestemd voor opslag van effluenten met een laag gehalte aan ammoniakale stikstof, zoals bepaald in het meststoffendecreet, afkomstig van mestbe- of mestverwerkingsinstallaties kan hiervan worden afgeweken in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-adee974d881f76337baa10bc","versionStart":"2019-10-01","quote":"Een afdekking inclusief de verbindingsmiddelen en bevestiging aan de opslagplaats voor mengmest of vloeibare andere meststoffen moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste:"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-adee974d881f76337baa10bc","versionStart":"2019-10-01","quote":"10 jaar voor een folieconstructie;\n10 jaar voor een afdekking met vlakke of gegolfde platen van vezelcement of van kunststof;\n10 jaar voor overige types afdekking."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-adee974d881f76337baa10bc","versionStart":"2019-10-01","quote":"Openingen in de afdekking moeten tot een minimum beperkt zijn."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-711b080b97a75dabf60a47c5","versionStart":"2019-10-01","quote":"Een niet-drijvende afdekking moet bestand zijn tegen het agressieve milieu onder de afdekking."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-711b080b97a75dabf60a47c5","versionStart":"2019-10-01","quote":"en voorzien van een voldoende draagkrachtig en duurzaam deksel, dat tegen verschuiven is beveiligd."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-711b080b97a75dabf60a47c5","versionStart":"2019-10-01","quote":"De ruimte boven de mengmest of de vloeibare andere meststoffen in een opslagplaats met een niet-drijvende afdekking moet in open verbinding staan met de buitenlucht, zowel op het hoogste punt van afdekking als op één of meer plaatsen langs de rand van de opslagplaats. Mangaten mogen hiervoor dienen."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3458083146227f9fa471b1ee","versionStart":"2019-10-01","quote":"Bij een afdekking met polystyreenplaten of een andere uit delen bestaande drijvende afdekking moeten de afdekkende delen aaneensluitend liggen."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3458083146227f9fa471b1ee","versionStart":"2019-10-01","quote":"Een drijvende afdekking moet bij het vullen en ledigen van de opslagplaats vrij langs de wand kunnen bewegen."}],"actor":{"text":"The operator of a slurry store in a classified animal-manure installation (subrubric 28.2) or of a store for other liquid fertilisers (rubric 28.4), who must have the store fully covered; the builder of the cover carries out the code.","evidenceIds":["e7","e8","e10","e9","e11"]},"action":{"text":"Unless another code of good practice accepted by the Environment department is used, make the cover according to chapter IV: § 1, a minimum service life under normal use (20 years for concrete, metal and timber covers, 10 years for foil constructions, flat or corrugated fibre-cement or plastic sheets and other types), fitted fully on or against the edges of the store, with openings kept to a minimum; § 2, a non-floating cover resistant to the aggressive environment under it, a fixed non-floating cover with at least two manholes of at least 600 x 600 mm with a sufficiently load-bearing, durable lid secured against shifting, a removable grid in manholes and openings above 200 x 200 mm against falls, and the space above the contents in open connection with the outside air at the highest point and along the edge (manholes may serve); § 3, floating covers made of parts (such as polystyrene sheets) lying edge to edge, gas build-up prevented under one-piece floating covers, and floating covers able to move freely along the wall when the store is filled and emptied.","evidenceIds":["e2","e3","e4","e5","e10","e11","e15","e16","e17","e18","e19","e20","e21","e22"]},"conditions":[{"text":"Chapter IV is headed 'recommendations', but art. 5.28.2.3, § 2, b) (slurry stores, subrubric 28.2) and art. 5.28.4.3, § 2, second paragraph (other liquid fertilisers, rubric 28.4) require the cover to be made according to chapter 4 or another code of good practice accepted by the Environment department competent for the environmental permit.","evidenceIds":["e6","e7","e8","e10","e9","e11"]},{"text":"The manhole and grid rules apply to fixed non-floating covers; the open connection with the outside air applies to stores with a non-floating cover; the edge-to-edge and free-movement rules apply to floating covers.","evidenceIds":["e3","e4","e20","e21","e22"]}],"exceptions":[{"text":"For stores of effluents with a low ammoniacal-nitrogen content from manure-treatment or manure-processing installations, the environmental permit may depart from the covering rule.","evidenceIds":["e12"]},{"text":"Another code of good practice may replace chapter IV if the Environment department competent for the environmental permit accepts it.","evidenceIds":["e10","e11"]},{"text":"Section 5.28.2 does not apply to animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 of the classification list (art. 5.28.2.1, § 1), so art. 5.28.2.3 does not make the annex binding for those stores.","evidenceIds":["e14"]}],"timing":[{"text":"For stores of other liquid fertilisers in installations permitted before 1 October 2019, the art. 5.28.4.3, § 2 obligations apply from 1 October 2022.","evidenceIds":["e13"]}],"quantities":[{"text":"Minimum service life under normal use: 20 years for concrete, metal and timber covers; 10 years for foil constructions, for covers of flat or corrugated fibre-cement or plastic sheets and for other cover types.","evidenceIds":["e1","e15","e16"]},{"text":"At least two manholes of at least 600 x 600 mm.","evidenceIds":["e3"]}],"limitations":["How chapter IV binds: it is headed 'Aanbevelingen' (recommendations) and has no force of its own. The articles make it the default code: the cover must follow chapter 4 'of enige andere code van goede praktijk' accepted by the Environment department. So its items bind an operator who has no other accepted code; they are neither a mere recommendation nor the only lawful design. Art. 5.28.2.3, § 9 applies § 2, b) to slurry stores that already existed from 1 January 1998. A contractor is bound only through the operator's order.","Scope gap, added on review: art. 5.28.2.1, § 1 takes animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 (rubric 9, governed by chapter 5.9; the rubric text was not read here) out of section 5.28.2, so art. 5.28.2.3 does not make annex 5.28 binding for them. For those stores art. 5.9.2.3, § 2 (version from 23 February 2017 in the saved copy) still refers to 'bijlage 5.9., hoofdstuk 1 of 2', an annex the saved copy shows as repealed on 1 October 2019. Whether annex 5.28 binds for manure stores attached to such an installation is not settled by the saved texts and is a question for a human.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.28.2.1 (from 4 October 2014), 5.28.2.3 and 5.28.4.3 (from 1 October 2019) and annex 5.28 (from 1 October 2019) with an open end date and no later or future version (table of contents, p-4ca6e91538f6df65f8d0892a, p-c85ce9b974f873c84cb0892e and p-1a170d9bc834beacaab8865e), and its text of those articles and of chapter IV of annex 5.28 is identical to the copy quoted here. A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read. Its table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","LR5 improvement 2026-12-23: after two blind Opus initial reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1), the action now covers all of chapter IV (the 10-year service lives, openings kept to a minimum, resistance to the aggressive environment, the manhole lid, the open connection with the outside air, edge-to-edge floating parts and free movement along the wall), with quotations, and the force note was updated to the Codex copy of 13 December 2026.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-01","evidenceIds":["e13","e9","e8","e1"],"note":"Annex 5.28 and Arts. 5.28.2.3 and 5.28.4.3 stand in the archived Codex Vlaanderen in their versions from 1 October 2019. For stores of other liquid fertilisers in installations permitted before that date, the last paragraph of Art. 5.28.4.3 § 2 applies the duties only from 1 October 2022; that latest start is used. For slurry stores and newer installations the date is later than strictly necessary, and an earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-99acffb3-913e-42cd-bee0-212808c9c818

- inputSha256: `af554d27e628f922eec764a57fdcfe96f73221af97d9db020053263ee4dd46f9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (context), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (cited), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (context), flemish-vlarem-ii-1995/p-b060f0419df5983a00f32827 (context), flemish-vlarem-ii-1995/p-90ed657e14799e3bee4d4026 (cited), flemish-vlarem-ii-1995/p-b44353b65dbb1b6a364c55e3 (context), flemish-vlarem-ii-1995/p-f944a07956ca007ccff8f119 (context), flemish-vlarem-ii-1995/p-fcef8027ca7ba6b9d12538aa (cited), flemish-vlarem-ii-1995/p-04520f92d1dcb01a7a7d1822 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-99acffb3-913e-42cd-bee0-212808c9c818","kind":"deadline","title":"VLAREM II art. 5.17.4.2.12, § 1, second, third and fifth subparagraphs (stores of dangerous liquids, section 5.17.4, rubric 17; version from 1 January 2025): for underground tanks first classified in rubric 17.2 or 17.3 on 1 June 2015, the general inspection of art. 5.17.4.2.8, § 2 was due for the first time by 1 June 2016 inside water-catchment areas or protection zones and by 1 June 2018 outside them, and the tanks could stay in use pending it; from the first general inspection the periodic inspections follow arts. 5.17.4.2.8 and 5.17.4.2.9; art. 5.17.4.2.8, § 2 excludes reinforced thermosetting plastic tanks from the general inspection","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6672cf9ac46a2a5c0f41392","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.12. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.\nIn afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.2.8 en 5.17.4.2.9."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-90ed657e14799e3bee4d4026","versionStart":"2025-01-01","quote":"§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fcef8027ca7ba6b9d12538aa","versionStart":"2025-01-01","quote":"Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:"}],"actor":{"text":"Operator of an underground tank holding dangerous substances that was not classified before 1 June 2015 and is classified from that date in rubric 17.2 or 17.3.","evidenceIds":["e5"]},"action":{"text":"Had the first general inspection under art. 5.17.4.2.8, § 2 carried out by the transition dates, and from then has the periodic inspections carried out under arts. 5.17.4.2.8 and 5.17.4.2.9.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The tank was not classified before 1 June 2015 and is classified from that date in rubric 17.2 or 17.3.","evidenceIds":["e5"]},{"text":"Alternative scope, not a cumulative condition (art. 5.17.4.2.12, § 6): tanks whose storage of dangerous products was permitted on 1 June 2015 (or for which a permit application or notification of a small change was filed before that date) under former rubric 17.2 or 17.3, and which are classified from that date in the amended rubrics 17.2 or 17.3 and subject from then to stricter conditions, are a different population from the tanks of § 1 (not classified before 1 June 2015); for them the same transitional provisions as for the § 1 tanks apply only as regards the stricter conditions, without prejudice to special conditions imposed in the environmental permit.","evidenceIds":["e6"]}],"exceptions":[{"text":"Art. 5.17.4.2.8, § 2, to which the deadline refers, opens 'Behalve voor houders uit gewapende thermohardende kunststoffen': the general inspection it sets does not apply to tanks of reinforced thermosetting plastics. Art. 5.17.4.2.12 does not repeat this exclusion.","evidenceIds":["e7"]}],"timing":[{"text":"First general inspection by 1 June 2016 inside water-catchment areas or protection zones and by 1 June 2018 outside them; the tanks could stay in use pending it. Both dates are past.","evidenceIds":["e2"]},{"text":"From the date of the first general inspection the periodic inspections follow arts. 5.17.4.2.8 and 5.17.4.2.9.","evidenceIds":["e4"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 5.17.4.2.12 in the version from 1 January 2025 with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified. The same copy shows art. 5.17.4.2.8 only in the version from 1 January 2025.","Art. 5.17.4.2.8, § 2 was read for its opening exclusion; its inspection intervals and contents are not stated as claims here. Art. 5.17.4.2.9 was not read. What a tank whose first inspection was missed must do now is not stated in this article.","Which regime applies to a given depot tank (rubric 6.4 and chapter 5.6, or rubric 17 and section 5.17.4) depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; 1 June 2015 is the date of a reform of the VLAREM classification of fuel and dangerous-substance storage, whose old and new rubric texts were not read here.","LR5 improvement 2026-12-24: split from lk-6513bb3a-54d9-45ee-b780-aaef40efd8cd, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-e270cd106589c57194ffd7dd) found joined the first general inspection and the corrosivity study, two obligations with different scopes that share only their dates; this record states the first-inspection deadline with the keep-in-use clause and the periodic inspections that follow. Added the exclusion of reinforced thermosetting plastic tanks from art. 5.17.4.2.8, § 2 (passage p-fcef8027ca7ba6b9d12538aa) and presented § 6 as an alternative scope instead of a cumulative condition. Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6513bb3a-54d9-45ee-b780-aaef40efd8cd","evidenceIds":["e1"],"note":"Atomic successor for the first general inspection of art. 5.17.4.2.12, § 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Arts. 5.17.4.2.12 and 5.17.4.2.8. The first-control dates that the record states for older tanks have passed. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a001

- inputSha256: `364a7592a1fd8fc91ae6626658a7d4d6d2e06f821e6974b47fad64dff8606699`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9f8b6dc7f0493ad91ad1f613 (context), flemish-vlarem-ii-1995/p-666de531f7cab816edf1e7c0 (cited), flemish-vlarem-ii-1995/p-518f4b550d537e941241c166 (context), flemish-vlarem-ii-1995/p-f9fa26506596a8e69f35bbed (context), flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (cited), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a001","kind":"obligation","title":"VLAREM II art. 5.15.0.3: ventilation of garages and repair workshops within rubric 15","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-666de531f7cab816edf1e7c0","versionStart":"2012-03-31","quote":"De garages en herstellingswerkplaatsen worden doeltreffend verlucht zodat de atmosfeer er nooit giftig of ontplofbaar kan worden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f6be92769453c9643f4fb0e2","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst."}],"actor":{"text":"Operator of a covered garage or repair workshop.","evidenceIds":["e1","e2"]},"action":{"text":"Ensure effective ventilation so the atmosphere cannot become toxic or explosive.","evidenceIds":["e1"]},"conditions":[{"text":"The establishment falls within rubric 15 of the classification list (article 5.15.0.1).","evidenceIds":["e2"]}],"limitations":["Article 5.15.0.3 and chapter scope in article 5.15.0.1 are unchanged between the original archive and the dated 10 December 2026 consolidation. Publisher date of article 5.15.0.3: 31 March 2012; scope heading undated. The complete classification list, permit conditions and possible derogations still need establishment for individual installations.","Negative scenario: a construction business that merely owns vehicles but does not operate a garage or repair workshop covered by rubric 15 is not shown to fall under this specific claim. Do not infer a general site duty or an executable compliance rule."],"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"BE-VLG","actors":["Operator of a covered garage or repair workshop"],"activities":["Garage or repair workshop within rubric 15"],"evidenceIds":["e1","e2"],"limits":"Classification must be established separately under annex 1 and actual activities; merely owning vehicles or parking at a construction site does not by itself establish the specific garage/repair workshop trigger."},"coverage":{"context":{"status":"PARTIAL","justification":"Both versions of article 5.15.0.3 and article 5.15.0.1 read; annex classification and permits not fully verified.","passageIds":["p-666de531f7cab816edf1e7c0","p-f6be92769453c9643f4fb0e2","p-df10ace3c783eea94cefbbb0","p-8bda3d9fd61447cc79ca1c18"]},"annexes":{"status":"PARTIAL","justification":"Rubric 15 is the scope reference; classification rows and installation facts must be checked."}},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-03-31","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Art. 5.15.0.3. The Codex shows no start date for the scope article 5.15.0.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a002

- inputSha256: `4cdc91811d9e18ce027e489af3aa0ffe6c4f856c0412de174397c48340e6d51e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9f8b6dc7f0493ad91ad1f613 (context), flemish-vlarem-ii-1995/p-666de531f7cab816edf1e7c0 (cited), flemish-vlarem-ii-1995/p-518f4b550d537e941241c166 (context), flemish-vlarem-ii-1995/p-f9fa26506596a8e69f35bbed (context), flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (cited), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a002","kind":"obligation","title":"VLAREM II art. 5.15.0.3: precautions where fuel vapours may be released in garages and repair workshops within rubric 15","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-666de531f7cab816edf1e7c0","versionStart":"2012-03-31","quote":"De nodige maatregelen worden getroffen als er brandstofdampen kunnen vrijkomen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f6be92769453c9643f4fb0e2","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst."}],"actor":{"text":"Operator of a covered garage or repair workshop.","evidenceIds":["e1","e2"]},"action":{"text":"Take necessary precautions.","evidenceIds":["e1"]},"conditions":[{"text":"The establishment falls within rubric 15 of the classification list (article 5.15.0.1).","evidenceIds":["e2"]},{"text":"Fuel vapours may be released.","evidenceIds":["e1"]}],"limitations":["Article 5.15.0.3 and chapter scope in article 5.15.0.1 are unchanged between the original archive and the dated 10 December 2026 consolidation. Publisher date of article 5.15.0.3: 31 March 2012; scope heading undated. The complete classification list, permit conditions and possible derogations still need establishment for individual installations.","Negative scenario: a construction business that merely owns vehicles but does not operate a garage or repair workshop covered by rubric 15 is not shown to fall under this specific claim. Do not infer a general site duty or an executable compliance rule."],"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"BE-VLG","actors":["Operator of a covered garage or repair workshop"],"activities":["Garage or repair workshop within rubric 15"],"evidenceIds":["e1","e2"],"limits":"Classification must be established separately under annex 1 and actual activities; merely owning vehicles or parking at a construction site does not by itself establish the specific garage/repair workshop trigger."},"coverage":{"context":{"status":"PARTIAL","justification":"Both versions of article 5.15.0.3 and article 5.15.0.1 read; annex classification and permits not fully verified.","passageIds":["p-666de531f7cab816edf1e7c0","p-f6be92769453c9643f4fb0e2","p-df10ace3c783eea94cefbbb0","p-8bda3d9fd61447cc79ca1c18"]},"annexes":{"status":"PARTIAL","justification":"Rubric 15 is the scope reference; classification rows and installation facts must be checked."}},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-03-31","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Art. 5.15.0.3. The Codex shows no start date for the scope article 5.15.0.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d658653-7714-4404-a82f-a51e5bae20ba

- inputSha256: `6408370f5b58500dd0e4ec893ac4f9e12fb5a45fe4d029f5e0d1bd191aaeea51`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-da10d5cc1135ea81717b2c85 (context), flemish-vlarem-ii-1995/p-3a6d192b84dcdb5e83ea6b86 (cited), flemish-vlarem-ii-1995/p-59ce9ca44525dc3de2016390 (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d658653-7714-4404-a82f-a51e5bae20ba","kind":"obligation","title":"VLAREM II art. 5.60.3, § 1 (version from 1 April 2019), rubric 60 pit fillings: delivery, acceptance and filling of soil materials are allowed only under the supervision of the operator or the operator's delegate, and the operator notifies the name of that delegate in writing to the supervising authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3a6d192b84dcdb5e83ea6b86","versionStart":"2019-04-01","quote":"§ 1. De aanvoer, de aanvaarding en de opvulling zijn enkel toegestaan voorzover dit gebeurt onder het toezicht van de exploitant of zijn afgevaardigde."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3a6d192b84dcdb5e83ea6b86","versionStart":"2019-04-01","quote":"De exploitant deelt de naam van die bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend."}],"actor":{"text":"The operator of an installation classified under rubric 60 that wholly or partly fills a quarry, excavation or other pit, or the operator's authorised delegate.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Ensures that delivery, acceptance and filling take place only under the supervision of the operator or the delegate, and notifies the delegate's name in writing to the supervising authority.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: chapter 5.60 of VLAREM II applies only to installations classified under rubric 60 of the classification list (art. 5.60.1).","evidenceIds":["e3"]},{"text":"Rubric 60 (version from 3 November 2026) covers the whole or partial filling of quarries, excavations and other pits, a pit being a hollow made in the ground (including water bodies and ponds, with or without water) whose deepest point, measured before the first filling, lies at least 1.5 m below ground level; capacity 1,000 to 10,000 m³ is class 2 and more than 10,000 m³ class 1. The rubric lists no class below 1,000 m³.","evidenceIds":["e10","e4","e5","e6"]}],"exceptions":[{"text":"Not rubric 60 (and so not chapter 5.60): filling with waste, which falls under rubric 2.","evidenceIds":["e7"]},{"text":"Not rubric 60: the use of soil materials for functional raising and backfilling above ground level to make land ready for building or to build an earthwork or building.","evidenceIds":["e8"]},{"text":"Not rubric 60: filling, with soil materials that meet the Soil Decree and VLAREBO conditions for use as soil, of below-ground structures (for example cellars) exposed, temporarily or not, during building or demolition works. Backfilling such a structure during building or demolition works with soil fit for use is therefore not a rubric 60 filling.","evidenceIds":["e9"]}],"timing":[{"text":"No deadline is set for the written notice of the delegate's name; the supervision applies to every delivery, acceptance and filling.","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-0eb3ad8f-ba22-4b86-89d6-a226dabcc395 after the blind Opus initial reviews of package lp-65ef1edd8fa7c600a0cb3ef8 (sessions run-lr5-opus-w19-65ef-a and run-lr5-opus-w19-65ef-b); this successor holds only § 1. Unlike §§ 3 and 4, § 1 contains no reservation for the environmental permit; the record does not claim that a permit can or cannot set it aside. §§ 2, 3 and 4 are held in lk-8c77a728-0fdd-4533-92af-0dba058a63ab, lk-6201fcd0-8ab6-4b1d-bd7a-369040713221 and lk-783027f4-8a6a-4c86-9020-33f16ea58c08.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.60.3: passages p-e40e07145333a5c3d05bfea8 and p-ac6e17dea0cdbb1a9dcd058c; art. 5.60.1: passages p-6ff7f8fd95e7e24cd0dc8e2b and p-a9623a5508c473317d0b3977) list art. 5.60.3 and art. 5.60.1 in the version from 1 April 2019 (art. 5.60.1: undated version) with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Art. 5.60.1 (scope): the archived copies show no start date for its version ('(vanaf )'); its bracketed note says it was inserted by the decree of 31 May 2002, art. 4, in force 29 June 2002, and the chapter heading was replaced by the decree of 16 May 2014, art. 415, in force 4 October 2014 (table of contents passage p-1b493723d3a4f33914d905eb). A search of the 13 December 2026 Codex copy for references to chapter 5.60 found no transitional rule for existing installations.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","Personal data: the delegate's name is notified by the operator to the authority; Flie should not send it and should keep only what the company enters for its own purpose.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0eb3ad8f-ba22-4b86-89d6-a226dabcc395","evidenceIds":["e1","e2"],"note":"Atomic successor for art. 5.60.3, § 1 (supervision and notice of the delegate)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e1","e3"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubric 60), which sets the scope, is quoted in its version from 3 November 2026. Art. 5.60.3 stands in the archived Codex Vlaanderen in its version from 1 April 2019, so for the main rule the date is later than strictly necessary. The scope article 5.60.1 has no version date in the Codex, but its own marker says that it was inserted with effect from 29 June 2002. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-b2c6c787eed1d70c7bacdfda (context by lk-8aa2aafe-a849-4757-988e-7333e58abe21)

```text
§ 4. Voor nieuwe inrichtingen die op datum van inwerkingtreden van dit besluit regelmatig vergund dan wel gemeld zijn, gelden ze eveneens overeenkomstig de in § 3 bedoelde overgangsbepalingen, maar enkel voor wat die voorwaarden betreft die strenger zijn dan de voorwaarden die op datum van inwerkingtreden van dit besluit reeds van toepassing waren op hun uitbating.
```

### flemish-vlarem-ii-1995 p-78a75d56aafbb7ca60a2131d (cited by lk-8aa2aafe-a849-4757-988e-7333e58abe21)

```text
§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1. Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-88ce722e096d2f1c8205818f (context by lk-8aa2aafe-a849-4757-988e-7333e58abe21)

```text
ART. 3.2.1.2. (vanaf 2017-02-23)
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-1fcbbd894b08312933ad9daa (context by lk-8aa2aafe-a849-4757-988e-7333e58abe21)

```text
Art. 2.16.1. Overeenkomstig richtlijn 2012/27/EU van het Europees Parlement en de Raad van 25 oktober 2012 betreffende energie-efficiëntie tot wijziging van Richtlijnen 2009/125/EG en 2010/30/EU en houdende intrekking van de Richtlijnen 2004/8/EG en 2006/32/EG wordt de Europese Commissie door het Vlaams Energieagentschap via de geëigende kanalen binnen drie maanden na de beslissing op de hoogte gebracht van de beslissingen, genomen conform artikel 5.2.3bis.1.12, §2, tweede lid, artikel 5.43.2.34, §1, tweede lid, en artikel 5.43.3.19, tweede lid.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-70cbef968a2903144a3f26fb (cited by lk-8aa2aafe-a849-4757-988e-7333e58abe21)

```text
ART. 58. (vanaf )
In artikel 3.1.1, §5, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt een lid toegevoegd, dat luidt als volgt:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
“De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1. Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de milieuvergunning.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-fb5bc78eb57f5bc59ee7b01a (context by lk-8aa2aafe-a849-4757-988e-7333e58abe21)

```text
ART. 59. (vanaf )
In artikel 3.2.1.2, §3, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 19 januari 1999 en 15 juni 1999, wordt punt a) opgeheven.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-3a6d192b84dcdb5e83ea6b86 (cited by lk-8c77a728-0fdd-4533-92af-0dba058a63ab, lk-9d658653-7714-4404-a82f-a51e5bae20ba)

```text
§ 1. De aanvoer, de aanvaarding en de opvulling zijn enkel toegestaan voorzover dit gebeurt onder het toezicht van de exploitant of zijn afgevaardigde. De exploitant deelt de naam van die bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid.
```

### flemish-vlarem-ii-1995 p-59ce9ca44525dc3de2016390 (cited by lk-8c77a728-0fdd-4533-92af-0dba058a63ab, lk-9d658653-7714-4404-a82f-a51e5bae20ba)

```text
§ 2. De bodemmaterialen mogen in de inrichting alleen worden aanvaard als aan al de volgende voorwaarden is voldaan :
1° het betreft niet-verontreinigde bodemmaterialen als vermeld in artikel 5.60.2;
2° alle bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007 zijn nageleefd;
3° de oorsprong en herkomst van de bodemmaterialen zijn bekend en de samenstelling ervan is vastgelegd.
Bij de aanvoer van de bodemmaterialen wordt de conformiteit van de aangevoerde bodemmaterialen met het beoogde gebruik nagegaan. Als dat relevant is, worden de aangevoerde bodemmaterialen daarvoor op een representatieve wijze bemonsterd en geanalyseerd.
```

### flemish-vlarem-ii-1995 p-d06f68e6f91a5127c2d98cd6 (context by lk-8c77a728-0fdd-4533-92af-0dba058a63ab)

```text
§ 3. Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag de normale aanvoer van bodemmaterialen niet vóór 7 uur en na 19 uur plaatsvinden.
```

### flemish-vlarem-ii-1995 p-f6480546b3323e0e3525f091 (context by lk-8c77a728-0fdd-4533-92af-0dba058a63ab, lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f, lk-9d658653-7714-4404-a82f-a51e5bae20ba)

```text
ART. 5.53.4.4. (vanaf )
[Gedurende ten minste twee maanden voorafgaand aan het oppompen van grondwater moe­ten wekelijkse peilme­tingen worden uitgevoerd in de peilputten, bedoeld in artikel 5.53.4.1. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-28136c51a8ff752e516df673 (cited by lk-8c77a728-0fdd-4533-92af-0dba058a63ab, lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f, lk-9d658653-7714-4404-a82f-a51e5bae20ba)

```text
ART. 5.60.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst. (ing. B.V.R. 31 mei 2002, art. 4, I: 29 juni 2002)]
```

### flemish-vlarem-ii-1995 p-dfc476515043af462dff1c4d (context by lk-8c77a728-0fdd-4533-92af-0dba058a63ab, lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f, lk-9d658653-7714-4404-a82f-a51e5bae20ba)

```text
ART. 6.3.0.2. (vanaf )
Het gebruik en de intensiteit van licht­bronnen in open lucht zijn beperkt tot de noodwen­digheden inzake uitba­ting en vei­ligheid. De verlich­ting is dermate geconcipieerd dat niet-functionele lichtover­dracht naar de omgeving maximaal wordt beperkt.
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-9691dbddea79ed479596f1e5 (context by lk-8c77a728-0fdd-4533-92af-0dba058a63ab, lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f, lk-9d658653-7714-4404-a82f-a51e5bae20ba)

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

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ed608898a619ca194c9ecd1c (cited by lk-8c77a728-0fdd-4533-92af-0dba058a63ab, lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f, lk-9d658653-7714-4404-a82f-a51e5bae20ba)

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

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ee0280d08b9e5c6b36bd2608 (context by lk-8c77a728-0fdd-4533-92af-0dba058a63ab, lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f, lk-9d658653-7714-4404-a82f-a51e5bae20ba)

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

### flemish-vlarem-ii-1995 p-67783ff8494ce5fe1851413a (context by lk-8c9f5827-9a0f-4278-add2-c74dfd976e08)

```text
ART. 5.17.4.1.10. (vanaf 2022-11-26)
...
```

### flemish-vlarem-ii-1995 p-23f61801eb71a4811de05018 (cited by lk-8c9f5827-9a0f-4278-add2-c74dfd976e08)

```text
ART 5.28.4.1. (vanaf 2022-11-26)
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in de rubriek 28.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-5d2dcf858fe6ee34cbc8ace2 (context by lk-8c9f5827-9a0f-4278-add2-c74dfd976e08)

```text
ART. 5.32.7.1.1. (vanaf 2022-11-26)
Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.7 van de indelingslijst, die zijn ondergebracht in een gesloten lokaal.
Voor de toepassing van de bepalingen van deze afdeling worden de schietstanden ingedeeld in de volgende zes categorieën:
1° categorie A1: de schietstanden, ingedeeld in rubriek 32.7.2°, c), van de indelingslijst, waar op doel geschoten wordt met lange of korte vuurwapens en munitie en waarbij de kinetische energie van de kogel, gemeten op 1 meter van de loopmonding, kleiner is dan of gelijk is aan 5000 joule;
2° categorie A2: de schietstanden, ingedeeld in rubriek 32.7.2°, c), van de indelingslijst, waar op doel geschoten wordt met lange of korte vuurwapens en munitie en waarbij de kinetische energie van de kogel, gemeten op 1 meter van de loopmonding, kleiner is dan of gelijk is aan 2500 joule;
3° categorie B: de schietstanden ingedeeld, in rubriek 32.7.2°, c), van de indelingslijst, waar op doel geschoten wordt met korte of lange vuurwapens en munitie en waarbij de kinetische energie van de kogel, gemeten op 1 meter van de loopmonding, kleiner is dan of gelijk is aan 800 joule;
4° categorie C: de schietstanden, ingedeeld in rubriek 32.7.2°, b), van de indelingslijst, waar op doel geschoten wordt met lange of korte vuurwapens en munitie en waarbij de kinetische energie van de kogel, gemeten op 1 meter van de loopmonding, kleiner is dan of gelijk is aan 250 joule;
5° categorie D: de schietstanden, ingedeeld in rubriek 32.7.1°, c), en rubriek 32.7.1°, b), van de indelingslijst, waar er geschoten wordt met kruisbogen en/of op doel geschoten wordt met niet-vuurwapens waarbij de kinetische energie van het projectiel, gemeten op 1 meter van de loopmonding groter is dan 50 joule;
6° categorie E: de schietstanden, ingedeeld in rubriek 32.7.2°, a), van de indelingslijst, waarbij geschoten wordt met vuurwapens die uitsluitend met hagelpatronen werken.
```

### flemish-vlarem-ii-1995 p-a76736d960b205d6fccc71ea (context by lk-8c9f5827-9a0f-4278-add2-c74dfd976e08, lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§ 1. Opslagplaatsen voor andere vaste meststoffen voldoen aan al de volgende voorwaarden:
1° permanente opslagplaatsen voor andere vaste meststoffen zijn voorzien van een vloer die uitgevoerd is in verhard materiaal. De vloer is mestdicht. Als dat nodig is, wordt de mestdichtheid verzekerd door een mestbestendige afdichtingslaag. De opslagplaatsen zijn aan drie kanten omgeven door mestdichte wanden van voldoende hoogte die aan dezelfde eisen voldoen als de vloer. De vierde kant is zo aangelegd dat afspoeling van het drain- en regenwater uit die permanente opslagplaats niet mogelijk is;
2° de vloer is zo uitgevoerd dat uitloogwater en afvloeiwater worden opgevangen en verzameld in mestdichte, gesloten opslagruimten;
3° de opslagplaatsen worden zo geplaatst dat geurhinder voor de omgeving wordt voorkomen of beperkt tot de normale burenlast;
4° de opslagplaatsen voor andere vaste meststoffen en de bijbehorende opslagruimten zijn niet voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een verliesput.
```

### flemish-vlarem-ii-1995 p-b1a32f77de84946d0b901a41 (cited by lk-8c9f5827-9a0f-4278-add2-c74dfd976e08, lk-998c645f-8679-4893-ae9b-40f341935d1b)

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

### flemish-vlarem-ii-1995 p-0edc39d8a4e5a0572b2626ee (context by lk-8c9f5827-9a0f-4278-add2-c74dfd976e08, lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§ 3. Exploitatie opslagplaatsen
De exploitant onderhoudt en controleert de mestopslagplaatsen regelmatig.
Bij definitieve buitengebruikstelling van een mestopslagplaats wordt die volledig leeggemaakt. Daarbij worden de nodige maatregelen getroffen voor explosiebeveiliging en om van bodem-, oppervlakte- en grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-9046add945185ef6c345ae03 (context by lk-8c9f5827-9a0f-4278-add2-c74dfd976e08)

```text
§ 9. Voorwaarden met betrekking tot bestaande mest­opslagplaat­sen.
1° Onverminderd de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde voorwaarden moeten de bestaande opslagplaatsen voor vaste mest vanaf 1 januari 1998 voldoen aan de bepalingen van artikel 5.9.2.2. § 1, 2 en 4.
2° Onverminderd de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde voorwaarden moeten de bestaande opslagplaatsen voor mengmest vanaf 1 januari 1998 voldoen aan de bepalingen van artikel 5.28.2.3. § 2 b) tot en met f).
```

### flemish-vlarem-ii-1995 p-e4be754619e4d6dc77cb3d6c (cited by lk-8c9f5827-9a0f-4278-add2-c74dfd976e08)

```text
ART 5.28.4.2. (vanaf 2019-10-01)
Het is verboden een inrichting als bedoeld in artikel 5.28.4.1. te exploiteren die aan een van de volgende voorwaarden voldoet:
1° ze ligt geheel of gedeeltelijk in een waterwingebied, in een beschermingszone I, II of III of in een woongebied;
2° ze ligt op minder dan 100 meter afstand van een woongebied.
Het eerste lid geldt niet voor inrichtingen die al vergund zijn voor de opslag van dierlijke mest (rubriek 28.2 van de indelingslijst) of gedeelten ervan als vermeld in artikel 1.1.
```

### flemish-vlarem-ii-1995 p-f025b51c22ab46692c19b9b9 (context by lk-8c9f5827-9a0f-4278-add2-c74dfd976e08)

```text
ART 5.28.4.3. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-7129ccafae14db76a2b47a44 (context by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
§ 1. In de lokalen waarin rubber of rub­beren voor­werpen worden opge­slagen is het ver­boden wand- en plafondbedekking uit te voeren in licht brandba­re materialen, of materialen die bij brand giftige gassen afgeven.
Het gebruik van poreuze materialen is slechts toege­laten wanneer deze zelfdovend zijn (NBN S21 - 203 categorie AO). Een attest, afgeleverd door een des­kundige, de leverancier of de installateur, dient door de exploitant ter inzage gehouden van de toezicht­houden­de ambtenaar.
```

### flemish-vlarem-ii-1995 p-f4c6e7add427974e0a8752f5 (cited by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
§ 2. Onverminderd de bepalingen van het Algemeen Reglement op de Elektri­sche Instal­laties dienen de elektrische installaties van de inrichting re­gelmatig gecontroleerd door een ter zake bevoegde deskun­dige. De desbe­treffende keuringsat­tes­ten worden door de exploitant ter inzage gehou­den van de toe­zicht­hou­den­de ambtenaar.
```

### flemish-vlarem-ii-1995 p-93aa58bf82172f74882bb71d (context by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
ART. 5.37.0.1. (vanaf )
Voor de uitbating van sloperijen gelden, benevens de algemene en eventuele bijzondere voor-waarden, de sectorale voorwaarden van hoofdstuk 5.2.
```

### flemish-vlarem-ii-1995 p-440a23799222a08235b5ab85 (context by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
ART. 5.30.1.1. (vanaf )
[De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 20.3.5, 30.2.1° en 30.9 van de indelingslijst. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003) ]
```

### flemish-vlarem-ii-1995 p-03bb45cd283eda9c97502b53 (cited by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
ART. 5.36.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-92279ebd0cde43d48ec0d600 (context by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
ART. 5.36.0.2. (vanaf )
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-a969a7b615e4aa654c03e17e (context by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
33.4. | opslag van papierdeeg, papier, karton en van waren uit papier en karton, met uitzondering van de opslag, vermeld in rubriek 48, met een capaciteit van : Uitzondering : bibliotheken en klassementen zijn niet in deze rubriek ingedeeld.
33.4. | 1° | | | | als de inrichting volledig is een industriegebied ligt
33.4. | 1° | | | | a) | | | meer dan 20 ton tot en met 200 ton in een lokaal | | | | 3
33.4. | 1° | | | | b) | | | meer dan 200 ton tot en met 800 ton in openlucht | | | | 3
33.4. | 1° | | | | c) | | | meer dan 200 ton in een lokaal | | | | 2 | T
33.4. | 1° | | | | d) | | | meer dan 800 ton in openlucht | | | | 2 | T
33.4. | 2° | | | | als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
33.4. | 2° | | | | a) | | | meer dan 10 ton tot en met 20 ton in een lokaal | | | | 3
33.4. | 2° | | | | b) | | | meer dan 100 ton tot en met 200 ton in openlucht | | | | 3
| | | | | c) | | | meer dan 20 ton in een lokaal | | | | 2 | T
| | | | | d) | | | meer dan 200 ton in openlucht | | | | 2 | T
34. | Reinigingsmiddelen (zepen, detergenten of soortgelijke producten) en poetsmiddelen
34.1. | zeepziederijen en inrichtingen die grondstoffen vervaardigen voor de producten van oppervlakteactieve stoffen of verwerken voor technische doeleinden met een geïnstalleerde totale drijfkracht van:
34.1. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
34.1. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
34.1. | 2° | | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | M
34.1. | 2° | | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | M
34.1. | 3° | | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 1 | M | A | M2
34.1. | 3° | | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 1 | M | A | M2
34.2. | inrichtingen voor het bereiden en verpakken van reinigingsmiddelen en poetsmiddelen met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-1d36e56dc9d1e611c8d8e99e (cited by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
34.2. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3 | | | | O
34.2. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3 | | | | O
34.2. | 2° | | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | M | | | A
34.2. | 2° | | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | M | | | A
34.2. | 3° | | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 1 | M | A | M2 | B
34.2. | 3° | | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 1 | M | A | M2 | B
34.3. | opslagplaatsen voor reinigingsmiddelen en poetsmiddelen met een capaciteit van meer dan 10 ton, met uitzondering van de opslagplaatsen, vermeld in 17 en 48 | | | | | | | | | | | 2 | | | | O
35. | Rouwkamers
35. | waar regelmatig, langer dan 24 uur, overleden personen worden geplaatst in afwachting van begraving of verassing | | | | | | | | | | | 2
36. | Rubber (rubber en andere elastomeren)
36.1. | inrichtingen voor het vervaardigen van synthetische rubber | | | | | | | | | | | 1 | M | A | M2 | B
36.2. | Bandenfabrieken | | | | | | | | | | | 1 | M | A | M2 | A
36.3. | inrichtingen voor het vervaardigen en behandelen van producten op basis van elastomeren:
36.3. | 1° | | met een geïnstalleerde totale drijfkracht:
36.3. | 1° | | a) | | | 1) | | | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
36.3. | 1° | | a) | | | 2) | | | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
36.3. | 1° | | b) | | | 1) | | | | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
36.3. | 1° | | b) | | | 2) | | | | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
36.3. | 2° | | [...]
36.4. | opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-8c8f4a37d3cee0bcfccd9a14 (context by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
36.4. | 1° meer dan 10 ton in een lokaal | | | | | | | | | | | 2 | T
36.4. | 2° meer dan 100 ton in openlucht | | | | | | | | | | | 2 | T
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-39b336b16847afda14b7141e (context by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
5.33.1.2.
5.33.1.2. (04/10/2014 - ...)
5.33.1.3.
5.33.1.3. (04/10/2014 - ...)
HOOFDSTUK 5.34. REINIGINGSMIDDELEN EN POETSMIDDELEN
5.34.0.1.
5.34.0.1. (... - ...)
HOOFDSTUK 5.35. ROUWKAMERS
Afdeling 5.35.1. Algemene bepalingen
5.35.1.1.
5.35.1.1. (... - ...)
5.35.1.2.
5.35.1.2. (05/03/2010 - ...)
5.35.1.3.
5.35.1.3. (23/02/2017 - ...)
5.35.1.4.
5.35.1.4. (... - ...)
Afdeling 5.35.2. Rouwkamers waar geen balseming wordt toegepast
5.35.2.1.
5.35.2.1. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-945987c178061e6f5023bffc (cited by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
5.35.2.2.
5.35.2.2. (04/10/2014 - ...)
Afdeling 5.35.3. Rouwkamers waar balseming wordt toegepast
5.35.3.1.
5.35.3.1. (... - ...)
5.35.3.2.
5.35.3.2. (04/10/2014 - ...)
HOOFDSTUK 5.36. RUBBER
5.36.0.1.
5.36.0.1. (... - ...)
5.36.0.2.
5.36.0.2. (... - ...)
5.36.0.3.
5.36.0.3. (01/06/2015 - ...)
5.36.0.4.
5.36.0.4. (04/10/2014 - ...)
HOOFDSTUK 5.37. SLOPERIJEN
5.37.0.1.
5.37.0.1. (... - ...)
HOOFDSTUK 5.38. SPRINGSTOFFEN
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3f4dac1c096c19567b1e9141 (context by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
5.38.0.1.
5.38.0.1. (... - ...)
5.38.0.2.
5.38.0.2. (26/11/2022 - ...)
5.38.0.3.
5.38.0.3. (01/10/2019 - ...)
HOOFDSTUK 5.39. STOOMTOESTELLEN
5.39.0.1.
5.39.0.1. (04/10/2014 - ...)
5.39.0.2.
5.39.0.2. (... - ...)
HOOFDSTUK 5.40. TABAK
5.40.0.1.
5.40.0.1. (... - ...)
HOOFDSTUK 5.41. TEXTIEL
[Afdeling 5.41.1. Algemene bepalingen]
5.41.1.1.
5.41.1.1. (... - ...)
5.41.1.2.
5.41.1.2. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-83e08858f98daa37d500e100 (context by lk-8f7ddf83-e67c-4cd9-97b1-3eb0c50a5367)

```text
§ 6. Alle lokaalvloeren hebben een helling van 1 tot en met 2%.
Een alternatief voor de hellingsgraad, vermeld in het eerste lid, is aanvaardbaar in inrichtingen die voor 1 juli 2014 vergund of geakteerd zijn, als een hygiëneplan, goedgekeurd door de afdeling, bevoegd voor het toezicht op de volksgezondheid, in de inrichting aanwezig is.
```

### flemish-vlarem-ii-1995 p-375bf48a47d8423da93e5437 (cited by lk-8f7ddf83-e67c-4cd9-97b1-3eb0c50a5367)

```text
ART 5.32.8.2.1.2. (vanaf 2019-10-01)
Het bad
```

### flemish-vlarem-ii-1995 p-1ca963a84c7bc9fb9dbc9d02 (cited by lk-8f7ddf83-e67c-4cd9-97b1-3eb0c50a5367)

```text
§ 1. De wanden zijn vanaf 1,35 meter diep voorzien van een grijprand of touw. Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-ff1b6d6de8f38aedbeed046c (context by lk-8f7ddf83-e67c-4cd9-97b1-3eb0c50a5367)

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

### flemish-vlarem-ii-1995 p-f325ab9a0420e92926d68045 (cited by lk-8f7ddf83-e67c-4cd9-97b1-3eb0c50a5367)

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

### flemish-vlarem-ii-1995 p-dda17933196615c0874f8859 (context by lk-8f7ddf83-e67c-4cd9-97b1-3eb0c50a5367)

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

### flemish-vlarem-ii-1995 p-7c7852cc8c59ebee2e49227c (context by lk-8f7ddf83-e67c-4cd9-97b1-3eb0c50a5367)

```text
§ 3. De diepte van het bad voldoet aan de volgende voorwaarden:
1° de diepte van het water wordt op regelmatige afstanden aangeduid. Elke plotse verandering van diepte wordt op een opvallende wijze zichtbaar gemaakt. Bij therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt deze bepaling vanaf 1 oktober 2022;
2° de diepte in het therapiebad is maximaal 1,5 meter.
```

### flemish-vlarem-ii-1995 p-a0ab3a78ce993e442259a040 (cited by lk-8f7ddf83-e67c-4cd9-97b1-3eb0c50a5367)

```text
§ 4. De aan- en afvoer van het water zijn zodanig uitgevoerd dat in het bad geen dode hoeken met stagnerend water aanwezig zijn.
Het badwater wordt voor ten minste 30% gerecycleerd via de bovenafvoer.
Het diepste punt van de badbodem is voorzien van een afvoer om het bad volledig te ledigen. In baden van inrichtingen die voor 1 juli 2014 vergund of geakteerd zijn, mag het restwater ook verwijderd worden met een pomp of een alternatief systeem.
```

### flemish-vlarem-ii-1995 p-7abf0e23b10167dd5dc7bc9d (context by lk-8f7ddf83-e67c-4cd9-97b1-3eb0c50a5367)

```text
ART 5.32.8.2.1.3. (vanaf 2019-10-01)
Kaden en vloeren
```

### flemish-vlarem-ii-1995 p-3bb42b0e213471dd661c5486 (context by lk-8f7ddf83-e67c-4cd9-97b1-3eb0c50a5367)

```text
§ 2. De bodem van het bad is in zijn ondiepe gedeelte ten minste tot op een diepte van 1,35 meter slipwerend.
```

### flemish-vlarem-ii-1995 p-b1247c6feb969ab80e2f4e4b (context by lk-8f7ddf83-e67c-4cd9-97b1-3eb0c50a5367)

```text
§3. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, van toepassing op de inrichtingen, vermeld in paragraaf 1.
De exploitant treft de nodige maatregelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken en vermeldt die in een register of, in voorkomend geval, in een project-MER. Ook de controle en de wijze van de controle op de maatregelen worden in het register, in voorkomend geval in het project-MER, vermeld. Naargelang van de omstandigheden en de technologisch verantwoorde mogelijkheden volgens de huidige stand van de techniek wordt daarbij gebruikgemaakt van de oordeelkundige schikking van de geluidsbronnen, geluidsarme installaties, geluidsisolatie of -absorptie of -afscherming.
In afwijking van het eerste lid, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, niet van toepassing op de inrichtingen bedoeld in punt 1° van subrubriek 32.9 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-324cd789d45b6f698ef64d1a (cited by lk-8f7ddf83-e67c-4cd9-97b1-3eb0c50a5367)

```text
ART. 5.32.8.1.1. (vanaf 2024-03-09)
Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld. De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën.
Specifiek voor open zwemgelegenheden en zones voor waterrecreatie zijn, wat deze subafdeling betreft, alleen artikel 5.32.8.1.1 en artikel 5.32.8.1.10, §1 en §4, van toepassing.
Specifiek voor vrije zwemzones is, wat deze subafdeling betreft, alleen dit artikel van toepassing.
```

### flemish-vlarem-ii-1995 p-a524a4fb5ada49b4727ecf03 (context by lk-8f7ddf83-e67c-4cd9-97b1-3eb0c50a5367)

```text
ART 5.32.8.4.1.5. (vanaf 2024-03-09)
Als er stortbaden aanwezig zijn, zijn die voorzien van water met aangepaste temperatuur, dat afkomstig is van een warmwaterinstallatie met water van ten minste 60°C. Het mengventiel is in de onmiddellijke nabijheid van het stortbad geplaatst.
```

### flemish-vlarem-ii-1995 p-c5f4b7eabea63239b772b123 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
§ 2. Het werkplan dient de goedkeuring van de toezichthoudende overheid te dragen. Het goedgekeurde werkplan wordt opgevolgd door de toezichthouder.
```

### flemish-vlarem-ii-1995 p-2b6f00368beb26670be05275 (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
ART. 6.5.2.1. (vanaf 2013-09-20)
Onverminderd de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in bovengronds geplaatste houders toegelaten in :
1° houders uit metaal;
2° houders uit gewapend thermohardende kunststoffen;
3° houders uit roestvrij staal;
4° prefabconstructies bestaande uit een prefab betonnen cilindrische houder waarin een metalen houder is geplaatst;
5° houders uit kunststoffen andere dan gewapende thermohardende kunststoffen, op voorwaarde dat zij na de plaatsing en voor het in gebruik nemen ervan een drukproef hebben doorstaan gedurende ten minste één uur bij een overdruk of een onderdruk van 30 kPa.
6° opslagsystemen die naar voorkoming van bodem- en/of grondwaterverontreiniging toe dezelfde waarborgen bieden als voormelde houders; deze opslagsystemen moeten worden aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder.
BIJLAGE 5.51.5. (vanaf 2013-09-20)
[Deel 1
Vereiste informatie om de minister bevoegd voor de civiele bescherming, toe te laten rampenplannen op te stellen voor buiten de inrichting:
1° de bronnen van gevaar en de omstandigheden waarin ongevallen zich zouden kunnen voordoen;
2° de toegepaste voorzorgsmaatregelen, bijvoorbeeld de veiligheidsuitrustingen, de alarmsystemen, de methoden en procedures van inperking en de beschikbare middelen;
3° de naam en functie van de personen, bevoegd voor het opstarten van de urgente maatregelen, en van de personen die de toelating hebben om de maatregelen die genomen zijn voor buiten de inrichting te leiden en te coördineren;
4° de getroffen schikkingen om snel op de hoogte gebracht te worden van eventuele incidenten en van de alarmprocedures en oproepen van de hulpdiensten;
5° de getroffen schikkingen voor specifieke informatie aan het publiek aangaande het ongeval en de te volgen handelswijze.
Deel 2
Informatie die bij een ongeval verstrekt moet worden aan de bevoegde overheid, de toezichthouder en aan de technisch deskundige.
A Informatie die bij een ongeval onmiddellijk verstrekt moet worden
1 Algemene gegevens
```

### flemish-vlarem-ii-1995 p-de8440efc0ed7a8a85333b39 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
1° datum en uur van het ongeval
2° adres van de inrichting waar het ongeval plaatsvond
3° referentie van het gebouw of de gebouwen en lokalen die getroffen zijn door het ongeval (een plan toevoegen);
4° naam, adres, telefoon van de gebruiker
5° voornaamste activiteit van de inrichting
6° biologische risicoklasse van het (de) micro-organisme(n) of organisme(n), betrokken bij het ongeval, overeenkomstig bijlage 5.51.3.
2 Aard van het ongeval
1° brand
2° ontploffing
3° defecte uitrusting (menselijke/mechanische oorzaak: breuk, lek, enz.)
4° andere (te specificeren).
3 Micro-organismen of organismen die verspreid werden bij het ongeval
1° identiteit van de micro-organismen of organismen die verspreid werden bij het ongeval
2° hoeveelheid micro-organismen of organismen die verspreid werden bij het ongeval
3° vorm(en) en/of concentratie(s) van de micro-organismen of organismen die verspreid werden bij het ongeval
4 Beschrijving van de omstandigheden van het ongeval
5 Was er een rampenplan opgesteld?
Ja neen
Indien ja, door wie?
6 reeds genomen noodmaatregelen
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b, lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b, lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b, lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3
17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*
17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
17.3.2.1.2. | 1° | 100 kg tot en met 10 ton | | | | | 3
17.3.2.1.2. | 2° | meer dan 10 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.2.1.2. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
17.3.2.2. | 1° | | | | 50 kg tot en met 2 ton | | 3
17.3.2.2. | 2° | a) | | | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | | 2 | | | | A
17.3.2.2. | | b) | | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | | c) | | | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | 3° | a) | | | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | | 1 | | B | M2 | B
17.3.2.2. | | b) | | | meer dan 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.2. | | c) | | | meer dan 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.3. | overige brandgevaarlijke vloeistoffen en vaste stoffen, niet vermeld in rubriek 17.3.2.1 en 17.3.2.2, met een gezamenlijke opslagcapaciteit van:
17.3.2.3. | 1° | a) | | | 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied | | 3
17.3.2.3. | | b) | | | 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
17.3.2.3. | 2° | a) | | | meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | 2 | | | | A*
17.3.2.3. | | b) | | | meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A*
```

### flemish-water-catchment-activities-decree-1985 p-cffc124eaa6637b16eef6c5a (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
[In de beschermingszones type II zijn de volgende handelingen verboden:
1° het direct lozen van stoffen van lijst I of II;
2° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:
- bedoelde stoffen slechts in zulk een geringe hoeveelheid en concentratie de stoffen van lijst I of II bevatten, dat elk gevaar voor een verontreiniging van het ontvangende grondwater nu of in de toekomst is uitgesloten. De Vlaamse regering kan voor elke stof van lijst I of II deze hoeveelheid en concentratie vaststellen;
- bedoelde stoffen nodig zijn voor de produktie van drinkwater;
- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;
- bedoelde stoffen nodig zijn voor een normale bemesting van landbouwgronden, voor zover de bemesting gebeurt overeenstemming de bepalingen van het decreet van 23 januari 1991 inzake de bescherming van het leefmilieu tegen de verontreiniging door meststoffen en zijn uitvoeringsbesluiten;
3° het besproeien en bevloeien met afvalwaters;
4° het inrichten van stortplaatsen;
5° het oprichten van begraafplaatsen;
6° het installeren van rioolwaterzuiveringsinstallaties of installaties voor verwerking van afval;
7° boringen, ontgrondingen, graafwerken van meer dan 2,50 m onder het maaiveld, uitgezonderd peilputten;
8° de opslag van drijfmest in ondergrondse of bovengrondse opslagruimten;
9° het gebruik van sleuf- en grondsilo's;
10° het aanleggen van mestvaalten;
11° het aanleggen van leidingen met een minimumlengte van 100 m voor het transport van stoffen van de lijst I of II. (verv. B.V.R. 1 juni 1995, art. 7.1.2.1, I: 31 juli 1995) ]
```

### flemish-water-catchment-activities-decree-1985 p-91403191b54437be8b997a28 (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
[In de beschermingszones type III zijn de volgende handelingen verboden:
1° het inrichten van stortplaatsen;
2° het direct lozen van stoffen van lijst I of II;
3° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:
- bedoelde stoffen slechts in zulk een geringe hoeveelheid en concentratie de stoffen van lijst I of II bevatten, dat elk gevaar voor een verontreiniging van het ontvangende grondwater nu of in de toekomst is uitgesloten. De Vlaamse regering kan voor elk stof van lijst I of II deze hoeveelheid en concentratie vaststellen;
- bedoelde stoffen nodig zijn voor de produktie van drinkwater;
- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;
- bedoelde stoffen nodig zijn voor een normale bemesting van landbouwgronden, voor zover de bemesting gebeurt overeenstemming de bepalingen van het decreet van 23 januari 1991 inzake de bescherming van het leefmilieu tegen de verontreiniging door meststoffen en zijn uitvoeringsbesluiten. (verv. B.V.R. 1 juni 1995, art. 7.1.2.1, I: 31 juli 1995) ]
```

### flemish-water-catchment-activities-decree-1985 p-d55bf7c4a66ae024c0ecbe42 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
§ 5. De gegevens van het pesticidengebruik, vermeld in paragraaf 3, eerste lid, 1° en 2°, worden tot vijf jaar na gebruik bijgehouden door de gebruiker. DoorhetVlaamse Gewest, de Vlaamse Gemeenschap en alle diensten en agentschappen die er van afhangen, de provinciale overheden, de gemeenten, de autonome gemeentebedrijven en de polders en wateringen wordt gerapporteerd op de wijze, vermeld in artikel 8, § 1, van het besluit.
Met het oog op de opmaak van de indicatoren, vermeld in artikel 9, eerste lid, van het decreet, kunnen de door de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, gemachtigde personeelsleden van de afdeling, bevoegd voor grondwater, de volgende gegevens opvragen :
1° de plaats van het gebruik;
2° de productnaam;
3° het erkenningsnummer of het toelatingsnummer;
4° de hoeveelheid die gebruikt is in dat jaar.
```

### flemish-water-catchment-activities-decree-1985 p-d00e896e3ab464ce1ecc982d (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
LIJST 1. - FAMILIES EN GROEPEN VAN STOFFEN
Lijst I omvat de afzonderlijke stoffen van onderstaande families of groepen van stoffen.
1. Organische halogeenverbindingen en stoffen waaruit in water dergelijke verbindingen kunnen ontstaan.
2. Organische fosforverbindingen met uitzondering van pesticiden.
3. Organische tinverbindingen met uitzondering van pesticiden.
4. Stoffen die in of via het water een kankerverwekkende, mutagene of teratogene werking hebben.
5. Kwik en kwikverbindingen.
6. Cadmium en cadmiumverbindingen.
7. Minerale oliën en koolwaterstoffen.
8. Cyaniden.
LIJST II. - FAMILIES EN GROEPEN VAN STOFFEN
Lijst II omvat de afzonderlijke stoffen en kategoriëen van stoffen van de onderstaande families die schadelijk zijn voor het grondwater.
1. De volgende metalloïden en metalen alsmede verbindingen daarvan:
1. zink
11. tin
2. koper
12. borium
3. nikkel
13. beryllium
4. chroom
```

### flemish-water-catchment-activities-decree-1985 p-a9209bfe4a3b843a56a674a7 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
14. barium
5. lood
15. uranium
6. selenium
16. vanadium
7. arsenicum
17. kobalt
8. antimoon
18. thallium
9. molybdeen
19. tellurium
10. titaan
20. zilver
2. ...
3. Stoffen met een schadelijke werking op de smaak en/of geur van het grondwater alsmede verbindingen waaruit dergelijke stoffen in het water kunnen ontstaan en die het water ongeschikt voor menselijke consumptie kunnen maken.
4. Organische siliciumverbindingen die toxisch of persistent zijn en stoffen waaruit dergelijke verbindingen kunnen ontstaan, met uitzondering van die welke biologisch onschadelijk zijn of die in water snel worden omgezet in onschadelijke stoffen.
5. Anorganische fosforverbindingen en elementair fosfor.
6. Fluoriden, chloriden.
7. Ammoniak, nitrieten en nitraten.
```

### flemish-water-catchment-activities-decree-1985 p-5c83d20e92824fc138baf3ee (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
(ing. B.V.R. 20 december 1995, art. 1) ] [In bijlage II, gevoegd bij dit besluit worden de beschermingszones type III opgenoemd waar ontheffing gegeven wordt van de maximale hoeveelheid meststoffen die wordt toegelaten per ha en per jaar, bepaald in artikel 15, § 7 van het decreet tot het niveau bepaald in artikel 13bis en artikel 14 van het decreet. (verv. B.V.R. 31 maart 2000, art. 9, I: 1 januari 2000) ]
```

### flemish-water-catchment-activities-decree-1985 p-6dfefa481af95077a88b2796 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
Voor de toepassing van onderhavig besluit wordt verstaan onder:
1° "handelingen": alle zaken bedoeld in artikel 3, § 1, 3°, a en b van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer;
2° "stoffen van lijst I of II": produkten of stoffen, die stoffen bevatten, behorend tot de families en groepen van stoffen, opgenomen in de lijsten I of II, gevoegd in bijlage bij dit besluit;
3° "waterwingebieden en beschermingszones type I, II of III", de respectievelijke waterwingebieden en beschermingszones afgebakend overeenkomstig het besluit van de Vlaamse regering van 27 maart 1985, houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones;
4° decreet : decreet van 8 februari 2013 houdende duurzaam gebruik van pesticiden in het Vlaamse Gewest.
```

### flemish-water-catchment-activities-decree-1985 p-dc8f97b9824d5261ebc0ba88 (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
In de waterwingebieden en beschermingszones type I zijn uitsluitend volgende handelingen toegelaten:
1° de handelingen die noodzakelijk zijn voor de produktie van drinkwater;
2° de handelingen die de bescherming van het grondwater tot doel hebben;
3° de handelingen die de kwaliteit van het grondwater niet kunnen verontreinigen op voorwaarde dat:
a) de betrokken drinkwatermaatschappij een gunstig advies verleent;
b) het geen behandeling betreft, verboden overeenkomstig artikel 3 en artikel 5.
```

### flemish-water-catchment-activities-decree-1985 p-2c23db7b867ae67cb3117ef2 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
§ 1. In dit artikel wordt verstaan onder :
1° afdeling, bevoegd voor grondwater: afdeling van de Vlaamse Milieumaatschappij die bevoegd is voor het operationele waterbeheer;
2° besluit : besluit van de Vlaamse Regering van 15 maart 2013 houdende nadere regels inzake duurzaam gebruik van pesticiden in het Vlaamse Gewest voor niet-land- en tuinbouwactiviteiten en de opmaak van het Vlaams Actieplan Duurzaam Pesticidengebruik.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b, lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b, lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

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

### flemish-vlarem-ii-1995 p-febb129f11bede889110a7f2 (context by lk-911b8950-ec86-4a6e-87b7-38646efaaec6)

```text
c) | in een agrarisch gebied :
1° met plaatsen voor 50 tot en met 400 gespeende dieren | 2
2° met plaatsen voor meer dan 400 gespeende dieren | 1 | | N
9.7. | Kleine zoogdieren Inrichtingen waarin konijnen, knaagdieren, katten, en dergelijke, andere dan deze ingedeeld in rubriek 9.1, 9.8 en 9.9, gefokt of gehouden worden: met inbegrip van: - de installatie(s) voor de bewerking of verwerking van dierlijke mest afkomstig van de op die plaats geproduceerde dierlijke mest, zonder bijmenging van afval - de installatie(s) voor de compostering van dierlijke mest afkomstig van de op die plaats geproduceerde dierlijke mest met groenafval afkomstig van de eigen inrichting en de bij de inrichting horende gronden.
a) | in een gebied ander dan woongebieden met landelijk karakter en agrarische gebieden:
1° | met plaatsen voor 20 tot en met 50 gespeende dieren, met uitzondering van konijnen | 3
2° | met plaatsen voor meer dan 50 tot en met 10.000 gespeende dieren | 2
3° | met plaatsen voor meer dan 10.000 gespeende dieren | 1 | | N
b) | in een woongebied met landelijk karakter:
1° | met plaatsen voor 20 tot en met 100 gespeende dieren, met uitzondering van konijnen | 3
2° | met plaatsen voor meer dan 100 tot en met 10.000 gespeende dieren | 2
3° | met plaatsen voor meer dan 10.000 gespeende dieren | 1 | | N
c) | in een agrarisch gebied:
1° | met plaatsen voor 20 tot en met 150 gespeende dieren, met uitzondering van konijnen | 3
2° | met plaatsen voor meer dan 150 tot en met 10.000 gespeende dieren | 2
3° | met plaatsen voor meer dan 10.000 gespeende dieren | 1 | | N
9.8. | Inrichtingen waarin pelsdieren worden gehouden, andere dan deze vermeld in rubriek 9.1 en 9.7 (vossen, marterachtigen, beverachtigen, chinchilla's en dergelijke): met inbegrip van: - de inrichtingen voor de bewerking of verwerking van dierlijke mest, afkomstig van de op die plaats geproduceerde dierlijke mest, zonder bijmenging van afval - de inrichtingen voor de compostering van dierlijke mest, afkomstig van de op die plaats geproduceerde dierlijke mest, met groenafval, afkomstig van de eigen inrichting en van de gronden die bij de inrichting horen
a) | 20 tot en met 300 dieren | 3
b) | meer dan 300 tot en met 5.000 dieren | 2 | | N
c) | meer dan 5000 dieren | 1 | | N
```

### flemish-vlarem-ii-1995 p-d5c6d60db8ebe82314cea22c (cited by lk-911b8950-ec86-4a6e-87b7-38646efaaec6)

```text
9.9. | honden: inrichtingen waarin honden worden gehouden, inrichtingen voor het africhten van honden, hondenkennels en dergelijke:
1° | 5 tot en met 10 volwassen dieren | 3
2° | meer dan 10 volwassen dieren | 2 | | N
Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)
10. | Dranken
10.1. | mouterijen, bierbrouwerijen, alsook inrichtingen voor het bereiden van spuitwaters, frisdranken, alcoholische dranken of likeuren, cider, vruchtenwijn, schuimwijn, enzovoort, alsook drankconditioneringsbedrijven en bottelarijen, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
10.2. | spiritus- en gistfabrieken, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1 000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
10.3. | [...]
```

### flemish-vlarem-ii-1995 p-3907a264618b643191ed40f2 (context by lk-911b8950-ec86-4a6e-87b7-38646efaaec6)

```text
11. | Drukkerijen en grafische industrie: (drukken op papier, weefsel, metaal, kunststoffen enzovoort, fotografische bewerkingen, boekbinden):
11.1. | inrichtingen voor het drukken in de ruimste zin, inzonderheid hoogdruk, vlakdruk, diepdruk, flexodruk, zeefdruk, uitvlokken, fotokopie, microfilm, planafdruk, aanmaken van gedrukte schakelingen, elektronische druk, op papier, metaal, glas (behalve de versiering van hol glas), plastic, weefsel en alle andere metalen. opmerking Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt. Met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | A
Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt.
11.2. | zetten, voorbereidingen en afwerkingen van de grafische industrie zoals het grafisch ontwerpen, het zetten en opmaken, de fotoreprografie, de clicherie, het graveren van platen en stempels, het binden, het afwerken en de veredeling, met inbegrip van labo's voor foto-ontwikkeling: met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N | | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N | | A
11.3. | reproductie en duplicering van audiovisuele communicatie met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
```

### flemish-vlarem-ii-1995 p-66cdd80be9a58f8f4dc226cf (context by lk-911b8950-ec86-4a6e-87b7-38646efaaec6)

```text
12.3 | | ...
12.4. | inrichtingen voor het vervaardigen van elektrische en elektronische toestellen, gedrukte schakelingen, chips, zonnecellen en geleiders met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | A
12.5. | | | Shuntreactoren | 2
12.6 | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 2
2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | | B | M2 | O
3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | M,X | A | M1 | O,S
13. | Farmaceutische stoffen
13.1. | inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen | 1 | M | A | M2 | A
13.2. | inrichtingen voor het conditioneren en het verpakken van farmaceutische stoffen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2
```

### flemish-vlarem-ii-1995 p-e1a937e271eb4082f070f297 (cited by lk-911b8950-ec86-4a6e-87b7-38646efaaec6)

```text
13.3. | opslagplaatsen voor farmaceutische stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 10 ton | 2 | T
14. | Fotografische producten (lichtgevoelige films, platen papier enzovoort) inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | B
15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg.
15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:
1° | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 3
2° | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 2
15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | 3 | | | | A
15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:
1° | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
2° | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | 2 | | | | A
15.4. | niet-huishoudelijke inrichtingen voor het wassen van motorvoertuigen en hun aanhangwagens:
1° | volledig gelegen in een industriegebied | 3
2° | volledig of gedeeltelijk gelegen in een ander gebied dan het industriegebied, vermeld in 1°, waarin:
a) | minder dan 10 motorvoertuigen en hun aanhangwagens per dag worden gewassen | 3
```

### flemish-vlarem-ii-1995 p-afccabccf53dbfaff318e710 (context by lk-911b8950-ec86-4a6e-87b7-38646efaaec6)

```text
b) | 10 en meer motorvoertuigen en hun aanhangwagens per dag worden gewassen | 2
15.5. | ...
15.6. | Het al dan niet overdekt stallen van geaccidenteerde voertuigen of van voertuigwrakken waarvan de opslag niet is ingedeeld in de rubriek 2.2.2, d), van:
1° | maximaal 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 3 | | | | A
2° | meer dan 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 2 | | | | B
| Opmerking: Indien meer dan 15 ton voertuigwrakken gestald worden, wordt dit ingedeeld onder rubriek 2.2.2, d).
Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
1° gasraffinaderijen | 1 | M,X | A | M1 | O,S
2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
3
2
1 | | B | M2
1 | M,X | A | M1 | O,S
3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
3
2
1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | 1 | | A | P
```

### flemish-vlarem-ii-1995 p-4104a89df2d3248d5a143b8f (context by lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-841cbaf349996066f6f0d3a1 (cited by lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
ART. 5.6.1.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d6ab3ac438921bd6c2a9942f (context by lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
§1. Als lekken worden vastgesteld, treft de exploitant alle nodige maatregelen om explosiegevaar te voorkomen en verdere bodem- en grondwaterverontreiniging zoveel mogelijk te beperken.
```

### flemish-vlarem-ii-1995 p-90ed657e14799e3bee4d4026 (cited by lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8, lk-99acffb3-913e-42cd-bee0-212808c9c818)

```text
§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-b44353b65dbb1b6a364c55e3 (cited by lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8, lk-99acffb3-913e-42cd-bee0-212808c9c818)

```text
ART. 5.17.4.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-66a7852019cb9842bb5a814a (context by lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
§1. Als lekken worden vastgesteld, treft de exploitant alle nodige maatregelen om explosiegevaar te voorkomen en verdere bodem- en grondwaterverontreiniging zoveel mogelijk te beperken.
```

### flemish-vlarem-ii-1995 p-e945e4d3081aa222e4ec1c06 (context by lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving, als vermeld in artikel 5.6.1.2.8, heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-3d65297ed886fe814c21c2b9 (cited by lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. Hierbij worden de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-1e7231f6be7d459387cb735e (context by lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
ART. 5.6.1.3.1. (vanaf 2025-01-01)
De houders worden in of boven een inkuiping geplaatst teneinde brandverspreiding, bodem- of grondwaterverontreiniging te voorkomen. Gelijkwaardige opvangsystemen kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit worden toegelaten.
Voor dubbelwandige houders, uitgerust met een permanent lekdetectiesysteem geldt deze verplichting niet. Het voormelde lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-dd4d491f365dbc468e47c5f7 (context by lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving zoals vermeld in artikel 5.17.4.2.8 heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-31b3bc72f222f22882ba606f (cited by lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt, binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-f8d0bf10539dc2ec82eda533 (context by lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
ART. 5.17.4.3.1. (vanaf 2025-01-01)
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

### flemish-vlarem-ii-1995 p-48ead7d927e1c88ddc1ddafc (context by lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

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

### flemish-vlarem-ii-1995 p-fc6d92a2ddc00c23bc8ea71d (context by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
§ 2. De exploitant kan te allen tijde aan de toezichthouders aantonen dat hij de nodige maatregelen heeft voorzien.
```

### flemish-vlarem-ii-1995 p-de097f91043df45d9feee1bd (cited by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
ART. 4.1.12.3. (vanaf 2013-09-20)
Met behoud van de toepassing van artikel 4.1.12.2, § 2, verstrekt de exploitant bij een voorval zo spoedig mogelijk de volgende informatie aan de afdeling, bevoegd voor milieuhandhaving :
1° algemene gegevens over de exploitant;
2° tijdstip, aard, omstandigheden en oorzaken van het voorval;
3° betrokken producten;
4° beschikbare gegevens aan de hand waarvan de gevolgen van het voorval voor mens en milieu kunnen worden beoordeeld;
5° de getroffen maatregelen om het voorval te bedwingen en te beheersen.
De exploitant gebruikt daarvoor het formulier, vermeld in bijlage 4.1.12, of een andere informatiedrager die dezelfde informatie bevat.
Als uit nader onderzoek nieuwe gegevens naar voren komen die de verstrekte informatie of de daaruit getrokken conclusies wijzigen, werkt de exploitant die informatie bij en bezorgt hij ze aan de afdeling, bevoegd voor milieuhandhaving.
```

### flemish-vlarem-ii-1995 p-6937b77f7161c1fc4e674c44 (context by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
ART. 4.1.12.4. (vanaf 2013-09-20)
Na een voorval treft de exploitant, afhankelijk van de gevolgen die hetzij onmiddellijk hetzij na verloop van tijd kunnen optreden en overeenkomstig de toepasselijke reglementering, de nodige maatregelen voor de schoonmaak en voor het herstel van het leefmilieu.
De exploitant informeert de afdeling, bevoegd voor milieuhandhaving over de geplande maatregelen en brengt de afdeling op de hoogte van de uitvoering daarvan.
```

### flemish-vlarem-ii-1995 p-0d360aef8d6f876b6acc606e (context by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
§ 1. Bij een voorval of bij onmiddellijke dreiging daarvan neemt de exploitant onmiddellijk de nodige maatregelen om het voorval te bedwingen en te beheersen, om zo de gevolgen voor de mens en het milieu tot een minimum te beperken, en om verdere mogelijke voorvallen te voorkomen.
```

### flemish-vlarem-ii-1995 p-74f921c8b9790b0ffe307425 (cited by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
§ 2. De exploitant doet in het geval van een inrichting die onder het toepassingsgebied valt van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies, onmiddellijk, en in het ander geval, zo spoedig mogelijk, en met gebruikmaking van de meest passende middelen, melding van het voorval en van de genomen en geplande maatregelen bij de afdeling, bevoegd voor milieuhandhaving.
```

### flemish-vlarem-ii-1995 p-46bc517d024009b6d26da1ee (context by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
§ 3. In geval van een voorval, waarschuwt de exploitant onverwijld derden die gevolgen kunnen ondervinden van de emissie, met opgave van de maatregelen die ze kunnen treffen om het gevaar af te wenden of te beperken.
Het eerste lid is niet van toepassing als de voorschriften, vastgesteld door de federale overheid in het kader van de civiele bescherming, van toepassing zijn.
Als door het voorval de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron, nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de menselijke gezondheid en het milieu af te wenden of te herstellen.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7cecbd5679aef46285dea741 (context by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
1° aquacultuur : de kweek of teelt van aquatische organismen, waarbij technieken worden gebruikt om de aangroei van de betrokken organismen te verhogen tot boven de natuurlijke capaciteiten van het milieu. De organismen blijven in de hele fase van de kweek of de teelt, tot en met de oogst, eigendom van een natuurlijke persoon of rechtspersoon;
2° gesloten aquacultuurvoorziening : een op het land gelegen voorziening waar :
a) aquacultuur wordt bedreven in een aquatisch systeem met waterrecirculatie;
b) de lozingen pas na zeving en filtering of percolatie en behandeling in contact komen met open water om te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en dat gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen;
c) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van factoren zoals roofdieren en overstroming worden voorkomen; zo moet de voorziening zich overeenkomstig een adequate beoordeling door de bevoegde autoriteiten op een veilige afstand van open water bevinden;
d) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van diefstal en vandalisme binnen de grenzen van de redelijkheid worden voorkomen;
e) de adequate verwijdering van dode organismen wordt gegarandeerd;
3° open aquacultuurvoorziening : een voorziening waar aquacultuur wordt bedreven in een aquatisch systeem dat niet van het natuurlijke watermilieu is gescheiden door barrières die de ontsnapping voorkomen van gekweekte exemplaren die kans maken op overleving en reproductie of van biologisch materiaal dat kans maakt op overleving en reproductie;
4° verordening aquacultuur : verordening nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur.
DEFINITIES BEDRIJFSINTERNE MILIEUZORG
(afdeling 4.1.9 van hoofdstuk 4.1.)
- "milieuprogramma": een beschrijving van de specifieke doelstellingen en activiteiten van een bedrijf met het oog op de verbetering van de milieubescherming op een bepaalde locatie, met inbegrip van een beschrijving van de maatregelen die zijn genomen of die worden overwogen om die doelstellingen te verwezenlijken en in voorkomend geval de voor de uitvoering van die maatregelen vastgestelde streefdata te bereiken;
- "locatie": elk terrein waarop industriële activiteiten onder controle van een bedrijf op een gegeven plaats worden uitgevoerd met inbegrip van de daarmee gepaard gaande of daarbij behorende opslag van grondstoffen, van bij-, tussen- en eindproducten en van afval en met inbegrip van de al dan niet vaste infrastructuur en uitrusting die met deze activiteiten gemoeid zijn;
- "bevoegde instantie": het Departement Omgeving;
- “EMAS-verordening van 25 november 2009”: verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van de Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie;
DEFINITIES BESTE BESCHIKBARE TECHNIEKEN
1° BBT-conclusies: een document dat bestaat uit de delen van een BREF met de conclusies over BBT en technieken in opkomst, de beschrijving ervan, gegevens ter beoordeling van de toepasselijkheid ervan, de emissieniveaus en milieuprestatieniveaus die met die technieken geassocieerd worden, de inhoud van een milieubeheersysteem met inbegrip van benchmarks, de daarmee verbonden monitoring, de daarmee verbonden verbruiksniveaus en, in voorkomend geval, de toepasselijke terreinsaneringsmaatregelen;
2° BBT-referentiedocument, afgekort BREF : een document dat het resultaat is van de overeenkomstig artikel 13 van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) georganiseerde uitwisseling van informatie, dat opgesteld is voor welomschreven activiteiten en dat met name een beschrijving geeft van toegepaste technieken, huidige emissies en consumptieniveaus, technieken die in overweging worden genomen voor de bepaling van BBT, alsook BBT-conclusies en eventuele technieken in opkomst, met bijzondere aandacht voor de criteria, vermeld in bijlage 3.3 bij dit besluit;
3° beste beschikbare technieken, afgekort BBT : het meest doeltreffende en geavanceerde ontwikkelingsstadium van de activiteiten en exploitatiemethoden, waarbij de praktische bruikbaarheid van speciale technieken om in beginsel het uitgangspunt voor de emissiegrenswaarden en andere vergunningsvoorwaarden te vormen, is aangetoond, met het doel emissies en effecten op het milieu in zijn geheel te voorkomen, of als dat niet mogelijk blijkt, algemeen te beperken;
a) technieken : zowel de toegepaste technieken als de wijze waarop de installatie wordt ontworpen, gebouwd, onderhouden, geëxploiteerd en ontmanteld;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-97ad954ef01bfd461d07cb05 (cited by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
b) beschikbare : op zodanige schaal ontwikkeld dat de betrokken technieken, kosten en baten die in aanmerking worden genomen, economisch en technisch haalbaar in de industriële context kunnen worden toegepast, mits ze voor de exploitant onder redelijke voorwaarden toegankelijk zijn;
c) beste : het meest doeltreffend om een hoog algemeen niveau van bescherming van het milieu in zijn geheel te bereiken, waaronder de menselijke gezondheid en klimaatbescherming;
4° met BBT geassocieerde emissieniveaus, afgekort BBT-GEN : de bandbreedte van emissieniveaus, verkregen in normale bedrijfsomstandigheden met gebruikmaking van een beste beschikbare techniek of een combinatie van BBT als omschreven in de BBT-conclusies, uitgedrukt als een gemiddelde over een bepaalde periode, in specifieke referentieomstandigheden;
5° techniek in opkomst : een nieuwe techniek voor een industriële activiteit die, als ze commercieel wordt ontwikkeld, hetzij een hoger algemeen beschermingsniveau voor de menselijke gezondheid en het milieu, hetzij ten minste hetzelfde beschermingsniveau voor de menselijke gezondheid en het milieu en grotere kostenbesparingen kan opleveren dan de bestaande BBT;
6° milieuprestaties: de prestaties met betrekking tot verbruiksniveaus, hulpbronnenefficiëntie ten aanzien van materialen, water en energiebronnen, het hergebruik van materialen en water, en tot afvalproductie;
7° met BBT geassocieerde milieuprestatieniveaus, afgekort BBT-GMPN: de bandbreedte van milieuprestatieniveaus die onder normale bedrijfsomstandigheden worden verkregen door gebruik te maken van een BBT of een combinatie van BBT’s, zoals beschreven in de BBT-conclusies;
8° benchmark: de indicatieve bandbreedte van de BBT-GMPN, die als referentie wordt gebruikt in het milieubeheersysteem;
9° emissieniveaus die met technieken in opkomst geassocieerd worden: het bereik van emissieniveaus die verkregen worden onder normale bedrijfsomstandigheden door gebruik te maken van een techniek in opkomst of een combinatie van dergelijke technieken, zoals beschreven in de BBT-conclusies, uitgedrukt als een gemiddelde over een bepaalde periode, onder specifieke referentieomstandigheden;
10° met technieken in opkomst geassocieerde milieuprestatieniveaus: de bandbreedte van milieuprestatieniveaus die onder normale bedrijfsomstandigheden worden verkregen door gebruik te maken van een techniek in opkomst of een combinatie van dergelijke technieken, zoals beschreven in de BBT-conclusies;
11° milieuprestatiegrenswaarde: een prestatiewaarde die in een vergunning opgenomen is, uitgedrukt voor specifieke voorwaarden die gerelateerd zijn aan bepaalde specifieke parameters;
12° ingrijpende industriële transformatie: de toepassing door industriële exploitanten van technieken in opkomst of de BBT die een ingrijpende wijziging in het ontwerp of de technologie van een installatie of een deel daarvan met zich meebrengt of de vervanging van een bestaande installatie door een nieuwe installatie, die een substantiële vermindering van broeikasgasemissies mogelijk maakt die strookt met de doelstelling van klimaatneutraliteit en bijkomende voordelen voor het milieu optimaliseert, ten minste tot het niveau dat kan worden bereikt met de technieken die in de toepasselijke BBT-conclusies vastgesteld zijn, rekening houdend met de effecten op andere milieucompartimenten.
DEFINITIES RISICOBEHEERSING (afdeling 4.1.12)
- « voorval » : gebeurtenis zoals brand, explosie of accidentele emissie, die wordt veroorzaakt door ongecontroleerde ontwikkelingen tijdens de exploitatie van een inrichting, die hetzij onmiddellijk, hetzij na verloop van tijd gevolgen kan hebben voor de mens of voor het leefmilieu;
- « gevolg » : verontreiniging of aantasting van de gezondheid van de mens.
DEFINITIES AFVALSTOFFENVERWERKING (Hoofdstuk 5.2.)
ALGEMEEN
- "werkplan": het geheel van plannen, maatregelen en richtlijnen noodzakelijk voor de organisatie van de uitbating;
- "register": boek met genummerde bladzijden of de dagelijkse uitprint van een genformatiseerd systeem met de gegevens die de exploitant moet noteren overeenkomstig de bepalingen van dit reglement;
- "zwerfvuil": vaste afvalstoffen die ingevolge het verwaaien of een andere ongewilde verspreiding worden aangetroffen op een niet daarvoor bestemde, willekeurige plaats;
- "inerte afvalstoffen": afvalstoffen die geen significante fysische, chemische of biologische veranderingen ondergaan. Inerte afvalstoffen lossen niet op, verbranden niet en vertonen ook geen andere fysische of chemische reacties, worden niet biologisch afgebroken en hebben geen zodanige negatieve effecten op andere stoffen waarmee zij in contact komen dat milieuverontreiniging of schade aan de volksgezondheid dreigt te ontstaan. De totale uitloogbaarheid en het gehalte aan verontreinigende componenten van de afvalstoffen, en de ecotoxiciteit van het percolaat mogen niet significant zijn en met name de kwaliteit van het oppervlaktewater en/of grondwater niet in gevaar brengen;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-159c6f8b2c506a1ff14ea4d7 (context by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
- "stortplaatsgas": alle gassen die door de gestorte afvalstoffen worden gevormd;
- "eluaat": de oplossing die wordt verkregen door een doorsijpelingstest in het laboratorium;
- "afvalstoffen" : de afvalstoffen, vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en de uitvoeringsbesluiten ervan. De definities, vermeld in het voormelde decreet en de uitvoeringsbesluiten ervan, gelden ook voor de toepassing van dit besluit;
- "collectief begraven van krengen van gezelschapsdieren" : alle andere begravingen van krengen van gezelschapsdieren dan de individuele begraving in de eigen tuin door de eigenaar van het kreng;
- "dierenbegraafplaats" : een plaats waar collectief krengen van gezelschapsdieren worden begraven;
- "ondergrondse opslag van afvalstoffen" : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;
- voertuigwrak: elk motorvoertuig dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
- geaccidenteerd motorvoertuig: elk motorvoertuig dat ten gevolge van een ongeval ernstige schade vertoont waardoor er een risico bestaat dat vloeistoffen lekken;
- afgedankt voertuig: elk voertuig als vermeld in artikel 1.2.1, § 3, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en elk voertuig als vermeld in artikel 5.2.4.2 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA);
- recyclagepark: historisch gekend als containerpark. Een inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
- minirecyclagepark: een vast recyclagepark waar kleine hoeveelheden huishoudelijke afvalstoffen of met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen aangebracht, ingezameld en opgeslagen worden;
VERBRANDINGSINRICHTINGEN VOOR AFVALSTOFFEN
- "as": de as van de verbranding van afvalstoffen, o.m. opgevangen als bodemas, roosteras, met uitzondering van vliegas;
- "vliegas": de fijne as van de verbranding van de afvalstoffen die wordt opgevangen bij de ontstoffing of een andere be-handeling van de afgassen.
VERBRANDINGS- EN MEEVERBRANDINGSINSTALLATIES VOOR AFVALSTOFFEN
- verbrandingsinstallatie: een vaste of mobiele technische eenheid of inrichting die specifiek bestemd is voor de thermische behandeling van afval, al dan niet met terugwinning van de geproduceerde verbrandingswarmte. Dit bevat onder meer de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces, voorzover de producten van de behandeling vervolgens worden verbrand.
- meeverbrandingsinstallatie: een vaste of mobiele installatie die in hoofdzaak bestemd is voor de opwekking van energie of de fabricage van materiële producten waarin afval als normale of aanvullende brandstof wordt gebruikt, of waarin afval thermisch wordt behandeld voor verwijdering door de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces voor zover de producten van de behandeling vervolgens worden verbrand .
- experimentele verbrandings- of meeverbrandingsinstallatie: een installatie die voor onderzoek, ontwikkeling en beproeving ter verbetering van het verbrandings- of meeverbrandingsproces van afvalstoffen wordt gebruikt. Het kan zowel een installatie betreffen die uitsluitend geëxploiteerd wordt voor experimenten, als een bestaande verbrandings- of meeverbrandingsinstallatie die gebruikt wordt voor één of meer experimenten;
- bestaande verbrandings-of meeverbrandingsinstallatie: een verbrandings- of meeverbrandingsinstallatie die vóór 28 december 2002 over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt en vóór 28 december 2002 in werking werd gesteld voor de verbranding of meeverbranding van afvalstoffen;
- nieuwe verbrandings- of meeverbrandingsinstallatie: een verbrandings- of meeverbrandingsinstallatie die op of na 28 december 2002 in werking wordt gesteld en over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt voor de verbranding of meeverbranding van afvalstoffen;
```

### flemish-vlarem-ii-1995 p-d4badc442194ca9d97b27d39 (context by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
a) plaatselijke, regionale, nationale en internationale maatregelen;
b) waargenomen gevolgen van die maatregelen.
8. Bijzonderheden over na 11 juni 2008 goedgekeurde maatregelen of projecten ter beperking van de verontreiniging :
a) opsomming en beschrijving van alle maatregelen die zijn opgenomen in het project;
b) tijdschema voor de uitvoering;
c) raming van de verwachte verbetering van de luchtkwaliteit en van de tijd die nodig is om die doelstellingen te realiseren.
9. Bijzonderheden over de maatregelen of projecten die voor lange termijn worden gepland of onderzocht.
10. Lijst van publicaties, documenten, werkzaamheden enzovoort ter aanvulling van de in deze bijlage vereiste informatie.
B. GEGEVENS DIE MOETEN WORDEN VERSTREKT KRACHTENS ARTIKEL 2.5.2.3.11, lid 1
1. Alle gegevens vermeld in deel A;
2. Gegevens over de stand van de tenuitvoerlegging van de volgende richtlijnen :
a) Richtlijn 70/220/EEG van de Raad van 20 maart 1970 inzake de onderlinge aanpassing van de wetgevingen der lidstaten met betrekking tot maatregelen tegen luchtverontreiniging door emissies van motorvoertuigen;
b) Richtlijn 94/63/EG van het Europees Parlement en de Raad van 20 december 1994 betreffende de beheersing van de uitstoot van vluchtige organische stoffen (VOS) als gevolg van de opslag van benzine en de distributie van benzine vanaf terminals naar benzinestations;
c) Richtlijn 2008/1/EG van het Europees Parlement en de Raad van 15 januari 2008 inzake geïntegreerde preventie en bestrijding van verontreiniging;
d) Richtlijn 97/68/EG van het Europees Parlement en de Raad van 16 december 1997 betreffende de onderlinge aanpassing van de wetgevingen van de lidstaten inzake maatregelen tegen de uitstoot van verontreinigende gassen en deeltjes door inwendige verbrandingsmotoren die worden gemonteerd in niet voor de weg bestemde mobiele machines;
e) Richtlijn 98/70/EG van het Europees Parlement en de Raad van 13 oktober 1998 betreffende de kwaliteit van benzine en van dieselbrandstof;
f) Richtlijn 1999/13/EG van de Raad van 11 maart 1999 inzake de beperking van de emissie van vluchtige organische stoffen ten gevolge van het gebruik van organische oplosmiddelen bij bepaalde werkzaamheden en in installaties;
g) Richtlijn 1999/32/EG van de Raad van 26 april 1999 betreffende een vermindering van het zwavelgehalte van bepaalde vloeibare brandstoffen;
h) Richtlijn 2000/76/EG van het Europees Parlement en de Raad van 4 december 2000 betreffende de verbranding van afval;
i) Richtlijn 2001/80/EG van het Europees Parlement en de Raad van 23 oktober 2001 inzake de beperking van de emissies van bepaalde verontreinigende stoffen in de lucht door grote stookinstallaties;
```

### flemish-vlarem-ii-1995 p-33344d3a85fbcffa53c3f039 (cited by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
j) Richtlijn 2001/81/EG van het Europees Parlement en de Raad van 23 oktober 2001 inzake nationale emissieplafonds voor bepaalde luchtverontreinigende stoffen;
k) Richtlijn 2004/42/EG van het Europees Parlement en de Raad van 21 april 2004 inzake de beperking van emissies van vluchtige organische stoffen ten gevolge van het gebruik van organische oplosmiddelen in bepaalde verven en vernissen en producten voor het overspuiten van voertuigen;
l) Richtlijn 2005/33/EG van het Europees Parlement en de Raad van 6 juli 2005 tot wijziging van Richtlijn 1999/32/EG betreffende het zwavelgehalte van scheepsbrandstoffen;
m) Richtlijn 2005/55/EG van het Europees Parlement en de Raad van 28 september 2005 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten met betrekking tot maatregelen tegen de emissie van verontreinigende gassen en deeltjes door voertuigmotoren met compressieontsteking en de emissie van verontreinigende gassen door op aardgas of vloeibaar petroleumgas lopende voertuigmotoren met elektrische ontsteking;
n) Richtlijn 2006/32/EG van het Europees Parlement en de Raad van 5 april 2006 betreffende energie-efficiëntie bij het eindgebruik en energiediensten;
3. Gegevens over alle maatregelen ter bestrijding van luchtverontreiniging die op het gepaste plaatselijke, regionale of gewestelijke niveau in overweging zijn genomen voor tenuitvoerlegging met het oog op de verwezenlijking van de luchtkwaliteitsdoelstellingen, inclusief maatregelen die betrekking hebben op :
a) de vermindering van emissies uit stationaire bronnen met maatregelen om verontreinigende kleine en middelgrote stationaire stookinstallaties (ook voor biomassa) te voorzien van emissiebeperkende apparatuur of te vervangen;
b) de vermindering van door bestaande motorvoertuigen veroorzaakte emissies door die alsnog te voorzien van emissiebeperkende apparatuur. Het gebruik van economische prikkels om de uitvoering van dergelijke aanpassingen te versnellen, moet worden overwogen;
c) de aankoop door de overheid van milieuvriendelijke motorvoertuigen, brandstoffen en stookapparatuur overeenkomstig het handboek inzake milieuvriendelijke overheidsopdrachten, met inbegrip van de aankoop van :
- nieuwe motorvoertuigen, inclusief motorvoertuigen met een lage emissie;
- schonere, voor vervoersdiensten bestemde motorvoertuigen;
- stationaire stookinstallaties met een lage emissie;
- brandstoffen met een lage emissie voor stationaire en mobiele bronnen;
d) maatregelen ter beperking van door het vervoer veroorzaakte emissies via verkeersplanning en verkeersbeheersing (inclusief rekeningrijden, gedifferentieerde parkeertarieven of andere economische prikkels, het instellen van milieuzones (low emission zones));
e) maatregelen om de omschakeling naar minder verontreinigende vervoersmodi aan te moedigen;
f) maatregelen om ervoor te zorgen dat in kleine, middelgrote en grote stationaire bronnen en in mobiele bronnen brandstoffen met een lage emissie worden gebruikt;
g) maatregelen ter verlaging van de luchtverontreiniging via de vergunningen in het kader van Richtlijn 2008/1/EG, de gewestelijke plannen in het kader van richtlijn 2001/80/EG en het gebruik van economische instrumenten, zoals belastingen, heffingen of handel in emissierechten;
h) zo nodig maatregelen ter bescherming van de gezondheid van kinderen of andere kwetsbare groepen.
BIJLAGE 4.1.12. (vanaf 2019-10-01)
klik hier
```

### flemish-vlarem-ii-1995 p-8956fdedcd0ea3201b87faf1 (cited by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
* In bijlage 4.1.12. worden met ingang van 1 oktober 2019 de volgende wijzigingen aangebracht:
1° de bepaling
"departement Leefmilieu, Natuur en Energie
Afdeling Milieu-inspectie
Koning Albert II-laan 20 bus 8, 1000 Brussel
Website: www.lne.be"
wordt vervangen door de bepaling
"departement Omgeving
Afdeling Handhaving - Omgevingsinspectie
Koning Albert II-laan 20 bus 8, 1000 Brussel
Website: www.omgevingvlaanderen.be";
2° de woorden "de buitendienst van de afdeling Milieu-inspectie" worden telkens vervangen door "de omgevingsinspectie van de afdeling Handhaving";
3° de woorden "uw buitendienst" worden vervangen door "de omgevingsinspectie van uw provincie";
4° aan punt 2 wordt de volgende bepaling toegevoegd:
" exploitatieadres:";
5° punt 22 wordt vervangen door wat volgt:
Bezorg deze melding aan de omgevingsinspectie van de afdeling Handhaving van de provincie waarin de inrichting gelegen is. U vindt de adressen hieronder.
Afdeling Handhaving Antwerpen Lange Kievitstraat 111-113 bus 62 2018 Antwerpen Tel.: 03 224 64 25 E-mail: omgevingsinspectie.ant@vlaanderen.be | Afdeling Handhaving Vlaams-Brabant Diestsepoort 6 bus 71 3000 Leuven Tel.: 016 66 60 70 E-mail: omgevingsinspectie.vbr@vlaanderen.be
Afdeling Handhaving Limburg Koningin Astridlaan 50 bus 5 3500 Hasselt Tel.: 011 74 26 00 E-mail: omgevingsinspectie.lim@vlaanderen.be | Afdeling Handhaving West-Vlaanderen Koning Albert I-laan 1/2 bus 73 8200 Brugge Tel.: 050 24 79 60 E-mail: omgevingsinspectie.wvl@vlaanderen.be
Afdeling Handhaving Oost-Vlaanderen Koningin Maria Hendrikaplein 70 bus 71 9000 Gent Tel.: 09 276 22 00 E-mail: omgevingsinspectie.ovl@vlaanderen.be
```

### flemish-vlarem-ii-1995 p-b01703d4ebd0ddb668b0d53e (context by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
(zie BVR 3 mei 2019, art. 193, I: 1 oktober 2019)".
BIJLAGE 4.2.5.1. (vanaf 2019-10-01)
(artikel 4.2.5.1.1. van titel II van het VLAREM)
A) ALGEMENE BEPALINGEN:
1° De exploitant kiest in functie van de aard van de wijze van lozen van het afvalwater een controle-inrichting in open of in gesloten afvoer die gebouwd en geëxploiteerd wordt volgens een code van goede praktijk en voldoet aan de in deze bijlage gegeven omschrijving.
2° De exploitant is verplicht de hele inrichting in zulkdanige staat te plaatsen en te onderhouden dat de bediening door het controlepersoneel steeds in alle veiligheid kan gebeuren.
3° De hele inrichting, met inbegrip van de monstername-apparatuur, dient vorstvrij opgesteld.
4° De hele inrichting moet toegankelijk zijn voor de toezichthouder en de Vlaamse Milieumaatschappij zodat een monsternametoestel opgesteld kan worden ter hoogte van de meetgoot of de inductieve debietmeter.
B) CONTROLE-INRICHTING BIJ OPEN AFVOER:
De controle-inrichting omvat in dit geval: een meetgoot en in geval de meting van het debiet en andere parameters verplicht is gesteld, tevens meet- en monstername-apparatuur.
Voormelde onderdelen dienen te beantwoorden aan de hierna vermelde veristen.
1° Meetgoot:
De exploitant dient in uitvoering van art. 4.2.5.1.1. in functie van het effectief uurdebiet één van de volgende systemen te installeren:
a) een meetgoot zoals weergegeven in figuur 1 (venturi met parabolische bodem); de afmetingen zijn aangegeven in tabel 1a en tabel 1b;
b) een meetgoot zoals weergegeven in figuur 2 (venturi met vlakke bodem) met afmetingen zoals aangegeven in tabel 2.
Voormeld systeem moet geplaatst worden op de afvoerleiding, zo dicht mogelijk bij het lozingspunt.
Aan de meetgoot moeten binnen een straal van 5 meter volgende voorzieningen voorhanden zijn:
- stromend water;
- 3 tweepolige stopcontacten met aarding voor afname van een electr. voeding van 220 volt wisslestroom (50 Hz), 15 Ampère;
- Een kunstmatige verlichting die een lichsterkte verzekert van tenminste 200 lux.
```

### flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10 p-77f140d3d9d81eaed546af08 (cited by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
63662 MONITEUR BELGE — 10.09.2013 — BELGISCH STAATSBLAD
Bijlage 5 bij het besluit van de Vlaamse Regering tot wijziging van diverse besluiten inzake leefmilieu houdende
omzetting van Europese richtlijnen en andere diverse wijzigingen
Bijlage 4.1.12 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen
inzake milieuhygiëne
Bijlage 4.1.12. — Melding van een voorval
MONITEUR BELGE — 10.09.2013 — BELGISCH STAATSBLAD 63663
63664 MONITEUR BELGE — 10.09.2013 — BELGISCH STAATSBLAD
MONITEUR BELGE — 10.09.2013 — BELGISCH STAATSBLAD 63665
63666 MONITEUR BELGE — 10.09.2013 — BELGISCH STAATSBLAD
Gezien om gevoegd te worden bij het besluit van de Vlaamse Regering tot wijziging van diverse besluiten inzake
leefmilieu houdende omzetting van Europese richtlijnen en andere diverse wijzigingen
Brussel, 7 juni 2013.
De minister-president van de Vlaamse Regering,
K. PEETERS
De Vlaamse minister van Leefmilieu, Natuur en Cultuur,
J. SCHAUVLIEGE
```

### flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription p-483fed57e8cf04517424d180 (cited by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
Belgian Official Gazette (Belgisch Staatsblad / Moniteur belge) of 10 September 2013, first edition, printed pages 63662 to 63666 (PDF pages 186 to 190 of the issue): annex 5 to the Flemish government decree of 7 June 2013 amending various environmental decrees, which is annex 4.1.12 to VLAREM II (Melding van een voorval).
Transcription made by hand from the rendered pages on 10 December 2026; the form is printed as images without a text layer. Not a byte-identical copy: check the page images (source flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10) before relying on a word. Blank answer lines and boxes are shown as "____" and "[ ]". Amended from 1 October 2019 (Codex Vlaanderen note to annex 4.1.12, BVR 3 May 2019, art. 193); those amendments are not in this text.
=== PDF page 186 (printed page 63662) ===
Bijlage 5 bij het besluit van de Vlaamse Regering tot wijziging van diverse besluiten inzake leefmilieu houdende omzetting van Europese richtlijnen en andere diverse wijzigingen
Bijlage 4.1.12 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 4.1.12. — Melding van een voorval
Melding van een voorval
LNE-01-120905
In te vullen door de behandelende afdeling
ontvangstdatum ____
Departement Leefmilieu, Natuur en Energie
Afdeling Milieu-inspectie
Koning Albert II-laan 20 bus 8, 1000 BRUSSEL
Website: www.lne.be
Waarvoor dient dit formulier?
Met dit formulier kunt u als exploitant van een inrichting informatie over een voorval bezorgen aan de buitendienst van de afdeling Milieu-inspectie van de provincie waarin uw inrichting gelegen is. U vindt het adres van uw buitendienst achteraan op dit formulier (vraag 22).
U bezorgt de informatie zo spoedig mogelijk bij een voorval. U bezorgt daarbij zeker de informatie waarop de velden die zijn gemarkeerd met een (*) betrekking hebben. Als uit nader onderzoek nieuwe gegevens naar voren komen die de verstrekte informatie of de daaruit getrokken conclusies wijzigen, werkt u de informatie bij en bezorgt u de bijgewerkte informatie aan de buitendienst van de afdeling Milieu-inspectie van de provincie waarin uw inrichting gelegen is.
Algemene gegevens van de melding
1 Vul de datum en het tijdstip van de melding in.(*)
datum dag [ ] maand [ ] jaar [ ]
```

### flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription p-6c3eada7bbe199c083360f19 (cited by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
tijdstip ____ uur
2 Vul de gegevens van de exploitant in.(*)
naam: ____
KBO-nummer: ____
straat en nummer: ____
postnummer en gemeente: ____
Telefoonnummer: ____
e-mailadres: ____
3 Vul de gegevens van de contactpersoon voor de melding in.(*)
naam: ____
telefoonnummer: ____
e-mailadres: ____
=== PDF page 187 (printed page 63663) ===
Gegevens van de inrichting
4 Wat is de activiteit van de inrichting? (*)
Vermeld de bedrijfssector.
____
5 Is de inrichting een Seveso-inrichting? (*)
[ ] ja [ ] nee
6 Is de betrokken installatie een GPBV-installatie? (*)
```

### flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription p-9c328e64b25759bb338695c1 (cited by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
[ ] ja [ ] nee
7 Is de inrichting een risico-inrichting in de zin van het Bodemdecreet (bijlage I van het Vlarebo)? (*)
[ ] ja [ ] nee
Gegevens van het voorval
8 Wat is de aard van het voorval? (*)
[ ] brand
[ ] ontploffing
[ ] accidentele emissie
[ ] in lucht
[ ] in water
[ ] in bodem
[ ] ander voorval, namelijk: ____
9 Vul de gegevens over het tijdstip en de duur van het voorval in. (*)
datum dag [ ] maand [ ] jaar [ ]
tijdstip ____ uur
geschatte duur ____ uur
10 Is het voorval nog aan de gang? (*)
[ ] ja [ ] nee
11 Omschrijf de omstandigheden van het voorval. (*)
____
```

### flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription p-775b54b3272e330d79961937 (cited by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
=== PDF page 188 (printed page 63664) ===
12 Wat zijn de oorzaken van het voorval?
____
13 Vul de gegevens in van de producten die betrokken zijn bij het voorval. (*)
(kolommen: product 1, product 2, product 3, product 4)
naam
gas, vloeistof of vaste stof
gevaareigenschappen
geschatte hoeveelheid
geschat debiet
Gegevens van de mogelijke gevolgen voor de mens en het leefmilieu
14 Waar gaat de mogelijke verontreiniging naartoe?
[ ] oppervlaktewater. Naar welk oppervlaktewater stroomt de verontreiniging? ____
[ ] rioolwaterzuiveringsinstallatie. Waar bevindt die rioolwaterzuiveringsinstallatie zich? ____
[ ] bodem Welke percelen kunnen verontreinigd worden?
straat en nummer: ____
postnummer en gemeente: ____
kadastrale gegevens: afdeling: ____ sectie: ____ perceelnrs: ____
[ ] grondwater
[ ] lucht
```

### flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription p-73ac063aba98e9e3c9570973 (cited by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
15 Voor welke gebieden kan het voorval gevolgen hebben?
Kwetsbare locaties zijn onder andere scholen, rust- en verzorgingstehuizen en ziekenhuizen.
[ ] gebied met woonkernen, namelijk: ____
[ ] gebied met kwetsbare locatie, namelijk: ____
[ ] waterwingebied
[ ] beschermingszone
[ ] vogelrichtlijngebied
[ ] habitatrichtlijngebied
[ ] natuurgebied
[ ] ander gebied, namelijk: ____
=== PDF page 189 (printed page 63665) ===
Gegevens van de genomen maatregelen
16 Zijn de hulp- en interventiediensten gewaarschuwd?
[ ] ja [ ] nee
17 Werd Aquafin op de hoogte gebracht van het voorval?
Deze vraag hoeft u alleen in te vullen als het gaat om een lozing die een rioolwaterzuiveringsinstallatie nadelig kan beïnvloeden.
[ ] ja [ ] nee [ ] niet van toepassing
18 Werden derden voor het voorval gewaarschuwd?
[ ] ja. Wie werd gewaarschuwd? ____
[ ] nee
```

### flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription p-fcce70bb5ae1a070cc7a38b2 (cited by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
19 Werd het voorval gemeld aan andere instanties?
[ ] ja. Aan welke instanties werd het voorval gemeld? ____
[ ] nee
20 Welke noodmaatregelen werden al genomen?
____
Gegevens van de effectieve gevolgen voor de mens en het leefmilieu
21 Zijn er effectief gevolgen opgetreden door het voorval?
[ ] nee
[ ] ja. Welke zijn die gevolgen?
[ ] verontreiniging van oppervlaktewater. Welk oppervlaktewater is verontreinigd? ____
Is er vissterfte? [ ] ja [ ] nee
[ ] verontreiniging van bodem of grondwater. Welke percelen zijn verontreinigd?
straat en nummer: ____
postnr en gemeente: ____
kadastrale gegevens: afdeling: ____ sectie: ____ perceelnrs: ____
[ ] aantasting van de menselijke gezondheid, namelijk: ____
[ ] schade aan beschermde soorten of natuurlijke habitats, namelijk: ____
[ ] andere gevolgen, namelijk: ____
=== PDF page 190 (printed page 63666) ===
Aan wie bezorgt u dit formulier?
```

### flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription p-31bda3be5e35985a7ab15ace (cited by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
22 Bezorg deze melding aan de buitendienst van de afdeling Milieu-inspectie van de provincie waarin de inrichting gelegen is. U vindt de adressen hieronder.
Afdeling Milieu-inspectie
Buitendienst Antwerpen
Lange Kievitstraat 111-113 bus 62, 2018 Antwerpen
Tel.: 03 224 64 25 - Fax: 03 224 64 28
E-mail: milieu-inspectie.ant@lne.vlaanderen.be
Afdeling Milieu-inspectie
Buitendienst Vlaams-Brabant
Diestsepoort 6 bus 71, 3000 Leuven
Tel.: 016 66 60 70 - Fax: 016 66 60 75
E-mail: milieu-inspectie.vbr@lne.vlaanderen.be
Afdeling Milieu-inspectie
Buitendienst Limburg
Koningin Astridlaan 50 bus 5, 3500 Hasselt
Tel.: 011 74 26 00 - Fax: 011 74 26 29
E-mail: milieu-inspectie.lim@lne.vlaanderen.be
Afdeling Milieu-inspectie
Buitendienst West-Vlaanderen
Koning Albert I-laan 1-2 bus 73, 8200 Brugge
Tel.: 050 24 79 60 - Fax: 050 24 79 65
```

### flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription p-4154af7055dc5bda39e1c1fc (context by lk-960153d5-8d74-4c52-8ef8-d2716ed1ae4a)

```text
E-mail: milieu-inspectie.wvl@lne.vlaanderen.be
Afdeling Milieu-inspectie
Buitendienst Oost-Vlaanderen
Apostelhuizen 26K, 9000 Gent
Tel.: 09 235 58 50 - Fax: 09 235 58 79
E-mail: milieu-inspectie.ovl@lne.vlaanderen.be
Gezien om gevoegd te worden bij het besluit van de Vlaamse Regering tot wijziging van diverse besluiten inzake leefmilieu houdende omzetting van Europese richtlijnen en andere diverse wijzigingen
Brussel, 7 juni 2013.
De minister-president van de Vlaamse Regering,
K. PEETERS
De Vlaamse minister van Leefmilieu, Natuur en Cultuur,
J. SCHAUVLIEGE
```

### flemish-vlarem-ii-1995 p-828d7ad8ea2c749d7bd6f9c3 (context by lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f)

```text
§ 6. Alle passende voorzorgsmaatregelen worden getroffen om de emissies bij het starten en stilleggen van de installatie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-e4e8467aea254ac8e24cf2f6 (cited by lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f)

```text
ART. 5.60.5. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn voor de exploitant bij een opvulling in den droge, al dan niet onder het grondwaterpeil, de volgende voorwaarden van toepassing:
1° de voet van de hellingen wordt aangezet op ongeroerde of voldoende stabiele gronden;
2° de opvulling wordt zo uitgevoerd dat er geen stagnerend water kan voorkomen op de definitieve hellingen;
3° de definitieve hellingen en opvulling worden voldoende verdicht zodat de stabiliteit ervan verzekerd is;
4° de definitieve hellingen worden binnen drie maanden na de realisatie ervan ingezaaid of aangeplant.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn voor de exploitant bij een opvulling van waterplassen de volgende voorwaarden van toepassing:
1° bij een opvulling door middel van opspuiten:
a) de globale hellingsgraad van de hellingen mag niet steiler zijn dan 1:7 en er mogen lokaal geen lagen met een dikte van meer dan vijf meter en een hellingsgraad van meer dan 1:4 voorkomen;
b) het opspuiten wordt gedaan vanaf de voet van de hellingen;
c) het opspuiten wordt in lagen uitgevoerd. Daarvoor wordt de spuitmond voldoende vaak verplaatst, eerst in de lengterichting van de helling en daarna stapsgewijs dwars op de helling;
d) de delen van de definitieve hellingen en de lagen die boven het waterpeil komen, worden voldoende verdicht zodat de stabiliteit ervan verzekerd is;
e) de delen van de definitieve hellingen die boven het waterpeil komen, worden binnen drie maanden na de realisatie ervan ingezaaid of aangeplant;
f) als er wordt opgevuld vanop een bestaande berm onder water, wordt er een veiligheidszone in stand gehouden tussen de voet van de helling en de rand van de berm. De breedte van de veiligheidszone is minstens gelijk aan de diepte van de plas onder de berm, met een minimum van tien meter;
2° bij een opvulling door middel van droog grondverzet:
a) de delen van de definitieve hellingen en opvulling die boven het waterpeil komen, worden voldoende verdicht zodat de stabiliteit ervan verzekerd is;
b) de delen van de definitieve hellingen die boven het waterpeil komen, worden binnen drie maanden na de realisatie ervan ingezaaid of aangeplant;
c) als er wordt opgevuld vanaf de kruin van de te realiseren helling tot op een bestaande berm onder water, wordt er voor het bepalen van de breedte van deze berm rekening gehouden met het bresprofiel, vermeld in artikel 1.1.2 onder de subtitel “definities ontginningen”. Deze berekende breedte wordt vermeerderd met een veiligheidszone die minstens even breed is als de diepte van de plas onder de berm, met een minimum van tien meter.
```

### flemish-vlarem-ii-1995 p-f4ac3bfd3860f038edeae7ea (context by lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f)

```text
ART. 5.62.2.2. (vanaf 2017-02-23)
Afvalwater dat afkomstig is van inrichtingen voor het kweken van aquatische organismen bij een temperatuur minder dan 12°C, wordt geloosd via een dubbele barrière. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bestaan die barrières uit:
1° een mechanische filter, zoals een trommelzeef, bandzeef of andere zeefplaten < 80 µm, voor het mechanisch zuiveren van het recirculatiewater als eerste barrière;
2° een bijkomende fijnere mechanische filter die biologisch materiaal met inbegrip van pathogenen uit het effluent haalt en naar een slibcontainer brengt of een installatie die biologisch materiaal met inbegrip van pathogenen uit het effluent afdoodt (anaerobe sludge reactor) als tweede barrière.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-2116fe1b55741ced553bbc78 (context by lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f)

```text
c) open - einden;
d) pompen, compressoren en roerwerken (asafdichting);
e) flenzen en andere verbindingen, inclusief flenzen en andere verbindingen van kleppen, pompen, compressoren, en roerwerken;
f) monsternamepunten;
3° productie-eenheid: het geheel van apparaten dat voorkomt in een duidelijk afgebakend onderdeel van de ingedeelde inrichting of activiteit dat gebruikt wordt voor de productie van één product of productenfamilie;
4° meetwaarde: het resultaat van een meting van een apparaat conform de meetmethode EN15446:2008;
5° ...;
6° herstelcriterium: de meetwaarde vanaf wanneer het apparaat hersteld of vervangen moet worden. Voor VOS die zijn ingedeeld als CMR 1A of 1B, bedraagt het herstelcriterium 1000 ppm tot en met 31 december 2028, 500 ppm vanaf 1 januari 2029 en 100 ppm vanaf 1 januari 2034. Voor andere VOS dan de VOS die zijn ingedeeld als CMR 1A of 1B, bedraagt het herstelcriterium 5000 ppm tot en met 31 december 2028, 2500 ppm vanaf 1 januari 2029 en 1000 ppm vanaf 1 januari 2034;
7° ...;
8° ...;
9° IR-camera: een draagbaar optisch instrument waarmee emissies van vluchtige organische stoffen zichtbaar gemaakt kunnen worden en dat voldoet aan de eisen van Annex C van EN 17628:2022;
10° aardgasvervoersnet: het aardgasvervoersnet, zoals gedefinieerd in artikel 1, punt 10°bis, van de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen;
11° opslaginstallatie voor aardgas: een opslaginstallatie voor aardgas, zoals gedefinieerd in artikel 1, punt 32°, van de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen;
12° LNG-installatie: een LNG-installatie, zoals gedefinieerd in artikel 1, punt 34°, van de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen.
DEFINITIES BELEIDSTAKEN INZAKE EMISSIEPLAFONDS VOOR SO2, NOX, VOS EN NH3 (hoofdstuk 2.10)
- "AOT40 voor ozon": het gesommeerde verschil (uitgedrukt in (µ/m³).uur) tussen de uurgemiddelde ozonconcentraties op leefniveau boven 80 µg/m³ (=40 deeltjes per miljard) en 80 µg/m³ tijdens uren met daglicht, opgeteld gedurende de maanden mei, juni en juli van elk jaar;
- "AOT60 voor ozon": het gesommeerde verschil (uitgedrukt in (µ/m³).uur) tussen de uurgemiddelde ozonconcentraties op leefniveau boven 120 µg/m³ (=60 deeltjes per miljard) en 120 µg/m³ tijdens uren met daglicht, opgeteld gedurende het gehele jaar;
- "kritische belasting": de kwantitatieve schatting van een blootstelling aan een of meer verontreinigende stoffen waarbeneden volgens de huidige kennis geen significante schadelijke gevolgen op nader gespecificeerde kwetsbare mi-lieucomponenten optreden;
- "kritisch niveau": de concentratie van verontreinigende stoffen in de atmosfeer waarboven er volgens de huidige kennis voor receptoren als mensen, planten, ecosystemen of materialen rechtstreekse schadelijke gevolgen kunnen zijn;
- "emissie": het vrijkomen van stoffen in de atmosfeer uit een puntbron of een diffuse bron;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-0b9961b55d50a8cd7d9752a5 (cited by lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f)

```text
- "roostervak": een vierkant van 150 x 150 km, overeenkomend met de resolutie die gehanteerd wordt bij de kartering van de kritische belasting op Europese schaal en eveneens bij de bewaking van de uitstoot en depositie van luchtverontreinigende stoffen in het kader van het Programma voor samenwerking inzake de bewaking en evaluatie van het transport van luchtverontreinigende stoffen over lange afstand in Europa (EMEP);
- "emissieplafond": de maximumhoeveelheid van een stof, uitgedrukt in kiloton, die in een kalenderjaar mag worden uitgestoten;
- "stikstofoxiden (NOx)": stikstofmonoxide en stikstofdioxide, uitgedrukt als stikstofdioxide;
- "ozon op leefniveau": ozon in het laagste gedeelte van de troposfeer;
- "vluchtige organische stoffen (VOS)": alle organische stoffen van antropogene aard, uitgezonderd methaan, die onder de invloed van zonlicht door reactie met stikstofoxiden fotochemische oxidanten kunnen produceren.
DEFINITIES MINERALE PRODUCTEN (Hoofdstuk 5.30.)
- "mortel- of betoncentrale": een vaste inrichting voor het vervaardigen van mortel- of betonbeslag omvattende tenminste een granulatensilo en een mengmolen.
INRICHTINGEN VOOR DE FABRICAGE VAN KERAMISCHE PRODUCTEN (afdeling 5.30.1.)
- "keramische producten": tot de keramische producten behoren o.a. bakstenen, kleidakpannen, vuurvaste stenen, tegels, aardewerk of porselein, geëxpandeerde kleiproducten, gresbuizen, agrarische keramiek zoals voederbakken, bloempotten en draineerbuizen;
- "verhittingsinstallatie": productie-installatie waarin via directe verhitting van gevormde en/of gedroogde kleimassa, onder de gepaste atmosfeer en volgens een welbepaald tijdschema, de gewenste kenmerken van het keramisch eindproduct worden verkregen;
- hoofdgrondstof: het mengsel van alle klei- en/of leemsoorten die voor de fabricage van het keramisch product worden ingezet; toevoegstoffen (hulpstoffen, zanden, e.a.) maken geen deel uit van de hoofdgrondstof.
DEFINITIES ONTGINNINGEN (Hoofdstuk 5.18.)
1° « droge ontginning onder het grondwaterpeil » : een droge ontginning waarbij er zich boven de te ontginnen laag een watervoerende laag bevindt, of waarbij er zich onder de te ontginnen laag een watervoerende laag bevindt waarvan de stijghoogte boven de bodem van de te ontginnen laag uitkomt, ongeacht of er sprake is van wateruittreding uit de hellingen;
2° « bresprofiel » : een profiel met de volgende hellingsgraden :
a) van 0 tot 5 meter diepte : hellingsgraad 1:2
b) van 5 tot 10 meter diepte : hellingsgraad 1:3
c) van 10 tot 20 meter diepte : hellingsgraad 1:4
d) van 20 tot 30 meter diepte : hellingsgraad 1:8
e) van 30 tot 40 meter diepte : hellingsgraad 1:15
f) van 40 tot 50 meter diepte : hellingsgraad 1:25.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-a83c70ba1da00867e769ec68 (context by lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f)

```text
DEFINITIES ONTSPANNINGSINRICHTINGEN (Hoofdstuk 5.32.)
SCHOUWSPELZALEN (afdeling 5.32.3. en 5.32.4.)
- "langs boven met mechanische toestellen uitgerust": bovenste gedeelte van de toneelkooi (toneelzoldering) met uitgerust rooster, dat de behandeling en het bergen van onderdelen van schermen tijdens de vertoning, voor of na het gebruik ervan op het toneel, mogelijk maakt;
- "langs onder met mechanische toestellen uitgerust": ruimte gelegen onder het plateau (toneelvloer) uitgerust met één of meerdere mechanische toestellen die het bedienen of het bergen van één of meerdere schermen mogelijk maken;
- "uitgerust rooster": een opengewerkte zoldering, die de katrollen of de takels van de toneeluitrusting draagt, het is te zeggen, een geheel van koorden (kabels), katrollen, machines (windassen, trommels, tegengewichten, enz.) en draag-bomen, dat de behandeling van onderdelen van schermen en van opgehangen verlichtingstoestellen toelaat;
- “brandwerendheid (of brandweerstand)”: het vermogen van een bouwelement om gedurende een bepaalde tijdsduur te voldoen aan de voor de standaardproef voor de brandwerendheid gespecificeerde criteria ten aanzien van de dragende functie, de vlamdichtheid of thermische isolatie. De brandweerstand van constructie-elementen wordt aangegeven overeenkomstig het Europees classificatiesysteem van de brandweerstand, ingevoerd met de beschikking 2000/367/EG van de Commissie van 3 mei 2000 ter uitvoering van Richtlijn 89/106/EEG van de Raad inzake de indeling van voor de bouw bestemde producten, bouwwerken en delen daarvan in klassen van materiaalgedrag bij brand;
- “brandreactie”: het geheel van eigenschappen die een invloed hebben op het ontstaan en de uitbreiding van een brand. De classificatie van de brandreactie wordt aangegeven overeenkomstig de beschikking 2000/147/EG van de Europese Commissie van 8 februari 2000 ter uitvoering van Richtlijn 89/106/EEG.
Schietstanden (afdeling 5.32.7)
1° Ek1: de kinetische energie van de kogel op één meter van de loopmonding;
2° niet-vuurwapen: elk wapen dat een of meer projectielen afschiet waarvan de voortstuwing niet resulteert uit de verbranding van kruit;
3° vuurwapen: elk wapen dat een of meerdere projectielen afschiet waarvan de voortstuwing resulteert uit de verbranding van kruit;
4° dynamische schietactiviteiten: schietdiscipline waarbij de schutters vanaf wisselende standplaatsen in de schietruimte schieten;
5° schietrichting: de richting waarin bij normaal gepland schietgedrag de projectielen worden afgevuurd.
Schietstanden in een lokaal (afdeling 5.32.7)
1° schietstand: een afgesloten constructie, die ervoor zorgt dat een projectiel het gebouw niet kan verlaten en minimaal uit de volgende ruimten bestaat:
a) de schietruimte: de ruimte waar effectief geschoten wordt en waarin de schietzone zich bevindt;
b) de schietzone: de ruimte tussen de schutter en het doel.
Schietstanden in openlucht (5.32.7bis)
1° schietstand: het geheel van schietplaats, schietveld en aanwezige infrastructuur die het mogelijk maakt om een schietstand te exploiteren;
2° schietterrein: het geheel van de percelen waarop een schietstand ingericht is;
```

### flemish-vlarem-ii-1995 p-8715f897616a558e7d5273fd (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§6. Gebruik
Foliebassins en mestzakken mogen niet gebruikt worden voor de opslag van mengmest afkomstig van gevogelte.
Het gebruik van mixers om de inhoud van het foliebassin te mengen, is slechts toegelaten indien de mixer voorzien is van een beschermkooi.
HOOFDSTUK IV AANBEVELINGEN VOOR HET AFDEKKEN VAN OPSLAGPLAATSEN VOOR MENGMEST OF VLOEIBARE ANDERE MESTSTOFFEN
```

### flemish-vlarem-ii-1995 p-adee974d881f76337baa10bc (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§1. Algemeen
Levensduur
Een afdekking inclusief de verbindingsmiddelen en bevestiging aan de opslagplaats voor mengmest of vloeibare andere meststoffen moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste:
20 jaar voor een betonnen, metalen en houten afdekking;
10 jaar voor een folieconstructie;
10 jaar voor een afdekking met vlakke of gegolfde platen van vezelcement of van kunststof;
10 jaar voor overige types afdekking.
Een afdekking moet volledig op of tegen de randen van de opslagplaats voor mengmest of vloeibare andere meststoffen aansluiten. Openingen in de afdekking moeten tot een minimum beperkt zijn.
```

### flemish-vlarem-ii-1995 p-711b080b97a75dabf60a47c5 (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§2. Niet-drijvende afdekkingen
Een niet-drijvende afdekking moet bestand zijn tegen het agressieve milieu onder de afdekking.
Een niet drijvende vaste afdekking moet voorzien zijn van ten minste twee mangaten. Een mangat moet ten minste 600 mm x 600 mm groot zijn en voorzien van een voldoende draagkrachtig en duurzaam deksel, dat tegen verschuiven is beveiligd. De mangaten dienen eensdeels zo dicht mogelijk te zijn aangebracht bij een plaats waar reparatiewerkzaamheden te verwachten zijn en anderdeels zo functioneel mogelijk te zijn gesitueerd, om ventilatie vóór betreding mogelijk te maken. Openingen van meer dan 200 mm x 200 mm en mangaten moeten van een extra uitneembaar rooster, (gaas-)constructie, of een hieraan gelijkwaardige constructie zijn voorzien om het naar binnen vallen van personen te voorkomen.
De ruimte boven de mengmest of de vloeibare andere meststoffen in een opslagplaats met een niet-drijvende afdekking moet in open verbinding staan met de buitenlucht, zowel op het hoogste punt van afdekking als op één of meer plaatsen langs de rand van de opslagplaats. Mangaten mogen hiervoor dienen.
```

### flemish-vlarem-ii-1995 p-3458083146227f9fa471b1ee (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§3. Drijvende afdekkingen
Bij een afdekking met polystyreenplaten of een andere uit delen bestaande drijvende afdekking moeten de afdekkende delen aaneensluitend liggen.
In een uit één deel bestaande drijvende afdekking moeten voorzieningen zijn aangebracht om ophoping van gas onder de afdekking te voorkomen.
Een drijvende afdekking moet bij het vullen en ledigen van de opslagplaats vrij langs de wand kunnen bewegen.
HOOFDSTUK V REGELS VAN GOED VAKMANSCHAP VOOR OPSLAG, VULLEN EN LOSSEN VAN MINERALE MESTSTOFFEN IN GESLOTEN SILO'S IN OPEN LUCHT
```

### flemish-vlarem-ii-1995 p-3f631e0c1fc312888cde6236 (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§1. Constructieve vereisten
Alle silo's voor minerale meststoffen zijn vervaardigd uit metaal, beton of kunststof (al of niet met glasvezel versterkt polyester) of soortgelijke materialen.
De silo wordt geplaatst op een betonnen funderingsplaat.
De silo's zijn stevig verankerd op deze betonnen plaat.
De silo's zijn voorzien van een vulsysteem.
De silo's zijn voorzien van een ontluchtingspijp zodat bij aftappen geen onderdruk kan ontstaan.
De silo's zijn voorzien van een veilig toegangsluik of mangat dat bovenaan hermetisch kan worden afgesloten.
De silo's zijn brandveilig opgesteld.
De silo's die buiten staan zijn voorzien van een zonreflecterende laag als beschutting tegen de inwerking van de zonnestralen.
De silo's zijn voorzien van een degelijke afsluitklep:
goed bereikbaar;
gemakkelijk hanteerbaar om zonder probleem het openen en sluiten te waarborgen.
```

### flemish-vlarem-ii-1995 p-2c556eeecbebdf4e631b0135 (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§5. Veiligheid
Onverminderd de voorschriften van het Algemeen reglement voor de arbeidsbescherming moet de constructie van een foliebassin en van een mestzak zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden voorkomen. Het foliebassin dient te worden omringd met een omheining of een gelijkwaardige beveiliging om te voorkomen dat personen in het foliebassin terechtkomen.
```

### flemish-vlarem-ii-1995 p-5cfc8b8dba7fcb98c24337a6 (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
ART. 5.28.2.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b4ee10c1565793dd75f466db (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-120de6f30151304b06751eb8 (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§2. De niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten worden als categorie 1-, categorie 2- of categorie 3-materiaal behandeld, verzameld en afgevoerd overeenkomstig de voorschriften, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-dcc5abfed1870279cd6c866b (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§ 1. Opslagplaatsen voor vaste dierlijke mest dienen uitgevoerd te worden zoals beschreven is in hoofdstuk 5.9., artikel 5.9.2.2 en artikel 5.9.8.5, § 1, § 2 en § 3.
```

### flemish-vlarem-ii-1995 p-c073a1522e039932ae74d02a (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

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

### flemish-vlarem-ii-1995 p-807547792634a26c2587b41d (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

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

### flemish-vlarem-ii-1995 p-99891934c77ec615385ddb73 (context by lk-99acffb3-913e-42cd-bee0-212808c9c818)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (cited by lk-99acffb3-913e-42cd-bee0-212808c9c818)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-80a4ef91bec1c10aedb66767 (cited by lk-99acffb3-913e-42cd-bee0-212808c9c818)

```text
§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing.
Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.2.8 en 5.17.4.2.9.
```

### flemish-vlarem-ii-1995 p-6c1a2b01b90144ea99275acf (context by lk-99acffb3-913e-42cd-bee0-212808c9c818)

```text
§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-b060f0419df5983a00f32827 (context by lk-99acffb3-913e-42cd-bee0-212808c9c818)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.2.11, §2.
```

### flemish-vlarem-ii-1995 p-f944a07956ca007ccff8f119 (context by lk-99acffb3-913e-42cd-bee0-212808c9c818)

```text
§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden wordt de installatie onderworpen aan een beperkt onderzoek, omvattende indien relevant:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;
3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4.),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, overeenkomstig artikel 5.17.4.2.8, §2, 5°, uitgevoerd;
4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4.);
5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;
6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;
7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;
8° de controle op de doeltreffendheid van de voorzieningen ten behoeve van damprecuperatie;
9° een dichtheidsbeproeving overeenkomstig paragraaf 2, 5°, van dit artikel op de houders, vermeld in artikel 5.17.4.2.11, §6.
10° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-fcef8027ca7ba6b9d12538aa (cited by lk-99acffb3-913e-42cd-bee0-212808c9c818)

```text
§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen.
In afwijking van het eerste lid wordt de installatie binnen de volgende periodes onderworpen aan een algemeen onderzoek voor alle houders die gebouwd zijn vanaf 1 januari 2025:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen;
3° ten minste om de periode die 50% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:
1° het beperkte onderzoek, vermeld in paragraaf 1;
2° de staat van de binnenwand bij een vastgestelde belangrijke aanwezigheid van water of slib. Als een inwendige inspectie vereist is, wordt de houder inwendig gereinigd. Als het technisch mogelijk is, worden de binnenwand en de inwendige delen van de houder onderzocht en wordt, waar dat nodig is, een niet-destructief onderzoek uitgevoerd om de wanddikte van de houder te bepalen;
3° de staat van de buitenbekleding, als dat technisch mogelijk is en zonder dat de houder daarvoor blootgelegd moet worden;
4° in geval van de situatie, vermeld in artikel 5.17.4.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet-toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk, die aanvaard is door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat om de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-04520f92d1dcb01a7a7d1822 (context by lk-99acffb3-913e-42cd-bee0-212808c9c818)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13.
```

### flemish-vlarem-ii-1995 p-9f8b6dc7f0493ad91ad1f613 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a001, lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a002)

```text
ART. 5.2.7.3. (vanaf 2012-03-31)
Krengen die een implantaat dragen dat werkt op een batterij, worden niet begraven voor de batterij verwijderd is.
Krengen die gebalsemd zijn of het voorwerp hebben uitgemaakt van thanatopraxie, worden niet begraven.
Als krengen worden begraven in een krengomhulsel, voldoet dat krengomhulsel aan de voorwaarden, vermeld in het besluit van de Vlaamse Regering van 21 oktober 2005 tot bepaling van de voorwaarden waaraan een doodskist of een ander lijkomhulsel moet beantwoorden.
Bij het begraven van krengen worden geen toxische of niet biologisch afbreekbare stoffen mee begraven.
Krengen worden niet dichter dan op 60 cm afstand naast elkaar begraven.
Er worden ten hoogste drie krengen boven elkaar begraven op voorwaarde dat boven ieder kreng minstens een laag grond van ten minste 30 cm dikte wordt aangebracht. Boven het bovenste kreng bevindt zich een laag grond van ten minste 65 cm.
Een kreng wordt begraven voor minstens tien jaar. De exploitant is verantwoordelijk voor de verwijdering of verwerking van de opgegraven en onverteerde resten.
Dierenbegraafplaatsen waar niet langer dieren begraven worden, worden in de staat gelaten waarin ze zich bevinden, gedurende ten minste tien jaar na de laatste begraving.
De stopzetting van de activiteit wordt door de exploitant meegedeeld aan de vergunningverlenende overheid.
```

### flemish-vlarem-ii-1995 p-666de531f7cab816edf1e7c0 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a001, lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a002)

```text
ART. 5.15.0.3. (vanaf 2012-03-31)
De garages en herstellingswerkplaatsen worden doeltreffend verlucht zodat de atmosfeer er nooit giftig of ontplofbaar kan worden. De nodige maatregelen worden getroffen als er brandstofdampen kunnen vrijkomen.
```

### flemish-vlarem-ii-1995 p-518f4b550d537e941241c166 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a001, lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a002)

```text
ART. 5.16.4.1.2. (vanaf 2012-03-31)
```

### flemish-vlarem-ii-1995 p-f9fa26506596a8e69f35bbed (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a001, lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a002)

```text
§ 3. De verbodsbepalingen van § 2 gelden niet voor bestaande inrichtingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a001, lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a002)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a001, lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a002)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-da10d5cc1135ea81717b2c85 (context by lk-9d658653-7714-4404-a82f-a51e5bae20ba)

```text
ART. 5.60.3. (vanaf 2019-04-01)
```

