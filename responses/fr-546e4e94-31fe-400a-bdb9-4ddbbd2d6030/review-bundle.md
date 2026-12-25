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
  "seconds": 14.2,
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

## lk-05951928-8912-4e03-9abd-a200d192ebe4

- inputSha256: `f49a7b6d15b81fa09f269dfca984735a61624df56ec451cc0cd137b8e30c74af`
- dependencyDigests: `{"lk-7e455415-2102-4648-a6b3-0dc6c10c05fb": "a297f370b086fa13a9b56eaf203ee9f5c4a773c9f8aa66a8fc8b39f2f2734e35"}`
- passages: flemish-vlarem-ii-1995/p-3c70bc5d0260b18722a80c34 (context), flemish-vlarem-ii-1995/p-81b6bad31d0cf4cf49f9650f (cited), flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context), flemish-vlarebo-2007/p-0cd6e0f9ce2f1ef2ee74479a (context), flemish-vlarebo-2007/p-076afcae3964e32dd8156f0e (cited), flemish-vlarebo-2007/p-83846491dcfa1a85922a79e5 (context), flemish-vlarebo-2007/p-ffd2c1bd1894b612c1eaa928 (context), flemish-vlarebo-2007/p-5b3997170ee9cfef5e708127 (cited), flemish-vlarebo-2007/p-e50149cf17823eb94175777e (cited), flemish-vlarebo-2007/p-0dfbed23beb1fdb6b44613b8 (context), flemish-vlarem-ii-1995/p-3a6d192b84dcdb5e83ea6b86 (context), flemish-vlarem-ii-1995/p-59ce9ca44525dc3de2016390 (cited), flemish-vlarem-ii-1995/p-d06f68e6f91a5127c2d98cd6 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-dce52fb2da8241181835cde1 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-8918b0477220c437d33bb508 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-d5cc24eddf8b254da35b1d3e (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0b1044a25c32b00e726f689d (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-d4396a3fdaa7e9fac50b3c3c (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-791d2742311f93d63e7bfd92 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05951928-8912-4e03-9abd-a200d192ebe4","kind":"obligation","title":"VLAREM II art. 5.60.2, fourth paragraph (version from 26 November 2022), rubric 60 pit fillings: for each filling the builder (bouwheer) supplies, through a study carried out by a soil remediation expert under the standard procedure, proof that using the soil materials as soil has no negative effects on the water system and cannot cause additional groundwater pollution, and that possible exposure to the polluting substances adds no extra risk; the study evaluates the soil materials against the receiving ground","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81b6bad31d0cf4cf49f9650f","versionStart":"2022-11-26","quote":"Voor elke opvulling levert de bouwheer via een studie, die een bodemsaneringsdeskundige volgens de standaardprocedure uitgevoerd heeft, het bewijs van de volgende elementen:\n1° het gebruik van de bodemmaterialen als bodem heeft geen negatieve effecten op het watersysteem en kan geen bijkomende verontreiniging van het grondwater veroorzaken;\n2° mogelijke blootstelling aan de verontreinigde stoffen levert geen extra risico op.\nIn die studie worden de milieukenmerken van de bodemmaterialen geëvalueerd afhankelijk van de milieukenmerken van de ontvangende grond."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-076afcae3964e32dd8156f0e","versionId":"1356552","versionStart":"2019-04-01","quote":"De studie van de ontvangende grond wordt opgemaakt voordat de bodemmaterialen op de ontvangende grond gebruikt worden."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-5b3997170ee9cfef5e708127","versionId":"1526758","versionStart":"2025-06-02","quote":"§ 1. De studie van de ontvangende grond wordt opgemaakt en ingediend onder leiding van een bodemsaneringsdeskundige volgens een standaardprocedure die de minister op voorstel van de OVAM vaststelt."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-e50149cf17823eb94175777e","versionId":"1526758","versionStart":"2025-06-02","quote":"De studie van de ontvangende grond voor de opvulling van een groeve, graverij, uitgraving of andere put, opgemaakt in opdracht van de exploitant of eigenaar, vormt onderdeel van de vergunningsaanvraag voor de inrichting, vermeld in rubriek 60 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-59ce9ca44525dc3de2016390","versionStart":"2019-04-01","quote":"2° alle bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007 zijn nageleefd;"},{"id":"e14","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-8918b0477220c437d33bb508","quote":"21° indelingsrubriek 60 wordt vervangen door wat volgt:"},{"id":"e15","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-d4396a3fdaa7e9fac50b3c3c","versionStart":"2024-10-06","quote":"Een aanvraag van een omgevingsvergunning of een melding die ingediend is voor de datum van de inwerkingtreding van een relevante wijzigingsbepaling van dit besluit, wordt behandeld en beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals die geldig was op het tijdstip waarop de aanvraag of melding is ingediend."},{"id":"e16","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"treden in werking op 8 april 2025"}],"actor":{"text":"The builder (bouwheer) of a filling of a pit at an installation classified under rubric 60.","evidenceIds":["e1","e2"]},"action":{"text":"Supplies, for each filling, a study by a soil remediation expert carried out under the standard procedure that proves the two listed elements and evaluates the environmental characteristics of the soil materials against those of the receiving ground.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: chapter 5.60 of VLAREM II applies only to installations classified under rubric 60 of the classification list (art. 5.60.1).","evidenceIds":["e2"]},{"text":"Rubric 60 (version from 3 November 2026) covers the whole or partial filling of quarries, excavations and other pits, a pit being a hollow made in the ground (including water bodies and ponds, with or without water) whose deepest point, measured before the first filling, lies at least 1.5 m below ground level; capacity 1,000 to 10,000 m³ is class 2 and more than 10,000 m³ class 1. The rubric lists no class below 1,000 m³.","evidenceIds":["e9","e3","e4","e5"]},{"text":"Read with VLAREBO (title III, chapter XIII, which VLAREM II art. 5.60.3, § 2, 2° makes applicable to the acceptance of soil materials in a rubric 60 installation): the receiving-land study is drawn up and submitted under the direction of a soil remediation expert following a standard procedure that the minister sets on OVAM's proposal (VLAREBO art. 181, § 1, version from 2 June 2025); for the filling of a quarry, excavation or other pit, the study, made on the instructions of the operator or owner, forms part of the permit application for the rubric 60 installation (art. 181, § 2, second paragraph).","evidenceIds":["e11","e12","e13"]},{"text":"Transitional rule for the rubric 60 wording: the current rubric 60 text (pit definition with the 1.5 m depth criterion, waste remark, functional-raising and cellar exclusions) was substituted by art. 55, 21° of the Flemish government decree of 21 June 2024, in force on 8 April 2025 under the ministerial decree of 30 September 2024; under art. 68 of the 2024 decree, a permit application or notification filed before that date is handled and decided on the basis of the classification list as valid when it was filed.","evidenceIds":["e14","e15","e16"]}],"exceptions":[{"text":"Not rubric 60 (and so not chapter 5.60): filling with waste, which falls under rubric 2.","evidenceIds":["e6"]},{"text":"Not rubric 60: the use of soil materials for functional raising and backfilling above ground level to make land ready for building or to build an earthwork or building.","evidenceIds":["e7"]},{"text":"Not rubric 60: filling, with soil materials that meet the Soil Decree and VLAREBO conditions for use as soil, of below-ground structures (for example cellars) exposed, temporarily or not, during building or demolition works. Backfilling such a structure during building or demolition works with soil fit for use is therefore not a rubric 60 filling.","evidenceIds":["e8"]}],"timing":[{"text":"The study is supplied for each filling (voor elke opvulling). Under VLAREBO art. 179 (version from 1 April 2019) the receiving-land study is drawn up before the soil materials are used on the receiving ground, and under art. 181, § 2, second paragraph the study for a pit filling forms part of the permit application for the rubric 60 installation.","evidenceIds":["e1","e10","e12"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-37dc62ca-0e4e-40b6-bc7e-723232ca50c8 after the blind Opus initial reviews of package lp-65ef1edd8fa7c600a0cb3ef8 (sessions run-lr5-opus-w19-65ef-a and run-lr5-opus-w19-65ef-b); this successor holds only the builder's study duty of art. 5.60.2, fourth paragraph. It is also the surviving record for the builder part of lk-a1d625f3-79d0-4e34-b239-901e1475357e (package lp-532444defb52af1c39d4d0dc, sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b), which is retired as MERGED into lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385 and this record. The operator's filling-material rule is held in lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.60.2: passages p-97408fb942e31a930f055341 and p-cc5c95b65a09fcd9425fc623; art. 5.60.1: passages p-6ff7f8fd95e7e24cd0dc8e2b and p-a9623a5508c473317d0b3977) list art. 5.60.2 and art. 5.60.1 in the version from 26 November 2022 (art. 5.60.1: undated version) with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Art. 5.60.1 (scope): the archived copies show no start date for its version ('(vanaf )'); its bracketed note says it was inserted by the decree of 31 May 2002, art. 4, in force 29 June 2002, and the chapter heading was replaced by the decree of 16 May 2014, art. 415, in force 4 October 2014 (table of contents passage p-1b493723d3a4f33914d905eb). A search of the 13 December 2026 Codex copy for references to chapter 5.60 found no transitional rule for existing installations.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","Open questions: (1) the study paragraph follows the paragraph allowing the permit to deviate from the free-use values (held in lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385); the text says 'for each filling' and does not limit the study to fillings that use deviating values, but whether it is meant only for such fillings was not resolved. (2) Actor: VLAREM II art. 5.60.2 names the builder (bouwheer), while VLAREBO art. 181, § 2 says the study for a pit filling is made on the instructions of the operator or owner and forms part of the rubric 60 permit application; how the two are reconciled is not settled by the texts and Flie does not choose a reading. The 'standaardprocedure' is set by the minister on OVAM's proposal (VLAREBO art. 181, § 1); its content is not archived and stays unknown, and OVAM web pages are not stated as law here. Which type of soil remediation expert (VLAREL art. 6, 6°, see lk-c99c7e32-635a-4bdd-a09a-cdbbe7574ec8) may draw up this study was not verified.","VLAREBO versions: art. 179 read in Codex version 1356552 (from 1 April 2019) and art. 181 in version 1526758 (from 2 June 2025), both open-ended with no future version archived; the Flemish government decree of 16 October 2026 does not amend them (its VLAREBO chapter amends arts. 62, 135, 137, 140, 155, 211 and 212 and inserts arts. 157/1 and 157/2). VLAREM II art. 5.60.3, § 2 read in the version from 1 April 2019. The same VLAREBO rule on the pit-filling study is held in lk-7e455415-2102-4648-a6b3-0dc6c10c05fb.","LR5 improvement 2026-12-16: blind Opus final review run-lr5-opus-w19-g5-fa (package lp-da82951d85919b9345f29e06) found the linked archived VLAREBO rules on the same study omitted (review -fb raised it as MINOR); verified in VLAREBO arts. 179 and 181, §§ 1-2 and VLAREM II art. 5.60.3, § 2, 2° and added as a condition and timing with quotations e10 to e13, the 'standard procedure' is now stated as ministerial (content unknown), the builder/operator-owner difference is an open question and a DEPENDS_ON link to lk-7e455415-2102-4648-a6b3-0dc6c10c05fb is added. The rubric 60 classification-list transition (art. 55, 21° and art. 68 of the decree of 21 June 2024, in force 8 April 2025) is added as a condition with quotations e14 to e16; the earlier statement that no transitional rule was found concerned chapter 5.60 only.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-37dc62ca-0e4e-40b6-bc7e-723232ca50c8","evidenceIds":["e1"],"note":"Atomic successor for the builder's study duty of art. 5.60.2, fourth paragraph."},{"type":"MERGED_FROM","target":"lk-a1d625f3-79d0-4e34-b239-901e1475357e","evidenceIds":["e1"],"note":"lk-a1d625f3-79d0-4e34-b239-901e1475357e stated the builder's study duty with the same quotation; its builder part is merged into this record."},{"type":"DEPENDS_ON","target":"lk-7e455415-2102-4648-a6b3-0dc6c10c05fb","evidenceIds":["e12","e13"],"note":"VLAREM II art. 5.60.3, § 2, 2° makes VLAREBO title III, chapter XIII applicable; art. 181, § 2, second paragraph (target record) makes the pit-filling receiving-land study part of the rubric 60 permit application."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3"],"note":"Latest start among the quoted parts: rubric 60 of the classification list (annex 1 of VLAREM II), which sets the scope, is archived in the version from 3 November 2026. The study duty in art. 5.60.2 is archived from 26 November 2022, art. 181 of VLAREBO from 2 June 2025, and rubric 60 was replaced from 8 April 2025, so the rule probably applied earlier. Art. 5.60.1 has no printed start date. An application filed before the new list started is decided under the older list (art. 68 of the decree of 21 June 2024)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb

- inputSha256: `8e85d76683f83b598c845165c2b718049d96082f043bd9d5c369143fd470335f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d2886907eabd4cafa052d4e6 (context), flemish-vlarem-ii-1995/p-e7ab73393f9f0c9301736f07 (cited), flemish-vlarem-ii-1995/p-4beac4dff9d1247884d9b24c (context), flemish-vlarem-ii-1995/p-cfe20bfdf5553c99b4fa38b5 (context), flemish-vlarem-ii-1995/p-fa528671d80c0aea1ba92a92 (cited), flemish-vlarem-ii-1995/p-614fecf30a5997f318af63b7 (cited), flemish-vlarem-ii-1995/p-95a7e2c043f2baf999519251 (cited), flemish-vlarem-ii-1995/p-f1cbfa6394d242593c42f759 (cited), flemish-vlarem-ii-1995/p-166c9b961ba257811e573b14 (context), flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb","kind":"obligation","title":"VLAREM II annex 5.28 (version from 1 October 2019), chapter II, binding through art. 5.28.2.3, § 2, a) and art. 5.28.4.3, § 2, 1°: manure silo minimum service life and the construction rules for steel, timber and foil constructions (at least 20 years for concrete, steel or timber constructions, 10 years for inner liner foils and 10 years for other constructions); steel and timber constructions must be strong, stable and tight and protected against corrosion or attack, with fasteners lasting as long as the rest of the construction, manure-tight joints and wall connections and protected below-ground parts; the inner liner foil meets chapter III","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e7ab73393f9f0c9301736f07","versionStart":"2019-10-01","quote":"De constructie van een mestsilo of delen ervan moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e7ab73393f9f0c9301736f07","versionStart":"2019-10-01","quote":"20 jaar voor betonnen, stalen of houten constructies;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e7ab73393f9f0c9301736f07","versionStart":"2019-10-01","quote":"10 jaar voor folieconstructies voor binnenafdichtingsfolies;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa528671d80c0aea1ba92a92","versionStart":"2019-10-01","quote":"Aansluitingen tussen stalen silowanden en de funderingsconstructie respectievelijk de grondplaat van de silo moeten zodanig zijn uitgevoerd dat de mestdichtheid van de aansluiting is verzekerd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-614fecf30a5997f318af63b7","versionStart":"2019-10-01","quote":"Houtconstructies moeten al de gewenste waarborgen bieden van stevigheid, stabiliteit en dichtheid en moeten voldoende beschermd zijn tegen aantasting door insekten, schimmels, weersinvloeden enz."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-95a7e2c043f2baf999519251","versionStart":"2019-10-01","quote":"Het foliemateriaal voor de toepassing van de binnenafdichting van een mestsilo moet voldoen aan de voorwaarden zoals bepaald in hoofdstuk III van deze bijlage."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1cbfa6394d242593c42f759","versionStart":"2019-10-01","quote":"Indien een ander materiaal dan hierboven werd beschreven, wordt aangewend voor de constructie van een mestsilo dient de degelijkheid van de voorgestelde uitvoering door een studie van deskundigen te worden aangetoond."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e7ab73393f9f0c9301736f07","versionStart":"2019-10-01","quote":"10 jaar voor overige constructies."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa528671d80c0aea1ba92a92","versionStart":"2019-10-01","quote":"Staalconstructies moeten al de gewenste waarborgen bieden van stevigheid, stabiliteit en dichtheid en moeten voldoende bestand en/of beschermd zijn tegen corrosie."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa528671d80c0aea1ba92a92","versionStart":"2019-10-01","quote":"Voor de toe te passen verbindingsmiddelen geldt dat deze een levensduur moeten bezitten die tenminste gelijk is aan die van de overige delen van de constructie."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa528671d80c0aea1ba92a92","versionStart":"2019-10-01","quote":"Verbindingen en aansluitingen tussen onderdelen van de constructie moeten zodanig zijn uitgevoerd dat op plaatsen, waar bij normaal gebruik druk van de meststof op de verbinding kan optreden, steeds de mestdichtheid is verzekerd."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa528671d80c0aea1ba92a92","versionStart":"2019-10-01","quote":"Voor de onder het maaiveld liggende delen van de constructie moet de bestendigheid tegen corrosie gedurende de voorgeschreven minimale levensduur voldoende verzekerd zijn."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-614fecf30a5997f318af63b7","versionStart":"2019-10-01","quote":"Voor de toe te passen verbindingsmiddelen geldt dat deze een levensduur moeten bezitten die tenminste gelijk is aan die van de overige delen van de constructie."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-614fecf30a5997f318af63b7","versionStart":"2019-10-01","quote":"Verbindingen en aansluitingen tussen onderdelen moeten zodanig zijn uitgevoerd dat op plaatsen, waar bij normaal gebruik druk van de meststof op de verbinding kan optreden, steeds de mestdichtheid verzekerd is. Hiertoe moeten verbindingen tussen hout en andere materialen steeds zijn uitgevoerd met daarvoor geschikte elastisch blijvende afdichtingsprofielen of -constructies met een levensduur die tenminste gelijk is aan de voorgeschreven levensduur van de overige delen van de constructie."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-614fecf30a5997f318af63b7","versionStart":"2019-10-01","quote":"Aansluitingen tussen houten silowanden en de funderingsconstructie respectievelijk de grondplaat van de silo, moeten zodanig zijn uitgevoerd dat de mestdichtheid van de aansluiting is verzekerd."},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-614fecf30a5997f318af63b7","versionStart":"2019-10-01","quote":"Voor de onder het maaiveld liggende delen van de constructie moet de bestendigheid tegen aantasting gedurende de voorgeschreven minimale levensduur voldoende verzekerd zijn."}],"actor":{"text":"The operator of a slurry store in a classified animal-manure installation (subrubric 28.2) or of a store for other liquid fertilisers (rubric 28.4), who must have the store built to these rules of good workmanship; the designer and builder carry them out.","evidenceIds":["e8","e10","e12"]},"action":{"text":"Design the silo so that its construction keeps meeting the requirements for at least the minimum service life. Steel constructions (§ 4): offer the required guarantees of strength, stability and tightness and be sufficiently resistant to and/or protected against corrosion; fasteners have a service life at least equal to that of the other parts; joints and connections between parts are manure-tight wherever manure can press on them in normal use; the connections between steel silo walls and the foundation or base slab are manure-tight; below-ground parts remain sufficiently resistant to corrosion for the prescribed minimum service life. Timber constructions (§ 5): offer the same guarantees and be sufficiently protected against attack by insects, fungi, weather and the like; fasteners as for steel; joints manure-tight where manure can press on them, with joints between timber and other materials always made with suitable permanently elastic sealing profiles or constructions lasting at least the prescribed service life of the other parts; the connections between timber silo walls and the foundation or base slab are manure-tight; below-ground parts remain sufficiently resistant to attack for the prescribed minimum service life. Foil (§ 6): the inner liner foil meets the conditions of chapter III.","evidenceIds":["e1","e16","e17","e18","e4","e19","e5","e20","e21","e22","e23","e6"]},"conditions":[{"text":"The rules bind through art. 5.28.2.3, § 2, a) for slurry stores of installations in subrubric 28.2, and through art. 5.28.4.3, § 2, 1° for stores of other liquid fertilisers (rubric 28.4), which are built under the control of an architect or one of the listed engineers.","evidenceIds":["e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"Other materials are allowed if an expert study demonstrates the design is sound.","evidenceIds":["e7"]},{"text":"Section 5.28.2 does not apply to animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 of the classification list (art. 5.28.2.1, § 1), so art. 5.28.2.3 does not make the annex binding for those stores.","evidenceIds":["e13"]}],"timing":[{"text":"For installations permitted before 1 October 2019, the obligations of art. 5.28.4.3, § 2 (stores of other liquid fertilisers) apply from 1 October 2022.","evidenceIds":["e15"]}],"quantities":[{"text":"At least 20 years for concrete, steel or timber constructions; 10 years for foil constructions for inner liner foils; 10 years for other constructions.","evidenceIds":["e2","e3","e14"]}],"limitations":["How the annex binds: annex 5.28 has no force of its own. Art. 5.28.2.3, § 2, a) (version from 1 October 2019) requires every slurry store (opslagplaats voor mengmest) of an installation in subrubric 28.2 (storage of animal manure, art. 5.28.2.1, § 1) to be built according to the rules of good workmanship of annex 5.28 (chapter 1 manure cellar, chapter 2 manure silo, chapter 3 foil basin or manure bag); art. 5.28.4.3, § 2, 1° does the same for stores of other liquid fertilisers (rubric 28.4), built under the control of an architect or one of the engineers it lists. Chapters I to III are therefore binding conditions on the operator of those stores, not a recommendation; a) names no alternative code, and departures rest on the annex's own expert-study clauses or on the environmental permit. Art. 5.28.2.3, § 9 applies only § 2, b) to f) to slurry stores that already existed (from 1 January 1998), so a) and the annex do not reach those by that route. A contractor is bound only through the operator's order; the text sets no duty on the builder as such.","Scope gap, added on review: art. 5.28.2.1, § 1 takes animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 (rubric 9, governed by chapter 5.9; the rubric text was not read here) out of section 5.28.2, so art. 5.28.2.3 does not make annex 5.28 binding for them. For those stores art. 5.9.2.3, § 2 (version from 23 February 2017 in the saved copy) still refers to 'bijlage 5.9., hoofdstuk 1 of 2', an annex the saved copy shows as repealed on 1 October 2019. Whether annex 5.28 binds for manure stores attached to such an installation is not settled by the saved texts and is a question for a human.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","LR5 improvement 2026-12-23: after two blind Opus reviews (claude-w25-rev-a and -b), the third minimum service life of annex 5.28, chapter II, § 1 (10 years for other constructions) and the transitional date of art. 5.28.4.3, § 2, last paragraph (1 October 2022 for installations permitted before 1 October 2019) were added from the same archived passages.","LR5 improvement 2026-12-24: after blind Opus final review claude-w25-rev-a (package lp-b2d6855188f44e650d6fb369, finding f1), annex 5.28, chapter II, §§ 4 and 5 are now stated completely (strength, stability and tightness, corrosion resistance or protection against attack, fastener service life, manure-tight joints with elastic sealing for timber, wall-foundation connections and below-ground parts) from the same archived passages, so the record no longer quotes them only in part. They are kept in this record because, like § 1, they bind the same operator through the same articles. §§ 2 and 3 (foundations or base slab, and concrete or masonry) say only that these 'kunnen' be built under the rules of chapter I; they are not stated here.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e1","e4","e5","e6","e7","e9","e11"],"note":"Start of the archived versions of annex 5.28 and of arts. 5.28.2.3 and 5.28.4.3 of VLAREM II, printed in the Codex Vlaanderen text. For stores of other liquid fertilisers in installations permitted before 1 October 2019 the duties of art. 5.28.4.3, § 2, apply only from 1 October 2022 (last sentence of that paragraph). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-07171c69-110c-40e4-ab0c-69b5fa1d6882

- inputSha256: `ddc8583203bfd4577760974e9ac86a36f75ad2b2c0bdc52e6d42360b851a553f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-5e16bd475214ec7e16606597 (context), flemish-vlarem-ii-1995/p-96c670cf8f08b43a3ea7fe58 (cited), flemish-vlarem-ii-1995/p-da4e59eb4615ddfcd60b4639 (context), flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (cited), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (context), flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-59d3933244af80437ad06d9b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5c0d9e370c39e0b3a60adb8a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-61371e13016bacd8fedfe83b (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4ca230b1b45025fe312cb2ee (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-c58a930106ad01ecd8b01e38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-07171c69-110c-40e4-ab0c-69b5fa1d6882","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 3, 2° and 3° (version from 1 January 2026): to keep any leaks to the strict minimum, refrigeration installations, heat pumps and accessories are maintained to EN 378 or an equivalent code of good practice and, depending on use, regularly examined by a competent refrigeration technician; the results are entered in a register open to the supervising official; the environmental permit may set the modalities and frequency of the examinations","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f587e773f780f5c9fe9d66f","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)][en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9250e64cd084b951f8e0775","quote":"5.16.3.3. (01/01/2026 - ...)"},{"id":"e10","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4ca230b1b45025fe312cb2ee","versionId":"1533300","versionStart":"2026-12-12","quote":"\"bevoegde koeltechnicus\" : een technicus die is aangewezen om werkzaamheden aan koelinstallaties en warmtepompen op een verantwoorde manier uit te voeren, ofwel rechtstreeks door de exploitant, ofwel door het koeltechnisch bedrijf dat werkzaamheden aan de koelinstallatie of de warmtepomp uitvoert. Bij het uitvoeren van de werkzaamheden aan koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen als vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, en artikel 6.8.1.1, beschikt de bevoegde koeltechnicus bovendien over een erkenning als koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL voor de desbetreffende categorie I, II, III of IV;"}],"actor":{"text":"Operator of the refrigeration installation or heat pump.","evidenceIds":["e2","e5"]},"action":{"text":"To keep any leaks to the strict minimum, maintain the refrigeration installations, heat pumps and accessories to EN 378 or an equivalent code of good practice and have them examined regularly, depending on use, by a competent refrigeration technician; enter the results of the examinations in a register open to the supervising official.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Section 5.16.3 applies to the classified establishments of sub-rubric 16.3 of the classification list. Art. 6.8.1.2, fourth subparagraph, applies § 3, 1° to 3°, also to fixed installations of section 6.8.1 (non-classified stationary refrigeration installations and heat pumps) using fluorinated greenhouse gases or ozone-depleting substances, except hermetically sealed systems of 500 W installed motive power or less.","evidenceIds":["e5","e6","e7","e8"]},{"text":"A 'competent refrigeration technician' (bevoegde koeltechnicus, art. 1.1.2) is a technician designated, by the operator or by the refrigeration company doing the work, to work responsibly on refrigeration installations and heat pumps. For the work of art. 5.2.2.5.2, § 9, art. 5.16.3.3, § 1bis, and art. 6.8.1.1 on installations with fluorinated greenhouse gases or ozone-depleting substances, that technician must also hold the recognition as refrigeration technician of VLAREL art. 6, 2°, e), for the category concerned.","evidenceIds":["e10"]},{"text":"The environmental permit for operating the classified establishment or activity may specify the modalities and frequency of the examinations.","evidenceIds":["e4"]}],"timing":[{"text":"Version from 1 January 2026, still the version listed in the Codex copy of the versions in force on 13 December 2026.","evidenceIds":["e1","e9"]}],"limitations":["§ 3 is written in the passive and does not name who must act. The operator is read as the actor because section 5.16.3 sets conditions for operating the installation; duties of the refrigeration company or technician under other provisions are not covered here.","'Regelmatig' (regularly) is not defined; without a frequency in the permit it is UNKNOWN. How the permit rule of 3° works for an installation without an environmental permit is not stated and is UNKNOWN.","Maintenance, examination and register stay in one record because the text gives them one aim and the register records the results of these examinations; point 3° only details the same examinations. The aim is quoted; the text does not say that no leak may occur.","The standard EN 378 is not archived and was not read. § 3, 4° (inspection of air-conditioning systems above 70 kW) is not covered here.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); article 5.16.3.3 is shown in the version 'vanaf 2026-01-01'. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 shows the same version and the same wording of § 3, 1° to 3°. Later amendments and the Belgian Official Gazette were not checked.","The extension to non-classified installations is stated in lk-d21f2907-e579-4274-b4ee-6bf044251d45. Whether a given installation is classified was not assessed. The EU F-gas rules apply in parallel.","LR5 improvement 2026-12-23: split from lk-321b50e7-4590-42b1-a1cf-13bb53df0368; states only maintenance, regular examination and the register of § 3, 2°, with the permit power of § 3, 3°.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-321b50e7-4590-42b1-a1cf-13bb53df0368","evidenceIds":["e2"],"note":"Atomic successor: maintenance, regular examination and the register of § 3, 2°, with the permit power of § 3, 3°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e10"],"note":"Latest start among the quoted parts: art. 1.1.2 of VLAREM II, which defines the competent refrigeration technician, is archived in the version from 12 December 2026; the version from 11 December 2026 has the same definition. The maintenance and examination duty in art. 5.16.3.3, § 3, is archived from 1 January 2026 and probably applied earlier. Art. 5.16.3.1 has no printed start date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b

