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
  "seconds": 14.4,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.2,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 }
]
```

## lk-d6a33767-172a-41d9-bf3f-c7dec8e88649

- inputSha256: `a3dee401226fcc910240df707fd146e548ccdc570020e7600f46d9c96959cfd5`
- dependencyDigests: `{"lk-9dc48910-e224-4416-8c06-1d58c9b54653": "8cf0913d8022e42084f2a99f052433523bf9eabc03b4687bcb8d05f5a5ddf01a"}`
- passages: flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (cited), flemish-vlarem-ii-1995/p-e6e80961ced80856567e1114 (cited), flemish-vlarem-ii-1995/p-e0ec376cb411efd47c1f27e0 (cited), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context), flemish-vlarem-ii-1995/p-84a03672c99efb4141d08120 (context), flemish-vlarema-2012/p-3c9c0ada545d8e0344a64f72 (context), flemish-vlarema-2012/p-3ceb006e840b8c29a7e7fe96 (cited), flemish-vlarema-2012/p-7c0339db5043f14de81a1a4f (context), flemish-vlarema-2012/p-95f3e2616b1a54dab182fd4f (context), flemish-vlarema-2012/p-e1df8943e73b0b02e10bede9 (cited), flemish-vlarema-2012/p-f07e82666a72812b2b1b324e (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-ba4f2d9f1faee7af035b849a (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-a4b8537bc20f041fa3930453 (cited), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-c2ca6aae462061f1a3378721 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6a33767-172a-41d9-bf3f-c7dec8e88649","kind":"obligation","title":"VLAREM II art. 6.13.2.2 § 2, 4° (Part 6, non-classified transformers of art. 6.13.1.1, 1°-2°; version from 12 December 2022): for a PCB or PCT transformer that may continue to be used under VLAREMA art. 5.2.8.5 § 2, draining oil with PCBs or PCTs or removing the outer plates (untanking) is done only by a firm licensed for it, and the transformer is not refilled with ordinary (combustible) oil but, for example, with silicone oil","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3dfc7ebd22b1cfd32256f987","versionStart":"2022-12-12","quote":"ART 6.13.2.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6e80961ced80856567e1114","versionStart":"2022-12-12","quote":"§ 1. Met behoud van de toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, beantwoorden de transformatoren aan al de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;\n2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0ec376cb411efd47c1f27e0","versionStart":"2022-12-12","quote":"§ 2. De voorwaarde, vermeld in paragraaf 1, eerste lid, 1°, is niet van toepassing op pcb- of pct-bevattende transformatoren die conform artikel 5.2.8.5, § 2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA) verder mogen worden gebruikt. Met behoud van de toepassing van de voorwaarden, vermeld in paragraaf 1, worden voor de voormelde transformatoren die pcb's of pct's bevatten, de volgende voorwaarden nageleefd:"},{"id":"e14","sourceId":"flemish-vlarema-2012","passageId":"p-3ceb006e840b8c29a7e7fe96","versionId":"1431641","versionStart":"2021-08-27","quote":"§ 2. In afwijking van paragraaf 1 mogen de transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, ofwel worden gereinigd overeenkomstig artikel 5.2.8.7, § 2, ofwel uiterlijk op 31 december 2025 worden verwijderd."},{"id":"e15","sourceId":"flemish-vlarema-2012","passageId":"p-e1df8943e73b0b02e10bede9","versionId":"1191423","versionStart":"2012-06-01","quote":"Transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten 'pcb's bevatten, mogen worden gereinigd onder de voorwaarden, vermeld in lid 1, 2° en 3°, met als einddoel het gehalte aan pcb's te verlagen tot maximaal 0,005 gewichtsprocenten."},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-a4b8537bc20f041fa3930453","versionId":"1553165","versionStart":"2026-11-03","quote":"12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-a4b8537bc20f041fa3930453","versionId":"1553165","versionStart":"2026-11-03","quote":"12.2. | 2° | | | meer dan 1000 kVA | | | | 2 | T"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0ec376cb411efd47c1f27e0","versionStart":"2022-12-12","quote":"4° het aflaten van olie met pcb's en pct's of het wegnemen van de buitenplaten, de zogenaamde ontkuiping, wordt uitsluitend uitgevoerd door een firma die daarvoor vergund is. Door mogelijke residuele pcb's of pct's mag het hervullen niet gebeuren met gewone (brandbare) olie, maar wel met bijvoorbeeld siliconenolie;"}],"actor":{"text":"The operator of a PCB or PCT transformer within art. 6.13.1.1, 1° (mobile transformer with an individual rated power of 100 kVA or more set up on a site for actual building, demolition or road works) or 2° (other transformer with an individual rated power of 100 kVA up to and including 1000 kVA) that may continue to be used under VLAREMA art. 5.2.8.5 § 2.","evidenceIds":["e3","e4","e12"]},"action":{"text":"Has oil with PCBs or PCTs drained, or the outer plates removed (untanking), only by a firm licensed for it, and does not have the transformer refilled with ordinary (combustible) oil, but for example with silicone oil.","evidenceIds":["e12"]},"conditions":[{"text":"Part 6 of VLAREM II sets environmental conditions for non-classified installations, and its conditions apply generally unless otherwise provided (art. 6.1.0.1). Section 6.13.2 applies to the installations of art. 6.13.1.1, 1° to 4° (art. 6.13.2.1); art. 6.13.2.2 concerns the transformers of 1° and 2°. A transformer below 100 kVA, or a transformer other than a mobile site transformer above 1000 kVA, is not within those points.","evidenceIds":["e3","e4","e5","e6"]},{"text":"This matches the classification list (VLAREM II annex 1, rubric 12.2, Codex version from 3 November 2026): mobile transformers set up on a site for actual building, demolition or road works are not classified in rubric 12.2, and rubric 12.2, 2° classifies transformers with an individual rated power of more than 1000 kVA (class 2); point 1° of the rubric shows only '...' in the archived text. A transformer within rubric 12.2 falls under art. 5.12.0.2 instead (lk-2c7c762d-bb23-4f66-bad4-284f64ad022f and any successors).","evidenceIds":["e18","e19"]},{"text":"§ 1 applies without prejudice to the royal decree of 9 July 1986 regulating substances and preparations containing polychlorinated biphenyls and polychlorinated terphenyls.","evidenceIds":["e2"]},{"text":"Trigger: a transformer containing PCBs or PCTs that may continue to be used in accordance with VLAREMA art. 5.2.8.5 § 2, for which art. 6.13.2.2 § 2 lifts the ban of § 1, first paragraph, 1° (stated in lk-9dc48910-e224-4416-8c06-1d58c9b54653). For those transformers the conditions of § 2 apply in addition to those of § 1 (§ 2, first paragraph, second sentence).","evidenceIds":["e8"]},{"text":"Which transformers may still continue to be used under VLAREMA art. 5.2.8.5 § 2 after its 31 December 2025 removal date (only the cleaning route of art. 5.2.8.7, second paragraph, remains on the archived text) is stated, with its unknowns, in lk-9dc48910-e224-4416-8c06-1d58c9b54653.","evidenceIds":["e14","e15"]},{"text":"§ 2, 4°: draining oil with PCBs or PCTs, or removing the outer plates (untanking), is done only by a firm licensed for it; because of possible residual PCBs or PCTs the transformer may not be refilled with ordinary (combustible) oil, but for example with silicone oil.","evidenceIds":["e12"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 6.13.2.2 in its version from 12 December 2022, the only version of the article in the archive; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read. Chapter 6.13 contains no transitional rule for this provision in the archived text.","Whether a given transformer is classified in rubric 12.2 (then art. 5.12.0.2 applies) or falls under art. 6.13.1.1, 1° or 2°, depends on its rated power and use and was not checked for any installation.","Not archived and not read: the royal decree of 9 July 1986 on PCBs and PCTs, which applies alongside. VLAREMA art. 5.2.8.5 is stated in lk-a12c5c98-b242-47b9-a639-ba164c465ab6 and arts. 5.2.8.7 to 5.2.8.9 in lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4.","The text does not say which licence the firm needs; silicone oil is an example ('bijvoorbeeld'), not the only permitted fluid. Whether the VLAREMA art. 5.2.8.7 conditions on the replacement fluid also govern such a refill was not assessed; that article is stated in lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4.","For Flie: a contractor with a mobile site transformer of 100 kVA or more could carry this as advice on the site or equipment record; Flie does not judge compliance, does not decide whether a transformer contains PCBs and does not block a worker.","LR5 improvement 2026-12-15 (Opus, session run-lr5-opus-w6-r2b-fix, after blind final review run-lr5-opus-w6-r2b-fin-a f1, MAJOR ATOMICITY): the predecessor lk-61918ca0-8c5b-40d3-840a-f1462164a8a3 bundled the § 1, first paragraph, 1° ban and its § 2 exception with the five § 2, 1° to 5° conditions for PCB transformers still in use. This successor states the § 2, 4° conditions on draining, untanking and refilling a remaining PCB or PCT transformer (the licensed-firm requirement and the refilling restriction are kept together because they share one trigger, an intervention on the transformer's oil, one actor and one numbered point); the predecessor keeps its text and history. VLAREMA art. 5.2.8.7 and VLAREM II annex 1, rubric 12.2, are archived and were read (final reviews -fin-a f2, f3 and -fin-b f1, f2).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-61918ca0-8c5b-40d3-840a-f1462164a8a3","evidenceIds":["e1","e8","e12"],"note":"Successor of the compound predecessor for the § 2, 4° conditions on draining, untanking and refilling a remaining PCB or PCT transformer (the licensed-firm requirement and the refilling restriction are kept together because they share one trigger, an intervention on the transformer's oil, one actor and one numbered point), from the same archived text."},{"type":"DEPENDS_ON","target":"lk-9dc48910-e224-4416-8c06-1d58c9b54653","evidenceIds":["e8"],"note":"§ 2, second sentence applies to 'de voormelde transformatoren', the PCB or PCT transformers for which § 2, first sentence lifts the ban of § 1, first paragraph, 1°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e12","e14","e18","e19"],"note":"Latest start among the quoted parts: classification rubric 12.2, which marks the scope, stands in its version from 3 November 2026. VLAREM II art. 6.13.2.2 itself has stood in this wording since 12 December 2022, so for the main rule the date is later than strictly necessary. VLAREMA art. 5.2.8.5 § 2 let transformers with 0.005 to 0.05 per cent PCBs be removed by 31 December 2025 at the latest; that date had passed when this period starts, and on the archived text only the cleaning route remains."},"applicationUntil":{"status":"UNKNOWN","note":"Art. 6.13.2.2 has no end date in the archived text, but the rule matters only while a PCB transformer may still be used under VLAREMA art. 5.2.8.5 § 2, whose removal date was 31 December 2025. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-da620e4c-ed14-48f7-97df-49ff3da1c0c4

- inputSha256: `1282a8b0e8108776e646b9afa26cfeaf27e0b8b65f286afc40c8e83367e2f81f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3f2c53b2bd5e63a355cdf2ec (context), flemish-vlarem-ii-1995/p-f7e81a1f32572d4a67eeb4ca (cited), flemish-vlarem-ii-1995/p-c1e867213a6a4b2897152894 (context), flemish-vlarem-ii-1995/p-0d14201849589d34d5902ecc (context), flemish-vlarem-ii-1995/p-6d955f18dd8a3486c41e54da (cited), flemish-vlarem-ii-1995/p-9d5b8db765e4625fdbbf4195 (cited), flemish-vlarem-ii-1995/p-c0ebbb91eeef8868e78c4a0b (context), flemish-vlarem-ii-explosives-amendment-decree-2026-09-11/p-7b7d59c9bc4c308dcc9379fb (context), flemish-vlarem-ii-explosives-amendment-decree-2026-09-11/p-1ae450f7aacb3d9786fd9473 (cited), flemish-vlarem-ii-explosives-amendment-decree-2026-09-11/p-5fed1e84ae23034b34f2798d (cited), flemish-vlarem-ii-1995/p-13425bd33f9607c34f93a1eb (context), flemish-vlarem-ii-1995/p-6b2a4070f280e8cbac16ed84 (cited), flemish-vlarem-ii-explosives-amendment-decree-2026-09-11/p-2c70b77fd2076f40bbceebdf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da620e4c-ed14-48f7-97df-49ff3da1c0c4","kind":"prohibition","title":"VLAREM II art. 5.38.0.3 § 2 (version from 1 October 2019), classified explosives installations (rubric 38, chapter 5.38): in rooms where explosives are stored, prepared, handled or processed, smoking and work with an open flame or work that can cause sparks are prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f7e81a1f32572d4a67eeb4ca","versionStart":"2019-10-01","quote":"§ 2. In de lokalen waarin springstoffen worden opgeslagen, bereid, behandeld of verwerkt is het verboden te roken alsmede werkzaamheden met de open vlam of die vonken kunnen veroorzaken uit te voeren."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d955f18dd8a3486c41e54da","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrich­tin­gen bedoeld in rubriek 38 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d5b8db765e4625fdbbf4195","quote":"§ 2. De bepalingen van dit hoofdstuk laten onverlet de regle­mentaire bepalin­gen ter uitvoering van de wet van 28 mei 1956 betreffende de ontplof­bare en voor deflag­ra­tie vatbare stoffen en mengsels en de daar­mee gela­den tuigen."},{"id":"e4","sourceId":"flemish-vlarem-ii-explosives-amendment-decree-2026-09-11","passageId":"p-1ae450f7aacb3d9786fd9473","versionStart":"2026-11-03","quote":"38.1. | inrichtingen voor de bereiding, behandeling of verwerking van springstof, met inbegrip van de inrichtingen voor de terugwinning of vernietiging van explosieve stoffen, met uitzondering van: 1° de werkplaatsen voor het laden van jachtpatronen bij wapensmeden en andere kleinhandelaars; 2° de ruimtes voor het maken en herladen van munitie voor: a) eigen gebruik; b) traditionele of historische schietactiviteiten | 1 |"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b2a4070f280e8cbac16ed84","versionStart":"2019-10-01","quote":"ART. 5.38.0.3. (vanaf 2019-10-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-explosives-amendment-decree-2026-09-11","passageId":"p-5fed1e84ae23034b34f2798d","versionStart":"2026-11-03","quote":"Dit besluit treedt in werking op 3 november 2026."}],"actor":{"text":"Anyone in or working in the rooms concerned, including a contractor's workers doing maintenance there (the ban is impersonal: 'is het verboden'); the operator of the rubric 38 installation for the rooms it runs.","evidenceIds":["e1","e2"]},"action":{"text":"Do not smoke, and do not carry out work with an open flame or work that can cause sparks, in the rooms concerned.","evidenceIds":["e1"]},"conditions":[{"text":"Rooms where explosives are stored, prepared, handled or processed (wider than the storage rooms of §§ 1, 3 and 4).","evidenceIds":["e1"]},{"text":"Scope: chapter 5.38 applies to installations in rubric 38 of the classification list (art. 5.38.0.1 § 1) and leaves the regulations implementing the law of 28 May 1956 on explosive and deflagrable substances and mixtures intact (art. 5.38.0.1 § 2).","evidenceIds":["e2","e3"]},{"text":"Rubric 38.1, as replaced from 3 November 2026 by art. 1 of the Flemish government decree of 11 September 2026: installations for preparing, handling or processing explosives, including recovery or destruction of explosive substances, class 1, except workshops of gunsmiths and other retailers for loading hunting cartridges and rooms for making and reloading ammunition for own use or traditional or historical shooting.","evidenceIds":["e4"]}],"limitations":["Force: read in the Codex copy of VLAREM II (flemish-vlarem-ii-1995), whose table of contents lists art. 5.38.0.3 from 1 October 2019 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) holds the same wording. Art. 5.38.0.1 carries no version date in the archive. The archived decree of 11 September 2026 on explosives (in force 3 November 2026) replaces only rubric 38.1 of annex 1 and does not amend chapter 5.38; the VLAREM II amending decrees of 12 September 2025 and 1 October 2026 do not touch art. 5.38.0.3. The authentic Gazette text was not compared.","Not archived: the other rows of rubric 38 (in particular any rubric for storing explosives) and the federal rules under the law of 28 May 1956; whether a contractor's store of explosives is a rubric 38 installation, and what the federal rules add, is unknown. No exception, permit derogation or transitional rule for existing installations is written in art. 5.38.0.3, and none was found in chapter 5.38 as archived (arts. 5.38.0.1 to 5.38.0.3 read).","No exception for maintenance or repair under a written work permit is written in § 2 (unlike art. 5.6.1.1.5 § 2, 1° for flammable-liquid stores); none may be inferred.","For Flie: a work order for hot work at a customer's explosives installation could carry an office warning; Flie must not block a worker or claim compliance.","LR5 improvement 2026-12-15: split from the compound record lk-143e0c48-1a25-49c4-92e3-b5d1f48dad00 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found its four prohibitions of art. 5.38.0.3 §§ 1 to 4 have different room scopes and addressees; this record states only the smoking and hot-work ban (§ 2). The chapter scope of art. 5.38.0.1 and the rubric 38.1 wording from 3 November 2026 were added from the binding text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-143e0c48-1a25-49c4-92e3-b5d1f48dad00","evidenceIds":["e1"],"note":"Smoking and hot-work part of the compound record. e1 repeats the original's e2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5","e1","e4","e6"],"note":"Latest start among the parts: classification rubric 38.1, quoted for the scope, was replaced from 3 November 2026 (Flemish government decree of 11 September 2026, art. 2). VLAREM II art. 5.38.0.3 itself has stood in this wording since 1 October 2019, so for the main rule the date is later than strictly necessary. The Codex shows no start date for the scope article 5.38.0.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-daae251f-783b-4133-bd5b-b2253e6ccc8e

- inputSha256: `3a911d3dfe283307969e4f20e517e5d76bb2959493ce6bb8f000000e3246ec69`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (context), flemish-vlarem-ii-1995/p-4e2c2e692efa65a0db5cc381 (context), flemish-vlarem-ii-1995/p-3f0768264cf97e3ae5065c08 (cited), flemish-vlarem-ii-1995/p-1e1c7f43835c4003fa42e83b (context), flemish-vlarem-ii-1995/p-5d416e57c6fb490d3907595e (context), flemish-vlarem-ii-1995/p-12b7ee8841ef85945cd4f3bf (cited), flemish-vlarem-ii-1995/p-36ab80914d25af064a88eda1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-daae251f-783b-4133-bd5b-b2253e6ccc8e","kind":"obligation","title":"VLAREM II art. 6.13.2.5, first paragraph (non-classified transformers, batteries and charging installations of chapter 6.13, from 12 December 2022): rooms housing fixed transformers, fixed non-dry batteries or fixed battery-charging installations are heated only by appliances whose placing and use give sufficient safeguards against any fire or explosion hazard","jurisdiction":"BE-VLG","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"Dit hoofdstuk is van toepassing op de volgende inrichtingen:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"De lokalen waarin de vast opgestelde transformatoren, de vast opgestelde batterijen die geen droge batterijen zijn, en de vaste inrichtingen voor het laden van batterijen zijn ondergebracht, worden alleen verwarmd door toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om elk brand- en ontploffingsgevaar te voorkomen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"ART 6.13.2.5. (vanaf 2022-12-12)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"(verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"}],"actor":{"text":"The operator of rooms housing fixed transformers, fixed batteries that are not dry batteries, or fixed battery-charging installations within the scope of chapter 6.13 (non-classified installations); the article is worded passively.","evidenceIds":["e1","e8"]},"action":{"text":"Heats the rooms only with appliances whose placing and use give sufficient safeguards to prevent any fire or explosion hazard.","evidenceIds":["e8"]},"conditions":[{"text":"Part 6 of VLAREM II sets environmental conditions for non-classified installations; chapter 6.13 and its section 6.13.2 apply to mobile transformers of 100 kVA or more on a site for actual construction, demolition or road works, other transformers of 100 kVA up to 1000 kVA, fixed batteries whose capacity in Ah times terminal voltage in V exceeds 10,000, and fixed installations (charging points and the like) of more than 10 kW total installed power for charging batteries, whether or not part of a vehicle (art. 6.13.1.1, 1° to 4°, and art. 6.13.2.1).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Split in LR5 from lk-de557c70-7e07-4158-83a1-c55b6ebec0b9; passages: p-3f0768264cf97e3ae5065c08 (art. 6.13.2.5), p-36e238dc91ad289c98f8ff58 (art. 6.13.1.1), p-8aebb31d879d55fb1eab2bea (art. 6.13.2.1), p-b91530af477835aa355d543a (Part 6 heading).","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Transitional rules: no transitional provision for existing rooms was found in chapter 6.13 as archived (arts. 6.13.1.1 to 6.13.2.6, from 12 December 2022, read); only art. 6.13.2.2 gives existing transformers until a first renewal, change, replacement or move for the liquid-tight bund. Whether another transitional rule applies is unknown.","Art. 5.12.0.4 sets similar duties for rooms of classified rubric 12 installations; only its fire-permit item is proposed, in lk-b98fd70f-b0bb-47ee-beab-49e468d8cebf. The Synergrid C2/112 exception of art. 6.13.2.5 has no counterpart in art. 5.12.0.4.","LR5 improvement 2026-12-15: split from the compound record lk-de557c70-7e07-4158-83a1-c55b6ebec0b9, which two blind Opus initial reviews (run-lr5-opus-w6-35ef-a and -b, package lp-35ef9e1cae05297609850fcc) found merged two articles with different scopes (art. 6.13.2.5 and art. 5.12.0.4) and five separate duties, letting the C2/112 exception read as applying to rubric 12; this record states the heating rule of the first paragraph, with the scope of arts. 6.13.1.1 and 6.13.2.1. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-de557c70-7e07-4158-83a1-c55b6ebec0b9","evidenceIds":["e8"],"note":"Atomic successor: art. 6.13.2.5, first paragraph (heating)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e9","e10","e8"],"note":"Start of the archived version of VLAREM II art. 6.13.2.5: chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force on 12 December 2022 according to the Codex. The ministerial decree that set this date is not archived, and no transitional rule was found for the chapter, except for existing transformers in art. 6.13.2.2 itself. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dcadd623-d53f-43a0-beb9-f4f6f0121855

- inputSha256: `ef156217c93b9a3a2a06963212fb95ea90756cbc93a12e52da881140541e5bdd`
- dependencyDigests: `{"lk-3528d15b-a00e-4345-9908-3b3cf410626b": "ccf8ad6b578bc8e4571757076dbe82b85d35052830c4912b6883cfc7ca707885"}`
- passages: flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (cited), flemish-vlarem-ii-1995/p-be11cca0d7a6db65f2079379 (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-5d416e57c6fb490d3907595e (context), flemish-vlarem-ii-1995/p-12b7ee8841ef85945cd4f3bf (cited), flemish-vlarem-ii-1995/p-36ab80914d25af064a88eda1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dcadd623-d53f-43a0-beb9-f4f6f0121855","kind":"obligation","title":"VLAREM II art. 6.13.1.2 (Part 6, non-classified installations; from 12 December 2022): the electrical installations and equipment in an installation covered by chapter 6.13 meet the federal codex on well-being at work and the General Regulation on Electrical Installations (AREI)","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eaa2ce0c302c741a4ec390a1","versionStart":"2022-12-12","quote":"De elektrische installaties en toestellen in de inrichting beantwoorden aan de bepalingen van de codex over het welzijn op het werk en van het Algemeen Reglement op de Elektrische Installaties (AREI)."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"Dit hoofdstuk is van toepassing op de volgende inrichtingen:\n1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;\n2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;\n3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;\n4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;\n5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"HOOFDSTUK 6.13. NIET-INGEDEELDE ELEKTRISCHE APPARATEN EN NIET-INGEDEELDE INRICHTINGEN VOOR DE OPSLAG VAN ELEKTRICITEIT"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eaa2ce0c302c741a4ec390a1","versionStart":"2022-12-12","quote":"ART 6.13.1.2. (vanaf 2022-12-12)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"(verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"}],"actor":{"text":"The operator of an installation listed in art. 6.13.1.1.","evidenceIds":["e2","e1"]},"action":{"text":"Ensure that the electrical installations and equipment in the installation meet the codex on well-being at work and the AREI.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to the installations listed in art. 6.13.1.1 (mobile site transformers of 100 kVA or more; other transformers of 100 to 1,000 kVA; fixed batteries above 10,000 Ah x V; fixed charging installations above 10 kW; fixed emergency-generator or fire-pump engines below 1 MW running under 100 hours a year), in Part 6 of VLAREM II on non-classified installations (see lk-3528d15b-a00e-4345-9908-3b3cf410626b).","evidenceIds":["e2","e3","e4"]}],"limitations":["Force: Codex copy of VLAREM II (SHA-256 1acee144…); chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force 12 December 2022 (as the archived table of contents notes); the articles carry no end date. Later amendments and the Official Gazette text were not verified.","Boundary: chapter 6 concerns installations that are not classified; transformers, batteries, charging installations and engines above the thresholds of rubric 12 are classified and follow chapter 5.12 (see lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7 on rubrics 12.1 and 12.2). The exact boundary for a given installation was not verified.","The article imports the codex on well-being at work and the AREI by reference; their content is not stated here and is federal law with its own scope and enforcement.","No transitional rule for existing installations is written in chapter 6.13, section 6.13.1.","For Flie: none on worker screens.","LR5 improvement 2026-12-15: split from the compound record lk-2198d7e2-fefb-47b6-977f-76acdd5f55b9 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of chapter 6.13, section 6.13.1 (arts. 6.13.1.1 to 6.13.1.5); this record states only the reference to the codex on well-being at work and the AREI (art. 6.13.1.2).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2198d7e2-fefb-47b6-977f-76acdd5f55b9","evidenceIds":["e1"],"note":"Well-being codex and AREI part of the compound record. e1, e2 repeat the original's e2, e1."},{"type":"DEPENDS_ON","target":"lk-3528d15b-a00e-4345-9908-3b3cf410626b","evidenceIds":["e1"],"note":"The rule binds only the installations that art. 6.13.1.1 lists."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e5","e6","e1"],"note":"Start of the archived version of VLAREM II art. 6.13.1.2: chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force on 12 December 2022 according to the Codex. The ministerial decree that set this date is not archived, and no transitional rule was found for the chapter, except for existing transformers in art. 6.13.2.2 itself. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74

- inputSha256: `b92aecf6e3c5166e79e84105ddd9c12db9a4838c1bcf912f66df7f6fe1498a62`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (context), flemish-vlarem-ii-1995/p-4e2c2e692efa65a0db5cc381 (context), flemish-vlarem-ii-1995/p-3f0768264cf97e3ae5065c08 (cited), flemish-vlarem-ii-1995/p-1e1c7f43835c4003fa42e83b (context), flemish-vlarem-ii-1995/p-5d416e57c6fb490d3907595e (context), flemish-vlarem-ii-1995/p-12b7ee8841ef85945cd4f3bf (cited), flemish-vlarem-ii-1995/p-36ab80914d25af064a88eda1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74","kind":"prohibition","title":"VLAREM II art. 6.13.2.5, fourth paragraph, 2° (non-classified transformers, batteries and charging installations of chapter 6.13, from 12 December 2022): smoking is prohibited in rooms housing fixed transformers, fixed non-dry batteries or fixed charging installations, and the ban is posted in legible letters or regulatory pictograms on the outside of the access doors and in the rooms","jurisdiction":"BE-VLG","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"Dit hoofdstuk is van toepassing op de volgende inrichtingen:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"De lokalen waarin de vast opgestelde transformatoren, de vast opgestelde batterijen die geen droge batterijen zijn, en de vaste inrichtingen voor het laden van batterijen zijn ondergebracht, worden alleen verwarmd door toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om elk brand- en ontploffingsgevaar te voorkomen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"In de lokalen, vermeld in het eerste lid, gelden de volgende verplichtingen:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"2° het is verboden te roken. Dat rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en in de lokalen aangeplakt;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"ART 6.13.2.5. (vanaf 2022-12-12)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"(verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"}],"actor":{"text":"The operator of rooms housing fixed transformers, fixed batteries that are not dry batteries, or fixed battery-charging installations within the scope of chapter 6.13 (non-classified installations); the article is worded passively.","evidenceIds":["e1","e8","e9"]},"action":{"text":"Does not smoke in the rooms; the operator posts the smoking ban in legible letters or with regulatory pictograms on the outer face of the access doors and in the rooms.","evidenceIds":["e10"]},"conditions":[{"text":"Part 6 of VLAREM II sets environmental conditions for non-classified installations; chapter 6.13 and its section 6.13.2 apply to mobile transformers of 100 kVA or more on a site for actual construction, demolition or road works, other transformers of 100 kVA up to 1000 kVA, fixed batteries whose capacity in Ah times terminal voltage in V exceeds 10,000, and fixed installations (charging points and the like) of more than 10 kW total installed power for charging batteries, whether or not part of a vehicle (art. 6.13.1.1, 1° to 4°, and art. 6.13.2.1).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Split in LR5 from lk-de557c70-7e07-4158-83a1-c55b6ebec0b9; passages: p-3f0768264cf97e3ae5065c08 (art. 6.13.2.5), p-36e238dc91ad289c98f8ff58 (art. 6.13.1.1), p-8aebb31d879d55fb1eab2bea (art. 6.13.2.1), p-b91530af477835aa355d543a (Part 6 heading).","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Transitional rules: no transitional provision for existing rooms was found in chapter 6.13 as archived (arts. 6.13.1.1 to 6.13.2.6, from 12 December 2022, read); only art. 6.13.2.2 gives existing transformers until a first renewal, change, replacement or move for the liquid-tight bund. Whether another transitional rule applies is unknown.","Art. 5.12.0.4 sets similar duties for rooms of classified rubric 12 installations; only its fire-permit item is proposed, in lk-b98fd70f-b0bb-47ee-beab-49e468d8cebf. The Synergrid C2/112 exception of art. 6.13.2.5 has no counterpart in art. 5.12.0.4.","LR5 improvement 2026-12-15: split from the compound record lk-de557c70-7e07-4158-83a1-c55b6ebec0b9, which two blind Opus initial reviews (run-lr5-opus-w6-35ef-a and -b, package lp-35ef9e1cae05297609850fcc) found merged two articles with different scopes (art. 6.13.2.5 and art. 5.12.0.4) and five separate duties, letting the C2/112 exception read as applying to rubric 12; this record states 2°, smoking ban and its posting, with the scope of arts. 6.13.1.1 and 6.13.2.1. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-de557c70-7e07-4158-83a1-c55b6ebec0b9","evidenceIds":["e10"],"note":"Atomic successor: art. 6.13.2.5, fourth paragraph (2°, smoking ban and its posting)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e11","e12","e8"],"note":"Start of the archived version of VLAREM II art. 6.13.2.5: chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force on 12 December 2022 according to the Codex. The ministerial decree that set this date is not archived, and no transitional rule was found for the chapter, except for existing transformers in art. 6.13.2.2 itself. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f3ff72f5-2668-4048-a284-052abd5399b3

- inputSha256: `14e76cb81780d7106cdb468aeba087bc89a5c376b17d5386070dbfb1b58e5d04`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ec718c9d382f09908aa7bc09 (context), flemish-vlarem-ii-1995/p-04e964ed44b76d1633b1ccc7 (cited), flemish-vlarem-ii-1995/p-929c3aa338d66ace8bd0ab40 (context), flemish-vlarem-ii-1995/p-b52c1d0eb755e94ca0fe4eaa (cited), flemish-vlarem-ii-1995/p-09b7e88886e8d64f940ab4ca (cited), flemish-vlarem-ii-1995/p-6a3662d9f978c762686ce1a3 (cited), flemish-vlarem-ii-1995/p-ccdfc538ffe9b817b48a7360 (cited), flemish-vlarem-ii-1995/p-77eefe77696e3415a391746d (cited), flemish-vlarem-ii-1995/p-289fc3f6525ee0effccade64 (context), flemish-vlarem-ii-1995/p-a5871cf41dfad3b6c1bf5680 (cited), flemish-vlarem-ii-1995/p-205a410c77135ea5d386b92a (context), flemish-vlarem-ii-1995/p-4cc4bdfb46b7c2354d38a9d6 (context), flemish-vlarem-ii-1995/p-536b04431922e01fef894d12 (context), flemish-vlarem-ii-1995/p-d04daaec437af1f662d82aa6 (context), flemish-vlarem-ii-1995/p-e9a8ffb50203d7a14dee1ef4 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-f3ff72f5-2668-4048-a284-052abd5399b3","kind":"prohibition","title":"VLAREM II arts. 5.16.7.5 § 2 and 5.16.7.6 (natural-gas dispensing units of subrubric 16.9 c)): while natural gas is delivered to a vehicle no smoking or open fire and the engine must not run, with safety signs at or near the unit; filling is allowed only when vehicle, unit and hose are on one parcel at more than 3 m from its boundary; outdoors, units and filling places are at least 1 m from a door or ventilation opening in a facade; filling in enclosed spaces only in spaces over 60 m3 with relief valves vented through a blow-off pipe","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04e964ed44b76d1633b1ccc7","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen ingedeeld in sub-rubriek 16.9, c) van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-09b7e88886e8d64f940ab4ca","versionStart":"2019-10-01","quote":"Tijdens het afleveren van aard­gas aan een motorvoertuig is het niet toegelaten dat wordt gerookt of op enigerlei andere wijze open vuur aan­we­zig is. De motor van het motorvoertuig mag niet draaien. Op of nabij de aflevereenheid moeten dien­overeen­komstig veilig­heidstekens duidelijk zichtbaar zijn aangebracht."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6a3662d9f978c762686ce1a3","versionStart":"2019-10-01","quote":"Het afleveren van aardgas aan het motorvoertuig (de vulhandeling) is alleen toegelaten mits:\n1° het motorvoertuig, de aflevereenheid en de afleverslang zich op één perceel bevinden, en\n2° op een plaats die meer dan 3 m van de erfschei­ding van het perceel is verwijderd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ccdfc538ffe9b817b48a7360","versionStart":"2019-10-01","quote":"Het vullen in de buitenlucht is toegelaten op plaat­sen die ten minste 1 m zijn verwijderd van een deur of ventilatieopening in een gevel."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a5871cf41dfad3b6c1bf5680","versionStart":"2019-10-01","quote":"Opstelling van een aflevereenheid in de buitenlucht is toegelaten op plaatsen die ten minste 1 m zijn verwijderd van een deur of ventilatieopening in een gevel."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77eefe77696e3415a391746d","versionStart":"2019-10-01","quote":"Het vullen in omsloten ruimten is toegelaten:\n1° in ruimten met een inhoud van meer dan 60 m3;\n2° waarbij de afblaasveiligheden zijn voorzien van een afblaasleiding, bedoeld in artikel 5.16.7.7, § 7."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b52c1d0eb755e94ca0fe4eaa","versionStart":"2019-10-01","quote":"ART. 5.16.7.6. (vanaf 2019-10-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e9a8ffb50203d7a14dee1ef4","versionStart":"2019-10-01","quote":"ART. 5.16.7.5. (vanaf 2019-10-01)"}],"actor":{"text":"Operator of a natural-gas dispensing installation classified under subrubric 16.9 c), and users filling a vehicle there.","evidenceIds":["e1","e2"]},"action":{"text":"Do not smoke or have open fire and keep the engine off during delivery; display safety signs; fill only on one parcel at more than 3 m from the boundary; keep outdoor units and filling places at least 1 m from facade doors and ventilation openings; fill indoors only in spaces over 60 m3 with relief valves connected to a blow-off pipe.","evidenceIds":["e2","e3","e4","e5","e6"]},"quantities":[{"text":"More than 3 m from the parcel boundary.","evidenceIds":["e3"]},{"text":"At least 1 m from a door or ventilation opening in a facade.","evidenceIds":["e4","e5"]},{"text":"Enclosed space volume over 60 m3.","evidenceIds":["e6"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)' but the archive records no effective dates and holds several historical versions. Force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","The scope article 5.16.7.1 cited for subrubric 16.9 c) is an undated archive version ('vanaf ') outside this batch; the content of subrubric 16.9 c) in the classification list (VLAREM I / annex 1) was not checked, so it is not established which company compressors or slow-fill units it covers. Art. 5.16.7.5 § 3 (enclosed units: ventilation and gas detection) was read as context only.","The archived § 4 text ends with an insertion note ('ing. B.V.R. 19 januari 1999 ...'), suggesting these provisions date from 1999 and were re-dated in the 2019 consolidation; their history was not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e7","e8","e2","e3"],"note":"Start of the archived versions of VLAREM II arts. 5.16.7.5 and 5.16.7.6. The Codex shows no start date for the scope article 5.16.7.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f64d21e3-c05c-452a-a406-279fc0d93d6c

