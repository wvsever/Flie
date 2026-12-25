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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at c0dca033f9968bcaa2caf0c89724a58789af317a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at c0dca033f9968bcaa2caf0c89724a58789af317a"
 }
]
```

## lk-12462556-0a51-4887-b581-7eab1a0afa72

- inputSha256: `0537e0b618ce10cf651e19717c6eea2a2fde8171fa47afe6c3aec16dd5a8bd90`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d23f48e03108987045f06718 (cited), flemish-vlarebo-2007/p-3aef641f254c64256eea8db5 (cited), flemish-vlarebo-2007/p-c46ec4e4f05399fc1732b2a6 (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-e8927e5b7f1f2065c06f7b6a (context), ovam-vlarem-i-annex1-2015-05-31/p-c071c72be889963d6d2cd669 (cited), ovam-vlarem-i-annex1-2015-05-31/p-b39f9caca83ab5eeea53d686 (cited), ovam-vlarem-i-annex1-2015-05-31/p-004f6d790b6f12f6b602326e (cited), ovam-vlarem-i-annex1-2015-05-31/p-c8a950830e02e6b36ed5a30b (cited), ovam-vlarem-i-annex1-2015-05-31/p-a9fdd2090a4eafaf73620202 (context), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7d0c7c382adf80a2f7016b99 (cited), ovam-vlarem-i-annex1-2015-05-31/p-1cb9e8389b55678beb1987a4 (context), ovam-vlarem-i-annex1-2015-05-31/p-6107f8fe0d81754d5a8daa22 (context), ovam-vlarem-i-annex1-2015-05-31/p-75aebbc7bba84bf0f7792090 (cited), ovam-vlarem-i-annex1-2015-05-31/p-0e685d54fee116cc613611b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12462556-0a51-4887-b581-7eab1a0afa72","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 2.2.1 a), storage and sorting of inert waste, category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en nuttige toepassing van afvalstoffen"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"2.2.1."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en sortering van:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"a)"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"inerte afvalstoffen"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"Uitzonderingen:\nDe voorlopige opslag en het demonteren,\nklieven, knippen, persen en / of zagen\nvan afvalstoffen op de plaats van de\nproductie, voorafgaand aan elke\ninzameling, zijn geen inrichtingen voor\nhet verwerken van afvalstoffen indien de\nopslag en de mechanische behandeling\ngebeuren in functie van een\ngeorganiseerde afvoer van afvalstoffen,\ntenzij anders bepaald in deze bijlage."},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"De opslag van afvalstoffen die ontstaan\nuit de aanvaardingsplicht of\nterugnameplicht of de vrijwillige\nterugname van stoffen, is geen inrichting\nvoor de verwerking van afvalstoffen"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"indien aan beide volgende voorwaarden is\nvoldaan :\nde opslag gebeurt bij de\neindverkoper, tussenhandelaar,\nproducent of invoerder van de\nstoffen;\nde opslag gebeurt in functie van\neen georganiseerde regelmatige\nafvoer van de afvalstoffen, tenzij\nanders bepaald in deze bijlage.\nDeze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek."},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"Hergebruikcentra voor EEA waar\nuitsluitend afgedankte EEA die een\nvisuele voorselectie op herbruikbaarheid\nhebben ondergaan,\nworden opgeslagen, gesorteerd, getest\nen, als dat nodig is, worden gereinigd\nen/of hersteld, zijn geen inrichtingen voor\nde verwerking van afvalstoffen."},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"De opslag van afgedankte draagbare\nbatterijen, zoals gedefinieerd in het\nbesluit van de Vlaamse Regering van 17\nfebruari 2012 tot vaststelling van het\nVlaams reglement betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, op\neen inzamelpunt waar alleen"},{"id":"e26","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"De opslag van heel kleine huishoudelijke\nafgedankte elektrische en elektronische\napparaten"},{"id":"e27","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"eindgebuikers ze kunnen inleveren, is\ngeen inrichting voor de verwerking van\nafvalstoffen als de afvalstoffen regelmatig\nvoor verwerking worden afgevoerd en als\ndat gekoppeld is aan educatieve acties\ninzake preventie."},{"id":"e28","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c8a950830e02e6b36ed5a30b","quote":"is geen inrichting voor de verwerking van\nafvalstoffen als er cumulatief aan de\nvolgende voorwaarden wordt voldaan"},{"id":"e29","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d0c7c382adf80a2f7016b99","quote":"De hieronder genoemde drempelwaarden\nhebben in het algemeen betrekking op de\nproductiecapaciteit, op het vermogen, of\nop de opslagcapaciteit. Wanneer de\nexploitant in dezelfde milieutechnische\neenheid verscheidene activiteiten van\ndezelfde rubriek verricht, worden de\ncapaciteiten van de activiteiten bij elkaar\nopgeteld.\nOpslagcapaciteit : waar opslagcapaciteit\nwordt gebruikt, wordt de som bedoeld\nvan alle capaciteiten voor opslag van de\nverschillende soorten afvalstoffen"},{"id":"e30","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-0fba26945ce5940abec23440","quote":"afvalstoffen overeenkomstig het decreet\nvan 23 december 2011 betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen\n(Materialendecreet)"},{"id":"e31","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-75aebbc7bba84bf0f7792090","quote":"Sorteren is de afvalstoffen manueel of\nmet lichte gereedschappen soort bij soort\nvoegen. Indien het sorteren deel is van\nandere ingedeelde handelingen op\nafvalstoffen, valt 2.2.1 weg"}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 2.2.1 a). The table classifies installations; it does not name a contractor.","evidenceIds":["e2","e3","e5","e6","e8"]},"action":{"text":"The archived table lists category A for the storage and sorting of inert waste, without a quantity threshold.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e8","e14","e15"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e10","e11","e12","e13"]},{"text":"The parent rubric covers installations for the processing of waste under the decree of 2 July 1981 and its implementing decrees. The sub-rubric is storage and sorting within \"storage and useful application of waste\". That is the wording of Annex I; the VLAREM I list of 31 May 2015 names the Materials Decree of 23 December 2011 instead.","evidenceIds":["e7","e1","e3","e30"]},{"text":"Thresholds: under the remarks of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list, the thresholds generally refer to production capacity, power or storage capacity. If the operator carries out several activities of the same rubric in the same environmental-technical unit, their capacities are added up. Storage capacity means the sum of all capacities for storing the different kinds of waste.","evidenceIds":["e13","e29"]},{"text":"Remark of row 2.2.1 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: sorting is putting waste together kind by kind, by hand or with light tools. If the sorting is part of other classified operations on waste, 2.2.1 does not apply (\"valt 2.2.1 weg\").","evidenceIds":["e13","e31"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e16","e17","e18","e19","e20"]},{"text":"Exceptions of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not installations for processing waste: (a) provisional storage, and dismantling, splitting, cutting, pressing and/or sawing, of waste at the place of production, before any collection, if the storage and the mechanical treatment take place in function of an organised removal of the waste, unless that list provides otherwise; (b) storage of waste that arises from an acceptance duty, a take-back duty or voluntary take-back, if it is kept at the final seller, intermediary, producer or importer of the substances and in function of an organised, regular removal, unless that list provides otherwise (it can then be classified under another rubric). Further exceptions, each with its own conditions, concern collection points for discarded portable batteries, reuse centres for discarded electrical equipment, and short collection campaigns for very small household appliances.","evidenceIds":["e13","e21","e22","e23","e24","e25","e27","e26","e28"]}],"timing":[{"text":"Annex I legend: category A: exploratory soil investigation at transfer, closure and bankruptcy and every twenty years.","evidenceIds":["e9"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 16 to 17).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","No general duty for a construction site or a contractor follows from this row. The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. At row 2.1.1 that list also says that certain storage of inert construction and demolition waste \"is geen inrichting voor het verwerken van afvalstoffen\" (is not an installation for processing waste). Whether that also matters for this row is UNKNOWN; see lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133.","The row has no minimum quantity. Rubric 2.1.2 (storage without processing) and mechanical treatment under rubric 2.2.2 are other rows.","The term inert waste is not defined in the archived annex. The same row appears in another archived version of the annex for rubric 2 (from 1 February 2016).","LR5 improvement 2026-12-25: the exceptions of rubric 2, the remark on sorting and the rule for adding up capacities were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"],"note":"Start of the archived Codex Vlaanderen version of Art. 21 of VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row and legend are quoted from the version of 1 April 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1efc675e-3ee1-4f54-b293-d9c977cdf946

- inputSha256: `61b304cc788240bc066e3f1f834406431dd3d6a6ea85c3a6c6daa41254108490`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-65bea184d5d14c0141525a99 (context), flemish-vlarebo-2007/p-6c42be50ae432ae1e943743f (cited), flemish-vlarebo-2007/p-068d7820ee369a04e469000a (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-e8927e5b7f1f2065c06f7b6a (context), ovam-vlarem-i-annex1-2015-05-31/p-c071c72be889963d6d2cd669 (cited), ovam-vlarem-i-annex1-2015-05-31/p-b39f9caca83ab5eeea53d686 (cited), ovam-vlarem-i-annex1-2015-05-31/p-004f6d790b6f12f6b602326e (cited), ovam-vlarem-i-annex1-2015-05-31/p-c8a950830e02e6b36ed5a30b (cited), ovam-vlarem-i-annex1-2015-05-31/p-a9fdd2090a4eafaf73620202 (context), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (context), ovam-vlarem-i-annex1-2015-05-31/p-7d0c7c382adf80a2f7016b99 (cited), ovam-vlarem-i-annex1-2015-05-31/p-171c1347c2633d9c49fa57a2 (context), ovam-vlarem-i-annex1-2015-05-31/p-5db72949b5e6899066798ef4 (cited), ovam-vlarem-i-annex1-2015-05-31/p-bb4749adee7c2a1e75f84862 (context), ovam-vlarem-i-annex1-2015-05-31/p-1388f909bb42780d9a21314f (context), ovam-vlarem-i-annex1-2015-05-31/p-41aa36736058a80c40139ec6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e992666088291256422b8b12 (cited), ovam-vlarem-i-annex1-2015-05-31/p-059f9f2effcd2722919ab6c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1efc675e-3ee1-4f54-b293-d9c977cdf946","kind":"reference","title":"VLAREBO Annex I: historical rubric 2.4.6. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"2.4.6."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"Ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"Uitzonderingen:\nDe voorlopige opslag en het demonteren,\nklieven, knippen, persen en / of zagen\nvan afvalstoffen op de plaats van de\nproductie, voorafgaand aan elke\ninzameling, zijn geen inrichtingen voor\nhet verwerken van afvalstoffen indien de\nopslag en de mechanische behandeling\ngebeuren in functie van een\ngeorganiseerde afvoer van afvalstoffen,\ntenzij anders bepaald in deze bijlage."},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"De opslag van afvalstoffen die ontstaan\nuit de aanvaardingsplicht of\nterugnameplicht of de vrijwillige\nterugname van stoffen, is geen inrichting\nvoor de verwerking van afvalstoffen"},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"indien aan beide volgende voorwaarden is\nvoldaan :\nde opslag gebeurt bij de\neindverkoper, tussenhandelaar,\nproducent of invoerder van de\nstoffen;\nde opslag gebeurt in functie van\neen georganiseerde regelmatige\nafvoer van de afvalstoffen, tenzij\nanders bepaald in deze bijlage.\nDeze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek."},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"Hergebruikcentra voor EEA waar\nuitsluitend afgedankte EEA die een\nvisuele voorselectie op herbruikbaarheid\nhebben ondergaan,\nworden opgeslagen, gesorteerd, getest\nen, als dat nodig is, worden gereinigd\nen/of hersteld, zijn geen inrichtingen voor\nde verwerking van afvalstoffen."},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"De opslag van afgedankte draagbare\nbatterijen, zoals gedefinieerd in het\nbesluit van de Vlaamse Regering van 17\nfebruari 2012 tot vaststelling van het\nVlaams reglement betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, op\neen inzamelpunt waar alleen"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"De opslag van heel kleine huishoudelijke\nafgedankte elektrische en elektronische\napparaten"},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"eindgebuikers ze kunnen inleveren, is\ngeen inrichting voor de verwerking van\nafvalstoffen als de afvalstoffen regelmatig\nvoor verwerking worden afgevoerd en als\ndat gekoppeld is aan educatieve acties\ninzake preventie."},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c8a950830e02e6b36ed5a30b","quote":"is geen inrichting voor de verwerking van\nafvalstoffen als er cumulatief aan de\nvolgende voorwaarden wordt voldaan"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d0c7c382adf80a2f7016b99","quote":"De hieronder genoemde drempelwaarden\nhebben in het algemeen betrekking op de\nproductiecapaciteit, op het vermogen, of\nop de opslagcapaciteit. Wanneer de\nexploitant in dezelfde milieutechnische\neenheid verscheidene activiteiten van\ndezelfde rubriek verricht, worden de\ncapaciteiten van de activiteiten bij elkaar\nopgeteld.\nOpslagcapaciteit : waar opslagcapaciteit\nwordt gebruikt, wordt de som bedoeld\nvan alle capaciteiten voor opslag van de\nverschillende soorten afvalstoffen"},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-5db72949b5e6899066798ef4","quote":"(Er kan een overlapping zijn met\nandere subrubrieken van rubriek 2.)"},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-41aa36736058a80c40139ec6","quote":"2.4.6. Ondergrondse opslag van 1 N,O,W,T,X A P J B,S\ngevaarlijke afvalstoffen met een"},{"id":"e26","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e992666088291256422b8b12","quote":"totale capaciteit van meer dan 50\nton."}],"actor":{"text":"Installation matching archived rubric 2.4.6.: Ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015. The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]},{"text":"Thresholds: under the remarks of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list, the thresholds generally refer to production capacity, power or storage capacity. If the operator carries out several activities of the same rubric in the same environmental-technical unit, their capacities are added up. Storage capacity means the sum of all capacities for storing the different kinds of waste. The list adds that rows of 2.4 can overlap with other subrubrics of rubric 2.","evidenceIds":["e7","e23","e24"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Exceptions of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not installations for processing waste: (a) provisional storage, and dismantling, splitting, cutting, pressing and/or sawing, of waste at the place of production, before any collection, if the storage and the mechanical treatment take place in function of an organised removal of the waste, unless that list provides otherwise; (b) storage of waste that arises from an acceptance duty, a take-back duty or voluntary take-back, if it is kept at the final seller, intermediary, producer or importer of the substances and in function of an organised, regular removal, unless that list provides otherwise (it can then be classified under another rubric). Further exceptions, each with its own conditions, concern collection points for discarded portable batteries, reuse centres for discarded electrical equipment, and short collection campaigns for very small household appliances. Row 2.4.6 itself has no remark or exception.","evidenceIds":["e7","e15","e16","e17","e18","e19","e21","e20","e22","e25","e26"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 0, row 17 (global row 168); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check the operative schedule (Articles 61–62 as applicable), Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation is inferred.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. The introduction to that list says that research and development activities and the testing of new products and processes are deemed not classified under rubrics marked X, as this one is. That rule stands outside the rubric description, so whether footnote (4) applies it here is UNKNOWN.","LR5 improvement 2026-12-25: the exceptions of rubric 2 and the rule for adding up capacities were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"],"note":"Start of the archived Codex Vlaanderen version of Art. 21 of VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row and legend are quoted from the version of 1 April 2019. The footnotes are quoted from an annex version of 1 February 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-3297f3f8-6298-4292-b78b-fafb06697d4c

- inputSha256: `f7efe43d81c7d143030abae3e6a72af7c29096ddf80c0732087dfd004fdcf7b7`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d23f48e03108987045f06718 (cited), flemish-vlarebo-2007/p-3aef641f254c64256eea8db5 (cited), flemish-vlarebo-2007/p-c46ec4e4f05399fc1732b2a6 (cited), flemish-vlarebo-2007/p-a249b21d6fdfbe865b6c3455 (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-e8927e5b7f1f2065c06f7b6a (context), ovam-vlarem-i-annex1-2015-05-31/p-c071c72be889963d6d2cd669 (cited), ovam-vlarem-i-annex1-2015-05-31/p-b39f9caca83ab5eeea53d686 (cited), ovam-vlarem-i-annex1-2015-05-31/p-004f6d790b6f12f6b602326e (cited), ovam-vlarem-i-annex1-2015-05-31/p-c8a950830e02e6b36ed5a30b (cited), ovam-vlarem-i-annex1-2015-05-31/p-a9fdd2090a4eafaf73620202 (context), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7d0c7c382adf80a2f7016b99 (cited), ovam-vlarem-i-annex1-2015-05-31/p-1cb9e8389b55678beb1987a4 (context), ovam-vlarem-i-annex1-2015-05-31/p-6107f8fe0d81754d5a8daa22 (context), ovam-vlarem-i-annex1-2015-05-31/p-75aebbc7bba84bf0f7792090 (cited), ovam-vlarem-i-annex1-2015-05-31/p-0e685d54fee116cc613611b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3297f3f8-6298-4292-b78b-fafb06697d4c","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 2.2.1 c), storage and sorting of non-hazardous waste including construction and demolition waste, category A up to 100 tonnes and B above","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en nuttige toepassing van afvalstoffen"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"2.2.1."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en sortering van:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"c)"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"niet gevaarlijke afvalstoffen bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw en sloopafval, met een opslagcapaciteit van:"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"1°"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"maximaal 100 ton"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"2°"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 100 ton"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e26","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e27","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"Uitzonderingen:\nDe voorlopige opslag en het demonteren,\nklieven, knippen, persen en / of zagen\nvan afvalstoffen op de plaats van de\nproductie, voorafgaand aan elke\ninzameling, zijn geen inrichtingen voor\nhet verwerken van afvalstoffen indien de\nopslag en de mechanische behandeling\ngebeuren in functie van een\ngeorganiseerde afvoer van afvalstoffen,\ntenzij anders bepaald in deze bijlage."},{"id":"e28","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"De opslag van afvalstoffen die ontstaan\nuit de aanvaardingsplicht of\nterugnameplicht of de vrijwillige\nterugname van stoffen, is geen inrichting\nvoor de verwerking van afvalstoffen"},{"id":"e29","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"indien aan beide volgende voorwaarden is\nvoldaan :\nde opslag gebeurt bij de\neindverkoper, tussenhandelaar,\nproducent of invoerder van de\nstoffen;\nde opslag gebeurt in functie van\neen georganiseerde regelmatige\nafvoer van de afvalstoffen, tenzij\nanders bepaald in deze bijlage.\nDeze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek."},{"id":"e30","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"Hergebruikcentra voor EEA waar\nuitsluitend afgedankte EEA die een\nvisuele voorselectie op herbruikbaarheid\nhebben ondergaan,\nworden opgeslagen, gesorteerd, getest\nen, als dat nodig is, worden gereinigd\nen/of hersteld, zijn geen inrichtingen voor\nde verwerking van afvalstoffen."},{"id":"e31","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"De opslag van afgedankte draagbare\nbatterijen, zoals gedefinieerd in het\nbesluit van de Vlaamse Regering van 17\nfebruari 2012 tot vaststelling van het\nVlaams reglement betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, op\neen inzamelpunt waar alleen"},{"id":"e32","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"De opslag van heel kleine huishoudelijke\nafgedankte elektrische en elektronische\napparaten"},{"id":"e33","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"eindgebuikers ze kunnen inleveren, is\ngeen inrichting voor de verwerking van\nafvalstoffen als de afvalstoffen regelmatig\nvoor verwerking worden afgevoerd en als\ndat gekoppeld is aan educatieve acties\ninzake preventie."},{"id":"e34","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c8a950830e02e6b36ed5a30b","quote":"is geen inrichting voor de verwerking van\nafvalstoffen als er cumulatief aan de\nvolgende voorwaarden wordt voldaan"},{"id":"e35","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d0c7c382adf80a2f7016b99","quote":"De hieronder genoemde drempelwaarden\nhebben in het algemeen betrekking op de\nproductiecapaciteit, op het vermogen, of\nop de opslagcapaciteit. Wanneer de\nexploitant in dezelfde milieutechnische\neenheid verscheidene activiteiten van\ndezelfde rubriek verricht, worden de\ncapaciteiten van de activiteiten bij elkaar\nopgeteld.\nOpslagcapaciteit : waar opslagcapaciteit\nwordt gebruikt, wordt de som bedoeld\nvan alle capaciteiten voor opslag van de\nverschillende soorten afvalstoffen"},{"id":"e36","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-0fba26945ce5940abec23440","quote":"afvalstoffen overeenkomstig het decreet\nvan 23 december 2011 betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen\n(Materialendecreet)"},{"id":"e37","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-75aebbc7bba84bf0f7792090","quote":"Sorteren is de afvalstoffen manueel of\nmet lichte gereedschappen soort bij soort\nvoegen. Indien het sorteren deel is van\nandere ingedeelde handelingen op\nafvalstoffen, valt 2.2.1 weg"}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 2.2.1 c). The table classifies installations; it does not name a contractor.","evidenceIds":["e2","e3","e5","e13"]},"action":{"text":"The archived table lists category A for a storage capacity of at most 100 tonnes and category B above 100 tonnes.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e13","e20","e21"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e16","e17","e18","e19"]},{"text":"The parent rubric covers installations for the processing of waste under the decree of 2 July 1981 and its implementing decrees. The sub-rubric is storage and sorting within \"storage and useful application of waste\". That is the wording of Annex I; the VLAREM I list of 31 May 2015 names the Materials Decree of 23 December 2011 instead.","evidenceIds":["e12","e1","e3","e36"]},{"text":"The waste is non-hazardous and consists of paper and cardboard, wood, textile, plastics, metal, glass, rubber, or construction and demolition waste.","evidenceIds":["e4","e5"]},{"text":"Thresholds: under the remarks of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list, the thresholds generally refer to production capacity, power or storage capacity. If the operator carries out several activities of the same rubric in the same environmental-technical unit, their capacities are added up. Storage capacity means the sum of all capacities for storing the different kinds of waste.","evidenceIds":["e19","e35"]},{"text":"Remark of row 2.2.1 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: sorting is putting waste together kind by kind, by hand or with light tools. If the sorting is part of other classified operations on waste, 2.2.1 does not apply (\"valt 2.2.1 weg\").","evidenceIds":["e19","e37"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e22","e23","e24","e25","e26"]},{"text":"Exceptions of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not installations for processing waste: (a) provisional storage, and dismantling, splitting, cutting, pressing and/or sawing, of waste at the place of production, before any collection, if the storage and the mechanical treatment take place in function of an organised removal of the waste, unless that list provides otherwise; (b) storage of waste that arises from an acceptance duty, a take-back duty or voluntary take-back, if it is kept at the final seller, intermediary, producer or importer of the substances and in function of an organised, regular removal, unless that list provides otherwise (it can then be classified under another rubric). Further exceptions, each with its own conditions, concern collection points for discarded portable batteries, reuse centres for discarded electrical equipment, and short collection campaigns for very small household appliances.","evidenceIds":["e19","e27","e28","e29","e30","e31","e33","e32","e34"]}],"timing":[{"text":"Annex I legend: category A: exploratory soil investigation at transfer, closure and bankruptcy and every twenty years; category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years.","evidenceIds":["e14","e15"]}],"quantities":[{"text":"Storage capacity of at most 100 tonnes: category A.","evidenceIds":["e6","e7","e8"]},{"text":"Storage capacity of more than 100 tonnes: category B.","evidenceIds":["e9","e10","e11"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 16 and 19 to 21).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","No general duty for a construction site or a contractor follows from this row. The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. At row 2.1.1 that list also says that certain storage of inert construction and demolition waste \"is geen inrichting voor het verwerken van afvalstoffen\" (is not an installation for processing waste). Whether that also matters for this row is UNKNOWN; see lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133.","Inert waste (2.2.1 a), other non-hazardous waste (2.2.1 d) and hazardous waste (2.2.1 e) are other rows. How mixed loads or inert demolition waste are split between a) and c) is not settled by the annex.","The same row appears in another archived version of the annex for rubric 2 (from 1 February 2016).","LR5 improvement 2026-12-25: the exceptions of rubric 2, the remark on sorting and the rule for adding up capacities were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e20"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000094

- inputSha256: `81af3a2db52f5893c1b789fd96fb5afd75f6eda07c71dd86649c6b39fd416963`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-173acca20b88f796baccbcc9 (context), flemish-vlarebo-2007/p-9aff58caeb21fa7f9a20e3b5 (cited), flemish-vlarebo-2007/p-b2f2d146a4f31e42005d325c (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), ovam-vlarem-i-annex1-2015-05-31/p-de36f2c950e8477374be3ebf (context), ovam-vlarem-i-annex1-2015-05-31/p-1cb9e8389b55678beb1987a4 (cited), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000094","kind":"threshold","title":"VLAREBO Annex I, historical rubric 1.2, for risk installations whose operation began before 1 June 2015 and that art. 21 does not exclude: storage of natural pitch, tar, asphalt, pitch and similar substances above 5,000 kg is category A, except temporary storage on a construction site","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-9aff58caeb21fa7f9a20e3b5","versionId":"1540185","versionStart":"2014-10-04","quote":"1.2. Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e12","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e13","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-1cb9e8389b55678beb1987a4","quote":"1.2. Opslagplaats voor aardpek, teer, asfalt, 2 A\npek en dergelijke stoffen van meer dan\n5.000 kg\nUitzondering : de tijdelijke opslag op een\nbouwplaats is niet ingedeeld."}],"actor":{"text":"The operator (exploitant) of a storage site for natural pitch (aardpek), tar, asphalt, pitch and similar substances described by historical rubric 1.2 of VLAREBO Annex I, and the transferor of risk land on which it is or was located.","evidenceIds":["e1","e2","e10"]},"action":{"text":"Annex I assigns category A: under the Annex I legend an orienting soil investigation is required, in accordance with the Soil Decree and VLAREBO, at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e14","e15"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk installations whose operation (exploitatie) began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version from 12 February 2024; Annex I heading, version from 1 April 2019).","evidenceIds":["e2","e3"]},{"text":"For risk installations whose operation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (art. 21, first paragraph, 2°), not Annex I; that column was not read, so this record states nothing about such installations (UNKNOWN).","evidenceIds":["e4"]},{"text":"The rubric number is only indicative and refers to the VLAREM I annex 1 classification list as in force on 31 May 2015; a later change of that list does not affect the operator's and transferor's obligations under the Soil Decree or VLAREBO (Annex I footnote (1)).","evidenceIds":["e10"]}],"exceptions":[{"text":"Not regarded as risk installations for the Soil Decree and VLAREBO (art. 21, second paragraph): installations closed before 11 February 1946.","evidenceIds":["e5"]},{"text":"Not regarded as risk installations (art. 21, second paragraph): temporary installations and activities of DABM art. 5.1.1, 11° (installations and activities designated by the Flemish Government, used on a temporary basis for at most one year when linked to a construction site (bouwwerf) or at most three months otherwise, whose operation has no lasting effects on people and the environment), and mobile or movable installations or activities of DABM art. 5.1.1, 10° (designated by the Flemish Government, deployable at different locations by their nature). Which installations the Flemish Government has designated was not read (UNKNOWN).","evidenceIds":["e6","e7","e12","e13"]},{"text":"Not regarded as risk installations (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and installations within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e8","e9"]},{"text":"Exception of rubric 1.2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: temporary storage on a construction site (bouwplaats) is not classified. The list gives no maximum duration. This exception is separate from the exclusion of temporary installations in art. 21, second paragraph.","evidenceIds":["e11","e16"]}],"timing":[{"text":"Orienting soil investigation at transfer, closure and bankruptcy, and every twenty years (Annex I legend A).","evidenceIds":["e14"]}],"quantities":[{"text":"More than 5,000 kg.","evidenceIds":["e1","e15"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","The Annex I category does not by itself fix an actual investigation due date or decide whether a transfer needs a new investigation; see VLAREBO arts. 61-62 (periodic schedules; records lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a and lk-7f3e39cc-e918-4491-a7e2-f38299378b16), art. 64 (transfer exemptions; lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad) and the Soil Decree.","The former duplicate record lk-41a60194-8155-41d2-a18a-cf3f41714895 (same Annex I row, rubric 1.2, category A) is merged into this record (MERGED_FROM) and kept as history only.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. It does not say when storage on a construction site stops being temporary.","Annex I from the fragment cited as e1 and the consolidated version 1356683 (from 1 April 2019, no later version archived); art. 21 from version 1494946 (from 12 February 2024). Column 8 of the DABM classification list, for later installations, was not read.","A mass above 5,000 kg does not by itself establish category A: the installation must also fall within the rubric description, the art. 21 scope and neither the art. 21 exclusions nor the construction-site exception of the rubric.","LR5 improvement 2026-12-25: the exception for temporary storage on a construction site was added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"relationships":[{"type":"MERGED_FROM","target":"lk-41a60194-8155-41d2-a18a-cf3f41714895","evidenceIds":["e1","e15"],"note":"lk-41a60194-8155-41d2-a18a-cf3f41714895 stated the same VLAREBO Annex I row (rubric 1.2, category A) from the consolidated Annex I version 1356683; same wording and category as the fragment cited here. Merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e12"],"note":"Latest start among the quoted parts: art. 5.1.1 of the Flemish decree of 5 April 1995 on environmental policy, which defines the excluded temporary and mobile installations, is archived in the version from 3 November 2026. The quoted parts of VLAREBO start earlier (annex I at the latest on 1 April 2019, art. 21 on 12 February 2024), so the classification itself probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000106

- inputSha256: `bdb498b25b17251a6d2b4afc78f30e8fb60cd6c45482be7e450d71e32c1caa68`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-3a3cdf867b23d11a83f77919 (context), flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (cited), flemish-vlarebo-2007/p-2a3db7343f2b9138aa331d20 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), ovam-vlarem-i-annex1-2015-05-31/p-e8927e5b7f1f2065c06f7b6a (context), ovam-vlarem-i-annex1-2015-05-31/p-c071c72be889963d6d2cd669 (cited), ovam-vlarem-i-annex1-2015-05-31/p-b39f9caca83ab5eeea53d686 (cited), ovam-vlarem-i-annex1-2015-05-31/p-004f6d790b6f12f6b602326e (cited), ovam-vlarem-i-annex1-2015-05-31/p-c8a950830e02e6b36ed5a30b (cited), ovam-vlarem-i-annex1-2015-05-31/p-a9fdd2090a4eafaf73620202 (context), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (context), ovam-vlarem-i-annex1-2015-05-31/p-7d0c7c382adf80a2f7016b99 (cited), ovam-vlarem-i-annex1-2015-05-31/p-d1aa1305f4c36b2ef425e44e (cited), ovam-vlarem-i-annex1-2015-05-31/p-049449ca54e47bbb777981c6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-483f30b3fafe85052edd2b50 (cited), ovam-vlarem-i-annex1-2015-05-31/p-224d685c9ae8b181f8c1eea0 (cited), ovam-vlarem-i-annex1-2015-05-31/p-6107f8fe0d81754d5a8daa22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000106","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 2, such as provisional storage at the place of production in function of an organised removal), rubric 2.1.2: storage and transshipment of waste not linked to processing with a storage capacity above 1 tonne, either for waste that may also include bonded asbestos waste (b) or for bonded asbestos-cement or other asbestos-containing building-material waste (c), is category A (orienting soil investigation at transfer, closure and bankruptcy and every twenty years, per art. 62)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"2.1.2. Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:\nb) meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten A\nc) meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e13","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"Uitzonderingen:\nDe voorlopige opslag en het demonteren,\nklieven, knippen, persen en / of zagen\nvan afvalstoffen op de plaats van de\nproductie, voorafgaand aan elke\ninzameling, zijn geen inrichtingen voor\nhet verwerken van afvalstoffen indien de\nopslag en de mechanische behandeling\ngebeuren in functie van een\ngeorganiseerde afvoer van afvalstoffen,\ntenzij anders bepaald in deze bijlage."},{"id":"e14","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"De opslag van afvalstoffen die ontstaan\nuit de aanvaardingsplicht of\nterugnameplicht of de vrijwillige\nterugname van stoffen, is geen inrichting\nvoor de verwerking van afvalstoffen"},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"indien aan beide volgende voorwaarden is\nvoldaan :\nde opslag gebeurt bij de\neindverkoper, tussenhandelaar,\nproducent of invoerder van de\nstoffen;\nde opslag gebeurt in functie van\neen georganiseerde regelmatige\nafvoer van de afvalstoffen, tenzij\nanders bepaald in deze bijlage.\nDeze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek."},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"Hergebruikcentra voor EEA waar\nuitsluitend afgedankte EEA die een\nvisuele voorselectie op herbruikbaarheid\nhebben ondergaan,\nworden opgeslagen, gesorteerd, getest\nen, als dat nodig is, worden gereinigd\nen/of hersteld, zijn geen inrichtingen voor\nde verwerking van afvalstoffen."},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"De opslag van afgedankte draagbare\nbatterijen, zoals gedefinieerd in het\nbesluit van de Vlaamse Regering van 17\nfebruari 2012 tot vaststelling van het\nVlaams reglement betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, op\neen inzamelpunt waar alleen"},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"De opslag van heel kleine huishoudelijke\nafgedankte elektrische en elektronische\napparaten"},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"eindgebuikers ze kunnen inleveren, is\ngeen inrichting voor de verwerking van\nafvalstoffen als de afvalstoffen regelmatig\nvoor verwerking worden afgevoerd en als\ndat gekoppeld is aan educatieve acties\ninzake preventie."},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c8a950830e02e6b36ed5a30b","quote":"is geen inrichting voor de verwerking van\nafvalstoffen als er cumulatief aan de\nvolgende voorwaarden wordt voldaan"},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d0c7c382adf80a2f7016b99","quote":"De hieronder genoemde drempelwaarden\nhebben in het algemeen betrekking op de\nproductiecapaciteit, op het vermogen, of\nop de opslagcapaciteit. Wanneer de\nexploitant in dezelfde milieutechnische\neenheid verscheidene activiteiten van\ndezelfde rubriek verricht, worden de\ncapaciteiten van de activiteiten bij elkaar\nopgeteld.\nOpslagcapaciteit : waar opslagcapaciteit\nwordt gebruikt, wordt de som bedoeld\nvan alle capaciteiten voor opslag van de\nverschillende soorten afvalstoffen"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-d1aa1305f4c36b2ef425e44e","quote":"De opslag en overslag van dierlijke\nbijproducten die worden beschouwd als\nafvalstoffen zoals bedoeld in hetdecreet\nvan 23 december 2011 betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, zijn\ningedeeld onder de subrubriek 2.2.4 en"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-049449ca54e47bbb777981c6","quote":"vallen niet onder deze subrubriek 2.1."},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-483f30b3fafe85052edd2b50","quote":"(overslag van\nafvalstoffen is het bijeenvoegen van\ngelijksoortige afvalstoffen in grotere"},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-224d685c9ae8b181f8c1eea0","quote":"recipiënten en/of transportmiddelen met\nhet oog op een rendabeler transport\nervan):\na) maximaal 1 ton 2 O, T [...]"}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment for storage and transshipment of waste not linked to processing under rubric 2.1.2, in either of two alternative subrubrics: b) storage capacity above 1 tonne for waste that may also include asbestos waste as in c); c) storage capacity above 1 tonne for asbestos waste consisting of asbestos cement or other asbestos-containing building materials in which asbestos is present in bonded form. The in-force row lists no subrubric a).","evidenceIds":["e1","e3"]},"action":{"text":"Category A for subrubric b) and for subrubric c), each above 1 tonne storage capacity. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. The operative periodic schedules are in art. 62 (A) and art. 61 (B).","evidenceIds":["e1","e2","e5","e12"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e6"]},{"text":"Thresholds: under the remarks of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list, the thresholds generally refer to production capacity, power or storage capacity. If the operator carries out several activities of the same rubric in the same environmental-technical unit, their capacities are added up. Storage capacity means the sum of all capacities for storing the different kinds of waste. In row 2.1.2 transshipment (overslag) means bringing together similar waste in larger containers and/or means of transport for more economical transport; band a), at most 1 tonne, has no soil category in the list.","evidenceIds":["e4","e21","e24","e25"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"The rubric number refers to the VLAREM I list as in force on 31 May 2015 and is only indicative (footnote 1). The remarks, explanations and exceptions of the corresponding rubric of that list apply correspondingly (footnote 4); they are stated in the next entry and in the conditions.","evidenceIds":["e3","e4"]},{"text":"Exceptions of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not installations for processing waste: (a) provisional storage, and dismantling, splitting, cutting, pressing and/or sawing, of waste at the place of production, before any collection, if the storage and the mechanical treatment take place in function of an organised removal of the waste, unless that list provides otherwise; (b) storage of waste that arises from an acceptance duty, a take-back duty or voluntary take-back, if it is kept at the final seller, intermediary, producer or importer of the substances and in function of an organised, regular removal, unless that list provides otherwise (it can then be classified under another rubric). Further exceptions, each with its own conditions, concern collection points for discarded portable batteries, reuse centres for discarded electrical equipment, and short collection campaigns for very small household appliances. Animal by-products regarded as waste are classified under 2.2.4, not under 2.1.","evidenceIds":["e4","e13","e14","e15","e16","e17","e19","e18","e20","e22","e23"]}],"timing":[{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e2"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e12"]}],"quantities":[{"text":"Storage capacity more than 1 tonne (subrubric b) or c)).","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","Annex I row from version 1540429 (from 1 February 2016); art. 21 from version 1494946 (from 12 February 2024); art. 62 from version 1553778 (from 6 December 2026). Column 8 of the classification list of DABM art. 5.2.1, § 1 and DABM art. 5.1.1, 10° and 11° (meaning of temporary and mobile establishments) were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. For a construction company the row rarely applies to site work, since temporary and mobile establishments or activities are excluded by art. 21; it can apply to a permanent yard or workshop begun before 1 June 2015.","Storage of asbestos waste on the site where demolition or renovation works produce it can fall under exception (a) of rubric 2 if it meets the conditions stated there. It may also be a temporary activity excluded by art. 21, second paragraph, 2°; whether it is depends on DABM art. 5.1.1, 11°, which was not read.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. At row 2.1.1 that list also says that certain storage of inert construction and demolition waste \"is geen inrichting voor het verwerken van afvalstoffen\" (is not an installation for processing waste). Whether that also matters for this row is UNKNOWN; see lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133.","LR5 improvement 2026-12-25: the exceptions of rubric 2 and the rule for adding up capacities were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e12"],"note":"Start of the archived Codex Vlaanderen version of Art. 62, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000107

- inputSha256: `1541cea73ed2a7a086d2f357a31b6677b55f51d241990843c8501c52ff433e29`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-3a3cdf867b23d11a83f77919 (context), flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (cited), flemish-vlarebo-2007/p-2a3db7343f2b9138aa331d20 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), ovam-vlarem-i-annex1-2015-05-31/p-e8927e5b7f1f2065c06f7b6a (context), ovam-vlarem-i-annex1-2015-05-31/p-c071c72be889963d6d2cd669 (cited), ovam-vlarem-i-annex1-2015-05-31/p-b39f9caca83ab5eeea53d686 (cited), ovam-vlarem-i-annex1-2015-05-31/p-004f6d790b6f12f6b602326e (cited), ovam-vlarem-i-annex1-2015-05-31/p-c8a950830e02e6b36ed5a30b (cited), ovam-vlarem-i-annex1-2015-05-31/p-a9fdd2090a4eafaf73620202 (context), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (context), ovam-vlarem-i-annex1-2015-05-31/p-7d0c7c382adf80a2f7016b99 (cited), ovam-vlarem-i-annex1-2015-05-31/p-483f30b3fafe85052edd2b50 (context), ovam-vlarem-i-annex1-2015-05-31/p-224d685c9ae8b181f8c1eea0 (cited), ovam-vlarem-i-annex1-2015-05-31/p-6107f8fe0d81754d5a8daa22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000107","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 2, such as provisional storage at the place of production in function of an organised removal), rubric 2.1.3: an intermediate storage site for excavated soil that does not meet a use under the Soil Decree and VLAREBO is category O up to 10,000 m3 capacity (orienting soil investigation at transfer, closure and bankruptcy) and category A above 10,000 m3 (also every twenty years, per art. 62)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"2.1.3. Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan een toepassing als vermeld in het Bodemdecreet en het Vlarebo.\n1° met een capaciteit van maximaal 10.000 m3 O\n2° met een capaciteit van meer dan 10.000 m3 A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e14","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"Uitzonderingen:\nDe voorlopige opslag en het demonteren,\nklieven, knippen, persen en / of zagen\nvan afvalstoffen op de plaats van de\nproductie, voorafgaand aan elke\ninzameling, zijn geen inrichtingen voor\nhet verwerken van afvalstoffen indien de\nopslag en de mechanische behandeling\ngebeuren in functie van een\ngeorganiseerde afvoer van afvalstoffen,\ntenzij anders bepaald in deze bijlage."},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"De opslag van afvalstoffen die ontstaan\nuit de aanvaardingsplicht of\nterugnameplicht of de vrijwillige\nterugname van stoffen, is geen inrichting\nvoor de verwerking van afvalstoffen"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"indien aan beide volgende voorwaarden is\nvoldaan :\nde opslag gebeurt bij de\neindverkoper, tussenhandelaar,\nproducent of invoerder van de\nstoffen;\nde opslag gebeurt in functie van\neen georganiseerde regelmatige\nafvoer van de afvalstoffen, tenzij\nanders bepaald in deze bijlage.\nDeze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek."},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"Hergebruikcentra voor EEA waar\nuitsluitend afgedankte EEA die een\nvisuele voorselectie op herbruikbaarheid\nhebben ondergaan,\nworden opgeslagen, gesorteerd, getest\nen, als dat nodig is, worden gereinigd\nen/of hersteld, zijn geen inrichtingen voor\nde verwerking van afvalstoffen."},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"De opslag van afgedankte draagbare\nbatterijen, zoals gedefinieerd in het\nbesluit van de Vlaamse Regering van 17\nfebruari 2012 tot vaststelling van het\nVlaams reglement betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, op\neen inzamelpunt waar alleen"},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"De opslag van heel kleine huishoudelijke\nafgedankte elektrische en elektronische\napparaten"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"eindgebuikers ze kunnen inleveren, is\ngeen inrichting voor de verwerking van\nafvalstoffen als de afvalstoffen regelmatig\nvoor verwerking worden afgevoerd en als\ndat gekoppeld is aan educatieve acties\ninzake preventie."},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c8a950830e02e6b36ed5a30b","quote":"is geen inrichting voor de verwerking van\nafvalstoffen als er cumulatief aan de\nvolgende voorwaarden wordt voldaan"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d0c7c382adf80a2f7016b99","quote":"De hieronder genoemde drempelwaarden\nhebben in het algemeen betrekking op de\nproductiecapaciteit, op het vermogen, of\nop de opslagcapaciteit. Wanneer de\nexploitant in dezelfde milieutechnische\neenheid verscheidene activiteiten van\ndezelfde rubriek verricht, worden de\ncapaciteiten van de activiteiten bij elkaar\nopgeteld.\nOpslagcapaciteit : waar opslagcapaciteit\nwordt gebruikt, wordt de som bedoeld\nvan alle capaciteiten voor opslag van de\nverschillende soorten afvalstoffen"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-224d685c9ae8b181f8c1eea0","quote":"2.1.3. Tussentijdse opslagplaats voor\nuitgegraven bodem die niet voldoet aan\neen toepassing als vermeld in het\nBodemdecreet en het Vlarebo.\nBijhorende beperkte mechanische\nactiviteiten, zoals het sorteren en/of\nzeven van uitgegraven bodem zijn\nbegrepen in deze rubriek"}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an intermediate storage site (tussentijdse opslagplaats) for excavated soil that does not meet a use as referred to in the Soil Decree and the VLAREBO, under rubric 2.1.3.","evidenceIds":["e1","e4"]},"action":{"text":"Category O for a capacity of at most 10,000 m3; category A for a capacity of more than 10,000 m3. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. The operative periodic schedules are in art. 62 (A) and art. 61 (B).","evidenceIds":["e1","e2","e3","e6","e13"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e6"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e7"]},{"text":"Thresholds: under the remarks of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list, the thresholds generally refer to production capacity, power or storage capacity. If the operator carries out several activities of the same rubric in the same environmental-technical unit, their capacities are added up. Storage capacity means the sum of all capacities for storing the different kinds of waste. In row 2.1.3 the related limited mechanical activities, such as sorting and/or sieving excavated soil, are included in the rubric.","evidenceIds":["e5","e22","e23"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e9","e10"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e11","e12"]},{"text":"The rubric number refers to the VLAREM I list as in force on 31 May 2015 and is only indicative (footnote 1). The remarks, explanations and exceptions of the corresponding rubric of that list apply correspondingly (footnote 4); they are stated in the next entry and in the conditions.","evidenceIds":["e4","e5"]},{"text":"Exceptions of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not installations for processing waste: (a) provisional storage, and dismantling, splitting, cutting, pressing and/or sawing, of waste at the place of production, before any collection, if the storage and the mechanical treatment take place in function of an organised removal of the waste, unless that list provides otherwise; (b) storage of waste that arises from an acceptance duty, a take-back duty or voluntary take-back, if it is kept at the final seller, intermediary, producer or importer of the substances and in function of an organised, regular removal, unless that list provides otherwise (it can then be classified under another rubric). Further exceptions, each with its own conditions, concern collection points for discarded portable batteries, reuse centres for discarded electrical equipment, and short collection campaigns for very small household appliances.","evidenceIds":["e5","e14","e15","e16","e17","e18","e20","e19","e21"]}],"timing":[{"text":"Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O.","evidenceIds":["e2"]},{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e3"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e13"]}],"quantities":[{"text":"At most 10,000 m3: O; more than 10,000 m3: A.","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","Annex I row from version 1540429 (from 1 February 2016); art. 21 from version 1494946 (from 12 February 2024); art. 62 from version 1553778 (from 6 December 2026). Column 8 of the classification list of DABM art. 5.2.1, § 1 and DABM art. 5.1.1, 10° and 11° (meaning of temporary and mobile establishments) were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. For a construction company the row rarely applies to site work, since temporary and mobile establishments or activities are excluded by art. 21; it can apply to a permanent yard or workshop begun before 1 June 2015.","This record covers only the annex I soil-investigation category. The earth-moving (grondverzet) chapter of VLAREBO separately defines an intermediate storage site (art. 158, 9°) and regulates its registration with a recognised soil management organisation, acceptance of soil materials and transport documents (e.g. arts. 174/1, 175, 183); those duties are not stated here and the category alone does not establish when a site-bound temporary soil storage is itself a risk establishment (see the art. 21 exclusion of temporary establishments and activities).","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. Row 2.1.3 has no exception of its own there. Whether a soil depot on the site of the excavation counts as provisional storage at the place of production in function of an organised removal is not decided here.","LR5 improvement 2026-12-25: the exceptions of rubric 2, the remark on sorting and sieving and the rule for adding up capacities were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e13"],"note":"Start of the archived Codex Vlaanderen version of Art. 62, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000108

- inputSha256: `ab95b2594dffd816a6cfb2a16f9954f166803d06097f0d8ddc4f38fb7d7846ed`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-864ee21f1c7656767cdd93b1 (cited), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (cited), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-3a3cdf867b23d11a83f77919 (context), flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (cited), flemish-vlarebo-2007/p-2a3db7343f2b9138aa331d20 (context), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), flemish-vlarebo-2007/p-5cade6f85b76336e5eb0d9e0 (context), flemish-vlarebo-2007/p-7070783f5b21753df632941f (cited), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context), flemish-vlarebo-2007/p-65bea184d5d14c0141525a99 (context), flemish-vlarebo-2007/p-6c42be50ae432ae1e943743f (cited), flemish-vlarebo-2007/p-068d7820ee369a04e469000a (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-b1f580e7776e7b703968adb6 (context), ovam-vlarem-i-annex1-2015-05-31/p-e8927e5b7f1f2065c06f7b6a (context), ovam-vlarem-i-annex1-2015-05-31/p-c071c72be889963d6d2cd669 (cited), ovam-vlarem-i-annex1-2015-05-31/p-b39f9caca83ab5eeea53d686 (cited), ovam-vlarem-i-annex1-2015-05-31/p-004f6d790b6f12f6b602326e (cited), ovam-vlarem-i-annex1-2015-05-31/p-c8a950830e02e6b36ed5a30b (cited), ovam-vlarem-i-annex1-2015-05-31/p-a9fdd2090a4eafaf73620202 (context), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7d0c7c382adf80a2f7016b99 (cited), ovam-vlarem-i-annex1-2015-05-31/p-171c1347c2633d9c49fa57a2 (context), ovam-vlarem-i-annex1-2015-05-31/p-5db72949b5e6899066798ef4 (cited), ovam-vlarem-i-annex1-2015-05-31/p-bb4749adee7c2a1e75f84862 (context), ovam-vlarem-i-annex1-2015-05-31/p-1cb9e8389b55678beb1987a4 (context), ovam-vlarem-i-annex1-2015-05-31/p-1388f909bb42780d9a21314f (context), ovam-vlarem-i-annex1-2015-05-31/p-41aa36736058a80c40139ec6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e992666088291256422b8b12 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000108","kind":"threshold","title":"VLAREBO annex (list of risk establishments), rubric 2.4.4, for risk establishments whose exploitation began before 1 June 2015 and that neither art. 21 nor the exceptions of rubric 2 exclude: a landfill other than for inert waste that receives more than 10 tonnes per day or has a total capacity above 25,000 tonnes is category B (orienting soil investigation at transfer, closure and bankruptcy and every ten years, subject to the operative schedule and transfer exceptions)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ed03268162a6e284f069ec81","versionId":"1540429","versionStart":"2016-02-01","quote":"2.4.4. Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen. B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;\n2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.\nIn de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :\na) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;\nb) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;\n2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;\n3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;\n4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.\nHet nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"2.4.4."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-864ee21f1c7656767cdd93b1","versionId":"1540429","versionStart":"2016-02-01","quote":"2.4. Afvalbeheer in het kader van industriële emissies"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"Uitzonderingen:\nDe voorlopige opslag en het demonteren,\nklieven, knippen, persen en / of zagen\nvan afvalstoffen op de plaats van de\nproductie, voorafgaand aan elke\ninzameling, zijn geen inrichtingen voor\nhet verwerken van afvalstoffen indien de\nopslag en de mechanische behandeling\ngebeuren in functie van een\ngeorganiseerde afvoer van afvalstoffen,\ntenzij anders bepaald in deze bijlage."},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"De opslag van afvalstoffen die ontstaan\nuit de aanvaardingsplicht of\nterugnameplicht of de vrijwillige\nterugname van stoffen, is geen inrichting\nvoor de verwerking van afvalstoffen"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"indien aan beide volgende voorwaarden is\nvoldaan :\nde opslag gebeurt bij de\neindverkoper, tussenhandelaar,\nproducent of invoerder van de\nstoffen;\nde opslag gebeurt in functie van\neen georganiseerde regelmatige\nafvoer van de afvalstoffen, tenzij\nanders bepaald in deze bijlage.\nDeze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek."},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"Hergebruikcentra voor EEA waar\nuitsluitend afgedankte EEA die een\nvisuele voorselectie op herbruikbaarheid\nhebben ondergaan,\nworden opgeslagen, gesorteerd, getest\nen, als dat nodig is, worden gereinigd\nen/of hersteld, zijn geen inrichtingen voor\nde verwerking van afvalstoffen."},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"De opslag van afgedankte draagbare\nbatterijen, zoals gedefinieerd in het\nbesluit van de Vlaamse Regering van 17\nfebruari 2012 tot vaststelling van het\nVlaams reglement betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, op\neen inzamelpunt waar alleen"},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"De opslag van heel kleine huishoudelijke\nafgedankte elektrische en elektronische\napparaten"},{"id":"e26","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"eindgebuikers ze kunnen inleveren, is\ngeen inrichting voor de verwerking van\nafvalstoffen als de afvalstoffen regelmatig\nvoor verwerking worden afgevoerd en als\ndat gekoppeld is aan educatieve acties\ninzake preventie."},{"id":"e27","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c8a950830e02e6b36ed5a30b","quote":"is geen inrichting voor de verwerking van\nafvalstoffen als er cumulatief aan de\nvolgende voorwaarden wordt voldaan"},{"id":"e28","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d0c7c382adf80a2f7016b99","quote":"De hieronder genoemde drempelwaarden\nhebben in het algemeen betrekking op de\nproductiecapaciteit, op het vermogen, of\nop de opslagcapaciteit. Wanneer de\nexploitant in dezelfde milieutechnische\neenheid verscheidene activiteiten van\ndezelfde rubriek verricht, worden de\ncapaciteiten van de activiteiten bij elkaar\nopgeteld.\nOpslagcapaciteit : waar opslagcapaciteit\nwordt gebruikt, wordt de som bedoeld\nvan alle capaciteiten voor opslag van de\nverschillende soorten afvalstoffen"},{"id":"e29","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-5db72949b5e6899066798ef4","quote":"(Er kan een overlapping zijn met\nandere subrubrieken van rubriek 2.)"},{"id":"e30","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-0fba26945ce5940abec23440","quote":"afvalstoffen overeenkomstig het decreet\nvan 23 december 2011 betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen\n(Materialendecreet)"},{"id":"e31","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-41aa36736058a80c40139ec6","quote":"2.4.4. Stortplaatsen die meer dan 10 ton 1 G,O,T,X A P J,R B,S\nper dag ontvangen of een totale\ncapaciteit van meer dan 25.000 ton\nhebben, met uitzondering van\nstortplaatsen voor inerte\nafvalstoffen."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, a landfill other than an inert waste landfill classified under rubric 2.4.4 in the VLAREBO list of risk establishments.","evidenceIds":["e1","e3","e14","e15","e16"]},"action":{"text":"Category B for the specified capacity, for a risk establishment within art. 21 VLAREBO (annex I applies to establishments whose exploitation began before 1 June 2015): the Annex I legend provides for orienting investigation at transfer, closure and bankruptcy and every ten years, subject to the applicable Soil Decree and VLAREBO conditions, including the operative periodic schedule in art. 61 and transfer exceptions in art. 64 § 1.","evidenceIds":["e1","e2","e5","e12","e13"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e6"]},{"text":"Table context: row 2.4.4 sits under Annex I rubric 2 'Afvalstoffen' (establishments for the processing of waste under the decree of 2 July 1981 on the prevention and management of waste and its implementing decrees, as in force on 31 May 2015 under footnote (2)) and sub-heading 2.4 'Waste management in the context of industrial emissions'. That is the wording of Annex I; the VLAREM I list of 31 May 2015 names the Materials Decree of 23 December 2011 instead.","evidenceIds":["e18","e19","e30"]},{"text":"Thresholds: under the remarks of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list, the thresholds generally refer to production capacity, power or storage capacity. If the operator carries out several activities of the same rubric in the same environmental-technical unit, their capacities are added up. Storage capacity means the sum of all capacities for storing the different kinds of waste. The list adds that rows of 2.4 can overlap with other subrubrics of rubric 2.","evidenceIds":["e4","e28","e29"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"Exceptions of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not installations for processing waste: (a) provisional storage, and dismantling, splitting, cutting, pressing and/or sawing, of waste at the place of production, before any collection, if the storage and the mechanical treatment take place in function of an organised removal of the waste, unless that list provides otherwise; (b) storage of waste that arises from an acceptance duty, a take-back duty or voluntary take-back, if it is kept at the final seller, intermediary, producer or importer of the substances and in function of an organised, regular removal, unless that list provides otherwise (it can then be classified under another rubric). Further exceptions, each with its own conditions, concern collection points for discarded portable batteries, reuse centres for discarded electrical equipment, and short collection campaigns for very small household appliances. Row 2.4.4 itself has no exception other than landfills for inert waste.","evidenceIds":["e4","e20","e21","e22","e23","e24","e26","e25","e27","e31"]},{"text":"Art. 64 § 1 (version from 23 January 2025) exempts covered risk-land transfers from a new orienting investigation if no risk installation was present since signature of the most recent report, or if one was present and that signature is less than one year before transfer. A new investigation is nevertheless required for a spatial mismatch (unless the land is wholly within the investigated area or comprises investigated land plus land with no past or present risk installation), a changed destination type with a lower remediation standard, a damage event since signature, or a pre-report art. 21 first paragraph 3° risk installation unless the investigation dates after 12 February 2024. The exception is for transfer under Soil Decree arts. 29, 30 and 102, not a blanket waiver of periodic duties.","evidenceIds":["e13"]}],"timing":[{"text":"Orienting investigation at transfer, at closure, at bankruptcy and every ten years.","evidenceIds":["e2"]},{"text":"Art. 61 (version from 23 February 2017) requires the operator to undertake the first investigation at its own expense: before 31 December 2011 for operations started before 29 October 1995; before 31 December 2015 for operations started between 29 October 1995 and the decree's entry into force; for operations started after entry into force, within six years if no orienting investigation occurred in the preceding ten years, otherwise within ten years of commencement. Subsequently every ten years. These are the statutory terms; the actual due date requires the site history and other applicable provisions.","evidenceIds":["e12"]}],"quantities":[{"text":"More than 10 tonnes/day or total capacity more than 25,000 tonnes. Capacities of activities of the same rubric in the same environmental-technical unit are added up.","evidenceIds":["e1","e28"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","Annex I row from version 1540429 (from 1 February 2016), with the same row, category and legend in the consolidated Annex I 1356683 (from 1 April 2019); art. 21 from version 1494946 (from 12 February 2024); earlier versions were not compared. Column 8 of the classification list of DABM art. 5.2.1, § 1 was not read. For a construction company the record rarely applies, since temporary and mobile site establishments are excluded.","The Annex I legend does not establish a site's actual investigation deadline or whether a transfer requires a new investigation. Apply art. 61 and art. 64 § 1 on actual site history; art. 64 § 3 concerns the distinct Soil Decree art. 33bis § 2 investigation duty and is not claimed here.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. The introduction to that list says that research and development activities and the testing of new products and processes are deemed not classified under rubrics marked X, as this one is. That rule stands outside the rubric description, so whether footnote (4) applies it here is UNKNOWN.","LR5 improvement 2026-12-25: the exceptions of rubric 2 and the rule for adding up capacities were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"relationships":[{"type":"MERGED_FROM","target":"lk-e00f8af6-e41e-43e1-9533-45225bc65b26","evidenceIds":["e1","e14","e15","e16","e17"],"note":"lk-e00f8af6-e41e-43e1-9533-45225bc65b26 stated the same Annex I row 2.4.4. and category B from the consolidated Annex I 1356683; its row quotations are carried over here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e13"],"note":"Start of the archived Codex Vlaanderen version of Art. 64, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000109

- inputSha256: `7652b22e07449e256b4e33198ade74131ba0b84fbcfb2b11026f7ddb80ebbbf6`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-864ee21f1c7656767cdd93b1 (cited), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (cited), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-3a3cdf867b23d11a83f77919 (context), flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (cited), flemish-vlarebo-2007/p-2a3db7343f2b9138aa331d20 (context), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-65bea184d5d14c0141525a99 (context), flemish-vlarebo-2007/p-6c42be50ae432ae1e943743f (cited), flemish-vlarebo-2007/p-068d7820ee369a04e469000a (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-b1f580e7776e7b703968adb6 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), ovam-vlarem-i-annex1-2015-05-31/p-e8927e5b7f1f2065c06f7b6a (context), ovam-vlarem-i-annex1-2015-05-31/p-c071c72be889963d6d2cd669 (cited), ovam-vlarem-i-annex1-2015-05-31/p-b39f9caca83ab5eeea53d686 (cited), ovam-vlarem-i-annex1-2015-05-31/p-004f6d790b6f12f6b602326e (cited), ovam-vlarem-i-annex1-2015-05-31/p-c8a950830e02e6b36ed5a30b (cited), ovam-vlarem-i-annex1-2015-05-31/p-a9fdd2090a4eafaf73620202 (context), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7d0c7c382adf80a2f7016b99 (cited), ovam-vlarem-i-annex1-2015-05-31/p-171c1347c2633d9c49fa57a2 (context), ovam-vlarem-i-annex1-2015-05-31/p-5db72949b5e6899066798ef4 (cited), ovam-vlarem-i-annex1-2015-05-31/p-bb4749adee7c2a1e75f84862 (context), ovam-vlarem-i-annex1-2015-05-31/p-1cb9e8389b55678beb1987a4 (context), ovam-vlarem-i-annex1-2015-05-31/p-1388f909bb42780d9a21314f (context), ovam-vlarem-i-annex1-2015-05-31/p-41aa36736058a80c40139ec6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e992666088291256422b8b12 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000109","kind":"threshold","title":"VLAREBO annex (list of risk establishments), rubric 2.4.5, for risk establishments whose exploitation began before 1 June 2015 and that neither art. 21 nor the exceptions of rubric 2 exclude: temporary storage of hazardous waste above 50 tonnes (not 2.4.4, awaiting the treatments of 2.4.1, 2.4.2, 2.4.4 and 2.4.6, excluding temporary storage at the place of production before collection) is category B: an orienting soil investigation is required at transfer, closure and bankruptcy and every ten years","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ed03268162a6e284f069ec81","versionId":"1540429","versionStart":"2016-02-01","quote":"2.4.5. Tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4. vallen, in afwachting van de behandelingen, vermeld onder rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 , met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van productie die aan inzameling voorafgaat. B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"2.4.5."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"Tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4. vallen, in afwachting van de behandelingen, vermeld onder rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 , met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van productie die aan inzameling voorafgaat."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-864ee21f1c7656767cdd93b1","versionId":"1540429","versionStart":"2016-02-01","quote":"2.4. Afvalbeheer in het kader van industriële emissies"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"2° vervolgens periodiek om de tien jaar."},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"Uitzonderingen:\nDe voorlopige opslag en het demonteren,\nklieven, knippen, persen en / of zagen\nvan afvalstoffen op de plaats van de\nproductie, voorafgaand aan elke\ninzameling, zijn geen inrichtingen voor\nhet verwerken van afvalstoffen indien de\nopslag en de mechanische behandeling\ngebeuren in functie van een\ngeorganiseerde afvoer van afvalstoffen,\ntenzij anders bepaald in deze bijlage."},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"De opslag van afvalstoffen die ontstaan\nuit de aanvaardingsplicht of\nterugnameplicht of de vrijwillige\nterugname van stoffen, is geen inrichting\nvoor de verwerking van afvalstoffen"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"indien aan beide volgende voorwaarden is\nvoldaan :\nde opslag gebeurt bij de\neindverkoper, tussenhandelaar,\nproducent of invoerder van de\nstoffen;\nde opslag gebeurt in functie van\neen georganiseerde regelmatige\nafvoer van de afvalstoffen, tenzij\nanders bepaald in deze bijlage.\nDeze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek."},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"Hergebruikcentra voor EEA waar\nuitsluitend afgedankte EEA die een\nvisuele voorselectie op herbruikbaarheid\nhebben ondergaan,\nworden opgeslagen, gesorteerd, getest\nen, als dat nodig is, worden gereinigd\nen/of hersteld, zijn geen inrichtingen voor\nde verwerking van afvalstoffen."},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"De opslag van afgedankte draagbare\nbatterijen, zoals gedefinieerd in het\nbesluit van de Vlaamse Regering van 17\nfebruari 2012 tot vaststelling van het\nVlaams reglement betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, op\neen inzamelpunt waar alleen"},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"De opslag van heel kleine huishoudelijke\nafgedankte elektrische en elektronische\napparaten"},{"id":"e26","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"eindgebuikers ze kunnen inleveren, is\ngeen inrichting voor de verwerking van\nafvalstoffen als de afvalstoffen regelmatig\nvoor verwerking worden afgevoerd en als\ndat gekoppeld is aan educatieve acties\ninzake preventie."},{"id":"e27","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c8a950830e02e6b36ed5a30b","quote":"is geen inrichting voor de verwerking van\nafvalstoffen als er cumulatief aan de\nvolgende voorwaarden wordt voldaan"},{"id":"e28","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d0c7c382adf80a2f7016b99","quote":"De hieronder genoemde drempelwaarden\nhebben in het algemeen betrekking op de\nproductiecapaciteit, op het vermogen, of\nop de opslagcapaciteit. Wanneer de\nexploitant in dezelfde milieutechnische\neenheid verscheidene activiteiten van\ndezelfde rubriek verricht, worden de\ncapaciteiten van de activiteiten bij elkaar\nopgeteld.\nOpslagcapaciteit : waar opslagcapaciteit\nwordt gebruikt, wordt de som bedoeld\nvan alle capaciteiten voor opslag van de\nverschillende soorten afvalstoffen"},{"id":"e29","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-5db72949b5e6899066798ef4","quote":"(Er kan een overlapping zijn met\nandere subrubrieken van rubriek 2.)"},{"id":"e30","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-0fba26945ce5940abec23440","quote":"afvalstoffen overeenkomstig het decreet\nvan 23 december 2011 betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen\n(Materialendecreet)"},{"id":"e31","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-41aa36736058a80c40139ec6","quote":"2.4.5. Tijdelijke opslag van gevaarlijke 1 G,O,T,X A P J,R B,S\nafvalstoffen die niet onder rubriek\n2.4.4. vallen, in afwachting van de\nbehandelingen, vermeld onder\nrubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 ,\nmet een totale capaciteit van meer\ndan 50 ton, met uitsluiting van\ntijdelijke opslag op de plaats van\nproductie die aan inzameling\nvoorafgaat."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment for temporary storage of hazardous waste classified under rubric 2.4.5 in the VLAREBO list of risk establishments; the storage must be for the listed treatments and exclude temporary storage at the place of production before collection.","evidenceIds":["e1","e3","e12","e13","e14"]},"action":{"text":"Category B for the specified capacity, for a risk establishment within art. 21 VLAREBO (annex I applies to establishments whose exploitation began before 1 June 2015): under the Soil Decree and the VLAREBO an orienting investigation is mandatory at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e6"]},{"text":"Table context: row 2.4.5 sits under Annex I rubric 2 'Afvalstoffen' (establishments for the processing of waste under the decree of 2 July 1981 on the prevention and management of waste and its implementing decrees, as in force on 31 May 2015 under footnote (2)) and sub-heading 2.4 'Waste management in the context of industrial emissions'. That is the wording of Annex I; the VLAREM I list of 31 May 2015 names the Materials Decree of 23 December 2011 instead.","evidenceIds":["e16","e17","e30"]},{"text":"Thresholds: under the remarks of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list, the thresholds generally refer to production capacity, power or storage capacity. If the operator carries out several activities of the same rubric in the same environmental-technical unit, their capacities are added up. Storage capacity means the sum of all capacities for storing the different kinds of waste. The list adds that rows of 2.4 can overlap with other subrubrics of rubric 2.","evidenceIds":["e4","e28","e29"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"Exceptions of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not installations for processing waste: (a) provisional storage, and dismantling, splitting, cutting, pressing and/or sawing, of waste at the place of production, before any collection, if the storage and the mechanical treatment take place in function of an organised removal of the waste, unless that list provides otherwise; (b) storage of waste that arises from an acceptance duty, a take-back duty or voluntary take-back, if it is kept at the final seller, intermediary, producer or importer of the substances and in function of an organised, regular removal, unless that list provides otherwise (it can then be classified under another rubric). Further exceptions, each with its own conditions, concern collection points for discarded portable batteries, reuse centres for discarded electrical equipment, and short collection campaigns for very small household appliances. Row 2.4.5 itself also excludes temporary storage at the place of production before collection.","evidenceIds":["e4","e20","e21","e22","e23","e24","e26","e25","e27","e31"]}],"timing":[{"text":"Orienting investigation at transfer, at closure, at bankruptcy and every ten years.","evidenceIds":["e2"]},{"text":"Operative periodic duty: VLAREBO art. 61 (Codex version 1310285, in force since 23 February 2017; no later or future version archived). Operators of installations marked B in the Annex I 'Categorie' column carry out an exploratory soil investigation at their own cost, a first time on the art. 61, 1° schedule (stated in lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a), then periodically every ten years. Art. 62 (category A, amended from 6 December 2026) does not apply to category B.","evidenceIds":["e2","e18","e19"]}],"quantities":[{"text":"Total capacity more than 50 tonnes. Capacities of activities of the same rubric in the same environmental-technical unit are added up; storage capacity is the sum for all kinds of waste.","evidenceIds":["e1","e28"]}],"limitations":["Codex version 1540429 of the VLAREBO annex, in force from 1 February 2016 with no end date in the archive (open-ended); the archive also holds the whole annex I as version 1356683 from 1 April 2019, whose rubric 2.4.5, legend and footnotes (1) to (4) read the same. Rubric numbers and the legislation referred to are those as in force on 31 May 2015 (footnotes 1 to 3); a later change to the VLAREM I classification list does not change the duties of the operator and transferor (footnote 1). The scope limits (before 1 June 2015; excluded establishments) are cited from art. 21 of the VLAREBO in the version from 12 February 2024 with no end date (version 1494946); earlier versions of art. 21 were not compared with it. Verify the Bodemdecreet duties, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","No implication that the activity is permitted. Whether a given storage is an establishment under this rubric depends on the facts of the site and the 2015 VLAREM I rubric. Original table hierarchy and footnotes are in the cited passages.","The historical category alone does not determine a site's actual investigation due date or whether a transfer needs a new investigation: apply art. 61 on the site's history and the art. 64, § 1 transfer cases (Codex version 1520649, from 23 January 2025; lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad). No generic construction-site obligation is inferred; temporary and mobile site installations are excluded by art. 21, second paragraph.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. The introduction to that list says that research and development activities and the testing of new products and processes are deemed not classified under rubrics marked X, as this one is. That rule stands outside the rubric description, so whether footnote (4) applies it here is UNKNOWN.","LR5 improvement 2026-12-25: the exceptions of rubric 2 and the rule for adding up capacities were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"relationships":[{"type":"MERGED_FROM","target":"lk-f659e0fc-5a1f-4f17-9d88-3f0869362efb","evidenceIds":["e1","e12","e13","e14","e15"],"note":"lk-f659e0fc-5a1f-4f17-9d88-3f0869362efb stated the same Annex I row 2.4.5. and category B from the consolidated Annex I 1356683; its row quotations and art. 61/64 pointers are carried over here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e5"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived from 1 February 2016 and 1 April 2019, and art. 61 (periodic duty for category B) from 23 February 2017. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000117

- inputSha256: `ecb6d928db843bf43c41eba5c151e2ad38aaaafaeaf1f9a0300852a215c7c407`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9aff58caeb21fa7f9a20e3b5 (context), flemish-vlarebo-2007/p-b2f2d146a4f31e42005d325c (cited), flemish-vlarebo-2007/p-cca06ffde6e6d0102ce2e232 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), ovam-vlarem-i-annex1-2015-05-31/p-e992666088291256422b8b12 (cited), ovam-vlarem-i-annex1-2015-05-31/p-059f9f2effcd2722919ab6c7 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e82e0c05326f001e3411a97b (cited), ovam-vlarem-i-annex1-2015-05-31/p-3aaeea60b7134f4d5194527e (cited), ovam-vlarem-i-annex1-2015-05-31/p-8d898ec19c817db1301d03f6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-8e6e252ec4276ef1ed400502 (context), ovam-vlarem-i-annex1-2015-05-31/p-41aa36736058a80c40139ec6 (context), ovam-vlarem-i-annex1-2015-05-31/p-0f9c5a78a0c30192e4969cf8 (context), ovam-vlarem-i-annex1-2015-05-31/p-0d06df6720b677ca971a1222 (cited), ovam-vlarem-i-annex1-2015-05-31/p-0da25c60afca1f91707f4562 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000117","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 3, such as oil separators and grease traps), rubric 3.6.3: an industrial wastewater treatment installation (other than rubric 3.6.5) is category A for an effluent above 5 m3/h up to 50 m3/h and category B above 50 m3/h (also every twenty or ten years, per arts. 62 and 61)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"3.6. Afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijhorende slibproductie:\n3. voor de behandeling van bedrijfsafvalwater dat al of niet één of meer van de in bijlage 2C bij titel I van het VLAREM bedoelde gevaarlijke stoffen bevat in concentraties hoger dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van titel II van het Vlarem, met uitzondering van de in rubriek 3.6.5 ingedeelde inrichtingen, met een effluent:\n2° van meer dan 5 m3/h tot en met 50 m3/h A\n3° van meer dan 50 m3/h B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-059f9f2effcd2722919ab6c7","quote":"2. De hierna vermelde inrichtingen zijn\nniet ingedeeld:\na) het lozen van huishoudelijk\nafvalwater, met inbegrip van de\neventueel bijbehorende\nafvalwaterzuiveringsinstallatie,\nvoor zover dit afvalwater"},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-059f9f2effcd2722919ab6c7","quote":"afkomstig is van\nwoongelegenheden"},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-059f9f2effcd2722919ab6c7","quote":"b) het lozen van huishoudelijk\nafvalwater, ander dan afkomstig\nvan woongelegenheden, met\ninbegrip van de eventueel\nbijbehorende\nafvalwaterzuiveringsinstallatie,\nvoor zover die niet meer bedraagt"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e82e0c05326f001e3411a97b","quote":"dan 600 m³/jaar;"},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e82e0c05326f001e3411a97b","quote":"c) het beheren van\ninrichtingsmaatregelen in een\nonbevaarbare waterloop of een\nkunstmatige afvoerweg voor\nhemelwater die tot doel hebben\nhet zelfzuiverend vermogen van de\nwaterloop te verbeteren;\nd) het afscheiden van grove\nbestanddelen uit het waterig\nmedium door middel van een zeef\nof een rooster;\ne) het scheiden van bestanddelen\naanwezig in het waterig medium\nop basis van het verschil in\ndichtheid tussen de aanwezige\nvervuilde bestanddelen en het\nwaterig medium (bv. KWS-\nafscheider, vetvanger),\nuitgezonderd centrifuges;"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-3aaeea60b7134f4d5194527e","quote":"f) een septische put behorende bij de\nlozing van huishoudelijk afvalwater"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-8d898ec19c817db1301d03f6","quote":"4. De lozingen van afvalwater, vallend\nonder de toepassing van rubriek 15.5\nen rubriek 19.8 zijn niet ingedeeld in\nonderhavige rubriek 3"},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e992666088291256422b8b12","quote":"1. Indien de lozing niet kan worden\ningedeeld volgens de\ndebietsafhankelijke criteria, kunnen de\nvolgende omrekeningseenheden\nworden toegepast om de klasse te\nbepalen :\n- indelingscriterium x 10 = m³/dag\n- indelingscriterium x 200 =\nm³/maand"},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-059f9f2effcd2722919ab6c7","quote":"- indelingscriterium x 2.000 =\nm³/jaar"},{"id":"e26","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-0d06df6720b677ca971a1222","quote":"opmerking: indien het\nindelingscriterium GS voor een\nlozingsparameter lager ligt dan de\nrapportagegrens, vermeld in artikel 4\nvan bijlage 4.2.5.2 van titel II van het\nVLAREM, wordt voor deze parameter\nde rapportagegrens gehanteerd."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an industrial wastewater (bedrijfsafvalwater) treatment installation, including discharge of the effluent and dewatering of the resulting sludge, under historical rubric 3.6.3 (whether or not the wastewater contains the listed hazardous substances above the referenced classification criteria; installations classified under rubric 3.6.5 excluded).","evidenceIds":["e1","e4"]},"action":{"text":"Category A or B according to the listed bands. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. Category B (annex I legend): orienting investigation compulsory at transfer, closure and bankruptcy, and every ten years. The operative periodic schedules are in art. 62 (A) and art. 61 (B).","evidenceIds":["e1","e2","e3","e8","e15","e16"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e8"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e9"]},{"text":"If a discharge cannot be classified by its flow per hour, the remarks to rubric 3 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list allow the class to be determined with these conversions: the criterion x 10 = m³ per day, x 200 = m³ per month, x 2,000 = m³ per year.","evidenceIds":["e7","e24","e25"]},{"text":"Remark of row 3.6.3 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: if the classification criterion for hazardous substances is lower than the reporting limit of art. 4 of annex 4.2.5.2 to title II of VLAREM, the reporting limit is used. For the soil category this makes no difference: the bands above 5 m³/h apply whether or not the water contains such substances above the criteria.","evidenceIds":["e7","e26","e1"]}],"exceptions":[{"text":"The entry excludes installations in rubric 3.6.5.","evidenceIds":["e1"]},{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e10"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e11","e12"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e13","e14"]},{"text":"The remarks, explanations and exceptions given in the corresponding rubric of annex 1 of VLAREM I as in force on 31 May 2015 apply correspondingly (footnote 4); they are stated in the last exception. The rubric number refers to that VLAREM I list and is only indicative (footnote 1), and references to other rubrics in the description refer to that list (footnote 3), and legislation referred to in the description is that in force on 31 May 2015 (footnote 2).","evidenceIds":["e4","e7","e6","e5"]},{"text":"Remarks to rubric 3 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not classified: separating coarse parts from the water with a sieve or screen; separating parts by the difference in density between the polluted parts and the water, for example a hydrocarbon (oil) separator or grease trap, except centrifuges; the discharge of household waste water from dwellings, or of at most 600 m³ a year of other household waste water, with its treatment installation; a septic tank for household waste water; and managing measures in a non-navigable watercourse or an artificial storm-water channel that improve self-purification. Discharges of waste water that fall under rubric 15.5 (standard garages) or 19.8 (standard woodworking businesses) are not classified under rubric 3 either.","evidenceIds":["e7","e17","e18","e19","e20","e21","e22","e23"]}],"timing":[{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e2"]},{"text":"Category B (annex I legend): orienting investigation compulsory at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e3"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e15"]},{"text":"Art. 61 (version 1310285, in force from 23 February 2017) requires operators of category B risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2011 for exploitation begun before 29 October 1995; before 31 December 2015 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within six years if no orienting investigation was done in the preceding ten years, otherwise within ten years of commencement; then every ten years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e16"]}],"quantities":[{"text":"Effluent of more than 5 m3/h up to and including 50 m3/h: A; more than 50 m3/h: B. The row lists no sub-rubric 1°: an effluent of at most 5 m3/h has no category in annex I.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Annex I row from item version 1540291 (from 4 October 2014); art. 21 from version 1494946 (from 12 February 2024); art. 62 from version 1553778 (from 6 December 2026); art. 61 from version 1310285 (from 23 February 2017). Column 8 of the DABM classification list and DABM art. 5.1.1, 10° and 11° were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. For a construction company the row rarely applies to site work, since temporary and mobile establishments or activities are excluded by art. 21; it can apply to a permanent establishment begun before 1 June 2015.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. The remarks are written for whole installations or discharges. Whether a sieve or separator that is one step of a larger treatment plant is left out of account for that plant is not decided here.","LR5 improvement 2026-12-25: the remarks to rubric 3 were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e15"],"note":"Latest version start among the quoted passages (art. 62, version 1553778, from 6 December 2026): the day from which all quoted versions apply together, not the day the classification first applied. The quoted annex I row (item version 1540291) is in force from 4 October 2014, art. 21 (version 1494946) from 12 February 2024 and art. 61 (version 1310285) from 23 February 2017; the previous version of art. 62 (1310286, 23 February 2017 to 5 December 2026) had the same schedule. Earlier versions were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000118

- inputSha256: `48ba568df55435d59e26b01f14f0235ba7b355e5af6dcc5b6c3355014a3f0d28`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9aff58caeb21fa7f9a20e3b5 (context), flemish-vlarebo-2007/p-b2f2d146a4f31e42005d325c (cited), flemish-vlarebo-2007/p-cca06ffde6e6d0102ce2e232 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), ovam-vlarem-i-annex1-2015-05-31/p-e992666088291256422b8b12 (context), ovam-vlarem-i-annex1-2015-05-31/p-059f9f2effcd2722919ab6c7 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e82e0c05326f001e3411a97b (cited), ovam-vlarem-i-annex1-2015-05-31/p-3aaeea60b7134f4d5194527e (cited), ovam-vlarem-i-annex1-2015-05-31/p-8d898ec19c817db1301d03f6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-8e6e252ec4276ef1ed400502 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000118","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 3, such as oil separators and grease traps), rubric 3.6.4: a treatment installation for wastewater supplied through public sewers or collectors is category O from 500 to under 100,000 inhabitant equivalents and category A at 100,000 inhabitant equivalents or more (also every twenty years, per art. 62)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"4. voor de behandeling van afvalwater aangevoerd via openbare riolen en/of collectoren met een zuiveringscapaciteit :\n3° met een capaciteit van 500 tot 100.000 inwonerequivalenten O\n4° met een capaciteit van 100.000 inwonerequivalenten of meer A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."},{"id":"e18","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e19","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-059f9f2effcd2722919ab6c7","quote":"2. De hierna vermelde inrichtingen zijn\nniet ingedeeld:\na) het lozen van huishoudelijk\nafvalwater, met inbegrip van de\neventueel bijbehorende\nafvalwaterzuiveringsinstallatie,\nvoor zover dit afvalwater"},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-059f9f2effcd2722919ab6c7","quote":"afkomstig is van\nwoongelegenheden"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-059f9f2effcd2722919ab6c7","quote":"b) het lozen van huishoudelijk\nafvalwater, ander dan afkomstig\nvan woongelegenheden, met\ninbegrip van de eventueel\nbijbehorende\nafvalwaterzuiveringsinstallatie,\nvoor zover die niet meer bedraagt"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e82e0c05326f001e3411a97b","quote":"dan 600 m³/jaar;"},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e82e0c05326f001e3411a97b","quote":"c) het beheren van\ninrichtingsmaatregelen in een\nonbevaarbare waterloop of een\nkunstmatige afvoerweg voor\nhemelwater die tot doel hebben\nhet zelfzuiverend vermogen van de\nwaterloop te verbeteren;\nd) het afscheiden van grove\nbestanddelen uit het waterig\nmedium door middel van een zeef\nof een rooster;\ne) het scheiden van bestanddelen\naanwezig in het waterig medium\nop basis van het verschil in\ndichtheid tussen de aanwezige\nvervuilde bestanddelen en het\nwaterig medium (bv. KWS-\nafscheider, vetvanger),\nuitgezonderd centrifuges;"},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-3aaeea60b7134f4d5194527e","quote":"f) een septische put behorende bij de\nlozing van huishoudelijk afvalwater"},{"id":"e26","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-8d898ec19c817db1301d03f6","quote":"4. De lozingen van afvalwater, vallend\nonder de toepassing van rubriek 15.5\nen rubriek 19.8 zijn niet ingedeeld in\nonderhavige rubriek 3"}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, a wastewater treatment installation for wastewater supplied through public sewers and/or collectors, including discharge of the effluent and dewatering of the resulting sludge, under historical rubric 3.6.4.","evidenceIds":["e1","e4"]},"action":{"text":"Category O or A according to the listed bands. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. The operative periodic schedule for A is in art. 62. Soil Decree art. 31 separately imposes a one-time orienting soil investigation keyed to these letters for land on which establishments begun before 29 October 1995 are or were operated (see timing).","evidenceIds":["e1","e2","e3","e6","e13","e14"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e6"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e7"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM. DABM art. 5.1.1 (version from 3 November 2026) limits both to establishments or activities designated by the Flemish Government; temporary ones must be used for at most one year if linked to a construction site (at most three months otherwise) and their exploitation must have no lasting effects on people and the environment.","evidenceIds":["e9","e10","e19","e18"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e11","e12"]},{"text":"The rubric number refers to the VLAREM I list as in force on 31 May 2015 and is only indicative (footnote 1). The remarks, explanations and exceptions of the corresponding rubric of that list apply correspondingly (footnote 4); they are stated in the last exception.","evidenceIds":["e4","e5"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e16","e17"]},{"text":"Remarks to rubric 3 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not classified: separating coarse parts from the water with a sieve or screen; separating parts by the difference in density between the polluted parts and the water, for example a hydrocarbon (oil) separator or grease trap, except centrifuges; the discharge of household waste water from dwellings, or of at most 600 m³ a year of other household waste water, with its treatment installation; a septic tank for household waste water; and managing measures in a non-navigable watercourse or an artificial storm-water channel that improve self-purification. Discharges of waste water that fall under rubric 15.5 (standard garages) or 19.8 (standard woodworking businesses) are not classified under rubric 3 either.","evidenceIds":["e5","e20","e21","e22","e23","e24","e25","e26"]}],"timing":[{"text":"Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e2"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e14","e15"]},{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e3"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e13"]}],"quantities":[{"text":"Treatment capacity from 500 up to 100,000 inhabitant equivalents ('500 tot 100.000'; the table writes 'tot en met' where an upper bound is included): O; 100,000 inhabitant equivalents or more: A. A capacity of exactly 100,000 inhabitant equivalents therefore falls in A. The row lists no sub-rubrics 1° and 2°: below 500 inhabitant equivalents no category is listed.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Earlier revisions called the 100,000 inhabitant-equivalent boundary an apparent overlap; on the archived text the A row ('100.000 inwonerequivalenten of meer') expressly includes 100,000, so a plant at exactly 100,000 inhabitant equivalents is category A.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Annex I row from item version 1540291 (from 4 October 2014); art. 21 from version 1494946 (from 12 February 2024); art. 62 from version 1553778 (from 6 December 2026). Column 8 of the DABM classification list and the Flemish Government designation lists of temporary and mobile establishments were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. On a construction site art. 21 excludes only establishments and activities that fit the DABM art. 5.1.1, 10° and 11° definitions: mobile or transportable ones designated by the Flemish Government, and temporary ones designated by the Flemish Government that are used for at most one year if linked to a construction site (at most three months otherwise) and whose exploitation has no lasting effects on people and the environment. The Government designation lists were not read, so whether a given site installation is excluded is unknown; a permanent establishment begun before 1 June 2015 is not excluded on that ground.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. The remarks are written for whole installations or discharges. Whether a sieve or separator that is one step of a larger treatment plant is left out of account for that plant is not decided here.","LR5 improvement 2026-12-25: the remarks to rubric 3 were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e13"],"note":"Latest version start among the quoted passages (art. 62, version 1553778, from 6 December 2026): the day from which all quoted versions apply together, not the day the classification first applied. The quoted annex I row (item version 1540291) is in force from 4 October 2014, art. 21 (version 1494946) from 12 February 2024; the previous version of art. 62 (1310286, 23 February 2017 to 5 December 2026) had the same schedule. Earlier versions were not checked. Soil Decree art. 31 (version 1329949, from 12 February 2018) and DABM art. 5.1.1 (version from 3 November 2026) start earlier, so the date is unchanged."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000119

- inputSha256: `3e2d7c65145fccb77ca5b6f798fdd7c3b70e9982f70a8d5dd9e3533b9f979022`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9aff58caeb21fa7f9a20e3b5 (context), flemish-vlarebo-2007/p-b2f2d146a4f31e42005d325c (cited), flemish-vlarebo-2007/p-cca06ffde6e6d0102ce2e232 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), ovam-vlarem-i-annex1-2015-05-31/p-e992666088291256422b8b12 (context), ovam-vlarem-i-annex1-2015-05-31/p-059f9f2effcd2722919ab6c7 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e82e0c05326f001e3411a97b (cited), ovam-vlarem-i-annex1-2015-05-31/p-3aaeea60b7134f4d5194527e (cited), ovam-vlarem-i-annex1-2015-05-31/p-8d898ec19c817db1301d03f6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-8e6e252ec4276ef1ed400502 (context), ovam-vlarem-i-annex1-2015-05-31/p-b43af7ceb41f2de077821aa8 (context), ovam-vlarem-i-annex1-2015-05-31/p-154ee608a5e0b82c8a53b299 (cited), ovam-vlarem-i-annex1-2015-05-31/p-56cee290d9a28027087beb00 (context), ovam-vlarem-i-annex1-2015-05-31/p-1388f909bb42780d9a21314f (context), ovam-vlarem-i-annex1-2015-05-31/p-41aa36736058a80c40139ec6 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000119","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 3, such as oil separators and grease traps), rubric 3.6.6: an independently operated industrial wastewater treatment installation serving activities marked 'R' in the seventh column of the list is category A at a capacity of 10,000 m3 per day or more (also every twenty years, per art. 62)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"6. onafhankelijk geëxploiteerde installaties voor de behandeling van industrieel afvalwater ten dienste van een of meer activiteiten, aangeduid met een “R” in de zevende kolom van deze lijst, met een capaciteit van 10.000 m3 per dag of meer A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e14","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-059f9f2effcd2722919ab6c7","quote":"2. De hierna vermelde inrichtingen zijn\nniet ingedeeld:\na) het lozen van huishoudelijk\nafvalwater, met inbegrip van de\neventueel bijbehorende\nafvalwaterzuiveringsinstallatie,\nvoor zover dit afvalwater"},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-059f9f2effcd2722919ab6c7","quote":"afkomstig is van\nwoongelegenheden"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-059f9f2effcd2722919ab6c7","quote":"b) het lozen van huishoudelijk\nafvalwater, ander dan afkomstig\nvan woongelegenheden, met\ninbegrip van de eventueel\nbijbehorende\nafvalwaterzuiveringsinstallatie,\nvoor zover die niet meer bedraagt"},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e82e0c05326f001e3411a97b","quote":"dan 600 m³/jaar;"},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e82e0c05326f001e3411a97b","quote":"c) het beheren van\ninrichtingsmaatregelen in een\nonbevaarbare waterloop of een\nkunstmatige afvoerweg voor\nhemelwater die tot doel hebben\nhet zelfzuiverend vermogen van de\nwaterloop te verbeteren;\nd) het afscheiden van grove\nbestanddelen uit het waterig\nmedium door middel van een zeef\nof een rooster;\ne) het scheiden van bestanddelen\naanwezig in het waterig medium\nop basis van het verschil in\ndichtheid tussen de aanwezige\nvervuilde bestanddelen en het\nwaterig medium (bv. KWS-\nafscheider, vetvanger),\nuitgezonderd centrifuges;"},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-3aaeea60b7134f4d5194527e","quote":"f) een septische put behorende bij de\nlozing van huishoudelijk afvalwater"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-8d898ec19c817db1301d03f6","quote":"4. De lozingen van afvalwater, vallend\nonder de toepassing van rubriek 15.5\nen rubriek 19.8 zijn niet ingedeeld in\nonderhavige rubriek 3"},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-154ee608a5e0b82c8a53b299","quote":"Kolom 7 \"Jaarverslag\""},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-154ee608a5e0b82c8a53b299","quote":"R = Inrichting waarvoor de exploitant op grond van de verordening nr. 166/2006 van het\nEuropees Parlement en de Raad van 18 januari 2006 jaarlijks moet rapporteren op basis van\nmetingen, berekeningen of ramingen voor de stoffen, vermeld in de verordening,\novereenkomstig de in verordening vermelde drempelwaarden."},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-41aa36736058a80c40139ec6","quote":"2.4.4. Stortplaatsen die meer dan 10 ton 1 G,O,T,X A P J,R B,S"}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an independently operated installation for the treatment of industrial wastewater serving one or more activities marked with an 'R' in the seventh column of the list, under historical rubric 3.6.6.","evidenceIds":["e1","e3"]},"action":{"text":"Category A according to the listed bands. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. The operative periodic schedule is in art. 62.","evidenceIds":["e1","e2","e6","e13"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e6"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e7"]},{"text":"The rubric applies only to an installation serving activities marked with an 'R' in the seventh column of the VLAREM I list. In the unofficial consolidation of that list as of 31 May 2015 this is column 7, 'Jaarverslag' (annual report). 'R' marks an installation whose operator must report every year under Regulation (EC) No 166/2006 for the substances and thresholds named there. The mark stands per row, for example 'J,R' at row 2.4.4 (landfills above 10 tonnes a day or 25,000 tonnes in total); each activity served has to be looked up there.","evidenceIds":["e1","e4","e21","e22","e23"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e9","e10"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e11","e12"]},{"text":"The rubric number refers to the VLAREM I list as in force on 31 May 2015 and is only indicative (footnote 1). The remarks, explanations and exceptions of the corresponding rubric of that list apply correspondingly (footnote 4); they are stated in the last exception.","evidenceIds":["e3","e5"]},{"text":"Remarks to rubric 3 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not classified: separating coarse parts from the water with a sieve or screen; separating parts by the difference in density between the polluted parts and the water, for example a hydrocarbon (oil) separator or grease trap, except centrifuges; the discharge of household waste water from dwellings, or of at most 600 m³ a year of other household waste water, with its treatment installation; a septic tank for household waste water; and managing measures in a non-navigable watercourse or an artificial storm-water channel that improve self-purification. Discharges of waste water that fall under rubric 15.5 (standard garages) or 19.8 (standard woodworking businesses) are not classified under rubric 3 either.","evidenceIds":["e5","e14","e15","e16","e17","e18","e19","e20"]}],"timing":[{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e2"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e13"]}],"quantities":[{"text":"At least 10,000 m³/day. The row lists a category only for a capacity of 10,000 m3 per day or more; a smaller capacity has no category under this rubric.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","This record does not list all rows marked 'R'; look up the activity served in the VLAREM I list of 31 May 2015.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Annex I row from item version 1540291 (from 4 October 2014); art. 21 from version 1494946 (from 12 February 2024); art. 62 from version 1553778 (from 6 December 2026). Column 8 of the DABM classification list and DABM art. 5.1.1, 10° and 11° were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. For a construction company the row rarely applies to site work, since temporary and mobile establishments or activities are excluded by art. 21; it can apply to a permanent establishment begun before 1 June 2015.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. The remarks are written for whole installations or discharges. Whether a sieve or separator that is one step of a larger treatment plant is left out of account for that plant is not decided here.","LR5 improvement 2026-12-25: the remarks to rubric 3 were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e13"],"note":"Latest version start among the quoted passages (art. 62, version 1553778, from 6 December 2026): the day from which all quoted versions apply together, not the day the classification first applied. The quoted annex I row (item version 1540291) is in force from 4 October 2014, art. 21 (version 1494946) from 12 February 2024; the previous version of art. 62 (1310286, 23 February 2017 to 5 December 2026) had the same schedule. Earlier versions were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000120

- inputSha256: `050df4d714949d86326ce28c6d95f7ea57f91ba7e4321e105d9ab517fed56873`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-cca06ffde6e6d0102ce2e232 (context), flemish-vlarebo-2007/p-fde99cdc8520bd4f2b384fa7 (cited), flemish-vlarebo-2007/p-ee7ff1a03f81626150843c72 (cited), flemish-vlarebo-2007/p-1174c405435ddec8c976fdad (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), ovam-vlarem-i-annex1-2015-05-31/p-e950abb0d61bbd8737f16203 (context), ovam-vlarem-i-annex1-2015-05-31/p-83d7ba295384a7bd36c553a0 (cited), ovam-vlarem-i-annex1-2015-05-31/p-30d593fdc924e01c01e18579 (cited), ovam-vlarem-i-annex1-2015-05-31/p-ba8b103b76e0cedb2f98b7a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000120","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions), rubric 6.1: establishments for the mechanical treatment and processing of solid fuels are category O from 5 kW up to 200 kW (wholly in an industrial area as the VLAREM I list of 31 May 2015 defines it) or 100 kW (elsewhere) installed motive power, and category A above those values (also every twenty years, per art. 62)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fde99cdc8520bd4f2b384fa7","versionId":"1540296","versionStart":"2014-10-04","quote":"6.1. Inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:\n1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O\nb) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O\n2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nb) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A\n3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nb) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-fde99cdc8520bd4f2b384fa7","versionId":"1540296","versionStart":"2014-10-04","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-fde99cdc8520bd4f2b384fa7","versionId":"1540296","versionStart":"2014-10-04","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-ee7ff1a03f81626150843c72","versionId":"1540296","versionStart":"2014-10-04","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-ee7ff1a03f81626150843c72","versionId":"1540296","versionStart":"2014-10-04","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."},{"id":"e18","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e19","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-83d7ba295384a7bd36c553a0","quote":"De in deze rubriek vermelde gebieden"},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-30d593fdc924e01c01e18579","quote":"betreffen de gebieden zoals bepaald door\nde stedenbouwkundige voorschriften van\neen goedgekeurd plan van aanleg, een"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-30d593fdc924e01c01e18579","quote":"ruimtelijk uitvoeringsplan of een\nbehoorlijk vergunde, niet vervallen\nverkavelingsvergunning.\nAls de bestemming is vastgelegd in een\nruimtelijk uitvoeringsplan, wordt onder\n“industriegebied” de categorie van\ngebiedsaanduiding “bedrijvigheid”\nverstaan, met uitzondering van de\nvolgende gebiedsaanduidingen die onder\ndeze categorie vallen:\n- specifiek regionaal bedrijventerrein voor\nkantoren;\n- specifiek regionaal bedrijventerrein voor\nkleinhandel;\n- buffer voor bedrijventerreinen"}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment for the mechanical treatment and processing of solid fuels, under historical rubric 6.1.","evidenceIds":["e1","e4"]},"action":{"text":"Category O or A according to the listed bands. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. The operative periodic schedule for A is in art. 62. Soil Decree art. 31 separately imposes a one-time orienting soil investigation keyed to these letters for land on which establishments begun before 29 October 1995 are or were operated (see timing).","evidenceIds":["e1","e2","e3","e6","e13","e14"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e6"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e7"]},{"text":"Areas, remark of rubric 6.1 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: the areas are those set by the planning rules of an approved plan (plan van aanleg), a regional zoning plan (ruimtelijk uitvoeringsplan) or a properly granted, unexpired allotment permit. If a ruimtelijk uitvoeringsplan sets the use, \"industrial area\" means its category \"bedrijvigheid\" (business activity), except the designations specific regional business park for offices, specific regional business park for retail, and buffer for business parks. Such an area counts as an area other than industrial area.","evidenceIds":["e5","e20","e21","e22"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM. DABM art. 5.1.1 (version from 3 November 2026) limits both to establishments or activities designated by the Flemish Government; temporary ones must be used for at most one year if linked to a construction site (at most three months otherwise) and their exploitation must have no lasting effects on people and the environment.","evidenceIds":["e9","e10","e19","e18"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e11","e12"]},{"text":"The rubric number refers to the VLAREM I list as in force on 31 May 2015 and is only indicative (footnote 1). The remarks, explanations and exceptions of the corresponding rubric of that list apply correspondingly (footnote 4). Rubric 6.1 has no exception there; its remark on the areas is stated in the conditions.","evidenceIds":["e4","e5"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e16","e17"]}],"timing":[{"text":"Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e2"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e14","e15"]},{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e3"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e13"]}],"quantities":[{"text":"Entirely industrial: 5–200 kW O; >200 kW A. Wholly or partly nonindustrial: 5–100 kW O; >100 kW A. Below 5 kW installed total motive power the row lists no category.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Annex I row from item version 1540296 (from 4 October 2014); art. 21 from version 1494946 (from 12 February 2024); art. 62 from version 1553778 (from 6 December 2026). Column 8 of the DABM classification list and the Flemish Government designation lists of temporary and mobile establishments were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. On a construction site art. 21 excludes only establishments and activities that fit the DABM art. 5.1.1, 10° and 11° definitions: mobile or transportable ones designated by the Flemish Government, and temporary ones designated by the Flemish Government that are used for at most one year if linked to a construction site (at most three months otherwise) and whose exploitation has no lasting effects on people and the environment. The Government designation lists were not read, so whether a given site installation is excluded is unknown; a permanent establishment begun before 1 June 2015 is not excluded on that ground.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived.","LR5 improvement 2026-12-25: the definition of the areas was added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e13"],"note":"Latest version start among the quoted passages (art. 62, version 1553778, from 6 December 2026): the day from which all quoted versions apply together, not the day the classification first applied. The quoted annex I row (item version 1540296) is in force from 4 October 2014, art. 21 (version 1494946) from 12 February 2024; the previous version of art. 62 (1310286, 23 February 2017 to 5 December 2026) had the same schedule. Earlier versions were not checked. Soil Decree art. 31 (version 1329949, from 12 February 2018) and DABM art. 5.1.1 (version from 3 November 2026) start earlier, so the date is unchanged."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7f187cb1-0c3c-45c1-84be-444ed249ec66

- inputSha256: `33394237d7ba82f861d0510774cf45a333380b208f0a6785ca1399592d1aa8b5`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-cf622d7d058916cb5ee273a9 (context), flemish-vlarebo-2007/p-bebb0078352e4f28b8f4d039 (cited), flemish-vlarebo-2007/p-ee374e41aeb1d57d6b01e3dd (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-855fcfa6f39defa408af0d30 (context), ovam-vlarem-i-annex1-2015-05-31/p-e950abb0d61bbd8737f16203 (cited), ovam-vlarem-i-annex1-2015-05-31/p-83d7ba295384a7bd36c553a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f187cb1-0c3c-45c1-84be-444ed249ec66","kind":"reference","title":"VLAREBO Annex I: historical rubric 5.5. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-bebb0078352e4f28b8f4d039","versionId":"1356683","versionStart":"2019-04-01","quote":"5.5."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-bebb0078352e4f28b8f4d039","versionId":"1356683","versionStart":"2019-04-01","quote":"Fabricage van pesticiden"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-bebb0078352e4f28b8f4d039","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e950abb0d61bbd8737f16203","quote":"5.5. Fabricage van pesticiden 1 G,M,X A P J,R B,S\n(Onder fabricage in de zin van deze\nrubriek wordt verstaan de fabricage van\nde in deze rubriek genoemde stoffen of\ngroepen stoffen op industriële schaal door\nchemische of biologische omzetting)"}],"actor":{"text":"Installation matching archived rubric 5.5.: Fabricage van pesticiden","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Article 21, first paragraph, 1° VLAREBO places in Annex I only risk installations whose operation began before 1 June 2015; under 2°, those whose operation began after 31 May 2015 are listed in column 8 of the classification list of Article 5.2.1, § 1 of the decree of 5 April 1995, which is not archived here, so nothing is stated about them. The rubric number is indicative only (Annex I footnote (1)); the description controls.","evidenceIds":["e4","e6","e8","e9"]},{"text":"Explanation of rubric 5.5 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: manufacture means the manufacture, on an industrial scale by chemical or biological conversion, of the substances or groups of substances named in the rubric.","evidenceIds":["e7","e16"]}],"exceptions":[{"text":"Under Article 21, second paragraph VLAREBO, the following are not risk installations for the Soil Decree and VLAREBO: installations closed before 11 February 1946; temporary installations and activities as referred to in Article 5.1.1, 11° of Title V of the decree of 5 April 1995; mobile or movable installations or activities as referred to in Article 5.1.1, 10° of that Title; the use of waste for functional paving on top of existing soil where the waste is clearly distinguishable from the soil material; and installations within soil-remediation works for which the conformity certificate of the soil-remediation project or limited soil-remediation project counts as notification or environmental permit.","evidenceIds":["e10","e11","e12","e13","e14","e15"]},{"text":"Annex I footnote (4) applies the explanations, notes and exceptions of the corresponding rubric of the VLAREM I list of 31 May 2015. Rubric 5.5 has no exception there; its explanation of \"manufacture\" limits the row (see the conditions).","evidenceIds":["e7","e16"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 6, row 9 (global row 214); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","Annex I also lists, in the same table, rubric 5.1. (preparing or formulating pesticides, other than in rubric 5.4) and rubric 5.4. (production of pesticides by annual capacity), both category B; an actual installation may match more than one of these rows.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. The introduction to that list says that research and development activities and the testing of new products and processes are deemed not classified under rubrics marked X, as this one is. That rule stands outside the rubric description, so whether footnote (4) applies it here is UNKNOWN.","LR5 improvement 2026-12-25: the explanation of \"manufacture\" was added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Start of the archived Codex Vlaanderen version 1494946 of Article 21 VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row, introduction, legend and footnotes are quoted from the annex version of 1 April 2019; the amending decrees are not archived, and earlier wordings may have applied before these dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd

- inputSha256: `01eb721645d8f9206eed9c377e9609c34c68835efbfb2043cc3e4cb58f1ce529`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-b36ac06a44a7fc0b04408e1b (context), flemish-vlarebo-2007/p-75a3705da6fb6336f7edd42d (cited), flemish-vlarebo-2007/p-e0b513b80139d5c91fff9601 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), ovam-vlarem-i-annex1-2015-05-31/p-e8927e5b7f1f2065c06f7b6a (context), ovam-vlarem-i-annex1-2015-05-31/p-c071c72be889963d6d2cd669 (cited), ovam-vlarem-i-annex1-2015-05-31/p-b39f9caca83ab5eeea53d686 (cited), ovam-vlarem-i-annex1-2015-05-31/p-004f6d790b6f12f6b602326e (cited), ovam-vlarem-i-annex1-2015-05-31/p-c8a950830e02e6b36ed5a30b (cited), ovam-vlarem-i-annex1-2015-05-31/p-a9fdd2090a4eafaf73620202 (context), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (context), ovam-vlarem-i-annex1-2015-05-31/p-7d0c7c382adf80a2f7016b99 (cited), ovam-vlarem-i-annex1-2015-05-31/p-f2a1f934fb7008b475d3b00c (context), ovam-vlarem-i-annex1-2015-05-31/p-87d19db914806cd17cbd267e (cited), ovam-vlarem-i-annex1-2015-05-31/p-d2503244e3d79b6cc2c1ffb1 (cited), ovam-vlarem-i-annex1-2015-05-31/p-f06ee02edff8555e096724e1 (context), ovam-vlarem-i-annex1-2015-05-31/p-bb4749adee7c2a1e75f84862 (context), ovam-vlarem-i-annex1-2015-05-31/p-db3d970e9a49ccbe98cb0f05 (cited), ovam-vlarem-i-annex1-2015-05-31/p-92d1de90e24cfba7dc92d838 (cited), ovam-vlarem-i-annex1-2015-05-31/p-1388f909bb42780d9a21314f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd","kind":"reference","title":"VLAREBO Annex I: historical rubric 2.3.9. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-75a3705da6fb6336f7edd42d","versionId":"1356683","versionStart":"2019-04-01","quote":"2.3.9."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-75a3705da6fb6336f7edd42d","versionId":"1356683","versionStart":"2019-04-01","quote":"Installaties voor de verwijdering van niet-gevaarlijke afvalstoffen, met een capaciteit van meer dan 50 ton per dag, met uitzondering van de installaties, vermeld in 2.4.3, a), i en ii."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-75a3705da6fb6336f7edd42d","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e13","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"Uitzonderingen:\nDe voorlopige opslag en het demonteren,\nklieven, knippen, persen en / of zagen\nvan afvalstoffen op de plaats van de\nproductie, voorafgaand aan elke\ninzameling, zijn geen inrichtingen voor\nhet verwerken van afvalstoffen indien de\nopslag en de mechanische behandeling\ngebeuren in functie van een\ngeorganiseerde afvoer van afvalstoffen,\ntenzij anders bepaald in deze bijlage."},{"id":"e14","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"De opslag van afvalstoffen die ontstaan\nuit de aanvaardingsplicht of\nterugnameplicht of de vrijwillige\nterugname van stoffen, is geen inrichting\nvoor de verwerking van afvalstoffen"},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"indien aan beide volgende voorwaarden is\nvoldaan :\nde opslag gebeurt bij de\neindverkoper, tussenhandelaar,\nproducent of invoerder van de\nstoffen;\nde opslag gebeurt in functie van\neen georganiseerde regelmatige\nafvoer van de afvalstoffen, tenzij\nanders bepaald in deze bijlage.\nDeze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek."},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"Hergebruikcentra voor EEA waar\nuitsluitend afgedankte EEA die een\nvisuele voorselectie op herbruikbaarheid\nhebben ondergaan,\nworden opgeslagen, gesorteerd, getest\nen, als dat nodig is, worden gereinigd\nen/of hersteld, zijn geen inrichtingen voor\nde verwerking van afvalstoffen."},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"De opslag van afgedankte draagbare\nbatterijen, zoals gedefinieerd in het\nbesluit van de Vlaamse Regering van 17\nfebruari 2012 tot vaststelling van het\nVlaams reglement betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, op\neen inzamelpunt waar alleen"},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"De opslag van heel kleine huishoudelijke\nafgedankte elektrische en elektronische\napparaten"},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"eindgebuikers ze kunnen inleveren, is\ngeen inrichting voor de verwerking van\nafvalstoffen als de afvalstoffen regelmatig\nvoor verwerking worden afgevoerd en als\ndat gekoppeld is aan educatieve acties\ninzake preventie."},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c8a950830e02e6b36ed5a30b","quote":"is geen inrichting voor de verwerking van\nafvalstoffen als er cumulatief aan de\nvolgende voorwaarden wordt voldaan"},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d0c7c382adf80a2f7016b99","quote":"De hieronder genoemde drempelwaarden\nhebben in het algemeen betrekking op de\nproductiecapaciteit, op het vermogen, of\nop de opslagcapaciteit. Wanneer de\nexploitant in dezelfde milieutechnische\neenheid verscheidene activiteiten van\ndezelfde rubriek verricht, worden de\ncapaciteiten van de activiteiten bij elkaar\nopgeteld.\nOpslagcapaciteit : waar opslagcapaciteit\nwordt gebruikt, wordt de som bedoeld\nvan alle capaciteiten voor opslag van de\nverschillende soorten afvalstoffen"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-87d19db914806cd17cbd267e","quote":"2.3.9. Installaties voor de verwijdering van 1 G,O B E J,R A\nniet-gevaarlijke afvalstoffen, met een\ncapaciteit van meer dan 50 ton per\ndag, met uitzondering van de\ninstallaties, vermeld in 2.4.3, a), i en"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-d2503244e3d79b6cc2c1ffb1","quote":"ii.\n(Er kan een overlapping zijn met\nandere deelrubrieken van rubriek\n2.3.)"},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-db3d970e9a49ccbe98cb0f05","quote":"2.4.3. a) de verwijdering van niet-\ngevaarlijke afvalstoffen met een\ncapaciteit van meer dan 50 ton\nper dag door middel van een of\nmeer van de volgende\nactiviteiten, met uitzondering\nvan de activiteiten, vermeld in\nrubriek 3.6.4:\n1° biologische behandeling; 1 G,M,O,T,X A P J,R A,S"},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-92d1de90e24cfba7dc92d838","quote":"2° fysisch-chemische 1 G,M,O,T,X A P J,R A,S\nbehandeling;"}],"actor":{"text":"Installation described by historical rubric 2.3.9. (Installaties voor de verwijdering van niet-gevaarlijke afvalstoffen, met een capaciteit van meer dan 50 ton per dag, met uitzondering van de installaties, vermeld in 2.4.3, a), i en ii.)","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Archived Annex I assigns category A.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Match actual installation, historical definitions and applicable exceptions.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (VLAREBO art. 21, first paragraph, 2°, version 1494946 in force since 12 February 2024); that column was not read, so this record states nothing about such establishments.","evidenceIds":["e4","e6"]},{"text":"Thresholds: under the remarks of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list, the thresholds generally refer to production capacity, power or storage capacity. If the operator carries out several activities of the same rubric in the same environmental-technical unit, their capacities are added up. Storage capacity means the sum of all capacities for storing the different kinds of waste.","evidenceIds":["e12","e21"]},{"text":"Installations of 2.4.3 a), i and ii, do not fall under this row. In the unofficial consolidation of the VLAREM I list of 31 May 2015, 2.4.3 a) covers the disposal of non-hazardous waste with a capacity of more than 50 tonnes per day, except the activities of rubric 3.6.4; its first two items, printed there as 1° and 2°, are biological treatment and physico-chemical treatment. They have their own row, also with category A. The row can overlap with other parts of rubric 2.3.","evidenceIds":["e12","e22","e23","e24","e25"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"Exceptions of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not installations for processing waste: (a) provisional storage, and dismantling, splitting, cutting, pressing and/or sawing, of waste at the place of production, before any collection, if the storage and the mechanical treatment take place in function of an organised removal of the waste, unless that list provides otherwise; (b) storage of waste that arises from an acceptance duty, a take-back duty or voluntary take-back, if it is kept at the final seller, intermediary, producer or importer of the substances and in function of an organised, regular removal, unless that list provides otherwise (it can then be classified under another rubric). Further exceptions, each with its own conditions, concern collection points for discarded portable batteries, reuse centres for discarded electrical equipment, and short collection campaigns for very small household appliances.","evidenceIds":["e12","e13","e14","e15","e16","e17","e19","e18","e20"]}],"timing":[{"text":"Legend: exploratory soil investigation on transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1356683. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","The historical category alone does not determine the actual investigation due date or whether a new investigation is required; no generic construction-site obligation is inferred. That \"i en ii\" in the row means the items printed as 1° and 2° in 2.4.3 a) follows from their order; the list itself does not say so.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived.","LR5 improvement 2026-12-25: the exceptions of rubric 2, the excluded installations of 2.4.3 a) and the rule for adding up capacities were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e6"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64

- inputSha256: `0c08fcefb060e00c9d0c0807e3e58cc5d8926e162d20f63a0f8b0920dc90360a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (context), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (cited), flemish-vlarebo-2007/p-7b077a657b0a9a711f186c18 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-a7432bee04415540273d256b (context), ovam-vlarem-i-annex1-2015-05-31/p-30287d36a48288b7d5915696 (cited), ovam-vlarem-i-annex1-2015-05-31/p-59b4d521e43a7b9ae14be06f (cited), ovam-vlarem-i-annex1-2015-05-31/p-963bf3893fe08936299f433e (context), ovam-vlarem-i-annex1-2015-05-31/p-7032be7ed576d547dfaae75f (cited), ovam-vlarem-i-annex1-2015-05-31/p-1febeb62c8415ab5f21bfd7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64","kind":"reference","title":"VLAREBO Annex I: historical rubric 17.2.1. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"17.2.1."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 2, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...]"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Industriële activiteiten en opslagplaatsen met risico's van zware ongevallen (EU-richtlijn 96/82/EG van 9 december 1996 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken) :"},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-30287d36a48288b7d5915696","quote":"Deze rubriek betreft zowel vaste\nstoffen als vloeistoffen. Gassen zijn\ningedeeld in rubriek 16. De\nopslagplaatsen en\nverdeelinstallaties vallend onder de\ntoepassing van rubriek 15.5 en\nrubriek 19.8, zijn niet ingedeeld in"},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59b4d521e43a7b9ae14be06f","quote":"onderhavige rubriek 17."},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7032be7ed576d547dfaae75f","quote":"17.2.1. inrichting waar gevaarlijke 1 G A P J B\nproducten in\nhoeveelheden gelijk aan\nof groter dan de in bijlage\n6, delen 1 en 2, kolom 2,\ngevoegd bij titel I van het\nVLAREM vermelde\nhoeveelheid aanwezig zijn\n[...]"}],"actor":{"text":"Installation matching archived rubric 17.2.1. (under heading 17.2, industrial activities and storage with major-accident risks, Directive 96/82/EC): inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 2, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...]","evidenceIds":["e1","e2","e3","e4","e5","e16"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015 (Annex I footnote (4)); the VLAREM title I annex 6 quantities referred to in the rubric are read as in force on 31 May 2015 (Annex I footnote (2)). The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row but column 8 of the classification list (Article 21, first paragraph, 2°).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4","e15"]}],"exceptions":[{"text":"Article 21, second paragraph, excludes installations closed before 11 February 1946, temporary installations and activities (DABM art. 5.1.1, 11°), mobile or movable installations or activities (DABM art. 5.1.1, 10°), the use of waste for functional paving on top of existing soil where the waste is clearly distinguishable from the soil material, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit. These exclusions matter for temporary or mobile installations on construction sites.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Remarks to rubric 17 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: the rubric covers solids and liquids. Gases are classified under rubric 16. Storage places and distribution installations that fall under rubric 15.5 (standard garages) or 19.8 (standard woodworking businesses) are not classified under rubric 17. Row 17.2.1 itself has no further remark or exception there.","evidenceIds":["e7","e17","e18","e19"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 15, row 2 (global row 343); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check the operative schedule (Articles 61–62 as applicable; Article 62 was amended by the Flemish government decree of 16 October 2026, whose start date for that change is not verified here), Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation is inferred.","The archived rubric text in Annex I ends with '[...]', and so does the row in the consolidated VLAREM I list; the omitted wording stays unknown.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. UNKNOWN: whether an installation that reaches the quantities of annex 6 to title I of VLAREM only with gases falls under this row, since the remark sends gases to rubric 16 while the row refers to that annex, which was not read.","LR5 improvement 2026-12-25: the remarks to rubric 17 were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133

- inputSha256: `ae47ba72335ba73f69862854f4e4ebb2d4d818010db2cf4000ca7bd846cf5d30`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (cited), flemish-vlarebo-2007/p-3aef641f254c64256eea8db5 (cited), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-c46ec4e4f05399fc1732b2a6 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), ovam-vlarem-i-annex1-2015-05-31/p-e8927e5b7f1f2065c06f7b6a (context), ovam-vlarem-i-annex1-2015-05-31/p-c071c72be889963d6d2cd669 (cited), ovam-vlarem-i-annex1-2015-05-31/p-b39f9caca83ab5eeea53d686 (cited), ovam-vlarem-i-annex1-2015-05-31/p-004f6d790b6f12f6b602326e (cited), ovam-vlarem-i-annex1-2015-05-31/p-c8a950830e02e6b36ed5a30b (cited), ovam-vlarem-i-annex1-2015-05-31/p-a9fdd2090a4eafaf73620202 (context), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7d0c7c382adf80a2f7016b99 (cited), ovam-vlarem-i-annex1-2015-05-31/p-1cb9e8389b55678beb1987a4 (context), ovam-vlarem-i-annex1-2015-05-31/p-d1aa1305f4c36b2ef425e44e (cited), ovam-vlarem-i-annex1-2015-05-31/p-049449ca54e47bbb777981c6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-483f30b3fafe85052edd2b50 (cited), ovam-vlarem-i-annex1-2015-05-31/p-224d685c9ae8b181f8c1eea0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133","kind":"reference","title":"VLAREBO Annex I: historical rubric 2.1.1. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"2.1.1."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan een toepassing als vermeld in het Bodemdecreet en het Vlarebo."},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"met een capaciteit van maximaal 10.000 m3"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"met een capaciteit van meer dan 10.000 m3"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e24","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e25","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e26","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"Uitzonderingen:\nDe voorlopige opslag en het demonteren,\nklieven, knippen, persen en / of zagen\nvan afvalstoffen op de plaats van de\nproductie, voorafgaand aan elke\ninzameling, zijn geen inrichtingen voor\nhet verwerken van afvalstoffen indien de\nopslag en de mechanische behandeling\ngebeuren in functie van een\ngeorganiseerde afvoer van afvalstoffen,\ntenzij anders bepaald in deze bijlage."},{"id":"e27","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"De opslag van afvalstoffen die ontstaan\nuit de aanvaardingsplicht of\nterugnameplicht of de vrijwillige\nterugname van stoffen, is geen inrichting\nvoor de verwerking van afvalstoffen"},{"id":"e28","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"indien aan beide volgende voorwaarden is\nvoldaan :\nde opslag gebeurt bij de\neindverkoper, tussenhandelaar,\nproducent of invoerder van de\nstoffen;\nde opslag gebeurt in functie van\neen georganiseerde regelmatige\nafvoer van de afvalstoffen, tenzij\nanders bepaald in deze bijlage.\nDeze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek."},{"id":"e29","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"Hergebruikcentra voor EEA waar\nuitsluitend afgedankte EEA die een\nvisuele voorselectie op herbruikbaarheid\nhebben ondergaan,\nworden opgeslagen, gesorteerd, getest\nen, als dat nodig is, worden gereinigd\nen/of hersteld, zijn geen inrichtingen voor\nde verwerking van afvalstoffen."},{"id":"e30","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"De opslag van afgedankte draagbare\nbatterijen, zoals gedefinieerd in het\nbesluit van de Vlaamse Regering van 17\nfebruari 2012 tot vaststelling van het\nVlaams reglement betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, op\neen inzamelpunt waar alleen"},{"id":"e31","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"De opslag van heel kleine huishoudelijke\nafgedankte elektrische en elektronische\napparaten"},{"id":"e32","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"eindgebuikers ze kunnen inleveren, is\ngeen inrichting voor de verwerking van\nafvalstoffen als de afvalstoffen regelmatig\nvoor verwerking worden afgevoerd en als\ndat gekoppeld is aan educatieve acties\ninzake preventie."},{"id":"e33","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c8a950830e02e6b36ed5a30b","quote":"is geen inrichting voor de verwerking van\nafvalstoffen als er cumulatief aan de\nvolgende voorwaarden wordt voldaan"},{"id":"e34","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d0c7c382adf80a2f7016b99","quote":"De hieronder genoemde drempelwaarden\nhebben in het algemeen betrekking op de\nproductiecapaciteit, op het vermogen, of\nop de opslagcapaciteit. Wanneer de\nexploitant in dezelfde milieutechnische\neenheid verscheidene activiteiten van\ndezelfde rubriek verricht, worden de\ncapaciteiten van de activiteiten bij elkaar\nopgeteld.\nOpslagcapaciteit : waar opslagcapaciteit\nwordt gebruikt, wordt de som bedoeld\nvan alle capaciteiten voor opslag van de\nverschillende soorten afvalstoffen"},{"id":"e35","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-0fba26945ce5940abec23440","quote":"afvalstoffen overeenkomstig het decreet\nvan 23 december 2011 betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen\n(Materialendecreet)"},{"id":"e36","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-049449ca54e47bbb777981c6","quote":"2.1.1. Opslag van afvalstoffen niet aan een 1 O,T B A\nverwerking van de afvalstoffen\nverbonden\nUitzondering\nDe hiernavolgende opslag is geen\ninrichting voor het verwerken van"},{"id":"e37","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-049449ca54e47bbb777981c6","quote":"a) de opslag van inerte bouw en\nsloopafval op de bedrijfsterreinen van\naannemers van bouw en\nwegeniswerken voor zover deze\nopgeslagen afvalstoffen nuttig\nworden toegepast of aangewend\nworden als grondstoffen zoals\ngedefinieerd in het besluit van de\nVlaamse Regering van 17 februari\n2012 tot vaststelling van het Vlaams"},{"id":"e38","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-483f30b3fafe85052edd2b50","quote":"reglement betreffende het duurzaam\nbeheer van materiaalkringlopen en\nafvalstoffen bij de uitoefening van de\nnormale bedrijfsactiviteit;"},{"id":"e39","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-483f30b3fafe85052edd2b50","quote":"b) de opslag van inerte bouw- en\nsloopafval op terreinen of bij\ninstallaties waarvoor een geldige\nmilieu- of bouwvergunning werd\nafgeleverd en voor zover deze opslag\nbijdraagt tot het realiseren van het\nvoorwerp van de vergunning;"},{"id":"e40","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-483f30b3fafe85052edd2b50","quote":"Deze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek (zie o.a.\nrubriek 30)"},{"id":"e41","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-d1aa1305f4c36b2ef425e44e","quote":"De opslag en overslag van dierlijke\nbijproducten die worden beschouwd als\nafvalstoffen zoals bedoeld in hetdecreet\nvan 23 december 2011 betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, zijn\ningedeeld onder de subrubriek 2.2.4 en"},{"id":"e42","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-049449ca54e47bbb777981c6","quote":"vallen niet onder deze subrubriek 2.1."}],"actor":{"text":"The operator (exploitant) of an installation within archived historical rubric 2.1.1 (Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden) whose operation began before 1 June 2015, and the transferor (overdrager) of the land concerned: Annex I footnote (1) refers to the obligations of the operator and transferor that follow from the Soil Decree or VLAREBO.","evidenceIds":["e1","e2","e4","e14"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"Row 2.1.1 sits in Annex I rubric 2 (Afvalstoffen), whose description reads 'inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten'. Under Annex I footnote (2) that referenced legislation is read as in force on 31 May 2015, unless expressly stated otherwise. The VLAREM I list of 31 May 2015 names the Materials Decree of 23 December 2011 instead. The definitions of waste in that legislation were not read for this record.","evidenceIds":["e15","e16","e35"]},{"text":"Row 2.1.1 is not the only Annex I row for waste storage not linked to processing. In the same group 2.1 (consolidated version 1356683), row 2.1.2 lists storage and transfer (overslag) of waste not linked to processing with a storage capacity above 1 tonne of waste that may also include asbestos waste (b) or of bonded asbestos-cement or other bonded asbestos building-material waste (c) in category A (see lk-7016b71a-2f4a-42a2-af92-000000000106), and row 2.1.3 lists an intermediate storage site for excavated soil that does not meet a use under the Soil Decree and VLAREBO in category O up to 10,000 m3 capacity (exploratory soil investigation at transfer, closure and bankruptcy only) and category A above 10,000 m3 (see lk-7016b71a-2f4a-42a2-af92-000000000107). An installation may therefore match both row 2.1.1 and a more specific row. The archived Annex I does not say how such an overlap is resolved, and the remarks to rubrics 2 and 2.1 in the unofficial consolidation of the VLAREM I list of 31 May 2015 do not say it either; the resolution is UNKNOWN, and category A must not be assumed to be the only category for such storage, in particular for an excavated-soil depot of at most 10,000 m3.","evidenceIds":["e2","e3","e5","e13","e17","e18","e19","e20","e21","e22","e23"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); that column was not read, so this record states nothing about such establishments, including any Soil Decree art. 33bis investigation duty.","evidenceIds":["e7"]},{"text":"Thresholds: under the remarks of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list, the thresholds generally refer to production capacity, power or storage capacity. If the operator carries out several activities of the same rubric in the same environmental-technical unit, their capacities are added up. Storage capacity means the sum of all capacities for storing the different kinds of waste.","evidenceIds":["e13","e34"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities as referred to in DABM art. 5.1.1, 11° (establishments and activities designated by the Flemish Government that are used temporarily, for at most one year when linked to a construction site or at most three months otherwise, and whose operation has no lasting effects on people and the environment) and mobile or movable establishments or activities as referred to in DABM art. 5.1.1, 10° (establishments or activities designated by the Flemish Government that by their nature can be used at different locations, whether or not within a permitted establishment). Which establishments the Flemish Government has designated is not stated in these definitions and was not read for this record, so it is UNKNOWN here.","evidenceIds":["e9","e10","e24","e25"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e11","e12"]},{"text":"Exception of row 2.1.1 itself in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not an installation for processing waste: (a) storage of inert construction and demolition waste on the business premises of building and road contractors, as far as the stored waste is usefully applied, or used as raw material as defined in the Flemish decree of 17 February 2012 (VLAREMA), in the normal business activity; (b) storage of inert construction and demolition waste on land or at installations for which a valid environmental or building permit was issued, as far as the storage helps to carry out what was permitted. Such storage can still be classified under another rubric (the list points to rubric 30, among others).","evidenceIds":["e13","e36","e37","e38","e39","e40"]},{"text":"Exceptions of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not installations for processing waste: (a) provisional storage, and dismantling, splitting, cutting, pressing and/or sawing, of waste at the place of production, before any collection, if the storage and the mechanical treatment take place in function of an organised removal of the waste, unless that list provides otherwise; (b) storage of waste that arises from an acceptance duty, a take-back duty or voluntary take-back, if it is kept at the final seller, intermediary, producer or importer of the substances and in function of an organised, regular removal, unless that list provides otherwise (it can then be classified under another rubric). Further exceptions, each with its own conditions, concern collection points for discarded portable batteries, reuse centres for discarded electrical equipment, and short collection campaigns for very small household appliances. Animal by-products regarded as waste are classified under 2.2.4, not under 2.1.","evidenceIds":["e13","e26","e27","e28","e29","e30","e32","e31","e33","e41","e42"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 3, row 3 (global row 9); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. It gives no time limit for the excepted storage and does not define \"normal business activity\"; whether a given yard meets the exception is a question of fact.","Row and category are the same in the consolidated Annex I (version 1356683) and in the fragment 1540429 of the merged record lk-7016b71a-2f4a-42a2-af92-000000000105. The Flemish Government designations of temporary and mobile installations were not read.","LR5 improvement 2026-12-25: the exceptions of row 2.1.1 and of rubric 2 and the rule for adding up capacities were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000105","evidenceIds":["e1","e2","e3"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000105 stated the same Annex I row (rubric 2.1.1, category A) from the Codex fragment version 1540429 with identical wording; merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e24"],"note":"Latest start among the quoted parts: art. 5.1.1 of the Flemish decree of 5 April 1995 on environmental policy, which defines the excluded temporary and mobile installations, is archived in the version from 3 November 2026. The quoted parts of VLAREBO start earlier (annex I at the latest on 1 April 2019, art. 21 on 12 February 2024), so the classification itself probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c127ceea-166a-42a6-9518-e5dc3d65e106

- inputSha256: `a58f30018871f5ed73117b396f472e83489a0be941cc6de1fe23f145311e02df`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-65bea184d5d14c0141525a99 (context), flemish-vlarebo-2007/p-6c42be50ae432ae1e943743f (cited), flemish-vlarebo-2007/p-068d7820ee369a04e469000a (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-e8927e5b7f1f2065c06f7b6a (context), ovam-vlarem-i-annex1-2015-05-31/p-c071c72be889963d6d2cd669 (cited), ovam-vlarem-i-annex1-2015-05-31/p-b39f9caca83ab5eeea53d686 (cited), ovam-vlarem-i-annex1-2015-05-31/p-004f6d790b6f12f6b602326e (cited), ovam-vlarem-i-annex1-2015-05-31/p-c8a950830e02e6b36ed5a30b (cited), ovam-vlarem-i-annex1-2015-05-31/p-a9fdd2090a4eafaf73620202 (context), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (context), ovam-vlarem-i-annex1-2015-05-31/p-7d0c7c382adf80a2f7016b99 (cited), ovam-vlarem-i-annex1-2015-05-31/p-171c1347c2633d9c49fa57a2 (context), ovam-vlarem-i-annex1-2015-05-31/p-5db72949b5e6899066798ef4 (cited), ovam-vlarem-i-annex1-2015-05-31/p-bb4749adee7c2a1e75f84862 (context), ovam-vlarem-i-annex1-2015-05-31/p-41aa36736058a80c40139ec6 (context), ovam-vlarem-i-annex1-2015-05-31/p-e992666088291256422b8b12 (cited), ovam-vlarem-i-annex1-2015-05-31/p-059f9f2effcd2722919ab6c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c127ceea-166a-42a6-9518-e5dc3d65e106","kind":"reference","title":"VLAREBO Annex I: historical rubric 2.4.7. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"2.4.7."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"Uitzonderingen:\nDe voorlopige opslag en het demonteren,\nklieven, knippen, persen en / of zagen\nvan afvalstoffen op de plaats van de\nproductie, voorafgaand aan elke\ninzameling, zijn geen inrichtingen voor\nhet verwerken van afvalstoffen indien de\nopslag en de mechanische behandeling\ngebeuren in functie van een\ngeorganiseerde afvoer van afvalstoffen,\ntenzij anders bepaald in deze bijlage."},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"De opslag van afvalstoffen die ontstaan\nuit de aanvaardingsplicht of\nterugnameplicht of de vrijwillige\nterugname van stoffen, is geen inrichting\nvoor de verwerking van afvalstoffen"},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"indien aan beide volgende voorwaarden is\nvoldaan :\nde opslag gebeurt bij de\neindverkoper, tussenhandelaar,\nproducent of invoerder van de\nstoffen;\nde opslag gebeurt in functie van\neen georganiseerde regelmatige\nafvoer van de afvalstoffen, tenzij\nanders bepaald in deze bijlage.\nDeze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek."},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"Hergebruikcentra voor EEA waar\nuitsluitend afgedankte EEA die een\nvisuele voorselectie op herbruikbaarheid\nhebben ondergaan,\nworden opgeslagen, gesorteerd, getest\nen, als dat nodig is, worden gereinigd\nen/of hersteld, zijn geen inrichtingen voor\nde verwerking van afvalstoffen."},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"De opslag van afgedankte draagbare\nbatterijen, zoals gedefinieerd in het\nbesluit van de Vlaamse Regering van 17\nfebruari 2012 tot vaststelling van het\nVlaams reglement betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, op\neen inzamelpunt waar alleen"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"De opslag van heel kleine huishoudelijke\nafgedankte elektrische en elektronische\napparaten"},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"eindgebuikers ze kunnen inleveren, is\ngeen inrichting voor de verwerking van\nafvalstoffen als de afvalstoffen regelmatig\nvoor verwerking worden afgevoerd en als\ndat gekoppeld is aan educatieve acties\ninzake preventie."},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c8a950830e02e6b36ed5a30b","quote":"is geen inrichting voor de verwerking van\nafvalstoffen als er cumulatief aan de\nvolgende voorwaarden wordt voldaan"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d0c7c382adf80a2f7016b99","quote":"De hieronder genoemde drempelwaarden\nhebben in het algemeen betrekking op de\nproductiecapaciteit, op het vermogen, of\nop de opslagcapaciteit. Wanneer de\nexploitant in dezelfde milieutechnische\neenheid verscheidene activiteiten van\ndezelfde rubriek verricht, worden de\ncapaciteiten van de activiteiten bij elkaar\nopgeteld.\nOpslagcapaciteit : waar opslagcapaciteit\nwordt gebruikt, wordt de som bedoeld\nvan alle capaciteiten voor opslag van de\nverschillende soorten afvalstoffen"},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-5db72949b5e6899066798ef4","quote":"(Er kan een overlapping zijn met\nandere subrubrieken van rubriek 2.)"},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e992666088291256422b8b12","quote":"2.4.7. De destructie of verwerking van 1 G,M,O,T,X A P J,R A,S\nkadavers of dierlijk afval met een\nverwerkingscapaciteit van meer dan\n10 ton per dag."}],"actor":{"text":"Installation matching archived rubric 2.4.7.: De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and, under Annex I note (4), to the explanations, remarks and exceptions in the VLAREM I rubric descriptions as in force on 31 May 2015 (stated in the last condition and in the exceptions). The rubric number is indicative under note (1); the description controls. For operations begun after 31 May 2015 the risk-installation list is column 8 of the DABM classification list, not this historical Annex I row.","evidenceIds":["e4","e6","e7","e8","e9"]},{"text":"Thresholds: under the remarks of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list, the thresholds generally refer to production capacity, power or storage capacity. If the operator carries out several activities of the same rubric in the same environmental-technical unit, their capacities are added up. Storage capacity means the sum of all capacities for storing the different kinds of waste. The list adds that rows of 2.4 can overlap with other subrubrics of rubric 2.","evidenceIds":["e7","e23","e24"]}],"exceptions":[{"text":"Article 21, second paragraph (version from 12 February 2024): not risk installations are installations closed before 11 February 1946, temporary installations and activities (DABM art. 5.1.1, 11°), mobile or movable installations or activities (DABM art. 5.1.1, 10°), the use of waste for functional paving on top of existing soil where the waste is clearly distinguishable from the soil material, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Exceptions of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not installations for processing waste: (a) provisional storage, and dismantling, splitting, cutting, pressing and/or sawing, of waste at the place of production, before any collection, if the storage and the mechanical treatment take place in function of an organised removal of the waste, unless that list provides otherwise; (b) storage of waste that arises from an acceptance duty, a take-back duty or voluntary take-back, if it is kept at the final seller, intermediary, producer or importer of the substances and in function of an organised, regular removal, unless that list provides otherwise (it can then be classified under another rubric). Further exceptions, each with its own conditions, concern collection points for discarded portable batteries, reuse centres for discarded electrical equipment, and short collection campaigns for very small household appliances. Row 2.4.7 itself has no remark or exception.","evidenceIds":["e7","e15","e16","e17","e18","e19","e21","e20","e22","e25"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 0, row 18 (global row 169); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The archived decree of 16 October 2026 amends VLAREBO art. 62 (investigation schedule) but not art. 21 or Annex I. The historical category alone does not determine the investigation due date; check the operative schedule and transfer rules. Relevance to construction companies is indirect (land acquisition or transfer).","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. The introduction to that list says that research and development activities and the testing of new products and processes are deemed not classified under rubrics marked X, as this one is. That rule stands outside the rubric description, so whether footnote (4) applies it here is UNKNOWN.","LR5 improvement 2026-12-25: the exceptions of rubric 2 and the rule for adding up capacities were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-3aef641f254c64256eea8db5 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
A
2.1.3.
Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan een toepassing als vermeld in het Bodemdecreet en het Vlarebo.
1°
met een capaciteit van maximaal 10.000 m3
O
2°
met een capaciteit van meer dan 10.000 m3
A
2.2
Opslag en nuttige toepassing van afvalstoffen
2.2.1.
Opslag en sortering van:
a)
inerte afvalstoffen
A
b)
selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (containerpark).
Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen
A
```

### flemish-vlarebo-2007 p-c46ec4e4f05399fc1732b2a6 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
c)
niet gevaarlijke afvalstoffen bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw en sloopafval, met een opslagcapaciteit van:
1°
maximaal 100 ton
A
2°
meer dan 100 ton
B
d)
andere niet gevaarlijke afvalstoffen, met een opslagcapaciteit van :
1°
maximaal 100 ton
A
2°
meer dan 100 ton
A
e)
gevaarlijke afvalstoffen, uitgezonderd de in subrubriek 2.2.1, b) ingedeelde inrichtingen, met een opslagcapaciteit van:
2°
meer dan 1 ton voor afvalstoffen andere dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
B
59.16
Extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën
1°
met een jaarlijks oplosmiddelverbruik van meer dan 10 ton
A
59.17
Vervaardiging van geneesmiddelen
1°
met een jaarlijks oplosmiddelverbruik van meer dan 50 ton
B
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60
Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2°
met een capaciteit van meer dan 10.000 m³
O
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m® O
Toelichting
```

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### ovam-vlarem-i-annex1-2015-05-31 p-e8927e5b7f1f2065c06f7b6a (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
februari 2012 tot vaststelling van het
Vlaams reglement betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen als
gevaarlijke afvalstoffen zijn gedefinieerd.
Niet gevaarlijke afvalstoffen zijn alle
afvalstoffen die overeenkomstig het
besluit van de Vlaamse Regering van 17
februari 2012 tot vaststelling van het
Vlaams reglement betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen niet
als gevaarlijke afvalstoffen zijn
gedefinieerd.
Voor de begrippen verwijdering en
nuttige toepassing gelden de definities
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 4/199
van hetbesluit van de Vlaamse Regering
van 17 februari 2012 tot vaststelling van
```

### ovam-vlarem-i-annex1-2015-05-31 p-c071c72be889963d6d2cd669 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
het Vlaams reglement betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen.
[...]
Uitzonderingen:
De voorlopige opslag en het demonteren,
klieven, knippen, persen en / of zagen
van afvalstoffen op de plaats van de
productie, voorafgaand aan elke
inzameling, zijn geen inrichtingen voor
het verwerken van afvalstoffen indien de
opslag en de mechanische behandeling
gebeuren in functie van een
georganiseerde afvoer van afvalstoffen,
tenzij anders bepaald in deze bijlage.
De opslag van afvalstoffen die ontstaan
uit de aanvaardingsplicht of
terugnameplicht of de vrijwillige
terugname van stoffen, is geen inrichting
voor de verwerking van afvalstoffen
```

### ovam-vlarem-i-annex1-2015-05-31 p-b39f9caca83ab5eeea53d686 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
indien aan beide volgende voorwaarden is
voldaan :
de opslag gebeurt bij de
eindverkoper, tussenhandelaar,
producent of invoerder van de
stoffen;
de opslag gebeurt in functie van
een georganiseerde regelmatige
afvoer van de afvalstoffen, tenzij
anders bepaald in deze bijlage.
Deze opslag kan wel ingedeeld zijn
volgens een andere rubriek.
De opslag van afgedankte draagbare
batterijen, zoals gedefinieerd in het
besluit van de Vlaamse Regering van 17
februari 2012 tot vaststelling van het
Vlaams reglement betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen, op
een inzamelpunt waar alleen
```

### ovam-vlarem-i-annex1-2015-05-31 p-004f6d790b6f12f6b602326e (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
eindgebuikers ze kunnen inleveren, is
geen inrichting voor de verwerking van
afvalstoffen als de afvalstoffen regelmatig
voor verwerking worden afgevoerd en als
dat gekoppeld is aan educatieve acties
inzake preventie.
Uitzonderingen:
Hergebruikcentra voor EEA waar
uitsluitend afgedankte EEA die een
visuele voorselectie op herbruikbaarheid
hebben ondergaan,
worden opgeslagen, gesorteerd, getest
en, als dat nodig is, worden gereinigd
en/of hersteld, zijn geen inrichtingen voor
de verwerking van afvalstoffen.
Uitzonderingen :
De opslag van heel kleine huishoudelijke
afgedankte elektrische en elektronische
apparaten als vermeld in artikel 1.2.1, §
3/1, 6°, van het besluit van de Vlaamse
```

### ovam-vlarem-i-annex1-2015-05-31 p-c8a950830e02e6b36ed5a30b (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 5/199
Regering van 17 februari 2012 tot
vaststelling van het Vlaams reglement
betreffende het duurzaam beheer van
materiaalkringlopen en afvalstoffen, met
uitzondering van lampen en rookmelders,
is geen inrichting voor de verwerking van
afvalstoffen als er cumulatief aan de
volgende voorwaarden wordt voldaan :
1° de opslag vindt plaats in een geschikt
recipiënt op een plaats waar maximaal
twee maal per jaar gedurende
maximaal zeven aansluitende
kalenderdagen heel kleine
huishoudelijke afgedankte elektrische
en elektronische apparaten worden
opgeslagen;
2° uiterlijk drie werkdagen na de
afsluiting van de periode, vermeld in
```

### ovam-vlarem-i-annex1-2015-05-31 p-a9fdd2090a4eafaf73620202 (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
punt 1°, wordt alles opgehaald door
een geregistreerd inzamelaar,
afvalstoffenhandelaar of -makelaar,
die daarover een overeenkomst heeft
gesloten met een beheersorganisme
ter uitvoering van een
milieubeleidsovereenkomst of met een
producent die beschikt over een
goedgekeurd individueel
afvalpreventie- en afvalbeheerplan;
3° de inzamelactie werd goedgekeurd
door de OVAM of georganiseerd door
het beheersorganisme ter uitvoering
van een milieubeleidsovereenkomst of
van een producent die beschikt over
een goedgekeurd individueel
afvalpreventie- en afvalbeheerplan als
vermeld in artikel 5.2.5.5 van het
besluit van de Vlaamse Regering van
17 februari 2012 tot vaststelling van
```

### ovam-vlarem-i-annex1-2015-05-31 p-0fba26945ce5940abec23440 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
met een opslagcapaciteit van 100.000 ton
of meer
Rubriek 1.5. Winning vloeibare koolwaterstoffen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
1.5. Winning van andere dan in 1.3 genoemde 1 E,N A P J B
vloeibare koolwaterstoffen, zoals
gedefinieerd in artikel 2, 2°, van het
decreet van 8 mei 2009 betreffende de
diepe ondergrond
Rubriek 2. AFVALSTOFFEN
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
2. Afvalstoffen
inrichtingen voor de verwerking van
afvalstoffen overeenkomstig het decreet
van 23 december 2011 betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen
(Materialendecreet) en zijn
```

### ovam-vlarem-i-annex1-2015-05-31 p-7d0c7c382adf80a2f7016b99 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
uitvoeringsbesluiten.
Opmerkingen:
De hieronder genoemde drempelwaarden
hebben in het algemeen betrekking op de
productiecapaciteit, op het vermogen, of
op de opslagcapaciteit. Wanneer de
exploitant in dezelfde milieutechnische
eenheid verscheidene activiteiten van
dezelfde rubriek verricht, worden de
capaciteiten van de activiteiten bij elkaar
opgeteld.
Opslagcapaciteit : waar opslagcapaciteit
wordt gebruikt, wordt de som bedoeld
van alle capaciteiten voor opslag van de
verschillende soorten afvalstoffen (bv. de
gerecupereerde afvalstoffen, de
restfracties).
Gevaarlijke afvalstoffen zijn alle
afvalstoffen die overeenkomstig het
besluit van de Vlaamse Regering van 17
```

### ovam-vlarem-i-annex1-2015-05-31 p-1cb9e8389b55678beb1987a4 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
Vlarebo
kingen nator verslag
1.2. Opslagplaats voor aardpek, teer, asfalt, 2 A
pek en dergelijke stoffen van meer dan
5.000 kg
Uitzondering : de tijdelijke opslag op een
bouwplaats is niet ingedeeld.
Rubriek 1.3. Commerciële winning van aardolie
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
1.3. Commerciële winning van aardolie 1 E,N A P J B
wanneer de gewonnen hoeveelheid meer
dan 500 ton aardolie per dag bedraagt
Rubriek 1.4. Opslag van aardolie, petrochemische of chemische producten
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 3/199
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
1.4. Installaties voor de opslag van aardolie, 1 A P J B
petrochemische of chemische producten
```

### ovam-vlarem-i-annex1-2015-05-31 p-6107f8fe0d81754d5a8daa22 (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107)

```text
1° met een capaciteit van maximaal 2 A,[...],O N O
10.000 m3
2° met een capaciteit van meer dan 1 [...],O N A
10.000 m3
Rubriek 2.2. Opslag en nuttige toepassing van afvalstoffen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
2.2 Opslag en nuttige toepassing van
afvalstoffen
Alle inrichtingen onder 2.2. zijn
inrichtingen waarin handelingen
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 7/199
gebeuren waardoor nuttige toepassing
van het merendeel van de afvalstoffen
mogelijk wordt. Het verbranden en
meeverbranden van afvalstoffen, alsook
het reinigen van recipiënten door
uitbranden, zijn ingedeeld onder rubriek
2.3., ook als die handeling als een
```

### ovam-vlarem-i-annex1-2015-05-31 p-75aebbc7bba84bf0f7792090 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c)

```text
nuttige toepassing (terugwinning van
energie of stoffen) wordt beschouwd.
2.2.1. Opslag en sortering van:
Sorteren is de afvalstoffen manueel of
met lichte gereedschappen soort bij soort
voegen. Indien het sorteren deel is van
andere ingedeelde handelingen op
afvalstoffen, valt 2.2.1 weg
a) inerte afvalstoffen 2 O, T A
b) selectief ingezamelde huishoudelijke 2 A,O, T A
afvalstoffen en met huishoudelijke
afvalstoffen vergelijkbare
bedrijfsafvalstoffen, met inbegrip van
gevaarlijk afval (containerpark)
Het is een inrichting van een
exploitant die belast is met de
inzameling van huishoudelijke
afvalstoffen
c) niet gevaarlijke afvalstoffen
bestaande uit papier en karton, hout,
```

### ovam-vlarem-i-annex1-2015-05-31 p-0e685d54fee116cc613611b8 (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c)

```text
textiel, kunststoffen, metaal, glas,
rubber, bouw en sloopafval, met een
opslagcapaciteit van:
1° maximaal 100 ton 2 O,T A
2° meer dan 100 ton 1 O,T B B
d) andere niet gevaarlijke afvalstoffen,
met een opslagcapaciteit van :
1° maximaal 100 ton 2 O,T A
2° meer dan 100 ton 1 O,T B A
e) gevaarlijke afvalstoffen, uitgezonderd
de in subrubriek 2.2.1, b) ingedeelde
inrichtingen, met een opslagcapaciteit
van:
1° maximaal 1 ton 2 O,T [...]
2° meer dan 1 ton voor afvalstoffen 1 O,T A P J B
andere dan asbestafval bestaande
uit asbestcement of andere
asbesthoudende bouwmaterialen
waarin asbest in gebonden vorm
aanwezig is
```

### flemish-vlarebo-2007 p-65bea184d5d14c0141525a99 (context by lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
behandeling van slakken en as;
B
5°
behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan.
B
b)
nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
(Als de behandeling van het afval beperkt blijft tot anaërobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
1°
biologische behandeling;
A
2°
voorbehandeling van afval voor verbranding of meeverbranding;
A
3°
behandeling van slakken en as;
B
4°
behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan.
B
```