- inputSha256: `54d1bdf10703a9626803fcbdda66a12286f371e31bb80510330a3b2938b7b230`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context), flemish-vlarel-2010/p-14aee1e494f1d917ca142080 (cited), flemish-vlarel-2010/p-e9fe6adf8511efc897f52738 (cited), flemish-vlarel-2010/p-68ecd8b3f86c39cf703d3649 (context), flemish-vlarel-2010/p-12ac68192c4242feb91982df (context), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (cited), flemish-vlarel-2010/p-7fc6019a34d12a819c34a36c (context), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarel-2010/p-ae87c213ab2f86a7df251f40 (cited), flemish-vlarel-2010/p-62eea6bc0b13542b0a4da616 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b","kind":"definition","title":"VLAREL art. 6, 7°, a), and second subparagraph (wording from 1 January 2026; unchanged on 11 December 2026 and 1 January 2027): a drilling company (boorbedrijf) is recognised for one or more disciplines: 1) dewatering including test dewatering (rubric 53.1, 1°), 2) other groundwater extractions shallower than 500 m, 3) stability and geotechnical borings except those of rubrics 55.2 and 55.3, 4) vertical borings of rubric 55.1 and borings under its exception, 5) other borings; borings under the Soil Decree, foundation borings, drainages, hand borings and horizontal borings that need no permit are excluded from all disciplines; holders of any discipline are also recognised to build and change piezometers; the competent authority is the VMM","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);\nb) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-e9fe6adf8511efc897f52738","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-ae87c213ab2f86a7df251f40","versionStart":"2027-01-01","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"}],"actor":{"text":"A company that drills for dewatering, groundwater extraction, geotechnical or stability investigation, vertical boreholes (such as closed geothermal loops of rubric 55.1) or other borings in Flanders.","evidenceIds":["e1"]},"action":{"text":"Recognition as a drilling company is granted per discipline: 1) dewatering, including test dewatering; 2) other groundwater extractions of less than 500 m depth; 3) stability and geotechnical borings except those of rubrics 55.2 and 55.3; 4) vertical borings of rubric 55.1 and borings falling under its exception, in both cases except the borings of point 3); 5) other borings.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Holders of any of these disciplines are also recognised to build, change and convert piezometers (peilputten).","evidenceIds":["e7"]},{"text":"The competent authority is the entity within the Flanders Environment Agency (VMM) competent for recognising drilling companies.","evidenceIds":["e8"]}],"exceptions":[{"text":"Excluded from all disciplines: borings under the Soil Decree and its implementing decrees, foundation borings, drainages, hand borings, and horizontal borings in so far as they need no permit.","evidenceIds":["e1"]}],"limitations":["Geothermal drilling is not named as such; that closed vertical ground loops fall under rubric 55.1 (discipline 4) is an assumption based on VLAREM II, not verified here.","Existing propositions on VLAREM II (lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697) quote an annex that refers geotechnical borings to 'artikel 6, 7°, c)'; in the current VLAREL, geotechnical borings are discipline 7°, a), 3), and 7°, c) is the fire-protection company. The VLAREM reference appears outdated.","Whether the 'foundation borings' exclusion covers piling, ground anchors or soil-mix work by a construction company was not determined; the text gives no definition.","Annex numbering of disciplines a), 1) to 5) is relied on by VLAREM II arts. 5.53.1.2, 5.53.6.1.2, 5.55.1.2 and 6.9.1.1 (existing propositions).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): art. 6, 7°, a), with its discipline list and the second subparagraph on piezometers keeps the same wording in the art. 6 version from 11 to 31 December 2026 (passages p-2c1c256e6620333a0ccd02fe, p-9b5e68cee2f72f0f9e49c5c4, p-6c68374504d9888f251e54f2, p-adf5222c998169ea3903e6c8 and p-0783415fc995ea87fa41d188) and in the art. 6 version from 1 January 2027 (passages p-d62194cccf309d6badd7ce17, p-90dca65d0595dbe20a64e255, p-8cf2fac7aba6445c6e654217, p-ae87c213ab2f86a7df251f40 and p-62eea6bc0b13542b0a4da616); the only changes to art. 6 in those versions are point 5°, b) (air laboratory, new legal basis from 11 December 2026), point 3° (environmental coordinators and verifiers, without content from 1 January 2027) and the reference in point 4°, a) (from 1 January 2027); art. 4, § 1, 43°, f), keeps the same wording in the art. 4 version from 1 January 2027 (passages p-10feb13475555b3adcffdb45, p-2bdcd3c7fe1ec29387601495, p-dd21ee0031dfe004fad89eaa and p-70776ac28a89af87a215d368), whose only change is that § 1, 43°, a) no longer names art. 6, 3° (environmental coordinators). No successor proposition is needed because the quoted wording does not change.","LR5 improvement 2026-12-23: the action now states that both items of discipline 4) except the borings of point 3) (e5). In point 7°, a) the words 'voor zover die niet vergunningsplichtig zijn' follow 'horizontale boringen'; this record reads them as qualifying only horizontal borings, but the text can also be read as qualifying the whole list of excluded borings (e1); the archived text does not settle which reading applies.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e7","e9"],"note":"Start of the version of art. 6 of VLAREL printed in the Codex Vlaanderen text, the latest start among the quoted parts; art. 4 is archived from 2 March 2025. The quoted version of art. 6 ended on 10 December 2026, but the versions from 11 December 2026 and 1 January 2027 repeat the quoted points, so the rule continues. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version ends in December 2026, but the version from 1 January 2027 repeats the quoted wording and has no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3bc1cc3b-9b9a-4bbb-831d-10d7a0ef513e

- inputSha256: `c1a22e22d737362ec51612edc78171c96d599647329bd0d2eafdb1f55e417518`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context), flemish-vlarel-2010/p-8f738a2e8fa9d17bc400da3b (context), flemish-vlarel-2010/p-092a2bc275e1c228fb9e8f81 (cited), flemish-vlarel-2010/p-880b45f9edff0c1fba40ae8a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3bc1cc3b-9b9a-4bbb-831d-10d7a0ef513e","kind":"obligation","title":"VLAREL art. 53/6, 7°, last clause (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027): a recognised drilling company complies with the applicable environmental conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"en houdt zich aan de geldende milieuvoorwaarden;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-092a2bc275e1c228fb9e8f81","versionStart":"2027-01-01","quote":"en houdt zich aan de geldende milieuvoorwaarden;"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e1"]},"action":{"text":"Comply with the applicable environmental conditions.","evidenceIds":["e2"]},"limitations":["Point 7° does not name the applicable environmental conditions; they follow from other rules that were not researched for this record. Art. 53/6, 10° (lk-8f0471c2-10cd-4495-aada-9e140a4ccad0) requires the drilling company to inform the client of the obligations linked to the applicable environmental conditions. The other requirements of point 7° are stated in lk-fd4a0faa-9d28-47a8-a6e6-17107fe3d7cb (prior start notification through the Databank Ondergrond Vlaanderen) and lk-f6c7c6fc-4270-4b90-8d9e-3153d9a4a57a (permit or acknowledgement precondition).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 23 December 2026 in the same saved Codex copy): the quoted point keeps the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b).","LR5 improvement 2026-12-24: split from lk-a7efa27e-7c78-4477-b590-80aabb1616fc, which two blind Opus initial reviews of package lp-40ec0ace09328048f9a833ae (claude-w25-rev-a and claude-w25-rev-b) found joined three requirements of art. 53/6, 7° with different scopes and triggers (permit or acknowledgement precondition for works on classified installations, prior start notification of all drilling and backfilling works, compliance with the applicable environmental conditions); this record states only the clause on the applicable environmental conditions. Quotations re-checked against the archived VLAREL text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a7efa27e-7c78-4477-b590-80aabb1616fc","evidenceIds":["e2"],"note":"Successor for art. 53/6, 7°, last clause (applicable environmental conditions)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e3"],"note":"Start of the version of art. 53/6 of VLAREL printed in the Codex Vlaanderen text. That version ends on 31 December 2026, but the version from 1 January 2027 repeats the quoted clause, so the rule continues. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version ends in December 2026, but the version from 1 January 2027 repeats the quoted wording and has no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3e4faffe-5471-4a74-91c7-0e3c05682fe8

- inputSha256: `13410eb4716ae51361c765c83cda7038b01991e3ab3f992a250214e065fe74df`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-a24c2252bf52bf39e24ac122 (context), flemish-vlarel-2010/p-75218895d2230b033e383519 (cited), flemish-vlarel-2010/p-0cafff3531c292a2941c89a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e4faffe-5471-4a74-91c7-0e3c05682fe8","kind":"obligation","title":"VLAREL art. 39/1, first subparagraph, 2° (wording from 1 January 2026): a recognised airco-energy expert carries out the inspection of VLAREM II art. 5.16.3.3, § 3, 4° correctly and interprets its results correctly","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"De erkende airco-energiedeskundige, vermeld in artikel 6, 1°, f) :"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"2° voert de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM correct uit en interpreteert de resultaten correct;"}],"actor":{"text":"A recognised airco-energy expert (art. 6, 1°, f)).","evidenceIds":["e1"]},"action":{"text":"Carry out the inspection of VLAREM II art. 5.16.3.3, § 3, 4° correctly and interpret its results correctly.","evidenceIds":["e3"]},"limitations":["Art. 39/1 is archived only in its version from 1 January 2026 (passage p-75218895d2230b033e383519).","Point 2° does not itself set out what a correct inspection or interpretation requires; VLAREM II art. 5.16.3.3 was not read for this record. Under art. 58/1, § 2 the competent division may have these inspections checked (lk-f574fa51-cbd1-40d1-b654-136d5223491c).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-24: split from lk-20c462d7-0f4b-4a55-8d2d-4d39dd15d0e4, which two blind Opus initial reviews of package lp-40ec0ace09328048f9a833ae (claude-w25-rev-a and claude-w25-rev-b) found joined separately numbered use requirements of art. 39/1, first subparagraph, with different triggers; this record states only point 2° (correct execution of the inspection and correct interpretation of its results); point 1° (showing the equipment on request) is stated in lk-d13cf250-056c-449a-9501-53c9c0829291. Quotations re-checked against the archived VLAREL text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-20c462d7-0f4b-4a55-8d2d-4d39dd15d0e4","evidenceIds":["e3"],"note":"Successor for art. 39/1, first subparagraph, 2°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1"],"note":"Start of the version of art. 39/1 of VLAREL printed in the Codex Vlaanderen text, the only archived version of that article. The amending decree is not archived for this article. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2

- inputSha256: `085878e9326bdf8e4fa8f774f5bffce290bf43fdc7eb30713c277b9b5108db20`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-eeeb36bf7260f9a9679f5e85 (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (cited), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (context), flemish-vlarel-2010/p-841d56a1f20c4cf7b72c1a7b (context), flemish-vlarel-2010/p-9f4d0be9119fdb71d977fa93 (cited), flemish-vlarel-2010/p-78a9dbd97cd93248c61dad91 (context), flemish-vlarem-ii-1995/p-37ed6edf26a1bee103b19837 (context), flemish-vlarem-ii-1995/p-fa8179b1028bdebef5ca8ad2 (cited), flemish-vlarem-ii-1995/p-6801b64f63f57aeeec3b6f4c (context), flemish-vlarel-2010/p-83e16c23e7ac83f2788a7f4f (context), flemish-vlarel-2010/p-210680f2eccc32b92194e441 (cited), flemish-vlarel-2010/p-c46f0930d183e4fce62e0d72 (context), flemish-vlarem-ii-1995/p-fbde868f384bd1aa340a49c3 (context), flemish-vlarem-ii-1995/p-9560cc6c4357d024c490cfce (cited), flemish-vlarel-2010/p-cdda0e62ad1fd1fad6b85136 (context), flemish-vlarel-2010/p-d62194cccf309d6badd7ce17 (cited), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2","kind":"definition","title":"VLAREL art. 6, 1°, c), and art. 11, 1°, with VLAREM II art. 1.3.1.1, § 2 (environmental expert in the discipline noise and vibration): an individually recognised expert must be a natural person (art. 11, 1°), while bodies recognised under the royal decree of 2 April 1974 are recognised by right within the noise subdomain only for testing and checking devices (art. 91, § 2); the recognition covers one or both subdomains — noise: acoustic investigations, drawing up and supervising remediation plans under VLAREM II annexes 4.5.2 and 4.5.3, and testing or checking devices and installations that can cause noise or are meant to measure it or remedy its nuisance, optionally also noise-damping or absorbing devices; vibration: vibration measurements, remediation plans and testing devices that cause vibrations or measure or remedy them; for acoustic investigations and remediation plans required by VLAREM II environmental or permit conditions, VLAREM II means an expert recognised in the subdomain noise","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-9f4d0be9119fdb71d977fa93","versionStart":"2013-05-03","quote":"De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c) :\n1° een natuurlijke persoon zijn;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa8179b1028bdebef5ca8ad2","versionStart":"2019-04-01","quote":"wordt met een milieudeskundige in de discipline geluid en trillingen bedoeld : een milieudeskundige in de discipline geluid en trillingen, deeldomein geluid, erkend volgens het besluit van de Vlaamse Regering van 19 november 2010"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-210680f2eccc32b92194e441","versionStart":"2013-05-03","quote":"Die erkenning geldt niet voor het opstellen en begeleiden van saneringsplannen als vermeld bijlage 4.5.3 van titel II van het VLAREM."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"ART. 6. (vanaf 2026-12-11 tot 2026-12-31)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9560cc6c4357d024c490cfce","versionStart":"2019-04-01","quote":"ART. 1.3.1.1. (vanaf 2019-04-01)"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-210680f2eccc32b92194e441","versionStart":"2013-05-03","quote":"§ 2. De lichamen, erkend met toepassing van het koninklijk besluit van 2 april 1974 houdende de voorwaarden en modaliteiten voor de erkenning van de laboratoria en lichamen die, in het kader van de bestrijding van de geluidshinder, belast zijn met het beproeven van en de controle op apparaten en inrichtingen, zijn binnen de perken van hun erkenning erkend binnen het deeldomein geluid voor het beproeven en controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te dempen, op te slorpen, te meten of de hinder ervan te verhelpen."},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-d62194cccf309d6badd7ce17","versionStart":"2027-01-01","quote":"c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :"}],"actor":{"text":"An environmental expert in the discipline noise and vibration recognised under VLAREL art. 6, 1°, c), who must be a natural person.","evidenceIds":["e1","e5"]},"action":{"text":"Is recognised for the subdomain noise (acoustic investigations, remediation plans under VLAREM II annexes 4.5.2 and 4.5.3, testing or checking noise-causing and noise-measuring or nuisance-remedying devices), the subdomain vibration (vibration measurements, remediation plans, testing vibration-causing and vibration-measuring or remedying devices), or both.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Testing or checking noise-damping or noise-absorbing devices is an optional part of the noise subdomain.","evidenceIds":["e3"]},{"text":"Where VLAREM II environmental or permit conditions require acoustic investigations or remediation plans, the expert meant is one recognised in the subdomain noise.","evidenceIds":["e6"]}],"exceptions":[{"text":"Bodies recognised under the royal decree of 2 April 1974 are recognised within the noise subdomain for testing and checking devices only, not for drawing up and supervising remediation plans under VLAREM II annex 4.5.3 (VLAREL art. 91, § 2).","evidenceIds":["e11","e7"]}],"timing":[{"text":"Art. 6 quoted in its version from 11 to 31 December 2026 (the version from 1 January to 10 December 2026 and the version from 1 January 2027 have the same point 1°, c)); VLAREM II art. 1.3.1.1 wording from 1 April 2019.","evidenceIds":["e8","e10"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Evidence also from the consolidated VLAREM II copy (flemish-vlarem-ii-1995, SHA-256 1acee144…dedbe744c, version of art. 1.3.1.1 from 1 April 2019). Whether a construction site, a crushing installation or another activity of the company needs an acoustic investigation or vibration measurement depends on VLAREM II chapter 4.5, sectoral conditions, the permit or municipal rules, none of which were read for this proposition.","The special recognition conditions of art. 11, 2°-3° (degree, three or five years of experience, training on annex 9 topics) and the transitional art. 91, § 1, were read but not restated because they bind the expert, not the company hiring it.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Successor wording (checked 10 December 2026 in the same saved Codex copy): art. 6, 1°, c), keeps the same wording in the art. 6 version from 11 to 31 December 2026 (passages p-2c1c256e6620333a0ccd02fe, p-9b5e68cee2f72f0f9e49c5c4, p-6c68374504d9888f251e54f2, p-adf5222c998169ea3903e6c8 and p-0783415fc995ea87fa41d188) and in the art. 6 version from 1 January 2027 (passages p-d62194cccf309d6badd7ce17, p-90dca65d0595dbe20a64e255, p-8cf2fac7aba6445c6e654217, p-ae87c213ab2f86a7df251f40 and p-62eea6bc0b13542b0a4da616); the only changes to art. 6 in those versions are point 5°, b) (air laboratory, new legal basis from 11 December 2026), point 3° (environmental coordinators and verifiers, without content from 1 January 2027) and the reference in point 4°, a) (from 1 January 2027). No successor proposition is needed because the quoted wording does not change.","LR5 improvement 2026-12-23: the art. 6 quotations (e1 to e4, e8) now cite the art. 6 version in force on 23 December 2026 (from 11 to 31 December 2026, passage p-2c1c256e6620333a0ccd02fe) instead of the version that ended on 10 December 2026; the quoted words are identical. The title no longer says without qualification that the recognition is held by a natural person: art. 11, 1° binds the individually recognised expert and art. 91, § 2 (e11) recognises bodies of the royal decree of 2 April 1974 within the noise subdomain for testing and checking devices only.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e1","e12"],"note":"Latest start among the quoted parts: art. 6 of VLAREL is quoted in the version from 11 to 31 December 2026. The archived versions from 1 January 2026 and from 1 January 2027 have the same point 1°, c), so the rule applied earlier and continues after 2026. Arts. 11 and 91 of VLAREL are archived from 3 May 2013 and art. 1.3.1.1 of VLAREM II from 1 April 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version ends in December 2026, but the version from 1 January 2027 repeats the quoted wording and has no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7