- inputSha256: `07583e046fa9f60f735aa170498f55e0778abd9707151cdf55079d81ed4a2679`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-e42692225315c930593290ce (cited), flemish-vlarem-ii-1995/p-5e16bd475214ec7e16606597 (context), eu-fgas-certification-implementing-regulation-2024-2215/p-fde56b28a1cff9f1f50d0f17 (context), eu-fgas-certification-implementing-regulation-2024-2215/p-5d04eb0b383c6b31cff47666 (cited), eu-fgas-certification-implementing-regulation-2024-2215/p-d4321230bb365cd07d0fc5d8 (context), eu-fgas-certification-implementing-regulation-2024-2215/p-be2384705f42b14d2152c68e (context), eu-fgas-certification-implementing-regulation-2024-2215/p-45f54d5a7b59c6f3ec13ccfa (cited), eu-fgas-certification-implementing-regulation-2024-2215/p-a481ae1342531a65d2da317f (context), eu-fgas-certification-implementing-regulation-2024-2215/p-c88c0c78b9ffa72441812fcf (context), eu-fgas-certification-implementing-regulation-2024-2215/p-05f1d5c0bc796a1f9906f534 (cited), eu-fgas-certification-implementing-regulation-2024-2215/p-49e856619f4aeff8f9e64d93 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f64d21e3-c05c-452a-a406-279fc0d93d6c","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 1bis (version from 1 January 2026): installation, maintenance, repair, decommissioning, leak checks and recovery of refrigerant on stationary refrigeration installations or heat pumps with fluorinated greenhouse gases or ozone-depleting substances may only be done by a recognised refrigeration technician (VLAREL art. 6, 2°, e) holding a certificate of the corresponding category; for installation, maintenance, repair and decommissioning the company where the technician works must be a recognised refrigeration company (VLAREL art. 6, 7°, b); a trainee enrolled for the certificate may work under supervision of a recognised technician for at most two years","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e42692225315c930593290ce","versionStart":"2026-01-01","quote":"§ 1bis. De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e42692225315c930593290ce","versionStart":"2026-01-01","quote":"1° installatie, onderhoud, reparatie en buitendienststelling;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e42692225315c930593290ce","versionStart":"2026-01-01","quote":"2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e42692225315c930593290ce","versionStart":"2026-01-01","quote":"3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e42692225315c930593290ce","versionStart":"2026-01-01","quote":"Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e42692225315c930593290ce","versionStart":"2026-01-01","quote":"Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e42692225315c930593290ce","versionStart":"2026-01-01","quote":"Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de desbetreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e42692225315c930593290ce","versionStart":"2026-01-01","quote":"Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e42692225315c930593290ce","versionStart":"2026-01-01","quote":"Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e42692225315c930593290ce","versionStart":"2026-01-01","quote":"De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e42692225315c930593290ce","versionStart":"2026-01-01","quote":"Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067"},{"id":"e13","sourceId":"eu-fgas-certification-implementing-regulation-2024-2215","passageId":"p-5d04eb0b383c6b31cff47666","quote":"Uitvoeringsverordening (EU) 2015/2067 wordt ingetrokken.\nVerwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening en worden gelezen volgens de concordantietabel in bijlage II."},{"id":"e14","sourceId":"eu-fgas-certification-implementing-regulation-2024-2215","passageId":"p-45f54d5a7b59c6f3ec13ccfa","quote":"Artikel 3 | Artikel 3"},{"id":"e15","sourceId":"eu-fgas-certification-implementing-regulation-2024-2215","passageId":"p-05f1d5c0bc796a1f9906f534","quote":"3. Lid 1 is niet van toepassing op natuurlijke personen die:\na) | systeem- of apparatuuronderdelen hardsolderen, zachtsolderen of lassen in de context van een van de in artikel 2, lid 1, bedoelde activiteiten en houder zijn van de krachtens de nationale wetgeving vereiste kwalificatie voor het verrichten van dergelijke activiteiten, mits zij onder toezicht staan van een persoon die houder is van een certificaat betreffende de activiteit in kwestie die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de activiteit;"},{"id":"e16","sourceId":"eu-fgas-certification-implementing-regulation-2024-2215","passageId":"p-05f1d5c0bc796a1f9906f534","quote":"b) | gefluoreerde broeikasgassen terugwinnen uit onder Richtlijn 2012/19/EU van het Europees Parlement en de Raad (3) vallende apparatuur die minder dan 3 kg gefluoreerde broeikasgassen en minder dan 5 ton CO2-equivalent bevat, in ruimten waarvoor een vergunning is afgegeven in overeenstemming met artikel 9, leden 1 en 2, van die richtlijn, mits zij in dienst zijn van het bedrijf dat houder is van de vergunning en een opleidingscursus hebben voltooid over de minimumvaardigheden en -kennis die overeenkomen met certificaat D als vastgesteld in bijlage I bij deze verordening, gestaafd met een door de vergunninghouder afgegeven bevoegdheidsattest."}],"actor":{"text":"Persons and companies working on stationary refrigeration installations or heat pumps containing fluorinated greenhouse gases or ozone-depleting substances, including HVAC and heat-pump installers.","evidenceIds":["e2","e6"]},"action":{"text":"Has the listed work done only by a recognised refrigeration technician with a certificate of the corresponding category, employed by a company recognised as refrigeration company for installation, maintenance, repair or decommissioning.","evidenceIds":["e2","e3","e4","e5","e6"]},"exceptions":[{"text":"A person enrolled in training for the certificate may do the work on F-gas installations under supervision of a recognised, certified technician who bears full responsibility; this exemption lasts at most two years from enrolment and lapses when recognition is obtained; proof of enrolment on request.","evidenceIds":["e7","e8","e11"]},{"text":"A person recovering ozone-depleting substances (but no F-gases) from installations with under 3 kg nominal refrigerant charge, with appropriate training proven by diploma or certificate.","evidenceIds":["e9"]},{"text":"Manufacturing and repair activities at the manufacturer's sites for stationary F-gas installations.","evidenceIds":["e10"]},{"text":"A person working on installations that contain fluorinated greenhouse gases but no ozone-depleting substances and who meets the condition of art. 3(3) of Implementing Regulation (EU) 2015/2067. That regulation is repealed by Implementing Regulation (EU) 2024/2215, whose art. 11 reads references to it through its concordance table (art. 3 to art. 3); art. 3(3) of 2024/2215 covers persons who braze, solder or weld parts of a system or equipment, hold the qualification national law requires and work under supervision of a certified person who bears full responsibility, and persons recovering fluorinated gases from WEEE equipment with less than 3 kg and less than 5 tonnes CO2 equivalent at permitted sites, employed by the permit holder, after a course matching certificate D, with a competence attestation from the permit holder.","evidenceIds":["e12","e13","e14","e15","e16"]}],"timing":[{"text":"Article version from 1 January 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Trainee exemption: at most two years; ODS-recovery exemption: nominal charge under three kilograms.","evidenceIds":["e8","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); article 5.16.3.3 is shown in the version 'vanaf 2026-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Article 5.16.3.3 sits in section 5.16.3 of VLAREM II, which applies to classified refrigeration installations and heat pumps (rubric 16.3 of the classification list); non-classified installations fall under chapter 6.8 (see lk-3d7bce21 and lk-14e59202), and the EU F-gas rules apply in parallel. Whether a given installation is classified was not assessed.","The text still refers to Regulation (EU) No 517/2014 and Implementing Regulation (EU) 2015/2067. 2015/2067 is repealed by Implementing Regulation (EU) 2024/2215 (archived), and the art. 3(3) condition is read from its art. 3(3) through the concordance table; whether the Flemish references must be read that way, and whether references to 517/2014 must be read as references to Regulation (EU) 2024/573, was not assessed against a Flemish amendment. The VLAREL recognition categories are in flemish-vlarel-2010 (arts. 6, 2°, e), and 17/1, recorded in lk-253a81e8-61cd-470c-af0b-98a65d0cf544), which records that the activity scope per category under 2024/2215 is unknown.","LR5 improvement 2026-12-11: replaced the stale notes that art. 3(3) of Regulation 2015/2067 was unread and VLAREL unreviewed: the exception now states the art. 3(3) condition from Implementing Regulation (EU) 2024/2215 through its repeal and concordance provision, and the limitation points to the VLAREL proposition. The formal review no longer binds this wording and was cleared.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e6"],"note":"Start of the archived version of VLAREM II art. 5.16.3.3. Implementing Regulation (EU) 2024/2215 of 6 September 2024, quoted for one exception, was already in force. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f66d8f76-1ab0-48b8-8957-eb2db43206c9

- inputSha256: `88a5c2d78e12122d266ccaa49ff322861fb70db41aa255b82e419e3acf59e46e`
- dependencyDigests: `{"lk-3528d15b-a00e-4345-9908-3b3cf410626b": "ccf8ad6b578bc8e4571757076dbe82b85d35052830c4912b6883cfc7ca707885"}`
- passages: flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-be11cca0d7a6db65f2079379 (cited), flemish-vlarem-ii-1995/p-fbe9584ff3924bf4dd5e585c (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-5d416e57c6fb490d3907595e (context), flemish-vlarem-ii-1995/p-12b7ee8841ef85945cd4f3bf (cited), flemish-vlarem-ii-1995/p-36ab80914d25af064a88eda1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f66d8f76-1ab0-48b8-8957-eb2db43206c9","kind":"obligation","title":"VLAREM II art. 6.13.1.3 (Part 6, non-classified installations; from 12 December 2022): the installations listed in art. 6.13.1.1 are executed according to a code of good practice","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be11cca0d7a6db65f2079379","versionStart":"2022-12-12","quote":"De inrichtingen, vermeld in artikel 6.13.1.1, zijn uitgevoerd volgens een code van goede praktijk."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"Dit hoofdstuk is van toepassing op de volgende inrichtingen:\n1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;\n2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;\n3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;\n4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;\n5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"HOOFDSTUK 6.13. NIET-INGEDEELDE ELEKTRISCHE APPARATEN EN NIET-INGEDEELDE INRICHTINGEN VOOR DE OPSLAG VAN ELEKTRICITEIT"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be11cca0d7a6db65f2079379","versionStart":"2022-12-12","quote":"ART 6.13.1.3. (vanaf 2022-12-12)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"(verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"}],"actor":{"text":"The operator of an installation listed in art. 6.13.1.1.","evidenceIds":["e2","e1"]},"action":{"text":"Have the installation executed according to a code of good practice.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to the installations listed in art. 6.13.1.1 (mobile site transformers of 100 kVA or more; other transformers of 100 to 1,000 kVA; fixed batteries above 10,000 Ah x V; fixed charging installations above 10 kW; fixed emergency-generator or fire-pump engines below 1 MW running under 100 hours a year), in Part 6 of VLAREM II on non-classified installations (see lk-3528d15b-a00e-4345-9908-3b3cf410626b).","evidenceIds":["e2","e3","e4"]}],"limitations":["Force: Codex copy of VLAREM II (SHA-256 1acee144…); chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force 12 December 2022 (as the archived table of contents notes); the articles carry no end date. Later amendments and the Official Gazette text were not verified.","Boundary: chapter 6 concerns installations that are not classified; transformers, batteries, charging installations and engines above the thresholds of rubric 12 are classified and follow chapter 5.12 (see lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7 on rubrics 12.1 and 12.2). The exact boundary for a given installation was not verified.","No code of good practice is named; which code applies is not stated and stays unknown.","No transitional rule for existing installations is written in chapter 6.13, section 6.13.1.","For Flie: none on worker screens.","LR5 improvement 2026-12-15: split from the compound record lk-2198d7e2-fefb-47b6-977f-76acdd5f55b9 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of chapter 6.13, section 6.13.1 (arts. 6.13.1.1 to 6.13.1.5); this record states only the code-of-good-practice duty (art. 6.13.1.3).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2198d7e2-fefb-47b6-977f-76acdd5f55b9","evidenceIds":["e1"],"note":"Code-of-good-practice part of the compound record. e1, e2 repeat the original's e3, e1."},{"type":"DEPENDS_ON","target":"lk-3528d15b-a00e-4345-9908-3b3cf410626b","evidenceIds":["e1"],"note":"The rule binds only the installations that art. 6.13.1.1 lists."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e5","e6","e1"],"note":"Start of the archived version of VLAREM II art. 6.13.1.3: chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force on 12 December 2022 according to the Codex. The ministerial decree that set this date is not archived, and no transitional rule was found for the chapter, except for existing transformers in art. 6.13.2.2 itself. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f7701c42-bcaf-4039-b65b-545f0ac328f5

- inputSha256: `6a130c06516c9ae918ddd5c2a837fe5b4d25710c0fa5fef2787ffc4e8d66955c`
- dependencyDigests: `{"lk-9dc48910-e224-4416-8c06-1d58c9b54653": "8cf0913d8022e42084f2a99f052433523bf9eabc03b4687bcb8d05f5a5ddf01a"}`
- passages: flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (cited), flemish-vlarem-ii-1995/p-e6e80961ced80856567e1114 (cited), flemish-vlarem-ii-1995/p-e0ec376cb411efd47c1f27e0 (cited), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context), flemish-vlarem-ii-1995/p-84a03672c99efb4141d08120 (context), flemish-vlarema-2012/p-3c9c0ada545d8e0344a64f72 (context), flemish-vlarema-2012/p-3ceb006e840b8c29a7e7fe96 (cited), flemish-vlarema-2012/p-7c0339db5043f14de81a1a4f (context), flemish-vlarema-2012/p-95f3e2616b1a54dab182fd4f (context), flemish-vlarema-2012/p-e1df8943e73b0b02e10bede9 (cited), flemish-vlarema-2012/p-f07e82666a72812b2b1b324e (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-ba4f2d9f1faee7af035b849a (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-a4b8537bc20f041fa3930453 (cited), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-c2ca6aae462061f1a3378721 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7701c42-bcaf-4039-b65b-545f0ac328f5","kind":"obligation","title":"VLAREM II art. 6.13.2.2 § 2, 2° (Part 6, non-classified transformers of art. 6.13.1.1, 1°-2°; version from 12 December 2022): a PCB or PCT transformer that may continue to be used under VLAREMA art. 5.2.8.5 § 2 is regularly checked for leaks; any leak is sealed immediately and the supervising officer is informed of each leak found and of the measures taken","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3dfc7ebd22b1cfd32256f987","versionStart":"2022-12-12","quote":"ART 6.13.2.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6e80961ced80856567e1114","versionStart":"2022-12-12","quote":"§ 1. Met behoud van de toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, beantwoorden de transformatoren aan al de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;\n2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0ec376cb411efd47c1f27e0","versionStart":"2022-12-12","quote":"§ 2. De voorwaarde, vermeld in paragraaf 1, eerste lid, 1°, is niet van toepassing op pcb- of pct-bevattende transformatoren die conform artikel 5.2.8.5, § 2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA) verder mogen worden gebruikt. Met behoud van de toepassing van de voorwaarden, vermeld in paragraaf 1, worden voor de voormelde transformatoren die pcb's of pct's bevatten, de volgende voorwaarden nageleefd:"},{"id":"e14","sourceId":"flemish-vlarema-2012","passageId":"p-3ceb006e840b8c29a7e7fe96","versionId":"1431641","versionStart":"2021-08-27","quote":"§ 2. In afwijking van paragraaf 1 mogen de transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, ofwel worden gereinigd overeenkomstig artikel 5.2.8.7, § 2, ofwel uiterlijk op 31 december 2025 worden verwijderd."},{"id":"e15","sourceId":"flemish-vlarema-2012","passageId":"p-e1df8943e73b0b02e10bede9","versionId":"1191423","versionStart":"2012-06-01","quote":"Transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten 'pcb's bevatten, mogen worden gereinigd onder de voorwaarden, vermeld in lid 1, 2° en 3°, met als einddoel het gehalte aan pcb's te verlagen tot maximaal 0,005 gewichtsprocenten."},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-a4b8537bc20f041fa3930453","versionId":"1553165","versionStart":"2026-11-03","quote":"12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-a4b8537bc20f041fa3930453","versionId":"1553165","versionStart":"2026-11-03","quote":"12.2. | 2° | | | meer dan 1000 kVA | | | | 2 | T"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0ec376cb411efd47c1f27e0","versionStart":"2022-12-12","quote":"2° de transformatoren worden regelmatig op lekken gecontroleerd. Eventuele lekken worden onmiddellijk gedicht. De toezichthouder wordt op de hoogte gebracht van elk vastgesteld lek en van de getroffen maatregelen;"}],"actor":{"text":"The operator of a PCB or PCT transformer within art. 6.13.1.1, 1° (mobile transformer with an individual rated power of 100 kVA or more set up on a site for actual building, demolition or road works) or 2° (other transformer with an individual rated power of 100 kVA up to and including 1000 kVA) that may continue to be used under VLAREMA art. 5.2.8.5 § 2.","evidenceIds":["e3","e4","e10"]},"action":{"text":"Checks the transformer regularly for leaks, seals any leak immediately and informs the supervising officer (toezichthouder) of each leak found and of the measures taken.","evidenceIds":["e10"]},"conditions":[{"text":"Part 6 of VLAREM II sets environmental conditions for non-classified installations, and its conditions apply generally unless otherwise provided (art. 6.1.0.1). Section 6.13.2 applies to the installations of art. 6.13.1.1, 1° to 4° (art. 6.13.2.1); art. 6.13.2.2 concerns the transformers of 1° and 2°. A transformer below 100 kVA, or a transformer other than a mobile site transformer above 1000 kVA, is not within those points.","evidenceIds":["e3","e4","e5","e6"]},{"text":"This matches the classification list (VLAREM II annex 1, rubric 12.2, Codex version from 3 November 2026): mobile transformers set up on a site for actual building, demolition or road works are not classified in rubric 12.2, and rubric 12.2, 2° classifies transformers with an individual rated power of more than 1000 kVA (class 2); point 1° of the rubric shows only '...' in the archived text. A transformer within rubric 12.2 falls under art. 5.12.0.2 instead (lk-2c7c762d-bb23-4f66-bad4-284f64ad022f and any successors).","evidenceIds":["e18","e19"]},{"text":"§ 1 applies without prejudice to the royal decree of 9 July 1986 regulating substances and preparations containing polychlorinated biphenyls and polychlorinated terphenyls.","evidenceIds":["e2"]},{"text":"Trigger: a transformer containing PCBs or PCTs that may continue to be used in accordance with VLAREMA art. 5.2.8.5 § 2, for which art. 6.13.2.2 § 2 lifts the ban of § 1, first paragraph, 1° (stated in lk-9dc48910-e224-4416-8c06-1d58c9b54653). For those transformers the conditions of § 2 apply in addition to those of § 1 (§ 2, first paragraph, second sentence).","evidenceIds":["e8"]},{"text":"Which transformers may still continue to be used under VLAREMA art. 5.2.8.5 § 2 after its 31 December 2025 removal date (only the cleaning route of art. 5.2.8.7, second paragraph, remains on the archived text) is stated, with its unknowns, in lk-9dc48910-e224-4416-8c06-1d58c9b54653.","evidenceIds":["e14","e15"]},{"text":"§ 2, 2°: the transformers are regularly checked for leaks; any leak is sealed immediately, and the supervising officer (toezichthouder) is informed of each leak found and of the measures taken.","evidenceIds":["e10"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 6.13.2.2 in its version from 12 December 2022, the only version of the article in the archive; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read. Chapter 6.13 contains no transitional rule for this provision in the archived text.","Whether a given transformer is classified in rubric 12.2 (then art. 5.12.0.2 applies) or falls under art. 6.13.1.1, 1° or 2°, depends on its rated power and use and was not checked for any installation.","Not archived and not read: the royal decree of 9 July 1986 on PCBs and PCTs, which applies alongside. VLAREMA art. 5.2.8.5 is stated in lk-a12c5c98-b242-47b9-a639-ba164c465ab6 and arts. 5.2.8.7 to 5.2.8.9 in lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4.","The text gives no frequency for 'regularly', no deadline or form for informing the supervising officer and does not identify the supervising officer here; those stay unknown.","For Flie: a contractor with a mobile site transformer of 100 kVA or more could carry this as advice on the site or equipment record; Flie does not judge compliance, does not decide whether a transformer contains PCBs and does not block a worker.","LR5 improvement 2026-12-15 (Opus, session run-lr5-opus-w6-r2b-fix, after blind final review run-lr5-opus-w6-r2b-fin-a f1, MAJOR ATOMICITY): the predecessor lk-61918ca0-8c5b-40d3-840a-f1462164a8a3 bundled the § 1, first paragraph, 1° ban and its § 2 exception with the five § 2, 1° to 5° conditions for PCB transformers still in use. This successor states the § 2, 2° leak conditions for a remaining PCB or PCT transformer (checking, sealing and informing the supervising officer are kept together because they form one leak-management sequence of the same operator for the same transformer); the predecessor keeps its text and history. VLAREMA art. 5.2.8.7 and VLAREM II annex 1, rubric 12.2, are archived and were read (final reviews -fin-a f2, f3 and -fin-b f1, f2).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-61918ca0-8c5b-40d3-840a-f1462164a8a3","evidenceIds":["e1","e8","e10"],"note":"Successor of the compound predecessor for the § 2, 2° leak conditions for a remaining PCB or PCT transformer (checking, sealing and informing the supervising officer are kept together because they form one leak-management sequence of the same operator for the same transformer), from the same archived text."},{"type":"DEPENDS_ON","target":"lk-9dc48910-e224-4416-8c06-1d58c9b54653","evidenceIds":["e8"],"note":"§ 2, second sentence applies to 'de voormelde transformatoren', the PCB or PCT transformers for which § 2, first sentence lifts the ban of § 1, first paragraph, 1°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e10","e14","e18","e19"],"note":"Latest start among the quoted parts: classification rubric 12.2, which marks the scope, stands in its version from 3 November 2026. VLAREM II art. 6.13.2.2 itself has stood in this wording since 12 December 2022, so for the main rule the date is later than strictly necessary. VLAREMA art. 5.2.8.5 § 2 let transformers with 0.005 to 0.05 per cent PCBs be removed by 31 December 2025 at the latest; that date had passed when this period starts, and on the archived text only the cleaning route remains."},"applicationUntil":{"status":"UNKNOWN","note":"Art. 6.13.2.2 has no end date in the archived text, but the rule matters only while a PCB transformer may still be used under VLAREMA art. 5.2.8.5 § 2, whose removal date was 31 December 2025. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f95631e8-ba65-4817-8479-089fe8b7ff1d

- inputSha256: `f9e9d4e7d911e469e20a4afa87cb8cc1c1562874b386a01e6bf25db19646791c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (cited), flemish-vlarem-ii-1995/p-e6e80961ced80856567e1114 (cited), flemish-vlarem-ii-1995/p-e0ec376cb411efd47c1f27e0 (context), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context), flemish-vlarem-ii-1995/p-5d416e57c6fb490d3907595e (context), flemish-vlarem-ii-1995/p-12b7ee8841ef85945cd4f3bf (cited), flemish-vlarem-ii-1995/p-36ab80914d25af064a88eda1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f95631e8-ba65-4817-8479-089fe8b7ff1d","kind":"obligation","title":"VLAREM II art. 6.13.2.2 § 1, first paragraph, 4° (Part 6, non-classified transformers of art. 6.13.1.1, 1°-2°; version from 12 December 2022): the necessary measures are taken to prevent soil and groundwater pollution, for which a liquid-tight bund under the transformer collects the dielectric fluid in case of leakage; for an existing transformer the bund is installed at its first renewal, modification, replacement or relocation","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3dfc7ebd22b1cfd32256f987","versionStart":"2022-12-12","quote":"ART 6.13.2.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6e80961ced80856567e1114","versionStart":"2022-12-12","quote":"§ 1. Met behoud van de toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, beantwoorden de transformatoren aan al de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;\n2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6e80961ced80856567e1114","versionStart":"2022-12-12","quote":"4° de nodige maatregelen zijn getroffen om bodem- en grondwaterverontreiniging te voorkomen. Daarvoor wordt onder de transformator in een vloeistofdichte inkuiping voorzien die bij een lekkage de diëlektrische vloeistof opvangt. Bij een bestaande transformator wordt die inkuiping aangebracht bij een eerste vernieuwing, wijziging, vervanging of verplaatsing van de transformator."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"(verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"}],"actor":{"text":"The operator of a transformer within art. 6.13.1.1, 1° (mobile transformer with an individual rated power of 100 kVA or more set up on a site for actual building, demolition or road works) or 2° (other transformer with an individual rated power of 100 kVA up to and including 1000 kVA).","evidenceIds":["e3","e4"]},"action":{"text":"Takes the necessary measures to prevent soil and groundwater pollution, providing for that purpose a liquid-tight bund under the transformer that collects the dielectric fluid in case of leakage.","evidenceIds":["e7"]},"conditions":[{"text":"Part 6 of VLAREM II sets environmental conditions for non-classified installations, and its conditions apply generally unless otherwise provided (art. 6.1.0.1). Section 6.13.2 applies to the installations of art. 6.13.1.1, 1° to 4° (art. 6.13.2.1); art. 6.13.2.2 concerns the transformers of 1° and 2°. A transformer below 100 kVA, or a transformer other than a mobile site transformer above 1000 kVA, is not within those points.","evidenceIds":["e3","e4","e5","e6"]},{"text":"§ 1 applies without prejudice to the royal decree of 9 July 1986 regulating substances and preparations containing polychlorinated biphenyls and polychlorinated terphenyls.","evidenceIds":["e2"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]},{"text":"For an existing transformer the bund is installed at the first renewal, modification, replacement or relocation of the transformer.","evidenceIds":["e7"]}],"quantities":[{"text":"Scope thresholds: mobile site transformers of 100 kVA or more; other transformers of 100 kVA up to and including 1000 kVA.","evidenceIds":["e4"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 6.13.2.2 in its version from 12 December 2022, the only version of the article in the archive; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Transformers classified in rubric 12 of VLAREM I are covered instead by art. 5.12.0.2 (lk-ddb77f9f-4190-49b3-be58-f30eb8e41d9b), with almost the same wording; whether a given transformer is classified, or falls under art. 6.13.1.1, was not checked. The VLAREM I classification list was not read.","The article does not define an 'existing transformer' or give a reference date for it; that stays unknown. The open-air and closed-metal-cabinet exception of § 1, second paragraph, concerns only 3° and does not lift this requirement.","The other requirements of art. 6.13.2.2 are stated in separate records: § 1, first paragraph, 1° and § 2 (PCB/PCT ban) in lk-61918ca0-8c5b-40d3-840a-f1462164a8a3; § 1, first paragraph, 2° (rain and groundwater) in lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a; § 1, first paragraph, 3° and second paragraph (fire resistance of the room) in lk-fe5a8477-c0f9-457c-982e-07297d947d85.","For Flie: a contractor that sets up a mobile site transformer of 100 kVA or more could carry this condition as advice on the site or equipment record; Flie does not judge compliance or block a worker.","LR5 improvement 2026-12-15 (Opus, session run-lr5-opus-w6-92481-fix, after blind final reviews run-lr5-opus-w6-92481-fin-a and -b): the final reviews found the predecessor lk-222bbab8-d91c-4b3c-afc5-14136ee818d9 compound (four independently amendable requirements of art. 6.13.2.2 § 1 with their own exceptions and triggers). This successor states one requirement with the Part 6 and art. 6.13.1.1, 1°-2° scope; the predecessor keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-222bbab8-d91c-4b3c-afc5-14136ee818d9","evidenceIds":["e1","e2","e7"],"note":"Successor of the compound predecessor for one requirement of art. 6.13.2.2, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e1","e8","e7"],"note":"Start of the archived version of VLAREM II art. 6.13.2.2: chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force on 12 December 2022 according to the Codex. The ministerial decree that set this date is not archived, and no transitional rule was found for the chapter, except for existing transformers in art. 6.13.2.2 itself. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d

- inputSha256: `43fdceae46d11ed69bf0b1afa9823165e1a3374682bd3a22202a37f3f954225f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3354a2dfe06f314e9676a50d (context), flemish-vlarem-ii-1995/p-ab2bf27b160356dc1da3af6d (cited), flemish-vlarem-ii-1995/p-f44e99f616855a43b4e4b5c4 (context), flemish-vlarem-ii-1995/p-0a95d3cce81cec2c4b4dc4a5 (context), flemish-vlarem-ii-1995/p-d170a26c2397de0ee00c57f9 (cited), flemish-vlarem-ii-1995/p-cf76d19a3fef321c6c4375d7 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-ccc2a32aaa60b4b0a82f8207 (context), flemish-vlarem-ii-1995/p-8a8d08413bff1aae8efb638f (cited), flemish-vlarem-ii-1995/p-030301d4f9e9ab5b88e93c49 (context), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (context), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (cited), flemish-vlarem-ii-1995/p-0f953bc9c6a25f629f47bff2 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d","kind":"obligation","title":"VLAREM II art. 5.6.1.3.4, first to third paragraphs (version from 1 January 2025), above-ground fixed tanks for flammable liquids (rubric 6.4, subsection 5.6.1.3): before placement the tank and foundations are checked against the decree, and after installation but before use the tank, pipes and fittings, overfill warning or protection, leak detection, fire-fighting equipment and, where present, bund, liquid-tight track, hydrocarbon separator or collection system and vapour recovery are checked, under the supervision of an environmental expert in the discipline of tanks for gases or dangerous substances, a competent expert or, for storage for heating buildings, a recognised fuel-oil technician","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab2bf27b160356dc1da3af6d","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab2bf27b160356dc1da3af6d","versionStart":"2025-01-01","quote":"Vóór het plaatsen van de vaste houder wordt gecontroleerd of de houder en de funderingen beantwoorden aan de voorschriften van dit besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab2bf27b160356dc1da3af6d","versionStart":"2025-01-01","quote":"Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:\n1° de houder;\n2° de leidingen en het toebehoren;\n3° het overvulwaarschuwings- of overvulbeveiligingssysteem;\n4° het lekdetectiesysteem;\n5° de brandbestrijdingsmiddelen;\n6° in voorkomend geval, de inkuiping;\n7° in voorkomend geval, de vloeistofdichte piste;\n8° in voorkomend geval, de KWS-afscheider of het opvangsysteem;\n9° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab2bf27b160356dc1da3af6d","versionStart":"2025-01-01","quote":"Voormelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag van brandbare vloeistoffen, bestemd voor de verwarming van gebouwen, van een erkende stookolietechnicus."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d170a26c2397de0ee00c57f9","quote":"Subafdeling 5.6.1.3. Opslag van brandbare vloeistoffen in bovengrondse houders"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a8d08413bff1aae8efb638f","versionStart":"2019-10-01","quote":"§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ecec0351acc30204b3b3fd4","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e9","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025"}],"actor":{"text":"The operator placing an above-ground fixed tank for flammable liquids in a rubric 6.4 store (the paragraphs are passive; the operator is the addressee by context); the checks are supervised by an environmental expert in the discipline of tanks for gases or dangerous substances, a competent expert or, for storage of flammable liquids for heating buildings, a recognised fuel-oil technician.","evidenceIds":["e2","e4","e6"]},"action":{"text":"Have the tank and its foundations checked against the decree before placement, and have the listed items checked after installation but before the tank is used.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Scope: section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 (art. 5.6.1.1.1 § 1); subsection 5.6.1.3 concerns storage in above-ground tanks.","evidenceIds":["e6","e5"]},{"text":"Items checked before use: the tank; pipes and fittings; overfill warning or overfill protection system; leak-detection system (always listed); fire-fighting equipment; where present, the bund, liquid-tight track, hydrocarbon separator or collection system and vapour-recovery facilities.","evidenceIds":["e3"]},{"text":"Supervision: an environmental expert in the discipline of tanks for gases or dangerous substances, or a competent expert; for storage of flammable liquids intended for heating buildings, also a recognised fuel-oil technician.","evidenceIds":["e4"]},{"text":"Replacement of an existing tank: the new tank meets all requirements of the chapter except the separation distances (art. 5.6.1.3.17 § 5, tanks existing under § 1), or all requirements of the section except the distance and prohibition rules and separation distances (art. 5.6.1.3.18 § 2, tanks classified in rubric 6.4 only from 1 June 2015); the checks therefore apply to a replacement tank.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Before placement; and after installation but before first use. Article version from 1 January 2025.","evidenceIds":["e1","e2","e3"]}],"limitations":["Force: Codex copy of VLAREM II (SHA-256 1acee144…); art. 5.6.1.3.4 is shown only in the version from 1 January 2025 with no end date; later amendments and the authentic Gazette text were not verified. The environmental permit may set other or additional conditions.","Existing tanks: art. 5.6.1.3.17 (existing tanks under § 1, construction and installation rules not applicable under § 2) and art. 5.6.1.3.18 (tanks classified in rubric 6.4 only from 1 June 2015) set the transitional regime; this article concerns placing and commissioning a tank, which for an existing tank has already happened, and those articles set no separate commissioning check for it.","Which regime applies to a depot tank (rubric 6.4 flammable liquids, or rubric 17 dangerous liquids) follows from art. 1.1.2 and the product's CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); the certificate and label after periodic checks are in arts. 5.6.1.3.15 and 5.6.1.3.16 (lk-6fdadc6a-677f-4814-8051-e6d010cd6126).","For Flie: the date of the commissioning check and the supervising person's certificate could be kept as office documents; Flie does not certify anything.","LR5 improvement 2026-12-15: split from the compound record lk-1bfe0267-d76a-4f32-a836-84054f5bf2e1 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of two articles (art. 5.6.1.3.4 for rubric 6.4 and art. 5.17.4.3.4 for rubric 17), which differ in wording; this record states only the commissioning checks of art. 5.6.1.3.4 for flammable liquids, where the leak-detection check is listed without 'in voorkomend geval'. The section scope article and the replacement rules for existing tanks were added from the binding text; the operator's duty to give access to the permit is a separate successor.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1bfe0267-d76a-4f32-a836-84054f5bf2e1","evidenceIds":["e2","e3","e4"],"note":"Rubric 6.4 checks part of the compound record. e1, e2, e3, e4, e5 repeat the original's e1, e2, e3, e4, e11."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e9","e2"],"note":"Start of the archived version of VLAREM II art. 5.6.1.3.4; the Flemish government decree of 6 September 2024 (art. 72) enters into force on the same day. The scope and replacement provisions quoted with it are older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fe5a8477-c0f9-457c-982e-07297d947d85