### flemish-vlarebo-2007 p-6c42be50ae432ae1e943743f (cited by lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
2.4.4.
Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen.
B
2.4.5.
Tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4. vallen, in afwachting van de behandelingen, vermeld onder rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 , met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van productie die aan inzameling voorafgaat.
B
2.4.6.
Ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton.
B
2.4.7.
De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag.
A
Rubriek 3. AFVALWATER EN KOELWATER
3.6.
Afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijhorende slibproductie:
3.
voor de behandeling van bedrijfsafvalwater dat al of niet één of meer van de in bijlage 2C bij titel I van het VLAREM bedoelde gevaarlijke stoffen bevat in concentraties hoger dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van titel II van het Vlarem, met uitzondering van de in rubriek 3.6.5 ingedeelde inrichtingen, met een effluent:
2°
van meer dan 5 m3/h tot en met 50 m3/h
A
```

### flemish-vlarebo-2007 p-068d7820ee369a04e469000a (context by lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
3°
van meer dan 50 m3/h
B
4.
voor de behandeling van afvalwater aangevoerd via openbare riolen en/of collectoren met een zuiveringscapaciteit :
3°
met een capaciteit van 500 tot 100.000 inwonerequivalenten
O
4°
met een capaciteit van 100.000 inwonerequivalenten of meer
A
6.
onafhankelijk geëxploiteerde installaties voor de behandeling van industrieel afvalwater ten dienste van een of meer activiteiten, aangeduid met een “R” in de zevende kolom van deze lijst, met een capaciteit van 10.000 m3 per dag of meer
A
7.
Een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van de indelingslijst van Vlarem I, bijlage I dd 20/09/2013
A
Rubriek 4. BEDEKKINGSMIDDELEN (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
4.1.
Inrichtingen voor de productie van lak, verf, drukinkten en/of pigmenten alsmede voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarebo-2007 p-ed03268162a6e284f069ec81 (cited by lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
B
2.4.2. De verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
a) niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur; A
b) gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag. B
2.4.3. a) de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
1° biologische behandeling; A
2° fysisch-chemische behandeling; A
3° voorbehandeling van afval voor verbranding of meeverbranding; A
4° behandeling van slakken en as; B
5° behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan. B
b) nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
(Als de behandeling van het afval beperkt blijft tot anaërobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
1° biologische behandeling; A
2° voorbehandeling van afval voor verbranding of meeverbranding; A
3° behandeling van slakken en as; B
4° behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan. B
2.4.4. Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen. B
2.4.5. Tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4. vallen, in afwachting van de behandelingen, vermeld onder rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 , met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van productie die aan inzameling voorafgaat. B
2.4.6. Ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton. B
2.4.7. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag. A
```