- inputSha256: `8b8db24ef060824c06b0136c9c33c63f0bfd065ef733b5b2b87dc68f5f5ab5ec`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-adf5222c998169ea3903e6c8 (context), flemish-vlarel-2010/p-0783415fc995ea87fa41d188 (cited), flemish-vlarel-2010/p-06cb8a8db25aa51358e0f49c (context), flemish-vlarel-2010/p-97f81b3139c4262e6cef0788 (cited), flemish-vlarel-2010/p-44a5a9eaff3948a206206839 (context), flemish-vlarel-2010/p-dc930ebbf9c2aa058e2e4f90 (context), flemish-vlarel-2010/p-526068b0af03f07f67f4407e (cited), flemish-vlarel-2010/p-3055dffbba9b9d5451d8814c (cited), flemish-vlarel-2010/p-43c656f01510132aba3e3a4d (context), flemish-vlarel-2010/p-7a638b41063392e22465d023 (context), flemish-vlarel-2010/p-396accb1a31fa2a2c575874f (cited), flemish-vlarel-2010/p-f8e0d81f68f9bcd790a21191 (context), eu-fgas-certification-implementing-regulation-2024-2215/p-fde56b28a1cff9f1f50d0f17 (context), eu-fgas-certification-implementing-regulation-2024-2215/p-5d04eb0b383c6b31cff47666 (cited), eu-fgas-certification-implementing-regulation-2024-2215/p-d4321230bb365cd07d0fc5d8 (context), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarel-2010/p-ae87c213ab2f86a7df251f40 (cited), flemish-vlarel-2010/p-62eea6bc0b13542b0a4da616 (context), flemish-vlarel-2010/p-e4bd613e027208511758215f (context), flemish-vlarel-2010/p-4e9e00198ad5a2a7f8c7170b (cited), flemish-vlarel-2010/p-f3fa961199e40ec881d162ff (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7","kind":"obligation","title":"VLAREL arts. 6, 7°, b), 8, 25/4 and 32, §§ 2 and 3 (art. 6 wording from 11 to 31 December 2026; art. 25/4 from 5 September 2016; art. 8 from 4 October 2014; art. 32 from 2 March 2025 to 31 December 2026; the cited parts of arts. 6 and 32 unchanged in their versions from 1 January 2027): a refrigeration company (koeltechnisch bedrijf, under VLAREM II arts. 5.16.3.3, § 1bis, and 6.8.1.1) is recognised by right if it employs at least one recognised refrigeration technician and enough of them for its expected volume of work, proves that the needed instruments and procedures are available and has passed an inspection by a recognised inspection body that checks these conditions, or if it holds a valid certificate obtained in another Belgian region or EEA state under art. 6 of Regulation (EU) 2015/2067 (with a translation where needed); the recognition takes effect only when its use is notified with the annex 19 data, and does not apply where the general recognition conditions of art. 8 are not met","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-0783415fc995ea87fa41d188","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-97f81b3139c4262e6cef0788","versionStart":"2016-09-05","quote":"1° minstens één erkende koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, in dienst hebben;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-97f81b3139c4262e6cef0788","versionStart":"2016-09-05","quote":"2° voldoende erkende koeltechnici als vermeld in artikel 32, § 2, eerste lid, 7°, in dienst hebben om het verwachte activiteitenvolume te halen;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-97f81b3139c4262e6cef0788","versionStart":"2016-09-05","quote":"3° het bewijs leveren dat de nodige instrumenten en procedures beschikbaar zijn voor de erkende koeltechnicus, vermeld in artikel 32, § 2, eerste lid, 7° ;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-97f81b3139c4262e6cef0788","versionStart":"2016-09-05","quote":"4° met goed gevolg gekeurd zijn door een erkende keuringsinstelling als vermeld in artikel 32, § 2, eerste lid, 14°, waarbij de voorwaarden, vermeld in punt 1° tot en met 3°, nagegaan worden."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :\na) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;\nb) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling."},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-3055dffbba9b9d5451d8814c","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-396accb1a31fa2a2c575874f","versionStart":"2014-10-04","quote":"1° de aanvrager van de erkenning en, in voorkomend geval, de natuurlijke personen waarvan de identiteit moet worden vermeld in de aanvraag, hebben in de periode van drie jaar die de erkenningsaanvraag voorafgaat, in een lidstaat van de Europese Economische Ruimte geen strafrechtelijke veroordeling opgelopen voor overtredingen van de milieuwetgeving die verband houden met het gebruik van de erkenning;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-396accb1a31fa2a2c575874f","versionStart":"2014-10-04","quote":"2° in de periode van twee jaar die de erkenningsaanvraag voorafgaat, werd geen erkenning van de aanvrager met hetzelfde voorwerp opgeheven met toepassing van artikel 54, §1, 2°, wegens de schending van een of meer van de algemene of bijzondere gebruikseisen van de erkenning."},{"id":"e12","sourceId":"eu-fgas-certification-implementing-regulation-2024-2215","passageId":"p-5d04eb0b383c6b31cff47666","quote":"Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening en worden gelezen volgens de concordantietabel in bijlage II."},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-ae87c213ab2f86a7df251f40","versionStart":"2027-01-01","quote":"b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;"},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-4e9e00198ad5a2a7f8c7170b","versionStart":"2027-01-01","quote":"12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :\na) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;\nb) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-0235126e-035f-4369-bd17-710737d820c2","evidenceIds":["e2","e6"],"note":"Atomic successor for the refrigeration company's recognition by right (arts. 25/4 and 32, §§ 2 and 3, with art. 8)."}],"actor":{"text":"A company that has refrigeration technicians install, maintain, repair or decommission stationary refrigeration installations or heat pumps with fluorinated greenhouse gases or ozone-depleting substances and therefore must be a recognised refrigeration company (art. 6, 7°, b)).","evidenceIds":["e1"]},"action":{"text":"To be recognised by right as a refrigeration company: employ at least one recognised refrigeration technician and enough of them for the expected volume of activity, prove that the needed instruments and procedures are available to them, and pass an inspection by a recognised inspection body that checks these three conditions (art. 32, § 2, first subparagraph, 12°, a), with art. 25/4).","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Alternative route (art. 32, § 2, first subparagraph, 12°, b)): a company that obtained a valid certificate in another Belgian region or another EEA state under art. 6 of Regulation (EU) 2015/2067 is also recognised by right. It must hold a translation of the certificate into Dutch, French, German or English if the certificate was issued in another language, and present the certificate (and any translation) to the competent department when notifying the use of the recognition.","evidenceIds":["e6","e7"]},{"text":"Regulation (EU) 2015/2067 was repealed by Commission Implementing Regulation (EU) 2024/2215, whose art. 11 reads references to the repealed regulation as references to 2024/2215 according to the correlation table of its annex II, in which art. 6 corresponds to art. 6. VLAREL still names 2015/2067; a certificate for legal persons issued under art. 6 of 2024/2215 therefore falls under the same reference as read through art. 11.","evidenceIds":["e6","e12"]}],"exceptions":[{"text":"Art. 32, § 3: the recognition by right does not apply to anyone who does not meet the general recognition conditions of art. 8, namely that (1°) the applicant and, where applicable, the natural persons whose identity must be stated in the application have not, in the three years before, been criminally convicted in an EEA state for breaches of environmental legislation linked to the use of the recognition, and (2°) no recognition of the applicant with the same object was revoked in the two years before under art. 54, § 1, 2°, for breach of the general or special conditions of use.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"The recognition by right takes effect on the date its use is notified to the competent department and the identification data of annex 19 (which for a legal person include staff identification data and their recognitions) are provided.","evidenceIds":["e8"]}],"limitations":["VLAREM II art. 6.8.1.1 (proposition lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69) and art. 5.16.3.3, § 1bis (proposition lk-f64d21e3-c05c-452a-a406-279fc0d93d6c) require the company employing a technician who installs, maintains, repairs or decommissions such installations to be a recognised refrigeration company; this record only states how the company qualifies by right. The twin record for the individual technician is lk-253a81e8-61cd-470c-af0b-98a65d0cf544.","Not covered here: the duties of the recognised inspection body after a successful inspection (art. 53/9, 3° and 4°; successor lk-d1de7dd0-70e4-484d-b139-2f293d301d85), and the power of the competent department under art. 58/1, § 4 (wording from 1 July 2024, passage p-51b97d46d0a78c39a0e3e32e) to have the use of the recognition as refrigeration technician or refrigeration company, and installations they worked on, checked at any time by a designated inspection body; that power is context only and has no own record yet.","Art. 8 applies to the person applying; how the competent department checks the art. 8 conditions for a recognition by right, which is not applied for but notified, is not stated in the cited text and is unknown.","The repeal of Regulation 2015/2067 by Implementing Regulation 2024/2215 (source eu-fgas-certification-implementing-regulation-2024-2215; annex II correlation table, passage p-d4321230bb365cd07d0fc5d8) does not change the VLAREL wording; whether a certificate obtained under 2015/2067 before the repeal remains valid for this route depends on the issuing state's rules and was not checked.","Annex 19 identification data include national register numbers of natural persons; storing such data in Flie is a personal-data question outside this proposition.","For Flie, a recognition number, certificate category or certificate date can only be stored as the company's own unvalidated data; Flie cannot confirm a recognition with the competent authority and must not present it as verified.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy, rechecked 16 December 2026): art. 6, 7°, b), is quoted from the art. 6 version from 11 to 31 December 2026 (the wording is the same as in the version from 1 January to 10 December 2026, passage p-e9fe6adf8511efc897f52738) and keeps it in the version from 1 January 2027 (passage p-ae87c213ab2f86a7df251f40); art. 32, § 2, 12°, the subparagraph on when the recognition by right takes effect, the translation subparagraph and § 3 keep the same wording in the art. 32 version from 1 January 2027 (passages p-e4bd613e027208511758215f, p-4e9e00198ad5a2a7f8c7170b and p-f3fa961199e40ec881d162ff). No successor record is needed for 1 January 2027 because the quoted wording does not change.","LR5 improvement 2026-12-16: split from the compound record lk-0235126e-035f-4369-bd17-710737d820c2 after the blind Opus initial reviews of package lp-51f56700dad27fb6d14ed164 (sessions run-lr5-opus-w16-51f5-a and -b); added the art. 32, § 3 exclusion with the art. 8 general conditions, the translation and presentation requirement for the other-region/EEA route, and the repeal of Regulation 2015/2067 by Implementing Regulation 2024/2215 with its art. 11 reference rule; removed the inspection body's duties and the authority's control power, which belong to other actors.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e1","e13","e14"],"note":"Latest start among the quoted parts: art. 6 of VLAREL is quoted in the version from 11 to 31 December 2026; art. 32 is archived from 2 March 2025, art. 25/4 from 5 September 2016 and art. 8 from 4 October 2014. The versions of arts. 6 and 32 from 1 January 2027 repeat the quoted parts, so the rule continues. The archived version of art. 6 from 1 January 2026 has the same point 7°, b), so the rule probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version ends in December 2026, but the version from 1 January 2027 repeats the quoted wording and has no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-787754ea-17d5-425f-bbb9-efdcc8846da0

- inputSha256: `8631ad5ec051c3bad6d5e272a9c7016c73e46414e0d98d957ab3907359d06c81`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-a24c2252bf52bf39e24ac122 (context), flemish-vlarel-2010/p-75218895d2230b033e383519 (cited), flemish-vlarel-2010/p-0cafff3531c292a2941c89a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-787754ea-17d5-425f-bbb9-efdcc8846da0","kind":"obligation","title":"VLAREL art. 39/1, first subparagraph, 5° (wording from 1 January 2026): a recognised airco-energy expert keeps an overview list of all inspections under VLAREM II art. 5.16.3.3, § 3, 4° that he carried out in the previous calendar year","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"De erkende airco-energiedeskundige, vermeld in artikel 6, 1°, f) :"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"5° houdt een overzichtslijst bij van alle keuringen als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, die hij in het voorbije kalenderjaar uitgevoerd heeft;"}],"actor":{"text":"A recognised airco-energy expert (art. 6, 1°, f)).","evidenceIds":["e1"]},"action":{"text":"Keep an overview list of all inspections under VLAREM II art. 5.16.3.3, § 3, 4° carried out in the previous calendar year.","evidenceIds":["e4"]},"timing":[{"text":"The list covers the inspections carried out in the previous calendar year.","evidenceIds":["e4"]}],"limitations":["Art. 39/1 is archived only in its version from 1 January 2026 (passage p-75218895d2230b033e383519).","Point 5° states no retention period, no recipient, no form and no date by which the list is to be drawn up; the three-year retention and the recipients of point 4° concern the inspection data and the inspection report (lk-8a84d8ba-5ca8-4d31-899e-6135c537f3c8) and are not stated for the list.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-24: split from lk-5c93f4ac-a5dc-459c-ba60-3c7f147668f4, after two blind Opus initial reviews of package lp-40ec0ace09328048f9a833ae (claude-w25-rev-a and claude-w25-rev-b) (one MAJOR, one MINOR) found it joined the separately numbered record-keeping duties of art. 39/1, first subparagraph, 4° and 5°, whose objects, retention and recipients differ; this record states only point 5°; the inspection data and report retention of point 4° is stated in lk-8a84d8ba-5ca8-4d31-899e-6135c537f3c8. Quotations re-checked against the archived VLAREL text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5c93f4ac-a5dc-459c-ba60-3c7f147668f4","evidenceIds":["e4"],"note":"Successor for art. 39/1, first subparagraph, 5°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1"],"note":"Start of the version of art. 39/1 of VLAREL printed in the Codex Vlaanderen text, the only archived version of that article. The amending decree is not archived for this article. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8a84d8ba-5ca8-4d31-899e-6135c537f3c8

- inputSha256: `65712dbf5a8738e94f802c214c2a9835ad893bd01d26d150ae622fc0bbe52d1a`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-a24c2252bf52bf39e24ac122 (context), flemish-vlarel-2010/p-75218895d2230b033e383519 (cited), flemish-vlarel-2010/p-0cafff3531c292a2941c89a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a84d8ba-5ca8-4d31-899e-6135c537f3c8","kind":"obligation","title":"VLAREL art. 39/1, first subparagraph, 4° (wording from 1 January 2026): a recognised airco-energy expert keeps all inspection data in such a way that the course of the inspection can be checked; those data and the inspection report are kept for at least three years and at the disposal of the competent division and the inspection body of art. 58/2","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"De erkende airco-energiedeskundige, vermeld in artikel 6, 1°, f) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"4° houdt alle gegevens van de keuring op dusdanige wijze bij dat een controle op het verloop van de keuring mogelijk is."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"Die gegevens en het keuringsverslag worden gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en de keuringsinstelling, vermeld in artikel 58/2;"}],"actor":{"text":"A recognised airco-energy expert (art. 6, 1°, f)).","evidenceIds":["e1"]},"action":{"text":"Keep all inspection data so that the course of the inspection can be checked; keep those data and the inspection report for at least three years at the disposal of the competent division and the inspection body of art. 58/2.","evidenceIds":["e2","e3"]},"timing":[{"text":"Inspection data and the inspection report are kept for at least three years; point 4° does not say from when the period runs.","evidenceIds":["e3"]}],"quantities":[{"text":"At least three years.","evidenceIds":["e3"]}],"limitations":["Art. 39/1 is archived only in its version from 1 January 2026 (passage p-75218895d2230b033e383519).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-24: split from lk-5c93f4ac-a5dc-459c-ba60-3c7f147668f4, after two blind Opus initial reviews of package lp-40ec0ace09328048f9a833ae (claude-w25-rev-a and claude-w25-rev-b) (one MAJOR, one MINOR) found it joined the separately numbered record-keeping duties of art. 39/1, first subparagraph, 4° and 5°, whose objects, retention and recipients differ; this record states only point 4°; the overview list of point 5° is stated in lk-787754ea-17d5-425f-bbb9-efdcc8846da0. Quotations re-checked against the archived VLAREL text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5c93f4ac-a5dc-459c-ba60-3c7f147668f4","evidenceIds":["e2","e3"],"note":"Successor for art. 39/1, first subparagraph, 4°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1"],"note":"Start of the version of art. 39/1 of VLAREL printed in the Codex Vlaanderen text, the only archived version of that article. The amending decree is not archived for this article. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aadae1ff-9227-46c7-9e8e-b62b49af13da

- inputSha256: `94b69c4c6f63f9b9c79ee34fbbbbbc8a86be7777dddd17c023e0d280261d54d4`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91d68568c345d21405d3046f (context), flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context), flemish-vlarel-2010/p-f7f08c3ed3758e785c6f3f9b (context), flemish-vlarel-2010/p-16e9d3ca9cba3292df37f583 (cited), flemish-vlarel-2010/p-ee93d5869b05ba42c4aeac54 (cited), flemish-vlarel-2010/p-8dd661c83759ed039a3bf548 (context), flemish-vlarel-2010/p-fb4a33de1209b7572b17229a (context), flemish-vlarel-2010/p-1f4fd8383f69e5caead85efd (cited), flemish-vlarel-2010/p-1e03ca8c1abbf1919ae5aab1 (context), flemish-vlarel-2010/p-dc930ebbf9c2aa058e2e4f90 (context), flemish-vlarel-2010/p-526068b0af03f07f67f4407e (cited), flemish-vlarel-2010/p-3055dffbba9b9d5451d8814c (context), flemish-vlarel-2010/p-973ef77545704b99a006f985 (context), flemish-vlarel-2010/p-c2e52a9041e9e6698f0693f9 (cited), flemish-vlarel-2010/p-1d38b99ade3ee9fdcc16de03 (context), eu-fgas-certification-implementing-regulation-2024-2215/p-fde56b28a1cff9f1f50d0f17 (cited), eu-fgas-certification-implementing-regulation-2024-2215/p-5d04eb0b383c6b31cff47666 (cited), eu-fgas-certification-implementing-regulation-2024-2215/p-d4321230bb365cd07d0fc5d8 (context), eu-fgas-certification-implementing-regulation-2024-2215/p-6ec293cc9b28631d9ff0d24a (context), flemish-vlarel-2010/p-e4bd613e027208511758215f (context), flemish-vlarel-2010/p-4e9e00198ad5a2a7f8c7170b (cited), flemish-vlarel-2010/p-f3fa961199e40ec881d162ff (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aadae1ff-9227-46c7-9e8e-b62b49af13da","kind":"obligation","title":"VLAREL art. 53/7, 6°, with annex 21 (wording from 26 November 2022 and 1 October 2019), subject to the art. 33, § 2 derogation for service providers established in another Belgian region or another EEA state: a recognised refrigeration company ensures that the refrigeration technician has the necessary equipment, instruments and materials during work requiring recognition on stationary refrigeration installations or heat pumps, including calibrated measuring equipment and at least the annex 21 minimum equipment for the category","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"Minimale technische uitrusting als vermeld in artikel 53/7, 6°"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"| cat. I | cat. II | cat. III | cat. IV"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"manifold met soepele verbindingen | X | X | X"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"recuperatiegroep voor koelmiddelen waarbij na het overpompen een druk van 0,5 bar absoluut wordt bereikt | X | X | X"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"koelmiddelcilinder (nieuw of gerecycleerd) met geldige keuring voor het benodigde gas + lege koelmiddelcilinder met geldige keuring en met dubbele afsluiters, geschikt voor de recuperatie en afvalophaling van koelgassen | X | X | X"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"weegschaal met een aanwijsnauwkeurigheid van minimaal 0,01 kg voor koelmiddelcilinders met een inhoud aan koelmiddel die kleiner is dan 30 kg, met een aanwijsnauwkeurigheid van minimaal 0,1 kg voor koelmiddelcilinders met een koelmiddelinhoud die groter is dan of gelijk is aan 30 kg, en met een minimale aanwijsnauwkeurigheid van 0,3% van de koelmiddelinhoud van de koelmiddelcilinder voor koelmiddelcilinders met een inhoud vanaf 300 kg | X | X | X"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"elektronische lekdetector met een lekdetectiegevoeligheid van ten minste 5 g/jaar | X | X | | X"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"tweetrapsvacuümpomp | X | X"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"vacuümmeter | X | X"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"zeepoplossing of een vergelijkbaar product | X | X"},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"cilinder met een inert gas (droge stikstof, argon of helium), voorzien van reduceerventiel en debietmeter | X | X"},{"id":"e15","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"digitale thermometer met contactsonde of infraroodthermometer | X | X"},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"hardsoldeerinstallatie met gasdrukregelaar en zuurstofdrukregelaar en leidingen, voorzien van terugslagkleppen | X | X"},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"elektrische multimeter | X | X"},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"ampèremeter | X | X"},{"id":"e19","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"BIJLAGE 21 (vanaf 2019-10-01)"},{"id":"e20","sourceId":"flemish-vlarel-2010","passageId":"p-1f4fd8383f69e5caead85efd","versionStart":"2011-01-01","quote":"§ 2. De eisen die gesteld worden aan het gebruik van uitrusting en materiaal zijn niet van toepassing op dienstverrichters die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, als de goede kwaliteit van de uit te voeren taken daardoor niet in het gedrang wordt gebracht."},{"id":"e21","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :\na) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;\nb) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;"},{"id":"e22","sourceId":"flemish-vlarel-2010","passageId":"p-c2e52a9041e9e6698f0693f9","versionStart":"2022-11-26","quote":"a) in geval van categorie I : de werkzaamheden, vermeld in artikel 3, lid 2, a), van verordening nr. 2015/2067;"},{"id":"e23","sourceId":"flemish-vlarel-2010","passageId":"p-c2e52a9041e9e6698f0693f9","versionStart":"2022-11-26","quote":"b) in geval van categorie II : de werkzaamheden, vermeld in artikel 3, lid 2, b), van verordening nr. 2015/2067;\nc) in geval van categorie III : de werkzaamheden, vermeld in artikel 3, lid 2, c), van verordening nr. 2015/2067;\nd) in geval van categorie IV : de werkzaamheden, vermeld in artikel 3, lid 2, d), van verordening nr. 2015/2067;"},{"id":"e24","sourceId":"eu-fgas-certification-implementing-regulation-2024-2215","passageId":"p-5d04eb0b383c6b31cff47666","quote":"Uitvoeringsverordening (EU) 2015/2067 wordt ingetrokken."},{"id":"e25","sourceId":"eu-fgas-certification-implementing-regulation-2024-2215","passageId":"p-5d04eb0b383c6b31cff47666","quote":"Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening en worden gelezen volgens de concordantietabel in bijlage II."},{"id":"e26","sourceId":"eu-fgas-certification-implementing-regulation-2024-2215","passageId":"p-fde56b28a1cff9f1f50d0f17","quote":"a) | houders van certificaten van categorie I en categorie II overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor respectievelijk certificaat A1 en certificaat A2, zoals bedoeld in artikel 3, lid 2, punten a) en b), van deze verordening en zoals vermeld in bijlage I bij deze verordening;\nb) | houders van certificaten van categorie III overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor certificaat D, zoals bedoeld in artikel 3, lid 2, punt e), van deze verordening en zoals vermeld in bijlage I bij deze verordening;\nc) | houders van certificaten van categorie IV overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor certificaat E, zoals bedoeld in artikel 3, lid 2, punt f), van deze verordening en zoals vermeld in bijlage I bij deze verordening."},{"id":"e27","sourceId":"flemish-vlarel-2010","passageId":"p-4e9e00198ad5a2a7f8c7170b","versionStart":"2027-01-01","quote":"12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :\na) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;\nb) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;"}],"actor":{"text":"A recognised refrigeration company (VLAREL art. 6, 7°, b)).","evidenceIds":["e1"]},"action":{"text":"Ensure that the refrigeration technician has the necessary equipment, instruments and materials during work requiring recognition on stationary refrigeration installations or heat pumps, including calibrated measuring equipment and at least the equipment of annex 21.","evidenceIds":["e3"]},"conditions":[{"text":"Applies during work requiring recognition on stationary refrigeration installations or heat pumps.","evidenceIds":["e3"]},{"text":"Annex 21, categories I, II and III: manifold with flexible connections; refrigerant recovery unit reaching 0.5 bar absolute after transfer; new or recycled refrigerant cylinder with valid inspection for the gas needed, plus an empty, validly inspected cylinder with double valves suitable for recovery and waste collection; scale.","evidenceIds":["e4","e5","e6","e7","e8","e9"]},{"text":"Annex 21, categories I, II and IV: electronic leak detector.","evidenceIds":["e5","e10"]},{"text":"Annex 21, categories I and II only: two-stage vacuum pump; vacuum gauge; soap solution or similar product; cylinder of inert gas (dry nitrogen, argon or helium) with reducing valve and flow meter; digital thermometer with contact probe or infrared thermometer; brazing set with gas and oxygen pressure regulators and hoses with non-return valves; electric multimeter; ammeter.","evidenceIds":["e5","e11","e12","e13","e14","e15","e16","e17","e18"]},{"text":"The duty follows the recognition, which also exists by right for companies holding a valid certificate obtained in another Belgian region or EEA state (art. 32, § 2, first subparagraph, 12°, b)). For those established there, the art. 33, § 2 derogation can apply.","evidenceIds":["e21","e20"]},{"text":"Categories I to IV are defined in VLAREL art. 40/1, 1°, by art. 3(2) of Implementing Regulation (EU) 2015/2067. Implementing Regulation (EU) 2024/2215 repealed that regulation and reads references to it under its correlation table (art. 11). Holders of category I to IV certificates may keep using them only under the upgrade conditions of its art. 10.","evidenceIds":["e22","e23","e24","e25","e26"]}],"exceptions":[{"text":"Art. 33, § 2 (wording from 1 January 2011): the requirements on the use of equipment and material, here art. 53/7, 6°, and annex 21, do not apply to service providers established in another member state of the European Economic Area or in another Belgian region, provided the good quality of the tasks to be performed is not compromised.","evidenceIds":["e20"]}],"timing":[{"text":"Wording from 26 November 2022, shown without an end date in the archived consolidation.","evidenceIds":["e2"]},{"text":"Annex 21 is quoted in its wording from 1 October 2019.","evidenceIds":["e19"]}],"quantities":[{"text":"Leak detector: detection sensitivity of at least 5 g/year.","evidenceIds":["e10"]},{"text":"Scale: reading accuracy of at least 0.01 kg for cylinders holding less than 30 kg of refrigerant, at least 0.1 kg for cylinders holding 30 kg or more, and at least 0.3% of the refrigerant content for cylinders holding 300 kg or more.","evidenceIds":["e9"]},{"text":"Recovery unit: 0.5 bar absolute after transfer.","evidenceIds":["e7"]}],"limitations":["The categories per item are read from the 'X' columns of the archived plain-text table, which leaves out empty cells at the end of a row. On 23 December 2026 the columns were compared with the HTML table of annex 21 in the Codex Vlaanderen open data (document 1019973, article version 1387539): all 13 rows were the same. That HTML copy is not archived and is not evidence here.","Annex 21 only says 'cat. I' to 'cat. IV'; they are read as the technician's certificate categories I to IV of VLAREL arts. 6, 2°, e), and 40/1, 1°, which defines them by art. 3(2) of Implementing Regulation (EU) 2015/2067. Annex 21 does not mention the new certificate types; the minimum equipment for a technician who holds only a new-type certificate is UNKNOWN.","Art. 33, § 2, does not say who judges whether the good quality of the tasks is compromised, or how; that is UNKNOWN. It is read as covering art. 53/7, 6°, because that point is one of the special use requirements and prescribes the equipment to be available during the work.","Point 6° does not say how often measuring equipment must be calibrated; that is UNKNOWN.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-d89a8541-85ce-4798-be44-40a4ed608cc7; states only the equipment duty of art. 53/7, 6°, with annex 21.","LR5 improvement 2026-12-23: added the art. 33, § 2 derogation and the effect of Implementing Regulation (EU) 2024/2215 on the certificate categories.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d89a8541-85ce-4798-be44-40a4ed608cc7","evidenceIds":["e3"],"note":"Atomic successor: the equipment duty of art. 53/7, 6°, with annex 21."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-02","evidenceIds":["e21","e27"],"note":"Latest start among the quoted parts: art. 32 of VLAREL is archived in the version from 2 March 2025. The duty itself, art. 53/7, 6°, is archived from 26 November 2022 and annex 21 from 1 October 2019. Implementing Regulation (EU) 2024/2215, published on 9 September 2024, entered into force before this date (art. 12). The version of art. 32 from 1 January 2027 repeats the quoted point. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c99c7e32-635a-4bdd-a09a-cdbbe7574ec8

- inputSha256: `5a0988b0ae6d00ea6feb4f5694cc36237cf07aa4f92f24cc14a73149635f1771`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context), flemish-vlarel-2010/p-14aee1e494f1d917ca142080 (cited), flemish-vlarel-2010/p-e9fe6adf8511efc897f52738 (cited), flemish-vlarel-2010/p-12ac68192c4242feb91982df (context), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (cited), flemish-vlarel-2010/p-7fc6019a34d12a819c34a36c (context), flemish-vlarel-2010/p-68ecd8b3f86c39cf703d3649 (context), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarel-2010/p-ae87c213ab2f86a7df251f40 (cited), flemish-vlarel-2010/p-62eea6bc0b13542b0a4da616 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c99c7e32-635a-4bdd-a09a-cdbbe7574ec8","kind":"definition","title":"VLAREL art. 6, 6° (wording from 1 January 2026; unchanged on 11 December 2026 and 1 January 2027): soil remediation experts (bodemsaneringsdeskundigen) under the Soil Decree are recognised as type 1 or type 2; a type 1 expert may lead an exploratory soil investigation, propose and lead precautionary and safety measures not involving groundwater extraction, lead the drawing up of a technical report and of a study of the receiving soil, and draw up an evaluation report under art. 78 of the Soil Decree; a type 2 expert may do all tasks the Soil Decree assigns to a soil remediation expert; VLAREL has no recognition for soil remediation contractors","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) het leiden van de uitvoering van een oriënterend bodemonderzoek;\nb) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;\nc) het leiden van het opstellen van een technisch verslag;\nd) het leiden van het opstellen van een studie van de ontvangende grond;\ne) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"7° bedrijven :"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-e9fe6adf8511efc897f52738","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-e9fe6adf8511efc897f52738","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-ae87c213ab2f86a7df251f40","versionStart":"2027-01-01","quote":"6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :"}],"actor":{"text":"Soil remediation experts recognised under VLAREL art. 6, 6°, whom a construction company engages, for example for a technical report on excavated soil.","evidenceIds":["e1"]},"action":{"text":"Recognition as type 1 (limited tasks) or type 2 (all Soil Decree tasks of a soil remediation expert).","evidenceIds":["e1","e3"]},"conditions":[{"text":"Type 1 tasks: leading an exploratory soil investigation; proposing and leading precautionary and safety measures without groundwater extraction; leading the drawing up of a technical report and of a study of the receiving soil; drawing up an evaluation report under art. 78 of the Soil Decree.","evidenceIds":["e2"]},{"text":"The competent authority is the division competent for soil management (OVAM).","evidenceIds":["e4"]}],"exceptions":[{"text":"The company categories of art. 6, 7° are drilling, refrigeration and fire-protection companies only; no category for soil remediation contractors (bodemsaneringsaannemers) appears.","evidenceIds":["e5","e9","e7","e8"]}],"limitations":["The recognition conditions, use requirements and signature powers of soil remediation experts (arts. 25/1, 25/2, 53/3-53/5) were not turned into propositions here; they concern the expert, not the construction company, and may be covered by part B.","That OVAM is the 'afdeling, bevoegd voor bodembeheer' is an interpretation of the definition, not stated in the passage.","Duties of a remediation contractor, if any, would be in the Soil Decree and VLAREBO, not read here.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): art. 6, 6°, and 7°, a) to c), keep the same wording in the art. 6 version from 11 to 31 December 2026 (passages p-2c1c256e6620333a0ccd02fe, p-9b5e68cee2f72f0f9e49c5c4, p-6c68374504d9888f251e54f2, p-adf5222c998169ea3903e6c8 and p-0783415fc995ea87fa41d188) and in the art. 6 version from 1 January 2027 (passages p-d62194cccf309d6badd7ce17, p-90dca65d0595dbe20a64e255, p-8cf2fac7aba6445c6e654217, p-ae87c213ab2f86a7df251f40 and p-62eea6bc0b13542b0a4da616); the only changes to art. 6 in those versions are point 5°, b) (air laboratory, new legal basis from 11 December 2026), point 3° (environmental coordinators and verifiers, without content from 1 January 2027) and the reference in point 4°, a) (from 1 January 2027); art. 4, § 1, 43°, e), keeps the same wording in the art. 4 version from 1 January 2027 (passages p-10feb13475555b3adcffdb45, p-2bdcd3c7fe1ec29387601495, p-dd21ee0031dfe004fad89eaa and p-70776ac28a89af87a215d368), whose only change is that § 1, 43°, a) no longer names art. 6, 3° (environmental coordinators). No successor proposition is needed because the quoted wording does not change.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e7","e10"],"note":"Start of the version of art. 6 of VLAREL printed in the Codex Vlaanderen text, the latest start among the quoted parts; art. 4 is archived from 2 March 2025. The quoted version of art. 6 ended on 10 December 2026, but the versions from 11 December 2026 and 1 January 2027 repeat the quoted points, so the rule continues. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version ends in December 2026, but the version from 1 January 2027 repeats the quoted wording and has no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cc9c7408-40f0-431c-a80c-49ac19bc691b