- inputSha256: `2f56f3279573412d69fbbae0eaf1966a75f3a70c94c79b0afdf1d62e097de3bb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (cited), flemish-vlarem-ii-1995/p-e6e80961ced80856567e1114 (cited), flemish-vlarem-ii-1995/p-e0ec376cb411efd47c1f27e0 (context), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context), flemish-vlarem-ii-1995/p-5d416e57c6fb490d3907595e (context), flemish-vlarem-ii-1995/p-12b7ee8841ef85945cd4f3bf (cited), flemish-vlarem-ii-1995/p-36ab80914d25af064a88eda1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe5a8477-c0f9-457c-982e-07297d947d85","kind":"obligation","title":"VLAREM II art. 6.13.2.2 § 1, first paragraph, 3° and second paragraph (Part 6, non-classified transformers of art. 6.13.1.1, 1°-2°; version from 12 December 2022): the building elements of the room in which the transformer is placed meet both requirements: walls with fire resistance EI 60, except partition walls bordering the open air, floors and ceilings or roofs; inner doors and windows with fire resistance EI1 30 and an automatic closing mechanism, not blocked in the open position; this does not apply to transformers set up in the open air or in closed metal cabinets","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3dfc7ebd22b1cfd32256f987","versionStart":"2022-12-12","quote":"ART 6.13.2.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6e80961ced80856567e1114","versionStart":"2022-12-12","quote":"§ 1. Met behoud van de toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, beantwoorden de transformatoren aan al de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;\n2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6e80961ced80856567e1114","versionStart":"2022-12-12","quote":"3° de bouwelementen van het lokaal waarin de transformator is geplaatst, voldoen aan al de volgende eisen:\na) de wanden hebben een brandwerendheid van EI 60, behalve de scheidingswanden die aan de buitenlucht grenzen, de vloeren en de plafonds of daken;\nb) de binnendeuren en vensters hebben een brandwerendheid van EI1 30 en zijn voorzien van een automatisch sluitingsmechanisme, waarbij ze niet geblokkeerd mogen worden in open stand;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6e80961ced80856567e1114","versionStart":"2022-12-12","quote":"De voorwaarde, vermeld in het eerste lid, 3°, is niet van toepassing op transformatoren die in de openlucht of in gesloten metalen kasten opgesteld zijn."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"(verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"}],"actor":{"text":"The operator of a transformer within art. 6.13.1.1, 1° (mobile transformer with an individual rated power of 100 kVA or more set up on a site for actual building, demolition or road works) or 2° (other transformer with an individual rated power of 100 kVA up to and including 1000 kVA).","evidenceIds":["e3","e4"]},"action":{"text":"Places the transformer in a room whose walls have fire resistance EI 60 (except partition walls bordering the open air, floors and ceilings or roofs) and whose inner doors and windows have fire resistance EI1 30 with an automatic closing mechanism and are not blocked open.","evidenceIds":["e7"]},"conditions":[{"text":"Part 6 of VLAREM II sets environmental conditions for non-classified installations, and its conditions apply generally unless otherwise provided (art. 6.1.0.1). Section 6.13.2 applies to the installations of art. 6.13.1.1, 1° to 4° (art. 6.13.2.1); art. 6.13.2.2 concerns the transformers of 1° and 2°. A transformer below 100 kVA, or a transformer other than a mobile site transformer above 1000 kVA, is not within those points.","evidenceIds":["e3","e4","e5","e6"]},{"text":"§ 1 applies without prejudice to the royal decree of 9 July 1986 regulating substances and preparations containing polychlorinated biphenyls and polychlorinated terphenyls.","evidenceIds":["e2"]},{"text":"Walls: fire resistance EI 60, except the partition walls bordering the open air, the floors and the ceilings or roofs (3°, a). Inner doors and windows: fire resistance EI1 30 and an automatic closing mechanism; they may not be blocked in the open position (3°, b).","evidenceIds":["e7"]}],"exceptions":[{"text":"The room requirements (§ 1, first paragraph, 3°) do not apply to transformers set up in the open air or in closed metal cabinets (§ 1, second paragraph).","evidenceIds":["e8"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]}],"quantities":[{"text":"Scope thresholds: mobile site transformers of 100 kVA or more; other transformers of 100 kVA up to and including 1000 kVA.","evidenceIds":["e4"]},{"text":"Walls EI 60; inner doors and windows EI1 30.","evidenceIds":["e7"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 6.13.2.2 in its version from 12 December 2022, the only version of the article in the archive; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Transformers classified in rubric 12 of VLAREM I are covered instead by art. 5.12.0.2 (lk-ddb77f9f-4190-49b3-be58-f30eb8e41d9b), with almost the same wording; whether a given transformer is classified, or falls under art. 6.13.1.1, was not checked. The VLAREM I classification list was not read.","For a PCB or PCT transformer that may continue to be used, § 2, 1° additionally requires the open air or a dedicated fire-proof room with its own conditions (lk-61918ca0-8c5b-40d3-840a-f1462164a8a3). The article sets no transitional period for existing transformer rooms; none was found in chapter 6.13, and whether another transitional rule applies was not established.","The other requirements of art. 6.13.2.2 are stated in separate records: § 1, first paragraph, 1° and § 2 (PCB/PCT ban) in lk-61918ca0-8c5b-40d3-840a-f1462164a8a3; § 1, first paragraph, 2° (rain and groundwater) in lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a; § 1, first paragraph, 4° (liquid-tight bund) in lk-f95631e8-ba65-4817-8479-089fe8b7ff1d.","For Flie: a contractor that sets up a mobile site transformer of 100 kVA or more could carry this condition as advice on the site or equipment record; Flie does not judge compliance or block a worker.","LR5 improvement 2026-12-15 (Opus, session run-lr5-opus-w6-92481-fix, after blind final reviews run-lr5-opus-w6-92481-fin-a and -b): the final reviews found the predecessor lk-222bbab8-d91c-4b3c-afc5-14136ee818d9 compound (four independently amendable requirements of art. 6.13.2.2 § 1 with their own exceptions and triggers). This successor states one requirement with the Part 6 and art. 6.13.1.1, 1°-2° scope; the predecessor keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-222bbab8-d91c-4b3c-afc5-14136ee818d9","evidenceIds":["e1","e2","e7"],"note":"Successor of the compound predecessor for one requirement of art. 6.13.2.2, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e1","e9","e7"],"note":"Start of the archived version of VLAREM II art. 6.13.2.2: chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force on 12 December 2022 according to the Codex. The ministerial decree that set this date is not archived, and no transitional rule was found for the chapter, except for existing transformers in art. 6.13.2.2 itself. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2c12b9ae-0464-4b59-bd08-49ec45af3685

- inputSha256: `db5ec2d760cbf50af413ee834f5598e4eeb3fda361adb8e582aba12416debaf9`
- dependencyDigests: `{}`
- passages: fps-asbestos-faq/p-90de5414319118468b365f02 (context), fps-asbestos-faq/p-2a17b2c439684ba793cd5277 (cited), fps-asbestos-faq/p-b8eb4932f08e16edabcc571c (context), wellbeing-at-work-code-2017/p-bbd4b7ddd4c0b657838be53b (context), wellbeing-at-work-code-2017/p-4e4f01eb526b1ad531c43eb0 (cited), wellbeing-at-work-code-2017/p-2e65a4932c593fd34a3007b8 (cited), wellbeing-at-work-code-2017/p-dcb1b02ce6ba6a63f1aae238 (context), wellbeing-at-work-code-2017/p-012f9d43f04e767404ed1d39 (cited), wellbeing-at-work-code-2017/p-ba56342723e1e6853ef9fcd6 (cited), wellbeing-at-work-code-2017/p-b009bea09946cc889b51204b (context), wellbeing-at-work-code-2017/p-02b0afdd69b184871f300396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2c12b9ae-0464-4b59-bd08-49ec45af3685","kind":"obligation","title":"Asbestos FAQ (guidance, not law), read with Codex arts. VI.3-17, VI.3-18, VI.3-21 and VI.3-22: where the employer has airborne asbestos measured (under art. VI.3-17 depending on the results of the risk analysis, to ensure the limit value is respected), the measurement is made by an approved laboratory, which must itself take the samples, analyse them and calculate the result; the laboratory must also be accredited under NBN EN ISO/IEC 17025 by 20 December 2029 (the FAQ: from 21 December 2029); workers have access to the results with an explanation","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-asbestos-faq","passageId":"p-2a17b2c439684ba793cd5277","quote":"De werkgever is verantwoordelijk voor de meting van de blootstelling aan asbest. Hij doet daarvoor een beroep op een erkend laboratorium."},{"id":"e2","sourceId":"fps-asbestos-faq","passageId":"p-2a17b2c439684ba793cd5277","quote":"Vanaf 21 december 2029 zal dit een erkend en geaccrediteerd laboratorium moeten zijn."},{"id":"e3","sourceId":"fps-asbestos-faq","passageId":"p-2a17b2c439684ba793cd5277","quote":"Werknemers krijgen inzage in de resultaten van de verrichte metingen en krijgen uitleg over de betekenis ervan."},{"id":"e4","sourceId":"fps-asbestos-faq","passageId":"p-2a17b2c439684ba793cd5277","quote":"zegt duidelijk dat de meting bestaat uit de monsterneming, de analyse, en de berekening van het resultaat."},{"id":"e5","sourceId":"fps-asbestos-faq","passageId":"p-2a17b2c439684ba793cd5277","quote":"Wanneer een meting door een erkend laboratorium vereist is wil dat dus zeggen dat datzelfde labo de monsterneming moet uitvoeren."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4e4f01eb526b1ad531c43eb0","quote":"Afhankelijk van de resultaten van de risicoanalyse laat de werkgever, om de naleving van de grenswaarde te waarborgen, de concentratie aan asbestvezels in de lucht op de arbeidsplaats meten."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4e4f01eb526b1ad531c43eb0","quote":"Deze metingen worden vooraf gepland en regelmatig uitgevoerd tijdens elke specifieke operationele fase."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-012f9d43f04e767404ed1d39","quote":"De metingen worden uitgevoerd na advies van het"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ba56342723e1e6853ef9fcd6","quote":"krijgen inzage in de resultaten van de metingen van het asbestgehalte in de lucht en krijgen uitleg over de betekenis van deze resultaten."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2e65a4932c593fd34a3007b8","quote":"Deze laboratoria zijn tevens voor de methode bedoeld in het eerste lid, geaccrediteerd overeenkomstig de norm NBN EN ISO/IEC 17025, en dit uiterlijk op 20 december 2029."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2e65a4932c593fd34a3007b8","quote":"Het laboratorium stelt voorafgaand aan de werken een monsternemingsstrategie op."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4e4f01eb526b1ad531c43eb0","quote":"(1)<KB 2025-12-19/29, art. 12, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2e65a4932c593fd34a3007b8","quote":"(2)<KB 2025-12-19/29, art. 13, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"Employer that, depending on the results of its risk analysis, has the concentration of asbestos fibres in the air at the workplace measured to ensure the limit value is respected (Codex art. VI.3-17).","evidenceIds":["e1","e6"]},"action":{"text":"Has the measurement made by an approved laboratory; that same laboratory takes the samples (the FAQ says an external prevention service may not take the air samples for analysis by an approved laboratory), because a measurement consists of sampling, analysis and calculation of the result (Codex art. VI.3-2, 7°, as the FAQ cites it). Workers have access to the results of the measurements and receive an explanation of their meaning (FAQ; Codex art. VI.3-22, second paragraph).","evidenceIds":["e1","e4","e5","e3","e9"]},"conditions":[{"text":"A measurement is required by the risk analysis: under Codex art. VI.3-17 the employer has the airborne fibre concentration measured depending on the results of the risk analysis, to ensure the limit value is respected; the measurements are planned in advance and made regularly during each specific operational phase (second paragraph, from 22 December 2025).","evidenceIds":["e6","e7"]},{"text":"The measurements are made after advice of the Committee for prevention and protection at work (Codex art. VI.3-21).","evidenceIds":["e8"]},{"text":"The laboratory draws up a sampling strategy before the works (Codex art. VI.3-18, third paragraph).","evidenceIds":["e11"]}],"timing":[{"text":"The approved laboratories must also be accredited under NBN EN ISO/IEC 17025 for the method by 20 December 2029 at the latest (Codex art. VI.3-18, second paragraph, from 22 December 2025; the words setting that date are repealed from 21 December 2029, leaving the accreditation requirement). The FAQ puts it as: from 21 December 2029 the laboratory must be approved and accredited.","evidenceIds":["e10","e2"]}],"limitations":["Research package rq-5fbcce1e5f56a3da140655f9e22e6763 (fps-asbestos-faq). Passage p-2a17b2c439684ba793cd5277.","Source: FOD WASO web page 'Vragen en antwoorden over asbest' (archived snapshot; the page says it was last updated on 30/06/2026). This is guidance by the federal public service, not law and not a legal duty in itself. The binding conditions were read in Codex arts. VI.3-17, VI.3-18, VI.3-21 and VI.3-22 of the archived Justel consolidation (wellbeing-at-work-code-2017) on 2026-12-11; force on 11 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces some accented letters with U+FFFD, so the quotes of arts. VI.3-21 and VI.3-22 stop before the word 'Comité'; art. VI.3-22 also gives the Committee access to the results and full information on the sampling strategy, samples, analyses and results.","Negative scenario: where the risk analysis does not call for air measurement, this record creates no duty to measure. Fixed measurement frequencies for particular works (Codex arts. VI.3-24 to VI.3-26) and the measurement method (art. VI.3-19, see lk-d6c72927-5930-4b4f-b2dc-adca9f1383ef) are not claimed here. The standards NBN EN ISO/IEC 17025 and NBN EN 689 are not archived.","For Flie: measurement reports could be attached to a site as documents, with worker access limited to their own sites; Flie does not judge their validity.","LR5 improvement 2026-12-11: the measuring duty was presented as unconditional; it now carries the Codex art. VI.3-17 trigger and frequency, the Committee's advice (art. VI.3-21), the laboratory's sampling strategy and accreditation deadline (art. VI.3-18), and workers' access moved from the conditions into the action.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e12","e13"],"note":"Latest start among the parts stated here: planned and regular measurements (art. VI.3-17, second paragraph) and the accreditation duty of the laboratories (art. VI.3-18, second paragraph) under arts. 12 and 13 of the royal decree of 19 December 2025, according to the Justel markers. Measuring by an approved laboratory applied before that date. The accreditation must exist by 20 December 2029 at the latest; from 21 December 2029 the words with that date lapse and the duty remains. The FAQ is guidance; its own start is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5549988b-fb42-4db1-8934-4b460a0652b0

- inputSha256: `98a5861957e4ef2a557fc130def68398b51ed8fbebc2cbe944fa25dc3348d7db`
- dependencyDigests: `{}`
- passages: limosa-client-report-before-you-start/p-647e04b421a1dc825535fc20 (context), limosa-client-report-before-you-start/p-8eb8be606bb02e9eebcf1fe3 (cited), limosa-client-report-before-you-start/p-429902f1101aef36b0951e76 (context), limosa-client-report-before-you-start/p-347ccf638706552584916014 (context), limosa-client-report-before-you-start/p-3ed7be3a3860dcebda7d59bb (cited), limosa-client-report-before-you-start/p-b8805efb7e7169e85287137f (context), pc124-cao-2019-02-14-stamps/p-09f29ea23ef097b3738792f7 (context), pc124-cao-2019-02-14-stamps/p-66e26472dc0a3b144dce0a0c (cited), pc124-cao-2019-02-14-stamps/p-7e97273d9b6875796b1c1dc1 (context), fps-employment-posting-sheet-pc124-nl/p-6b480baeb94ecf68134fd9d4 (context), fps-employment-posting-sheet-pc124-nl/p-fc57121916cdee3dbf00e5cc (cited), fps-employment-posting-sheet-pc124-nl/p-dac9151ab803ba706c288eb7 (context), limosa-royal-decree-2007-03-20/p-b0ee9b76d7ce79af5da1b7fa (context), limosa-royal-decree-2007-03-20/p-15e0a93c2735a945a8df770a (cited), limosa-royal-decree-2007-03-20/p-21961193017d453e27abae81 (cited), limosa-royal-decree-2007-03-20/p-b43b63788e420f6c6a4a32e6 (context), programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (context), programme-act-2006-12-27/p-aeeef0ced697c0a0d1007aa8 (cited), programme-act-2006-12-27/p-551e07b5f5dfff13ca796013 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5549988b-fb42-4db1-8934-4b460a0652b0","kind":"obligation","title":"Limosa declaration for a posted employee: the data categories it must contain (royal decree of 20 March 2007, art. 4, § 1), including the agency recognition number where that recognition is prescribed and, for PC 124 work, whether the worker enjoys benefits comparable to the PC 124 stamps agreement","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"limosa-client-report-before-you-start","passageId":"p-8eb8be606bb02e9eebcf1fe3","quote":"Voordat u een melding doet, moet u over een aantal gegevens beschikken."},{"id":"e2","sourceId":"limosa-client-report-before-you-start","passageId":"p-3ed7be3a3860dcebda7d59bb","quote":"Voor een werknemer worden bijkomende gegevens gevraagd:"},{"id":"e3","sourceId":"limosa-client-report-before-you-start","passageId":"p-3ed7be3a3860dcebda7d59bb","quote":"De identificatiegegevens van de werkgever"},{"id":"e4","sourceId":"limosa-client-report-before-you-start","passageId":"p-3ed7be3a3860dcebda7d59bb","quote":"De identificatie- en contactgegevens van de verbindingspersoon (naam, voornamen, geboortedatum, fysieke en elektronische adressen, telefoonnummer en de hoedanigheid waarin deze verbindingspersoon optreedt)."},{"id":"e5","sourceId":"limosa-client-report-before-you-start","passageId":"p-3ed7be3a3860dcebda7d59bb","quote":"In geval van uitzendarbeid, het erkenningsnummer van het buitenlands uitzendkantoor."},{"id":"e6","sourceId":"limosa-client-report-before-you-start","passageId":"p-3ed7be3a3860dcebda7d59bb","quote":"Het is de juridische werkgever die gemeld moet worden."},{"id":"e7","sourceId":"limosa-client-report-before-you-start","passageId":"p-3ed7be3a3860dcebda7d59bb","quote":"Voor activiteiten in de bouwsector (PC nr. 124) wordt gevraagd of de werkgever een premie betaalt die vergelijkbaar is met de geldende premie"},{"id":"e8","sourceId":"limosa-client-report-before-you-start","passageId":"p-3ed7be3a3860dcebda7d59bb","quote":"Niet bedoeld zijn vergoedingen met betrekking tot de jaarlijkse vakantie van de werknemer en detacheringsvergoedingen."},{"id":"e10","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"premie te betalen (eindejaarspremie, kerstpremie d'année\"ou 13e mois). En général, il s'agit d'une"},{"id":"e11","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"maandwedde. Niet bedoeld zijn vergoedingen met des travailleurs et les indemnités de détachement"},{"id":"e14","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-fc57121916cdee3dbf00e5cc","quote":"toegekend en waarvan het bedrag ongeveer overeenstemt met een maandwedde. Niet bedoeld zijn"},{"id":"e16","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-15e0a93c2735a945a8df770a","quote":"Voor de gedetacheerde werknemers bevat de melding bedoeld in artikel 140 van voornoemde wet van 27 december 2006 de volgende categorie"},{"id":"e17","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-15e0a93c2735a945a8df770a","quote":"Identificatiegegevens van de werknemer, waaronder het nationaal identificatienummer in het land van oorsprong, indien dit bestaat."},{"id":"e18","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-15e0a93c2735a945a8df770a","quote":"De identificatiegegevens betreffende de werkgever en zijn lasthebber indien deze laatste de melding van detachering doet."},{"id":"e19","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-15e0a93c2735a945a8df770a","quote":"De identificatiegegevens van de Belgische gebruiker."},{"id":"e20","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-15e0a93c2735a945a8df770a","quote":"De voorziene begin- en einddatum van de detachering in Belgi"},{"id":"e21","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-15e0a93c2735a945a8df770a","quote":"De aard van de diensten verricht in het kader van de detachering in Belgi"},{"id":"e22","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-15e0a93c2735a945a8df770a","quote":"Ingeval van uitzendarbeid, het erkenningsnummer van het buitenlands uitzendbureau, wanneer deze erkenning voorgeschreven is;"},{"id":"e23","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-15e0a93c2735a945a8df770a","quote":"al dan niet voordelen geniet die vergelijkbaar zijn met de voordelen bedoeld bij de collectieve arbeidsovereenkomst van 12 september 2013 gesloten in het Paritair Comit"},{"id":"e24","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-15e0a93c2735a945a8df770a","quote":"De plaats waar, in Belgi"},{"id":"e25","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-15e0a93c2735a945a8df770a","quote":"Het werkrooster;"},{"id":"e26","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-15e0a93c2735a945a8df770a","quote":"De identificatiegegevens en de contactgegevens van de verbindingspersoon"},{"id":"e27","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-21961193017d453e27abae81","quote":"(3)<KB 2017-09-14/03, art. 1, 006; Inwerkingtreding : 01-10-2017>"},{"id":"e28","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-21961193017d453e27abae81","quote":"(4)<KB 2022-10-02/01, art. 5, 009; Inwerkingtreding : 10-11-2022>"},{"id":"e29","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"moet zijn werkgever of een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen, opgemaakt overeenkomstig artikel 140"},{"id":"e30","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-15e0a93c2735a945a8df770a","quote":"Wanneer de arbeid betrekking heeft op ondernemingen die ressorteren onder het Paritair Comit"}],"actor":{"text":"The employer of an employee posted to Belgium, or its appointee or mandatary, who makes the prior Limosa declaration to the National Social Security Office (Programme Act (I) of 27 December 2006, arts. 139-140).","evidenceIds":["e29","e16"]},"action":{"text":"The declaration contains: (1°) the employee's identification data; (2°) the identification data of the employer and of its mandatary if the mandatary declares; (3°) the Belgian user's identification data; (4°) the planned start and end dates of the posting; (5°) the nature of the services; (6°) for temporary agency work, the foreign agency's recognition number where that recognition is prescribed; (7°) where the work concerns undertakings under joint committee 124, whether the worker, under the schemes to which the employer is subject in its country of establishment, enjoys benefits comparable to those of the PC 124 agreement of 12 September 2013 (made binding by royal decree of 28 April 2014); (8°) the place of work in Belgium; (9°) the work schedule; and (10°) the identification and contact data of the liaison person of art. 7/2 of the Posting Act of 5 March 2002.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e30"]},"conditions":[{"text":"Applies to employees posted to Belgium within the Limosa chapter; the categories excluded by art. 1 of the royal decree are outside it (see the art. 1 records).","evidenceIds":["e16"]},{"text":"Guidance (social security portal): before declaring, the declarant must have a set of data; for an employee the portal lists the same employer, liaison-person and agency-recognition items and says that the legal employer (for agency work, the agency) is the one declared.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"Guidance (social security portal and FOD WASO posting sheet): for construction activities (PC 124) the portal asks whether the employer pays a premium comparable to Belgian fidelity stamps (an obligatory, usually annual premium of about one month's pay on top of normal pay; holiday pay and posting allowances do not count). That description repeats art. 1, § 2 of the PC 124 agreement of 12 September 2013 as replaced by the agreement of 14 February 2019. The decree itself (7°) asks about benefits comparable to the whole 2013 agreement on fidelity and bad-weather stamps; the portal's question is narrower.","evidenceIds":["e7","e8","e10","e11","e14","e23"]}],"timing":[{"text":"Art. 4, § 1 in its current wording applies from 1 October 2017; the reference to the liaison person in 10° was amended from 10 November 2022.","evidenceIds":["e27","e28"]}],"limitations":["Social security portal guidance page (INSTRUCTION), not law; per the source registry the page describes the Limosa declaration itself, not the Belgian client's report despite its file id. The legal basis is now cited: Programme Act (I) of 27 December 2006, arts. 139-140, and art. 4, § 1 of the royal decree of 20 March 2007.","Passage p-67ad4d500fa26dc1a348d7b4 is site navigation (technical information links) and yields no claim. For Flie, a ready-to-start check could at most record that a Limosa receipt (L1) exists; Flie does not file Limosa. Research proposition, not validated (an earlier Opus review was reset after the 10 December 2026 follow-up), not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: FOD WASO's PC 124 posting sheet (fps-employment-posting-sheet-pc124-nl, INSTRUCTION, guidance, last update 13 October 2026) was read; it reproduces arts. 1, §§ 2-3 of the stamps agreement as amended in 2019 and agrees with the agreement text and with the portal. The stale statement that the comparable-premium description is the portal's own was corrected (see the second-reader line). FOD WASO's posting-conditions page (fod-waso-posting-working-conditions, guidance) says nothing on stamps. No conflict between guidance and the agreement was found. Who assesses comparability (the collection body, subject to the inspectorate) is in lk-946a6365-1058-49c3-a086-cb79f17fd260. Review reset to null because the proposition changed.","Second-reader check 2026-12-08: the legal basis called \"not read here\" is archived: art. 4, § 1 of the royal decree of 20 March 2007 (limosa-royal-decree-2007-03-20) lists the declaration data, including the agency recognition number where prescribed (6°), for PC 124 the statement whether the worker enjoys benefits comparable to those of the PC 124 agreement of 12 September 2013 on fidelity and bad-weather stamps (7°), and the liaison person (10°). Corrected 10 December 2026: the description of a comparable premium (about one month's pay, usually yearly; holiday pay and posting allowances excluded) is not only the portal's explanation; it is the text of the PC 124 agreement of 14 February 2019 (pc124-cao-2019-02-14-stamps, a collective agreement, not legislation; made generally binding by royal decree of 23 June 2019 per lk-5d027672-41b9-46a9-bd9a-e68d07721508), recorded in lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w12-78f8-a/-b) found that guidance led a duty and that the record bundled separate rules. The data list now rests on art. 4, § 1 of the royal decree of 20 March 2007 (binding), with the portal kept as how-to guidance. Two former conditions were removed. (a) 'A foreign temporary-work agency needs recognition from the Belgian region where the work is performed' came only from the portal; no regional agency-work law is archived, so whether and when recognition is prescribed stays unknown (the decree asks for the number only 'when this recognition is prescribed'). (b) The foreign employer's registration with the stamps collection body, met automatically by the Limosa declaration (PC 124 agreement art. 1, § 3 as amended in 2019), is a separate rule of the collective agreement. It is already stated in lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c, so it is not repeated here and no successor was created. The evidence quotes that supported only those two removed conditions (portal on agency recognition; agreement art. 1, § 3; FOD WASO sheet on the Limosa route) were removed with them. The limitation's former ID lk-df7970ae-cc93-4d0b-8d5f-8a5ca1a7b6dd was a typo for that record and is corrected."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e28"],"note":"Latest start among the parts of art. 4, § 1, of the royal decree of 20 March 2007: the present reference in 10° to the liaison person of art. 7/2 of the Posting Act (royal decree of 2 October 2022, art. 5, Justel marker). The other data categories apply in this wording from 1 October 2017. The guidance of the portal and of the posting sheet is not dated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-012e47c6-9be7-45fc-bcbc-938479d488f8

- inputSha256: `49d9bc8e7b439f52b99ebe8a9fa5ac6b1420ba8512c1490c256077153c89cf95`
- dependencyDigests: `{}`
- passages: limosa-royal-decree-2007-03-20/p-7fb2897352be7e2694df91f9 (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (cited), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (context), limosa-royal-decree-2007-03-20/p-6db3443ed1bdfcc1fd2c2304 (context), limosa-royal-decree-2007-03-20/p-f17a6adfa887a3bc73625a64 (cited), limosa-royal-decree-2007-03-20/p-c774539dfdc38d6fb8efb672 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-012e47c6-9be7-45fc-bcbc-938479d488f8","kind":"exception","title":"Limosa royal decree art. 1, 11°: researchers and scientific team members residing and employed abroad who take part in a scientific programme in Belgium are excluded from the Limosa chapter if their stay is at most 3 months a calendar year","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"n van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :"},{"id":"e2","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-f17a6adfa887a3bc73625a64","quote":"Dit besluit treedt in werking op 1 april 2007."},{"id":"e3","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"De vorsers en de leden van een wetenschappelijk team die in het buitenland verblijven en door een universiteit of een wetenschappelijke instelling gevestigd in het buitenland worden tewerkgesteld, die in Belgi"},{"id":"e4","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"aan een wetenschappelijk programma in een onthaaluniversiteit of een wetenschappelijke instelling deelnemen, op voorwaarde dat hun verblijf, nodig voor deze activiteiten, niet meer dan 3 maanden per kalenderjaar bedraagt."}],"actor":{"text":"Researchers and members of a scientific team who reside abroad and are employed by a university or scientific institution established abroad.","evidenceIds":["e3"]},"action":{"text":"Are excluded from the scope of the Limosa chapter (Programme Act (I) of 27 December 2006, Title IV, Chapter 8) while the conditions are met.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"They reside abroad and are employed by a university or scientific institution established abroad.","evidenceIds":["e3"]},{"text":"They take part in Belgium in a scientific programme at a host university or scientific institution.","evidenceIds":["e4"]},{"text":"The stay needed for these activities does not exceed 3 months per calendar year.","evidenceIds":["e4"]}],"timing":[{"text":"Applies since the decree entered into force on 1 April 2007 (art. 12); no later change to this item is shown in the archived consolidation.","evidenceIds":["e2"]}],"quantities":[{"text":"Stay: at most 3 months per calendar year.","evidenceIds":["e4"]}],"limitations":["Split in LR5 from lk-d2e06824-c770-4fa7-b0c5-45f93ca6e68b; passages: p-d4495f87122afadeb081cf88, p-f17a6adfa887a3bc73625a64.","Text read in the archived Justel consolidation of the royal decree of 20 March 2007 (limosa-royal-decree-2007-03-20), text updated to 10 November 2022; amendments after that date and force on 16 December 2026 were not verified against the Belgian Official Gazette. The extraction replaces ë, é, ° and § with U+FFFD, so quotes stop before those characters and some start mid-word.","Scope: art. 1 excludes this category of posted employees from the scope of Chapter 8 of Title IV of the Programme Act (I) of 27 December 2006 (the Limosa chapter, which holds the employer's prior declaration of art. 139 and the user's or client's report of art. 141). The consolidated art. 1 shows no amendment marker on this item; the amendments shown concern 1° (royal decree of 30 July 2022) and 4°-5° (royal decree of 31 August 2007). No exception to this item was found in the same decree; the construction carve-out in art. 1 applies only to 2°.","Report to the King passages are explanatory, describe the original 2007 text and are not binding.","Relevance to Flie: low; this category rarely concerns a construction company, but it completes the list a user or client checks before deciding whether a posted employee needs a Limosa receipt.","LR5 improvement 2026-12-16: split from the compound record lk-d2e06824-c770-4fa7-b0c5-45f93ca6e68b, which a blind Opus initial review (run-lr5-opus-w12-722d-b, package lp-722d9c328411494ae8c6c6e7) found bundled six independent exclusions with different conditions and limits; this record states art. 1, 11° with its full conditions. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d2e06824-c770-4fa7-b0c5-45f93ca6e68b","evidenceIds":["e3"],"note":"Atomic successor: royal decree of 20 March 2007 art. 1, 11°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-01","evidenceIds":["e2"],"note":"Art. 12 of the royal decree of 20 March 2007. Art. 1, 11° carries no amendment marker in the archived consolidation (updated to 10 November 2022)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-293d35e4-72e3-423f-ad1d-48a9e376bc96

- inputSha256: `502b9b5341ea63d522ab29635d701301bd6ef688323ef5c052fedb1063454834`
- dependencyDigests: `{}`
- passages: limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (context), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (cited), limosa-royal-decree-2007-03-20/p-92e2747bcaa214842902fd28 (context), limosa-royal-decree-2007-03-20/p-71f79254c3060f412fc1f81b (context), limosa-royal-decree-2007-03-20/p-53995a46f10b0dfbb4fe4711 (cited), limosa-royal-decree-2007-03-20/p-c60202ad7171839bf09fbbc5 (cited), limosa-royal-decree-2007-03-20/p-bbc48d3001ecc7954ba16522 (cited), limosa-royal-decree-2007-03-20/p-b81eae658b6ff1bfb15d6c9e (cited), limosa-royal-decree-2007-03-20/p-e8d59d5776f7ae5a0ed74da0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-293d35e4-72e3-423f-ad1d-48a9e376bc96","kind":"exception","title":"Limosa royal decree art. 2: posted self-employed excluded (assembly up to 8 days except construction, urgent repairs, conferences, closed meetings, business people and company directors up to 5 days a month); 5°-7° repealed from 2019","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;"},{"id":"e2","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"mits zijn verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;"},{"id":"e3","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"er conferenties geven, of hieraan deelnemen (...);"},{"id":"e4","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"(mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering);"},{"id":"e5","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"de zakenlui die zich naar Belgi"},{"id":"e6","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"voorzover de duur van het verblijf, nodig voor hun activiteiten, geen 5 dagen per kalendermaand overschrijdt;"},{"id":"e7","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"om deel te nemen aan raden van bestuur en algemene vergaderingen van vennootschappen, voor zover de duur van het verblijf, nodig voor deze activiteiten, geen 5 dagen per kalendermaand overschrijdt."},{"id":"e8","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"(1)<KB 2018-12-21/16, art. 1, 007; Inwerkingtreding : 01-01-2019>"},{"id":"e9","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-53995a46f10b0dfbb4fe4711","quote":"Dit artikel is de tegenhanger van artikel 1, 1"},{"id":"e10","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-c60202ad7171839bf09fbbc5","quote":"de vrijstelling van de meldingsplicht ook tot degenen die conferenties bijwonen."},{"id":"e11","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-bbc48d3001ecc7954ba16522","quote":"De zelfstandige artiesten en, in voorkomend geval, hun zelfstandige begeleiders"},{"id":"e12","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b81eae658b6ff1bfb15d6c9e","quote":"De zelfstandigen tewerkgesteld in de sector van het internationaal vervoer van personen of goederen, tenzij deze zelfstandigen cabotageactiviteiten op het Belgisch grondgebied verrichten."}],"actor":{"text":"Posted self-employed persons in the listed categories.","evidenceIds":["e1"]},"action":{"text":"Are excluded from the Limosa declaration: the supplier doing initial assembly or first installation of delivered goods up to eight days; urgent maintenance or repair of machines they supplied up to 5 days per calendar month; non-resident self-employed giving or attending conferences; attending closed meetings (60 days a year, 20 consecutive days per meeting); business people up to 5 days per calendar month; company directors attending board or general meetings up to 5 days per calendar month.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Explanatory report: the self-employed exclusions mirror art. 1 for employees; the conference exclusion covers attendees as well as speakers.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"The assembly exclusion does not apply to construction activities.","evidenceIds":["e1"]}],"timing":[{"text":"Points 5° to 7° are repealed by royal decree of 21 December 2018, in force 1 January 2019; the report's explanations of those points (self-employed sports people, artists, international transport) describe the original text only.","evidenceIds":["e8","e11","e12"]}],"quantities":[{"text":"8 days; 5 days per calendar month; 60 days per year and 20 consecutive days per meeting.","evidenceIds":["e1","e2","e4","e6","e7"]}],"limitations":["Research package rq-eb44a0b2f626bc4c2195038b43c335cb. Reading of the archived Justel consolidated royal decree of 20 March 2007 (Limosa), text updated to 10 November 2022; a royal decree executing the Programme Act (I) of 27 December 2006, generally binding. Amendments after 10 November 2022 and the current effective period are not verified.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for ë, é, °, §); quotes were chosen or cut so that they are exact extracted text.","The \"Verslag aan de Koning\" (report to the King) passages are explanatory, describe the original 2007 text and are not binding; where the consolidated article was amended later (e.g. 31 August 2007, 21 December 2018), the article text prevails.","Since 1 January 2019 the self-employed Limosa declaration only applies in risk sectors (art. 3 and Programme Act art. 137, 6°), so these exclusions matter mainly for self-employed construction workers; verify against lk-88bfb069-9fc6-4654-89cf-681963ecfae8 (RSVZ guidance).","Related Programme Act propositions (e.g. lk-13331255-48a8-434a-a8c1-879138db2b42, lk-3c848726-9eb3-4028-9c32-4d22393f8743) cover the underlying duties; this proposition does not repeat them. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e8"],"note":"Start of the present list of art. 2 of the royal decree of 20 March 2007: points 5° to 7° are repealed from 1 January 2019 (royal decree of 21 December 2018, art. 1, Justel marker). The exclusions that remain applied before that date, from 1 April 2007."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-334d47ca-8d4b-4470-9c86-048071a41a6a

- inputSha256: `e2aecf2f74c83645d29365f22ceb9b36101e03e5faf9fd0304dbc7f2c3d52b7a`
- dependencyDigests: `{}`
- passages: limosa-royal-decree-2007-03-20/p-f67faf5d2ec97be97c762f2c (context), limosa-royal-decree-2007-03-20/p-b70c63f626fb5743a6c2a04e (cited), limosa-royal-decree-2007-03-20/p-c78c15240845e3e908efda69 (context), limosa-royal-decree-2007-03-20/p-ed409310a2a4552670da4a19 (context), limosa-royal-decree-2007-03-20/p-01b786b1c69432d4d73ed5ca (cited), limosa-royal-decree-2007-03-20/p-996dc1f1c82782c86f683ee9 (context), limosa-royal-decree-2007-03-20/p-7fb2897352be7e2694df91f9 (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (cited), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (cited), limosa-royal-decree-2007-03-20/p-92e2747bcaa214842902fd28 (cited), limosa-royal-decree-2007-03-20/p-b0ee9b76d7ce79af5da1b7fa (cited), limosa-royal-decree-2007-03-20/p-15e0a93c2735a945a8df770a (cited), limosa-royal-decree-2007-03-20/p-21961193017d453e27abae81 (cited), limosa-royal-decree-2007-03-20/p-b43b63788e420f6c6a4a32e6 (cited), limosa-royal-decree-2007-03-20/p-37df9272ebb51d2fc1e540d9 (cited), limosa-royal-decree-2007-03-20/p-33a20ccffeca2ab946a4ff73 (cited), limosa-royal-decree-2007-03-20/p-13461db86d1b0f1c0c8a5cf2 (cited), limosa-royal-decree-2007-03-20/p-3ce913fdb589965d704d949f (cited), limosa-royal-decree-2007-03-20/p-7eba38c3e8d5524148ea23f7 (cited), limosa-royal-decree-2007-03-20/p-6db3443ed1bdfcc1fd2c2304 (context), limosa-royal-decree-2007-03-20/p-f17a6adfa887a3bc73625a64 (cited), limosa-royal-decree-2007-03-20/p-c774539dfdc38d6fb8efb672 (context), programme-act-2006-12-27/p-ae098b2f87ecc456bec4bbb1 (context), programme-act-2006-12-27/p-32fb0c4d6e5f9900838228e4 (cited), programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-334d47ca-8d4b-4470-9c86-048071a41a6a","kind":"reference","title":"Royal decree of 20 March 2007 (Limosa): identity, entry into force 1 April 2007 and contents of the consolidated articles (exclusions, risk sectors for posted self-employed, declaration data, 12-month declaration, duty to cancel, user-report data and private-purpose exemption, inspectors, construction definition)","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b70c63f626fb5743a6c2a04e","quote":"20 MAART 2007. - Koninklijk besluit tot uitvoering van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 tot voorafgaande melding voor gedetacheerde werknemers en zelfstandigen."},{"id":"e2","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b70c63f626fb5743a6c2a04e","quote":"Inwerkingtreding : 1 april 2007"},{"id":"e3","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b70c63f626fb5743a6c2a04e","quote":"tekstbijwerking tot 10-11-2022"},{"id":"e4","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-01b786b1c69432d4d73ed5ca","quote":"Volgens de bepalingen van dit hoofdstuk komt het aan de Koning toe om bepaalde categorie"},{"id":"e5","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-01b786b1c69432d4d73ed5ca","quote":"De artikelen 141 en 155 van de wet geven Uwe Majesteit de mogelijkheid om bepaalde Belgische gebruikers vrij te stellen van de verplichting om te waarschuwen dat gedetacheerden niet in het bezit zijn van een ontvangstbewijs"},{"id":"e6","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-01b786b1c69432d4d73ed5ca","quote":"om te omschrijven wat er verstaan wordt onder activiteiten in de bouwsector voor dewelke een uitsluiting uit het toepassingsgebied van de wet niet mogelijk is."},{"id":"e7","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten"},{"id":"e8","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"van gedetacheerde zelfstandigen worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten"},{"id":"e9","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"De risicosectoren als bedoeld in artikel 137"},{"id":"e10","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b0ee9b76d7ce79af5da1b7fa","quote":"(1)<KB 2018-12-21/16, art. 2, 007; Inwerkingtreding : 01-01-2019>"},{"id":"e11","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-15e0a93c2735a945a8df770a","quote":"Voor de gedetacheerde werknemers bevat de melding bedoeld in artikel 140 van voornoemde wet van 27 december 2006 de volgende categorie"},{"id":"e12","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-15e0a93c2735a945a8df770a","quote":"Voor de gedetacheerde zelfstandigen bevat de melding bedoeld in artikel 154 van voornoemde programmawet van 27 december 2006 de volgende gegevens"},{"id":"e13","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b43b63788e420f6c6a4a32e6","quote":"kan de melding zoals voorzien in artikel 4 gedaan worden voor een periode van maximaal 12 maanden"},{"id":"e14","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b43b63788e420f6c6a4a32e6","quote":"De bepalingen van dit artikel gelden evenwel niet voor activiteiten in de bouwsector of in de sector van de uitzendarbeid."},{"id":"e15","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-37df9272ebb51d2fc1e540d9","quote":"Indien de detachering niet plaatsvindt in de gemelde periode, moet de aangever zijn melding annuleren"},{"id":"e16","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-37df9272ebb51d2fc1e540d9","quote":"(1)<KB 2013-03-19/01, art. 3, 003; Inwerkingtreding : 01-07-2013>"},{"id":"e17","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-33a20ccffeca2ab946a4ff73","quote":"De melding bedoeld in artikelen 141 en 155 van voornoemde programmawet van 27 december 2006 bevat de volgende gegevens"},{"id":"e18","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-13461db86d1b0f1c0c8a5cf2","quote":"voor strikt private doeleinden geschiedt"},{"id":"e19","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-3ce913fdb589965d704d949f","quote":"aangewezen als ambtenaren en beambten belast met het toezicht op de uitvoering van Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006"},{"id":"e20","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-7eba38c3e8d5524148ea23f7","quote":"In de zin van dit besluit wordt verstaan onder activiteiten in de bouwsector"},{"id":"e21","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-f17a6adfa887a3bc73625a64","quote":"Dit besluit treedt in werking op 1 april 2007."},{"id":"e22","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-21961193017d453e27abae81","quote":"(3)<KB 2017-09-14/03, art. 1, 006; Inwerkingtreding : 01-10-2017>"},{"id":"e23","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"(1)<KB 2018-12-21/16, art. 1, 007; Inwerkingtreding : 01-01-2019>"},{"id":"e24","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"een of meerdere zelfstandige activiteiten uitoefenen, behorende tot de in punt 6"},{"id":"e25","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"voor zover deze activiteit ook binnen het toepassingsgebied van"},{"id":"e26","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit"},{"id":"e27","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"de werkzaamheden vermeld in artikel 20"},{"id":"e28","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-21961193017d453e27abae81","quote":"(4)<KB 2022-10-02/01, art. 5, 009; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"The King, executing chapter 8 of title IV of the Programme Act (I) of 27 December 2006 (prior declaration for posted employees and self-employed).","evidenceIds":["e1","e4"]},"action":{"text":"In its consolidated version the decree: excludes listed categories of posted employees (art. 1) and posted self-employed (art. 2) from the Limosa chapter; defines the risk sectors of Programme Act art. 137, 6° (art. 3, from 1 January 2019: construction activities, the meat sector and cleaning), which determine which posted self-employed are covered; sets the data categories of the declaration for posted employees (art. 4, § 1) and posted self-employed (art. 4, § 2); allows a declaration for up to 12 months, renewable, for persons who regularly work in Belgium and other countries, but not for activities in construction or temporary agency work (art. 5); obliges the declarant to cancel the declaration if the posting does not take place in the declared period (art. 6); sets the data of the Belgian user's report under Programme Act arts. 141 and 155 (art. 7); exempts a natural person from that report where the posted persons work for strictly private purposes (art. 8); designates the supervising inspectors (art. 9); and defines activities in the construction sector (art. 10).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15","e17","e18","e19","e20","e24","e5","e6"]},"conditions":[{"text":"Construction activities as a risk sector (art. 3, 1°) are cumulative: works listed in art. 20, § 2 of VAT royal decree no. 1 of 29 December 1992 that also fall within the scope of one of the listed joint-committee provisions (among them art. 1 of the royal decree of 4 March 1975 on joint committee 124).","evidenceIds":["e9","e25","e26","e27"]}],"timing":[{"text":"Decree in force 1 April 2007 (art. 12); archived consolidation updated to 10 November 2022.","evidenceIds":["e2","e3","e21"]},{"text":"Current wording dates: arts. 5 and 6 from 1 July 2013; art. 4, § 1 as replaced from 1 October 2017; art. 3 (risk sectors) and the repeal of art. 2, 5° to 7° from 1 January 2019.","evidenceIds":["e10","e16","e22","e23"]}],"limitations":["Research package rq-eb44a0b2f626bc4c2195038b43c335cb. Reading of the archived Justel consolidated royal decree of 20 March 2007 (Limosa), text updated to 10 November 2022; a royal decree executing the Programme Act (I) of 27 December 2006, generally binding. Amendments after 10 November 2022 and the current effective period are not verified.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for ë, é, °, §); quotes were chosen or cut so that they are exact extracted text.","The \"Verslag aan de Koning\" (report to the King) passages are explanatory, describe the original 2007 text and are not binding; where the consolidated article was amended later (e.g. 31 August 2007, 21 December 2018), the article text prevails.","This identity proposition supports reading the article propositions of the same package; it creates no duty by itself.","Related Programme Act propositions (e.g. lk-13331255-48a8-434a-a8c1-879138db2b42, lk-3c848726-9eb3-4028-9c32-4d22393f8743) cover the underlying duties; this proposition does not repeat them. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: the purpose description was taken from the 2007 report to the King and was stale (it still spoke of a cancellation period and omitted the risk sectors of art. 3 and the 12-month declaration of art. 5). The action is now taken from the consolidated articles 1-10 and 12 (two blind Opus reviews, run-lr5-opus-w12-78f8-a/-b). The report to the King remains explanatory context only. Programme Act art. 139 still says the King sets the period within which a declaration can be cancelled; the consolidated art. 6 instead sets a duty to cancel. The individual exclusions of arts. 1 and 2 are covered by their own records; the VAT royal decree and the joint-committee decrees it cites were not read here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e28","e21"],"note":"Start of the latest amendment in the consolidated text that this record describes: art. 4 of the royal decree of 20 March 2007, from 10 November 2022 (Justel marker). The decree itself applies from 1 April 2007 (art. 12), and most articles named here started earlier, on the dates the record gives; art. 1 was last changed from 2 February 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-64f26606-534d-467d-889d-16e7930340c6

- inputSha256: `180bbf50c237936fc26ebee4bed663e9a9f00390c435f7e367d37206bf68b970`
- dependencyDigests: `{}`
- passages: limosa-royal-decree-2007-03-20/p-7fb2897352be7e2694df91f9 (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (cited), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (context), limosa-royal-decree-2007-03-20/p-3ce913fdb589965d704d949f (context), limosa-royal-decree-2007-03-20/p-7eba38c3e8d5524148ea23f7 (cited), limosa-royal-decree-2007-03-20/p-6db3443ed1bdfcc1fd2c2304 (context), limosa-royal-decree-2007-03-20/p-01b786b1c69432d4d73ed5ca (context), limosa-royal-decree-2007-03-20/p-996dc1f1c82782c86f683ee9 (cited), limosa-royal-decree-2007-03-20/p-aa5b45c810cb34419c25e370 (cited), limosa-royal-decree-2007-03-20/p-25f03460ee95b20ffd096c49 (context), limosa-rsz-instructions-exceptions/p-2a7d16981eebc241ba015071 (context), limosa-rsz-instructions-exceptions/p-2a5c0c2bc4b28d30523abd03 (cited), limosa-rsz-instructions-exceptions/p-e8ffd55601f7032a03044719 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64f26606-534d-467d-889d-16e7930340c6","kind":"exception","title":"Limosa royal decree art. 1, 1°-5°: posted employees excluded from the declaration (international transport except cabotage outside road transport, assembly up to 8 days except construction, urgent repairs up to 5 days a month, scientific congresses, closed meetings)","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"De werknemers tewerkgesteld in de sector van het internationaal vervoer van personen of goederen, tenzij deze werknemers cabotageactiviteiten op het Belgisch grondgebied verrichten [1 in een andere sector dan het wegvervoer]1"},{"id":"e2","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;"},{"id":"e3","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hun werkgever geleverd werden"},{"id":"e4","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"mits hun verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;"},{"id":"e5","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"komen voor het bijwonen van wetenschappelijke congressen (...);"},{"id":"e6","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"(mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering);"},{"id":"e7","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-7eba38c3e8d5524148ea23f7","quote":"In de zin van dit besluit wordt verstaan onder activiteiten in de bouwsector : alle activiteiten in de bouwsector die betrekking hebben op van nature onroerende goederen of op onroerende goederen door incorporatie"},{"id":"e8","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-996dc1f1c82782c86f683ee9","quote":"Dat intern Belgisch vervoer is steeds onderworpen aan de meldingsplicht, ongeacht de duur ervan"},{"id":"e9","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-996dc1f1c82782c86f683ee9","quote":"Het toepassingsgebied van deze uitzondering is zeer scherp omschreven :"},{"id":"e10","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-aa5b45c810cb34419c25e370","quote":"Het gaat hier om zeer diverse types vergaderingen, meestal in de vorm van een zogenaamde zakenreis"},{"id":"e11","sourceId":"limosa-rsz-instructions-exceptions","passageId":"p-2a5c0c2bc4b28d30523abd03","quote":"personen die instaan voor de installatie en assemblage van goederen (behalve werken in de bouwsector),"},{"id":"e12","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>"}],"actor":{"text":"Posted employees in the listed categories (and the Belgian user checking for a Limosa receipt).","evidenceIds":["e1"]},"action":{"text":"Are excluded from the scope of the Limosa prior-declaration chapter: international transport workers, unless they perform cabotage on Belgian territory in a sector other than road transport; initial assembly or first installation of delivered goods by the supplier's skilled workers up to eight days; specialised technicians doing urgent maintenance or repair on machines their employer supplied, up to 5 days per calendar month; attendees of scientific congresses; attendees of closed meetings within 60 days a year and 20 consecutive days per meeting.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Explanatory report on the original 2007 text: domestic Belgian transport (cabotage) always remains subject to the declaration (the consolidated article now limits this carve-back to cabotage in a sector other than road transport); the repair exclusion is narrowly defined (specialised technicians, urgent work, only machines supplied by their employer); closed meetings are typically business trips (explanatory report).","evidenceIds":["e8","e9","e10"]}],"exceptions":[{"text":"The assembly exclusion does not apply to construction activities, defined in art. 10 as all construction activities on immovable property (excavation, earthworks, building, assembly of prefabricated elements, fitting, renovation, repair, dismantling, demolition, maintenance, painting and cleaning, sanitation).","evidenceIds":["e2","e7","e11"]}],"timing":[{"text":"The words limiting the cabotage carve-back to sectors other than road transport were inserted by royal decree of 30 July 2022, effective 2 February 2022 per the Justel annotation.","evidenceIds":["e1","e12"]}],"quantities":[{"text":"8 days (assembly); 5 days per calendar month (urgent repairs); 60 days per calendar year and 20 consecutive days per meeting (closed meetings).","evidenceIds":["e2","e4","e6"]}],"limitations":["Research package rq-eb44a0b2f626bc4c2195038b43c335cb. Reading of the archived Justel consolidated royal decree of 20 March 2007 (Limosa), text updated to 10 November 2022; a royal decree executing the Programme Act (I) of 27 December 2006, generally binding. Amendments after 10 November 2022 and the current effective period are not verified.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for ë, é, °, §); quotes were chosen or cut so that they are exact extracted text.","The \"Verslag aan de Koning\" (report to the King) passages are explanatory, describe the original 2007 text and are not binding; where the consolidated article was amended later (e.g. 31 August 2007, 21 December 2018), the article text prevails.","The report describes congresses and meetings with a 5-day limit; the consolidated text (amended by royal decree of 31 August 2007) removed the congress limit and set 60/20 days for meetings. The RSZ exceptions page (package rq-5f9948b1963d960c94cf030a57dd6ba7, administrative instruction, not law) summarises the same list. For Flie: the construction carve-out means foreign installers working on immovable property in Belgium generally still need a Limosa declaration.","Related Programme Act propositions (e.g. lk-13331255-48a8-434a-a8c1-879138db2b42, lk-3c848726-9eb3-4028-9c32-4d22393f8743) cover the underlying duties; this proposition does not repeat them. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-02-02","evidenceIds":["e12"],"note":"Latest start among the parts stated here: the words on cabotage in a sector other than road transport in art. 1, 1°, of the royal decree of 20 March 2007 (royal decree of 30 July 2022, art. 2, Justel marker). That decree was published on 18 August 2022, so the start lies before its publication. The other exclusions stated here apply from 1 April 2007."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-764a947b-a2d4-448a-a4e0-ca8996395773

- inputSha256: `b38a00bb27f440cff4ee7b6452eb1edf480eb65b34f0d5a1a087b392cc2239c8`
- dependencyDigests: `{}`
- passages: limosa-royal-decree-2007-03-20/p-7fb2897352be7e2694df91f9 (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (cited), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (context), limosa-royal-decree-2007-03-20/p-6db3443ed1bdfcc1fd2c2304 (context), limosa-royal-decree-2007-03-20/p-f17a6adfa887a3bc73625a64 (cited), limosa-royal-decree-2007-03-20/p-c774539dfdc38d6fb8efb672 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-764a947b-a2d4-448a-a4e0-ca8996395773","kind":"exception","title":"Limosa royal decree art. 1, 9°: posted employees residing abroad and employed abroad who take part in international sports competitions, and accredited entourage, are excluded from the Limosa chapter for the event's duration and at most 3 months a calendar year","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"n van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :"},{"id":"e2","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-f17a6adfa887a3bc73625a64","quote":"Dit besluit treedt in werking op 1 april 2007."},{"id":"e3","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"De werknemers die in het buitenland verblijven, er tewerkgesteld worden door een in het buitenland gevestigde werkgever en die naar Belgi"},{"id":"e4","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"om aan internationale sportwedstrijden deel te nemen evenals de scheidsrechters, begeleiders, offici"},{"id":"e5","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"le vertegenwoordigers, personeelsleden en alle andere personen geaccrediteerd en/of erkend door internationale of nationale sportfederaties, voorzover hun verblijf in het land, nodig voor deze activiteiten, de duur van de sportproef en hoogstens 3 maanden per kalenderjaar niet overschrijdt;"}],"actor":{"text":"Employees who reside abroad, are employed there by an employer established abroad and come to Belgium to take part in international sports competitions, and referees, companions, official representatives, staff members and all other persons accredited or recognised by international or national sports federations.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Are excluded from the scope of the Limosa chapter (Programme Act (I) of 27 December 2006, Title IV, Chapter 8) while the condition on the stay is met.","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"For the competitors: residing abroad, employed by an employer established abroad, and coming to take part in international sports competitions.","evidenceIds":["e3","e4"]},{"text":"The stay in Belgium needed for these activities does not exceed the duration of the sports event and at most 3 months per calendar year.","evidenceIds":["e5"]}],"timing":[{"text":"Applies since the decree entered into force on 1 April 2007 (art. 12); no later change to this item is shown in the archived consolidation.","evidenceIds":["e2"]}],"quantities":[{"text":"Stay: no longer than the sports event and at most 3 months per calendar year.","evidenceIds":["e5"]}],"limitations":["Split in LR5 from lk-d2e06824-c770-4fa7-b0c5-45f93ca6e68b; passages: p-d4495f87122afadeb081cf88, p-f17a6adfa887a3bc73625a64.","Text read in the archived Justel consolidation of the royal decree of 20 March 2007 (limosa-royal-decree-2007-03-20), text updated to 10 November 2022; amendments after that date and force on 16 December 2026 were not verified against the Belgian Official Gazette. The extraction replaces ë, é, ° and § with U+FFFD, so quotes stop before those characters and some start mid-word.","Scope: art. 1 excludes this category of posted employees from the scope of Chapter 8 of Title IV of the Programme Act (I) of 27 December 2006 (the Limosa chapter, which holds the employer's prior declaration of art. 139 and the user's or client's report of art. 141). The consolidated art. 1 shows no amendment marker on this item; the amendments shown concern 1° (royal decree of 30 July 2022) and 4°-5° (royal decree of 31 August 2007). No exception to this item was found in the same decree; the construction carve-out in art. 1 applies only to 2°.","Report to the King passages are explanatory, describe the original 2007 text and are not binding.","Relevance to Flie: low; this category rarely concerns a construction company, but it completes the list a user or client checks before deciding whether a posted employee needs a Limosa receipt.","Whether the residence and foreign-employer conditions also apply to the entourage (referees, accredited persons) is not explicit in the text; the record states the wording only.","LR5 improvement 2026-12-16: split from the compound record lk-d2e06824-c770-4fa7-b0c5-45f93ca6e68b, which a blind Opus initial review (run-lr5-opus-w12-722d-b, package lp-722d9c328411494ae8c6c6e7) found bundled six independent exclusions with different conditions and limits; this record states art. 1, 9° with its full conditions. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d2e06824-c770-4fa7-b0c5-45f93ca6e68b","evidenceIds":["e3"],"note":"Atomic successor: royal decree of 20 March 2007 art. 1, 9°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-01","evidenceIds":["e2"],"note":"Art. 12 of the royal decree of 20 March 2007. Art. 1, 9° carries no amendment marker in the archived consolidation (updated to 10 November 2022)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-8aebb31d879d55fb1eab2bea (cited by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-daae251f-783b-4133-bd5b-b2253e6ccc8e, lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

```text
ART 6.13.2.1. (vanaf 2022-12-12)
Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°.
```

### flemish-vlarem-ii-1995 p-3dfc7ebd22b1cfd32256f987 (cited by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-daae251f-783b-4133-bd5b-b2253e6ccc8e, lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

```text
ART 6.13.2.2. (vanaf 2022-12-12)
```

### flemish-vlarem-ii-1995 p-e6e80961ced80856567e1114 (cited by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

```text
§ 1. Met behoud van de toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, beantwoorden de transformatoren aan al de volgende voorwaarden:
1° transformatoren die pcb's of pct's bevatten, zoals askareltransformatoren, zijn verboden;
2° de transformatoren zijn beschermd tegen het binnendringen van regenwater of grondwater;
3° de bouwelementen van het lokaal waarin de transformator is geplaatst, voldoen aan al de volgende eisen:
a) de wanden hebben een brandwerendheid van EI 60, behalve de scheidingswanden die aan de buitenlucht grenzen, de vloeren en de plafonds of daken;
b) de binnendeuren en vensters hebben een brandwerendheid van EI1 30 en zijn voorzien van een automatisch sluitingsmechanisme, waarbij ze niet geblokkeerd mogen worden in open stand;
4° de nodige maatregelen zijn getroffen om bodem- en grondwaterverontreiniging te voorkomen. Daarvoor wordt onder de transformator in een vloeistofdichte inkuiping voorzien die bij een lekkage de diëlektrische vloeistof opvangt. Bij een bestaande transformator wordt die inkuiping aangebracht bij een eerste vernieuwing, wijziging, vervanging of verplaatsing van de transformator.
De voorwaarde, vermeld in het eerste lid, 3°, is niet van toepassing op transformatoren die in de openlucht of in gesloten metalen kasten opgesteld zijn.
```

### flemish-vlarem-ii-1995 p-e0ec376cb411efd47c1f27e0 (cited by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

```text
§ 2. De voorwaarde, vermeld in paragraaf 1, eerste lid, 1°, is niet van toepassing op pcb- of pct-bevattende transformatoren die conform artikel 5.2.8.5, § 2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA) verder mogen worden gebruikt. Met behoud van de toepassing van de voorwaarden, vermeld in paragraaf 1, worden voor de voormelde transformatoren die pcb's of pct's bevatten, de volgende voorwaarden nageleefd:
1° de transformatoren worden uitsluitend opgesteld in de openlucht of in een brandvrij lokaal dat daarvoor bestemd is. In dat lokaal worden geen transformatoren opgesteld die geen pcb's of pct's bevatten, tenzij in een brandweerstandbiedende scheiding tussen de verschillende transformatoren met een brandwerendheid EI1 30 is voorzien. Op de buitenwand van de toegangsdeur(en) tot het voormelde lokaal en in dat lokaal zelf wordt met letters van ten minste acht centimeter hoogte duidelijk leesbaar de volgende tekst aangebracht: "Opgelet: pcb-houdende transfo". De voormelde tekst mag worden vervangen door de reglementaire pictogrammen, die ter zake gelden. Het voormelde lokaal wordt verlucht via een verluchtingsrooster met een brandwerendheid van EI60. In de gesloten elektriciteitslokalen mogen alternatieve maatregelen worden getroffen op voorwaarde dat die gelijkwaardige veiligheidswaarborgen bieden;
2° de transformatoren worden regelmatig op lekken gecontroleerd. Eventuele lekken worden onmiddellijk gedicht. De toezichthouder wordt op de hoogte gebracht van elk vastgesteld lek en van de getroffen maatregelen;
3° alle materialen die met pcb's of pct's verontreinigd zijn, met inbegrip van poetsdoeken, werkkledij en dergelijke, worden afgevoerd naar een inrichting voor de verwijdering van gevaarlijke afvalstoffen;
4° het aflaten van olie met pcb's en pct's of het wegnemen van de buitenplaten, de zogenaamde ontkuiping, wordt uitsluitend uitgevoerd door een firma die daarvoor vergund is. Door mogelijke residuele pcb's of pct's mag het hervullen niet gebeuren met gewone (brandbare) olie, maar wel met bijvoorbeeld siliconenolie;
5° met behoud van de toepassing van het voormelde besluit van 17 februari 2012 met betrekking tot pcb's gelden voor de bestaande transformatoren die pcb's bevatten, de volgende voorwaarden:
a) het bijvullen van transformatoren met pcb's is verboden;
b) het onderhoud van transformatoren die pcb's bevatten, mag, totdat ze conform het voormelde besluit van 17 februari 2012 met betrekking tot pcb's gereinigd worden, buiten gebruik worden gesteld of verwijderd worden, uitsluitend worden voortgezet als het doel ervan is ervoor te zorgen dat de pcb's die de apparaten bevatten, voldoen aan de technische normen of specificaties inzake diëlektrische kwaliteit, op voorwaarde dat de transformatoren in goede staat zijn en geen lekken vertonen.
```

### flemish-vlarem-ii-1995 p-915dd7f3d986d40fde72edae (context by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-daae251f-783b-4133-bd5b-b2253e6ccc8e, lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

```text
ART 6.13.1.5. (vanaf 2022-12-12)
Installaties die (technologische) warmte produceren in lokalen waar producten, gekenmerkt door het gevarenpictogram GHS02 conform de CLP-verordening, worden opgeslagen, mogen niet in direct contact staan met de opgeslagen producten en ook geen hogere oppervlaktetemperatuur dan 100 ° C bezitten.
```

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (context by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-daae251f-783b-4133-bd5b-b2253e6ccc8e, lk-dcadd623-d53f-43a0-beb9-f4f6f0121855, lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74, lk-f66d8f76-1ab0-48b8-8957-eb2db43206c9, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (cited by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-daae251f-783b-4133-bd5b-b2253e6ccc8e, lk-dcadd623-d53f-43a0-beb9-f4f6f0121855, lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74, lk-f66d8f76-1ab0-48b8-8957-eb2db43206c9, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995 p-eaa2ce0c302c741a4ec390a1 (cited by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-daae251f-783b-4133-bd5b-b2253e6ccc8e, lk-dcadd623-d53f-43a0-beb9-f4f6f0121855, lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74, lk-f66d8f76-1ab0-48b8-8957-eb2db43206c9, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

```text
ART 6.13.1.2. (vanaf 2022-12-12)
De elektrische installaties en toestellen in de inrichting beantwoorden aan de bepalingen van de codex over het welzijn op het werk en van het Algemeen Reglement op de Elektrische Installaties (AREI).
```

### flemish-vlarem-ii-1995 p-09551c0421e96ed133027ca0 (context by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-daae251f-783b-4133-bd5b-b2253e6ccc8e, lk-dcadd623-d53f-43a0-beb9-f4f6f0121855, lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74, lk-f66d8f76-1ab0-48b8-8957-eb2db43206c9, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

```text
Algemeen
5bis.19.8.4.13.1.
5bis.19.8.4.13.1. (01/10/2019 - ...)
5bis.19.8.4.13.2.
5bis.19.8.4.13.2. (01/10/2019 - ...)
Stookinstallaties gevoed met vloeibare brandstoffen
5bis.19.8.4.13.3.
5bis.19.8.4.13.3. (01/10/2019 - ...)
Stookinstallaties gevoed met gasvormige brandstoffen
5bis.19.8.4.13.4.
5bis.19.8.4.13.4. (01/10/2019 - ...)
Meetverplichtingen
5bis.19.8.4.13.5.
5bis.19.8.4.13.5. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.14. Motoren met inwendige verbranding behorende bij elektrische noodgroep
5bis.19.8.4.14.1.
5bis.19.8.4.14.1. (01/10/2019 - ...)
Gasmotoren
5bis.19.8.4.14.2.
5bis.19.8.4.14.2. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-b91530af477835aa355d543a (cited by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-daae251f-783b-4133-bd5b-b2253e6ccc8e, lk-dcadd623-d53f-43a0-beb9-f4f6f0121855, lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74, lk-f66d8f76-1ab0-48b8-8957-eb2db43206c9, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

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

### flemish-vlarem-ii-1995 p-f4a738f4a0c32c6646e41b2e (context by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-daae251f-783b-4133-bd5b-b2253e6ccc8e, lk-dcadd623-d53f-43a0-beb9-f4f6f0121855, lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74, lk-f66d8f76-1ab0-48b8-8957-eb2db43206c9, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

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

### flemish-vlarem-ii-1995 p-4afabf6a720482c9c46581ce (context by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

```text
ART. 5.62.3.2. (vanaf 2017-02-23)
Uitheemse soorten worden na hun introductie in open aquacultuurvoorzieningen opgevolgd gedurende een periode van minstens twee jaar of de duur van een volledige generatiecyclus als die langer dan twee jaar is, om te beoordelen of de gevolgen juist zijn voorspeld en of er zich aanvullende of afwijkende gevolgen hebben voorgedaan. In het bijzonder wordt de graad van verspreiding of verspreidingsbeperking bestudeerd.
De exploitant bezorgt de resultaten van het opvolgingsprogramma na afloop van de toezichtperiode aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de toezichthouder.
```

### flemish-vlarem-ii-1995 p-9976044fa3d49ebaa757daec (cited by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

```text
ART. 6.1.0.1. (vanaf 2017-02-23)
Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing.
```

### flemish-vlarem-ii-1995 p-5593a0901aff28677fd7f8c0 (context by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

```text
ART. 6.2.2.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-84a03672c99efb4141d08120 (context by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5)

```text
ART 6.13.2.3. (vanaf 2022-12-12)
De vast opgestelde batterijen die geen droge batterijen zijn, zijn ondergebracht in een lokaal dat uitsluitend daarvoor bestemd is, of in een ruimte of kast die uitsluitend daarvoor bestemd is. Het daarvoor bestemde lokaal is gebouwd met bouwmaterialen brandklasse A1 voor de verticale wanden en het plafond en met bouwmaterialen brandklasse A1FL voor de vloer, met een brandwerendheid EI1 30. De deuren tussen het lokaal en de rest van de gebouwen hebben dezelfde brandwerendheid en zijn voorzien van een automatische sluiting.
De vloer van het lokaal, vermeld in het eerste lid, bestaat uit ondoordringbare materialen die inert zijn voor elektrolyten. Hij wordt zo aangelegd dat elke verontreiniging van het grondwater, het oppervlaktewater en de bodem wordt voorkomen.
```

### flemish-vlarema-2012 p-3c9c0ada545d8e0344a64f72 (context by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5)

```text
§ 1. Apparaten en de daarin aanwezige pcb's die overeenkomstig artikel 5.2.8.1, eerste lid, moeten worden geïnventariseerd, worden onmiddellijk buiten gebruik gesteld en vervolgens gereinigd of verwijderd.
De termijn tussen het buiten gebruik stellen van een apparaat en de reiniging van pcb-houdende apparaten of verwijdering ervan mag niet meer dan zes maanden bedragen, behalve als de houder kan aantonen dat de inrichtingen voor reiniging of verwijdering tijdelijk in de onmogelijkheid verkeren om apparaten te accepteren.
```

### flemish-vlarema-2012 p-3ceb006e840b8c29a7e7fe96 (cited by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5)

```text
§ 2. In afwijking van paragraaf 1 mogen de transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, ofwel worden gereinigd overeenkomstig artikel 5.2.8.7, § 2, ofwel uiterlijk op 31 december 2025 worden verwijderd.
```

### flemish-vlarema-2012 p-7c0339db5043f14de81a1a4f (context by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5)

```text
§ 3. Voor apparaten die vrijkomen tijdens het slopen van gebouwen, moet de uitvoerder van de sloopwerken ervoor zorgen dat de apparaten afzonderlijk worden ingezameld en dat ze worden afgevoerd naar een inrichting die overeenkomstig de toepasselijke milieuwetgeving die apparaten mag verwerken.
```

### flemish-vlarema-2012 p-95f3e2616b1a54dab182fd4f (context by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5)

```text
Bij toestellen met minerale olie waarvan redelijkerwijs mag worden aangenomen dat er tijdens de productie of het gebruik van de toestellen een verontreiniging van de minerale olie met pcb's is opgetreden, moet in de volgende situaties het pcb-gehalte in de minerale olie worden gemeten :
1° bij het openen van de toestellen voor onderhouds- of herstellingswerkzaamheden;
2° bij het veranderen van exploitatieadres van de toestellen;
3° bij het veranderen van houder;
4° bij het buiten gebruik stellen van de toestellen.
Als de meting, vermeld in lid 1, aantoont dat de minerale olie van een toestel meer dan 0,005 gewichtsprocenten pcb's bevat, moet het toestel worden beschouwd als een pcb-houdend apparaat.
```

### flemish-vlarema-2012 p-e1df8943e73b0b02e10bede9 (cited by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5)

```text
Transformatoren waarvan de vloeistoffen meer dan 0,05 gewichtsprocenten pcb's bevatten, mogen onder de volgende voorwaarden worden gereinigd :
1° het doel van de reiniging van pcb-houdende apparaten bestaat erin het gehalte aan pcb's te verlagen tot minder dan 0,05 gewichtsprocenten en, zo mogelijk, tot maximaal 0,005 gewichtsprocenten;
2° de vervangende vloeistof, die geen pcb's bevat, houdt duidelijk minder risico's in;
3° de vervanging van de vloeistof brengt de latere verwijdering van de pcb's niet in gevaar.
Transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten 'pcb's bevatten, mogen worden gereinigd onder de voorwaarden, vermeld in lid 1, 2° en 3°, met als einddoel het gehalte aan pcb's te verlagen tot maximaal 0,005 gewichtsprocenten.
```

### flemish-vlarema-2012 p-f07e82666a72812b2b1b324e (context by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5)

```text
§ 1. Pcb's moeten voor eindverwerking worden aangeboden bij een daartoe vergunde inrichting. Ze moeten verwijderd worden volgens handeling D8, D9, D10, D12 of D15, vermeld in artikel 4.2.1.
De toegelaten handeling D12 is in dit kader beperkt tot de veilige, diepe, ondergrondse opslag in rotsformaties en is alleen toegelaten voor apparaten die pcb's bevatten en niet kunnen worden gereinigd.
```

### flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03 p-ba4f2d9f1faee7af035b849a (context by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5)

```text
11.1. | 2° | | | a) | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
11.1. | 2° | | | b) | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | T | | | A
11.1. | 3° | | | a) | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | B | M2 | A
11.1. | 3° | | | b) | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | B | M2 | A
11.1. | Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt.
11.2. | zetten, voorbereidingen en afwerkingen van de grafische industrie zoals het grafisch ontwerpen, het zetten en opmaken, de fotoreprografie, de clicherie, het graveren van platen en stempels, het binden, het afwerken en de veredeling, met inbegrip van labo's voor foto-ontwikkeling: met een geïnstalleerde totale drijfkracht van:
11.2. | 1° | | | a) | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3
11.2. | 1° | | | b) | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
11.2. | 2° | | | a) | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | N | | A
11.2. | 2° | | | b) | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | T | N | | A
11.2. | 3° | | | a) | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | N | | A
11.2. | 3° | | | b) | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | N | | A
11.3. | reproductie en duplicering van audiovisuele communicatie met een geïnstalleerde totale drijfkracht van:
11.3. | 1° | | | a) | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3
11.3. | 1° | | | b) | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
11.3. | 2° | | | a) | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | N
11.3. | 2° | | | b) | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | T | N
11.3. | 3° | | | a) | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | N
11.3. | 3° | | | b) | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | N
12. | Elektriciteit
```

### flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03 p-a4b8537bc20f041fa3930453 (cited by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5)

```text
12.1. | Elektriciteitsproductie niet in rubriek 20.1.5 en 20.1.6 bedoelde inrichtingen voor elektriciteitsproductie uitgezonderd de aspecten die betrekking hebben op de kernbrandstofcyclus: uitzonderingen: - elektriciteitsproductie op basis van zonne-energie is niet ingedeeld - verplaatsbare elektriciteitsproductiegroepen tijdelijk ingezet voor de elektrische voeding van werktuigen, toestellen en installaties gebruikt bij de uitvoering van de eigenlijke bouw-, sloop- of wegeniswerken en verplaatsbare elektrische noodgroepen zijn niet ingedeeld in rubriek 12.1. - noodstroomgroepen met een elektrisch schijnbaar vermogen van minder dan 400 kVA die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn, zijn niet ingedeeld in deze rubriek. De exploitant van die installaties registreert de uren waarin ze in bedrijf zijn opmerking: Voor noodstroomgroepen met minder dan 500 bedrijfsuren per kalenderjaar, moet het elektrisch (schijnbaar) vermogen maar voor 50 % in rekening worden gebracht voor het bepalen van het totaal elektrisch (schijnbaar) vermogen.
12.1.1. | Inrichtingen die wisselspanning opwekken, met een geïnstalleerd totaal elektrisch schijnbaar vermogen van:
| 1° | | | | a) 150 kVA tot en met 800 kVA als de inrichting volledig gelegen is in een industriegebied | | | 3 | | | | O
| | | | | b) 150 kVA tot en met 200 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | | | 3 | | | | O
| 2° | | | | a) meer dan 800 kVA tot en met 10.000 kVA als de inrichting volledig gelegen is in een industriegebied | | | 2 | T | | | A
| 2° | | | | b) Meer dan 200 kVA tot en met 10.000 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | | | 2 | T | | | A
| 3° | | | | meer dan 10.000 kVA | | | 1 | M,T | A | M2 | B
12.1.2. | inrichtingen die gelijkspanning opwekken, met een geïnstalleerd totaal elektrisch vermogen van:
| 1° | a) 150 kW tot en met 800 kW als de inrichting volledig gelegen is in een industriegebied | | | | | | 3 | | | | O
| 1° | b) 150 kW tot en met 200 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | | | | | | 3 | | | | O
| 2° | a) meer dan 800 kW tot en met 10.000 kW als de inrichting volledig gelegen is in een industriegebied | | | | | | 2 | T | | | A
| 2° | b) Meer dan 200 kW tot en met 10.000 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | | | | | | 2 | T | | | A
| 3° | meer dan 10.000 kW | | | | | | 1 | M,T | A | M2 | B
12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2.
12.2. | 1° | | | ...
12.2. | 2° | | | meer dan 1000 kVA | | | | 2 | T
12.3 | | | | ...
12.4. | inrichtingen voor het vervaardigen van elektrische en elektronische toestellen, gedrukte schakelingen, chips, zonnecellen en geleiders met een geïnstalleerde totale drijfkracht van:
12.4. | 1° | | | a) | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3
12.4. | 1° | | | b) | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03 p-c2ca6aae462061f1a3378721 (context by lk-d6a33767-172a-41d9-bf3f-c7dec8e88649, lk-f7701c42-bcaf-4039-b65b-545f0ac328f5)