### flemish-vlarebo-2007 p-4b62adab5e717eb82d53e244 (cited by lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-6eb8cbd8867e4d5b38d788c1 (context by lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 4. BEDEKKINGSMIDDELEN (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
4.1. Inrichtingen voor de productie van lak, verf, drukinkten en/of pigmenten alsmede voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
2° meer dan 10 kW tot en met 200 kW B, I
3° meer dan 200 kW B, I
4.2 Inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling B
4.3. Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen
a) Inrichtingen voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsmede inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:
1° i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
2° i) meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
3° meer dan 200 kW A
b) Inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen, met een geïnstalleerde totale drijfkracht van:
1) i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
```

### ovam-vlarem-i-annex1-2015-05-31 p-171c1347c2633d9c49fa57a2 (context by lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
worden dammen of andere structuren
gerekend voor het bevatten,
vasthouden, beperken of anderszins
ondersteunen van een dergelijke
voorziening, alsmede, maar niet
uitsluitend, afvalbergen en bekkens,
maar met uitzondering van
uitgravingen waarin afval wordt
teruggeplaatst na extractie van het
mineraal met het oog op rehabilitatie-
en bouwdoeleinden.
2.3.12 Dierenbegraafplaatsen 2 O,W N
2.3.13 Opslag en behandeling met vochtige 1 G,O,M,T A J O
hitte en mechanische verkleining
van infectieuze afvalstoffen
Rubriek 2.4. Afvalbeheer in het kader van industriële emissies
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
2.4. Afvalbeheer in het kader van
industriële emissies.
```