- inputSha256: `4a4b3fe16ab1714faf00024b4f101f161881138614f7d844b4a878c7816dda57`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-8f738a2e8fa9d17bc400da3b (context), flemish-vlarel-2010/p-092a2bc275e1c228fb9e8f81 (cited), flemish-vlarel-2010/p-880b45f9edff0c1fba40ae8a (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-256b709a51b33a30e8f1e701 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc9c7408-40f0-431c-a80c-49ac19bc691b","kind":"amendment","title":"VLAREL art. 53/6, 11° (future version from 1 January 2027): a recognised drilling company may only carry out works with equipment whose essential motor-driven parts have a GPS tracking system that sends information autonomously, wirelessly and instantly to the Databank Ondergrond Vlaanderen; the minister may set further rules on its operation, on which equipment must be fitted, and on the position, type-of-activity and operation data to be sent; the version in force until 31 December 2026 has no point 11°","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-092a2bc275e1c228fb9e8f81","versionStart":"2027-01-01","quote":"ART. 53/6. (vanaf 2027-01-01)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-092a2bc275e1c228fb9e8f81","versionStart":"2027-01-01","quote":"11° voert alleen werken uit met materieel waarvan de essentiële motorisch aangedreven onderdelen voorzien zijn van een gps-volgsysteem dat autonoom, draadloos en ogenblikkelijk informatie doorstuurt naar de Databank Ondergrond Vlaanderen."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-092a2bc275e1c228fb9e8f81","versionStart":"2027-01-01","quote":"De minister kan nadere regels vastleggen met betrekking tot de goede werking van het gps-volgsysteem. De minister kan eveneens nadere regels vastleggen met betrekking tot het met een gps-volgsysteem uit te rusten materieel, de informatie over de positie, het type activiteit en de werking van het materieel, die doorgestuurd moet worden en de wijze waarop;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-092a2bc275e1c228fb9e8f81","versionStart":"2027-01-01","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"},{"id":"e5","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-a75eb364186f783cfa3ba105","versionStart":"2024-12-31","quote":"wordt het jaartal “2025” vervangen door het jaartal “2027”."},{"id":"e6","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e4"]},"action":{"text":"Carry out works only with equipment whose essential motor-driven parts are fitted with a GPS tracking system sending information autonomously, wirelessly and instantly to the Databank Ondergrond Vlaanderen.","evidenceIds":["e2"]},"conditions":[{"text":"The minister may set further rules on the proper working of the GPS system, the equipment to be fitted, and the position, type-of-activity and operation data to be sent and how.","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 1 January 2027 (future version in the archived consolidation).","evidenceIds":["e1"]},{"text":"Art. 71 of the Flemish government decree of 6 September 2024 (in force 31 December 2024) replaces the year 2025 by 2027 in art. 90 of the Flemish government decree of 24 June 2022; the Codex consolidation shows point 11° from 1 January 2027.","evidenceIds":["e5","e6","e1"]}],"limitations":["Commencement: art. 71 of the Flemish government decree of 6 September 2024 (flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06, in force 31 December 2024 under its art. 72) replaces the year 2025 by 2027 in art. 90 of the Flemish government decree of 24 June 2022. That decree, which according to the explanatory note on art. 71 inserted the GPS duty (passage p-9429062fc8e659bc1f674a4c, the government's explanation, not law), is not archived, so the text of its art. 90 was not read. The explanatory note says that the commencement of the GPS duty is postponed and that the minister remains competent to set an earlier commencement by ministerial decree; no such ministerial decree is archived, and the Codex consolidation shows point 11° from 1 January 2027. Whether ministerial rules under the last paragraph apply was not checked.","This is tracking of drilling equipment sent to a government database, not employee location tracking; Flie should not take on or relay such data (Flie keeps no continuous location tracking). A drilling company's own GPS system is outside Flie.","The point 11° text was read only in the future version; its gap in the current version (points 10° then 12°) is consistent with a numbering reserved for it.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Predecessor wording (checked 10 December 2026 in the same saved Codex copy): the art. 53/6 version in force from 8 April 2025 to 31 December 2026 (passage p-845b0f007a8dcbd78183f0e1, quoted in lk-e258fab1-61b2-4dd3-997f-cbb327f247f1, lk-665d775a-17cd-46af-8a23-a553b05a875a and lk-8f0471c2-10cd-4495-aada-9e140a4ccad0) goes from point 10° to point 12° and has no point 11°.","LR5 improvement 2026-12-23: after blind Opus reviews (claude-w25-rev-a and -b of package lp-9997e2b4af810e2582d09fb6, claude-w25-rev-b of lp-6a98f951f92a63f3366e6dcf), the commencement chain (art. 71 of the decree of 6 September 2024 amending art. 90 of the decree of 24 June 2022) is named, with the possible earlier ministerial commencement taken from the explanatory note only.","LR5 improvement 2026-12-24: blind Opus final review claude-w25-rev-b (package lp-b2d6855188f44e650d6fb369, finding f1, INFO) noted that the archived Omgevingshandhavingsbesluit of 23 May 2025 (flemish-environmental-enforcement-government-decree-2025-05-23), annex 1 (version from 1 April 2026), art. 16, passage p-79bb07b47192f08a49ec85ce, lists failure to meet art. 53/6, 11°, first sentence, of VLAREL as an infringement in environmental enforcement. That listing is a separate rule and is not stated in this record; the sanctions that follow from it were not read here.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1","e5","e6"],"note":"Future rule: point 11° stands only in the version of art. 53/6 of VLAREL that the Codex Vlaanderen text shows from 1 January 2027. Art. 71 of the Flemish Government decree of 6 September 2024 moved the year from 2025 to 2027 in art. 90 of the decree of 24 June 2022. The operative text of that art. 90 was not read, and an earlier start set by the minister, or a further postponement, was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d13cf250-056c-449a-9501-53c9c0829291

- inputSha256: `e5334b0cc23dc1dc3b06e40b16feee771212ac583340bda5c94c5219d677ffd3`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-a24c2252bf52bf39e24ac122 (context), flemish-vlarel-2010/p-75218895d2230b033e383519 (cited), flemish-vlarel-2010/p-0cafff3531c292a2941c89a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d13cf250-056c-449a-9501-53c9c0829291","kind":"obligation","title":"VLAREL art. 39/1, first subparagraph, 1° (wording from 1 January 2026): a recognised airco-energy expert shows on request the equipment he uses for the works under the recognition","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"De erkende airco-energiedeskundige, vermeld in artikel 6, 1°, f) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"1° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;"}],"actor":{"text":"A recognised airco-energy expert (art. 6, 1°, f)).","evidenceIds":["e1"]},"action":{"text":"Show on request the equipment used for the works under the recognition.","evidenceIds":["e2"]},"limitations":["Art. 39/1 is archived only in its version from 1 January 2026 (passage p-75218895d2230b033e383519).","Point 1° does not say who may make the request or in what form.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-24: split from lk-20c462d7-0f4b-4a55-8d2d-4d39dd15d0e4, which two blind Opus initial reviews of package lp-40ec0ace09328048f9a833ae (claude-w25-rev-a and claude-w25-rev-b) found joined separately numbered use requirements of art. 39/1, first subparagraph, with different triggers; this record states only point 1° (showing the equipment on request); point 2° (conduct of the inspection) is stated in lk-3e4faffe-5471-4a74-91c7-0e3c05682fe8. Quotations re-checked against the archived VLAREL text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-20c462d7-0f4b-4a55-8d2d-4d39dd15d0e4","evidenceIds":["e2"],"note":"Successor for art. 39/1, first subparagraph, 1°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1"],"note":"Start of the version of art. 39/1 of VLAREL printed in the Codex Vlaanderen text, the only archived version of that article. The amending decree is not archived for this article. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f574fa51-cbd1-40d1-b654-136d5223491c

- inputSha256: `9d75578f1ca48ba0bd393a0ad0f0172b9086ad498e9b129bd83ea21612dea470`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-b45c4a293b17f42b460d83d3 (context), flemish-vlarel-2010/p-91228dfe74eae1f76ecdf5db (cited), flemish-vlarel-2010/p-1c57a4c977ef2c4e79620047 (context), flemish-vlarel-2010/p-642778fa3541c677c557c503 (context), flemish-vlarel-2010/p-3caf20b1616d3c6ce8fc069b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-f574fa51-cbd1-40d1-b654-136d5223491c","kind":"obligation","title":"VLAREL art. 58/1, § 2 (wording from 1 July 2024): the competent division may at any time have the inspections of air-conditioning systems (art. 39/1, first subparagraph, 2°) or the inspection reports (art. 39/1, first subparagraph, 3°) of airco-energy experts checked by an inspection body it designates; a random selection of at least a statistically relevant percentage of all inspection reports issued each year is checked","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-91228dfe74eae1f76ecdf5db","versionStart":"2024-07-01","quote":"§ 2. de bevoegde afdeling kan de keuringen, vermeld in artikel 39/1, eerste lid, 2°, of de keuringsverslagen, vermeld in artikel 39/1, eerste lid, 3°, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-91228dfe74eae1f76ecdf5db","versionStart":"2024-07-01","quote":"Een willekeurige selectie van ten minste een statistisch relevant percentage van alle keuringsverslagen die jaarlijks worden verstrekt, wordt aan een controle onderworpen."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-3caf20b1616d3c6ce8fc069b","versionStart":"2024-07-01","quote":"ART. 58/1. (vanaf 2024-07-01)"}],"actor":{"text":"The competent division (bevoegde afdeling), through an inspection body it designates.","evidenceIds":["e1"]},"action":{"text":"May at any time have the inspections or the inspection reports of airco-energy experts checked (the first sentence of § 2 is a power: 'kan'); has a random selection of at least a statistically relevant percentage of the yearly inspection reports checked (the second sentence is worded as mandatory: 'wordt aan een controle onderworpen').","evidenceIds":["e1","e2"]},"timing":[{"text":"Checks may take place at any time; the random selection concerns the inspection reports issued each year.","evidenceIds":["e1","e2"]},{"text":"Art. 58/1 quoted in its version from 1 July 2024.","evidenceIds":["e3"]}],"quantities":[{"text":"At least a statistically relevant percentage of the yearly inspection reports; the percentage is not stated.","evidenceIds":["e2"]}],"limitations":["Art. 58/1, § 1 (central heating appliances), § 3 (fuel-oil tanks) and § 4 (refrigeration installations, heat pumps and refrigeration units on refrigerated vehicles and trailers, and the use of the recognition as refrigeration technician or refrigeration company) concern other recognitions and are not restated; the archived version of art. 58/1 from 1 July 2024 has no other paragraph; what follows from a negative check is not stated in § 2 and was not researched.","For a company whose employee is an airco-energy expert: the expert's inspections and reports may be checked; Flie cannot know of or record such a check other than as company-entered data.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-c614948d-42b8-4803-b319-b4a13aa78f78, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined use requirements of the airco-energy expert in art. 39/1 with different triggers and a power of another actor in art. 58/1, § 2; this record states only art. 58/1, § 2 (supervisory checks by the competent division). Quotations re-checked against the archived VLAREL text. The original keeps its text and history.","LR5 improvement 2026-12-24: after two blind Opus initial reviews of package lp-40ec0ace09328048f9a833ae (claude-w25-rev-a and claude-w25-rev-b) (MINOR coverage and modality findings), the action now distinguishes the power of the first sentence of § 2 from the mandatory random check of the second, and the limitation on the other paragraphs of art. 58/1 now names § 4 instead of saying further paragraphs were not read. The rule stated is unchanged.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c614948d-42b8-4803-b319-b4a13aa78f78","evidenceIds":["e1","e2"],"note":"Successor for art. 58/1, § 2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e1","e3"],"note":"Start of the version of art. 58/1 of VLAREL printed in the Codex Vlaanderen text. Art. 39/1, to which it refers, is archived only in the version from 1 January 2026, so whether its points 2° and 3° had the same content before then was not checked. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f6c7c6fc-4270-4b90-8d9e-3153d9a4a57a

- inputSha256: `2d65c30cfc7dec8b3e1e575fdae6a58addade002a631aa4909150004c0c75888`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context), flemish-vlarel-2010/p-8f738a2e8fa9d17bc400da3b (context), flemish-vlarel-2010/p-092a2bc275e1c228fb9e8f81 (cited), flemish-vlarel-2010/p-880b45f9edff0c1fba40ae8a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f6c7c6fc-4270-4b90-8d9e-3153d9a4a57a","kind":"obligation","title":"VLAREL art. 53/6, 7°, first clause (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027): a recognised drilling company carries out works concerning classified installations only when the necessary permit or acknowledged notification (aktename) for them is available","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"7° voert alleen werken uit met betrekking tot ingedeelde inrichtingen als de nodige vergunning of aktename daarvoor voorhanden is"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-092a2bc275e1c228fb9e8f81","versionStart":"2027-01-01","quote":"7° voert alleen werken uit met betrekking tot ingedeelde inrichtingen als de nodige vergunning of aktename daarvoor voorhanden is"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e1"]},"action":{"text":"Carry out works concerning classified installations only when the necessary permit or acknowledged notification for them is available.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to works concerning classified installations (ingedeelde inrichtingen).","evidenceIds":["e2"]}],"limitations":["Which works concern a classified installation, and which permit or notification they need, follows from other rules that were not researched for this record. The other requirements of point 7° are stated in lk-fd4a0faa-9d28-47a8-a6e6-17107fe3d7cb (prior start notification through the Databank Ondergrond Vlaanderen) and lk-3bc1cc3b-9b9a-4bbb-831d-10d7a0ef513e (applicable environmental conditions).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 23 December 2026 in the same saved Codex copy): the quoted point keeps the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b).","LR5 improvement 2026-12-24: split from lk-a7efa27e-7c78-4477-b590-80aabb1616fc, which two blind Opus initial reviews of package lp-40ec0ace09328048f9a833ae (claude-w25-rev-a and claude-w25-rev-b) found joined three requirements of art. 53/6, 7° with different scopes and triggers (permit or acknowledgement precondition for works on classified installations, prior start notification of all drilling and backfilling works, compliance with the applicable environmental conditions); this record states only the permit or acknowledgement precondition. Quotations re-checked against the archived VLAREL text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a7efa27e-7c78-4477-b590-80aabb1616fc","evidenceIds":["e2"],"note":"Successor for art. 53/6, 7°, first clause (permit or acknowledgement precondition)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e3"],"note":"Start of the version of art. 53/6 of VLAREL printed in the Codex Vlaanderen text. That version ends on 31 December 2026, but the version from 1 January 2027 repeats the quoted clause, so the rule continues. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version ends in December 2026, but the version from 1 January 2027 repeats the quoted wording and has no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fd4a0faa-9d28-47a8-a6e6-17107fe3d7cb

- inputSha256: `5037b693e953b33b13d964c41192f4d58d1b0c85c5926f39f4e4baa53b1631f8`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context), flemish-vlarel-2010/p-8f738a2e8fa9d17bc400da3b (context), flemish-vlarel-2010/p-092a2bc275e1c228fb9e8f81 (cited), flemish-vlarel-2010/p-880b45f9edff0c1fba40ae8a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd4a0faa-9d28-47a8-a6e6-17107fe3d7cb","kind":"obligation","title":"VLAREL art. 53/6, 7°, second clause (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027): a recognised drilling company notifies the start of all drilling and backfilling works in advance through a Databank Ondergrond Vlaanderen web application to the competent division and the department","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"meldt de start van alle boor- en opvulwerken voorafgaandelijk via een webapplicatie van de Databank Ondergrond Vlaanderen aan de bevoegde afdeling en het departement"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-092a2bc275e1c228fb9e8f81","versionStart":"2027-01-01","quote":"meldt de start van alle boor- en opvulwerken voorafgaandelijk via een webapplicatie van de Databank Ondergrond Vlaanderen aan de bevoegde afdeling en het departement"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e1"]},"action":{"text":"Notify the start of all drilling and backfilling works in advance through the DOV web application to the competent division and the department.","evidenceIds":["e2"]},"conditions":[{"text":"The notification covers all drilling and backfilling works, not only works concerning classified installations.","evidenceIds":["e2"]}],"timing":[{"text":"Start of all drilling and backfilling notified in advance; VLAREL sets no minimum notice period.","evidenceIds":["e2"]}],"limitations":["The two-day prior notice for groundwater extractions and boreholes comes from VLAREM II (existing propositions lk-2a600532-88b4-42c4-bcb0-160650067ecc and lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f), not from VLAREL.","Flie sends nothing to the Databank Ondergrond Vlaanderen; a drilling company would file there itself. Flie could at most show which works still lack a DOV code, as company-entered data.","The permit or acknowledgement precondition of point 7° is stated in lk-f6c7c6fc-4270-4b90-8d9e-3153d9a4a57a and the environmental-conditions clause in lk-3bc1cc3b-9b9a-4bbb-831d-10d7a0ef513e.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 23 December 2026 in the same saved Codex copy): the quoted point keeps the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b).","LR5 improvement 2026-12-24: split from lk-a7efa27e-7c78-4477-b590-80aabb1616fc, which two blind Opus initial reviews of package lp-40ec0ace09328048f9a833ae (claude-w25-rev-a and claude-w25-rev-b) found joined three requirements of art. 53/6, 7° with different scopes and triggers (permit or acknowledgement precondition for works on classified installations, prior start notification of all drilling and backfilling works, compliance with the applicable environmental conditions); this record states only the prior start notification. Quotations re-checked against the archived VLAREL text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a7efa27e-7c78-4477-b590-80aabb1616fc","evidenceIds":["e2"],"note":"Successor for art. 53/6, 7°, second clause (prior start notification)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e3"],"note":"Start of the version of art. 53/6 of VLAREL printed in the Codex Vlaanderen text. That version ends on 31 December 2026, but the version from 1 January 2027 repeats the quoted clause, so the rule continues. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version ends in December 2026, but the version from 1 January 2027 repeats the quoted wording and has no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-3c70bc5d0260b18722a80c34 (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
§ 3. De toezichthoudende overheid wordt minimaal twee dagen vooraf op de hoogte gebracht van het aanleggen of opvullen van een vergunnings- en meldingsplichtige boring, zodat haar toezichthouders mogelijk aanwezig kunnen zijn.
```

### flemish-vlarem-ii-1995 p-81b6bad31d0cf4cf49f9650f (cited by lk-05951928-8912-4e03-9abd-a200d192ebe4)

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

### flemish-vlarem-ii-1995 p-47b41c6dcc4cef7f7b796aea (context by lk-05951928-8912-4e03-9abd-a200d192ebe4, lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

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

### flemish-vlarem-ii-1995 p-f6480546b3323e0e3525f091 (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
ART. 5.53.4.4. (vanaf )
[Gedurende ten minste twee maanden voorafgaand aan het oppompen van grondwater moe­ten wekelijkse peilme­tingen worden uitgevoerd in de peilputten, bedoeld in artikel 5.53.4.1. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-28136c51a8ff752e516df673 (cited by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
ART. 5.60.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst. (ing. B.V.R. 31 mei 2002, art. 4, I: 29 juni 2002)]
```