```text
12.4. | 2° | | | a) | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | | | | A
12.4. | 2° | | | b) | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A
12.4. | 3° | | | a) | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | B | M2 | A
12.4. | 3° | | | b) | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | B | M2 | A
12.5. | | | | | | Shuntreactoren | | 2
12.6 | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
12.6 | 1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | | | | | | | 2
12.6 | 2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | | | | | | | 1 | | B | M2 | O
12.6 | 3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | | | | | | | 1 | M,X | A | M1 | O,S
13. | Farmaceutische stoffen
13.1. | inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen | | | | | | | 1 | M | A | M2 | A
13.2. | inrichtingen voor het conditioneren en het verpakken van farmaceutische stoffen met een geïnstalleerde totale drijfkracht van:
13.2. | 1° | | | a) | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3
13.2. | 1° | | | b) | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
13.2. | 2° | | | a) | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2
13.2. | 2° | | | b) | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2
13.3. | opslagplaatsen voor farmaceutische stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 10 ton | | | | | | | 2 | T
14. | Fotografische producten (lichtgevoelige films, platen papier enzovoort) inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
14. | 1° | | | a) | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | O
14. | 1° | | | b) | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3 | | | | O
```

### flemish-vlarem-ii-1995 p-3f2c53b2bd5e63a355cdf2ec (context by lk-da620e4c-ed14-48f7-97df-49ff3da1c0c4)