### ovam-vlarem-i-annex1-2015-05-31 p-5db72949b5e6899066798ef4 (cited by lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
Voor de rubrieken 2.4.1. en 2.4.3 a)
en b) wordt de capaciteit bepaald op
dit rubrieksniveau en niet op het
niveau van de onderliggende
opsplitsing van die rubrieken.
(Er kan een overlapping zijn met
andere subrubrieken van rubriek 2.)
2.4.1. De verwijdering of nuttige 1 G,M,O,T,X A P J,R B,S
toepassing van gevaarlijke
afvalstoffen met een capaciteit van
meer dan 10 ton per dag door
middel van een of meer van de
volgende activiteiten:
a) biologische behandeling;
b) fysisch-chemische behandeling;
c) mengen of vermengen
voorafgaand aan een van de
onder rubriek 2.4.1 en 2.4.2
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 21/199
```

### ovam-vlarem-i-annex1-2015-05-31 p-bb4749adee7c2a1e75f84862 (context by lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
vermelde behandelingen;
d) herverpakking voorafgaand aan
een van de onder rubriek 2.4.1
en 2.4.2 vermelde
behandelingen;
e) terugwinning/regeneratie van
oplosmiddelen;
f) recycling/terugwinning van
andere anorganische materialen
dan metalen of
metaalverbindingen;
g) regeneratie van zuren of basen;
h) terugwinning van bestanddelen
die worden gebruikt om
vervuiling tegen te gaan;
i) terugwinning van bestanddelen
uit katalysatoren;
j) herraffinage van olie en ander
hergebruik van olie;
k) opslag in waterbekkens.
```