### flemish-vlarem-ii-1995 p-dfc476515043af462dff1c4d (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
ART. 6.3.0.2. (vanaf )
Het gebruik en de intensiteit van licht­bronnen in open lucht zijn beperkt tot de noodwen­digheden inzake uitba­ting en vei­ligheid. De verlich­ting is dermate geconcipieerd dat niet-functionele lichtover­dracht naar de omgeving maximaal wordt beperkt.
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-9691dbddea79ed479596f1e5 (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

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

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ed608898a619ca194c9ecd1c (cited by lk-05951928-8912-4e03-9abd-a200d192ebe4)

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

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ee0280d08b9e5c6b36bd2608 (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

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

### flemish-vlarebo-2007 p-0cd6e0f9ce2f1ef2ee74479a (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
De verplichting om de studie van de ontvangende grond op te maken berust bij de eigenaar, de exploitant of de gebruiker van de ontvangende grond, die opdracht heeft gegeven tot het gebruik van de bodemmaterialen op de ontvangende grond.
```

### flemish-vlarebo-2007 p-076afcae3964e32dd8156f0e (cited by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
De studie van de ontvangende grond wordt opgemaakt voordat de bodemmaterialen op de ontvangende grond gebruikt worden.
```

### flemish-vlarebo-2007 p-83846491dcfa1a85922a79e5 (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
§ 1. De grondverzettoelating wordt opgemaakt door een erkende bodembeheerorganisatie. De grondverzettoelating kan ook worden opgemaakt door een erkende tussentijdse opslagplaats, een erkend grondreinigingscentrum of een erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie, telkens voor de bodemmaterialen die de opslagplaats, het grondreinigingscentrum of de inrichting aanvaard heeft.
```

### flemish-vlarebo-2007 p-ffd2c1bd1894b612c1eaa928 (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
16° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden uitgegraven, gebaggerd of geruimd;
17° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden gebruikt;
18° de inschatting van het potentieel van de uit te graven bodem om als alternatief voor een primaire oppervlaktedelfstof in aanmerking te komen, als het gaat om grondwerken waarbij meer dan 2500 m3 dieper dan 2 m-mv uitgegraven wordt.
```

### flemish-vlarebo-2007 p-5b3997170ee9cfef5e708127 (cited by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
§ 1. De studie van de ontvangende grond wordt opgemaakt en ingediend onder leiding van een bodemsaneringsdeskundige volgens een standaardprocedure die de minister op voorstel van de OVAM vaststelt.
```

### flemish-vlarebo-2007 p-e50149cf17823eb94175777e (cited by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
§ 2. De studie van de ontvangende grond bepaalt op basis van de kenmerken van de ontvangende grond de kenmerken waaraan de aangevoerde bodemmaterialen moeten voldoen opdat het gebruik ervan als bodem geen bijkomende verontreiniging in het grondwater veroorzaakt en mogelijke blootstelling aan de verontreinigende stoffen geen bijkomend risico oplevert op de ontvangende grond.
De studie van de ontvangende grond voor de opvulling van een groeve, graverij, uitgraving of andere put, opgemaakt in opdracht van de exploitant of eigenaar, vormt onderdeel van de vergunningsaanvraag voor de inrichting, vermeld in rubriek 60 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. In de studie worden de milieukenmerken van de bodemmaterialen geëvalueerd afhankelijk van de milieukenmerken van de ontvangende grond.
```

### flemish-vlarebo-2007 p-0dfbed23beb1fdb6b44613b8 (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
§ 3. De studie van de ontvangende grond bevat al de volgende gegevens :
1° de identificatie van de ontvangende grond;
2° de identiteit van de eigenaar, de exploitant en de gebruiker van de ontvangende grond;
3° de voorwaarden waaronder de te aanvaarden bodemmaterialen op de ontvangende grond kunnen worden gebruikt.
```

### flemish-vlarem-ii-1995 p-3a6d192b84dcdb5e83ea6b86 (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
§ 1. De aanvoer, de aanvaarding en de opvulling zijn enkel toegestaan voorzover dit gebeurt onder het toezicht van de exploitant of zijn afgevaardigde. De exploitant deelt de naam van die bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid.
```

### flemish-vlarem-ii-1995 p-59ce9ca44525dc3de2016390 (cited by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
§ 2. De bodemmaterialen mogen in de inrichting alleen worden aanvaard als aan al de volgende voorwaarden is voldaan :
1° het betreft niet-verontreinigde bodemmaterialen als vermeld in artikel 5.60.2;
2° alle bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007 zijn nageleefd;
3° de oorsprong en herkomst van de bodemmaterialen zijn bekend en de samenstelling ervan is vastgelegd.
Bij de aanvoer van de bodemmaterialen wordt de conformiteit van de aangevoerde bodemmaterialen met het beoogde gebruik nagegaan. Als dat relevant is, worden de aangevoerde bodemmaterialen daarvoor op een representatieve wijze bemonsterd en geanalyseerd.
```

### flemish-vlarem-ii-1995 p-d06f68e6f91a5127c2d98cd6 (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
§ 3. Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag de normale aanvoer van bodemmaterialen niet vóór 7 uur en na 19 uur plaatsvinden.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-dce52fb2da8241181835cde1 (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn. In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m3 per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
| | 1° de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer a) met een netto opgepompt debiet van maximaal 30.000 m3 per jaar b) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar; | 3 2 | W
| | 2° de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | a) | minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | 3
| | b) | minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) | 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | 1 | W | N
| | 3° voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | a) | met een netto opgepompt debiet van meer dan 150 m3 per jaar tot maximaal 5000 m3 per jaar; | 3
| | b) | met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) | met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | 1 | W | N
13° indelingsrubriek 53.6 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
| 1° | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
| | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 3 2 | W | N
| 2° 3° | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m3/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; met een opgepompt debiet van meer dan 100.000 m3/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | 2 1 | W W | N N
| 4° | met een diepte van 500 m of meer ten opzichte van het maaiveld. | 1 | W, N | N
14° in indelingsrubriek 53.7 wordt de zinsnede "en 53.4" opgeheven;
15° in indelingsrubriek 53.8 wordt in de vierde kolom, onder "opmerkingen" voor de letter "W" telkens de zinsnede "T," ingevoegd;
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-8918b0477220c437d33bb508 (cited by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
16° indelingsrubriek 53.10 wordt opgeheven;
17° in indelingsrubriek 53.11, 1°, wordt de zinsnede "terugpompingen van onbehandeld en niet-verontreinigd grondwater in dezelfde watervoerende laag, en met een netto onttrokken debiet van 2500 m3 per dag of meer" vervangen door de zinsnede "het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m3 per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° ";
18° indelingsrubriek 54 wordt vervangen door wat volgt:
"Rubriek 54 - kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
54. | het kunstmatig aanvullen van grondwater Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone.
| a) met een debiet van minder dan 2500 m3 per dag, en de inbrenging van het water gebeurt: 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 2 1 1 | W W W | N N N
| | b) met een debiet van 2500 m3 per dag of meer, en de inbrenging van het water gebeurt:
| | 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 1 | W | N
| | 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N
| | 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N
19° indelingsrubriek 55.1 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd.
| 1° tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; 2° dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | 3 2 | W | N
20° in indelingsrubriek 55.2 wordt de zinsnede "boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld" vervangen door de zinsnede "boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3";
21° indelingsrubriek 60 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
60. | volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend. Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling. Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2. Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vallen in deze rubriek en zijn niet vergunningsplichtig volgens rubriek 30. Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek.
| 1° | met een capaciteit van 1000 tot en met 10.000 m3; | 2 | N,O,W
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-d5cc24eddf8b254da35b1d3e (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
| 2° | met een capaciteit van meer dan 10.000 m3. | 1 | N,O,W | N | | | O
22° er wordt een indelingsrubriek 64 toegevoegd, die luidt als volgt:
"Rubriek 64 - irrigatie voor landbouwdoeleinden
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
64 | Irrigatie door bevloeiing en beregening, zowel oppervlakkig als rechtstreeks in de wortelzone
| een irrigatieproject van 100 ha en meer voor landbouwdoeleinden | 1 | W | N | P
";
23° er wordt een indelingsrubriek 65 toegevoegd, die luidt als volgt:
"Rubriek 65 - droogleggingsprojecten via regelbare constructies voor landbouwdoeleinden
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
65 | Droogleggingsprojecten via een andere regelbare constructie voor landbouwdoeleinden dan de constructies, vermeld in rubriek 53.3. Er kan overlapping zijn met een of meer subrubrieken van rubriek 56. Uitzondering: projecten die onder het toepassingsgebied vallen van, en in overeenstemming zijn met, een goedgekeurd peilbesluit als vermeld in artikel 26/2 van het besluit van de Vlaamse Regering van 5 mei 2023 over het peilbeheer op onbevaarbare waterlopen en grachten.
| 1° een droogleggingsproject via regelbare constructie van 50 ha of meer 2° een droogleggingsproject via regelbare constructie van 15 ha of meer, dat een aanzienlijke verlaging van de freatische grondwatertafel in een bijzonder beschermd gebied tot gevolg kan hebben | 1 1 | | N N
".
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-0b1044a25c32b00e726f689d (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
Artikel 6.2.2.1.2, §5, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht vóór de inwerkingtreding van artikel 47 van dit besluit, blijft van toepassing op lozingen van bemalingswater als vermeld in dat artikel, die gestart zijn voor de inwerkingtreding van artikel 47 van dit besluit.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-d4396a3fdaa7e9fac50b3c3c (cited by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
ART 68. (vanaf 2024-10-06)
Een aanvraag van een omgevingsvergunning of een melding die ingediend is voor de datum van de inwerkingtreding van een relevante wijzigingsbepaling van dit besluit, wordt behandeld en beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals die geldig was op het tijdstip waarop de aanvraag of melding is ingediend.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-791d2742311f93d63e7bfd92 (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
ART 69. (vanaf 2024-10-06)
Voor de inrichtingen of activiteiten, vermeld in artikel 53/1 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, zoals ingevoegd bij artikel 61 van dit besluit, die vergund zijn voor de inwerkingtreding van artikel 61 van dit besluit, wordt de geldigheidsduur van de inrichting of activiteit in de geldende vergunning als volgt herleid:
1° vergunningen van bepaalde duur: de geldigheidsduur van de inrichting of activiteit wordt herleid tot twintig jaar na de datum van de definitieve vergunning, tenzij de termijn waarvoor de inrichting of activiteit is vergund, minder bedraagt dan twintig jaar. De oorspronkelijke termijn blijft in dat geval behouden;
2° vergunningen van onbepaalde duur: de geldigheidsduur van de inrichting of activiteit wordt herleid tot twintig jaar na de datum van de definitieve vergunning.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-05951928-8912-4e03-9abd-a200d192ebe4)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-vlarem-ii-1995 p-d2886907eabd4cafa052d4e6 (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§4. Leidingen
Doorvoeringen van leidingen en voorzieningen voor behandeling van de meststoffen door de constructie moeten steeds zodanig zijn uitgevoerd dat:
geen lekken kunnen optreden;
doorgevoerde onderdelen steeds gemonteerd en gedemonteerd kunnen worden, tenzij deze onderdelen een verwachte levensduur hebben die tenminste gelijk is aan deze van de opslagplaats.
In geval van andere materialen en uitvoeringen dient de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond.
HOOFDSTUK II REGELS VAN GOED VAKMANSCHAP VOOR HET BOUWEN VAN MESTSILO'S
```

### flemish-vlarem-ii-1995 p-e7ab73393f9f0c9301736f07 (cited by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§1. Levensduur
De constructie van een mestsilo of delen ervan moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste:
20 jaar voor betonnen, stalen of houten constructies;
10 jaar voor folieconstructies voor binnenafdichtingsfolies;
10 jaar voor overige constructies.
```

### flemish-vlarem-ii-1995 p-4beac4dff9d1247884d9b24c (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§2. Funderingen/grondplaat
De funderingen/grondplaat kunnen uitgevoerd worden overeenkomstig de regels van goed vakmanschap onder hoofdstuk I.
```

### flemish-vlarem-ii-1995 p-cfe20bfdf5553c99b4fa38b5 (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§3. Betonconstructie of metselwerk
De betonconstructies of het metselwerk kunnen uitgevoerd worden overeenkomstig de regels van goed vakmanschap onder hoofdstuk I.
```

### flemish-vlarem-ii-1995 p-fa528671d80c0aea1ba92a92 (cited by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§4. Staalconstructies
Staalconstructies moeten al de gewenste waarborgen bieden van stevigheid, stabiliteit en dichtheid en moeten voldoende bestand en/of beschermd zijn tegen corrosie.
Voor de toe te passen verbindingsmiddelen geldt dat deze een levensduur moeten bezitten die tenminste gelijk is aan die van de overige delen van de constructie.
Verbindingen en aansluitingen tussen onderdelen van de constructie moeten zodanig zijn uitgevoerd dat op plaatsen, waar bij normaal gebruik druk van de meststof op de verbinding kan optreden, steeds de mestdichtheid is verzekerd.
Aansluitingen tussen stalen silowanden en de funderingsconstructie respectievelijk de grondplaat van de silo moeten zodanig zijn uitgevoerd dat de mestdichtheid van de aansluiting is verzekerd.
Voor de onder het maaiveld liggende delen van de constructie moet de bestendigheid tegen corrosie gedurende de voorgeschreven minimale levensduur voldoende verzekerd zijn.
```

### flemish-vlarem-ii-1995 p-614fecf30a5997f318af63b7 (cited by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§5. Houtconstructies
Houtconstructies moeten al de gewenste waarborgen bieden van stevigheid, stabiliteit en dichtheid en moeten voldoende beschermd zijn tegen aantasting door insekten, schimmels, weersinvloeden enz.
Voor de toe te passen verbindingsmiddelen geldt dat deze een levensduur moeten bezitten die tenminste gelijk is aan die van de overige delen van de constructie.
Verbindingen en aansluitingen tussen onderdelen moeten zodanig zijn uitgevoerd dat op plaatsen, waar bij normaal gebruik druk van de meststof op de verbinding kan optreden, steeds de mestdichtheid verzekerd is. Hiertoe moeten verbindingen tussen hout en andere materialen steeds zijn uitgevoerd met daarvoor geschikte elastisch blijvende afdichtingsprofielen of -constructies met een levensduur die tenminste gelijk is aan de voorgeschreven levensduur van de overige delen van de constructie.
Aansluitingen tussen houten silowanden en de funderingsconstructie respectievelijk de grondplaat van de silo, moeten zodanig zijn uitgevoerd dat de mestdichtheid van de aansluiting is verzekerd.
Voor de onder het maaiveld liggende delen van de constructie moet de bestendigheid tegen aantasting gedurende de voorgeschreven minimale levensduur voldoende verzekerd zijn.
```

### flemish-vlarem-ii-1995 p-95a7e2c043f2baf999519251 (cited by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§6. Folieconstructies
Het foliemateriaal voor de toepassing van de binnenafdichting van een mestsilo moet voldoen aan de voorwaarden zoals bepaald in hoofdstuk III van deze bijlage.
```

### flemish-vlarem-ii-1995 p-f1cbfa6394d242593c42f759 (cited by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§7. Andere constructies
Indien een ander materiaal dan hierboven werd beschreven, wordt aangewend voor de constructie van een mestsilo dient de degelijkheid van de voorgestelde uitvoering door een studie van deskundigen te worden aangetoond.
```

### flemish-vlarem-ii-1995 p-166c9b961ba257811e573b14 (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§8. Veiligheid
Onverminderd de voorschriften van het Algemeen reglement voor de arbeidsbescherming dient rekening gehouden met het volgende:
De constructie van een mestsilo moet zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden voorkomen. Indien nodig wordt boven aan de silo een afrastering aangebracht.
De mestsilo moet zodanig zijn uitgevoerd dat, rekening houdend met het wisselend vullingsniveau, er geen ruimten boven de meststof kunnen ontstaan die van de buitenlucht volledig zijn afgesloten.
Rondom een mestsilo moeten zodanige voorzieningen zijn aangebracht, dat de constructie op kwetsbare plaatsen niet door langsrijdende of bij de meststofbehandeling in gebruik zijnde voertuigen kan worden aangereden.
HOOFDSTUK III REGELS VAN GOED VAKMANSCHAP VOOR HET BOUWEN VAN FOLIEBASSINS EN MESTZAKKEN
```

### flemish-vlarem-ii-1995 p-5cfc8b8dba7fcb98c24337a6 (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
ART. 5.28.2.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b4ee10c1565793dd75f466db (cited by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-120de6f30151304b06751eb8 (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§2. De niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten worden als categorie 1-, categorie 2- of categorie 3-materiaal behandeld, verzameld en afgevoerd overeenkomstig de voorschriften, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-dcc5abfed1870279cd6c866b (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§ 1. Opslagplaatsen voor vaste dierlijke mest dienen uitgevoerd te worden zoals beschreven is in hoofdstuk 5.9., artikel 5.9.2.2 en artikel 5.9.8.5, § 1, § 2 en § 3.
```

### flemish-vlarem-ii-1995 p-c073a1522e039932ae74d02a (cited by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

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

### flemish-vlarem-ii-1995 p-807547792634a26c2587b41d (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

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

### flemish-vlarem-ii-1995 p-a76736d960b205d6fccc71ea (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§ 1. Opslagplaatsen voor andere vaste meststoffen voldoen aan al de volgende voorwaarden:
1° permanente opslagplaatsen voor andere vaste meststoffen zijn voorzien van een vloer die uitgevoerd is in verhard materiaal. De vloer is mestdicht. Als dat nodig is, wordt de mestdichtheid verzekerd door een mestbestendige afdichtingslaag. De opslagplaatsen zijn aan drie kanten omgeven door mestdichte wanden van voldoende hoogte die aan dezelfde eisen voldoen als de vloer. De vierde kant is zo aangelegd dat afspoeling van het drain- en regenwater uit die permanente opslagplaats niet mogelijk is;
2° de vloer is zo uitgevoerd dat uitloogwater en afvloeiwater worden opgevangen en verzameld in mestdichte, gesloten opslagruimten;
3° de opslagplaatsen worden zo geplaatst dat geurhinder voor de omgeving wordt voorkomen of beperkt tot de normale burenlast;
4° de opslagplaatsen voor andere vaste meststoffen en de bijbehorende opslagruimten zijn niet voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een verliesput.
```

### flemish-vlarem-ii-1995 p-b1a32f77de84946d0b901a41 (cited by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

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

### flemish-vlarem-ii-1995 p-0edc39d8a4e5a0572b2626ee (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§ 3. Exploitatie opslagplaatsen
De exploitant onderhoudt en controleert de mestopslagplaatsen regelmatig.
Bij definitieve buitengebruikstelling van een mestopslagplaats wordt die volledig leeggemaakt. Daarbij worden de nodige maatregelen getroffen voor explosiebeveiliging en om van bodem-, oppervlakte- en grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-5ad147a377f2db4c0ea67b11 (context by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995 p-f289fe1ffb5ee0adb958e3b1 (cited by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995 p-af0b0f3ae797ef9bb50013eb (context by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

```text
§ 1. Het aanwenden van chloorfluorkoolstoffen en halonen in of voorhanden houden ervan ten behoeve van koelinstallaties en warmtepompen is verboden. Dit verbod geldt niet voor chloorfluorkoolstoffen aanwezig in hermetisch gesloten koelsystemen met een geïnstalleerde drijf­kracht van 500W of minder.
```

### flemish-vlarem-ii-1995 p-5e16bd475214ec7e16606597 (context by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

```text
§ 2. De bouw en opstelling van koelinstallaties en warmtepompen:
1° de exploitant houdt een attest ter beschikking van de toe­zichthoudende ambtenaar dat is opgesteld door de constructeur of een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat:
a) iedere installatie die werkt onder een absolute gasdruk van meer dan 100 kPa met goed gevolg de volgende beproevingen heeft ondergaan:
aard van de beproeving | beproevingsdruk
- op mechanische sterkte van: - gegoten onderdelen - andere dan gegoten onderdelen - op het gehele systeem na installatie | >= 1,5 x p >= 1,5 x p >= 1,5 x p
Onder p moet hierbij verstaan worden de maxima­le werkdruk, namelijk de druk die niet mag wor­den overschre­den, noch in werking, noch bij stil­stand van de installatie, reke­ning hou­dend met de hoe­veel­heid niet-condenseer­bare gassen, de ont­dooi­methode, de hoogst mogelijke temperatuur die in het systeem kan optreden zowel bij werking als bij stilstand of moge­lijke andere factoren;
b) de constructie van de druktoestellen beant­woordt aan een erkende norm zoals CEN, ASME, CO­DAP, AD merkblatt BS5500, Kema of elke andere gelijk­waardige norm;
c) de installaties, met inbegrip van de leidingen, koppelin­gen, en alle andere onderdelen die koel­mid­del bevatten zijn gebouwd volgens een erkende code van goede praktijk zoals bij­voorbeeld de EN-378 of een gelijkwaardige code van goede prak­tijk;
d) voor de samengestelde delen van de installatie die voorge­monteerd werden bij de fabrikant (mono­bloc-syste­men) wordt een attest opgemaakt door bevoegde deskundigen, in opdracht van de fabrikant, waaruit blijkt dat die delen aan de hier­boven vermel­de voorwaarden voldoen of dat ze voldoen aan een, in een van de landen van de Europese Gemeen­schap, erkende code of norm;
2° het in het eerste lid bedoelde attest is niet vereist voor de kleine installaties, namelijk installaties waar­van de no­minale koelmiddelinhoud minder bedraagt dan:
a) voor installaties met een koelmiddel dat geen gevarenpictogram GHS02, GHS06 of GHS07 draagt:
1) met een thermostatisch of elektronisch expan­sie­ventiel: 10 kg;
2) met een capillair expansiesysteem: 3 kg;
b) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelsysteem schade voor de gezondheid (gevarenpictogram GHS07) kan ople­veren of dat, vermengd met lucht, brandbaar of explosief met een onderste explosiegrens van 3,5 % (V/V) of hoger is, zoals dichlooretheen, ethyl­chloride, me­thylchlori­de, me­thyleenchloride en methylformiaat: 2,5 kg;
c) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelmiddelsysteem gevaar voor ernstige vergiftiging (gevarenpictogram GHS06) kan opleveren of dat, vermengd met lucht, brand­baar of explosief met een onderste ex­plosie­grens lager dan 3,5 % (V/V) is, zoals bu­taan, et­haan, etheen, isobu­taan, propaan, propeen en zwa­veldi­oxyde: 1 kg;
3° het attest, vermeld in het eerste lid, is niet vereist voor installaties die beantwoorden aan de voorwaarden, vermeld in de volgende besluiten:
a) het koninklijk besluit van 21 april 2016 betreffende het op de markt brengen van elektrisch materiaal;
b) het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines;
c) het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur of het koninklijk besluit van 11 juli 2016 betreffende het op de markt aanbieden van drukapparatuur;
4° de handelingen, voorafgaand aan de ingebruik­name van een koelinstallatie of een warmtepomp, moeten gebeuren con­form de bepalingen van de norm EN 378 of een ge­lijkwaar­dige code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-96c670cf8f08b43a3ea7fe58 (cited by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

```text
§ 3. Onderhoud:
1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;
2° de nodige voorzorgen zijn getroffen opdat bij een herstel­ling, een lek, een ontsnapping via veiligheids­klep e.d., het ontsnappende koelmiddel de buurt niet kan hinderen, noch het milieu kan bezoedelen. Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus. Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd. De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;
3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;
4° Dit punt voorziet in de gedeeltelijke omzetting van richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen. De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL. Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd. De keuring omvat een beoordeling van het rendement en de dimensionering van het airconditioningsysteem vergeleken met de koelingsbehoeften van het gebouw en, in voorkomend geval, rekening houdend met het vermogen van het airconditioningsysteem om zijn prestaties onder gemiddelde werkingsomstandigheden te optimaliseren. De elementen waaruit de keuring bestaat zijn opgenomen in bijlage 5.16.8. De Vlaamse minister, bevoegd voor de energie, kan bijlage 5.16.8 aanvullen of wijzigen. Het keuringsverslag bevat minstens het resultaat van de keuring, en ook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem. De exploitant bezorgt een duplicaat van het keuringsverslag aan de eigenaar van het gebouw. De exploitant en de eigenaar van het gebouw houden het keuringsverslag ten minste vijf jaar ter beschikking van de toezichthouder. De keuring is niet verplicht voor:
a) airconditioningsystemen die onder een overeengekomen energieprestatiecriterium of een contractuele regeling vallen waarin een niveau van energie-efficiëntieverbetering is vermeld;
b) airconditioningsystemen die worden beheerd door een nutsbedrijf- of netwerkexploitant en daarom aan prestatiemonitoringsmaatregelen aan de systeemzijde zijn onderworpen;
c) niet-residentiële gebouwen met een of meer airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen die voorzien zijn van gebouwautomatiserings- en controlesystemen als vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009.
Het eerste lid voorziet in de gedeeltelijke omzetting van richtlijn 2002/91/EG van het Europees Parlement en de Raad van 16 december 2002 betreffende de energieprestaties van gebouwen.
In de gevallen, vermeld in het eerste lid, 4°, a) en b), moet de aanpak hetzelfde globale resultaat opleveren als de keuring. De airconditioningsystemen moeten worden onderworpen aan een regelmatige beoordeling. De Vlaamse minister, bevoegd voor de energie, kan de nadere regels vaststellen om na te gaan of aan deze voorwaarde is voldaan.
```

### flemish-vlarem-ii-1995 p-da4e59eb4615ddfcd60b4639 (context by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

```text
§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten.
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (context by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (cited by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (context by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (cited by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (context by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-59d3933244af80437ad06d9b (context by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-51bbddf11ef40c0360f1cb2d (cited by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-814a94a09a6922dd4e00b772 (context by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5c0d9e370c39e0b3a60adb8a (context by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9250e64cd084b951f8e0775 (cited by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-12b7640fec58a742f7080d15 (context by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-61371e13016bacd8fedfe83b (context by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

```text
DEFINITIES EMISSIEJAARVERSLAG (HOOFDSTUK 4.1)
- uitstoot: iedere handeling waarbij een verontreinigende stof in het milieu wordt gebracht als gevolg van een menselijke activiteit, ongeacht de vraag of dat opzettelijk of accidenteel, routinematig of anderszins gebeurt, met inbegrip van morsen, emitteren, lozen, injecteren, verwijderen of storten, dan wel via rioleringen zonder voorziening voor de eindbehandeling van afvalwater.
DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)
- « LPG-station » :
publiek toegankelijke verdeelinstallatie voor de bevoorrading van motorvoertuigen met vloeibaar gemaakte petroleumgassen (LPG);
- "kwetsbare locatie":
een gebied met kwetsbare locatie is een terrein waarop zich een school, een ziekenhuis of een rust- of verzorgingsinstelling bevindt. Met scholen worden de basisscholen (kleuter- en lager onderwijs) en de secundaire scholen bedoeld.;
- « potentiële woning » :
een woning die volgens de regelgeving inzake ruimtelijke ordening op een onbebouwd bouwperceel kan worden gebouwd.
-“lpg-reservoir”:
vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie
OZONLAAGAFBREKENDE STOFFEN EN GEFLUOREERDE BROEIKASGASSEN
- "ozonlaagafbrekende stoffen": de stoffen opgesomd in de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of gegenereerde stoffen betreft;
- "chloorfluorkoolstoffen (CFK's)": de stoffen die zijn opgenomen in groep I van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "halonen": de stoffen die zijn opgenomen in groep III van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "gefluoreerde broeikasgassen" : fluorkoolwaterstoffen (HFK's), perfluorkoolstoffen (PFK's), zwavelhexafluoride en andere broeikasgassen die fluor bevatten, vermeld in bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006, afzonderlijk of in een mengsel;
- "fluorkoolwaterstoffen (HFK's)" : de fluorkoolwaterstoffen (HFK's), vermeld in deel 1 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
- "perfluorkoolstoffen (PFK's)" : de perfluorkoolstoffen (PFK's), vermeld in deel 2 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006.
DEFINITIES KOELINSTALLATIES EN WARMTEPOMPEN
- "koelinstallaties": het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem; het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4ca230b1b45025fe312cb2ee (cited by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

```text
- "koelmiddel": fluïdum dat in een koelinstallatie of een warmtepomp wordt gebruikt voor warmtetransport, dat warmte absorbeert bij een lage temperatuur en druk en die warmte afstaat bij een hogere temperatuur en druk waarbij de aggregatietoestand van het fluïdum doorgaans verandert;
- "koelsysteem": geheel van delen die koelmiddel bevatten en die met elkaar verbonden zijn in een gesloten systeem waarin het koelmiddel circuleert met als oogmerk het onttrekken of verwijderen van warmte;
- "nominale koelmiddelinhoud" : de hoeveelheid koelmiddel waarmee een koelsysteem is gevuld om te functioneren onder de voorwaarden waarvoor het is ontworpen en waarbij de hoeveelheid koelmiddel in een buffer- of reservevat dat met de koelinstallatie of een warmtepomp is verbonden, wordt meegerekend; dat is normaliter de hoeveelheid die is ingebracht bij de eerste indienststelling;
- “relatief lekverlies”: de fractie van de nominale koelmiddelinhoud die ten gevolge van emissies over een kalenderjaar in de volledige installatie verloren werd, in verhouding tot de nominale koelmiddelinhoud. Het relatief lekverlies wordt berekend aan de hand van de hoeveelheden koelmiddel die aan een systeem worden toegevoegd. Het relatief lekverlies wordt bepaald via de volgende formule:
L = (B/N) x 100%, waarbij:
1° L: relatief lekverlies;
2° B: som van alle bijvullingen gedurende een kalenderjaar (kg);
3° N: nominale koelmiddelinhoud van de koelinstallatie of een warmtepomp (kg);
- "bevoegde koeltechnicus" : een technicus die is aangewezen om werkzaamheden aan koelinstallaties en warmtepompen op een verantwoorde manier uit te voeren, ofwel rechtstreeks door de exploitant, ofwel door het koeltechnisch bedrijf dat werkzaamheden aan de koelinstallatie of de warmtepomp uitvoert. Bij het uitvoeren van de werkzaamheden aan koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen als vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, en artikel 6.8.1.1, beschikt de bevoegde koeltechnicus bovendien over een erkenning als koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL voor de desbetreffende categorie I, II, III of IV;
- « airconditioningsysteem » : een combinatie van de bestanddelen die nodig zijn voor een vorm van inpandige luchtbehandeling waardoor de temperatuur wordt geregeld of kan worden verlaagd. Een reversibele warmtepomp wordt beschouwd als een airconditioningsysteem;
- nominaal vermogen: het totale opgestelde koelvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald. Als het airconditioningsysteem of het gecombineerde airconditioning- en ventilatiesysteem op gebouwniveau bestaat uit een aantal individuele installaties, worden de vermogens van de verschillende individuele installaties opgeteld;
- « gebouw » : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;
- "ton CO2-equivalent" : een hoeveelheid broeikasgassen, uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
-"aardopwarmingsvermogen" : het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van CO2, berekend in termen van het opwarmingsvermogen in een periode van honderd jaar van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in bijlage I, II en IV van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006 of, voor mengsels, berekend volgens de methode, vermeld in bijlage IV van diezelfde verordening.
AARDGASAFLEVERINSTALLATIES (Hoofdstuk 5.16)
1° aardgasopslag : de vaste drukhouders die dienst doen als buffer voor de opslag van aardgas of tot aardgaskwaliteit opgewaardeerd biogas, alsook de vaste drukhouders die dienst doen als aflaatreservoirs voor het aardgas of tot aardgaskwaliteit opgewaardeerd biogas bij aardgasafleverinstallaties;
2° aardgasaflevereenheden (homecompressors) : de traagvullende inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, zonder aardgasopslag, bestaande uit één compressor en een of meer afleverslangen;
3° aardgasafleverinstallaties : de inrichtingen voor de bevoorrading van andere motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas dan aardgasaflevereenheden, bestaande uit een of meer compressoren, een eventuele aardgasopslag, en eenn of meer aflevertoestellen.
DEFINITIES GEÏNTEGREERDE PREVENTIE EN BESTRIJDING VAN VERONTREINIGING
1° belangrijke wijziging van een GPBV-installatie : een wijziging van de aard of de werking, of een uitbreiding van de installatie die gevolgen voor het milieu kan hebben en die volgens de vergunningverlenende overheid significante negatieve effecten kan hebben op mens of milieu. In de zin van deze definitie wordt elke wijziging of uitbreiding van een exploitatie geacht belangrijk te zijn, als de wijziging of uitbreiding op zich voldoet aan de drempelwaarden, voor zover deze bestaan, van een rubriek of subrubriek uit de indelingslijst die in de indelingslijst is aangeduid met het symbool X, voor zover deze indelingscriteria bestaan;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-c58a930106ad01ecd8b01e38 (context by lk-07171c69-110c-40e4-ab0c-69b5fa1d6882)

```text
2° gevaarlijke stoffen : gevaarlijke stoffen : stoffen of mengsels als vermeld in artikel 3 van verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 inzake de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006, met toepassing van artikel 3.3.0.2, 12°, van dit besluit, en ter uitvoering van de voormelde verordening (EG) nr. 1272/2008;
3° GPBV-installatie : een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging.
DEFINITIES GELUID (Hoofdstukken 2.2., 4.5., 5.32 en 6.7)
Algemeen
- "A-weging": weging volgens de A-curve,gedefinieerd in de norm IEC 61672-1";
- "A-gewogen geluidsdrukniveau LpA": het A-gewogen momentane niveau van de geluidsdruk;
- "A-gewogen equivalent continu geluidsdrukniveau LAeq.T": het constante A-gewogen geluidsdrukniveau dat gedurende het tijdsinterval T dezelfde geluidsenergie zou veroorzaken als het werkelijk gemeten A-gewogen geluidsdrukniveau gedurende hetzelfde tijdsinterval T;
- "A-gewogen procentueel niveau LANT": het A-gewogen geluidsdrukniveau dat gedurende N % van het tijdsinterval T wordt overschreden;
- "stabiel geluid": geluid waarvan de niveauschommelingen, gemeten als LAeq,1s niet meer bedragen dan 5 dB(A);
- "intermitterend geluid": geluid waarvan het niveau meerdere keren terugvalt tot dat van het residuele geluid en waarbij het geluidsniveau tijdens de verhoging aanhoudt gedurende een periode in de orde van grootte van 2 seconden; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de duur van de desbe-treffende beoordelingsperiode(n);
- "fluctuerend geluid": geluid waarvan het niveau voortdurend en in belangrijke mate varieert; de variaties kunnen zowel periodisch als niet-periodisch zijn; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de desbetreffende beoordelingsperiode(n);
- "impulsachtig geluid": geluid veroorzaakt door zeer kortstondige gebeurtenissen, korter dan 2 seconden, en waarvan het niveau meerdere keren abrupt terugvalt tot dat van het residuele geluid of het oorspronkelijke omgevingsgeluid; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de desbetreffende beoordelingsperiode(n);
- "incidenteel geluid": geluid waarvan het niveau weinig frequent verhoogt ingevolge gebeurtenissen die langer dan 2 seconden duren; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de duur van de desbetreffende beoordelingsperiode(n);
- "tonaal geluid": geluid waarvan het tonale karakter in het frequentiegebied van 50 Hz tot 10.000 Hz wordt aangetoond door:
- ofwel een lineaire tertsbandanalyse (waarde van minstens één tertsband ten minste 5 dB hoger dan waarde van beide aanliggende tertsbanden);
- ofwel hoorbaarheid en een smalbandanalyse in 1/24-octaafbanden;
- "omgevingsgeluid": het geluid op een gegeven plaats en op een gegeven ogenblik; die geldt zowel in open lucht als in een gesloten ruimte;
- "relevante waarde": de getalwaarde van de akoestische grootheid die het geluid van een inrichting, of een deel ervan karakteriseert;
- "specifiek geluid": de relevante waarde die eventueel aangepast wordt met een beoordelingsgetal; tot het specifieke geluid van een inrichting wordt eveneens geluid (lawaai) gerekend, voortgebracht door transport, laad- en losverrichtin-gen, verkeer, het opwarmen en laten draaien van motoren op het terrein van de inrichting, evenals door het in- en uit-gaande verkeer;
- "residueel geluid": geluid dat bestaat na stopzetting of opheffing van één of meer welbepaalde geluidsbronnen van een inrichting die op significante wijze bijdragen tot het omgevingsgeluid;
```

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b, lk-c99c7e32-635a-4bdd-a09a-cdbbe7574ec8)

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
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-14aee1e494f1d917ca142080 (cited by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b, lk-c99c7e32-635a-4bdd-a09a-cdbbe7574ec8)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-e9fe6adf8511efc897f52738 (cited by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b, lk-c99c7e32-635a-4bdd-a09a-cdbbe7574ec8)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-68ecd8b3f86c39cf703d3649 (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b, lk-c99c7e32-635a-4bdd-a09a-cdbbe7574ec8)

```text
ART. 13/1. (vanaf 2026-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de airco-energiedeskundige, vermeld in artikel 6, 1°, f) :
1° een natuurlijke persoon zijn;
2° voldoen aan minstens een van de voorwaarden, vermeld in bijlage 13, die bij dit besluit is gevoegd;
3° in het bezit zijn van het certificaat van bekwaamheid inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, f), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/4, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/4, § 2, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, f);
4° ...
```

### flemish-vlarel-2010 p-12ac68192c4242feb91982df (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b, lk-c99c7e32-635a-4bdd-a09a-cdbbe7574ec8)

```text
20° compendium : bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden;
21° code van goede praktijk : door de bevoegde afdeling aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen, vermeld in dit besluit;
22° deeldomein afvalwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de emissiegrenswaarden voor afvalwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
23° deeldomein oppervlaktewater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor oppervlaktewater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
24° deeldomein grondwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor grondwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
25° deeldomein drinkwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot het besluit van de Vlaamse Regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie. Die concentratieniveaus kunnen door de minister vastgelegd worden.
26° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
27° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
28° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
29° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
30° de afdeling, bevoegd voor afval- en materialenbeheer : de afdeling Afval- en Materialenbeheer van de OVAM;
31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;
32° Mestbank : de afdeling Mestbank van de Vlaamse Landmaatschappij;
33° Mestdecreet : het Mestdecreet van 22 december 2006;
34° gps-datalogger : systeem dat plaats en tijdstip van een monsterneming ondubbelzinnig registreert op basis van global positioning;
35° het compendium bemonsterings- en analysemethodes in het kader van het Mestdecreet : het methodenboek met bemonsterings- en analysemethodes voor meststoffen, bodem en diervoeders in het kader van het Mestdecreet, vermeld in artikel 61, § 8, eerste lid, van het Mestdecreet;
36° het referentielaboratorium van het Vlaamse Gewest : de Vlaamse Instelling voor Technologisch Onderzoek;
37° VMM : Vlaamse Milieumaatschappij;
38° ...;
39° ...;
```

### flemish-vlarel-2010 p-f74e9e4c95cd430f64135d4a (cited by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b, lk-c99c7e32-635a-4bdd-a09a-cdbbe7574ec8)

```text
40° ...;
41° ...
42° agentschap Onroerend Erfgoed : het agentschap Onroerend Erfgoed van het beleidsdomein Omgeving;
43° bevoegde afdeling :
a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;
b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;
c) voor de erkenning, vermeld in artikel 6, 5°, c) en d): de Mestbank;
d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;
e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;
f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;
g) voor de registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid of de registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan: de Mestbank;
h) ...;
i) voor de erkenning, vermeld in artikel 6, 1°, h): de entiteit binnen de VMM die bevoegd is voor de erkenning van deskundigen overstromingsattest;
44° ...
45° titel III van het VLAREM : het besluit van de Vlaamse Regering van 16 mei 2014 houdende bijkomende algemene en sectorale milieuvoorwaarden voor GPBV-installaties;
46° verordening nr. 1005/2009 : verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
47° verordening nr. 517/2014 : verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
48° verordening nr. 2015/2066 : uitvoeringsverordening (EU) 2015/2066 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen die gefluoreerde broeikasgassen bevattende elektrische schakelinrichtingen installeren, servicen, onderhouden, repareren of buiten dienst stellen of gefluoreerde broeikasgassen terugwinnen uit stationaire elektrische schakelinrichtingen;
49° verordening nr. 2015/2067 : uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat;
50° verordening nr. 304/2008 : verordening (EG) nr. 304/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van bedrijven en personeel op het gebied van stationaire brandbeveiligingssystemen en brandblusapparaten die bepaalde gefluoreerde broeikasgassen bevatten;
```

### flemish-vlarel-2010 p-7fc6019a34d12a819c34a36c (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b, lk-c99c7e32-635a-4bdd-a09a-cdbbe7574ec8)

```text
51° verordening nr. 306/2008 : verordening (EG) nr. 306/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van personeel voor de terugwinning van bepaalde oplosmiddelen op basis van gefluoreerde broeikasgassen uit apparatuur;
52° verordening nr. 307/2008 : verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen;
53° gefluoreerde broeikasgassen : fluorkoolwaterstoffen, perfluorkoolstoffen, zwavelhexafluoride en andere broeikasgassen die fluor bevatten als vermeld in bijlage I van verordening nr. 517/2014, afzonderlijk of in een mengsel;
54° ozonlaagafbrekende stoffen : de stoffen die zijn opgenomen in bijlage I van verordening nr. 1005/2009, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of geregenereerde stoffen betreft;
55° koelinstallatie : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
56° ton CO2-equivalent : een hoeveelheid broeikasgassen, uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
57° aardopwarmingsvermogen : het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van CO2, berekend in termen van het opwarmingsvermogen in een periode van honderd jaar van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in bijlage I, II en IV van verordening nr. 517/2014 of, voor mengsels, berekend volgens de methode, vermeld in bijlage IV van verordening nr. 517/2014;
58° brandbeveiligingsapparatuur : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
59° instantie die het sectorale opleidingsbeleid ondersteunt : een instantie die het sectorale opleidingsbeleid ondersteunt zoals bepaald in de collectieve arbeidsovereenkomsten van de sectoren voor het Garagebedrijf (P.C. 112), het Koetswerk (P.s.C. 149.02), de Metaalhandel (P.s.C. 149.04) en de Terugwinning van metalen (P.s.C. 142.01);
60° klimaatregelingsapparatuur in bepaalde motorvoertuigen : de apparatuur die hoofdzakelijk bedoeld is om de luchttemperatuur en de vochtigheid in de passagiersruimte van een voertuig te regelen;
61° elektrische schakelinrichtingen : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
62° installatie : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
63° onderhoud : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening nr. 517/2014 en artikel 23 van verordening nr. 1005/2009 die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
64° reparatie : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
65° buitendienststelling : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
66° terugwinning : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
67° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
68° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust;
69° VLAREMA: het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
```

### flemish-vlarel-2010 p-8cf2fac7aba6445c6e654217 (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b, lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7, lk-c99c7e32-635a-4bdd-a09a-cdbbe7574ec8)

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

### flemish-vlarel-2010 p-ae87c213ab2f86a7df251f40 (cited by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b, lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7, lk-c99c7e32-635a-4bdd-a09a-cdbbe7574ec8)

```text
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
```

### flemish-vlarel-2010 p-62eea6bc0b13542b0a4da616 (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b, lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7, lk-c99c7e32-635a-4bdd-a09a-cdbbe7574ec8)

```text
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-bc89f6459e3f72dfe019f4ab (context by lk-3bc1cc3b-9b9a-4bbb-831d-10d7a0ef513e, lk-f6c7c6fc-4270-4b90-8d9e-3153d9a4a57a, lk-fd4a0faa-9d28-47a8-a6e6-17107fe3d7cb)

```text
8° toegepaste elektriciteit (16 uur) :
a) opzoeken van fouten;
b) lezen van een elektrisch schema;
c) meten van een spanning;
d) meten van een weerstand;
9° onderhoud, nazicht en ontstoring van het gastoestel (11 uur) :
a) onderhoud en nazicht van de brander en de warmtewisselaar;
b) onderhoud en nazicht van de onderdelen;
c) opsporen en verhelpen van storingen;
d) controle van het toestel na onderhoud en ontstoring;
e) uitvoeren van de controleproeven;
f) het verbrandingsrendement;
g) invullen van de verschillende attesten;
10° ...
Art. (vanaf 2024-07-01)
...
Art. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-845b0f007a8dcbd78183f0e1 (cited by lk-3bc1cc3b-9b9a-4bbb-831d-10d7a0ef513e, lk-f6c7c6fc-4270-4b90-8d9e-3153d9a4a57a, lk-fd4a0faa-9d28-47a8-a6e6-17107fe3d7cb)

```text
ART. 53/6. (vanaf 2025-04-08 tot 2026-12-31)
Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :
1° beschikt over de nodige actuele vakliteratuur en technische gegevens over de uit te voeren werken met betrekking tot de erkenning;
2° zorgt ervoor dat een van de volgende voorwaarden vervuld is :
a) ieder boortoestel wordt bediend door, of de bediening staat onder het directe toezicht van een verantwoordelijke die over minstens drie jaar praktische ervaring beschikt in het uitvoeren van werken in het kader van de erkenning;
b) ieder boortoestel wordt bediend door een werknemer die beschikt over een attest dat hij de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, met gunstig gevolg heeft gevolgd;
3° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, vijfjaarlijks een opleiding met gunstig gevolg volgt. Die opleiding bestaat uit de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, of uit een bijscholing als vermeld in dezelfde bijlage, voor het personeel dat de algemene opleiding al met gunstig gevolg heeft gevolgd;
4° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, over het meest geschikte en in goede staat verkerende materieel beschikt dat voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de werken waarvoor de erkenning werd verkregen;
5° zorgt ervoor dat het personeel de nodige notities neemt tijdens de werken in het kader van de erkenning en, in voorkomend geval, een volledig boorverslag als vermeld in bijlage 5.53.1 van titel II van het VLAREM, opstelt;
6° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de werken waarvoor de erkenning werd verkregen;
7° voert alleen werken uit met betrekking tot ingedeelde inrichtingen als de nodige vergunning of aktename daarvoor voorhanden is en meldt de start van alle boor- en opvulwerken voorafgaandelijk via een webapplicatie van de Databank Ondergrond Vlaanderen aan de bevoegde afdeling en het departement, en houdt zich aan de geldende milieuvoorwaarden;
8° houdt een inventaris ter beschikking van de toezichthouders van alle werken die de laatste vijf jaar zijn uitgevoerd, met telkens de unieke code die verkregen is bij de Databank Ondergrond Vlaanderen, een boorverslag en de datum van de vergunning of aktename dan wel een verklaring dat het werken betrof voor een niet-ingedeelde inrichting;
9° bezorgt minimaal tweemaandelijks via een webapplicatie van de Databank Ondergrond Vlaanderen een inventaris van de werken die de voorbije periode zijn uitgevoerd, waarbij de boorverslagen in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, digitaal worden bezorgd;
10° informeert de klant voor de start van de boorwerkzaamheden schriftelijk, al dan niet digitaal, ten minste over de verplichtingen die verband houden met de geldende milieuvoorwaarden, de heffingsplicht grondwater en de heffingsplicht waterverontreiniging. Voor inrichtingen opgenomen in bijlage 1 van titel II van het VLAREM betreft het op zijn minst informatie over, wanneer dit van toepassing is, hoofdstukken 4.1, 5.53 en 5.55 van titel II van het VLAREM en hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018. Voor inrichtingen die niet ingedeeld zijn, betreft het op zijn minst informatie over afdeling 6.9.1 van titel II van het VLAREM en, wanneer dit van toepassing is, hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018. De minister kan nadere regels vastleggen met betrekking tot de invulling van deze informatieplicht;
12° bezorgt de gegevens, vermeld in artikel 5.53.6.1.2, §2, van titel II van het VLAREM, binnen de vastgestelde termijnen via een webapplicatie van de Databank Ondergrond Vlaanderen.
13° bezorgt het rapport, vermeld in artikel 5.53.6.6.1, vierde lid, van titel II van het VLAREM, binnen twee maanden via een webapplicatie van de Databank Ondergrond Vlaanderen.
```

### flemish-vlarel-2010 p-308148606eb1e7f5dcd435ee (context by lk-3bc1cc3b-9b9a-4bbb-831d-10d7a0ef513e, lk-f6c7c6fc-4270-4b90-8d9e-3153d9a4a57a, lk-fd4a0faa-9d28-47a8-a6e6-17107fe3d7cb)

```text
ART. 25/1. (vanaf 2025-01-23)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een bodemsaneringsdeskundige van type 1 als vermeld in artikel 6, 6° :
1° beschikken over :
a) ofwel minstens de graad van master of een daarmee gelijkgeschakelde graad in een opleiding waarin de discipline scheikunde aan bod komt;
b) ofwel minstens de graad van bachelor of een daarmee gelijkgeschakelde graad in een dergelijke opleiding en minstens zes jaar praktische ervaring in het uitvoeren van bodemonderzoeken, verworven binnen tien jaar, voorafgaand aan de erkenningsaanvraag;
2° beschikken over :
a) ofwel minstens de graad van master of een daarmee gelijkgeschakelde graad in een opleiding waarin de disciplines geologie en bodemkunde aan bod komen;
b) ofwel minstens de graad van bachelor of een daarmee gelijkgeschakelde graad in een dergelijke opleiding en minstens zes jaar praktische ervaring hebben in het uitvoeren van bodemonderzoeken, verworven binnen tien jaar, voorafgaand aan de erkenningsaanvraag;
3° beschikken over minstens drie jaar praktische ervaring in een milieusector die relevant is voor het onderzoek inzake bodemverontreiniging, verworven binnen zes jaar, voorafgaand aan de erkenningsaanvraag;
4° beschikken over een getuigschrift van aanvullende vorming voor bodemsaneringsdeskundigen, module 1, dat door een erkend opleidingscentrum als vermeld in artikel 6, 4°, g), is uitgereikt met toepassing van de bepalingen van bijlage 17, die bij dit besluit is gevoegd;
5° beschikken over een kwaliteitsverantwoordelijke met minstens drie jaar praktische ervaring in een milieusector die relevant is voor het onderzoek inzake bodemverontreiniging, verworven binnen zes jaar voorafgaand aan de aanvraag, die bij de bodemsaneringsdeskundige de taken, vermeld in artikel 53/3, §1, 8°, uitvoert.
```

### flemish-vlarel-2010 p-8f738a2e8fa9d17bc400da3b (context by lk-3bc1cc3b-9b9a-4bbb-831d-10d7a0ef513e, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b, lk-f6c7c6fc-4270-4b90-8d9e-3153d9a4a57a, lk-fd4a0faa-9d28-47a8-a6e6-17107fe3d7cb)

```text
3.2.3. Projectbeheer. Management van technologische innovaties en van R&D-activiteiten vanuit een anticiperend milieuperspectief
3.2.4. [...]
3.3. Sociale en communicatieve facetten
3.3.1. Interne en externe communicatie en rapportage over milieu-aangelegenheden. Overleg binnen het Comité voor Preventie en Bescherming op het Werk. Samenwerking en afstemming tussen de milieucoördinator en de veiligheidschef. Externe communicatie en conflictbehandeling.
3.3.2. Het stimuleren van preventieve gedragsveranderingen en van « good housekeeping »-praktijken in organisaties. Het organiseren van opleidings- en vormingsactiviteiten voor het personeel.
3.4. Methodologische facetten
3.4.1. Milieueffectrapportage. Bepalen van de milieueffectrapportageplicht.
3.4.2. Veiligheidsrapportering en risicoanalysetechnieken vanuit het perspectief van de interne en externe veiligheid. Bepalen van de Seveso-plicht.
3.4.3. [...]
3.4.4. Het raadplegen van gegevensbestanden en informatiebronnen over industrieel milieubeheer
3° De cursus wordt afgesloten met een examen en met een eindwerk binnen het programma van de opleiding.
Een eindwerk binnen het programma van de opleiding aanvullende vorming voor milieucoördinator eerste niveau moet zich onderscheiden van een eindwerk binnen het programma van de opleiding aanvullende vorming voor milieucoördinator tweede niveau op basis van:
- de mate waarin het behandelde onderwerp wetenschappelijk is onderbouwd;
- de mate waarin het eindwerk over een zekere diepgang beschikt.
Voor de aanvullende vorming voor milieucoördinator tweede niveau wordt een eerder technische benadering van het onderwerp verwacht.
Een persoon die slaagt voor de aanvullende vorming, krijgt een getuigschrift van de aanvullende vorming voor milieucoördinatoren voor het overeenstemmende niveau.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarel-2010 p-092a2bc275e1c228fb9e8f81 (cited by lk-3bc1cc3b-9b9a-4bbb-831d-10d7a0ef513e, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b, lk-f6c7c6fc-4270-4b90-8d9e-3153d9a4a57a, lk-fd4a0faa-9d28-47a8-a6e6-17107fe3d7cb)

```text
ART. 53/6. (vanaf 2027-01-01)
Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :
1° beschikt over de nodige actuele vakliteratuur en technische gegevens over de uit te voeren werken met betrekking tot de erkenning;
2° zorgt ervoor dat een van de volgende voorwaarden vervuld is :
a) ieder boortoestel wordt bediend door, of de bediening staat onder het directe toezicht van een verantwoordelijke die over minstens drie jaar praktische ervaring beschikt in het uitvoeren van werken in het kader van de erkenning;
b) ieder boortoestel wordt bediend door een werknemer die beschikt over een attest dat hij de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, met gunstig gevolg heeft gevolgd;
3° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, vijfjaarlijks een opleiding met gunstig gevolg volgt. Die opleiding bestaat uit de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, of uit een bijscholing als vermeld in dezelfde bijlage, voor het personeel dat de algemene opleiding al met gunstig gevolg heeft gevolgd;
4° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, over het meest geschikte en in goede staat verkerende materieel beschikt dat voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de werken waarvoor de erkenning werd verkregen;
5° zorgt ervoor dat het personeel de nodige notities neemt tijdens de werken in het kader van de erkenning en, in voorkomend geval, een volledig boorverslag als vermeld in bijlage 5.53.1 van titel II van het VLAREM, opstelt;
6° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de werken waarvoor de erkenning werd verkregen;
7° voert alleen werken uit met betrekking tot ingedeelde inrichtingen als de nodige vergunning of aktename daarvoor voorhanden is en meldt de start van alle boor- en opvulwerken voorafgaandelijk via een webapplicatie van de Databank Ondergrond Vlaanderen aan de bevoegde afdeling en het departement, en houdt zich aan de geldende milieuvoorwaarden;
8° houdt een inventaris ter beschikking van de toezichthouders van alle werken die de laatste vijf jaar zijn uitgevoerd, met telkens de unieke code die verkregen is bij de Databank Ondergrond Vlaanderen, een boorverslag en de datum van de vergunning of aktename dan wel een verklaring dat het werken betrof voor een niet-ingedeelde inrichting;
9° bezorgt minimaal tweemaandelijks via een webapplicatie van de Databank Ondergrond Vlaanderen een inventaris van de werken die de voorbije periode zijn uitgevoerd, waarbij de boorverslagen in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, digitaal worden bezorgd;
10° informeert de klant voor de start van de boorwerkzaamheden schriftelijk, al dan niet digitaal, ten minste over de verplichtingen die verband houden met de geldende milieuvoorwaarden, de heffingsplicht grondwater en de heffingsplicht waterverontreiniging. Voor inrichtingen opgenomen in bijlage 1 van titel II van het VLAREM betreft het op zijn minst informatie over, wanneer dit van toepassing is, hoofdstukken 4.1, 5.53 en 5.55 van titel II van het VLAREM en hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018. Voor inrichtingen die niet ingedeeld zijn, betreft het op zijn minst informatie over afdeling 6.9.1 van titel II van het VLAREM en, wanneer dit van toepassing is, hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018. De minister kan nadere regels vastleggen met betrekking tot de invulling van deze informatieplicht;
11° voert alleen werken uit met materieel waarvan de essentiële motorisch aangedreven onderdelen voorzien zijn van een gps-volgsysteem dat autonoom, draadloos en ogenblikkelijk informatie doorstuurt naar de Databank Ondergrond Vlaanderen. De minister kan nadere regels vastleggen met betrekking tot de goede werking van het gps-volgsysteem. De minister kan eveneens nadere regels vastleggen met betrekking tot het met een gps-volgsysteem uit te rusten materieel, de informatie over de positie, het type activiteit en de werking van het materieel, die doorgestuurd moet worden en de wijze waarop;
12° bezorgt de gegevens, vermeld in artikel 5.53.6.1.2, §2, van titel II van het VLAREM, binnen de vastgestelde termijnen via een webapplicatie van de Databank Ondergrond Vlaanderen.
13° bezorgt het rapport, vermeld in artikel 5.53.6.6.1, vierde lid, van titel II van het VLAREM, binnen twee maanden via een webapplicatie van de Databank Ondergrond Vlaanderen.
```

### flemish-vlarel-2010 p-880b45f9edff0c1fba40ae8a (context by lk-3bc1cc3b-9b9a-4bbb-831d-10d7a0ef513e, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b, lk-f6c7c6fc-4270-4b90-8d9e-3153d9a4a57a, lk-fd4a0faa-9d28-47a8-a6e6-17107fe3d7cb)

```text
ART. 4. (vanaf 2027-01-01)
```

### flemish-vlarel-2010 p-a24c2252bf52bf39e24ac122 (context by lk-3e4faffe-5471-4a74-91c7-0e3c05682fe8, lk-787754ea-17d5-425f-bbb9-efdcc8846da0, lk-8a84d8ba-5ca8-4d31-899e-6135c537f3c8, lk-d13cf250-056c-449a-9501-53c9c0829291)

```text
ART. 24/1. (vanaf 2026-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 6, 4°, f) :
1° beschikken over degelijke procedures om de opleiding en de bijscholing met het bijhorende examen, vermeld in artikel 43/4, § 1 en § 2, te organiseren, waarbij alleen de personen tot de opleiding worden toegelaten die voldoen aan minstens een van de voorwaarden, vermeld in bijlage 13, die bij dit besluit is gevoegd;
2° het personeel dat belast wordt met het onderricht, beschikt over een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6° ;
3° een examenjury samenstellen, waarbij aan de volgende voorwaarden wordt voldaan :
a) de examenjury bestaat uit minstens twee specialisten in de onderwezen vakken en staat onder het voorzitterschap van een master in de ingenieurswetenschappen, master in de bio-ingenieurswetenschappen, master in de industriële wetenschappen, bachelor in de elektromechanica met afstudeerrichting klimatisering, of een persoon met minstens drie jaar praktijkervaring in de koelsector;
b) minstens één examenjurylid beschikt over een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6°.
```

### flemish-vlarel-2010 p-75218895d2230b033e383519 (cited by lk-3e4faffe-5471-4a74-91c7-0e3c05682fe8, lk-787754ea-17d5-425f-bbb9-efdcc8846da0, lk-8a84d8ba-5ca8-4d31-899e-6135c537f3c8, lk-d13cf250-056c-449a-9501-53c9c0829291)

```text
ART 39/1. (vanaf 2026-01-01)
De erkende airco-energiedeskundige, vermeld in artikel 6, 1°, f) :
1° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
2° voert de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM correct uit en interpreteert de resultaten correct;
3° bezorgt na iedere keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, een verslag van de keuring aan de exploitant van het gebouw met het airconditioningsysteem. Het keuringsverslag bevat het resultaat van de keuring, alsook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem en, in voorkomend geval, de evaluatie van de aanbevelingen die bij de vorige keuring werden geformuleerd;
4° houdt alle gegevens van de keuring op dusdanige wijze bij dat een controle op het verloop van de keuring mogelijk is. Die gegevens en het keuringsverslag worden gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en de keuringsinstelling, vermeld in artikel 58/2;
5° houdt een overzichtslijst bij van alle keuringen als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, die hij in het voorbije kalenderjaar uitgevoerd heeft;
6° volgt vijfjaarlijks de bijscholing en slaagt voor het bijhorende examen, vermeld in artikel 43/4, 2°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, f).
Als het certificaat van bekwaamheid inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 13/1, 3°, ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, moet de airco-energiedeskundige de bijscholing gevolgd hebben en voor het bijhorende examen geslaagd zijn, vermeld in het eerste lid, van dit artikel, voor hij de erkenning van rechtswege, vermeld in artikel 32, § 2, eerste lid, 6°, kan gebruiken.
```

### flemish-vlarel-2010 p-0cafff3531c292a2941c89a9 (context by lk-3e4faffe-5471-4a74-91c7-0e3c05682fe8, lk-787754ea-17d5-425f-bbb9-efdcc8846da0, lk-8a84d8ba-5ca8-4d31-899e-6135c537f3c8, lk-d13cf250-056c-449a-9501-53c9c0829291)

```text
ART. 43/4. (vanaf 2026-01-01)
```

### flemish-vlarel-2010 p-eeeb36bf7260f9a9679f5e85 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
```