```text
§ 1. De verwarming van lokalen waarin springstoffen worden opgeslagen mag niet geschieden met toestellen die een vlam of gloeiend oppervlak vertonen.
```

### flemish-vlarem-ii-1995 p-f7e81a1f32572d4a67eeb4ca (cited by lk-da620e4c-ed14-48f7-97df-49ff3da1c0c4)

```text
§ 2. In de lokalen waarin springstoffen worden opgeslagen, bereid, behandeld of verwerkt is het verboden te roken alsmede werkzaamheden met de open vlam of die vonken kunnen veroorzaken uit te voeren.
```

### flemish-vlarem-ii-1995 p-c1e867213a6a4b2897152894 (context by lk-da620e4c-ed14-48f7-97df-49ff3da1c0c4)

```text
§ 3. Leidingen met ontvlambare gassen van gevarencategorie 1 of ontvlambare vloeistoffen van gevarencategorie 1, 2 of 3 volgens de CLP-verordening zijn in lokalen waarin springstoffen worden opgeslagen, alsmede in de muren, de zoldering en de vloer ervan verboden.
```

### flemish-vlarem-ii-1995 p-0d14201849589d34d5902ecc (context by lk-da620e4c-ed14-48f7-97df-49ff3da1c0c4)

```text
ART. 5.38.0.1. (vanaf )
```

### flemish-vlarem-ii-1995 p-6d955f18dd8a3486c41e54da (cited by lk-da620e4c-ed14-48f7-97df-49ff3da1c0c4)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrich­tin­gen bedoeld in rubriek 38 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-9d5b8db765e4625fdbbf4195 (cited by lk-da620e4c-ed14-48f7-97df-49ff3da1c0c4)

```text
§ 2. De bepalingen van dit hoofdstuk laten onverlet de regle­mentaire bepalin­gen ter uitvoering van de wet van 28 mei 1956 betreffende de ontplof­bare en voor deflag­ra­tie vatbare stoffen en mengsels en de daar­mee gela­den tuigen.
```

### flemish-vlarem-ii-1995 p-c0ebbb91eeef8868e78c4a0b (context by lk-da620e4c-ed14-48f7-97df-49ff3da1c0c4)

```text
ART. 5.40.0.1. (vanaf )
Voor inrichtingen, bedoeld onder ru­briek 40 van de indelings­lijst, worden geen secto­rale voor­schriften bepaald. De alge­mene bepalingen en eventueel toe­passelijke sectorale en bij­zondere voor­waarden zijn onverminderd van toepas­sing.
```

### flemish-vlarem-ii-explosives-amendment-decree-2026-09-11 p-7b7d59c9bc4c308dcc9379fb (context by lk-da620e4c-ed14-48f7-97df-49ff3da1c0c4)

```text
- Er is op 2 juni 2026 bij de Milieu- en Natuurraad van Vlaanderen een aanvraag ingediend voor advies. De Minaraad heeft op 9 juni 2026 laten weten geen advies te verlenen.
- Er is op 2 juni 2026 bij de Sociaal-Economische Raad van Vlaanderen een aanvraag ingediend voor advies. De SERV heeft op 15 juni 2026 laten weten geen advies te verlenen.
- De Raad van State heeft advies 79.799/1/V gegeven op 14 augustus 2026, met toepassing van artikel 84, §1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-vlarem-ii-explosives-amendment-decree-2026-09-11 p-1ae450f7aacb3d9786fd9473 (cited by lk-da620e4c-ed14-48f7-97df-49ff3da1c0c4)

```text
ART 1. (vanaf 2026-11-03)
In bijlage 1 bij het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2024, wordt rubriek 38.1 vervangen door wat volgt:
“
38.1. | inrichtingen voor de bereiding, behandeling of verwerking van springstof, met inbegrip van de inrichtingen voor de terugwinning of vernietiging van explosieve stoffen, met uitzondering van: 1° de werkplaatsen voor het laden van jachtpatronen bij wapensmeden en andere kleinhandelaars; 2° de ruimtes voor het maken en herladen van munitie voor: a) eigen gebruik; b) traditionele of historische schietactiviteiten | 1 | M | A | | | B
".
```

### flemish-vlarem-ii-explosives-amendment-decree-2026-09-11 p-5fed1e84ae23034b34f2798d (cited by lk-da620e4c-ed14-48f7-97df-49ff3da1c0c4)

```text
ART 2. (vanaf 2026-11-03)
Dit besluit treedt in werking op 3 november 2026.
```

### flemish-vlarem-ii-1995 p-13425bd33f9607c34f93a1eb (context by lk-da620e4c-ed14-48f7-97df-49ff3da1c0c4)

```text
ART. 5.32.10.7. (vanaf 2019-10-01)
Specifieke luchtemmissievoorwaarden voor indoorkartings met vaar- of motorvoertuigen met ontploffingsmotoren
Binnen een periode van zes maanden na het verkrijgen van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit worden op initiatief van en op kosten van de exploitant door een erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, metingen van CO uitgevoerd in de racehal. Die metingen worden bij normale werking en in de meest slechte omstandigheden uitgevoerd. Deze metingen worden ter evaluatie voorgelegd aan de gezondheidsinspectie en aan de milieudienst van de gemeente.
Tijdens het racen moet de racehal steeds optimaal geventileerd worden om de schadelijke uitlaatgassen af te voeren. Het gehalte aan koolmonoxide (CO) wordt als indicator beschouwd. De ventilatie, hetzij natuurlijk, hetzij door middel van extractoren of mechanische ventilatie, moet zo efficiënt zijn dat nergens in de racehal een CO-gehalte van 50 ppm overschreden wordt en dat over een glijdende uitmiddelingstijd van 8 uren de concentratie maximaal 25 ppm bedraagt. Zo nodig wordt een pauze voorzien om de hal optimaal te verluchten.
In de racehal wordt een CO-detector met alarm geplaatst op een voor de binnenluchtkwaliteit representatief punt, op afstand van de ventilatie-openingen. De detector geeft een auditief en visueel signaal bij een concentratie van 50 ppm CO in de lucht van de racehal. Bij die concentratie worden onmiddellijk alle activiteiten stilgelegd tot normalisatie van de luchtkwaliteit. De detector wordt jaarlijks door een installateur gekeurd.
```

### flemish-vlarem-ii-1995 p-6b2a4070f280e8cbac16ed84 (cited by lk-da620e4c-ed14-48f7-97df-49ff3da1c0c4)

```text
ART. 5.38.0.3. (vanaf 2019-10-01)
Brandvoorkoming en -bestrijding
```

### flemish-vlarem-ii-explosives-amendment-decree-2026-09-11 p-2c70b77fd2076f40bbceebdf (context by lk-da620e4c-ed14-48f7-97df-49ff3da1c0c4)

```text
ART 3. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-4e2c2e692efa65a0db5cc381 (context by lk-daae251f-783b-4133-bd5b-b2253e6ccc8e, lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74)

```text
ART 6.13.2.4. (vanaf 2022-12-12)
De lokalen waarin de vast opgestelde batterijen en de vaste inrichtingen voor het laden van batterijen zijn ondergebracht, worden bestendig en doeltreffend verlucht conform NBN EN 62485-3.
```

### flemish-vlarem-ii-1995 p-3f0768264cf97e3ae5065c08 (cited by lk-daae251f-783b-4133-bd5b-b2253e6ccc8e, lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74)

```text
ART 6.13.2.5. (vanaf 2022-12-12)
De lokalen waarin de vast opgestelde transformatoren, de vast opgestelde batterijen die geen droge batterijen zijn, en de vaste inrichtingen voor het laden van batterijen zijn ondergebracht, worden alleen verwarmd door toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om elk brand- en ontploffingsgevaar te voorkomen.
In de lokalen, vermeld in het eerste lid, zijn draagbare en mobiele blustoestellen aanwezig naar rato van minimaal 1 bluseenheid per 150 m2, met minstens 2 bluseenheden per constructieniveau. Ten minste de helft van de mobiele blustoestellen heeft een capaciteit van 1 of 1,5 bluseenheid.
Het tweede lid is niet van toepassing op transformatoren in afgesloten elektriciteitscabines die voldoen aan de technische voorschriften voor de aansluiting van een elektriciteitscabine, vermeld in de voorschriften van C2/112 van Synergrid. Een staving met een keuring van een erkend controleorganisme, of met een keuring of document van de distributienetbeheerder waarin beschreven is dat aan de voorschriften van C2/112 voldaan wordt, wordt altijd ter beschikking van de toezichthouder gehouden.
In de lokalen, vermeld in het eerste lid, gelden de volgende verplichtingen:
1° met behoud van de toepassing van het Algemeen Reglement voor de Arbeidsbescherming en de codex over het welzijn op het werk mogen werkzaamheden met gereedschappen die vonken, gensters, een blanke vlam of een hittepunt met een temperatuur van boven de 400 ° C opwekken, alleen uitgevoerd worden met een vuurvergunning. Een vuurvergunning is een voorafgaandelijk geschreven machtiging die de werkgever of zijn aangestelde verleent, waarin alle afspraken en voorwaarden opgenomen zijn om een bepaald werk veilig uit te voeren;
2° het is verboden te roken. Dat rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en in de lokalen aangeplakt;
3° de schoorstenen en lozingskanalen van de opgezogen dampen en nevels zijn opgetrokken uit materialen die ingedeeld zijn in brandklasse A1.
```

### flemish-vlarem-ii-1995 p-1e1c7f43835c4003fa42e83b (context by lk-daae251f-783b-4133-bd5b-b2253e6ccc8e, lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74)

```text
ART 6.13.2.6. (vanaf 2022-12-12)
```

### flemish-vlarem-ii-1995 p-5d416e57c6fb490d3907595e (context by lk-daae251f-783b-4133-bd5b-b2253e6ccc8e, lk-dcadd623-d53f-43a0-beb9-f4f6f0121855, lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74, lk-f66d8f76-1ab0-48b8-8957-eb2db43206c9, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

```text
6.10.2.6. (23/01/2011 - ...)
6.10.2.7.
6.10.2.7. (23/01/2011 - ...)
6.10.2.8.
6.10.2.8. (15/10/2023 - ...)
6.10.2.9.
6.10.2.9. (31/07/2022 - ...)
[Afdeling 6.10.3. Bepalingen over bestaande vast opgestelde zendantennes (ing. BVR 16 december 2011, art.6)]
6.10.3.1.
6.10.3.1. (31/07/2022 - ...)
6.10.3.2.
6.10.3.2. (31/07/2022 - ...)
6.10.3.3.
6.10.3.3. (31/07/2022 - ...)
6.10.3.4.
6.10.3.4. (31/07/2022 - ...)
[HOOFDSTUK 6.11. VERBRANDING IN OPEN LUCHT (ing. BVR 16 mei 2014, art. 525, I: 4 oktober 2014)]
6.11.1.
6.11.1. (05/09/2016 - ...)
[HOOFDSTUK 6.12. BEHEERSING VAN STOFEMISSIES TIJDENS BOUW-, SLOOP- EN INFRASTRUCTUURWERKEN (ing. BVR 18 maart 2016, art. 168, I: 5 september 2016)]
```

### flemish-vlarem-ii-1995 p-12b7ee8841ef85945cd4f3bf (cited by lk-daae251f-783b-4133-bd5b-b2253e6ccc8e, lk-dcadd623-d53f-43a0-beb9-f4f6f0121855, lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74, lk-f66d8f76-1ab0-48b8-8957-eb2db43206c9, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

```text
6.12.1.
6.12.1. (05/09/2016 - ...)
6.12.2.
6.12.2. (05/09/2016 - ...)
6.12.3.
6.12.3. (05/09/2016 - ...)
6.12.4.
6.12.4. (05/09/2016 - ...)
6.12.5.
6.12.5. (... - ...)
6.12.6.
6.12.6. (05/09/2016 - ...)
6.12.7.
6.12.7. (05/09/2016 - ...)
6.12.8.
6.12.8. (05/09/2016 - ...)
[HOOFDSTUK 6.13. NIET-INGEDEELDE ELEKTRISCHE APPARATEN EN NIET-INGEDEELDE INRICHTINGEN VOOR DE OPSLAG VAN ELEKTRICITEIT (verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)]
[Afdeling 6.13.1. Gemeenschappelijke bepalingen (verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)]
6.13.1.1.
6.13.1.1. (12/12/2022 - ...)
```

### flemish-vlarem-ii-1995 p-36ab80914d25af064a88eda1 (context by lk-daae251f-783b-4133-bd5b-b2253e6ccc8e, lk-dcadd623-d53f-43a0-beb9-f4f6f0121855, lk-e1900a81-44fe-4ab1-ab38-34707b0e5a74, lk-f66d8f76-1ab0-48b8-8957-eb2db43206c9, lk-f95631e8-ba65-4817-8479-089fe8b7ff1d, lk-fe5a8477-c0f9-457c-982e-07297d947d85)

```text
6.13.1.2.
6.13.1.2. (12/12/2022 - ...)
6.13.1.3.
6.13.1.3. (12/12/2022 - ...)
6.13.1.4.
6.13.1.4. (12/12/2022 - ...)
6.13.1.5.
6.13.1.5. (12/12/2022 - ...)
[Afdeling 6.13.2. Transformatoren, vast opgestelde batterijen en vaste inrichtingen voor het laden van batterijen (verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)]
6.13.2.1.
6.13.2.1. (12/12/2022 - ...)
6.13.2.2.
6.13.2.2. (12/12/2022 - ...)
6.13.2.3.
6.13.2.3. (12/12/2022 - ...)
6.13.2.4.
6.13.2.4. (12/12/2022 - ...)
6.13.2.5.
6.13.2.5. (12/12/2022 - ...)
6.13.2.6.
```

### flemish-vlarem-ii-1995 p-be11cca0d7a6db65f2079379 (cited by lk-dcadd623-d53f-43a0-beb9-f4f6f0121855, lk-f66d8f76-1ab0-48b8-8957-eb2db43206c9)