### ovam-vlarem-i-annex1-2015-05-31 p-1388f909bb42780d9a21314f (context by lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd)

```text
activiteiten, met uitzondering
van de activiteiten, vermeld in
rubriek 3.6.4:
(Als de behandeling van het afval
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 22/199
beperkt blijft tot anaërobe
vergisting, bedraagt de
capaciteitsdrempelwaarde voor
die activiteit 100 ton per dag.)
1° biologische behandeling; 1 G,M,O,T,X A P J,R A,S
2° voorbehandeling van afval 1 G,M,O,T,X A P J,R A,S
voor verbranding of
meeverbranding;
3° behandeling van slakken en 1 G,M,O,T,X A P J,R B,S
as;
4° behandeling in shredders van 1 G,M,O,T,X A P J,R B,S
metaalafval, met inbegrip van
afgedankte elektrische en
elektronische apparatuur en
```

### ovam-vlarem-i-annex1-2015-05-31 p-41aa36736058a80c40139ec6 (cited by lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
autowrakken en de
onderdelen daarvan.
2.4.4. Stortplaatsen die meer dan 10 ton 1 G,O,T,X A P J,R B,S
per dag ontvangen of een totale
capaciteit van meer dan 25.000 ton
hebben, met uitzondering van
stortplaatsen voor inerte
afvalstoffen.
2.4.5. Tijdelijke opslag van gevaarlijke 1 G,O,T,X A P J,R B,S
afvalstoffen die niet onder rubriek
2.4.4. vallen, in afwachting van de
behandelingen, vermeld onder
rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 ,
met een totale capaciteit van meer
dan 50 ton, met uitsluiting van
tijdelijke opslag op de plaats van
productie die aan inzameling
voorafgaat.
2.4.6. Ondergrondse opslag van 1 N,O,W,T,X A P J B,S
gevaarlijke afvalstoffen met een
```

### ovam-vlarem-i-annex1-2015-05-31 p-e992666088291256422b8b12 (cited by lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
totale capaciteit van meer dan 50
ton.
2.4.7. De destructie of verwerking van 1 G,M,O,T,X A P J,R A,S
kadavers of dierlijk afval met een
verwerkingscapaciteit van meer dan
10 ton per dag.
Rubriek 3. AFVALWATER EN KOELWATER
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
3. Afvalwater en koelwater
Opmerkingen:
1. Indien de lozing niet kan worden
ingedeeld volgens de
debietsafhankelijke criteria, kunnen de
volgende omrekeningseenheden
worden toegepast om de klasse te
bepalen :
- indelingscriterium x 10 = m³/dag
- indelingscriterium x 200 =
m³/maand
```