### flemish-vlarel-2010 p-2c1c256e6620333a0ccd02fe (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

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

### flemish-vlarel-2010 p-9b5e68cee2f72f0f9e49c5c4 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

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

### flemish-vlarel-2010 p-841d56a1f20c4cf7b72c1a7b (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
ART. 5. (vanaf 2013-05-03)
Het referentielaboratorium van het Vlaamse Gewest publiceert op zijn website :
1° de beoordelingscriteria van ringtesten en technische proeven, vermeld in bijlage 10, die bij dit besluit is gevoegd, per pakket;
2° de voorwaarden waaraan ringtesten moeten voldoen, vermeld in bijlage 10/1, die bij dit besluit is gevoegd;
3° welke ringtesten of technische proeven het organiseert.
Het referentielaboratorium van het Vlaamse Gewest brengt een laboratorium schriftelijk per brief of per e-mail op de hoogte van de beoordelingscriteria, voorafgaand aan de deelname aan een ringtest of technische proef, als die georganiseerd wordt door het referentielaboratorium van het Vlaamse Gewest.
Het referentielaboratorium van het Vlaamse Gewest wordt geacht erkend te zijn als laboratorium in de verschillende disciplines en deeldomeinen als vermeld in artikel 6, 5°.
```

### flemish-vlarel-2010 p-9f4d0be9119fdb71d977fa93 (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
ART. 11. (vanaf 2013-05-03)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c) :
1° een natuurlijke persoon zijn;
2° a) hetzij minstens de graad van master of een daarmee gelijkgeschakelde graad hebben behaald en minstens drie jaar praktische ervaring hebben met het uitvoeren van opdrachten in het kader van de erkenning, verworven binnen vijf jaar voorafgaand aan de erkenningsaanvraag;
b) hetzij minstens de graad van bachelor of een daarmee gelijkgeschakelde graad hebben behaald en minstens vijf jaar praktische ervaring hebben met het uitvoeren van opdrachten in het kader van de erkenning, verworven binnen zeven jaar voorafgaand aan de erkenningsaanvraag;
3° met gunstig gevolg een opleiding hebben genoten waarin minstens de onderwerpen aan bod zijn gekomen, vermeld in bijlage 9, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-78a9dbd97cd93248c61dad91 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
ART. 13. (vanaf 2013-05-03)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de VR-deskundige, vermeld in artikel 6, 1°, e) :
1° een natuurlijke persoon zijn;
2° a) hetzij minstens de graad van master of een daarmee gelijkgeschakelde graad hebben behaald en minstens drie jaar praktische ervaring hebben met het meewerken aan het opstellen van veiligheidsrapporten en het uitvoeren van kwantitatieve risicoanalyses, risico-inventarisaties en risico-evaluaties met betrekking tot risico's, voor mens en milieu, bij industriële ongevallen waarbij gevaarlijke stoffen betrokken zijn, verworven binnen vijf jaar voorafgaand aan de erkenningsaanvraag;
b) hetzij minstens de graad van bachelor of een daarmee gelijkgeschakelde graad hebben behaald en minstens vijf jaar praktische ervaring hebben met het meewerken aan het opstellen van veiligheidsrapporten en het uitvoeren van kwantitatieve risicoanalyses, risico-inventarisaties en risico-evaluaties met betrekking tot risico's, voor mens en milieu, bij industriële ongevallen waarbij gevaarlijke stoffen betrokken zijn, verworven binnen zeven jaar voorafgaand aan de erkenningsaanvraag;
3° met gunstig gevolg een opleiding hebben genoten waarin minstens de onderwerpen aan bod zijn gekomen, vermeld in bijlage 9, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-37ed6edf26a1bee103b19837 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 1. Voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses, als vermeld in de algemene en sectorale milieuvoorwaarden en in de bijzondere vergunningsvoorwaarden van bepaalde inrichtingen of onderdelen van inrichtingen, wordt verstaan onder :
1° een laboratorium in de discipline water: een laboratorium in de discipline water, erkend voor de uitvoering van die bemonsteringen, metingen, beproevingen of analyses met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, voor het deeldomein afval-, oppervlakte-, grond- of drinkwater;
2° een laboratorium in de discipline lucht: een laboratorium in de discipline lucht, erkend voor de uitvoering van die bemonsteringen, metingen, beproevingen of analyses met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;
3° een milieudeskundige in de discipline bodemcorrosie: een milieudeskundige in de discipline bodemcorrosie, erkend voor de uitvoering van die beproevingen met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;
4° een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen: een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, erkend voor de uitvoering van die beproevingen met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu.
Niemand mag die monsternemingen, metingen, beproevingen en analyses uitvoeren zonder daarvoor in het bezit te zijn van een erkenning, in voorkomend geval als vermeld in :
1° in bijlage 3, 1°, van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu voor een laboratorium in de discipline water;
2° in bijlage 3, 2°, van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu voor een laboratorium in de discipline lucht;
3° in bijlage 4, van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu voor een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-fa8179b1028bdebef5ca8ad2 (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 2. Voor het uitvoeren van akoestische onderzoeken en het opstellen en het begeleiden van saneringsplannen als vermeld in de algemene en sectorale milieuvoorwaarden en in de bijzondere vergunningsvoorwaarden van bepaalde inrichtingen of onderdelen van inrichtingen, wordt met een milieudeskundige in de discipline geluid en trillingen bedoeld : een milieudeskundige in de discipline geluid en trillingen, deeldomein geluid, erkend volgens het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu.
```