```text
ART 6.13.1.3. (vanaf 2022-12-12)
De inrichtingen, vermeld in artikel 6.13.1.1, zijn uitgevoerd volgens een code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-ec718c9d382f09908aa7bc09 (context by lk-f3ff72f5-2668-4048-a284-052abd5399b3)

```text
§ 5. In de in § 1 bedoelde omheinde zone mogen slechts de voertuigen nodig voor de bevoorrading, voor het laden en het lossen van de verplaatsbare recipiënten of voor de onontbeerlijke werken, binnendringen.
```

### flemish-vlarem-ii-1995 p-04e964ed44b76d1633b1ccc7 (cited by lk-f3ff72f5-2668-4048-a284-052abd5399b3)

```text
ART. 5.16.7.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen ingedeeld in sub-rubriek 16.9, c) van de indelingslijst. (ing. B.V.R. 19 januari 1999, art. 148, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-929c3aa338d66ace8bd0ab40 (context by lk-f3ff72f5-2668-4048-a284-052abd5399b3)

```text
ART. 5.19.2.2.1. (vanaf )
De bepalingen van deze subafdeling zijn van toepassing op de houtdrenkingsinstallaties waarbij de behandeling bestaat in het indompelen in vloeistoffen bij atmosferische druk.
```

### flemish-vlarem-ii-1995 p-b52c1d0eb755e94ca0fe4eaa (cited by lk-f3ff72f5-2668-4048-a284-052abd5399b3)

```text
ART. 5.16.7.6. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-09b7e88886e8d64f940ab4ca (cited by lk-f3ff72f5-2668-4048-a284-052abd5399b3)

```text
§ 1. Tijdens het afleveren van aard­gas aan een motorvoertuig is het niet toegelaten dat wordt gerookt of op enigerlei andere wijze open vuur aan­we­zig is. De motor van het motorvoertuig mag niet draaien. Op of nabij de aflevereenheid moeten dien­overeen­komstig veilig­heidstekens duidelijk zichtbaar zijn aangebracht.
```

### flemish-vlarem-ii-1995 p-6a3662d9f978c762686ce1a3 (cited by lk-f3ff72f5-2668-4048-a284-052abd5399b3)

```text
§ 2. Het afleveren van aardgas aan het motorvoertuig (de vulhandeling) is alleen toegelaten mits:
1° het motorvoertuig, de aflevereenheid en de afleverslang zich op één perceel bevinden, en
2° op een plaats die meer dan 3 m van de erfschei­ding van het perceel is verwijderd.
```

### flemish-vlarem-ii-1995 p-ccdfc538ffe9b817b48a7360 (cited by lk-f3ff72f5-2668-4048-a284-052abd5399b3)

```text
§ 3. Het vullen in de buitenlucht is toegelaten op plaat­sen die ten minste 1 m zijn verwijderd van een deur of ventilatieopening in een gevel.
```

### flemish-vlarem-ii-1995 p-77eefe77696e3415a391746d (cited by lk-f3ff72f5-2668-4048-a284-052abd5399b3)

```text
§ 4. Het vullen in omsloten ruimten is toegelaten:
1° in ruimten met een inhoud van meer dan 60 m3;
2° waarbij de afblaasveiligheden zijn voorzien van een afblaasleiding, bedoeld in artikel 5.16.7.7, § 7.
Voor het bepalen van de gevarenzones wordt van een secundaire gevarenbron uitgegaan. Maatgevend voor het lekdebiet is de maximaal mogelijke massastroom door een slang of leiding waardoor, bin­nen de betref­fende ruimte, gecomprimeerd aardgas wordt getrans­porteerd. (ing. B.V.R. 19 januari 1999, art. 148, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-289fc3f6525ee0effccade64 (context by lk-f3ff72f5-2668-4048-a284-052abd5399b3)

```text
§ 1. Een aflevereenheid moet:
1° zijn opgesteld op een gefundeerd oppervlak voor het vermijden van te hoge spanningen in leidingen en aansluitingen;
2° toegankelijk zijn voor onderhoud en bediening.
```

### flemish-vlarem-ii-1995 p-a5871cf41dfad3b6c1bf5680 (cited by lk-f3ff72f5-2668-4048-a284-052abd5399b3)

```text
§ 2. Opstelling van een aflevereenheid in de buitenlucht is toegelaten op plaatsen die ten minste 1 m zijn verwijderd van een deur of ventilatieopening in een gevel.
```

### flemish-vlarem-ii-1995 p-205a410c77135ea5d386b92a (context by lk-f3ff72f5-2668-4048-a284-052abd5399b3)

```text
§ 3. Opstelling van een aflevereenheid in een omsloten ruimte is toegelaten, mits de afblaasveiligheden van een afblaas-leiding, bedoeld in artikel 5.16.7.7, § 7, zijn voorzien.
Voor het bepalen van de gevarenzones wordt van een secundaire gevarenbron uitgegaan. Maatgevend voor het lekdebiet is de maximaal mogelijke massastroom door een slang of leiding waardoor, binnen de betreffende ruimte, gecomprimeerd aardgas wordt getransporteerd.
Wanneer het toestel of het afleverpunt aan het motorvoertuig zich in een besloten ruimte bevindt, dan wordt deze ruimte afdoende geventileerd en voorzien van een geschikte gasdetectie. In geval van detectie van gas, wordt de volledige installatie spanningsloos geplaatst, het vullen gestopt en treedt het waarschuwingssysteem in werking. De gasdetectie wordt onderhouden volgens de voorschriften van de fabrikant.
```

### flemish-vlarem-ii-1995 p-4cc4bdfb46b7c2354d38a9d6 (context by lk-f3ff72f5-2668-4048-a284-052abd5399b3)

```text
ART. 5.16.7.7. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-536b04431922e01fef894d12 (context by lk-f3ff72f5-2668-4048-a284-052abd5399b3)

```text
§ 6. De referentietemperatuur moet op een dusdanige plaats worden gemeten, dat geen grote temperatuurverschillen kunnen optreden tussen de plaats waar de referentietemperatuur wordt gemeten en de plaats van het aangesloten motorvoertuig.
Aan de hand van de referentietemperatuur wordt de afleverdruk aan het motorvoertuig bepaald, zo dat de druk in het brandstofreservoir van het motorvoertuig bij een temperatuur van 15 °C gelijk is aan 20 MPa (200 bar). De referentietem-peratuur wordt meestal bij de aflevereenheid gemeten. Indien het motorvoertuig gedurende het vullen op een zeer koude plaats staat en de aflevereenheid niet, ontstaat er een groot temperatuurverschil tussen beide plaatsen. Het aardgas wordt dan gevuld in een koude tank (en warm gemeten). Indien het motorvoertuig wordt verwarmd (zon) kan de druk in de tank hoog oplopen en de maximale waarde worden overschreden. (ing. B.V.R. 19 januari 1999, art. 148, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-d04daaec437af1f662d82aa6 (context by lk-f3ff72f5-2668-4048-a284-052abd5399b3)

```text
ART. 5.16.7.4. (vanaf 2019-10-01)
Het watergehalte van het aardgas gele­verd aan het motorvoertuig mag niet hoger zijn dan 30 mg/Nm3. Indien hieraan niet wordt voldaan, moet een geschikte gasdroger zijn toegepast. De droger mag het odorant niet noemens­waardig uit het aardgas verwij­de­ren.
```

### flemish-vlarem-ii-1995 p-e9a8ffb50203d7a14dee1ef4 (cited by lk-f3ff72f5-2668-4048-a284-052abd5399b3)

```text
ART. 5.16.7.5. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-5ad147a377f2db4c0ea67b11 (context by lk-f64d21e3-c05c-452a-a406-279fc0d93d6c)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995 p-f289fe1ffb5ee0adb958e3b1 (cited by lk-f64d21e3-c05c-452a-a406-279fc0d93d6c)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995 p-af0b0f3ae797ef9bb50013eb (context by lk-f64d21e3-c05c-452a-a406-279fc0d93d6c)

```text
§ 1. Het aanwenden van chloorfluorkoolstoffen en halonen in of voorhanden houden ervan ten behoeve van koelinstallaties en warmtepompen is verboden. Dit verbod geldt niet voor chloorfluorkoolstoffen aanwezig in hermetisch gesloten koelsystemen met een geïnstalleerde drijf­kracht van 500W of minder.
```

### flemish-vlarem-ii-1995 p-e42692225315c930593290ce (cited by lk-f64d21e3-c05c-452a-a406-279fc0d93d6c)

```text
§ 1bis. De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de desbetreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-5e16bd475214ec7e16606597 (context by lk-f64d21e3-c05c-452a-a406-279fc0d93d6c)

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

### eu-fgas-certification-implementing-regulation-2024-2215 p-fde56b28a1cff9f1f50d0f17 (context by lk-f64d21e3-c05c-452a-a406-279fc0d93d6c)

```text
Artikel 10
Bestaande certificaten, opfriscursussen of evaluatieprocessen
De lidstaten zorgen ervoor dat de in artikel 10, lid 9, van Verordening (EU) 2024/573 voorgeschreven opfriscursussen of evaluatieprocedures de in bijlage I bij deze verordening vermelde praktische vaardigheden en theoretische kennis van de gecertificeerde natuurlijke personen aantonen. Daartoe zien zij erop toe dat:
a) | houders van certificaten van categorie I en categorie II overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor respectievelijk certificaat A1 en certificaat A2, zoals bedoeld in artikel 3, lid 2, punten a) en b), van deze verordening en zoals vermeld in bijlage I bij deze verordening;
b) | houders van certificaten van categorie III overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor certificaat D, zoals bedoeld in artikel 3, lid 2, punt e), van deze verordening en zoals vermeld in bijlage I bij deze verordening;
c) | houders van certificaten van categorie IV overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor certificaat E, zoals bedoeld in artikel 3, lid 2, punt f), van deze verordening en zoals vermeld in bijlage I bij deze verordening.
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-5d04eb0b383c6b31cff47666 (cited by lk-f64d21e3-c05c-452a-a406-279fc0d93d6c)

```text
Artikel 11
Uitvoeringsverordening (EU) 2015/2067 wordt ingetrokken.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening en worden gelezen volgens de concordantietabel in bijlage II.
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-d4321230bb365cd07d0fc5d8 (context by lk-f64d21e3-c05c-452a-a406-279fc0d93d6c; excerpt; retrieve the complete passage with source.passages)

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

### eu-fgas-certification-implementing-regulation-2024-2215 p-be2384705f42b14d2152c68e (context by lk-f64d21e3-c05c-452a-a406-279fc0d93d6c)

```text
Artikel 2 | Artikel 2
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-45f54d5a7b59c6f3ec13ccfa (cited by lk-f64d21e3-c05c-452a-a406-279fc0d93d6c)

```text
Artikel 3 | Artikel 3
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-a481ae1342531a65d2da317f (context by lk-f64d21e3-c05c-452a-a406-279fc0d93d6c)

```text
Artikel 4 | Artikel 4
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-c88c0c78b9ffa72441812fcf (context by lk-f64d21e3-c05c-452a-a406-279fc0d93d6c)

```text
Artikel 2
Toepassingsgebied
1. Deze verordening is van toepassing op natuurlijke personen die de volgende activiteiten uitvoeren:
a) | controles op lekken van de in artikel 1 vermelde apparatuur die de in bijlage I en deel 1 van bijlage II bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen bevat;
b) | de installatie van de in artikel 1 vermelde apparatuur die de in bijlage I en deel 1 van bijlage II bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen of de alternatieve stoffen ammoniak (NH3), kooldioxide (CO2) of koolwaterstoffen bevat;
c) | de reparatie, het onderhoud of de service en de buitengebruikstelling van de in artikel 1 vermelde apparatuur die de in bijlage I en deel 1 van bijlage II bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen of de alternatieve stoffen ammoniak (NH3), kooldioxide (CO2) of koolwaterstoffen bevat;
d) | de terugwinning van gefluoreerde broeikasgassen uit koelcircuits van stationaire koel- en klimaatregelingsapparatuur, warmtepompen en koeleenheden van koelwagens en koelaanhangwagens.
2. Daarnaast is deze verordening van toepassing op rechtspersonen die namens derden de installatie, de reparatie, het onderhoud, de service of de buitengebruikstelling verrichten van de in artikel 1 vermelde apparatuur die de in bijlage I en deel 1 van bijlage II bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen en de alternatieve stoffen ammoniak (NH3), kooldioxide (CO2) of koolwaterstoffen bevat;
3. Deze verordening is niet van toepassing op de fabricage van de in artikel 1 bedoelde apparatuur op de vestigingen van de fabrikant.
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-05f1d5c0bc796a1f9906f534 (cited by lk-f64d21e3-c05c-452a-a406-279fc0d93d6c)

```text
Artikel 3
Certificaten voor natuurlijke personen
1. Natuurlijke personen die de in artikel 2, lid 1, bedoelde activiteiten uitoefenen, moeten houder zijn van een certificaat van het in lid 2 van dit artikel bedoelde type. De lidstaten kunnen de afgifte toestaan van afzonderlijke typen certificaten of van een certificaat dat verschillende typen certificaten dekt, waarbij de onder het certificaat vallende activiteiten worden vermeld.
2. Uit de volgende typen certificaten blijkt dat de houder voldoet aan de eisen om de in artikel 2, lid 1, bedoelde activiteiten te ondernemen:
a) | certificaat A1, waaruit blijkt dat houders alle in artikel 2, lid 1, bedoelde activiteiten met betrekking tot gefluoreerde broeikasgassen en koolwaterstoffen mogen uitvoeren;
b) | certificaat A2, waaruit blijkt dat houders alle in artikel 2, lid 1, bedoelde activiteiten met betrekking tot gefluoreerde broeikasgassen en koolwaterstoffen mogen uitvoeren die beperkt zijn tot apparatuur die een vulling van minder dan 3 kg bevat, of die, indien het om hermetisch afgesloten systemen gaat die als zodanig zijn gelabeld, een vulling van minder dan 6 kg bevat;
c) | certificaat B, waaruit blijkt dat houders alle in artikel 2, lid 1, bedoelde activiteiten met betrekking tot kooldioxide (CO2) mogen uitvoeren;
d) | certificaat C, waaruit blijkt dat houders alle in artikel 2, lid 1, bedoelde activiteiten met betrekking tot ammoniak (NH3) mogen uitvoeren;
e) | certificaat D, waaruit blijkt dat houders de in artikel 2, lid 1, punt d), bepaalde activiteit mogen uitvoeren in verband met apparatuur die minder dan 3 kg gefluoreerde broeikasgassen bevat, of die, indien het om hermetisch afgesloten systemen gaat die als zodanig zijn gelabeld, minder dan 6 kg gefluoreerde broeikasgassen bevat;
f) | certificaat E, waaruit blijkt dat houders de in artikel 2, lid 1, punt a), bepaalde activiteit mogen uitvoeren, mits hierbij het koelcircuit dat de in bijlage I en deel 1 van bijlage II bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen bevat, niet wordt geopend.
3. Lid 1 is niet van toepassing op natuurlijke personen die:
a) | systeem- of apparatuuronderdelen hardsolderen, zachtsolderen of lassen in de context van een van de in artikel 2, lid 1, bedoelde activiteiten en houder zijn van de krachtens de nationale wetgeving vereiste kwalificatie voor het verrichten van dergelijke activiteiten, mits zij onder toezicht staan van een persoon die houder is van een certificaat betreffende de activiteit in kwestie die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de activiteit;
b) | gefluoreerde broeikasgassen terugwinnen uit onder Richtlijn 2012/19/EU van het Europees Parlement en de Raad (3) vallende apparatuur die minder dan 3 kg gefluoreerde broeikasgassen en minder dan 5 ton CO2-equivalent bevat, in ruimten waarvoor een vergunning is afgegeven in overeenstemming met artikel 9, leden 1 en 2, van die richtlijn, mits zij in dienst zijn van het bedrijf dat houder is van de vergunning en een opleidingscursus hebben voltooid over de minimumvaardigheden en -kennis die overeenkomen met certificaat D als vastgesteld in bijlage I bij deze verordening, gestaafd met een door de vergunninghouder afgegeven bevoegdheidsattest.
4. Natuurlijke personen die een van de in artikel 2, lid 1, bedoelde activiteiten verrichten, zijn niet onderworpen aan de in lid 1 van dat artikel bedoelde vereiste, mits zij aan de volgende voorwaarden voldoen:
a) | zij zijn ingeschreven voor een opleidingscursus voor het behalen van een certificaat voor de betrokken activiteit, en
b) | zij voeren de activiteit uit onder toezicht van een persoon die houder is van een certificaat voor die activiteit die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de activiteit.
De in de eerste alinea vastgestelde afwijking is van toepassing voor de duur van de perioden waarin de door artikel 2, lid 1, bedoelde activiteiten worden uitgevoerd, voor een totale duur van ten hoogste 24 maanden.
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-49e856619f4aeff8f9e64d93 (context by lk-f64d21e3-c05c-452a-a406-279fc0d93d6c)

```text
Artikel 4
Certificering van natuurlijke personen
1. Een certificeringsinstantie als bedoeld in artikel 7 geeft een in artikel 3, lid 2, bedoeld certificaat af aan natuurlijke personen die zijn geslaagd voor een theoretisch en praktisch examen dat door een evalueringsinstantie als bedoeld in artikel 8 is georganiseerd en betrekking heeft op de in bijlage I voor het betrokken certificaat vastgestelde minimumvaardigheden en -kennis.
2. Het certificaat bevat ten minste het volgende:
a) | de naam van de certificeringsinstantie, de volledige naam van de houder, een certificaatnummer en de eventuele vervaldatum;
b) | het type certificaat voor natuurlijke personen als bedoeld in artikel 3, lid 2, met vermelding van de activiteiten die de houder op grond daarvan mag uitvoeren en van het soort betrokken apparatuur;
c) | de afgiftedatum en de handtekening van de afgever.
3. De lidstaten kunnen certificeringsinstanties toestaan om aanvragers vrij te stellen van de verplichting om te slagen voor het in lid 1 bedoelde examen wanneer zij over eerder verworven kwalificaties, vaardigheden en kennis beschikken die gelijkwaardig zijn aan de in bijlage I vermelde kwalificaties, vaardigheden en kennis, of om aanvragers alleen te verplichten een aanvullend examen af te leggen wanneer de eerder verworven kwalificaties, vaardigheden en kennis van de aanvrager gedeeltelijk overeenstemmen met de in bijlage I vermelde kwalificaties, vaardigheden en kennis.
```

### flemish-vlarem-ii-1995 p-fbe9584ff3924bf4dd5e585c (context by lk-f66d8f76-1ab0-48b8-8957-eb2db43206c9)

```text
ART 6.13.1.4. (vanaf 2022-12-12)
De inrichtingen, vermeld in artikel 6.13.1.1, voldoen aan de bepalingen van afdeling 4.5.5.
```

### flemish-vlarem-ii-1995 p-3354a2dfe06f314e9676a50d (context by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
ART. 5.6.1.3.3. (vanaf 2025-01-01)
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit conform bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd
```

### flemish-vlarem-ii-1995 p-ab2bf27b160356dc1da3af6d (cited by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
ART. 5.6.1.3.4. (vanaf 2025-01-01)
Vóór het plaatsen van de vaste houder wordt gecontroleerd of de houder en de funderingen beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° de brandbestrijdingsmiddelen;
6° in voorkomend geval, de inkuiping;
7° in voorkomend geval, de vloeistofdichte piste;
8° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
9° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Voormelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag van brandbare vloeistoffen, bestemd voor de verwarming van gebouwen, van een erkende stookolietechnicus.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
```

### flemish-vlarem-ii-1995 p-f44e99f616855a43b4e4b5c4 (context by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
ART. 5.6.1.3.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-0a95d3cce81cec2c4b4dc4a5 (context by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
5.6.1.2.2.
5.6.1.2.2. (01/01/2025 - ...)
5.6.1.2.3.
5.6.1.2.3. (01/06/2015 - ...)
5.6.1.2.4.
5.6.1.2.4. (01/01/2025 - ...)
5.6.1.2.5.
5.6.1.2.5. (01/01/2025 - ...)
5.6.1.2.6.
5.6.1.2.6. (01/01/2025 - ...)
5.6.1.2.7.
5.6.1.2.7. (01/01/2025 - ...)
5.6.1.2.8.
5.6.1.2.8. (01/01/2025 - ...)
5.6.1.2.9.
5.6.1.2.9. (01/01/2025 - ...)
5.6.1.2.10.
5.6.1.2.10. (01/01/2025 - ...)
5.6.1.2.11.
5.6.1.2.11. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-d170a26c2397de0ee00c57f9 (cited by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
5.6.1.2.12.
5.6.1.2.12. (01/01/2025 - ...)
5.6.1.2.13.
5.6.1.2.13. (01/01/2025 - ...)
[Subafdeling 5.6.1.3. Opslag van brandbare vloeistoffen in bovengrondse houders (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
5.6.1.3.1.
5.6.1.3.1. (01/01/2025 - ...)
5.6.1.3.2.
5.6.1.3.2. (01/06/2015 - ...)
5.6.1.3.3.
5.6.1.3.3. (01/01/2025 - ...)
5.6.1.3.4.
5.6.1.3.4. (01/01/2025 - ...)
5.6.1.3.5.
5.6.1.3.5. (01/01/2025 - ...)
5.6.1.3.6.
5.6.1.3.6. (01/06/2015 - ...)
5.6.1.3.7.
5.6.1.3.7. (01/06/2015 - ...)
5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-cf76d19a3fef321c6c4375d7 (context by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
5.6.1.3.8. (23/02/2017 - ...)
5.6.1.3.9.
5.6.1.3.9. (01/06/2015 - ...)
5.6.1.3.10.
5.6.1.3.10. (01/06/2015 - ...)
5.6.1.3.11.
5.6.1.3.11. (01/01/2025 - ...)
5.6.1.3.12.
5.6.1.3.12. (01/06/2015 - ...)
5.6.1.3.13.
5.6.1.3.13. (01/06/2015 - ...)
5.6.1.3.14.
5.6.1.3.14. (01/01/2025 - ...)
5.6.1.3.15.
5.6.1.3.15. (01/01/2025 - ...)
5.6.1.3.16.
5.6.1.3.16. (01/01/2025 - ...)
5.6.1.3.17.
5.6.1.3.17. (01/10/2019 - ...)
5.6.1.3.18.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (context by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-ccc2a32aaa60b4b0a82f8207 (context by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de milieuvergunning, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:
1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan wordt aan paragraaf 3;
2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-8a8d08413bff1aae8efb638f (cited by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-030301d4f9e9ab5b88e93c49 (context by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
§6. In afwijking van paragraaf 4, voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (context by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (cited by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-0f953bc9c6a25f629f47bff2 (context by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn, zoals vermeld in artikel 5.6.1.3.17, §1, tweede lid.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-a75eb364186f783cfa3ba105 (context by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
ART 71. (vanaf 2024-12-31)
In artikel 90 van het besluit van de Vlaamse Regering van 24 juni 2022 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, het besluit van de Vlaamse Regering van 19 juli 2013 tot regeling van de informatie-, preventie-, inperkings- en herstelplicht inzake milieuschade, het verzoek om maatregelen en de beroepsprocedure, het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, het besluit van de Vlaamse Regering van 3 mei 2019 tot wijziging van diverse besluiten inzake leefmilieu en landbouw wordt het jaartal “2025” vervangen door het jaartal “2027”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9277940993c007a797e02c9a (cited by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

```text
ART 72. (vanaf 2025-01-01)
Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9c6e9421f3b3d5a7d74a6f7e (context by lk-fd64338c-878e-4a9a-a2e6-a2670088ae2d)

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

### fps-asbestos-faq p-90de5414319118468b365f02 (context by lk-2c12b9ae-0464-4b59-bd08-49ec45af3685)

```text
Indien beschikbaar kunnen identificaties, opgesteld in uitvoering van gewestelijke milieuregelgeving, worden gebruikt.
Men kan ook nagaan of er een post-interventie-dossier bouw ter beschikking is en of hier informatie m.b.t. asbest in terug te vinden is (Koninklijk Besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, artikelen 34 t.e.m. 36 (en 36bis).
Men kan aannemen dat een aantal particulieren die (nog) niet over een asbestinventaris beschikken het dak vooraf laten analyseren (bij een erkend asbestlaboratorium) om zekerheid te krijgen over de aard van het materiaal, gezien de hogere kost van asbestverwijdering.
ndien er geen twijfel is:
omdat het overduidelijk om een asbesthoudende toepassing gaat, dan wordt het als asbesthoudend verwijderd;
omdat het gebouw dateert van na 2001 en geen asbest bevat, dan zijn er geen asbestmaatregelen nodig.
In geval van twijfel dan dienen de betrokken toepassingen geïnventariseerd worden door een expert inventariseerder. De aannemer kan voor deze identificatie zelf een beroep doen op een erkend laboratorium voor de analyse van asbest in materialen (opgenomen in definitie expert-inventariseerder).
Grotere of complexere renovaties/afbraakwerken waarbij meerdere structuren of uiteenlopende materialen worden beroerd .
Indien beschikbaar kunnen identificaties, opgesteld in uitvoering van gewestelijke milieuregelgeving, worden gebruikt.
Indien niet, moet voorafgaand aan de werken een erkend asbestinventariseerder aangesteld worden om de delen van het gebouw waar interventies zullen gebeuren te inventariseren.
Vallen ook monsternemers (als deeltaak van de asbestinventariseerders) onder de bepalingen van de eenvoudige handelingen en de desbetreffende maatregelen?
Neen. Een monstername in het kader van een asbestinventaris heeft uitsluitend tot doel vast te stellen of het betrokken materiaal al dan niet asbest bevat. Het betreft een diagnostische handeling waarbij slechts zeer beperkte hoeveelheden materiaal worden verwijderd. Dit vormt geen verwijderingsactiviteit in de zin van hoofdstuk X van titel 3 van boek VI van de codex. De algemene bepalingen van deze titel zijn wél van toepassing op werkzaamheden die dergelijke monsternames omvatten.
Verbodsbepalingen
Mag mos verwijderd worden van daken met asbestcementen golfplaten of leien?
Veel asbesthoudende daken op basis van asbestcement golfplaten of leien hebben hun levensduur van 30 tot 50 jaar reeds bereikt of overschreden en zijn verweerd onder invloed van de weersomstandigheden. Door uitloging van de cementmatrix door de weerselementen kunnen asbestvezels losraken of uit de matrix worden verwijderd. Zelfs het gebruik van water met een gewone tuinslang bij het reinigen kan leiden tot het vrijstellen van zeer kleine druppeltjes van de spuitnevel die asbestvezels bevatten en dit kan ook leiden tot contaminatie van oppervlakken in de omgeving met asbestvezels.
Asbestcementdaken zijn vaak begroeid met mos en korstmossen. Mos- en korstmosgroei kan ook de vezelvrijgave beperken. Door laboratoriumanalyses worden regelmatig vezels in mos aangetroffen. Het verwijderen van mos kan juist vezels losmaken en verspreiden. Om de mogelijke blootstelling aan asbestvezels te beperken dient verwijderen van het mos vermeden te worden. De beste oplossing is om asbestcementdaken te verwijderen en zeker niet te reinigingen en opnieuw in te kapselen door het aanbrengen van een coating. Immers, bij het beheer van asbesthoudende materialen dient prioriteit gegeven te worden aan verwijdering, zoals bepaald in artikel VI.3-11 van de codex.
Moet een dak van asbestcement (golfplaten/leien) dat niet zichtbaar beschadigd is verwijderd worden?
Dergelijk dak moet niet onmiddellijk verwijderd worden. Echter, veel asbestcementen daken (golfplaten of leien) hebben hun levensduur van 30 tot 50 jaar reeds bereikt of overschreden en zijn verweerd onder invloed van de weersomstandigheden. Door uitloging van de cementmatrix door de weerselementen kunnen asbestvezels losraken of uit de matrix worden verwijderd.
Dit dak moet in de asbestinventaris vermeld worden, en er moet een jaarlijkse visuele inspectie plaatsvinden van de toestand van het dak. De werknemers moeten op de hoogte zijn van de aanwezigheid van asbest en weten dat bepaalde manipulaties blootstelling aan asbest kunnen veroorzaken en preventiemaatregelen vereisen.
In het beheersplan moeten maatregelen worden vermeld die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbest en het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden. Hierbij wordt prioriteit toegekend aan de verwijdering van asbesthoudend materiaal.
```

### fps-asbestos-faq p-2a17b2c439684ba793cd5277 (cited by lk-2c12b9ae-0464-4b59-bd08-49ec45af3685)

```text
Melding
Moet de jaarlijkse melding voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten in het kader van Art. VI.3-27, § 3 gebeuren t.o.v. alle regionale directies waar mogelijke activiteiten plaatsvinden?
Neen.
Het volstaat om de jaarmelding te richten aan één regionale directie van Toezicht op het Welzijn op het Werk, namelijk die waar de sociale zetel van uw onderneming gevestigd is.
Metingen
Wie kan de blootstelling aan asbest meten? Kan ik een meting aanvragen en over de resultaten ervan geïnformeerd worden?
De werkgever is verantwoordelijk voor de meting van de blootstelling aan asbest. Hij doet daarvoor een beroep op een erkend laboratorium. Vanaf 21 december 2029 zal dit een erkend en geaccrediteerd laboratorium moeten zijn.
Werknemers krijgen inzage in de resultaten van de verrichte metingen en krijgen uitleg over de betekenis ervan.
Wanneer u zich afvraagt of er metingen moeten gebeuren, kan u zich in eerste instantie via uw hiërarchische lijn informeren.
Indien dat geen bevredigend resultaat oplevert, kan u zich wenden tot het Comité voor preventie en bescherming op het werk van uw bedrijf (of, indien dat er niet is, de vakbondsafvaardiging), of tot de diensten voor Preventie en Bescherming op het werk, die allen betrokken zijn bij het risicobeheersingssysteem in uw bedrijf en u steeds over de resultaten van de risicoanalyse kunnen inlichten.
In het geval u na contact met bovengenoemde instanties nog twijfels hebt, kan u met uw vragen steeds terecht bij de regionale directie van het Toezicht op het Welzijn op het Werk die bevoegd is voor uw werkgever.
Is het toegestaan om voor luchtmetingen op asbestvezels de monsternemingen te laten uitvoeren door de Externe Preventiedienst, indien de analyse van de monsters gebeurt door een erkend laboratorium?
Neen, titel 3 betreffende asbest van boek VI van de codex (art. VI.3-2, 7°) zegt duidelijk dat de meting bestaat uit de monsterneming, de analyse, en de berekening van het resultaat.
Wanneer een meting door een erkend laboratorium vereist is wil dat dus zeggen dat datzelfde labo de monsterneming moet uitvoeren.
Asbestverwijdering: Eenvoudige handelingen
Hoe kan ik opgenomen worden in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen?
Via het formulier ‘Melding m.b.t. de opname in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen (DOCX, 105.54 KB)’. Vul dit formulier in en stuur het naar het adres dat op het formulier vermeld staat.
Moet een onderneming die op de lijst voor eenvoudige handelingen wil komen ook over een kwaliteitsborgingssysteem beschikken?
Een dergelijke onderneming moet niet over een formeel kwaliteitssysteem beschikken; de naleving van het referentieel in bijlage VI.4-2 garandeert een bepaalde kwaliteitsgarantie.
Verwijderen van hechtgebonden asbest binnenshuis (asbestcement) vastgehecht d.m.v. schroeven: mag dat volgens de techniek van de eenvoudige handelingen gebeuren?
```

### fps-asbestos-faq p-b8eb4932f08e16edabcc571c (context by lk-2c12b9ae-0464-4b59-bd08-49ec45af3685)

```text
De techniek van de eenvoudige handelingen mag onder meer worden toegepast bij de verwijdering van hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand (bijlage VI.3-2, A, 1° van de codex) en als kan voldaan worden aan de andere voorwaarden voor het gebruik van deze techniek.
Specifiek voor schroeven kan dat enkel als het over harde platen gaat en de schroeven eenvoudig kunnen losgedraaid worden zonder vezels in de omgeving te verspreiden. Bij verroeste schroeven en schroeven die blokkeren kan dit zeker niet. Enkel als men in de risicoanalyse kan aantonen dat deze techniek minder risico’s voor de werknemers meebrengt, kan dit toegepast worden.
Waarom werd de bepaling van “< 0,01 vezel/cm³ in de omgevingslucht” weggelaten voor eenvoudige handelingen?
Wegens de toenemende verwering van de bestaande asbestcementen toepassingen die inmiddels minimaal bijna 30 jaar oud zijn, zal de omgevingsconcentratie van minder dan 0,01 vezel/cm³ in een aantal gevallen niet meer gehaald kunnen worden. Dit neemt niet weg dat het nog altijd verplicht is om alle mogelijke middelen in te zetten om de vrijstelling van asbeststof, dus asbestvezels, zo laag als technisch mogelijk te houden.
Asbestverwijdering: De couveusezak-methode
Wat verstaat men onder "open lucht", betekent dit bijvoorbeeld werken uit te voeren zonder dak boven de werkplaats? Is een afdak waaronder zich een leiding bevindt, "open lucht"? Is een gebouw waar de gevel is verwijderd, "open lucht"?
Voor het verwijderen van isolatie rond leidingen die losgebonden asbest bevat, kan de couveusezak-methode worden toegepast in de open lucht (dus: in buitenlucht, onder de blote hemel) voor zover de gebruiksvoorwaarden, zoals vermeld in artikel VI.3-55 van de codex, worden vervuld. De bedoeling is dat de buitenlucht vrij spel heeft op de plaats van de verwijdering zodat er geen ophoping van vezels kan ontstaan bij incidenten met asbestzakken.
In gesloten ruimten mag de couveusezak-methode enkel worden toegepast indien dezelfde gebruiksvoorwaarden worden vervuld en indien uit de risicoanalyse volgt dat de toepassing van deze methode betere garanties biedt voor het welzijn van de werknemers dan de techniek van de hermetisch afgesloten zone.
De hermetisch afgesloten zone
Is het noodzakelijk dat de mensen na 2 uur uit de zone komen (heel de procedure moeten volgen), of kan er in zone een rustpauze worden ingelast en hoelang is deze dan?
Ja: geen enkele werknemer mag langer dan 2 uur ononderbroken in een hermetisch afgesloten zone werken. Men begint te werken binnen de zone vanaf het moment dat men de individuele beschermingsmiddelen draagt.
Onder bepaalde voorwaarden zijn echter uitzonderingen mogelijk. De preventieadviseur-arbeidsarts moet hiervoor dan wel een gunstig advies geven.
Soms wordt er als argument aangehaald dat het in de winter oncomfortabel is voor de werknemers om elke 2 uur een douche te nemen. Daarom willen wij er de aandacht op vestigen dat de douches aan bepaalde comfortregels moeten voldoen (b.v. de temperatuur van de douchecabine 22°C en de temperatuur van het water 36 tot 38°C).
Daarnaast moet er in dit verband altijd een procedure bestaan voor situaties van overmatige warmte of koude.
Kan er uitzonderlijk afgeweken worden van het plaatsen van een materiaalsas en mag het asbestafval bijgevolg in de hermetische zone bewaard worden tot na de vrijgave (visuele inspectie en vrijgavemetingen)?
Er moet, zoals de wetgeving het voorziet, altijd een afzonderlijke materiaalsas voorzien worden indien de techniek van de hermetische zone wordt toegepast (Bijlage VI.3-4 Punt 1.A,5°).
De inspecteurs van TWW kunnen in zeer specifieke gevallen geen gevolg verbinden aan het ontbreken van een materiaalsas, indien het aangetoond kan worden dat het om technische redenen niet mogelijk is om een materiaalsas te plaatsen en wanneer dit uitvoerig geargumenteerd is in het werkplan.
Wanneer in uitzonderlijke situaties het personeelssas toch dienst moet doen als materiaalsas, zal dat ook moeten blijken in de verslagen van de luchtmetingen. Opdat de metingen tijdens de werken representatief zouden zijn, dienen de handelingen waarbij het asbestafval en materiaal via het personeelssas naar binnen of naar buiten wordt gedragen inbegrepen te zijn in de periode waarin de metingen tijdens de werken vallen. Hiervoor zullen concrete afspraken moeten gemaakt worden tussen het erkende labo en de asbestverwijderaar.
In het werkplan moet ook beschreven staan op welke manier de “personeelsstroom” en de “materiaal/afvalstroom” tijdens de werken (strikt) gescheiden wordt.
Het asbestafval mag nooit in de hermetische zone gestapeld blijven op het moment van de visuele inspectie en van de vrijgavemeting.
```