### ovam-vlarem-i-annex1-2015-05-31 p-059f9f2effcd2722919ab6c7 (cited by lk-1efc675e-3ee1-4f54-b293-d9c977cdf946, lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
- indelingscriterium x 2.000 =
m³/jaar
2. De hierna vermelde inrichtingen zijn
niet ingedeeld:
a) het lozen van huishoudelijk
afvalwater, met inbegrip van de
eventueel bijbehorende
afvalwaterzuiveringsinstallatie,
voor zover dit afvalwater
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 23/199
afkomstig is van
woongelegenheden
b) het lozen van huishoudelijk
afvalwater, ander dan afkomstig
van woongelegenheden, met
inbegrip van de eventueel
bijbehorende
afvalwaterzuiveringsinstallatie,
voor zover die niet meer bedraagt
```

### flemish-vlarebo-2007 p-a249b21d6fdfbe865b6c3455 (context by lk-3297f3f8-6298-4292-b78b-fafb06697d4c)

```text
B
3°
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
B
2.2.2.
Opslag en mechanische behandeling van:
a)
inerte afvalstoffen, met een opslagcapaciteit van:
1°
maximaal 1.000 m³
A
2°
meer dan 1.000 m³
A
b)
niet gevaarlijke afvalstoffen uit 2.2.1.c., met een opslagcapaciteit van:
1°
maximaal 100 ton
A
2°
```

### flemish-vlarebo-2007 p-173acca20b88f796baccbcc9 (context by lk-7016b71a-2f4a-42a2-af92-000000000094)

```text
Van de ontvangsten van de bronretributie voor het bodemattest wordt 25 % toegewezen aan het Bodembeschermingsfonds, vermeld in artikel 17 van het decreet van 19 december 2003 houdende bepalingen tot begeleiding van de begroting 2004.
```

### flemish-vlarebo-2007 p-9aff58caeb21fa7f9a20e3b5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1. Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.) B
1.2. Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg A
1.3. Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt B
1.4. Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer B
1.5. Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-b2f2d146a4f31e42005d325c (cited by lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 3. AFVALWATER EN KOELWATER
3.6. Afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijhorende slibproductie:
3. voor de behandeling van bedrijfsafvalwater dat al of niet één of meer van de in bijlage 2C bij titel I van het VLAREM bedoelde gevaarlijke stoffen bevat in concentraties hoger dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van titel II van het Vlarem, met uitzondering van de in rubriek 3.6.5 ingedeelde inrichtingen, met een effluent:
2° van meer dan 5 m3/h tot en met 50 m3/h A
3° van meer dan 50 m3/h B
4. voor de behandeling van afvalwater aangevoerd via openbare riolen en/of collectoren met een zuiveringscapaciteit :
3° met een capaciteit van 500 tot 100.000 inwonerequivalenten O
4° met een capaciteit van 100.000 inwonerequivalenten of meer A
6. onafhankelijk geëxploiteerde installaties voor de behandeling van industrieel afvalwater ten dienste van een of meer activiteiten, aangeduid met een “R” in de zevende kolom van deze lijst, met een capaciteit van 10.000 m3 per dag of meer A
7. Een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van de indelingslijst van Vlarem I, bijlage I dd 20/09/2013 A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000120, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000120, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
ART. 5.1.1. (vanaf 2026-11-03)
In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde ingedeelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte geen betrekking heeft;
d) het splitsen van een ingedeelde inrichting of activiteit in meerdere ingedeelde inrichtingen of activiteiten voor zover geen afbreuk wordt gedaan aan de definitie van een ingedeelde inrichting of activiteit, vermeld in punt 8°.
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.
```

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-7016b71a-2f4a-42a2-af92-000000000094, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000120, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### ovam-vlarem-i-annex1-2015-05-31 p-de36f2c950e8477374be3ebf (context by lk-7016b71a-2f4a-42a2-af92-000000000094)