### flemish-vlarem-ii-1995 p-6801b64f63f57aeeec3b6f4c (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 3. Om monsters te nemen en metingen, beproevingen en analyses uit te voeren als vermeld in de algemene en sectorale milieuvoorwaarden en in de bijzondere vergunningsvoorwaarden van bepaalde inrichtingen of onderdelen van inrichtingen, wordt verstaan onder een milieudeskundige in de discipline afval of bodem :
1° een laboratorium in de discipline afvalstoffen en andere materialen dat erkend is voor de uitvoering van bemonsteringen, metingen, beproevingen of analyses met toepassing van het VLAREL van 19 november 2010, voor afvalstoffen;
2° een laboratorium in de discipline bodem, deeldomein bodemsanering, dat erkend is voor de uitvoering van metingen, beproevingen of analyses met toepassing van het VLAREL van 19 november 2010, voor bodem en bodemmaterialen;
3° een bodemsaneringsdeskundige die erkend is met toepassing van het VLAREL van 19 november 2010, voor de resultaten in het kader van de uitvoering van bemonsteringen op bodem ter uitvoering van het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007.
```

### flemish-vlarel-2010 p-83e16c23e7ac83f2788a7f4f (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 1. In afwijking van artikel 11, 3°, kan op basis van een aanvraag die moet worden ingediend binnen een termijn van vijf jaar, te rekenen vanaf de datum van de inwerkingtreding van dit besluit, een persoon die de onderwerpen, vermeld in bijlage 9, die bij dit besluit is gevoegd, niet heeft gevolgd, als milieudeskundige in de discipline geluid en trillingen in de van toepassing zijnde deeldomeinen worden erkend als hij minstens vijf jaar ervaring heeft met de uitvoering van opdrachten in het kader van de erkenning.
In afwijking van artikel 11, 3°, moet die milieudeskundige van wie de erkenning van rechtswege is vervallen en die zijn erkenning opnieuw aanvraagt, de opleiding, waarvan de inhoud wordt beschreven in bijlage 9, 1°, niet volgen als hij minstens vijf jaar ervaring heeft in de uitvoering van de opdrachten in het kader van de erkenning.
```

### flemish-vlarel-2010 p-210680f2eccc32b92194e441 (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 2. De lichamen, erkend met toepassing van het koninklijk besluit van 2 april 1974 houdende de voorwaarden en modaliteiten voor de erkenning van de laboratoria en lichamen die, in het kader van de bestrijding van de geluidshinder, belast zijn met het beproeven van en de controle op apparaten en inrichtingen, zijn binnen de perken van hun erkenning erkend binnen het deeldomein geluid voor het beproeven en controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te dempen, op te slorpen, te meten of de hinder ervan te verhelpen. Die erkenning geldt niet voor het opstellen en begeleiden van saneringsplannen als vermeld bijlage 4.5.3 van titel II van het VLAREM.
```

### flemish-vlarel-2010 p-c46f0930d183e4fce62e0d72 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
ART. 92. (vanaf 2013-05-03)
In afwijking van artikel 12, § 1, 3°, kan op basis van een aanvraag die moet worden ingediend binnen een termijn van vijf jaar, te rekenen vanaf de datum van inwerkingtreding van dit besluit, een persoon die de onderwerpen, vermeld in bijlage 9, die bij dit besluit is gevoegd, niet heeft gevolgd, als MER-deskundige in de van toepassing zijnde disciplines en deeldomeinen worden erkend als hij minstens vijf jaar ervaring heeft met het opstellen van milieueffectstudies.
In afwijking van artikel 12, § 1, 3°, moet die MER-deskundige van wie de erkenning van rechtswege is vervallen en die zijn erkenning opnieuw aanvraagt, de opleiding, waarvan de inhoud wordt beschreven in bijlage 9, 2° of 3°, niet volgen als hij minstens vijf jaar ervaring heeft in de uitvoering van de opdrachten in het kader van de erkenning.
```

### flemish-vlarem-ii-1995 p-fbde868f384bd1aa340a49c3 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
* opgelost koper | 2,0 | mg/l
* totaal koper | 3,0 | mg/l
cadmium: Zn win., Pb raff., Cd prod.
totaal cadmium | 0,60 | mg/l
totaal cadmium daggemiddelde | 0,40 | mg/l
totaal cadmium maandgemiddelde | 0,20 | mg/l
kwik: RECUP., WINNING, RAFFINAGE KWIK
totaal kwik | 0,15 | mg/l
totaal kwik daggemiddelde | 0,10 | mg/l
totaal kwik maandgemiddelde | 0,05 | mg/l
som opgeloste metalen Ni + Cr + Cd + As + Cu + Hg + Pb | 8,0 | mg/l
```

### flemish-vlarem-ii-1995 p-9560cc6c4357d024c490cfce (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
ART. 1.3.1.1. (vanaf 2019-04-01)
```

### flemish-vlarel-2010 p-cdda0e62ad1fd1fad6b85136 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 2. Voor de toepassing van artikel 25/1, 25/2 en 53/3, § 1, 10° wordt verstaan onder beschikken over : ofwel zelf beschikken over, ofwel op continue basis ter beschikking hebben via :
1° een werknemer die zich via arbeidsovereenkomst ertoe verbindt om tegen loon en onder het gezag van de bodemsaneringsdeskundige arbeid te verrichten;
2° een zelfstandige op voorwaarde dat hij zijn dienstverlening met betrekking tot die kennis of ervaring maximaal aan drie bodemsaneringsdeskundigen ter beschikking stelt.
```

### flemish-vlarel-2010 p-d62194cccf309d6badd7ce17 (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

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

### flemish-vlarel-2010 p-90dca65d0595dbe20a64e255 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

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

### flemish-vlarel-2010 p-adf5222c998169ea3903e6c8 (context by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-0783415fc995ea87fa41d188 (cited by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-06cb8a8db25aa51358e0f49c (context by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7)

```text
ART. 25/3. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarde geldt voor een boorbedrijf als vermeld in artikel 6, 7°, a) :
1° voor elk operationeel boortoestel voor het uitvoeren van de werken in het kader van de gewenste erkenning een natuurlijke persoon in dienst hebben die aan minstens een van de volgende voorwaarden voldoet :
a) over minstens drie jaar praktische ervaring beschikken in het uitvoeren van werken in het kader van de gewenste erkenning, verworven binnen vijf jaar, voorafgaand aan de erkenningsaanvraag;
b) over een attest beschikken dat een algemene opleiding als vermeld in bijlage 16, die bij dit besluit is gevoegd, met gunstig gevolg werd gevolgd binnen vijf jaar, voorafgaand aan de erkenningsaanvraag.
```

### flemish-vlarel-2010 p-97f81b3139c4262e6cef0788 (cited by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7)

```text
ART 25/4. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
1° minstens één erkende koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, in dienst hebben;
2° voldoende erkende koeltechnici als vermeld in artikel 32, § 2, eerste lid, 7°, in dienst hebben om het verwachte activiteitenvolume te halen;
3° het bewijs leveren dat de nodige instrumenten en procedures beschikbaar zijn voor de erkende koeltechnicus, vermeld in artikel 32, § 2, eerste lid, 7° ;
4° met goed gevolg gekeurd zijn door een erkende keuringsinstelling als vermeld in artikel 32, § 2, eerste lid, 14°, waarbij de voorwaarden, vermeld in punt 1° tot en met 3°, nagegaan worden.
```

### flemish-vlarel-2010 p-44a5a9eaff3948a206206839 (context by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7)

```text
ART 25/5. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) :
1° minstens één erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8°, in dienst hebben;
2° voldoende erkende technici voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8°, in dienst hebben om het verwachte activiteitenvolume te halen;
3° het bewijs leveren dat de nodige instrumenten en procedures beschikbaar zijn voor de erkende technicus voor brandbeveiligingsapparatuur, vermeld in artikel 32, § 2, eerste lid, 8°.
```

### flemish-vlarel-2010 p-dc930ebbf9c2aa058e2e4f90 (context by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7, lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
§ 2. De volgende personen zijn van rechtswege erkend als :
1° technicus vloeibare brandstof als vermeld in artikel 6, 2°, a) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 14;
2° technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 15;
3°...;
4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;
5° milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit, vermeld in artikel 6, 3°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 19.
6° airco-energiedeskundige als vermeld in artikel 6, 1°, f) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 13/1.
7° koeltechnicus als vermeld in artikel 6, 2°, e) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/1;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 4 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
8° technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/2;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 5 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
9° technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/3;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 2015/2066 een geldig certificaat hebben behaald;
10° technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/4;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 306/2008 een geldig certificaat hebben behaald;
11° technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i) :
```