### wellbeing-at-work-code-2017 p-bbd4b7ddd4c0b657838be53b (context by lk-2c12b9ae-0464-4b59-bd08-49ec45af3685)

```text
Art. VI.3-16. De betrokken werknemers en het Comit� worden om advies gevraagd over de risicoanalyse, die hen onder geschreven vorm wordt voorgelegd.
In geval het toegelaten werkzaamheden, bedoeld in artikel VI.3-13, tweede lid, op vaste werkplaatsen betreft, wordt het Comit� voorafgaandelijk om advies gevraagd.
De betwistingen en geschillen omtrent de analyse of haar herziening worden beslecht door de met het toezicht belaste ambtenaar.
HOOFDSTUK VI. - Metingen
```

### wellbeing-at-work-code-2017 p-4e4f01eb526b1ad531c43eb0 (cited by lk-2c12b9ae-0464-4b59-bd08-49ec45af3685)

```text
Art. VI.3-17.Afhankelijk van de resultaten van de risicoanalyse laat de werkgever, om de naleving van de grenswaarde te waarborgen, de concentratie aan asbestvezels in de lucht op de arbeidsplaats meten.
[1 Deze metingen worden vooraf gepland en regelmatig uitgevoerd tijdens elke specifieke operationele fase.]1
----------
(1)<KB 2025-12-19/29, art. 12, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-2e65a4932c593fd34a3007b8 (cited by lk-2c12b9ae-0464-4b59-bd08-49ec45af3685)

```text
Art. VI.3-18.De metingen worden uitgevoerd door laboratoria die, in toepassing van de bepalingen van boek II, titel 6, erkend zijn voor de bepaling van de asbestvezelconcentratie in de lucht overeenkomstig de in artikel VI.3-19 vermelde methode.
[2 Deze laboratoria zijn tevens voor de methode bedoeld in het eerste lid, geaccrediteerd overeenkomstig de norm NBN EN ISO/IEC 17025, en dit uiterlijk op 20 december 2029.]2
[1 Het laboratorium stelt voorafgaand aan de werken een monsternemingsstrategie op. Deze strategie bepaalt het minimum aantal te nemen monsters en de bemonsteringsvoorwaarden. Ze wordt opgesteld overeenkomstig de bepalingen in hoofdstuk 5.2 van de norm NBN EN 689: 2018+AC: 2019.]1
----------
(1)<KB 2023-02-12/02, art. 6, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 13, 033; Inwerkingtreding : 22-12-2025>
Art. VI_3-18.TOEKOMSTIG_RECHT.
De metingen worden uitgevoerd door laboratoria die, in toepassing van de bepalingen van boek II, titel 6, erkend zijn voor de bepaling van de asbestvezelconcentratie in de lucht overeenkomstig de in artikel VI.3-19 vermelde methode.
[2 Deze laboratoria zijn tevens voor de methode bedoeld in het eerste lid, geaccrediteerd overeenkomstig de norm NBN EN ISO/IEC 17025 [3 ...]3.]2
[1 Het laboratorium stelt voorafgaand aan de werken een monsternemingsstrategie op. Deze strategie bepaalt het minimum aantal te nemen monsters en de bemonsteringsvoorwaarden. Ze wordt opgesteld overeenkomstig de bepalingen in hoofdstuk 5.2 van de norm NBN EN 689: 2018+AC: 2019.]1
----------
(1)<KB 2023-02-12/02, art. 6, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 13, 033; Inwerkingtreding : 22-12-2025>
(3)<KB 2025-12-19/29, art. 60, 033; Inwerkingtreding : 21-12-2029>
```

### wellbeing-at-work-code-2017 p-dcb1b02ce6ba6a63f1aae238 (context by lk-2c12b9ae-0464-4b59-bd08-49ec45af3685)

```text
Art. VI.3-20.De monsterneming is representatief voor de persoonlijke blootstelling van de werknemer aan asbest.
De duur van de monsterneming wordt zo gekozen dat, hetzij door meting hetzij door tijdgewogen berekening, de representatieve blootstelling voor een achturige referentieperiode (��n [1 ploegdienst]1) kan worden vastgesteld.
----------
(1)<KB 2025-12-19/29, art. 15, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-012f9d43f04e767404ed1d39 (cited by lk-2c12b9ae-0464-4b59-bd08-49ec45af3685)

```text
Art. VI.3-21. De metingen worden uitgevoerd na advies van het Comit�.
```

### wellbeing-at-work-code-2017 p-ba56342723e1e6853ef9fcd6 (cited by lk-2c12b9ae-0464-4b59-bd08-49ec45af3685)

```text
Art. VI.3-22.[1 Het Comit� wordt volledig ge�nformeerd over de monsternemingsstrategie, de monsternemingen, de analyses en de resultaten.]1
De werknemers en het Comit� krijgen inzage in de resultaten van de metingen van het asbestgehalte in de lucht en krijgen uitleg over de betekenis van deze resultaten.
----------
(1)<KB 2023-02-12/02, art. 7, 021; Inwerkingtreding : 09-03-2023>
```

### wellbeing-at-work-code-2017 p-b009bea09946cc889b51204b (context by lk-2c12b9ae-0464-4b59-bd08-49ec45af3685)

```text
Art. VI.3-23. De werkgever treft eveneens passende maatregelen opdat, indien de resultaten de grenswaarde overschrijden, de betrokken werknemers en het Comit� hiervan onmiddellijk op de hoogte worden gesteld alsook van de oorzaak van de overschrijding en de getroffen maatregelen.
```

### wellbeing-at-work-code-2017 p-02b0afdd69b184871f300396 (context by lk-2c12b9ae-0464-4b59-bd08-49ec45af3685)

```text
Art. VI.3-19.[1 De meting van het asbestgehalte in de lucht op de arbeidsplaats wordt verricht volgens de norm NBN ISO 14966:2021 of een andere alternatieve methode die gelijkwaardige of nauwkeurigere resultaten oplevert.
De gebruikte debieten en de monsternemingsduur zijn afhankelijk van monsternemingsstrategie. De monsternemingsduur bedraagt minstens 4 uur en is eveneens voldoende om een bepaalbaarheidsgrens van 1000 vezels/m3 te garanderen.
Wanneer een monsternemingsduur van 4 uur niet mogelijk is wegens de beperkte duur van de werkzaamheden is een kortere monsternemingsduur toegestaan, op voorwaarde dat een verhoogd monsternemingsdebiet wordt gebruikt.
In afwijking van het eerste lid mag de meting van het asbestgehalte in de lucht op de arbeidsplaats tot en met 20 december 2027 worden verricht volgens de norm NBN T96-102* "Werkplaatsatmosferen - Bepaling van de asbestvezelconcentratie - Membraanfiltermethode met optische fasecontrastmicroscopie" of elke andere methode die gelijkwaardige resultaten oplevert.]1
----------
(1)<KB 2025-12-19/29, art. 14, 033; Inwerkingtreding : 22-12-2025>
Art. VI_3-19.TOEKOMSTIG_RECHT.
[1 De meting van het asbestgehalte in de lucht op de arbeidsplaats wordt verricht volgens de norm NBN ISO 14966:2021 of een andere alternatieve methode die gelijkwaardige of nauwkeurigere resultaten oplevert.
De gebruikte debieten en de monsternemingsduur zijn afhankelijk van monsternemingsstrategie. De monsternemingsduur bedraagt minstens 4 uur en is eveneens voldoende om een bepaalbaarheidsgrens van 1000 vezels/m3 te garanderen.
Wanneer een monsternemingsduur van 4 uur niet mogelijk is wegens de beperkte duur van de werkzaamheden is een kortere monsternemingsduur toegestaan, op voorwaarde dat een verhoogd monsternemingsdebiet wordt gebruikt.
[2 ...]2]1
----------
(1)<KB 2025-12-19/29, art. 14, 033; Inwerkingtreding : 22-12-2025>
(2)<KB 2025-12-19/29, art. 61, 033; Inwerkingtreding : 21-12-2027>
```

### limosa-client-report-before-you-start p-647e04b421a1dc825535fc20 (context by lk-5549988b-fb42-4db1-8934-4b460a0652b0)

```text
Voordat u begint
```

### limosa-client-report-before-you-start p-8eb8be606bb02e9eebcf1fe3 (cited by lk-5549988b-fb42-4db1-8934-4b460a0652b0)

```text
Welke gegevens moet u melden?
Voordat u een melding doet, moet u over een aantal gegevens beschikken.
```

### limosa-client-report-before-you-start p-429902f1101aef36b0951e76 (context by lk-5549988b-fb42-4db1-8934-4b460a0652b0)

```text
Basisgegevens
```

### limosa-client-report-before-you-start p-347ccf638706552584916014 (context by lk-5549988b-fb42-4db1-8934-4b460a0652b0)

```text
Voor werknemers en zelfstandigen
De plaats in België waar de arbeidsprestaties geleverd worden (tot 20 plaatsen van tewerkstelling in één melding)
De identificatiegegevens van de Belgische klant (tot 10 Belgische klanten in één melding)
De voorziene begin- en einddatum: maximum 24 maand per melding
De identificatiegegevens van de werknemer (tot 10 werknemers in één melding)
Het werkrooster
```

### limosa-client-report-before-you-start p-3ed7be3a3860dcebda7d59bb (cited by lk-5549988b-fb42-4db1-8934-4b460a0652b0)

```text
Bijkomende gegevens voor een werknemer
Voor een werknemer worden bijkomende gegevens gevraagd:
De identificatiegegevens van de werkgever
De identificatie- en contactgegevens van de verbindingspersoon (naam, voornamen, geboortedatum, fysieke en elektronische adressen, telefoonnummer en de hoedanigheid waarin deze verbindingspersoon optreedt).
Het gaat om een persoon bevoegd voor de verbinding met de Belgische autoriteiten en die, wanneer nodig, documenten kan doorsturen en meldingen ontvangen. Als er al een Limosa-melding gedaan is voor deze werkgever, herneemt het systeem de gegevens van de laatst gemelde verbindingspersoon. U kunt die aanvaarden of wijzigen. Meer informatie vindt u op de pagina Verbindingspersoon.
In geval van uitzendarbeid, het erkenningsnummer van het buitenlands uitzendkantoor.
Het is de juridische werkgever die gemeld moet worden. Dat is dus het uitzendkantoor dat met de uitzendkracht een arbeidsovereenkomst voor uitzendarbeid heeft afgesloten.
Om personeel te kunnen detacheren in België moet een buitenlands uitzendkantoor een erkenning hebben van de Belgische regio (Brussel Nieuw venster, Vlaanderen Nieuw venster, Wallonië Nieuw venster) waarin de prestaties uitgevoerd worden.
De aard van de diensten (lijst met sectoren: bouw – vleesverwerking – agrarische sector-schoonmaak – security – ICT – financiële instellingen en verzekeringen – productie en distributie van elektriciteit, gas en water – gezondheidszorg en maatsch. diensten – accommodatie en catering – private huishoudens – metaalwerken – elektrische installatie- en montagewerken – petrochemische nijverheid – transport en distributie – hout- en meubelnijverheid – handel in andere consumptiegoederen – andere)
Voor activiteiten in de bouwsector (PC nr. 124) wordt gevraagd of de werkgever een premie betaalt die vergelijkbaar is met de geldende premie ‘getrouwheidszegels’ in België.
Een gelijkaardige regeling aan de getrouwheidszegels houdt in dat de werkgever, in toepassing van de regelingen van kracht in zijn land, verplicht is om bovenop het normale loon een premie te betalen ( eindejaarspremie, kerstpremie of 13e maand). Gewoonlijk gaat het om een premie die jaarlijks wordt toegekend en waarvan het bedrag ongeveer overeenstemt met een maandwedde. Niet bedoeld zijn vergoedingen met betrekking tot de jaarlijkse vakantie van de werknemer en detacheringsvergoedingen.
```

### limosa-client-report-before-you-start p-b8805efb7e7169e85287137f (context by lk-5549988b-fb42-4db1-8934-4b460a0652b0)

```text
Limosa
```

### pc124-cao-2019-02-14-stamps p-09f29ea23ef097b3738792f7 (context by lk-5549988b-fb42-4db1-8934-4b460a0652b0)

```text
Artikel 2. Artikel 1, § 2 van de voormelde cao van Article 2. L'article 1er, §2 de la CCT précitée du 12
12 september 2013 wordt vervangen door de septembre 2013, est remplacés par les
volgende bepalingen: dispositions suivantes:
U§ 2. In overeenstemming met artikel 5 van de wet "§ 2. Conformément à l'article 5 de la loi du
van 5 maart 2002 tot omzetting van de richtlijn 5 mars 2002 transposant la directive 96/71/CE du
96/71/EG van het Europees Parlement en de Raad Parlement européen et du Conseil du
van 16 december 1996 betreffende de 16 décembre 1996 concernant le détachement de
terbeschikkingstelling van werknemers met het oog travailleurs effectué dans le cadre d'une prestation
op het verrichten van diensten, en tot invoering van de services et instaurant un régime simplifié pour
een vereenvoudigd stelsel betreffende het la tenue de documents sociaux par les entreprises
bijhouden van sociale documenten door qui détachent des travailleurs en Belgique, les
ondernemingen die in België werknemers ter timbres fidélité et les timbres intempéries visés par
beschikking stellen, maken de getrouwheidszegels la présente convention appartiennent aux
en weerverletzegels bedoeld bij deze overeen- conditions de travail et de salaire que doit
komst deel uit van de arbeids- en loonvoorwaarden respecter un employeur étranger qui occupe des
na te leven door een buitenlandse werkgever die in travailleurs étrangers en Belgique et dont l'activité
België gedetacheerde werknemers tewerkstelt en relève de la compétence de la Commission
wiens activiteit onder de bevoegdheid van het paritaire de la Construction.
Paritair Comité voor het Bouwbedrijf ressorteert.
Zegels buitenlandse werkgever -- CAO - 14.02.2019 - CCT - Timbres employeur étranger - 1
```

### pc124-cao-2019-02-14-stamps p-66e26472dc0a3b144dce0a0c (cited by lk-5549988b-fb42-4db1-8934-4b460a0652b0)

```text
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
valorisatie van de getrouwheidszegels zijn evenwel l'émission et la valorisation des timbres fidélité ne
niet van toepassing op de buitenlandse werkgever s'appliquent toutefois pas à l'employeur étranger
gevestigd in één van de Lidstaten van de établi dans l'un des États membres de l'Union
Europese Unie, en op de arbeiders die zij tijdelijk in européenne et aux ouvriers qu'il occupe
België tewerkstellen, wanneer deze arbeiders, voor temporairement en Belgique, lorsque ces ouvriers
de periode van tewerkstelling in België, reeds bénéficient déjà, pour la période de leur
voordelen genieten, die vergelijkbaar zijn met de occupation, d'avantages comparables aux timbres
getrouwheidszegels. fidélité.
Een vergelijkbare regeling aan de Un régime comparable aux timbres fidélité
getrouwheidszegels houdt in dat de werkgever, in implique que l'employeur est tenu, en application
toepassing van de regelingen van kracht in zijn des régimes en vigueur dans son pays, de payer
land, verplicht is om bovenop het normale loon een en plus du salaire normal, une prime (prime de fin
Ir-
premie te betalen (eindejaarspremie, kerstpremie d'année"ou 13e mois). En général, il s'agit d'une
of 13e maand). Gewoonlijk gaat het om een premie prime qui est octroyée chaque année et dont le
die jaarlijks wordt toegekend en waarvan het montant correspond environ à un mois de salaire.
bedrag ongeveer overeenstemt met een Les indemnités relatives aux vacances annuelles
maandwedde. Niet bedoeld zijn vergoedingen met des travailleurs et les indemnités de détachement
```

### pc124-cao-2019-02-14-stamps p-7e97273d9b6875796b1c1dc1 (context by lk-5549988b-fb42-4db1-8934-4b460a0652b0)

```text
betrekking tot de jaarlijkse vakantie van de ne sont pas visées.
werknemer en detacheringsvergoedingen. II pC.IMC de Noé.C=
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
valorisatie van de weerverletzegels zijn niet van l'émission et la valorisation des timbres
toepassing op buitenlandse werkgevers en op de intempéries ne s'appliquent pas aux employeurs
arbeiders die zij tijdelijk in België tewerkstellen. De étrangers et aux ouvriers qu'ils occupent
buitenlandse werkgever blijft wel gehouden de temporairement en Belgique. L'employeur étranqer
algemene Belgische wettelijke bepalingen die de reste tenu de respecter les dispositions légales
toekenning van een volledig gewaarborgd dagloon générales belges qui assurent l'octroi d'un salaire
garanderen bij onderbreking van de arbeidsdag journalier garanti de manière complète en cas
wegens weerverlet.'te 't..e."'\')(2.C \-c:cel'l .
II d'interruption d'une journée de travail suite à des
intempéries."
```

### fps-employment-posting-sheet-pc124-nl p-6b480baeb94ecf68134fd9d4 (context by lk-5549988b-fb42-4db1-8934-4b460a0652b0)