```text
i) 5.5. voor activiteiten betreffende productie door biologische omzetting;
j) 7.11. voor activiteiten betreffende productie door biologische omzetting;
k) 43.3. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari
2013 bij de vergunningverlenende overheid werd ingediend en de inrichting nog niet in
gebruik genomen werd op 20 september 2013: vóór de inrichting in gebruik genomen
wordt.
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
Rubriek 1.1. Raffinage, distillatie, kraken, vergassen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
1.1. Niet in rubriek 20.1.2. begrepen 1 M,X,Yk A P J,R B,S
inrichtingen voor de raffinage, voor de
distillatie, het kraken, het vergassen of
enige andere wijze van verwerking van
aardolie of aardolieproducten (Voor het
raffineren van ruwe aardolie: zie rubriek
20.1.2.)
Rubriek 1.2. Opslagplaats voor aardpek, teer, asfalt, pek > 5.000 kg
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar-
```

### flemish-vlarebo-2007 p-3a3cdf867b23d11a83f77919 (context by lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60 Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2° met een capaciteit van meer dan 10.000 m³ O
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-69d966f71da0e8828495b495 (cited by lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 2. AFVALSTOFFEN
2. Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1 Opslag en overslag van afvalstoffen
2.1.1. Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden A
2.1.2. Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b) meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten A
c) meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is A
2.1.3. Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan een toepassing als vermeld in het Bodemdecreet en het Vlarebo.
1° met een capaciteit van maximaal 10.000 m3 O
2° met een capaciteit van meer dan 10.000 m3 A
2.2 Opslag en nuttige toepassing van afvalstoffen
2.2.1. Opslag en sortering van:
a) inerte afvalstoffen A
b) selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (containerpark).
```

### flemish-vlarebo-2007 p-2a3db7343f2b9138aa331d20 (context by lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen A
c) niet gevaarlijke afvalstoffen bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw en sloopafval, met een opslagcapaciteit van:
1° maximaal 100 ton A
2° meer dan 100 ton B
d) andere niet gevaarlijke afvalstoffen, met een opslagcapaciteit van :
1° maximaal 100 ton A
2° meer dan 100 ton A
e) gevaarlijke afvalstoffen, uitgezonderd de in subrubriek 2.2.1, b) ingedeelde inrichtingen, met een opslagcapaciteit van:
2° meer dan 1 ton voor afvalstoffen andere dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B
3° meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B
2.2.2. Opslag en mechanische behandeling van:
a) inerte afvalstoffen, met een opslagcapaciteit van:
1° maximaal 1.000 m³ A
2° meer dan 1.000 m³ A
b) niet gevaarlijke afvalstoffen uit 2.2.1.c., met een opslagcapaciteit van:
1° maximaal 100 ton A
2° meer dan 100 ton B
c) niet gevaarlijk schroot, met een opslagcapaciteit van:
1° maximaal 10 ton O
2° meer dan 10 ton tot en met 100 ton A
```

### flemish-vlarebo-2007 p-3cd2049d10a34e66593de49b (context by lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
29.5.8. Inrichting voor het uitstampen van metalen door middel van springstoffen O
29.5.9. Installaties voor de verwerking van ferrometalen door:
- warmwalsen;
- koudwalsen van vlakke platen;
- smeden met hamers;
- het aanbrengen van deklagen van gesmolten metaal;
met een productiecapaciteit van 100.000 ton per jaar of meer. B
29.5.10. Thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
2° Overige:
a) tot en met 0,2 MW, waarbij wel een of meer van de in 29.5.10.2.1° vermelde verwijderingsactiviteiten plaatsvinden; O
b) meer dan 0,2 MW. A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (cited by lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (context by lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### ovam-vlarem-i-annex1-2015-05-31 p-d1aa1305f4c36b2ef425e44e (cited by lk-7016b71a-2f4a-42a2-af92-000000000106, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
het Vlaams reglement betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen;
4° de actie wordt gekoppeld aan
educatieve acties inzake preventie,
hergebruik en verwerking van
afgedankte elektrische en
elektronische apparaten.
Rubriek 2.1. Opslag en overslag van afvalstoffen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
2.1 Opslag en overslag van afvalstoffen
Opmerking:
De opslag en overslag van dierlijke
bijproducten die worden beschouwd als
afvalstoffen zoals bedoeld in hetdecreet
van 23 december 2011 betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen, zijn
ingedeeld onder de subrubriek 2.2.4 en
```

### ovam-vlarem-i-annex1-2015-05-31 p-049449ca54e47bbb777981c6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000106, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
vallen niet onder deze subrubriek 2.1.
2.1.1. Opslag van afvalstoffen niet aan een 1 O,T B A
verwerking van de afvalstoffen
verbonden
Uitzondering
De hiernavolgende opslag is geen
inrichting voor het verwerken van
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 6/199
afvalstoffen :
a) de opslag van inerte bouw en
sloopafval op de bedrijfsterreinen van
aannemers van bouw en
wegeniswerken voor zover deze
opgeslagen afvalstoffen nuttig
worden toegepast of aangewend
worden als grondstoffen zoals
gedefinieerd in het besluit van de
Vlaamse Regering van 17 februari
2012 tot vaststelling van het Vlaams
```

### ovam-vlarem-i-annex1-2015-05-31 p-483f30b3fafe85052edd2b50 (cited by lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
reglement betreffende het duurzaam
beheer van materiaalkringlopen en
afvalstoffen bij de uitoefening van de
normale bedrijfsactiviteit;
b) de opslag van inerte bouw- en
sloopafval op terreinen of bij
installaties waarvoor een geldige
milieu- of bouwvergunning werd
afgeleverd en voor zover deze opslag
bijdraagt tot het realiseren van het
voorwerp van de vergunning;
c) [...]
Deze opslag kan wel ingedeeld zijn
volgens een andere rubriek (zie o.a.
rubriek 30)
2.1.2. Opslag en overslag van afvalstoffen die
niet aan verwerking verbonden zijn, met
een opslagcapaciteit van (overslag van
afvalstoffen is het bijeenvoegen van
gelijksoortige afvalstoffen in grotere
```

### ovam-vlarem-i-annex1-2015-05-31 p-224d685c9ae8b181f8c1eea0 (cited by lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
recipiënten en/of transportmiddelen met
het oog op een rendabeler transport
ervan):
a) maximaal 1 ton 2 O, T [...]
b) meer dan 1 ton voor afvalstoffen die 1 O, T B A
ook asbestafval als bedoeld sub c)
kunnen omvatten
c) meer dan 1 ton voor asbestafval 1 O, T N A
bestaande uit asbestcement of
andere asbesthoudende
bouwmaterialen waarin asbest in
gebonden vorm aanwezig is
2.1.3. Tussentijdse opslagplaats voor
uitgegraven bodem die niet voldoet aan
een toepassing als vermeld in het
Bodemdecreet en het Vlarebo.
Bijhorende beperkte mechanische
activiteiten, zoals het sorteren en/of
zeven van uitgegraven bodem zijn
begrepen in deze rubriek
```

### flemish-vlarebo-2007 p-864ee21f1c7656767cdd93b1 (cited by lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
a) monostortplaatsen voor baggerspecie en/of ruimingsspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur A, I
c) opslag van sub a) bedoelde baggerspecie en/of ruimingsspecie in afwachting van behandeling A, I
d) mechanische, fysisch-chemische en/of biologische behandeling van sub a) bedoelde baggerspecie en/of ruimingsspecie A, I
2.3.9. Installaties voor de verwijdering van niet-gevaarlijke afvalstoffen, met een capaciteit van meer dan 50 ton per dag, met uitzondering van de installaties, vermeld in 2.4.3, a), i en ii. A
2.3.11. Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:
a) geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval; A, I
b) een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd; A, I
2.4. Afvalbeheer in het kader van industriële emissies
2.4.1. De verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten:
a) biologische behandeling;
b) fysisch-chemische behandeling;
c) mengen of vermengen voorafgaand aan een van de onder rubriek 2.4.1 en 2.4.2 vermelde behandelingen;
d) herverpakking voorafgaand aan een van de onder rubriek 2.4.1 en 2.4.2 vermelde behandelingen;
e) terugwinning/regeneratie van oplosmiddelen;
f) recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen;
g) regeneratie van zuren of basen;
h) terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan;
i) terugwinning van bestanddelen uit katalysatoren;
j) herraffinage van olie en ander hergebruik van olie;
k) opslag in waterbekkens.
```

### flemish-vlarebo-2007 p-670f7b4066f693413d7e9a50 (context by lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7016b71a-2f4a-42a2-af92-000000000117)

```text
In de gemeentelijke inventaris wordt minstens de volgende informatie over een grond opgenomen en beheerd :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het coördinatenstelsel dat in het Vlaamse Gewest gehanteerd wordt en dat onweerlegbaar de ligging ten opzichte van de perceelgrenzen bepaalt;
2° de inrichtingen, vermeld in artikel 22, die op de grond gevestigd zijn of waren :
a) nummer, beschrijving en categorie van de inrichting, zoals ingedeeld in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
b) start- en einddatum van de exploitatie van de inrichting, als die informatie beschikbaar is;
3° de identiteit van de eigenaar.
```

### flemish-vlarebo-2007 p-30d19601cf2c99135f1bf068 (cited by lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7016b71a-2f4a-42a2-af92-000000000117)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de tien jaar.
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (context by lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109, lk-7016b71a-2f4a-42a2-af92-000000000117)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-5cade6f85b76336e5eb0d9e0 (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
Met behoud van de toepassing van artikel 76 van de Vlaamse Codex Overheidsfinanciën van 29 maart 2019, kan de OVAM in de volgende gevallen de uitbetaalde cofinanciering geheel of gedeeltelijk terugvorderen:
1° bij vaststelling dat de cofinanciering uitbetaald is op basis van onjuiste of onvolledige gegevens, opgenomen in de aanvraag tot cofinanciering;
2° bij vaststelling dat de bepalingen, vastgesteld bij of krachtens het Bodemdecreet, niet zijn nageleefd bij de uitvoering van het beschrijvend bodemonderzoek.
In geval van terugvordering wordt de Europese referentievoet voor terugvordering van onrechtmatig verleende staatssteun toegepast.
```

### flemish-vlarebo-2007 p-7070783f5b21753df632941f (cited by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :
1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;
2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.
In de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :
1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :
a) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;
b) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;
2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;
3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;
4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.
Het nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-3f2d99b657b6a45f74ca1c09 (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
§ 2. ...
```

### flemish-vlarebo-2007 p-b1f580e7776e7b703968adb6 (context by lk-7016b71a-2f4a-42a2-af92-000000000108, lk-7016b71a-2f4a-42a2-af92-000000000109)

```text
g) waterzuiveringsslib A
2.3.5. Opslag en reiniging van metalen recipiënten door uitbranden B
2.3.6. Stortplaatsen, andere dan die vermeld in rubriek 2.3.7, van:
Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voorzover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem, mergel en grindafzettingen) is geen stortactiviteit0
a) Categorie 3: stortplaats voor inerte afvalstoffen
1) stortplaats voor inerte afvalstoffen A, I
2) monostortplaats voor inerte afvalstoffen A, I
b) Categorie 2: stortplaats voor niet gevaarlijke afvalstoffen
1) stortplaats voor gemengde niet-gevaarlijke huishoudelijke vaste afvalstoffen met hoog gehalte aan organisch/bioafbreekbaar en anorganisch afval B, I
2) stortplaats voor voornamelijk organisch niet-gevaarlijke afvalstoffen B, I
3) stortplaats voor anorganische niet-gevaarlijke afvalstoffen met laag organisch/bioafbreekbaar gehalte B, I
4) monostortplaats voor niet-gevaarlijke afvalstoffen, andere dan inerte afvalstoffen B, I
5) stortplaats voor niet-gevaarlijke afvalstoffen van iedere andere oorsprong die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet gevaarlijk afval (criteria: zie afdeling 5.2.4 van titel II van het VLAREM) B, I
6) stortplaats voor stabiele, niet-reactieve gevaarlijke afvalstoffen (bij voorbeeld verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de onder 5° vermelde niet gevaarlijke afvalstoffen, en die voldoen aan de relevante aanvaardingscriteria (criteria: zie afdeling 5.2.4 van titel II van het VLAREM); die gevaarlijke afvalstoffen worden niet gestort in cellen die voor biologisch afbreekbare niet gevaarlijke afvalstoffen bestemd zijn B, I
c) Categorie 1: stortplaats voor gevaarlijke afvalstoffen
1) stortplaats voor gevaarlijke afvalstoffen die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor gevaarlijke afvalstoffen (criteria: zie afdeling 5.2.4 van titel II van het VLAREM) B, I
2) monostortplaats voor gevaarlijke afvalstoffen B, I
3) monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B, I
4) Ondergrondse opslagplaats voor gevaarlijke afvalstoffen B, I
2.3.7. Opslag, behandeling en verwijdering van baggerspecie met uitzondering van het ter plaatse uitspreiden van niet-verontreinigde ruimingsspecie
```

### flemish-vlarebo-2007 p-cca06ffde6e6d0102ce2e232 (context by lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 5. PESTICIDEN (biociden en gewasbeschermingsmiddelen)
5.1. Inrichtingen voor het bereiden of het formuleren van pesticiden, andere dan die, vermeld in rubriek 5.4 B
5.2. Inrichtingen voor het verpakken van pesticiden B
5.3. Opslagplaatsen, met uitzondering van die, vermeld in rubrieken 17 en 48, voor pesticiden van:
1° b) meer dan 1 ton tot en met 2 ton A
2° meer dan 2 ton A
5.4. Productie van pesticiden met een jaarcapaciteit:
1° tot en met 30.000 ton B
2° meer dan 30.000 ton B
5.5. Fabricage van pesticiden B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### ovam-vlarem-i-annex1-2015-05-31 p-e82e0c05326f001e3411a97b (cited by lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119)

```text
dan 600 m³/jaar;
c) het beheren van
inrichtingsmaatregelen in een
onbevaarbare waterloop of een
kunstmatige afvoerweg voor
hemelwater die tot doel hebben
het zelfzuiverend vermogen van de
waterloop te verbeteren;
d) het afscheiden van grove
bestanddelen uit het waterig
medium door middel van een zeef
of een rooster;
e) het scheiden van bestanddelen
aanwezig in het waterig medium
op basis van het verschil in
dichtheid tussen de aanwezige
vervuilde bestanddelen en het
waterig medium (bv. KWS-
afscheider, vetvanger),
uitgezonderd centrifuges;
```

### ovam-vlarem-i-annex1-2015-05-31 p-3aaeea60b7134f4d5194527e (cited by lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119)

```text
f) een septische put behorende bij de
lozing van huishoudelijk afvalwater
[...] [...]
3. Voor de toepassing van deze rubriek
wordt:
a) onder “het gemeentelijk
zoneringsplan” verstaan, het
zoneringsplan bedoeld in artikel 1,
6° van het besluit van de Vlaamse
Regering van 10 maart 2006
houdende de vaststelling van de
regels voor de scheiding tussen de
gemeentelijke en
bovengemeentelijke
saneringsverplichting en de
vaststelling van de
zoneringsplannen;
b) voor de definitie van het begrip
“inwonersequivalent” verwezen
naar het artikel 1.1.2 van titel II
```

### ovam-vlarem-i-annex1-2015-05-31 p-8d898ec19c817db1301d03f6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119)

```text
van het VLAREM onder de subtitel
“Stedelijk Afvalwater”.
[...] [...]
4. De lozingen van afvalwater, vallend
onder de toepassing van rubriek 15.5
en rubriek 19.8 zijn niet ingedeeld in
onderhavige rubriek 3
Rubriek 3.1. Lozen van bedrijfsafvalwater niet in rubriek 3.4 of 3.6 begrepen
[...]
Rubriek 3.2. Lozen van huishoudelijk afvalwater niet in rubriek 3.3 en 3.6 begrepen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
3.2. Het, zonder behandeling in een
afvalwaterzuiveringsinstallatie, lozen van
huishoudelijk afvalwater, ander dan
afkomstig van woongelegenheden, met
een debiet van meer dan 600 m³/jaar:
[...] [...] [...]
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 24/199
```

### ovam-vlarem-i-annex1-2015-05-31 p-8e6e252ec4276ef1ed400502 (context by lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119)

```text
2° wanneer het lozingspunt is gelegen
in een gemeente waarvoor het
gemeentelijk zoneringsplan definitief
is vastgesteld
a) lozingspunt gelegen in een 3
centraal gebied en/of een
collectief geoptimaliseerd en
individueel te optimaliseren
buitengebied en/of buiten het
zoneringsplan
b) lozingspunt gelegen in een 2 T
collectief te optimaliseren
buitengebied
Rubriek 3.3. Lozen van niet in rubriek 3.6 begrepen huishoudelijk afvalwater in openbare riolen
[...]
Rubriek 3.4. Lozen van bedrijfsafvalwater
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
3.4. Het, zonder behandeling in een
afvalwaterzuiveringsinstallatie, lozen van
```

### ovam-vlarem-i-annex1-2015-05-31 p-0f9c5a78a0c30192e4969cf8 (context by lk-7016b71a-2f4a-42a2-af92-000000000117)

```text
1° tot en met 2 m³/h 3
2° van meer dan 2 m³/h tot en met 100 2 A,M,T
m³/h
3° van meer dan 100 m³/h 1 M,T B P J
Rubriek 3.6. Afvalwaterzuiveringsinstallaties
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
3.6. Afvalwaterzuiveringsinstallaties, met
inbegrip van het lozen van het
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 25/199
effluentwater en het ontwateren van de
bijhorende slibproductie:
1. voor de behandeling van huishoudelijk 3
afvalwater, ander dan afkomstig van
woongelegenheden, met een debiet
van meer dan 600 m³/jaar
2. [opgeheven]
3. voor de behandeling van
bedrijfsafvalwater dat al of niet één of
```

### ovam-vlarem-i-annex1-2015-05-31 p-0d06df6720b677ca971a1222 (cited by lk-7016b71a-2f4a-42a2-af92-000000000117)

```text
meer van de in bijlage 2C bij titel I
van het VLAREM bedoelde gevaarlijke
stoffen bevat in concentraties hoger
dan de indelingscriteria, vermeld in de
kolom “indelingscriterium GS
(gevaarlijke stoffen)” van artikel 3 van
bijlage 2.3.1 van titel II van het
Vlarem, met uitzondering van de in
rubriek 3.6.5 ingedeelde inrichtingen,
met een effluent:
opmerking: indien het
indelingscriterium GS voor een
lozingsparameter lager ligt dan de
rapportagegrens, vermeld in artikel 4
van bijlage 4.2.5.2 van titel II van het
VLAREM, wordt voor deze parameter
de rapportagegrens gehanteerd.
1° tot en met 5 m³/h
a) wanneer het effluentwater 3
geen gevaarlijke stoffen
```

### ovam-vlarem-i-annex1-2015-05-31 p-0da25c60afca1f91707f4562 (context by lk-7016b71a-2f4a-42a2-af92-000000000117)

```text
hoger dan voormelde
concentraties bevat
b) wanneer het effluentwater 2 A,M,T
één of meer gevaarlijke
stoffen hoger dan voormelde
concentraties bevat
2° 2 A,M,T A
van meer dan 5 m3/h tot en met
50 m3/h
3° 1 M A P J B
van meer dan 50 m3/h
4. voor de behandeling van afvalwater
aangevoerd via openbare riolen en/of
collectoren met een
zuiveringscapaciteit :
[...] [...] [...]
2° van meer dan 20 tot 500 2 A,M,T
inwonerequivalenten
3° met een capaciteit van 500 tot 1 M A P J O
100.000 inwonerequivalenten
```

### flemish-soil-decree-2006 p-d6f426300e5d99da503f20f1 (context by lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
...
```

### flemish-soil-decree-2006 p-5ec9643f4e6c5838931d3e99 (cited by lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:
1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;
2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.
De bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM.
```

### flemish-soil-decree-2006 p-ebd4450c8c76bf131a38bf47 (cited by lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:
1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;
2° voor de risicogronden, vermeld in paragraaf 1, 2° :
a) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;
b) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;
c) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027.
```