### flemish-vlarel-2010 p-526068b0af03f07f67f4407e (cited by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7, lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/5;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 307/2008 een geldig certificaat hebben behaald;
12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
a) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;
b) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
13° bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) : de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 8 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
14° keuringsinstelling als vermeld in artikel 6, 8° : de instellingen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/6;
15° milieucoördinator als vermeld in artikel 6, 3°, a), van dit besluit: de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 18 van dit besluit.
De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning.
De erkenning, vermeld in het eerste lid, 14°, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de afdeling, bevoegd voor milieuvergunningen, en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon, vermeld in het eerste lid, 15°, legt zijn getuigschrift van aanvullende vorming voor milieucoördinatoren van het eerste, het tweede of overgangsniveau voor aan de bevoegde afdeling, bij melding van het gebruik van de erkenning.
```

### flemish-vlarel-2010 p-3055dffbba9b9d5451d8814c (cited by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7, lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-43c656f01510132aba3e3a4d (context by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7)

```text
ART 38. (vanaf 2025-03-02)
De erkende MER-deskundige, vermeld in artikel 6, 1°, d) :
1° beschikt over de nodige software voor het voorspellen van effecten van plannen en projecten op mens en milieu en kan die hanteren en de resultaten ervan correct interpreteren;
2° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
3° blijft op de hoogte van de recentste ontwikkelingen en wetgeving over de discipline waarvoor hij erkend is, door jaarlijks acht bijscholingspunten te verzamelen als vermeld in bijlage 26, die bij dit besluit is gevoegd;
4° mag zijn erkenning niet gebruiken als :
a) hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
b) de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
c) hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
d) er financiële banden zijn tussen hem en de opdrachtgever;
e) hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever.
```

### flemish-vlarel-2010 p-7a638b41063392e22465d023 (context by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7)

```text
3° het concentratieniveau van de te bepalen parameters moet relevant zijn voor de toetsingswaarden die opgenomen zijn in de wetgeving die van toepassing is in het Vlaamse Gewest. Als in die wetgeving een meetbereik is vastgelegd, moet het concentratieniveau bij de ringtesten daaraan voldoen;
4° de te bepalen componenten in de monsters moeten overeenstemmen met die welke opgelijst zijn in de verschillende analysemethodes, beschreven in het desbetreffende compendium. Van die componenten moet voor iedere analysemethode minstens hetzelfde aantal aanwezig zijn in een concentratie die niet lager is dan tweemaal de rapportagegrens volgens de wetgeving die van toepassing is in het Vlaamse Gewest, en niet hoger dan vijfmaal de toetsingswaarde die van toepassing is in het Vlaamse Gewest, als in een vergelijkbare ringtest, georganiseerd door het referentielaboratorium van het Vlaamse Gewest;
5° de ringtest moet, wat de algemene bepalingen, gegevensverwerking en beoordeling betreft, voldoen aan alle criteria die opgenomen zijn in hoofdstuk 1 van bijlage 10;
6° als bij de beoordeling een scoringssysteem gebruikt wordt op basis van een consensuswaarde of spreiding van de deelnemers, moeten die waarden gebaseerd zijn op minimaal vijf laboratoria, en mogen daarbij alleen resultaten in rekening gebracht worden die verkregen zijn volgens de methode, vastgelegd in artikel 45;
7° in geval van een ringtest waarbij de beoordeling berust op vergelijking met een vaste toegestane afwijking, moeten de resultaten beoordeeld worden op basis van de vaste toegestane afwijking die gebruikt wordt in de ringtest, georganiseerd door het referentielaboratorium van het Vlaamse Gewest.
```

### flemish-vlarel-2010 p-396accb1a31fa2a2c575874f (cited by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7)

```text
ART. 8. (vanaf 2014-10-04)
De volgende algemene erkenningsvoorwaarden gelden voor alle erkenningen, vermeld in artikel 6:
1° de aanvrager van de erkenning en, in voorkomend geval, de natuurlijke personen waarvan de identiteit moet worden vermeld in de aanvraag, hebben in de periode van drie jaar die de erkenningsaanvraag voorafgaat, in een lidstaat van de Europese Economische Ruimte geen strafrechtelijke veroordeling opgelopen voor overtredingen van de milieuwetgeving die verband houden met het gebruik van de erkenning;
2° in de periode van twee jaar die de erkenningsaanvraag voorafgaat, werd geen erkenning van de aanvrager met hetzelfde voorwerp opgeheven met toepassing van artikel 54, §1, 2°, wegens de schending van een of meer van de algemene of bijzondere gebruikseisen van de erkenning.
```

### flemish-vlarel-2010 p-f8e0d81f68f9bcd790a21191 (context by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7)

```text
ART. 22. (vanaf 2014-10-04)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 6, 4°, c) :
1° beschikken over degelijke procedures om de opleiding of de opleiding en de bijscholing inzake gasvormige brandstof module GI of de modules GI en GII met het bijhorende examen, vermeld in artikel 43/1, § 1 en § 2, te organiseren;
2° beschikken over bevoegd technisch personeel dat belast wordt met het theoretische en praktische onderricht. Het personeel dat belast wordt met het onderricht, beschikt over een erkenning als technicus gasvormige brandstof als vermeld in artikel 32, § 2, eerste lid, 2°. Het certificaat van bekwaamheid inzake gasvormige brandstof werd behaald in een ander opleidingscentrum dan waar het personeelslid onderricht geeft;
3° een examenjury samenstellen, waarbij aan de volgende voorwaarden wordt voldaan :
a) de jury bestaat uit minstens drie specialisten in de onderwezen vakken en staat onder het voorzitterschap van een master of een bachelor uit een afstudeerrichting of opleiding als vermeld in bijlage 5, die bij dit besluit is gevoegd, of een persoon met minstens tien jaar ervaring in de materie die erkend is als technicus gasvormige brandstof en die actief is in het vak;
b) minstens twee juryleden beschikken over een erkenning als technicus gasvormige brandstof als vermeld in artikel 32, § 2, eerste lid, 2°. Het certificaat van bekwaamheid inzake gasvormige brandstof werd behaald in een ander opleidingscentrum dan waar ze jureren;
c) minstens een van de leden van de examenjury is een erkende technicus gasvormige brandstof die extern is aan het opleidingscentrum en die actief is in de verwarmingswereld.
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-fde56b28a1cff9f1f50d0f17 (cited by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7, lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
Artikel 10
Bestaande certificaten, opfriscursussen of evaluatieprocessen
De lidstaten zorgen ervoor dat de in artikel 10, lid 9, van Verordening (EU) 2024/573 voorgeschreven opfriscursussen of evaluatieprocedures de in bijlage I bij deze verordening vermelde praktische vaardigheden en theoretische kennis van de gecertificeerde natuurlijke personen aantonen. Daartoe zien zij erop toe dat:
a) | houders van certificaten van categorie I en categorie II overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor respectievelijk certificaat A1 en certificaat A2, zoals bedoeld in artikel 3, lid 2, punten a) en b), van deze verordening en zoals vermeld in bijlage I bij deze verordening;
b) | houders van certificaten van categorie III overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor certificaat D, zoals bedoeld in artikel 3, lid 2, punt e), van deze verordening en zoals vermeld in bijlage I bij deze verordening;
c) | houders van certificaten van categorie IV overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor certificaat E, zoals bedoeld in artikel 3, lid 2, punt f), van deze verordening en zoals vermeld in bijlage I bij deze verordening.
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-5d04eb0b383c6b31cff47666 (cited by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7, lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
Artikel 11
Uitvoeringsverordening (EU) 2015/2067 wordt ingetrokken.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening en worden gelezen volgens de concordantietabel in bijlage II.
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-d4321230bb365cd07d0fc5d8 (context by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7, lk-aadae1ff-9227-46c7-9e8e-b62b49af13da; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 12
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Brussel, 6 september 2024.
Voor de Commissie
De voorzitter
Ursula VON DER LEYEN
(1) PB L, 2024/573, 20.2.2024, ELI: http://data.europa.eu/eli/reg/2024/573/oj.
(2) Uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat (PB L 301 van 18.11.2015, blz. 28, ELI: http://http://data.europa.eu/eli/reg_impl/2015/2067/oj).
(3) Richtlijn 2012/19/EU van het Europees Parlement en de Raad van 4 juli 2012 betreffende afgedankte elektrische en elektronische apparatuur (AEEA) (PB L 197 van 24.7.2012, blz. 38, ELI: http://data.europa.eu/eli/dir/2012/19/oj).
BIJLAGE I
Minimumeisen ten aanzien van de vaardigheden en kennis die de evalueringsinstanties moeten testen
1) | Het examen voor elk van de in artikel 3, lid 2, genoemde certificaten omvat het volgende: a) | een theoretische test met een of meer vragen om die vaardigheid of kennis te testen, zoals in de categoriekolommen aangegeven met “T”. In verband met de certificaten A1 en A2 heeft ten minste één vraag betrekking op de specifieke kenmerken van CO2 en ammoniak en heeft ten minste één vraag betrekking op de energie-efficiëntie van apparatuur; in verband met de certificaten B en C heeft ten minste één vraag betrekking op de specifieke kenmerken van koolwaterstoffen; b) | een praktische test waarbij de aanvrager de overeenkomstige taak verricht met de relevante materialen, instrumenten en apparatuur, zoals in de categoriekolommen aangegeven met “P”.
2) | Het examen heeft betrekking op elk van de in de rubrieken 1, 2, 3, 4, 5, 10 en 11 van onderstaande tabel genoemde vaardigheids- en kennisgroepen. Daarnaast omvat het voor de certificaten A1 en A2 de in rubriek 12 van die tabel vermelde vaardigheids- en kennisgroep, voor certificaat B de in rubriek 13 van die tabel vermelde vaardigheids- en kennisgroep en voor certificaat C de in rubriek 14 van die tabel vermelde vaardigheids- en kennisgroep.
3) | Het examen heeft betrekking op ten minste één van de in de rubrieken 6, 7, 8 of 9 van onderstaande tabel genoemde vaardigheids- en kennisgroepen. De kandidaat weet vóór het examen niet in welke van deze vier onderdelen hij/zij zal worden geëxamineerd.
4) | De lidstaten zorgen ervoor dat hun certificerings- en opleidingsprogramma’s in overeenstemming zijn met de toepasselijke normen. | Certificaat VAARDIGHEDEN EN KENNIS | A1 | A2 | B | C | D | E 1 | Wetgeving en elementaire thermodynamica 1.00 | Basiskennis van de toepasselijke EU- en nationale wetgeving, met name de F-gassenverordening, de richtlijn afgedankte elektrische en elektronische apparatuur (AEEA) en de richtlijn ecologisch ontwerp | T | T | T | T | T | T 1.01 | Kennis van de elementaire ISO-standaardeenheden voor temperatuur, druk, massa, dichtheid en energie | T | T | T | T | T | T 1.02 | Begrip van de basistheorie van koelsystemen: elementaire thermodynamica (kernbegrippen, -parameters en -processen zoals oververhitting, hogedrukzijde, compressiewarmte, enthalpie, koelwerking, lagedrukzijde, onderkoeling), eigenschappen en thermodynamische transformaties van koelmiddelen inclusief identificatie van zeotropische mengsels en vloeibare toestanden | T | T | T | T | T | — 1.03 | Gebruik van relevante tabellen en diagrammen en interpretatie ervan in de context van indirecte lekkagecontrole (inclusief controle van de goede werking van het systeem): log (p),h-diagram, verzadigingstabellen voor een koelmiddel, diagram van één compressiekoelkringloop | T | T | T | T | — | T 1.04 | Beschrijving van de functie van de hoofdonderdelen van het systeem (compressor, verdamper, condensor, thermostatische expansieventielen) en de thermodynamische transformaties van het koelmiddel | T | T | T | T | T | — 1.05 | Kennis van de basiswerking van de volgende onderdelen van een koelsysteem en de rol en het belang ervan voor de preventie en identificatie van koelmiddellekkage: a) ventielen (kogelventielen, membranen, bolventielen, ontlastventielen), b) temperatuur- en drukregelaars, c) kijkglazen en vochtindicators, d) ontdooiingsregelaars, e) systeembeschermers, f) meetinstrumenten zoals een manifoldthermometer, g) olieregelsystemen, h) ontvangers, i) vloeistof- en olieafscheiders, rekening houdend met de specifieke kenmerken van de werking met licht ontvlambare of giftige koelmiddelen (koolwaterstoffen of NH3) en onder hoge druk staande koelmiddelen (CO2) | T | T | T | T | — | — 1.06 | Kennis van het specifieke gedrag, de fysieke parameters, de oplossingen, de systemen, afwijkingen van alle alternatieve koelmiddelen in de koelkringloop en van de onderdelen voor het gebruik ervan | T | T | T | T | T | T 1.07 | Kennis van de eigenschappen van koolwaterstoffen, CO2, NH3 en andere niet-gefluoreerde koelmiddelen in vergelijking met koelmiddelen met F-gas | T | T | T | T | T | T 1.08 | Kennis van ontvlambaarheid, vlamverspreiding, beperkingen van de hoeveelheid vulling, maximale personeelsbezetting bij aanwezigheid van HFK’s, H(C)FO’s en koolwaterstoffen | T | T | T | T | T | T 1.09 | Kennis van de druk van CO2, transkritische en subkritische processen, log (p),h-diagram, verzadigingstabellen van CO2, aggregatietoestand van CO2 (vorming van droogijs) | — | — | T | — | — | — 1.10 | Kennis van de toxiciteit van NH3, de verschillen tussen systemen
[... 23192 more characters]
```

### flemish-vlarel-2010 p-e4bd613e027208511758215f (context by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7, lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
§ 2. De volgende personen zijn van rechtswege erkend als :
1° technicus vloeibare brandstof als vermeld in artikel 6, 2°, a) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 14;
2° technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 15;
3°...;
4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;
5° ...
6° airco-energiedeskundige als vermeld in artikel 6, 1°, f) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 13/1.
7° koeltechnicus als vermeld in artikel 6, 2°, e) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/1;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 4 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
8° technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/2;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 5 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
9° technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/3;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 2015/2066 een geldig certificaat hebben behaald;
10° technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/4;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 306/2008 een geldig certificaat hebben behaald;
11° technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i) :
```

### flemish-vlarel-2010 p-4e9e00198ad5a2a7f8c7170b (cited by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7, lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/5;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 307/2008 een geldig certificaat hebben behaald;
12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
a) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;
b) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
13° bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) : de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 8 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
14° keuringsinstelling als vermeld in artikel 6, 8° : de instellingen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/6;
15° ...
De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning.
De erkenning, vermeld in het eerste lid, 14°, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de afdeling, bevoegd voor milieuvergunningen, en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling.
```

### flemish-vlarel-2010 p-f3fa961199e40ec881d162ff (context by lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7, lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-91d68568c345d21405d3046f (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
§ 9. Het erkende opleidingscentrum, vermeld in paragraaf 1, zorgt ervoor dat de examenjuryleden goed op de hoogte zijn van de relevante examenmethoden en examendocumenten.
```

### flemish-vlarel-2010 p-2c390905117a6255981c1902 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
ART 53/7. (vanaf 2022-11-26)
Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :
1° zorgt ervoor dat erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7° ;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert dit, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
```

### flemish-vlarel-2010 p-5b20cf43ad91d55180370518 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° houdt de volgende zaken ten minste vijf jaar bij :
a) per exploitant en per koelinstallatie of warmtepomp : de registraties, vermeld in punt 2° ;
b) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;
c) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die koelmiddelen;
d) de schriftelijke meldingen over het overschrijden van het maximaal relatief lekverlies als vermeld in punt 4° ;
4° gaat na iedere bijvulling na of het maximaal relatief lekverlies, vermeld in artikel 5.16.3.3, § 6, en artikel 6.8.1.2 van titel II van het VLAREM, niet overschreden werd. Als blijkt dat het maximaal relatief lekverlies overschreden is en maatregelen moeten worden getroffen, brengt het koeltechnisch bedrijf ten minste de eigenaar of beheerder schriftelijk op de hoogte van de vastgestelde lekkage en formuleert het een voorstel van te nemen maatregelen;
5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;
7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;
10° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-4e30776d889927fab9d82cd4 (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
ART. 54. (vanaf 2022-11-26)
```

### flemish-vlarel-2010 p-f7f08c3ed3758e785c6f3f9b (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
4) energetische aspecten van koeltechniek:
- invloed van verschillende parameters;
- met betrekking tot de verschillende onderdelen van een koelinstallatie;
- met betrekking tot de werking en regeling van een koelinstallatie;
- energiebesparing bij koelinstallaties;
- soorten koelafgiftesystemen en hun invloed op het energieverbruik;
- met betrekking tot directe en indirecte koelsystemen;
- met betrekking tot warmtepompen;
5) soorten, opbouw, werking en regeling van luchtbehandelingssystemen en hun invloed op het energieverbruik;
6) warmteafgiftesystemen: soorten warmteafgiftesystemen en hun invloed op het energieverbruik;
c) module 3: het correct uitvoeren van de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM.
2° De bijscholing met het bijhorende examen van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), bestaat uit minstens 6 uren. De bijscholing bestaat uit een herhaling van de belangrijkste aspecten, vermeld in punt 1°, rekening houdend met de evolutie van de regelgeving en de technieken, en eventuele wijzigingen in de uitvoering van de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel Il van het VLAREM.
BIJLAGE 16. (vanaf 2019-10-01)
Inhoud van de algemene opleiding en bijscholing, vermeld in artikel 25/3, 1°, b), en artikel 53/6, 2° en 3°
De programma's van de algemene opleiding en bijscholing beantwoorden ten minste aan de volgende voorwaarden:
1° ze zijn zo opgevat dat ze de kandidaat in staat stellen de nodige kennis en bekwaamheid te verwerven voor het vervullen van het geheel van de decretale en reglementaire taken;
2° ze omvatten ten minste:
- 16 uur theoretisch onderricht en 8 uur praktisch onderricht voor de algemene opleiding;
- 4 uur theoretisch onderricht en 4 uur praktisch onderricht voor een bijscholing.
In de algemene opleiding komen, als dat relevant is, de volgende onderwerpen aan bod:
```

### flemish-vlarel-2010 p-16e9d3ca9cba3292df37f583 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
1° wetgeving:
a) titel Il van het VLAREM met betrekking tot de werken, vermeld in artikel 6, 7°, a), van het VLAREL;
b) het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en de uitvoeringsbesluiten ervan met betrekking tot de werken, vermeld in artikel 6, 7°, a) van het VLAREL;
c) VLAREL met betrekking tot boorbedrijven;
2° de verschillende boortechnieken;
3° de bediening en werking van de machines;
4° (hydro)geologie;
5° geotechniek;
6° de monsternames;
7° de afwerking van pomp- en peilputten en boringen;
8° het buiten gebruik stellen van pomp- en peilputten en boringen;
9° het boorverslag;
10° informatiebronnen.
De bijscholing bestaat uit een herhaling van de belangrijkste aspecten van de algemene opleiding, rekening houdend met de evolutie van de regelgeving en de technieken, en de disciplines waarvoor het boorbedrijf erkend is.
BIJLAGE 21 (vanaf 2019-10-01)
Minimale technische uitrusting als vermeld in artikel 53/7, 6°
| cat. I | cat. II | cat. III | cat. IV
manifold met soepele verbindingen | X | X | X
recuperatiegroep voor koelmiddelen waarbij na het overpompen een druk van 0,5 bar absoluut wordt bereikt | X | X | X
koelmiddelcilinder (nieuw of gerecycleerd) met geldige keuring voor het benodigde gas + lege koelmiddelcilinder met geldige keuring en met dubbele afsluiters, geschikt voor de recuperatie en afvalophaling van koelgassen | X | X | X
```

### flemish-vlarel-2010 p-ee93d5869b05ba42c4aeac54 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
tweetrapsvacuümpomp | X | X
weegschaal met een aanwijsnauwkeurigheid van minimaal 0,01 kg voor koelmiddelcilinders met een inhoud aan koelmiddel die kleiner is dan 30 kg, met een aanwijsnauwkeurigheid van minimaal 0,1 kg voor koelmiddelcilinders met een koelmiddelinhoud die groter is dan of gelijk is aan 30 kg, en met een minimale aanwijsnauwkeurigheid van 0,3% van de koelmiddelinhoud van de koelmiddelcilinder voor koelmiddelcilinders met een inhoud vanaf 300 kg | X | X | X
vacuümmeter | X | X
elektronische lekdetector met een lekdetectiegevoeligheid van ten minste 5 g/jaar | X | X | | X
zeepoplossing of een vergelijkbaar product | X | X
cilinder met een inert gas (droge stikstof, argon of helium), voorzien van reduceerventiel en debietmeter | X | X
digitale thermometer met contactsonde of infraroodthermometer | X | X
hardsoldeerinstallatie met gasdrukregelaar en zuurstofdrukregelaar en leidingen, voorzien van terugslagkleppen | X | X
elektrische multimeter | X | X
ampèremeter | X | X
BIJLAGE 24 (vanaf 2019-10-01)
Bijlage 24. Lijst met minimumgegevens van het certificaat als vermeld in artikel 53/9, 3°
1° de naam, het adres, het telefoonnummer en het e-mailadres van de keuringsinstelling;
2° het erkenningsnummer dat is toegekend door de Vlaamse overheid aan de keuringsinstelling;
3° het logo van de keuringsinstelling;
4° de naam van het koeltechnisch bedrijf;
5° de rechtsvorm van het bedrijf;
6° het adres van de maatschappelijke zetel van het bedrijf;
7° de voor- en achternaam en de handtekening van de directeur van de keuringsinstelling;
8° het certificaat- en erkenningsnummer die toegekend worden aan het bedrijf en de aanvangsdatum van de erkenning;
```

### flemish-vlarel-2010 p-8dd661c83759ed039a3bf548 (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
9° de activiteiten die de houder mag verrichten.
```

### flemish-vlarel-2010 p-fb4a33de1209b7572b17229a (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
§ 1. Het gebruik van de erkenning, met inbegrip van de erkenning van rechtswege, is onderworpen aan de naleving van de algemene en bijzondere gebruikseisen.
```

### flemish-vlarel-2010 p-1f4fd8383f69e5caead85efd (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
§ 2. De eisen die gesteld worden aan het gebruik van uitrusting en materiaal zijn niet van toepassing op dienstverrichters die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, als de goede kwaliteit van de uit te voeren taken daardoor niet in het gedrang wordt gebracht.
```

### flemish-vlarel-2010 p-1e03ca8c1abbf1919ae5aab1 (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
ART. 58. (vanaf 2011-01-01)
Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid.
```

### flemish-vlarel-2010 p-973ef77545704b99a006f985 (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
§ 10. De erkende natuurlijke persoon toont op verzoek van de klant een geldig identiteitsbewijs.
```

### flemish-vlarel-2010 p-c2e52a9041e9e6698f0693f9 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
ART 40/1. (vanaf 2022-11-26)
De erkende koeltechnicus, vermeld in artikel 6, 2°, e) :
1° die in het bezit is van een certificaat van categorie I, II, III of IV mag de volgende werkzaamheden uitvoeren aan stationaire koelinstallaties of warmtepompen met zowel gefluoreerde broeikasgassen als ozonlaagafbrekende stoffen of aan koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten :
a) in geval van categorie I : de werkzaamheden, vermeld in artikel 3, lid 2, a), van verordening nr. 2015/2067;
b) in geval van categorie II : de werkzaamheden, vermeld in artikel 3, lid 2, b), van verordening nr. 2015/2067;
c) in geval van categorie III : de werkzaamheden, vermeld in artikel 3, lid 2, c), van verordening nr. 2015/2067;
d) in geval van categorie IV : de werkzaamheden, vermeld in artikel 3, lid 2, d), van verordening nr. 2015/2067;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert ze, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
```

### flemish-vlarel-2010 p-1d38b99ade3ee9fdcc16de03 (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
4° slaagt vijfjaarlijks voor het actualisatie-examen in een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), of voor een gelijkwaardig examen dat aanvaard is door de bevoegde afdeling. Als het certificaat van bekwaamheid als vermeld in artikel 17/1, 2°, of artikel 32, § 2, eerste lid, 7°, b), ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, slaagt hij voor het actualisatie-examen of voor een gelijkwaardig examen vóór hij de erkenning kan gebruiken. De examens die gelijkwaardig worden bevonden, worden gepubliceerd op de website van de bevoegde afdeling;
5° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
6° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
7° beschikt over een vertaling van zijn certificaat van categorie I, II, III of IV naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven;
8° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de koelwagen of koelaanhangwagen die een koeleenheid met gefluoreerde broeikasgassen bevat:
a) bij de initiële installatie of een aanpassing van de koeleenheid waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt:
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid en eveneens in ton CO2-equivalent;
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-6ec293cc9b28631d9ff0d24a (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
Artikel 9
Voorwaarden voor wederzijdse erkenning
1. De wederzijdse erkenning van certificaten tussen de lidstaten geldt alleen voor certificaten die overeenkomstig artikel 4 voor natuurlijke personen en artikel 6 voor rechtspersonen zijn afgegeven voor de in die certificaten vermelde activiteiten.
2. De lidstaten mogen houders van in een andere lidstaat afgegeven certificaten geen evaluatie- of andere beoordelingsprocedures of onevenredige administratieve eisen opleggen met het oog op de erkenning van deze certificaten of met het oog op het in dienst nemen van houders van deze certificaten voor de daarin vermelde activiteiten.
3. De lidstaten mogen houders van een in een andere lidstaat afgegeven certificaat om een vertaling vragen van dat certificaat in een andere officiële taal van de Unie.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-256b709a51b33a30e8f1e701 (context by lk-cc9c7408-40f0-431c-a80c-49ac19bc691b)

```text
ART 70. (vanaf 2025-01-01)
Bijlage 5.17.7 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt vervangen door de bijlage die als bijlage 3 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-a75eb364186f783cfa3ba105 (cited by lk-cc9c7408-40f0-431c-a80c-49ac19bc691b)

```text
ART 71. (vanaf 2024-12-31)
In artikel 90 van het besluit van de Vlaamse Regering van 24 juni 2022 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, het besluit van de Vlaamse Regering van 19 juli 2013 tot regeling van de informatie-, preventie-, inperkings- en herstelplicht inzake milieuschade, het verzoek om maatregelen en de beroepsprocedure, het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, het besluit van de Vlaamse Regering van 3 mei 2019 tot wijziging van diverse besluiten inzake leefmilieu en landbouw wordt het jaartal “2025” vervangen door het jaartal “2027”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9277940993c007a797e02c9a (cited by lk-cc9c7408-40f0-431c-a80c-49ac19bc691b)

```text
ART 72. (vanaf 2025-01-01)
Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9c6e9421f3b3d5a7d74a6f7e (context by lk-cc9c7408-40f0-431c-a80c-49ac19bc691b)

```text
ART 73. (vanaf 2025-01-01)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
BIJLAGE 1 (vanaf 2025-01-01)
Vervanging van bijlage 5.17.2 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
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

### flemish-vlarel-2010 p-b45c4a293b17f42b460d83d3 (context by lk-f574fa51-cbd1-40d1-b654-136d5223491c)

```text
§ 1. De bevoegde afdeling kan een centraal stooktoestel dat door een erkende technicus gekeurd is vóór de eerste ingebruikname, onderhouden is als vermeld in het besluit inzake het onderhoud en nazicht van centrale stooktoestellen, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de de bevoegde afdeling.
Een willekeurige selectie van ten minste een statistisch relevant percentage van alle attesten van de onderhoudsbeurten die jaarlijks worden verstrekt, wordt aan een controle onderworpen.
```

### flemish-vlarel-2010 p-91228dfe74eae1f76ecdf5db (cited by lk-f574fa51-cbd1-40d1-b654-136d5223491c)

```text
§ 2. de bevoegde afdeling kan de keuringen, vermeld in artikel 39/1, eerste lid, 2°, of de keuringsverslagen, vermeld in artikel 39/1, eerste lid, 3°, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
Een willekeurige selectie van ten minste een statistisch relevant percentage van alle keuringsverslagen die jaarlijks worden verstrekt, wordt aan een controle onderworpen.
```

### flemish-vlarel-2010 p-1c57a4c977ef2c4e79620047 (context by lk-f574fa51-cbd1-40d1-b654-136d5223491c)

```text
§3. de bevoegde afdeling kan een stookolietank die door een erkende stookolietechnicus gecontroleerd, onderhouden of buiten gebruik gesteld is als vermeld in afdeling 5.17.2, 5.17.3, 6.5.4 en 6.5.5 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-vlarel-2010 p-642778fa3541c677c557c503 (context by lk-f574fa51-cbd1-40d1-b654-136d5223491c)

```text
ART. 43/2. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-3caf20b1616d3c6ce8fc069b (cited by lk-f574fa51-cbd1-40d1-b654-136d5223491c)

```text
ART. 58/1. (vanaf 2024-07-01)
```