```text
Artikel 1. § 1. Deze overeenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij
een onderneming bedoeld in het 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt.
In overeenstemming met de bepaling van artikel 12 van de wet van 24 juli 1987 betreffende de
tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van
gebruikers, is deze overeenkomst eveneens van toepassing op de uitzendkrachten tewerkgesteld bij
een onderneming bedoeld in het 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt.
Deze CAO is niet van toepassing op de tewerkstellingen van personen met een arbeidsovereenkomst
voor studenten, bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### fps-employment-posting-sheet-pc124-nl p-fc57121916cdee3dbf00e5cc (cited by lk-5549988b-fb42-4db1-8934-4b460a0652b0)

```text
§ 2. In overeenstemming met artikel 5 van de wet van 5 maart 2002 tot omzetting van een richtlijn
96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de
terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering
van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door
ondernemingen die in België werknemers ter beschikking stellen, maken de getrouwheidszegels en
weerverletzegels bedoeld bij deze overeenkomst deel uit van de arbeids- en loonvoorwaarden na te
leven door een buitenlandse werkgever die in België gedetacheerde werknemers tewerkstelt en wiens
activiteit onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de
valorisatie van de getrouwheidszegels zijn evenwel niet van toepassing op de buitenlandse werkgever
gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België
tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen
genieten, die vergelijkbaar zijn met de getrouwheidszegels.
Een vergelijkbare regeling aan de getrouwheidszegels houdt in dat de werkgever, in toepassing van de
regelingen van kracht in zijn land, verplicht is om bovenop het normale loon een premie te betalen
(eindejaarspremie, kerstpremie of 13de maand). Gewoonlijk gaat het om een premie die jaarlijks wordt
toegekend en waarvan het bedrag ongeveer overeenstemt met een maandwedde. Niet bedoeld zijn
vergoedingen met betrekking tot de jaarlijkse vakantie van de werknemer en
detacheringsvergoedingen.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de
```

### fps-employment-posting-sheet-pc124-nl p-dac9151ab803ba706c288eb7 (context by lk-5549988b-fb42-4db1-8934-4b460a0652b0)

```text
valorisatie van de weerverletzegels zijn niet van toepassing op buitenlandse werkgevers en op de
arbeiders die zij tijdelijk in België tewerkstellen.
```

### limosa-royal-decree-2007-03-20 p-b0ee9b76d7ce79af5da1b7fa (cited by lk-5549988b-fb42-4db1-8934-4b460a0652b0, lk-334d47ca-8d4b-4470-9c86-048071a41a6a)

```text
b.6) Finale opslag;
b.7) Verpakken en etiketteren van het eindproduct;
b.8) Opslag(gekoeld) en distributie(logistiek).
c) Wat het slachten van hoefdieren, gevogelte en konijnen betreft:
c.1) Ontvangst levende dieren, slachtingsaangifte, lossen en ante mortem-keuring;
c.2) Primaire opslag, wassen en ontsmetting van veewagens en kisten;
c.3) Slachtproces (onreine deel);
c.4) Afwerking van het slachtproces (reine deel);
c.5) Enkel bij gevogelte of konijnen, verpakken en etiketteren van het eindproduct;
c.6) Opslag (gekoeld) en distributie (logistiek);
De activiteiten zoals in 2° vermeld onder a) tot en met c) worden niet beoogd indien deze activiteiten worden uitgevoerd in een inrichting die een erkenning 1.1.3 (Slachting op landbouwbedrijven) moet verkrijgen, zoals voorzien in bijlage 2 van het koninklijk besluit van 16 januari 2006 tot vaststelling van de nadere regels van de erkenningen, toelatingen en voorafgaande registraties afgeleverd door het Federaal Agentschap voor de veiligheid van de voedselketen.
3° schoonmaakactiviteiten: de werken of diensten vermeld in artikel 1, § 1, vijfde lid van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid.]1
----------
(1)<KB 2018-12-21/16, art. 2, 007; Inwerkingtreding : 01-01-2019>
```

### limosa-royal-decree-2007-03-20 p-15e0a93c2735a945a8df770a (cited by lk-5549988b-fb42-4db1-8934-4b460a0652b0, lk-334d47ca-8d4b-4470-9c86-048071a41a6a)

```text
Art. 4.§ 1. [3 Voor de gedetacheerde werknemers bevat de melding bedoeld in artikel 140 van voornoemde wet van 27 december 2006 de volgende categorieën gegevens :
1° Identificatiegegevens van de werknemer, waaronder het nationaal identificatienummer in het land van oorsprong, indien dit bestaat. Indien de werknemer beschikt over een identificatienummer van het Rijksregister of het nummer van de Kruispuntbank bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, volstaat dit nummer;
2° De identificatiegegevens betreffende de werkgever en zijn lasthebber indien deze laatste de melding van detachering doet. In het geval dat de werkgever en zijn lasthebber reeds beschikken over een ondernemingsnummer of een identificatienummer bij de sociale zekerheid, ingeval het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van een onderneming in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, tot modernisering van het handelsregister, tot oprichting van erkende ondernemingsloketten en houdende diverse bepalingen, volstaat dit nummer;
3° De identificatiegegevens van de Belgische gebruiker. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voornoemde wet van 16 januari 2003, volstaat dit nummer;
4° De voorziene begin- en einddatum van de detachering in België;
5° De aard van de diensten verricht in het kader van de detachering in België;
6° Ingeval van uitzendarbeid, het erkenningsnummer van het buitenlands uitzendbureau, wanneer deze erkenning voorgeschreven is;
7° Wanneer de arbeid betrekking heeft op ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf nr. 124, de vermelding of de arbeider, voor de periode van de tewerkstelling in België, in toepassing van de regelingen waaraan zijn werkgever in het land van vestiging is onderworpen, al dan niet voordelen geniet die vergelijkbaar zijn met de voordelen bedoeld bij de collectieve arbeidsovereenkomst van 12 september 2013 gesloten in het Paritair Comité voor het bouwbedrijf, geregistreerd onder het nummer 11735/CO/124 en algemeen verbindend verklaard bij koninklijk besluit van 28 april 2014;
8° De plaats waar, in België, de arbeidsprestaties worden geleverd;
9° Het werkrooster;
10° De identificatiegegevens en de contactgegevens van de verbindingspersoon [4 bedoeld in artikel 7/2, § 1, eerste lid,]4 van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, waaronder :
- zijn naam, voornamen en geboortedatum. In het geval dat de verbindingspersoon beschikt over een Belgisch identificatienummer bij de sociale zekerheid, volstaat dit nummer;
- de hoedanigheid waarin deze verbindingspersoon optreedt;
- zijn fysieke en elektronische adressen alsook een telefoonnummer waarop hij kan worden gecontacteerd.]3
§ 2. [1 Voor de gedetacheerde zelfstandigen bevat de melding bedoeld in artikel 154 van voornoemde programmawet van 27 december 2006 de volgende gegevens :
1° Identificatiegegevens van de zelfstandige, waaronder zijn nationaal identificatienummer of btw-nummer in het land van oorsprong, indien dit bestaat. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voornoemde wet van 16 januari 2003, volstaat dit nummer;
2° Identificatiegegevens betreffende de Belgische gebruiker. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer;
3° De voorziene begin- en einddatum van de detachering in België;
4° De plaats waar in België de arbeidsprestaties worden geleverd;
5° De vermelding of de zelfstandige in het kader van de detachering al dan niet activiteiten verricht in de bouwsector.]1
```

### limosa-royal-decree-2007-03-20 p-21961193017d453e27abae81 (cited by lk-5549988b-fb42-4db1-8934-4b460a0652b0, lk-334d47ca-8d4b-4470-9c86-048071a41a6a)

```text
§ 3. [2 ....]2.
§ 4. [2 ....]2.
----------
(1)<KB 2013-03-19/01, art. 1, 003; Inwerkingtreding : 01-07-2013>
(2)<KB 2013-12-20/13, art. 2, 004; Inwerkingtreding : 01-07-2013>
(3)<KB 2017-09-14/03, art. 1, 006; Inwerkingtreding : 01-10-2017>
(4)<KB 2022-10-02/01, art. 5, 009; Inwerkingtreding : 10-11-2022>
```

### limosa-royal-decree-2007-03-20 p-b43b63788e420f6c6a4a32e6 (cited by lk-5549988b-fb42-4db1-8934-4b460a0652b0, lk-334d47ca-8d4b-4470-9c86-048071a41a6a)

```text
Art. 5.[1 Voor gedetacheerde werknemers of gedetacheerde zelfstandigen die regelmatig werkzaamheden uitoefenen op het grondgebied van België en één of meerdere andere landen kan de melding zoals voorzien in artikel 4 gedaan worden voor een periode van maximaal 12 maanden en kan deze telkens na afloop van deze periode verlengd worden voor een volgende periode van maximaal 12 maanden.
De bepalingen van dit artikel gelden evenwel niet voor activiteiten in de bouwsector of in de sector van de uitzendarbeid.
In de zin van dit besluit wordt verstaan onder regelmatig werkzaamheden uitoefenen op het grondgebied van België en één of meerdere andere landen : een activiteit die structureel in verschillende landen wordt uitgeoefend waarvan een substantieel deel in België, waardoor de betrokken persoon frequent korte periodes in België voor beroepsredenen aanwezig is.]1
----------
(1)<KB 2013-03-19/01, art. 2, 003; Inwerkingtreding : 01-07-2013>
```

### programme-act-2006-12-27 p-fbb20b225562a202705bfb59 (context by lk-5549988b-fb42-4db1-8934-4b460a0652b0, lk-334d47ca-8d4b-4470-9c86-048071a41a6a)

```text
Art. 138.Dit hoofdstuk is van toepassing op :
- de gedetacheerde werknemers en op hun werkgevers;
- [1 ...]1
- de gedetacheerde zelfstandigen;
- [1 ...]1
De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde werknemers en hun werkgevers [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
De Koning kan ook, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde zelfstandigen [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
----------
(1)<W 2013-11-11/03, art. 3, 017; Inwerkingtreding : 01-07-2013>
Afdeling 2. - De voorafgaande melding voor gedetacheerde werknemers.
Onderafdeling 1. - De voorafgaande melding.
```

### programme-act-2006-12-27 p-aeeef0ced697c0a0d1007aa8 (cited by lk-5549988b-fb42-4db1-8934-4b460a0652b0)

```text
Art. 139.Voorafgaandelijk aan de tewerkstelling van een werknemer gedetacheerd op het Belgische grondgebied moet zijn werkgever of een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen, opgemaakt overeenkomstig artikel 140, volgens de modaliteiten bepaald door de Koning.
[1 ...]1
Wanneer de werkgever of een aangestelde of zijn lasthebber [1 ...]1 in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan de Rijksdienst voor Sociale Zekerheid volgens de modaliteiten bepaald door deze Rijksdienst.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid. Indien de melding is gedaan per fax of per brief, levert de Rijksdienst voor Sociale Zekerheid een ontvangstmelding af per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel gemelde duur, moet de aangever, voorafgaand aan het einde van de gemelde duur, een nieuwe melding doen.
----------
(1)<W 2013-11-11/03, art. 4, 017; Inwerkingtreding : 01-07-2013>
```

### programme-act-2006-12-27 p-551e07b5f5dfff13ca796013 (context by lk-5549988b-fb42-4db1-8934-4b460a0652b0)

```text
Art. 140. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 139 moeten worden opgenomen.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen van de eindgebruikers of opdrachtgevers.
```

### limosa-royal-decree-2007-03-20 p-7fb2897352be7e2694df91f9 (context by lk-012e47c6-9be7-45fc-bcbc-938479d488f8, lk-334d47ca-8d4b-4470-9c86-048071a41a6a, lk-64f26606-534d-467d-889d-16e7930340c6, lk-764a947b-a2d4-448a-a4e0-ca8996395773)

```text
Tekst
```

### limosa-royal-decree-2007-03-20 p-d4495f87122afadeb081cf88 (cited by lk-012e47c6-9be7-45fc-bcbc-938479d488f8, lk-293d35e4-72e3-423f-ad1d-48a9e376bc96, lk-334d47ca-8d4b-4470-9c86-048071a41a6a, lk-64f26606-534d-467d-889d-16e7930340c6, lk-764a947b-a2d4-448a-a4e0-ca8996395773)

```text
Artikel 1.De volgende categorieën van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° De werknemers tewerkgesteld in de sector van het internationaal vervoer van personen of goederen, tenzij deze werknemers cabotageactiviteiten op het Belgisch grondgebied verrichten [1 in een andere sector dan het wegvervoer]1;
2° De werknemers die naar België worden gedetacheerd voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
3° De werknemers die als gespecialiseerde technici tewerkgesteld worden door een in het buitenland gevestigde werkgever en naar België komen om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hun werkgever geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits hun verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
4° De werknemers die naar België komen voor het bijwonen van wetenschappelijke congressen (...); <KB 2007-08-31/34, art. 1, 1°, 002; Inwerkingtreding : 01-04-2007>
5° De werknemers die naar België komen voor het bijwonen van vergaderingen in beperkte kring, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 1, 2°, 002; Inwerkingtreding : 01-04-2007>
6° De werknemers die door een overheidsdienst worden tewerkgesteld;
7° De werknemers die tewerkgesteld worden door een internationale instelling van publiek recht in België gevestigd en waarvan het statuut geregeld wordt door een in werking getreden verdrag;
8° De leden van een diplomatieke of consulaire zending;
9° De werknemers die in het buitenland verblijven, er tewerkgesteld worden door een in het buitenland gevestigde werkgever en die naar België komen om aan internationale sportwedstrijden deel te nemen evenals de scheidsrechters, begeleiders, officiële vertegenwoordigers, personeelsleden en alle andere personen geaccrediteerd en/of erkend door internationale of nationale sportfederaties, voorzover hun verblijf in het land, nodig voor deze activiteiten, de duur van de sportproef en hoogstens 3 maanden per kalenderjaar niet overschrijdt;
10° De artiesten met internationale faam evenals de begeleiders waarvan de aanwezigheid vereist is voor het schouwspel op voorwaarde dat hun verblijf in België, nodig voor deze activiteiten, niet meer dan 21 dagen per kwartaal bedraagt;
11° De vorsers en de leden van een wetenschappelijk team die in het buitenland verblijven en door een universiteit of een wetenschappelijke instelling gevestigd in het buitenland worden tewerkgesteld, die in België aan een wetenschappelijk programma in een onthaaluniversiteit of een wetenschappelijke instelling deelnemen, op voorwaarde dat hun verblijf, nodig voor deze activiteiten, niet meer dan 3 maanden per kalenderjaar bedraagt.
----------
(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>
```

### limosa-royal-decree-2007-03-20 p-023be845464bc5a72615278a (cited by lk-012e47c6-9be7-45fc-bcbc-938479d488f8, lk-293d35e4-72e3-423f-ad1d-48a9e376bc96, lk-334d47ca-8d4b-4470-9c86-048071a41a6a, lk-64f26606-534d-467d-889d-16e7930340c6, lk-764a947b-a2d4-448a-a4e0-ca8996395773)

```text
Art. 2.De volgende categorieën van gedetacheerde zelfstandigen worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° de naar België gedetacheerde zelfstandige, voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door de zelfstandige die het goed levert, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
2° de naar België gedetacheerde zelfstandige om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hem geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits zijn verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
3° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er conferenties geven, of hieraan deelnemen (...); <KB 2007-08-31/34, art. 2, 1°, 002; Inwerkingtreding : 01-04-2007>
4° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er aan vergaderingen in beperkte kring deelnemen, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 2, 2°, 002; Inwerkingtreding : 01-04-2007>
5° [1 ...]1
6° [1 ...]1
7° [1 ...]1
8° de zakenlui die zich naar België begeven voorzover de duur van het verblijf, nodig voor hun activiteiten, geen 5 dagen per kalendermaand overschrijdt;
9° de bestuurders en de mandatarissen van vennootschappen die zich naar België begeven om deel te nemen aan raden van bestuur en algemene vergaderingen van vennootschappen, voor zover de duur van het verblijf, nodig voor deze activiteiten, geen 5 dagen per kalendermaand overschrijdt.
----------
(1)<KB 2018-12-21/16, art. 1, 007; Inwerkingtreding : 01-01-2019>
```

### limosa-royal-decree-2007-03-20 p-6db3443ed1bdfcc1fd2c2304 (context by lk-012e47c6-9be7-45fc-bcbc-938479d488f8, lk-334d47ca-8d4b-4470-9c86-048071a41a6a, lk-64f26606-534d-467d-889d-16e7930340c6, lk-764a947b-a2d4-448a-a4e0-ca8996395773)

```text
Art. 11. De mededeling door andere instanties van gegevens die in de gegevensbank bedoeld in artikel 163, eerste lid, van voornoemde programmawet van 27 december 2006, moeten worden opgenomen, geschiedt via de Kruispuntbank van de Sociale Zekerheid.
```

### limosa-royal-decree-2007-03-20 p-f17a6adfa887a3bc73625a64 (cited by lk-012e47c6-9be7-45fc-bcbc-938479d488f8, lk-334d47ca-8d4b-4470-9c86-048071a41a6a, lk-764a947b-a2d4-448a-a4e0-ca8996395773)

```text
Art. 12. Dit besluit treedt in werking op 1 april 2007.
```

### limosa-royal-decree-2007-03-20 p-c774539dfdc38d6fb8efb672 (context by lk-012e47c6-9be7-45fc-bcbc-938479d488f8, lk-334d47ca-8d4b-4470-9c86-048071a41a6a, lk-764a947b-a2d4-448a-a4e0-ca8996395773)

```text
Art. 13. Onze Minister van Sociale Zaken, Onze Minister van Werk en Onze Minister van Middenstand zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### limosa-royal-decree-2007-03-20 p-92e2747bcaa214842902fd28 (cited by lk-293d35e4-72e3-423f-ad1d-48a9e376bc96, lk-334d47ca-8d4b-4470-9c86-048071a41a6a)

```text
Art. 3.[1 De risicosectoren als bedoeld in artikel 137, 6° van de programmawet (I) van 27 december 2006, zijn:
1° bouwactiviteiten: de werkzaamheden vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook binnen het toepassingsgebied van één van de volgende bepalingen valt:
a) artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking;
b) artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan;
c) artikel 1, § 1, 1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal leden ervan;
d) artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-, machine-en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan.
2° de activiteiten in de vleessector: de werken of diensten uitgevoerd in een slachthuis, uitsnijderij of een bedrijf voor vleesbereidingen en/of bereidingen van vleesproducten en die te dien einde een erkenning moeten bekomen van het Federaal Agentschap voor de veiligheid van de voedselketen, en die betrekking hebben op:
a) Wat de uitsnijderijen betreft:
a.1) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
a.2) Primaire opslag;
a.3) Productie;
a.4) Finale opslag;
a.5) Verpakken en etiketteren van het eindproduct;
a.6) Opslag (gekoeld)en distributie (logistiek).
b) Wat de vleesbereidingen en vleesproducten betreft:
b.1) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
b.2) Primaire opslag;
b.3) Grondstofvoorbereiding;
b.4) Productie van (verse) vleesbereidingen;
b.5) Productie van vleesproducten;
```

### limosa-royal-decree-2007-03-20 p-71f79254c3060f412fc1f81b (context by lk-293d35e4-72e3-423f-ad1d-48a9e376bc96)

```text
Artikel 2, 17° van het KB van 9 juni 1999 houdende de uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers stelt de volgende categorie werknemers vrij van de verplichting tot het verkrijgen van een arbeidskaart : " de schouwspelartiesten met internationale faam evenals de begeleiders waarvan de aanwezigheid vereist is voor het schouwspel op voorwaarde dat hun verblijf in België drie opeenvolgende maanden niet overschrijdt ".
Verschil : " artiesten " versus " schouwspelartiesten " en een andere omschrijving van de duur. Er is gekozen voor het bredere begrip " artiesten " om bijvoorbeeld een Franse schilder die een expositie doet in een Belgische galerij gedurende een week uit te sluiten van de meldingsplicht.
11° De vorsers en de leden van een wetenschappelijk team die in het buitenland verblijven en door een universiteit of een wetenschappelijke instelling gevestigd in het buitenland worden tewerkgesteld, die in België aan een wetenschappelijk programma in een onthaaluniversiteit of een wetenschappelijke instelling deelnemen, op voorwaarde dat hun verblijf nodig voor deze activiteiten, niet meer dan 3 maanden per kalenderjaar bedraagt.
In het kader van de ontwikkeling van een kenniseconomie en de bevordering van het wetenschappelijk onderzoek in België is het wenselijk een vrijstelling te voorzien voor de effectieve deelname aan een wetenschappelijk programma in België en niet enkel voor het louter bijwonen van wetenschappelijke congressen of vergaderingen (art. 1, 4° en art. 2, 1° KB).
```

### limosa-royal-decree-2007-03-20 p-53995a46f10b0dfbb4fe4711 (cited by lk-293d35e4-72e3-423f-ad1d-48a9e376bc96)

```text
Art. 2.
1° De naar België gedetacheerde zelfstandige, voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die nodig is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door de zelfstandige die het goed levert, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd.
Dit artikel is de tegenhanger van artikel 1, 1° van dit KB, maar dan voor de gedetacheerde zelfstandige. Deze toevoeging is gebeurd naar aanleiding van een opmerking door de NAR.
2° De naar België gedetacheerde zelfstandige om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hem geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits zijn verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt.
Dit artikel is de tegenhanger van artikel 1, 2° van dit KB, maar dan voor de gedetacheerde zelfstandige. Deze toevoeging is gebeurd naar aanleiding van een opmerking door de NAR.
3° De zelfstandigen die geen hoofdverblijfplaats in België hebben en er conferenties geven, of hieraan deelnemen, op voorwaarde dat de duur van het verblijf nodig voor deze conferenties niet meer dan 5 dagen per kalendermaand bedraagt.
```

### limosa-royal-decree-2007-03-20 p-c60202ad7171839bf09fbbc5 (cited by lk-293d35e4-72e3-423f-ad1d-48a9e376bc96)

```text
Artikel 1, 7° van het Koninklijk besluit van 3 februari 2003 tot vrijstelling van bepaalde categorieën van vreemdelingen van de verplichting houder te zijn van een beroepskaart voor de uitoefening van een zelfstandige beroepsactiviteit, viseert : " de vreemdelingen, die geen hoofdverblijfplaats hebben in België en hier conferenties geven, voorzover de duur van het verblijf, nodig voor deze conferenties, geen drie opeenvolgende maanden overschrijdt; ".
Niet alleen de duur van de vrijstelling is verschillend, maar de vrijstelling van beroepskaart richt zich enkel tot degenen die conferenties geven, de vrijstelling van de meldingsplicht ook tot degenen die conferenties bijwonen.
4° De zelfstandigen die geen hoofdverblijfplaats in België hebben en er aan vergaderingen in beperkte kring deelnemen, op voorwaarde dat de duur van het verblijf nodig voor deze vergaderingen niet meer dan 5 dagen per kalendermaand bedraagt.
Dit artikel is de tegenhanger van artikel 1, 5° van dit KB, maar dan voor de gedetacheerde zelfstandige.
5° De zelfstandige sportlui en, in voorkomend geval, hun zelfstandige begeleiders, die geen hoofdverblijfplaats hebben in België en die hier prestaties verrichten in het kader van hun respectievelijk beroep, voorzover de duur van het verblijf, nodig voor deze activiteiten, geen drie maanden per kalenderjaar overschrijdt.
```

### limosa-royal-decree-2007-03-20 p-bbc48d3001ecc7954ba16522 (cited by lk-293d35e4-72e3-423f-ad1d-48a9e376bc96)

```text
Artikel 1, 9° van het Koninklijk besluit van 3 februari 2003 tot vrijstelling van bepaalde categorieën van vreemdelingen van de verplichting houder te zijn van een beroepskaart voor de uitoefening van een zelfstandige beroepsactiviteit, viseert : " de buitenlandse sportlui en, in voorkomend geval, hun buitenlandse zelfstandige begeleiders, die geen hoofdverblijfplaats hebben in België en die hier prestaties verrichten in het kader van hun respectievelijk beroep, voorzover de duur van het verblijf, nodig voor deze activiteiten, geen drie opeenvolgende maanden overschrijdt; ".
6° De zelfstandige artiesten en, in voorkomend geval, hun zelfstandige begeleiders, die geen hoofdverblijfplaats hebben in België en die hier prestaties verrichten in het kader van hun respectievelijk beroep, voorzover de duur van het verblijf, nodig voor deze activiteiten, geen 21 dagen per kwartaal overschrijdt.
```

### limosa-royal-decree-2007-03-20 p-b81eae658b6ff1bfb15d6c9e (cited by lk-293d35e4-72e3-423f-ad1d-48a9e376bc96)

```text
Artikel 1, 10° van het koninklijk besluit van 3 februari 2003 tot vrijstelling van bepaalde categorieën van vreemdelingen van de verplichting houder te zijn van een beroepskaart voor de uitoefening van een zelfstandige beroepsactiviteit, viseert : " de buitenlandse artiesten en, in voorkomend geval, hun buitenlandse, zelfstandige begeleiders, die geen hoofdverblijfplaats hebben in België en die hier prestaties verrichten in het kader van hun respectievelijk beroep, voorzover de duur van het verblijf, nodig voor deze activiteiten, geen drie opeenvolgende maanden overschrijdt; ".
7° De zelfstandigen tewerkgesteld in de sector van het internationaal vervoer van personen of goederen, tenzij deze zelfstandigen cabotageactiviteiten op het Belgisch grondgebied verrichten.
Dit artikel is ingevoerd naar analogie met de vrijstelling voor werknemers tewerkgesteld in het internationaal transport (art. 1, 1° KB).
8° De zakenlui die zich naar België begeven voorzover de duur van het verblijf, nodig voor hun activiteiten, geen 5 dagen per kalendermaand overschrijdt.
Dit punt is geïnspireerd op artikel 1, punt 6° van het Koninklijk besluit van 3 februari 2003 tot vrijstelling van bepaalde categorieën van vreemdelingen van de verplichting houder te zijn van een beroepskaart voor de uitoefening van een zelfstandige beroepsactiviteit. Het ligt ook in de lijn van artikel 1, 5° van dit KB.
9° De bestuurders en de mandatarissen van vennootschappen die zich naar België begeven om deel te nemen aan raden van bestuur en algemene vergaderingen van vennootschappen, voorzover de duur van het verblijf, nodig voor deze activiteiten, geen 5 dagen per kalendermaand overschrijdt.
Dit punt is geïnspireerd op artikel 1, punt 6° van het Koninklijk besluit van 3 februari 2003 tot vrijstelling van bepaalde categorieën van vreemdelingen van de verplichting houder te zijn van een beroepskaart voor de uitoefening van een zelfstandige beroepsactiviteit.
```

### limosa-royal-decree-2007-03-20 p-e8d59d5776f7ae5a0ed74da0 (context by lk-293d35e4-72e3-423f-ad1d-48a9e376bc96)

```text
Art. 3.
1° De stagiairs die in het kader van hun studies een verplichte stage of beroepsopleiding in België doorlopen.
```

### limosa-royal-decree-2007-03-20 p-f67faf5d2ec97be97c762f2c (context by lk-334d47ca-8d4b-4470-9c86-048071a41a6a)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2007032031
Naar boven
Naar boven
```

### limosa-royal-decree-2007-03-20 p-b70c63f626fb5743a6c2a04e (cited by lk-334d47ca-8d4b-4470-9c86-048071a41a6a)

```text
Titel
2007022443
20 MAART 2007. - Koninklijk besluit tot uitvoering van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 tot voorafgaande melding voor gedetacheerde werknemers en zelfstandigen. (NOTA : Raadpleging van vroegere versies vanaf 28-03-2007 en tekstbijwerking tot 10-11-2022)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg - Sociale Zekerheid
Publicatie: 28 maart 2007
Nummer: 2007022443
bladzijde: 16975
Dossiernummer: 2007-03-20/31
Inwerkingtreding : 1 april 2007
8 gearchiveerde versies
8 uitvoeringbesluiten
```

### limosa-royal-decree-2007-03-20 p-c78c15240845e3e908efda69 (context by lk-334d47ca-8d4b-4470-9c86-048071a41a6a)

```text
Inhoudstafel
```

### limosa-royal-decree-2007-03-20 p-ed409310a2a4552670da4a19 (context by lk-334d47ca-8d4b-4470-9c86-048071a41a6a)

```text
1; 2; 5
```

### limosa-royal-decree-2007-03-20 p-01b786b1c69432d4d73ed5ca (cited by lk-334d47ca-8d4b-4470-9c86-048071a41a6a, lk-64f26606-534d-467d-889d-16e7930340c6)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het ontwerp van koninklijk besluit dat wij ter ondertekening aan Uwe Majesteit voorleggen is genomen in uitvoering van Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006, die een voorafgaande meldingsplicht voor gedetacheerde werknemers en zelfstandigen invoert.
Volgens de bepalingen van dit hoofdstuk komt het aan de Koning toe om bepaalde categorieën van werknemers, zelfstandigen en stagiairs uit te sluiten van het toepassingsgebied, rekening houdend met de korte duur van hun verblijf in België of de aard van hun activiteit. Dit is het doel van de artikelen 1 tot 3 van het huidige besluit.
Bovendien bepaalt het hoofdstuk dat de Koning de categorieën van gegevens bepaalt die deel uitmaken van de voorafgaande melding evenals de categorieën van gegevens die deel uitmaken van de melding door de Belgische gebruiker in het geval dat de gedetacheerde het ontvangstbewijs voorzien in de artikelen 139 en 153 van het hoofdstuk, niet kan voorleggen.
Diezelfde artikelen 139 en 153 voorzien dat het aan Uwe Majesteit toekomt om de termijn te bepalen waarbinnen de voorafgaande melding kan worden geannuleerd.
De artikelen 141 en 155 van de wet geven Uwe Majesteit de mogelijkheid om bepaalde Belgische gebruikers vrij te stellen van de verplichting om te waarschuwen dat gedetacheerden niet in het bezit zijn van een ontvangstbewijs dat aantoont dat ze een voorafgaande melding verricht hebben.
Tenslotte komt het aan Uwe Majesteit toe om de bepalen welke de bevoegde inspectiediensten zijn die op de toepassing van de wet moeten toezien en om te omschrijven wat er verstaan wordt onder activiteiten in de bouwsector voor dewelke een uitsluiting uit het toepassingsgebied van de wet niet mogelijk is.
Er is rekening gehouden met alle opmerkingen die de Raad van State gemaakt heeft.
Artikelenbespreking
```

### limosa-royal-decree-2007-03-20 p-996dc1f1c82782c86f683ee9 (cited by lk-334d47ca-8d4b-4470-9c86-048071a41a6a, lk-64f26606-534d-467d-889d-16e7930340c6)

```text
Artikel 1.
Teneinde de EU principes van proportionaliteit te respecteren worden een aantal categorieën vrijgesteld van de verplichting tot voorafgaande melding aangezien dit voor deze personen zou leiden tot een onevenredig zware verplichting die administratieve complicaties veroorzaakt die het vrij verkeer kunnen belemmeren.
Deze overweging beantwoordt gedeeltelijk aan de opmerking die de Raad van State gemaakt heeft in verband met de overeenstemming met de hogere rechtsnormen.
1° De werknemers tewerkgesteld in de sector van het internationaal vervoer van personen of goederen, tenzij deze werknemers cabotageactiviteiten op het Belgisch grondgebied verrichten.
Het gaat hier om chauffeurs, piloten, cabinepersoneel, binnenschippers, zeelieden, enzovoort, in dienst van een in het buitenland gevestigde werkgever.
Deze categorie werknemers wordt vrijgesteld van de verplichting tot het verkrijgen van een arbeidskaart door art. 2, lid 9 van het KB van 9 juni 1999 houdende de uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers : " het rijdend of varend personeel dat voor rekening van een in het buitenland gevestigde werkgever tewerkgesteld is aan werken van vervoer te land, ter zee of in de lucht, op voorwaarde dat hun verblijf in België geen drie opeenvolgende maanden overschrijdt. "
De wet van 5 maart 2002 tot omzetting van de " detacheringsrichtlijn " en de vereenvoudigde sociale documenten bepaalt in artikel 4 : " Deze wet is niet van toepassing op het varend personeel van de koopvaardij en hun werkgevers ", m.a.w. voor deze beroepsgroep moeten geen Belgische sociale documenten opgemaakt worden.
De uitsluiting uit de meldingsplicht is enerzijds ruimer dan de vrijstelling van arbeidskaart (geen tijdsbeperking) maar heeft anderzijds de beperking dat het niet om cabotage mag gaan (vervoer tussen twee punten die binnen België liggen). Dat intern Belgisch vervoer is steeds onderworpen aan de meldingsplicht, ongeacht de duur ervan, aangezien dit rechtstreeks ingrijpt in het Belgische economische weefsel.
2° De werknemers die naar België worden gedetacheerd voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen, en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd.
Dit artikel is identiek aan artikel 6 van de wet van 5 maart 2002. Daardoor zijn de hier geviseerde personen niet onderworpen aan de Belgische loonsvoorwaarden en de reglementering inzake jaarlijkse vakantie.
3° De werknemers die als gespecialiseerde technici tewerkgesteld worden door een in het buitenland gevestigde werkgever en naar België komen om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hun werkgever geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits hun verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt.
Deze bepaling is geïnspireerd op het ontwerp van KB tot wijziging, wat betreft de onderzoekers en de kaderleden, van het KB van 9 juni 1999 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers (versie van 20 december 2005), artikel 1, 30°, met dit verschil dat de duur daar als volgt wordt bepaald : " De vrijstelling is beperkt tot de activiteit en de duur van het onderhoud of de reparatie. Per betrokken buitenlandse onderdaan kan de vrijstelling voor maximum vier weken per kwartaal, zeven weken per halfjaar en drie maanden per kalenderjaar ingeroepen worden. [...] ".
Het toepassingsgebied van deze uitzondering is zeer scherp omschreven :
- Gespecialiseerde technici
- Dringend onderhoud/reparaties
- Enkel aan machines geleverd door de werkgever van de technici
Aldus wordt vermeden dat dit een achterpoortje openzet.
De duur van de vrijstelling is gekoppeld aan de notie verblijf nodig voor de activiteiten. Dit is een gemakkelijker te hanteren criterium en vermijdt dat bij inspecties personen beweren nu nog niet te " werken " maar enkel aanwezig te zijn.
4° De werknemers die naar België komen voor het bijwonen van wetenschappelijke congressen, mits hun verblijf nodig voor deze congressen niet meer dan 5 dagen per kalendermaand bedraagt;
Deze bepaling is geïnspireerd op het ontwerp van KB tot wijziging, wat betreft de onderzoekers en de kaderleden, van het KB van 9 juni 1999 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, meer bepaald artikel 2, 27°.
```

### limosa-royal-decree-2007-03-20 p-37df9272ebb51d2fc1e540d9 (cited by lk-334d47ca-8d4b-4470-9c86-048071a41a6a)

```text
Art. 6.[1 Indien de detachering niet plaatsvindt in de gemelde periode, moet de aangever zijn melding annuleren]1
----------
(1)<KB 2013-03-19/01, art. 3, 003; Inwerkingtreding : 01-07-2013>
```

### limosa-royal-decree-2007-03-20 p-33a20ccffeca2ab946a4ff73 (cited by lk-334d47ca-8d4b-4470-9c86-048071a41a6a)

```text
Art. 7.De melding bedoeld in artikelen 141 en 155 van voornoemde programmawet van 27 december 2006 bevat de volgende gegevens :
1° Identificatiegegevens van de aangever. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer.
2° Identificatiegegevens met betrekking tot de gedetacheerde werknemer of zelfstandige [1 ...]1. In het geval dat deze reeds beschikt over een identificatienummer van het Rijksregister of Identificatienummer van de Kruispuntbank bedoeld in artikel 8 van voornoemde wet van 15 januari 1990, volstaat dit nummer.
3° Identificatiegegevens met betrekking tot de werkgever van de gedetacheerde werknemer [1 ...]. [1 In het geval dat deze reeds beschikt]1 over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer.
----------
(1)<KB 2013-12-20/13, art. 3, 004; Inwerkingtreding : 01-07-2013>
```

### limosa-royal-decree-2007-03-20 p-13461db86d1b0f1c0c8a5cf2 (cited by lk-334d47ca-8d4b-4470-9c86-048071a41a6a)

```text
Art. 8. Zijn vrijgesteld van de verplichting opgelegd door artikelen 141 en 155 van voornoemde programmawet van 27 december 2006 om via elektronische weg aan de bevoegde instelling de hierbij bedoelde werknemers of zelfstandigen te melden :
- elke natuurlijke persoon, indien de tewerkstelling van de gedetacheerde werknemers of zelfstandigen bedoeld in artikel 141 of 155 van voornoemde programmawet van 27 december 2006 voor strikt private doeleinden geschiedt.
```

### limosa-royal-decree-2007-03-20 p-3ce913fdb589965d704d949f (cited by lk-334d47ca-8d4b-4470-9c86-048071a41a6a, lk-64f26606-534d-467d-889d-16e7930340c6)

```text
Art. 9.Worden, onverminderd de plichten van de officieren van gerechtelijke politie, aangewezen als ambtenaren en beambten belast met het toezicht op de uitvoering van Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 :
1° [2 ...]2
2° de [1 ...]1 inspecteurs van de Algemene directie Toezicht op de Sociale Wetten van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg;
3° de sociale [1 ...]1 inspecteurs van de Algemene directie Inspectie van de Rijksdienst voor Sociale Zekerheid;
4° de [1 sociale inspecteurs]1 van de Algemene directie Toezicht op het Welzijn op het Werk van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg;
5° de [1 sociale inspecteurs]1 van de Rijksdienst voor Arbeidsvoorziening, aangewezen overeenkomstig artikel 22 van de wet van 14 februari 1961 voor economische expansie;
6° de [1 sociale inspecteurs]1 van het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen.
Als een van deze aangewezen ambtenaren feiten vaststelt die onder de bevoegdheid vallen van een andere dienst belast met het toezicht op de huidige wet, dan maakt deze ambtenaar onmiddellijk aan de bevoegde controledienst de elementen over die nodig zijn voor de vaststelling van de inbreuk.
----------
(1)<KB 2013-03-19/01, art. 4, 003; Inwerkingtreding : 01-07-2013>
(2)<KB 2017-06-22/02, art. 23, 005; Inwerkingtreding : 01-07-2017>
```

### limosa-royal-decree-2007-03-20 p-7eba38c3e8d5524148ea23f7 (cited by lk-334d47ca-8d4b-4470-9c86-048071a41a6a, lk-64f26606-534d-467d-889d-16e7930340c6)

```text
Art. 10. In de zin van dit besluit wordt verstaan onder activiteiten in de bouwsector : alle activiteiten in de bouwsector die betrekking hebben op van nature onroerende goederen of op onroerende goederen door incorporatie en die de verwezenlijking, het herstel, het onderhoud, de wijziging of de vernietiging van bouwwerken beogen, en met name de volgende werkzaamheden :
1° uitgravingswerk;
2° grondwerk;
3° opbouw;
4° montage en demontage van geprefabriceerde elementen;
5° inrichting of uitrusting;
6° verbouwing;
7° renovatie;
8° herstelling;
9° ontmanteling;
10° afbraak;
11° onderhoud;
12° onderhoud - schilder- en schoonmaakwerken;
13° sanering.
```

### programme-act-2006-12-27 p-ae098b2f87ecc456bec4bbb1 (context by lk-334d47ca-8d4b-4470-9c86-048071a41a6a)

```text
Art. 136. Dit hoofdstuk treedt in werking op 1 januari 2007.
HOOFDSTUK VIII. - Voorafgaande melding voor gedetacheerde werknemers en zelfstandigen.
Afdeling 1. - Toepassingsgebied en omschrijvingen.
```

### programme-act-2006-12-27 p-32fb0c4d6e5f9900838228e4 (cited by lk-334d47ca-8d4b-4470-9c86-048071a41a6a)

```text
Art. 137. Voor de toepassing van dit hoofdstuk en zijn uitvoeringsbesluiten, wordt begrepen onder :
1� werknemers : de personen die tegen loon en onder het gezag van een andere persoon, arbeidsprestaties leveren;
2� gedetacheerde werknemers : de personen bedoeld in punt 1� die in Belgi� tijdelijk of gedeeltelijk een arbeidsprestatie leveren en die hetzij,
a) gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�,
b) zijn aangeworven in een ander land dan Belgi�;
3� werkgevers : de natuurlijke of rechtspersonen die de in 2� bedoelde werknemers tewerkstellen;
4� [1 ...]1
5� [1 ...]1
6� [2 Risicosectoren : sectoren die vastgesteld worden door de Koning bij een besluit vastgesteld na overleg in de Ministerraad waarvoor het risico geobjectiveerd werd door de sociale inlichtingen- en opsporingsdienst als bedoeld in artikel 6 van het Sociaal Strafwetboek en die voor advies voorgelegd zijn aan de betrokken sociale partners, ieder wat zijn bevoegdheid betreft, binnen een termijn van vier maanden na de vraag om advies, overeenkomstig de procedure als bepaald door de Koning;]2
7� [3 zelfstandigen : alle natuurlijke personen die een beroepsbezigheid uitoefenen waarvoor zij niet door een arbeidsovereenkomst of door een statuut verbonden zijn;]3
8� [3 gedetacheerde zelfstandigen :
a) de personen als bedoeld in punt 7�, die in Belgi� tijdelijk of gedeeltelijk een of meerdere zelfstandige activiteiten uitoefenen, behorende tot de in punt 6� beoogde risicosectoren, zonder er permanent te verblijven en die gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�;
b) de personen die uit het buitenland komen en zich naar Belgi� begeven om er tijdelijk een zelfstandige beroepsactiviteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren, of om er zich tijdelijk te vestigen als zelfstandige om er een activiteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren;]3
9� [1 ...]1
10� [1 ...]1
11� [1 ...]1
----------
(1)<W 2013-11-11/03, art. 2, 017; Inwerkingtreding : 01-07-2013>
(2)<W 2015-11-16/05, art. 47, 026; Inwerkingtreding : 01-01-2017
(3)<W 2015-11-16/05, art. 47, 2), 026; Inwerkingtreding : 01-01-2019>
```

### limosa-royal-decree-2007-03-20 p-aa5b45c810cb34419c25e370 (cited by lk-64f26606-534d-467d-889d-16e7930340c6)

```text
De duur van de vrijstelling is gekoppeld aan de notie verblijf. In de meerderheid van de gevallen zullen immers de verblijfsdagen niet aangerekend worden op de betaalde vakantiedagen van de betrokkenen, zodat het arbeidsdagen zijn. Het exacte tijdstip of de duur van de conferentie doen er aldus niet echt toe. Bovendien bestaan sommige conferenties uit facultatieve workshops, halve dagen, enzovoort.
5° De werknemers die naar België komen voor het bijwonen van vergaderingen in beperkte kring, mits hun verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt.
Het gaat hier om zeer diverse types vergaderingen, meestal in de vorm van een zogenaamde zakenreis : onderhandelen van een contract met een klant, houden van evaluatiegesprekken met ondergeschikten, strategische vergaderingen in multinationals, enzovoort.
6° De werknemers die door een overheidsdienst worden tewerkgesteld.
Hiermee worden de " ambtenaren & contractuelen " uitgesloten van het toepassingsgebied. Het zou onwenselijk zijn indien ambtenaren uit de andere Staten voor bijvoorbeeld het frequent bijwonen van vergaderingen in Brussel onder de meldingsplicht zouden vallen.
Anderzijds is deze uitzondering zeer ruim geformuleerd : de overheidsdienst bepaalt immers zelf wie kan beschouwd worden als haar werknemers, zodat dit een mogelijkheid tot achterpoortje laat voor mensen afkomstig uit " verre landen ", aangezien een Belgische controleur of inspecteur moeilijk het statuut van bijvoorbeeld een Ghanese of Kazachse " ambtenaar " kan nagaan wanneer die bijvoorbeeld beweert (aan de hand van een schimmig document) te werken voor een lokale openbare elektriciteitsmaatschappij.
Dit achterpoortje zou kunnen gesloten worden door de uitgesloten categorie te beperken tot een overheidsdienst van bijvoorbeeld een land van de EER/Zwitserland of bilateraal & multilateraal socialezekerheidsverdrag of kandidaat-lidstaat, maar ook van andere Staten komen er veel ambtenaren in België vergaderingen bijwonen in het kader van allerlei Europese en andere internationale programma's en initiatieven hetgeen de formulering van dit artikel absurd gecompliceerd zou maken. Indien misbruik vastgesteld wordt van deze uitsluiting kan de poort nog altijd achteraf gesloten worden, rekening houdend met de op het terrein concreet vastgestelde constructies.
7° De werknemers die tewerkgesteld worden door een internationale instelling van publiek recht in België gevestigd en waarvan het statuut wordt geregeld door een in werking getreden verdrag.
Deze formulering heeft betrekking op de zogenaamde " zetelakkoorden ". Dit zijn verdragen die aan internationale instellingen van publiek recht (internationale organisaties die internationale rechtspersoonlijkheid hebben : van de NAVO over de Afrikaanse Unie tot het Internationaal Comité van het Rode Kruis) bepaalde voorrechten en immuniteiten verlenen, zoals vrijstelling van directe belastingen en socialezekerheidsbijdragen, immuniteit van rechtsmacht, ...
```

### limosa-royal-decree-2007-03-20 p-25f03460ee95b20ffd096c49 (context by lk-64f26606-534d-467d-889d-16e7930340c6)

```text
Artikel 2, 21°, sub b) van het KB van 9 juni 1999 houdende de uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers stelt de volgende categorie werknemers vrij van de verplichting tot het verkrijgen van een arbeidskaart : " stagiairs die tewerkgesteld worden door een internationale instelling van publiek recht in België gevestigd en waarvan het statuut geregeld wordt door een in werking getreden verdrag, of die tewerkgesteld worden in het kader van een programma goedgekeurd door die instelling. "
Enkel de stagiairs worden hier geviseerd omdat de werknemers van de instellingen door BuZa automatisch een verblijfsvergunning krijgen waaraan een arbeidskaart voor deze instelling gekoppeld is. Deze categorie moet dan ook niet uitgesloten worden van de arbeidskaarten aangezien ze er nu al een krijgt.
8° De leden van een diplomatieke of consulaire zending.
```

### limosa-rsz-instructions-exceptions p-2a7d16981eebc241ba015071 (context by lk-64f26606-534d-467d-889d-16e7930340c6)

```text
Administratieve instructies RSZ - 2026/4
De verplichtingen
```

### limosa-rsz-instructions-exceptions p-2a5c0c2bc4b28d30523abd03 (cited by lk-64f26606-534d-467d-889d-16e7930340c6)

```text
Uitzonderingen
De gebruiker-natuurlijke persoon moet deze melding niet verrichten indien de tewerkstelling van werknemers of van zelfstandigen voor louter private doeleinden geschiedt.
Daarenboven kunnen de gedetacheerde werknemers onder bepaalde voorwaarden van de verplichte LIMOSA-melding worden vrijgesteld.
Het betreft met name :
personen die instaan voor de installatie en assemblage van goederen (behalve werken in de bouwsector),
personen die instaan voor dringende herstellings- en onderhoudswerken,
internationale chauffeurs,
deelnemers aan wetenschappelijke congressen of vergaderingen in beperkte kring,
zelfstandige zakenlui,
zelfstandige bestuurders,
sportlui,
artiesten,
diplomaten,
personen die voor internationale organisaties werken en
overheidspersoneel.
U vindt meer informatie op www.limosa.be.
Bovendien staat een contactcentrum LIMOSA (tel.: 02/788.51.57) tot uw beschikking voor eventuele technische problemen met betrekking tot de elektronische melding.
Gebruikersreglement voor ondernemingenVoorwaarden voor het hergebruikPersoonsgegevensCookiebeleidToegankelijkheidsverklaring
© socialezekerheid.be
```

### limosa-rsz-instructions-exceptions p-e8ffd55601f7032a03044719 (context by lk-64f26606-534d-467d-889d-16e7930340c6)

```text
search_nav
Zoekcriteria
Zoeken
Naar boven
```