### flemish-soil-decree-2006 p-bb2dea57996875406ae9a152 (cited by lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:
1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;
2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;
3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;
4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°.
De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren. De OVAM onderzoekt het gemotiveerd standpunt van de ontvankelijke aanvraag en oordeelt of de eigenaar voldoet aan de vrijstellingsvoorwaarden. De OVAM stelt de eigenaar in kennis van haar beslissing binnen een termijn van negentig dagen na ontvangst van de aanvraag.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9b269763a12d276b4dec9e91 (context by lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
§ 4. Als de eigenaar van de risicogrond vrijstelling van de bodemonderzoeksplicht heeft verkregen, gaat die vrijstelling op het moment van de overdracht van de grond van rechtswege over op de verwerver als die de risico-inrichtingen niet zelf heeft geëxploiteerd op de grond.
```

### ovam-vlarem-i-annex1-2015-05-31 p-b43af7ceb41f2de077821aa8 (context by lk-7016b71a-2f4a-42a2-af92-000000000119)

```text
z 6
Installaties die uitsluitend biomassa gebruiken, worden geacht niet ingedeeld te zijn met de
vermelding Y.
Rubrieken, aangeduid met de letter Y, kunnen overlappen met andere rubrieken.
Als het totale nominaal thermisch ingangsvermogen van een installatie wordt berekend met
betrekking tot een rubriek die aangeduid is met de vermelding Y, wordt het nominaal
thermisch ingangsvermogen van alle technische eenheden die deel uitmaken van de
installatie en waarin brandstoffen worden verbrand, bij elkaar opgeteld. Die eenheden
kunnen onder andere alle soorten stookketels, branders, turbines, verwarmingstoestellen,
ovens, verbranders, gloeiovens, draaiovens, droogovens, drogers, motoren, brandstofcellen,
chemische loopingverbrandings-eenheden, fakkels en thermische of katalytische
naverbranders omvatten. Eenheden met een nominaal thermisch ingangsvermogen van
minder dan 3 MW en eenheden die uitsluitend biomassa gebruiken, worden bij de
berekening buiten beschouwing gelaten. Tot eenheden die uitsluitend biomassa gebruiken,
behoren ook eenheden waarin alleen bij het opstarten of uitschakelen fossiele brandstoffen
worden gebruikt.
Kolom 5 "Coördinator"
A = Inrichting waarvoor overeenkomstig titel II van het VLAREM een milieucoördinator van het
eerste niveau dient aangesteld.
B = Inrichting waarvoor overeenkomstig titel II van het VLAREM een milieucoördinator van het
```

### ovam-vlarem-i-annex1-2015-05-31 p-154ee608a5e0b82c8a53b299 (cited by lk-7016b71a-2f4a-42a2-af92-000000000119)

```text
tweede niveau dient aangesteld.
N = Inrichting waarvoor overeenkomstig titel II van het VLAREM vrijstelling is verleend van de
verplichting tot aanstelling van een milieucoördinator.
Kolom 6 "Audit"
E = Inrichting waarvoor overeenkomstig titel II van het VLAREM door de vergunningverlenende
overheid een eenmalige milieuaudit kan worden opgelegd.
P = Inrichting waarvoor overeenkomstig titel II van het VLAREM door de vergunningverlenende
overheid een periodieke milieuaudit kan worden opgelegd.
Kolom 7 "Jaarverslag"
Inrichting waarvoor overeenkomstig titel II van het VLAREM een milieujaarverslag moet
J=
worden ingediend.
R = Inrichting waarvoor de exploitant op grond van de verordening nr. 166/2006 van het
Europees Parlement en de Raad van 18 januari 2006 jaarlijks moet rapporteren op basis van
metingen, berekeningen of ramingen voor de stoffen, vermeld in de verordening,
overeenkomstig de in verordening vermelde drempelwaarden.
Kolom 8 " "
Onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende
de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering
van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO).
```

### ovam-vlarem-i-annex1-2015-05-31 p-56cee290d9a28027087beb00 (context by lk-7016b71a-2f4a-42a2-af92-000000000119)

```text
O= Inrichting waarvoor conform het Bodemdecreet van 27 oktober 2006 en het VLAREBO van 14
december 2007 een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement
A= Inrichting waarvoor conform het Bodemdecreet van 27 oktober 2006 en het VLAREBO van 14
december 2007 een oriënterend onderzoek verplicht is bij overdracht, sluiting en
faillissement, en om de twintig jaar
B= Inrichting waarvoor conform het Bodemdecreet van 27 oktober 2006 en het VLAREBO van 14
december 2007 een oriënterend onderzoek verplicht is bij overdracht, sluiting en
faillissement, en om de tien jaar
S= Inrichting waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet
van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de
milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake
milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 2/199
bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het
Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies
(geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van
een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag
ervan aan de OVAM bezorgt op het volgende tijdstip:
1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de
```

### flemish-vlarebo-2007 p-fde99cdc8520bd4f2b384fa7 (cited by lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 6. BRANDSTOFFEN
6.1. Inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
6.2. Opslagplaatsen voor vaste brandstoffen, met uitzondering van deze bedoeld onder rubriek 48:
1° in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
a) maximaal 2,5 ha O
b) meer dan 2,5 ha A
2° in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
a) maximaal 10 ha O
b) meer dan 10 ha A
```

### flemish-vlarebo-2007 p-ee7ff1a03f81626150843c72 (cited by lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
6.3. Bovengrondse opslag van fossiele brandstoffen met een oppervlakte van 25 ha of meer. B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-1174c405435ddec8c976fdad (context by lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 11. DRUKKERIJEN EN GRAFISCHE INDUSTRIE (drukken op papier, weefsel, metaal, kunststoffen, enz., fotografische bewerkingen, boekbinden)
11.1. Inrichtingen voor het drukken in de ruimste zin, inzonderheid hoogdruk, vlakdruk, diepdruk, flexodruk, zeefdruk, uitvlokken, fotokopie, microfilm, planafdruk, aanmaken van gedrukte schakelingen, elektronische druk, dit op papier, metaal, glas (behalve de versiering van hol glas), plastiek, weefsel en alle andere metalen.
Met een geïnstalleerde totale drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
11.2. Zetten, voorbereidingen en afwerkingen van de grafische industrie zoals het grafisch ontwerpen, het zetten en opmaken, de fotoreprografie, de clicherie, het graveren van platen en stempels, het binden, het afwerken en de veredeling, met inbegrip van labo's voor foto-ontwikkeling:
met een geïnstalleerde totale drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
```

### ovam-vlarem-i-annex1-2015-05-31 p-e950abb0d61bbd8737f16203 (cited by lk-7016b71a-2f4a-42a2-af92-000000000120, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
1° a) meer dan 0,5 ton tot en met 1 3
ton
b) meer dan 1 ton tot en met 2 ton 3 A
2° meer dan 2 ton 2 G,T A
Rubriek 5.4. Productie van pesticiden
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
5.4. Productie van pesticiden met een
jaarcapaciteit:
1° tot en met 30.000 ton 2 A,G B
2° meer dan 30.000 ton 1 G,M A P J B
Rubriek 5.5. Fabricage van pesticiden
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
5.5. Fabricage van pesticiden 1 G,M,X A P J,R B,S
(Onder fabricage in de zin van deze
rubriek wordt verstaan de fabricage van
de in deze rubriek genoemde stoffen of
groepen stoffen op industriële schaal door
chemische of biologische omzetting)
```

### ovam-vlarem-i-annex1-2015-05-31 p-83d7ba295384a7bd36c553a0 (cited by lk-7016b71a-2f4a-42a2-af92-000000000120, lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
Rubriek 5.6. Schoonmaken van apparatuur
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
5.6. Inrichtingen voor het schoonmaken van 2 A,G,T
apparatuur, met uitzondering van hand-
en rugspuitapparatuur, voor de
toepassing van
gewasbeschermingsmiddelen, die horen
bij een inrichting voor de opslag en het
behandelen van restvloeistoffen
BIOTECHNOLOGIE : zie rubriek 51
Rubriek 6. BRANDSTOFFEN
Rubriek 6.1. Mechanisch behandelen en verwerken
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
6.1. Inrichtingen voor het mechanisch
behandelen en verwerken van vaste
brandstoffen met een geïnstalleerde
totale drijfkracht van:
De in deze rubriek vermelde gebieden
```

### ovam-vlarem-i-annex1-2015-05-31 p-30d593fdc924e01c01e18579 (cited by lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
betreffen de gebieden zoals bepaald door
de stedenbouwkundige voorschriften van
een goedgekeurd plan van aanleg, een
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 31/199
ruimtelijk uitvoeringsplan of een
behoorlijk vergunde, niet vervallen
verkavelingsvergunning.
Als de bestemming is vastgelegd in een
ruimtelijk uitvoeringsplan, wordt onder
“industriegebied” de categorie van
gebiedsaanduiding “bedrijvigheid”
verstaan, met uitzondering van de
volgende gebiedsaanduidingen die onder
deze categorie vallen:
- specifiek regionaal bedrijventerrein voor
kantoren;
- specifiek regionaal bedrijventerrein voor
kleinhandel;
- buffer voor bedrijventerreinen
```

### ovam-vlarem-i-annex1-2015-05-31 p-ba8b103b76e0cedb2f98b7a1 (context by lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
1° a) 5 kW tot en met 200 kW, wanneer 3 O
de inrichting volledig is gelegen in
een industriegebied
b) 5 kW tot en met 100 kW, wanneer 3 O
de inrichting volledig of gedeeltelijk
is gelegen in een gebied ander dan
industriegebied
2° a) meer dan 200 kW tot en met 1.000 2 A,T A
kW, wanneer de inrichting volledig
is gelegen in een industriegebied
b) meer dan 100 kW tot en met 500 2 A,T A
kW, wanneer de inrichting volledig
of gedeeltelijk is gelegen in een
gebied ander dan industriegebied
3° a) meer dan 1.000 kW, wanneer de 1 T B A
inrichting volledig is gelegen in een
industriegebied
b) meer dan 500 kW, wanneer de 1 T B A
inrichting volledig of gedeeltelijk is
gelegen in een gebied ander dan
```

### flemish-vlarebo-2007 p-cf622d7d058916cb5ee273a9 (context by lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
B
5.2.
Inrichtingen voor het verpakken van pesticiden
B
5.3.
Opslagplaatsen, met uitzondering van die, vermeld in rubrieken 17 en 48, voor pesticiden van:
1°
b)
meer dan 1 ton tot en met 2 ton
A
2°
meer dan 2 ton
A
5.4.
Productie van pesticiden met een jaarcapaciteit:
1°
tot en met 30.000 ton
B
2°
meer dan 30.000 ton
```

### flemish-vlarebo-2007 p-bebb0078352e4f28b8f4d039 (cited by lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
B
5.5.
Fabricage van pesticiden
B
Rubriek 6. BRANDSTOFFEN
6.1.
Inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
```

### flemish-vlarebo-2007 p-ee374e41aeb1d57d6b01e3dd (context by lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
A
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
6.2.
Opslagplaatsen voor vaste brandstoffen, met uitzondering van deze bedoeld onder rubriek 48:
1°
in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
a)
maximaal 2,5 ha
O
b)
meer dan 2,5 ha
A
2°
in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
```

### ovam-vlarem-i-annex1-2015-05-31 p-855fcfa6f39defa408af0d30 (context by lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
Rubriek 5. Pesticiden (biociden en gewasbeschermingsmiddelen)
Rubriek 5.1. Bereiden of formuleren van pesticiden
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 30/199
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
5.1. Inrichtingen voor het bereiden of het 1 G,M A P J B
formuleren van pesticiden, andere dan
die, vermeld in rubriek 5.4
Rubriek 5.2. Verpakken
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
5.2. Inrichtingen voor het verpakken van 2 G B
pesticiden
Rubriek 5.3. Opslagplaats
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
5.3. Opslagplaatsen, met uitzondering van die,
vermeld in rubrieken 17 en 48, voor
pesticiden van:
```

### flemish-vlarebo-2007 p-b36ac06a44a7fc0b04408e1b (context by lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd)

```text
B,I
2)
monostortplaats voor gevaarlijke afvalstoffen
B,I
3)
monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
B,I
4)
Ondergrondse opslagplaats voor gevaarlijke afvalstoffen
B,I
2.3.7.
Opslag, behandeling en verwijdering van baggerspecie met uitzondering van het ter plaatse uitspreiden van niet-verontreinigde ruimingsspecie
a)
monostortplaatsen voor baggerspecie en/of ruimingsspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur
A,I
c)
opslag van sub a) bedoelde baggerspecie en/of ruimingsspecie in afwachting van behandeling
A,I
d)
mechanische, fysisch-chemische en/of biologische behandeling van sub a) bedoelde baggerspecie en/of ruimingsspecie
```

### flemish-vlarebo-2007 p-75a3705da6fb6336f7edd42d (cited by lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd)

```text
A,I
2.3.9.
Installaties voor de verwijdering van niet-gevaarlijke afvalstoffen, met een capaciteit van meer dan 50 ton per dag, met uitzondering van de installaties, vermeld in 2.4.3, a), i en ii.
A
2.3.11.
Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:
a)
geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval;
A,I
b)
een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd;
A,I
2.4.
Afvalbeheer in het kader van industriële emissies
2.4.1.
De verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten:
a)
biologische behandeling;
b)
fysisch-chemische behandeling;
```

### flemish-vlarebo-2007 p-e0b513b80139d5c91fff9601 (context by lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd)

```text
c)
mengen of vermengen voorafgaand aan een van de onder rubriek 2.4.1 en 2.4.2 vermelde behandelingen;
d)
herverpakking voorafgaand aan een van de onder rubriek 2.4.1 en 2.4.2 vermelde behandelingen;
e)
terugwinning/regeneratie van oplosmiddelen;
f)
recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen;
g)
regeneratie van zuren of basen;
h)
terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan;
i)
terugwinning van bestanddelen uit katalysatoren;
j)
herraffinage van olie en ander hergebruik van olie;
k)
opslag in waterbekkens.
B
2.4.2.
```

### ovam-vlarem-i-annex1-2015-05-31 p-f2a1f934fb7008b475d3b00c (context by lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd)

```text
bestaan uit asbestcement of
andere asbesthoudende
bouwmaterialen waarin asbest
in gebonden vorm aanwezig is
4) Ondergrondse opslagplaats 1 N,G,O,W B P J B
voor gevaarlijke afvalstoffen
2.3.7. Opslag, behandeling en verwijdering
van baggerspecie met uitzondering
van het ter plaatse uitspreiden van
niet-verontreinigde ruimingsspecie
a) monostortplaatsen voor 1 N,O,W B A
baggerspecie en/of
ruimingsspecie afkomstig van het
ruimen, verdiepen en/of
verbreden van bevaarbare en
onbevaarbare waterlopen
behorende tot het openbaar
hydrografisch net en/of van de
aanleg van nieuwe
waterinfrastructuur
```

### ovam-vlarem-i-annex1-2015-05-31 p-87d19db914806cd17cbd267e (cited by lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd)

```text
b) terugstorten van sub a) bedoelde 2 O,T
baggerspecie en/of
ruimingsspecie in de waterloop
waaruit deze afkomstig is
c) opslag van sub a) bedoelde 2 O,T A
baggerspecie en/of
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 19/199
ruimingsspecie in afwachting van
behandeling
d) mechanische, fysisch-chemische 2 O,T A
en/of biologische behandeling van
sub a) bedoelde baggerspecie
en/of ruimingsspecie
[...] [...]
2.3.9. Installaties voor de verwijdering van 1 G,O B E J,R A
niet-gevaarlijke afvalstoffen, met een
capaciteit van meer dan 50 ton per
dag, met uitzondering van de
installaties, vermeld in 2.4.3, a), i en
```

### ovam-vlarem-i-annex1-2015-05-31 p-d2503244e3d79b6cc2c1ffb1 (cited by lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd)

```text
ii.
(Er kan een overlapping zijn met
andere deelrubrieken van rubriek
2.3.)
[...] [...] [...] [...] [...] [...] [...] [...]
2.3.11. Het verzamelen of storten van
winningsafval op een terrein,
ongeacht of dat afval zich in vaste
vorm, in een oplossing, in een
suspensie, of in vloeibare toestand
bevindt, gedurende de volgende
termijnen:
Uitzondering:
Het volgende valt niet onder
subrubriek 2.3.11:
1° afval dat wordt gegenereerd door
de prospectie, winning en
behandeling van mineralen en de
exploitatie van groeven, maar dat
niet rechtstreeks afkomstig is van
```

### ovam-vlarem-i-annex1-2015-05-31 p-f06ee02edff8555e096724e1 (context by lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd)

```text
die activiteiten;
2° afval dat afkomstig is van de
offshoreprospectie, -winning en
–behandeling van mineralen;
3° de volgende handelingen voor
zover ze niet verboden zijn en als
ze vergund zijn, overeenkomstig
dit besluit en titel II van het
VLAREM:
a) injectie van water dat stoffen
bevat ingevolge exploratie- en
winningsactiviteiten van
koolwaterstoffen of mijnbouw,
en injectie van water om
technische redenen, in
geologische formaties waaruit
koolwaterstoffen of andere
stoffen zijn gewonnen of in
geologische formaties die van
nature blijvend ongeschikt zijn
```

### ovam-vlarem-i-annex1-2015-05-31 p-db3d970e9a49ccbe98cb0f05 (cited by lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd)

```text
2.4.2. De verwijdering of nuttige
toepassing van afvalstoffen in
afvalverbrandings- of
afvalmeeverbrandingsinstallaties
voor:
a) niet-gevaarlijke afvalstoffen met 1 E,G,O,M,T,X A P J,R A,S
een capaciteit van meer dan 3
ton per uur;
b) gevaarlijke afvalstoffen met een 1 E,G,O,M,T,X A P J,R B,S
capaciteit van meer dan 10 ton
per dag.
2.4.3. a) de verwijdering van niet-
gevaarlijke afvalstoffen met een
capaciteit van meer dan 50 ton
per dag door middel van een of
meer van de volgende
activiteiten, met uitzondering
van de activiteiten, vermeld in
rubriek 3.6.4:
1° biologische behandeling; 1 G,M,O,T,X A P J,R A,S
```

### ovam-vlarem-i-annex1-2015-05-31 p-92d1de90e24cfba7dc92d838 (cited by lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd)

```text
2° fysisch-chemische 1 G,M,O,T,X A P J,R A,S
behandeling;
3° voorbehandeling van afval 1 G,M,O,T,X A P J,R A,S
voor verbranding of
meeverbranding;
4° behandeling van slakken en 1 G,M,O,T,X A P J,R B,S
as;
5° behandeling in shredders van 1 G,M,O,T,X A P J,R B,S
metaalafval, met inbegrip van
afgedankte elektrische en
elektronische apparatuur en
autowrakken en de
onderdelen daarvan.
b) nuttige toepassing, of een
combinatie van nuttige
toepassing en verwijdering, van
niet-gevaarlijke afvalstoffen met
een capaciteit van meer dan 75
ton per dag, door middel van een
of meer van de volgende
```

### flemish-vlarebo-2007 p-73f4066aabe0c68c1915ab42 (context by lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64)

```text
A
15.3.
Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.5, met gebruik van meer dan:
1°
10 schouwputten of hefbruggen, wanneer de inrichting volledig is gelegen in een industriegebied
A
2°
4 schouwputten of hefbruggen, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub 1° vermelde industriegebied
A
15.5.
STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN
A
15.6.
Het al dan niet overdekt stallen van geaccidenteerde voertuigen van:
1°
maximaal 25 geaccidenteerde voertuigen
A
2°
meer dan 25 geaccidenteerde voertuigen
B
```

### flemish-vlarebo-2007 p-667a627ee408a6e85ee980a6 (cited by lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64)

```text
Rubriek 16. GASSEN
16.1.
De productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
b)
Overige (dan gasrafinaderijen), met een productiecapaciteit van:
3°
meer dan 100 Nm³/h
B,I
Rubriek 17. GEVAARLIJKE PRODUCTEN
17.2.
Industriële activiteiten en opslagplaatsen met risico's van zware ongevallen (EU-richtlijn 96/82/EG van 9 december 1996 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken) :
17.2.1.
inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 2, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...]
B
17.2.2.
VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 3, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...]
B
17.3.
Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten.
Voor de toepassing van deze rubriek worden als "gevaarlijke producten" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM
```

### flemish-vlarebo-2007 p-7b077a657b0a9a711f186c18 (context by lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64)

```text
17.3.1.
Inrichtingen voor de industriële productie van zeer giftige, giftige, zeer licht ontvlambare, licht ontvlambare, ontplofbare of milieugevaarlijke stoffen met een jaarcapaciteit:
1°
tot en met 10 ton
A
2°
van meer dan 10 ton
B
17.3.2.
Inrichtingen voor de opslag voor zeer giftige, giftige en ontplofbare stoffen met uitzondering van deze bedoeld onder rubriek 48, met een opslagcapaciteit van:
2°
meer dan 100 kg tot en met 1 ton
A
3°
meer dan 1 ton
B
17.3.3.
Opslagplaatsen voor oxiderende, schadelijke, corrosieve en irriterende stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2°
a)
```

### ovam-vlarem-i-annex1-2015-05-31 p-a7432bee04415540273d256b (context by lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64)

```text
Opslaglocaties als vermeld in het decreet
van 8 mei 2009 betreffende de diepe
ondergrond
Rubriek 16.12. Installaties voor afvangen van koolstofdioxide
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
16.12. Installaties voor het afvangen van
koolstofdioxide
1° installaties voor het afvangen van 1 N
koolstofdioxidestromen met het oog
op de geologische opslag
overeenkomstig het decreet van 8 mei
2009 betreffende de diepe ondergrond
2° het afvangen van 1 N,X J
koolstofdioxidestromen, afkomstig van
installaties die met een X zijn
aangeduid in de vierde kolom van de
indelingslijst, met het oog op de
geologische opslag overeenkomstig
het decreet van 8 mei 2009
```

### ovam-vlarem-i-annex1-2015-05-31 p-30287d36a48288b7d5915696 (cited by lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64)

```text
betreffende de diepe ondergrond
3° het afvangen van broeikasgassen, 1 N,Yk
afkomstig van installaties die met een
Y zijn aangeduid in de vierde kolom
van de indelingslijst, met het oog op
de geologische opslag overeenkomstig
het decreet van 8 mei 2009
betreffende de diepe ondergrond
Rubriek 17. GEVAARLIJKE PRODUCTEN
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
17. Gevaarlijke stoffen
Opmerkingen
Deze rubriek betreft zowel vaste
stoffen als vloeistoffen. Gassen zijn
ingedeeld in rubriek 16. De
opslagplaatsen en
verdeelinstallaties vallend onder de
toepassing van rubriek 15.5 en
rubriek 19.8, zijn niet ingedeeld in
```

### ovam-vlarem-i-annex1-2015-05-31 p-59b4d521e43a7b9ae14be06f (cited by lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64)

```text
onderhavige rubriek 17.
De in deze rubriek vermelde
gebieden betreffen de gebieden
zoals bepaald door de
stedenbouwkundige voorschriften
van een goedgekeurd plan van
aanleg, een ruimtelijk
uitvoeringsplan of een behoorlijk
vergunde, niet vervallen
verkavelingsvergunning.
Als de bestemming is vastgelegd in
een ruimtelijk uitvoeringsplan,
wordt onder “industriegebied” de
categorie van gebiedsaanduiding
“bedrijvigheid” verstaan, met
uitzondering van de volgende
gebiedsaanduidingen die onder deze
categorie vallen:
- specifiek regionaal
bedrijventerrein voor kantoren;
```

### ovam-vlarem-i-annex1-2015-05-31 p-963bf3893fe08936299f433e (context by lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64)

```text
- specifiek regionaal
bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen
Rubriek 17.1. Opgeheven (B.S. 31.07.1995)
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 71/199
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
17.1. Opgeheven (B.S. 31.07.1995)
Rubriek 17.2. Industriële activiteiten en opslagplaatsen met risico van zware ongevallen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
17.2. Industriële activiteiten en
opslagplaatsen met risico's van
zware ongevallen (EU-richtlijn
96/82/EG van 9 december 1996
betreffende de beheersing van de
gevaren van zware ongevallen
waarbij gevaarlijke stoffen zijn
betrokken) :
```

### ovam-vlarem-i-annex1-2015-05-31 p-7032be7ed576d547dfaae75f (cited by lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64)

```text
17.2.1. inrichting waar gevaarlijke 1 G A P J B
producten in
hoeveelheden gelijk aan
of groter dan de in bijlage
6, delen 1 en 2, kolom 2,
gevoegd bij titel I van het
VLAREM vermelde
hoeveelheid aanwezig zijn
[...]
17.2.2. VR-plichtige inrichting 1 G A P J B
waar gevaarlijke
producten in
hoeveelheden gelijk aan
of groter dan de in bijlage
6, delen 1 en 2, kolom 3,
gevoegd bij titel I van het
VLAREM vermelde
hoeveelheid aanwezig zijn
[...]
Rubriek 17.3. Inrichtingen of opslagplaatsen die niet onder 17.2. of 17.4. vallen
```

### ovam-vlarem-i-annex1-2015-05-31 p-1febeb62c8415ab5f21bfd7f (context by lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64)

```text
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
17.3. Niet onder 17.2 en 17.4 vallende
inrichtingen op opslagplaatsen voor
gevaarlijke producten.
Voor de toepassing van deze rubriek
worden als "gevaarlijke producten"
beschouwd, de stoffen bedoeld in bijlage
7 bij titel I van het VLAREM
Opmerking Voor de toepassing van de
indelingscriteria van deze subrubriek
moet zowel met de hoofdeigenschap als
met het ontvlammingspunt rekening
worden gehouden. Voor de vloeibare
brandstoffen dient evenwel enkel
rekening te worden gehouden met het
ontvlammingspunt.
Daarbij wordt onder "hoofdeigenschap"
verstaan : de catalogering volgens EG-
richtlijn 67/548/EEG van 27 juni 1967
```

