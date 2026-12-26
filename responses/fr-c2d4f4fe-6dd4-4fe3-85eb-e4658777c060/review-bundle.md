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
  "seconds": 15.1,
  "detail": "run by the remote factory executor at d0edce4dbbd2e876ee0fc6a58230a364218e2265"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.6,
  "detail": "run by the remote factory executor at d0edce4dbbd2e876ee0fc6a58230a364218e2265"
 }
]
```

## lk-7016b71a-2f4a-42a2-af92-000000000097

- inputSha256: `acf4b5622c898277ce0ac559e8d14d6fce8e999b299f559e11835bbf1552e434`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-2a96ffdefbe9e7699cec3bda (context), flemish-vlarebo-2007/p-b64933fbc3944967935420ba (cited), flemish-vlarebo-2007/p-88fa5f212359d51c074da825 (context), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (context), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (cited), flemish-vlarebo-2007/p-0b564fa0820959decd886341 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), ovam-vlarem-i-annex1-2015-05-31/p-e9689ade6fbdb50c271a76f0 (context), ovam-vlarem-i-annex1-2015-05-31/p-bba984d2be7ccb2fad035c53 (cited), ovam-vlarem-i-annex1-2015-05-31/p-d0fa88cd861f65376c91fb36 (cited), ovam-vlarem-i-annex1-2015-05-31/p-11cf741f7d471d17edcb97a3 (cited), ovam-vlarem-i-annex1-2015-05-31/p-2510ef56fbb5f0e7413d5038 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7d7f5f77d3bf5b5c91dd2382 (cited), ovam-vlarem-i-annex1-2015-05-31/p-797c8e3014281e32db41252c (context), ovam-vlarem-i-annex1-2015-05-31/p-5885a61a48e39acd4ae331e0 (context), ovam-vlarem-i-annex1-2015-05-31/p-4cbfe60a295610a28dcbfec5 (cited), ovam-vlarem-i-annex1-2015-05-31/p-be255456f6295b7ea5c6376a (context), ovam-vlarem-i-annex1-2015-05-31/p-93d1a68df03e0306c6f23ba9 (context), ovam-vlarem-i-annex1-2015-05-31/p-63ca356359262872fe45ece6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7b4c67975fe0f4e51a8c794f (context), ovam-vlarem-i-annex1-2015-05-31/p-d5f318fc106d515db96d1d75 (cited), ovam-vlarem-i-annex1-2015-05-31/p-353c54e6c19fefcf656c2cb7 (context), flemish-vlarebo-2007/p-2427ff72d41cb373a2815a98 (context), flemish-vlarebo-2007/p-49187057208961b4566085e9 (cited), flemish-vlarebo-2007/p-8d5f231af0e1173990f091ea (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000097","kind":"threshold","title":"VLAREBO Annex I (risk establishments whose exploitation began before 1 June 2015), rubric 30.2, 1°: production of articles of clay, gypsum, ash and the like, ceramics, fired earth, concrete and similar materials (not rubrics 20.3.5, 30.2, 2° or 30.9) with total installed motive power above 10 kW is category O (orienting soil investigation at transfer, closure and bankruptcy), unless art. 21 excludes the establishment","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b64933fbc3944967935420ba","versionId":"1540326","versionStart":"2014-10-04","quote":"30.2. De productie van:\n1° voorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :\nb) meer dan 10 kW tot en met 200 kW O\nc) meer dan 200 kW O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-e4eade3c2e83b957d11b808d","versionId":"1356683","versionStart":"2019-04-01","quote":"30.2.\nDe productie van:\n1°\nvoorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :\nb)\nmeer dan 10 kW tot en met 200 kW\nO\nc)\nmeer dan 200 kW"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-bba984d2be7ccb2fad035c53","quote":"20.3.5. Het fabriceren van keramische\nproducten door middel van\nverhitting, met name dakpannen,\nbakstenen, vuurvaste stenen,\ntegels, aardewerk of porselein"},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-d0fa88cd861f65376c91fb36","quote":"met:"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-11cf741f7d471d17edcb97a3","quote":"a) een totaal geïnstalleerde\ndrijfkracht van:\n1° a) 5 kW tot en met 200 3 [...]\nkW als de inrichting\nvolledig in een\nindustriegebied ligt\nb) 5 kW tot en met 100 3 [...]\nkW als de inrichting\nvolledig of gedeeltelijk\nin een ander gebied dan\neen industriegebied ligt\n2° a) meer dan 200 kW tot 2 A A\nen met 1.000 kW als de\ninrichting volledig in"},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2510ef56fbb5f0e7413d5038","quote":"een industriegebied ligt\nb) meer dan 100 kW tot 2 A A"},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2510ef56fbb5f0e7413d5038","quote":"b) een productiecapaciteit in 1 M,X,Yk A P J,R A,S\ngewicht van meer dan 75 ton\nper dag\nc) een ovencapaciteit van meer 1 M,X A P J,R A,S\ndan 4 m3 en met een"},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d7f5f77d3bf5b5c91dd2382","quote":"plaatsingsdichtheid per oven\nvan meer dan 300 kg/m"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-4cbfe60a295610a28dcbfec5","quote":"a) 5 kW tot en met 10 kW 3"},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-63ca356359262872fe45ece6","quote":"zie ook rubriek 20.3"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-63ca356359262872fe45ece6","quote":"De in deze rubriek vermelde\ngebieden betreffen de gebieden"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-d5f318fc106d515db96d1d75","quote":"30.3. Mortel en betonmortelcentrales\nmet een geïnstalleerde totale\ndrijfkracht van:\na) 5 kW tot en met 10 kW 3\nb) meer dan 10 kW tot en met 2 A,T N\n200 kW\nc) meer dan 200 kW 1 T N"},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-49187057208961b4566085e9","versionId":"1356683","versionStart":"2019-04-01","quote":"20.3.8.\nHet drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt\nA"},{"id":"e25","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e26","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e27","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e28","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment producing articles of clay, gypsum, ash (asse) and the like, or of ceramics, fired earth (gebakken aarde), concrete and other similar materials, with a total installed motive power above 10 kW (VLAREBO Annex I, rubric 30.2, 1°, b) and c)).","evidenceIds":["e1","e2"]},"action":{"text":"Category O in both listed power bands, for a risk establishment within VLAREBO art. 21 (Annex I covers establishments whose exploitation began before 1 June 2015): under the Annex I legend an orienting soil investigation is required, in accordance with the Soil Decree and VLAREBO, at transfer, closure and bankruptcy. The legend gives category O no periodic investigation. Soil Decree art. 31 separately imposes a one-time orienting soil investigation keyed to these letters for land on which establishments begun before 29 October 1995 are or were operated (see timing).","evidenceIds":["e1","e2","e3","e4","e25"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version in force from 12 February 2024).","evidenceIds":["e4"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); that column was not read, so this record states nothing about such establishments, including any Soil Decree art. 33bis investigation duty.","evidenceIds":["e5"]},{"text":"Annex I footnote (1): the rubric number corresponds to the VLAREM I Annex 1 classification list as in force on 31 May 2015 and is only indicative; a later change of that list does not change the operator's or transferor's Soil Decree or VLAREBO obligations. The description of the rubric controls.","evidenceIds":["e11"]}],"exceptions":[{"text":"Not this rubric: production covered by rubric 20.3.5, by rubric 30.2, 2° (cement clinker, lk-7016b71a-2f4a-42a2-af92-000000000098) or by rubric 30.9 (brickworks, lk-93fe33b2-6e29-4891-b425-b574fc979746). Under Annex I footnote (3) the reference to rubric 20.3.5 means that rubric in the VLAREM I list of 31 May 2015. In the unofficial consolidation it is the manufacture of ceramic products by heating, in particular roof tiles, bricks, refractory bricks, tiles, earthenware or porcelain, with: a total installed motive power from 5 kW; a production capacity of more than 75 tonnes per day; or a kiln capacity of more than 4 m³ with a setting density per kiln of more than 300 kg/m³. Such a works is therefore judged under rubric 20.3.5, not here. In its lowest power band (5 kW up to 200 kW wholly in an industrial area, up to 100 kW elsewhere) the consolidation shows no soil category; the higher bands are category A (lk-7016b71a-2f4a-42a2-af92-000000000154).","evidenceIds":["e1","e2","e12","e14","e15","e16","e17","e18","e19"]},{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e6"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e7","e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e9","e10"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the corresponding rubric of the VLAREM I list of 31 May 2015 apply correspondingly. In the unofficial consolidation row 30.2, 1° has no remark or exception of its own beyond the exclusions above; the heading of rubric 30 says \"see also rubric 20.3\" and defines areas, which this row does not use.","evidenceIds":["e13","e21","e22"]},{"text":"Neighbouring rubrics. Mortar and concrete-mortar plants have their own rubric 30.3 in the VLAREM I list of 31 May 2015; the unofficial consolidation shows no soil category for it and Annex I has no row for it. Drying or calcining gypsum, or producing gypsum board and other gypsum products, with combustion units with a total rated thermal input of more than 20 MW is row 20.3.8 of Annex I, category A. The text does not say whether such a works also stays in this row, so category O must not be assumed to be the only one.","evidenceIds":["e23","e24"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e27","e28"]}],"timing":[{"text":"Annex I legend, category O: orienting soil investigation at transfer, at closure and at bankruptcy; no periodic investigation. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e3"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e25","e26"]}],"quantities":[{"text":"Total installed motive power more than 10 kW up to and including 200 kW (b): category O; more than 200 kW (c): category O. Annex I lists no band of 10 kW or less; the consolidation has a band a) of 5 kW up to and including 10 kW without a soil category.","evidenceIds":["e1","e2","e20"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","O, A and B are soil-investigation categories under the Soil Decree and VLAREBO, not environmental-permit classes; the classification says nothing about whether the activity is permitted. Whether a transfer of risk land needs a new orienting investigation is governed by VLAREBO art. 64, § 1 and the Soil Decree, not restated here.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. It does not explain which ceramic or fired-earth products are left for rubric 30.2, 1° next to rubric 20.3.5; decide that on the facts of the production.","Sources: art. 21 of VLAREBO (version 1494946, from 12 February 2024) and the consolidated Annex I (version 1356683, from 1 April 2019; same wording as the cited fragment 1540326, whose 2014 Codex start date is publisher metadata). DABM art. 5.1.1 and column 8 of the DABM classification list were not read.","LR5 improvement 2026-12-25: the content of rubric 20.3.5 and the band without a soil category were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the boundary with rubrics 30.3 and 20.3.8 and the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, are added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e4","e5","e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 21, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000098

- inputSha256: `edc612eb50d3e1b99094c8ddca0445a48111994641ca78c11fef2b2ba8067929`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-2a96ffdefbe9e7699cec3bda (context), flemish-vlarebo-2007/p-b64933fbc3944967935420ba (cited), flemish-vlarebo-2007/p-88fa5f212359d51c074da825 (context), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (context), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (cited), flemish-vlarebo-2007/p-0b564fa0820959decd886341 (cited), flemish-vlarebo-2007/p-e6a6b51961651870335f8bc3 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), ovam-vlarem-i-annex1-2015-05-31/p-93d1a68df03e0306c6f23ba9 (context), ovam-vlarem-i-annex1-2015-05-31/p-63ca356359262872fe45ece6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7b4c67975fe0f4e51a8c794f (context), ovam-vlarem-i-annex1-2015-05-31/p-4cbfe60a295610a28dcbfec5 (context), ovam-vlarem-i-annex1-2015-05-31/p-be255456f6295b7ea5c6376a (cited), ovam-vlarem-i-annex1-2015-05-31/p-d5f318fc106d515db96d1d75 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000098","kind":"threshold","title":"VLAREBO Annex I (risk establishments whose exploitation began before 1 June 2015), rubric 30.2, 2°: production of cement clinker in rotary kilns with a production capacity above 500 tonnes per day or in other kilns above 50 tonnes per day is category O (orienting soil investigation at transfer, closure and bankruptcy), unless art. 21 excludes the establishment","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b64933fbc3944967935420ba","versionId":"1540326","versionStart":"2014-10-04","quote":"2° cementklinkers in draaiovens met een productiecapaciteit van meer dan 500 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-e4eade3c2e83b957d11b808d","versionId":"1356683","versionStart":"2019-04-01","quote":"30.2.\nDe productie van:"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0b564fa0820959decd886341","versionId":"1356683","versionStart":"2019-04-01","quote":"2°\ncementklinkers in draaiovens met een productiecapaciteit van meer dan 500 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag\nO"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-63ca356359262872fe45ece6","quote":"zie ook rubriek 20.3\nDe in deze rubriek vermelde\ngebieden betreffen de gebieden"},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-be255456f6295b7ea5c6376a","quote":"2° cementklinkers in draaiovens 1 X,Yk B J,R O,S\nmet een productiecapaciteit\nvan meer dan 500 ton per dag\nof in andere ovens met een\nproductiecapaciteit van meer\ndan 50 ton per dag"},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e19","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment producing cement clinker in rotary kilns (draaiovens) with a production capacity above 500 tonnes per day, or in other kilns above 50 tonnes per day (VLAREBO Annex I, rubric 30.2, 2°).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Category O, for a risk establishment within VLAREBO art. 21 (Annex I covers establishments whose exploitation began before 1 June 2015): under the Annex I legend an orienting soil investigation is required, in accordance with the Soil Decree and VLAREBO, at transfer, closure and bankruptcy. The legend gives category O no periodic investigation. Soil Decree art. 31 separately imposes a one-time orienting soil investigation keyed to these letters for land on which establishments begun before 29 October 1995 are or were operated (see timing).","evidenceIds":["e1","e3","e4","e5","e16"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version in force from 12 February 2024).","evidenceIds":["e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); that column was not read, so this record states nothing about such establishments, including any Soil Decree art. 33bis investigation duty.","evidenceIds":["e6"]},{"text":"Annex I footnote (1): the rubric number corresponds to the VLAREM I Annex 1 classification list as in force on 31 May 2015 and is only indicative; a later change of that list does not change the operator's or transferor's Soil Decree or VLAREBO obligations. The description of the rubric controls.","evidenceIds":["e12"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. In the unofficial consolidation of that list row 30.2, 2° has no remark or exception of its own; the heading of rubric 30 refers to rubric 20.3 and defines areas, which this row does not use.","evidenceIds":["e13","e14","e15"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e18","e19"]}],"timing":[{"text":"Annex I legend, category O: orienting soil investigation at transfer, at closure and at bankruptcy; no periodic investigation. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e4"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e16","e17"]}],"quantities":[{"text":"Production capacity of more than 500 tonnes per day in rotary kilns, or more than 50 tonnes per day in other kilns; each threshold is strict (more than).","evidenceIds":["e1","e3"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","O, A and B are soil-investigation categories under the Soil Decree and VLAREBO, not environmental-permit classes; the classification says nothing about whether the activity is permitted. Whether a transfer of risk land needs a new orienting investigation is governed by VLAREBO art. 64, § 1 and the Soil Decree, not restated here.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived.","Sources: art. 21 of VLAREBO (version 1494946, from 12 February 2024) and the consolidated Annex I (version 1356683, from 1 April 2019; same wording as the cited fragment 1540326, whose 2014 Codex start date is publisher metadata). DABM art. 5.1.1 and column 8 of the DABM classification list were not read; category O here does not exclude a Soil Decree art. 33bis duty for later establishments.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the content of the unofficial consolidation of the VLAREM I list for this row and the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, are added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e5","e6","e7","e8","e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 21, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000104

- inputSha256: `d015bfa892256252236a5084be19ff2a0e8778933104966e7094b25ab0696a38`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9c74c985c71f1b74d2a1adf7 (context), flemish-vlarebo-2007/p-3a3cdf867b23d11a83f77919 (cited), flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (context), flemish-vlarebo-2007/p-9ba3dfeb6fe246350645f440 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (cited), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), ovam-vlarem-i-annex1-2015-05-31/p-480f32656f3039c2d1340028 (context), ovam-vlarem-i-annex1-2015-05-31/p-26bc4dc64fd10855b19d6db6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-2b8bdab5ae6ba61fa89aef71 (cited), ovam-vlarem-i-annex1-2015-05-31/p-98e5c07b3dd831b844bbc436 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000104","kind":"threshold","title":"VLAREBO Annex I (risk establishments whose exploitation began before 1 June 2015), rubric 60, 2°: wholly or partly filling quarries, pits, excavations and other holes, including ponds and water bodies, with uncontaminated excavated soil and uncontaminated dredging and clearing spoil, with a capacity above 10,000 m³, is category O (orienting soil investigation at transfer, closure and bankruptcy), unless art. 21 or the remarks of rubric 60 (waste filling; functional raising above ground level for building land or works) exclude it","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3a3cdf867b23d11a83f77919","versionId":"1540345","versionStart":"2014-10-04","quote":"60 Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers\n2° met een capaciteit van meer dan 10.000 m³ O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-6bcb27c7cf08b2caff54e0ef","versionId":"1356683","versionStart":"2019-04-01","quote":"Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN\n60\nGeheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers\n2°\nmet een capaciteit van meer dan 10.000 m³\nO"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e13","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-26bc4dc64fd10855b19d6db6","quote":"Indien afvalstoffen worden\ngebruikt voor de opvulling geldt\nrubriek 2."},{"id":"e14","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-26bc4dc64fd10855b19d6db6","quote":"Het grondverzet en het gebruik\nvan uitgegraven bodem, niet\nverontreinigde bagger- en\nruimingsspecie of grondstoffen\ndie overeenkomstig het VLAREMA\nvoldoen aan de voorwaarden voor\nhet gebruik als bodem in het\nkader van functionele ophogingen\nen aanvullingen, boven het\nmaaiveld, voor het bouwrijp\nmaken van terreinen of voor de\nrealisatie van een grond- of\nbouwwerk valt niet onder deze\nrubriek."},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2b8bdab5ae6ba61fa89aef71","quote":"Beperkte mechanische activiteiten,\nzoals het sorteren en/of zeven van\nuitgegraven bodem zijn begrepen\nin deze rubriek, en zijn niet\nvergunningsplichtig volgens\nrubriek 30."},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2b8bdab5ae6ba61fa89aef71","quote":"1° met een capaciteit van 1000 2 N,O,W\ntot en met 10.000 m³"},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e19","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e20","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment that wholly or partly fills quarries, excavation pits (graverijen), excavations and other holes, including ponds and water bodies (waterplassen en vijvers), with uncontaminated excavated soil and uncontaminated dredging and clearing spoil (bagger- en ruimingspecie), with a capacity above 10,000 m³ (VLAREBO Annex I, rubric 60, 2°).","evidenceIds":["e1","e2"]},"action":{"text":"Category O, for a risk establishment within VLAREBO art. 21 (Annex I covers establishments whose exploitation began before 1 June 2015): under the Annex I legend an orienting soil investigation is required, in accordance with the Soil Decree and VLAREBO, at transfer, closure and bankruptcy. The legend gives category O no periodic investigation. Soil Decree art. 31 separately imposes a one-time orienting soil investigation keyed to these letters for land on which establishments begun before 29 October 1995 are or were operated (see timing).","evidenceIds":["e1","e2","e3","e4","e17"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version in force from 12 February 2024).","evidenceIds":["e4"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); that column was not read, so this record states nothing about such establishments, including any Soil Decree art. 33bis investigation duty.","evidenceIds":["e5"]},{"text":"Annex I footnote (1): the rubric number corresponds to the VLAREM I Annex 1 classification list as in force on 31 May 2015 and is only indicative; a later change of that list does not change the operator's or transferor's Soil Decree or VLAREBO obligations. The description of the rubric controls.","evidenceIds":["e11"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e6"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e7","e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e9","e10"]},{"text":"Remark of rubric 60 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: moving soil and using excavated soil, uncontaminated dredging and clearing spoil, or raw materials that meet the VLAREMA conditions for use as soil, for functional raising and backfilling above ground level, to make land ready for building or to carry out an earthwork or building work, does not fall under this rubric.","evidenceIds":["e12","e14"]},{"text":"Remark of rubric 60 in the same list: if waste is used for the filling, rubric 2 applies. Such a filling is judged under the rows of rubric 2, which have their own soil categories.","evidenceIds":["e12","e13"]},{"text":"Remark of rubric 60 in the same list: limited mechanical activities, such as sorting or sieving excavated soil, are included in rubric 60 and need no permit under rubric 30.","evidenceIds":["e12","e15"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e19","e20"]}],"timing":[{"text":"Annex I legend, category O: orienting soil investigation at transfer, at closure and at bankruptcy; no periodic investigation. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e3"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e17","e18"]}],"quantities":[{"text":"Capacity of more than 10,000 m³ (strict). Annex I lists only band 2°; the consolidation has a band 1° of 1,000 up to and including 10,000 m³ without a soil category.","evidenceIds":["e1","e2","e16"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","O, A and B are soil-investigation categories under the Soil Decree and VLAREBO, not environmental-permit classes; the classification says nothing about whether the activity is permitted. Whether a transfer of risk land needs a new orienting investigation is governed by VLAREBO art. 64, § 1 and the Soil Decree, not restated here.","The rubric is a historical soil-investigation category for filling establishments; it does not decide whether a filling needs a permit today or whether soil materials may be used (VLAREBO earth-moving chapter, not restated here).","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. The remark on functional raising speaks only of work above ground level; whether a mixed work above and below ground level falls under it depends on the facts.","The current rubric 60 of VLAREM II has further limits, such as a pit depth of at least 1.5 m and an exclusion for below-ground structures exposed during building or demolition works (lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385). The consolidation of the list of 31 May 2015 does not have them, so they must not be read into this row.","Sources: art. 21 of VLAREBO (version 1494946, from 12 February 2024) and the consolidated Annex I (version 1356683, from 1 April 2019; same wording as the cited fragment 1540345, whose 2014 Codex start date is publisher metadata). DABM art. 5.1.1 and column 8 of the DABM classification list were not read.","LR5 improvement 2026-12-25: the remarks of rubric 60 were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, is added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e4","e5","e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 21, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-12462556-0a51-4887-b581-7eab1a0afa72

- inputSha256: `042fed565d6a2afe46c0136b2f3f8a0196580c44864477b44822b90ad61ec841`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d23f48e03108987045f06718 (cited), flemish-vlarebo-2007/p-3aef641f254c64256eea8db5 (cited), flemish-vlarebo-2007/p-c46ec4e4f05399fc1732b2a6 (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-e8927e5b7f1f2065c06f7b6a (context), ovam-vlarem-i-annex1-2015-05-31/p-c071c72be889963d6d2cd669 (cited), ovam-vlarem-i-annex1-2015-05-31/p-b39f9caca83ab5eeea53d686 (cited), ovam-vlarem-i-annex1-2015-05-31/p-004f6d790b6f12f6b602326e (cited), ovam-vlarem-i-annex1-2015-05-31/p-c8a950830e02e6b36ed5a30b (cited), ovam-vlarem-i-annex1-2015-05-31/p-a9fdd2090a4eafaf73620202 (context), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7d0c7c382adf80a2f7016b99 (cited), ovam-vlarem-i-annex1-2015-05-31/p-1cb9e8389b55678beb1987a4 (context), ovam-vlarem-i-annex1-2015-05-31/p-6107f8fe0d81754d5a8daa22 (cited), ovam-vlarem-i-annex1-2015-05-31/p-75aebbc7bba84bf0f7792090 (cited), ovam-vlarem-i-annex1-2015-05-31/p-0e685d54fee116cc613611b8 (context), ovam-vlarem-i-annex1-2015-05-31/p-224d685c9ae8b181f8c1eea0 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12462556-0a51-4887-b581-7eab1a0afa72","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 2.2.1 a), storage and sorting of inert waste, category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en nuttige toepassing van afvalstoffen"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"2.2.1."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en sortering van:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"a)"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"inerte afvalstoffen"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"Uitzonderingen:\nDe voorlopige opslag en het demonteren,\nklieven, knippen, persen en / of zagen\nvan afvalstoffen op de plaats van de\nproductie, voorafgaand aan elke\ninzameling, zijn geen inrichtingen voor\nhet verwerken van afvalstoffen indien de\nopslag en de mechanische behandeling\ngebeuren in functie van een\ngeorganiseerde afvoer van afvalstoffen,\ntenzij anders bepaald in deze bijlage."},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"De opslag van afvalstoffen die ontstaan\nuit de aanvaardingsplicht of\nterugnameplicht of de vrijwillige\nterugname van stoffen, is geen inrichting\nvoor de verwerking van afvalstoffen"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"indien aan beide volgende voorwaarden is\nvoldaan :\nde opslag gebeurt bij de\neindverkoper, tussenhandelaar,\nproducent of invoerder van de\nstoffen;\nde opslag gebeurt in functie van\neen georganiseerde regelmatige\nafvoer van de afvalstoffen, tenzij\nanders bepaald in deze bijlage.\nDeze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek."},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"Hergebruikcentra voor EEA waar\nuitsluitend afgedankte EEA die een\nvisuele voorselectie op herbruikbaarheid\nhebben ondergaan,\nworden opgeslagen, gesorteerd, getest\nen, als dat nodig is, worden gereinigd\nen/of hersteld, zijn geen inrichtingen voor\nde verwerking van afvalstoffen."},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"De opslag van afgedankte draagbare\nbatterijen, zoals gedefinieerd in het\nbesluit van de Vlaamse Regering van 17\nfebruari 2012 tot vaststelling van het\nVlaams reglement betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, op\neen inzamelpunt waar alleen"},{"id":"e26","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"De opslag van heel kleine huishoudelijke\nafgedankte elektrische en elektronische\napparaten"},{"id":"e27","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"eindgebuikers ze kunnen inleveren, is\ngeen inrichting voor de verwerking van\nafvalstoffen als de afvalstoffen regelmatig\nvoor verwerking worden afgevoerd en als\ndat gekoppeld is aan educatieve acties\ninzake preventie."},{"id":"e28","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c8a950830e02e6b36ed5a30b","quote":"is geen inrichting voor de verwerking van\nafvalstoffen als er cumulatief aan de\nvolgende voorwaarden wordt voldaan"},{"id":"e29","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d0c7c382adf80a2f7016b99","quote":"De hieronder genoemde drempelwaarden\nhebben in het algemeen betrekking op de\nproductiecapaciteit, op het vermogen, of\nop de opslagcapaciteit. Wanneer de\nexploitant in dezelfde milieutechnische\neenheid verscheidene activiteiten van\ndezelfde rubriek verricht, worden de\ncapaciteiten van de activiteiten bij elkaar\nopgeteld.\nOpslagcapaciteit : waar opslagcapaciteit\nwordt gebruikt, wordt de som bedoeld\nvan alle capaciteiten voor opslag van de\nverschillende soorten afvalstoffen"},{"id":"e30","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-0fba26945ce5940abec23440","quote":"afvalstoffen overeenkomstig het decreet\nvan 23 december 2011 betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen\n(Materialendecreet)"},{"id":"e31","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-75aebbc7bba84bf0f7792090","quote":"Sorteren is de afvalstoffen manueel of\nmet lichte gereedschappen soort bij soort\nvoegen. Indien het sorteren deel is van\nandere ingedeelde handelingen op\nafvalstoffen, valt 2.2.1 weg"},{"id":"e32","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-6107f8fe0d81754d5a8daa22","quote":"Alle inrichtingen onder 2.2. zijn\ninrichtingen waarin handelingen"},{"id":"e33","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-6107f8fe0d81754d5a8daa22","quote":"gebeuren waardoor nuttige toepassing\nvan het merendeel van de afvalstoffen\nmogelijk wordt. Het verbranden en\nmeeverbranden van afvalstoffen, alsook\nhet reinigen van recipiënten door\nuitbranden, zijn ingedeeld onder rubriek\n2.3., ook als die handeling als een"},{"id":"e34","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-75aebbc7bba84bf0f7792090","quote":"nuttige toepassing (terugwinning van\nenergie of stoffen) wordt beschouwd."},{"id":"e35","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e36","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e37","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e38","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 2.2.1 a). The table classifies installations; it does not name a contractor.","evidenceIds":["e2","e3","e5","e6","e8"]},"action":{"text":"The archived table lists category A for the storage and sorting of inert waste, without a quantity threshold.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e8","e14","e15"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e10","e11","e12","e13"]},{"text":"The parent rubric covers installations for the processing of waste under the decree of 2 July 1981 and its implementing decrees. The sub-rubric is storage and sorting within \"storage and useful application of waste\". That is the wording of Annex I; the VLAREM I list of 31 May 2015 names the Materials Decree of 23 December 2011 instead.","evidenceIds":["e7","e1","e3","e30"]},{"text":"Thresholds: under the remarks of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list, the thresholds generally refer to production capacity, power or storage capacity. If the operator carries out several activities of the same rubric in the same environmental-technical unit, their capacities are added up. Storage capacity means the sum of all capacities for storing the different kinds of waste.","evidenceIds":["e13","e29"]},{"text":"Remark of row 2.2.1 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: sorting is putting waste together kind by kind, by hand or with light tools. If the sorting is part of other classified operations on waste, 2.2.1 does not apply (\"valt 2.2.1 weg\").","evidenceIds":["e13","e31"]},{"text":"Explanation under heading 2.2 of the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: all installations under 2.2 are installations with operations that make useful application of the greater part of the waste possible. Burning and co-burning of waste, and cleaning containers by burning out, are classified under rubric 2.3, even if that operation is regarded as useful application (recovery of energy or substances).","evidenceIds":["e13","e32","e33","e34"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e16","e17","e18","e19","e20"]},{"text":"Exceptions of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not installations for processing waste: (a) provisional storage, and dismantling, splitting, cutting, pressing and/or sawing, of waste at the place of production, before any collection, if the storage and the mechanical treatment take place in function of an organised removal of the waste, unless that list provides otherwise; (b) storage of waste that arises from an acceptance duty, a take-back duty or voluntary take-back, if it is kept at the final seller, intermediary, producer or importer of the substances and in function of an organised, regular removal, unless that list provides otherwise (it can then be classified under another rubric). Further exceptions, each with its own conditions, concern collection points for discarded portable batteries, reuse centres for discarded electrical equipment, and short collection campaigns for very small household appliances.","evidenceIds":["e13","e21","e22","e23","e24","e25","e27","e26","e28"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e37","e38"]}],"timing":[{"text":"Annex I legend: category A: exploratory soil investigation at transfer, closure and bankruptcy and every twenty years. Soil Decree art. 31 adds a one-time investigation for some land (next entry).","evidenceIds":["e9"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e35","e36"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 16 to 17).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check Soil Decree art. 31 (see timing), arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","No general duty for a construction site or a contractor follows from this row. The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. At row 2.1.1 that list also says that certain storage of inert construction and demolition waste \"is geen inrichting voor het verwerken van afvalstoffen\" (is not an installation for processing waste). Whether that also matters for this row is UNKNOWN; see lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133.","The row has no minimum quantity. Rubric 2.1.2 (storage without processing) and mechanical treatment under rubric 2.2.2 are other rows.","The term inert waste is not defined in the archived annex. The same row appears in another archived version of the annex for rubric 2 (from 1 February 2016).","LR5 improvement 2026-12-25: the exceptions of rubric 2, the remark on sorting and the rule for adding up capacities were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the explanation under heading 2.2 of the VLAREM I list of 31 May 2015 and the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, are added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"],"note":"Start of the archived Codex Vlaanderen version of Art. 21 of VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row and legend are quoted from the version of 1 April 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-3297f3f8-6298-4292-b78b-fafb06697d4c

- inputSha256: `31dc7efa3f814aa29ce74dda94729ccbe52227a184d800ed208f227e90a548d4`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d23f48e03108987045f06718 (cited), flemish-vlarebo-2007/p-3aef641f254c64256eea8db5 (cited), flemish-vlarebo-2007/p-c46ec4e4f05399fc1732b2a6 (cited), flemish-vlarebo-2007/p-a249b21d6fdfbe865b6c3455 (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-e8927e5b7f1f2065c06f7b6a (context), ovam-vlarem-i-annex1-2015-05-31/p-c071c72be889963d6d2cd669 (cited), ovam-vlarem-i-annex1-2015-05-31/p-b39f9caca83ab5eeea53d686 (cited), ovam-vlarem-i-annex1-2015-05-31/p-004f6d790b6f12f6b602326e (cited), ovam-vlarem-i-annex1-2015-05-31/p-c8a950830e02e6b36ed5a30b (cited), ovam-vlarem-i-annex1-2015-05-31/p-a9fdd2090a4eafaf73620202 (context), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7d0c7c382adf80a2f7016b99 (cited), ovam-vlarem-i-annex1-2015-05-31/p-1cb9e8389b55678beb1987a4 (context), ovam-vlarem-i-annex1-2015-05-31/p-6107f8fe0d81754d5a8daa22 (cited), ovam-vlarem-i-annex1-2015-05-31/p-75aebbc7bba84bf0f7792090 (cited), ovam-vlarem-i-annex1-2015-05-31/p-0e685d54fee116cc613611b8 (context), ovam-vlarem-i-annex1-2015-05-31/p-224d685c9ae8b181f8c1eea0 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3297f3f8-6298-4292-b78b-fafb06697d4c","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 2.2.1 c), storage and sorting of non-hazardous waste including construction and demolition waste, category A up to 100 tonnes and B above","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en nuttige toepassing van afvalstoffen"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"2.2.1."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en sortering van:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"c)"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"niet gevaarlijke afvalstoffen bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw en sloopafval, met een opslagcapaciteit van:"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"1°"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"maximaal 100 ton"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"2°"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 100 ton"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e26","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e27","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"Uitzonderingen:\nDe voorlopige opslag en het demonteren,\nklieven, knippen, persen en / of zagen\nvan afvalstoffen op de plaats van de\nproductie, voorafgaand aan elke\ninzameling, zijn geen inrichtingen voor\nhet verwerken van afvalstoffen indien de\nopslag en de mechanische behandeling\ngebeuren in functie van een\ngeorganiseerde afvoer van afvalstoffen,\ntenzij anders bepaald in deze bijlage."},{"id":"e28","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"De opslag van afvalstoffen die ontstaan\nuit de aanvaardingsplicht of\nterugnameplicht of de vrijwillige\nterugname van stoffen, is geen inrichting\nvoor de verwerking van afvalstoffen"},{"id":"e29","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"indien aan beide volgende voorwaarden is\nvoldaan :\nde opslag gebeurt bij de\neindverkoper, tussenhandelaar,\nproducent of invoerder van de\nstoffen;\nde opslag gebeurt in functie van\neen georganiseerde regelmatige\nafvoer van de afvalstoffen, tenzij\nanders bepaald in deze bijlage.\nDeze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek."},{"id":"e30","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"Hergebruikcentra voor EEA waar\nuitsluitend afgedankte EEA die een\nvisuele voorselectie op herbruikbaarheid\nhebben ondergaan,\nworden opgeslagen, gesorteerd, getest\nen, als dat nodig is, worden gereinigd\nen/of hersteld, zijn geen inrichtingen voor\nde verwerking van afvalstoffen."},{"id":"e31","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"De opslag van afgedankte draagbare\nbatterijen, zoals gedefinieerd in het\nbesluit van de Vlaamse Regering van 17\nfebruari 2012 tot vaststelling van het\nVlaams reglement betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, op\neen inzamelpunt waar alleen"},{"id":"e32","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"De opslag van heel kleine huishoudelijke\nafgedankte elektrische en elektronische\napparaten"},{"id":"e33","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"eindgebuikers ze kunnen inleveren, is\ngeen inrichting voor de verwerking van\nafvalstoffen als de afvalstoffen regelmatig\nvoor verwerking worden afgevoerd en als\ndat gekoppeld is aan educatieve acties\ninzake preventie."},{"id":"e34","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c8a950830e02e6b36ed5a30b","quote":"is geen inrichting voor de verwerking van\nafvalstoffen als er cumulatief aan de\nvolgende voorwaarden wordt voldaan"},{"id":"e35","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d0c7c382adf80a2f7016b99","quote":"De hieronder genoemde drempelwaarden\nhebben in het algemeen betrekking op de\nproductiecapaciteit, op het vermogen, of\nop de opslagcapaciteit. Wanneer de\nexploitant in dezelfde milieutechnische\neenheid verscheidene activiteiten van\ndezelfde rubriek verricht, worden de\ncapaciteiten van de activiteiten bij elkaar\nopgeteld.\nOpslagcapaciteit : waar opslagcapaciteit\nwordt gebruikt, wordt de som bedoeld\nvan alle capaciteiten voor opslag van de\nverschillende soorten afvalstoffen"},{"id":"e36","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-0fba26945ce5940abec23440","quote":"afvalstoffen overeenkomstig het decreet\nvan 23 december 2011 betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen\n(Materialendecreet)"},{"id":"e37","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-75aebbc7bba84bf0f7792090","quote":"Sorteren is de afvalstoffen manueel of\nmet lichte gereedschappen soort bij soort\nvoegen. Indien het sorteren deel is van\nandere ingedeelde handelingen op\nafvalstoffen, valt 2.2.1 weg"},{"id":"e38","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-6107f8fe0d81754d5a8daa22","quote":"Alle inrichtingen onder 2.2. zijn\ninrichtingen waarin handelingen"},{"id":"e39","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-6107f8fe0d81754d5a8daa22","quote":"gebeuren waardoor nuttige toepassing\nvan het merendeel van de afvalstoffen\nmogelijk wordt. Het verbranden en\nmeeverbranden van afvalstoffen, alsook\nhet reinigen van recipiënten door\nuitbranden, zijn ingedeeld onder rubriek\n2.3., ook als die handeling als een"},{"id":"e40","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-75aebbc7bba84bf0f7792090","quote":"nuttige toepassing (terugwinning van\nenergie of stoffen) wordt beschouwd."},{"id":"e41","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e42","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e43","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e44","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 2.2.1 c). The table classifies installations; it does not name a contractor.","evidenceIds":["e2","e3","e5","e13"]},"action":{"text":"The archived table lists category A for a storage capacity of at most 100 tonnes and category B above 100 tonnes.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e13","e20","e21"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e16","e17","e18","e19"]},{"text":"The parent rubric covers installations for the processing of waste under the decree of 2 July 1981 and its implementing decrees. The sub-rubric is storage and sorting within \"storage and useful application of waste\". That is the wording of Annex I; the VLAREM I list of 31 May 2015 names the Materials Decree of 23 December 2011 instead.","evidenceIds":["e12","e1","e3","e36"]},{"text":"The waste is non-hazardous and consists of paper and cardboard, wood, textile, plastics, metal, glass, rubber, or construction and demolition waste.","evidenceIds":["e4","e5"]},{"text":"Thresholds: under the remarks of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list, the thresholds generally refer to production capacity, power or storage capacity. If the operator carries out several activities of the same rubric in the same environmental-technical unit, their capacities are added up. Storage capacity means the sum of all capacities for storing the different kinds of waste.","evidenceIds":["e19","e35"]},{"text":"Remark of row 2.2.1 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: sorting is putting waste together kind by kind, by hand or with light tools. If the sorting is part of other classified operations on waste, 2.2.1 does not apply (\"valt 2.2.1 weg\").","evidenceIds":["e19","e37"]},{"text":"Explanation under heading 2.2 of the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: all installations under 2.2 are installations with operations that make useful application of the greater part of the waste possible. Burning and co-burning of waste, and cleaning containers by burning out, are classified under rubric 2.3, even if that operation is regarded as useful application (recovery of energy or substances).","evidenceIds":["e19","e38","e39","e40"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e22","e23","e24","e25","e26"]},{"text":"Exceptions of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not installations for processing waste: (a) provisional storage, and dismantling, splitting, cutting, pressing and/or sawing, of waste at the place of production, before any collection, if the storage and the mechanical treatment take place in function of an organised removal of the waste, unless that list provides otherwise; (b) storage of waste that arises from an acceptance duty, a take-back duty or voluntary take-back, if it is kept at the final seller, intermediary, producer or importer of the substances and in function of an organised, regular removal, unless that list provides otherwise (it can then be classified under another rubric). Further exceptions, each with its own conditions, concern collection points for discarded portable batteries, reuse centres for discarded electrical equipment, and short collection campaigns for very small household appliances.","evidenceIds":["e19","e27","e28","e29","e30","e31","e33","e32","e34"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e43","e44"]}],"timing":[{"text":"Annex I legend: category A: exploratory soil investigation at transfer, closure and bankruptcy and every twenty years; category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years. Soil Decree art. 31 adds a one-time investigation for some land (next entry).","evidenceIds":["e14","e15"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e41","e42"]}],"quantities":[{"text":"Storage capacity of at most 100 tonnes: category A.","evidenceIds":["e6","e7","e8"]},{"text":"Storage capacity of more than 100 tonnes: category B.","evidenceIds":["e9","e10","e11"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 16 and 19 to 21).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check Soil Decree art. 31 (see timing), arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","No general duty for a construction site or a contractor follows from this row. The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. At row 2.1.1 that list also says that certain storage of inert construction and demolition waste \"is geen inrichting voor het verwerken van afvalstoffen\" (is not an installation for processing waste). Whether that also matters for this row is UNKNOWN; see lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133.","Inert waste (2.2.1 a), other non-hazardous waste (2.2.1 d) and hazardous waste (2.2.1 e) are other rows. How mixed loads or inert demolition waste are split between a) and c) is not settled by the annex.","The same row appears in another archived version of the annex for rubric 2 (from 1 February 2016).","LR5 improvement 2026-12-25: the exceptions of rubric 2, the remark on sorting and the rule for adding up capacities were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the explanation under heading 2.2 of the VLAREM I list of 31 May 2015 and the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, are added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e20"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-408360ec-33dc-4ca9-8f79-21bea130a36a

- inputSha256: `28614dc68ae6e61c92e41b7e2fe16c22e1402ae94faa0f638715ad5b912b8b51`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a8ca442caf8b92d029def3b1 (context), flemish-vlarebo-2007/p-3f25c0c310ea490484d1ec0e (cited), flemish-vlarebo-2007/p-85afec1b9c7133d09bfdbd11 (context), flemish-vlarebo-2007/p-4f7cc932ed30d95d38a4bd51 (context), flemish-vlarebo-2007/p-d37e6331c3be775f7b67dab2 (cited), flemish-vlarebo-2007/p-57d6aa2d8ec269ac464ec189 (cited), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (cited), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-3a895d9d7bda447c0bc8624b (context), ovam-vlarem-i-annex1-2015-05-31/p-565e0ef37d511bcb2e0adaef (cited), ovam-vlarem-i-annex1-2015-05-31/p-9f103f083f4f5511ae688ffd (cited), ovam-vlarem-i-annex1-2015-05-31/p-626b9b8c9e23efdcd0881c59 (context), ovam-vlarem-i-annex1-2015-05-31/p-7da4c5088106141503cb3b75 (context), ovam-vlarem-i-annex1-2015-05-31/p-c7229b4b8a49cfd7132d585f (cited), ovam-vlarem-i-annex1-2015-05-31/p-2ebd3a08a1626ef4de84cc50 (context), ovam-vlarem-i-annex1-2015-05-31/p-d4f546441660eb8b76cc7482 (context), ovam-vlarem-i-annex1-2015-05-31/p-1d732ba02e9abf6219d0ab9d (cited), ovam-vlarem-i-annex1-2015-05-31/p-02cb8472bd944976513769f4 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-408360ec-33dc-4ca9-8f79-21bea130a36a","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 29.5.7, degreasing of metals or metal objects with organic solvents, categories O and B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3f25c0c310ea490484d1ec0e","versionId":"1356683","versionStart":"2019-04-01","quote":"Metalen of voorwerpen uit metaal (bewerking of behandeling van)"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"29.5.7."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"Ontvetten van metalen of voorwerpen van metaal door middel van:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"gehalogeneerde oplosmiddelen of oplosmiddelen met een ontvlammingspunt tot en met 55° C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"10 l tot en met 1.000 l, wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"10 l tot en met 300 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 5.000 l"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 5.000 l"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e26","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e27","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e28","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e29","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e30","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e31","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e32","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-565e0ef37d511bcb2e0adaef","quote":"29.5.7. Ontvetten van metalen of\nvoorwerpen van metaal door\nmiddel van:\nOpmerkingen:\nDe inrichtingen voor het\nontvetten van metalen of\nvoorwerpen uit metaal met\norganische oplosmiddelen,"},{"id":"e33","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-9f103f083f4f5511ae688ffd","quote":"vallend onder de toepassing van\nrubriek 15.5 en rubriek 19.8,\nzijn niet ingedeeld in\nonderhavige rubriek."},{"id":"e34","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-9f103f083f4f5511ae688ffd","quote":"De in deze rubriek vermelde\ngebieden betreffen de gebieden\nzoals bepaald door de\nstedenbouwkundige\nvoorschriften van een\ngoedgekeurd plan van aanleg,\neen ruimtelijk uitvoeringsplan of\neen behoorlijk vergunde, niet\nvervallen\nverkavelingsvergunning."},{"id":"e35","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c7229b4b8a49cfd7132d585f","quote":"Rubriek 15.5. Standaardgarages en -carrosseriebedrijven"},{"id":"e36","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-1d732ba02e9abf6219d0ab9d","quote":"Rubriek 19.8. Standaardhoutbewerkingsbedrijven"},{"id":"e37","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e38","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e39","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e40","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 29.5.7. The table classifies installations; it does not name a contractor.","evidenceIds":["e2","e3","e18"]},"action":{"text":"The archived table lists category O for the small volumes of 1° and category B for the larger volumes of 1° and 2°.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e18","e25","e26"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e21","e22","e23","e24"]},{"text":"The row is part of rubric 29.5, working or treatment of metals or metal objects.","evidenceIds":["e1"]},{"text":"The volume is the total capacity of the treatment and rinsing baths or, if no such baths are used, of the vessels that collect the chemicals used.","evidenceIds":["e4","e13"]},{"text":"The areas named in the row (industrial area, other area) are those set by the town-planning rules of an approved plan van aanleg, a ruimtelijk uitvoeringsplan or a validly granted, unexpired allotment permit (remark to rubric 29.5.7 of the VLAREM I list of 31 May 2015, applied by Annex I footnote 4; read in the unofficial consolidation of that list).","evidenceIds":["e24","e32","e34"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e27","e28","e29","e30","e31"]},{"text":"Remark to rubric 29.5.7 of the VLAREM I list of 31 May 2015, applied by Annex I footnote 4 (read in the unofficial consolidation of that list): installations for degreasing metals or metal objects with organic solvents that fall under rubric 15.5 (standard garages and coachwork businesses) and rubric 19.8 (standard woodworking businesses) are not classified under this rubric. Such an installation is not classified by this row; the row of those rubrics, which is not stated here, must be checked instead.","evidenceIds":["e24","e32","e33","e35","e36"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e39","e40"]}],"timing":[{"text":"Annex I legend: category O: exploratory soil investigation at transfer, closure and bankruptcy; category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e19","e20"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e37","e38"]}],"quantities":[{"text":"1°, halogenated solvents or solvents with a flash point up to and including 55 °C, 10 to 1,000 litres entirely in an industrial area, or 10 to 300 litres wholly or partly elsewhere: category O.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"1°, more than 1,000 to 5,000 litres entirely in an industrial area, more than 300 to 5,000 litres wholly or partly elsewhere, or more than 5,000 litres anywhere: category B.","evidenceIds":["e4","e9","e10","e11","e12"]},{"text":"2°, other organic solvents, more than 1,000 to 5,000 litres entirely in an industrial area, more than 300 to 5,000 litres wholly or partly elsewhere, or more than 5,000 litres anywhere: category B.","evidenceIds":["e13","e14","e15","e16","e12","e17"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 631 to 641).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check Soil Decree art. 31 (see timing), art. 61 (category B schedule, stated in lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a), the exemptions of art. 64 and the site history.","The VLAREM I list as in force on 31 May 2015 is archived only as an unofficial consolidation (EMIS, published by OVAM); its official text is not archived, so the remarks stated here from that consolidation are not checked against the authentic text. No general duty for a construction site or a contractor follows from this row.","For other organic solvents (2°) the archived table lists no band a), so smaller volumes are not classified by this row.","Degreasing without organic solvents is not covered by this row. Whether an installation also falls under rubric 29.5.5 was not settled.","The same row appears in another archived version of the annex for rubric 29 (from 1 April 2019).","LR5 improvement 2026-12-25: added the remarks to rubric 29.5.7 of the VLAREM I list of 31 May 2015, which Annex I footnote 4 applies, as read in the archived unofficial consolidation: degreasing with organic solvents under rubrics 15.5 and 19.8 is not classified here, and the areas named are those of the listed planning instruments. The limitation on that list now says that only an unofficial consolidation is archived. The due-date limitation now points to art. 61 for category B.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, is added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e25","e27","e18"],"note":"Latest start among the quoted parts: VLAREBO art. 21, which gives Annex I its effect and holds the exclusions stated as exceptions, is archived in the version from 12 February 2024. Annex I itself, with row 29.5.7, is archived in the version from 1 April 2019, so the classification probably applied earlier. The row concerns only installations whose operation began before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133

- inputSha256: `0b26f3e8b518ad2fae24e8940150263fcee4a4ff49e4fffe69d3ec48e9065c3f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (cited), flemish-vlarebo-2007/p-3aef641f254c64256eea8db5 (cited), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-c46ec4e4f05399fc1732b2a6 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), ovam-vlarem-i-annex1-2015-05-31/p-e8927e5b7f1f2065c06f7b6a (context), ovam-vlarem-i-annex1-2015-05-31/p-c071c72be889963d6d2cd669 (cited), ovam-vlarem-i-annex1-2015-05-31/p-b39f9caca83ab5eeea53d686 (cited), ovam-vlarem-i-annex1-2015-05-31/p-004f6d790b6f12f6b602326e (cited), ovam-vlarem-i-annex1-2015-05-31/p-c8a950830e02e6b36ed5a30b (cited), ovam-vlarem-i-annex1-2015-05-31/p-a9fdd2090a4eafaf73620202 (context), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7d0c7c382adf80a2f7016b99 (cited), ovam-vlarem-i-annex1-2015-05-31/p-1cb9e8389b55678beb1987a4 (context), ovam-vlarem-i-annex1-2015-05-31/p-d1aa1305f4c36b2ef425e44e (cited), ovam-vlarem-i-annex1-2015-05-31/p-049449ca54e47bbb777981c6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-483f30b3fafe85052edd2b50 (cited), ovam-vlarem-i-annex1-2015-05-31/p-224d685c9ae8b181f8c1eea0 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133","kind":"reference","title":"VLAREBO Annex I: historical rubric 2.1.1. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"2.1.1."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan een toepassing als vermeld in het Bodemdecreet en het Vlarebo."},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"met een capaciteit van maximaal 10.000 m3"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"met een capaciteit van meer dan 10.000 m3"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e24","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e25","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e26","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"Uitzonderingen:\nDe voorlopige opslag en het demonteren,\nklieven, knippen, persen en / of zagen\nvan afvalstoffen op de plaats van de\nproductie, voorafgaand aan elke\ninzameling, zijn geen inrichtingen voor\nhet verwerken van afvalstoffen indien de\nopslag en de mechanische behandeling\ngebeuren in functie van een\ngeorganiseerde afvoer van afvalstoffen,\ntenzij anders bepaald in deze bijlage."},{"id":"e27","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"De opslag van afvalstoffen die ontstaan\nuit de aanvaardingsplicht of\nterugnameplicht of de vrijwillige\nterugname van stoffen, is geen inrichting\nvoor de verwerking van afvalstoffen"},{"id":"e28","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"indien aan beide volgende voorwaarden is\nvoldaan :\nde opslag gebeurt bij de\neindverkoper, tussenhandelaar,\nproducent of invoerder van de\nstoffen;\nde opslag gebeurt in functie van\neen georganiseerde regelmatige\nafvoer van de afvalstoffen, tenzij\nanders bepaald in deze bijlage.\nDeze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek."},{"id":"e29","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"Hergebruikcentra voor EEA waar\nuitsluitend afgedankte EEA die een\nvisuele voorselectie op herbruikbaarheid\nhebben ondergaan,\nworden opgeslagen, gesorteerd, getest\nen, als dat nodig is, worden gereinigd\nen/of hersteld, zijn geen inrichtingen voor\nde verwerking van afvalstoffen."},{"id":"e30","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"De opslag van afgedankte draagbare\nbatterijen, zoals gedefinieerd in het\nbesluit van de Vlaamse Regering van 17\nfebruari 2012 tot vaststelling van het\nVlaams reglement betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, op\neen inzamelpunt waar alleen"},{"id":"e31","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"De opslag van heel kleine huishoudelijke\nafgedankte elektrische en elektronische\napparaten"},{"id":"e32","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"eindgebuikers ze kunnen inleveren, is\ngeen inrichting voor de verwerking van\nafvalstoffen als de afvalstoffen regelmatig\nvoor verwerking worden afgevoerd en als\ndat gekoppeld is aan educatieve acties\ninzake preventie."},{"id":"e33","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c8a950830e02e6b36ed5a30b","quote":"is geen inrichting voor de verwerking van\nafvalstoffen als er cumulatief aan de\nvolgende voorwaarden wordt voldaan"},{"id":"e34","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d0c7c382adf80a2f7016b99","quote":"De hieronder genoemde drempelwaarden\nhebben in het algemeen betrekking op de\nproductiecapaciteit, op het vermogen, of\nop de opslagcapaciteit. Wanneer de\nexploitant in dezelfde milieutechnische\neenheid verscheidene activiteiten van\ndezelfde rubriek verricht, worden de\ncapaciteiten van de activiteiten bij elkaar\nopgeteld.\nOpslagcapaciteit : waar opslagcapaciteit\nwordt gebruikt, wordt de som bedoeld\nvan alle capaciteiten voor opslag van de\nverschillende soorten afvalstoffen"},{"id":"e35","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-0fba26945ce5940abec23440","quote":"afvalstoffen overeenkomstig het decreet\nvan 23 december 2011 betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen\n(Materialendecreet)"},{"id":"e36","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-049449ca54e47bbb777981c6","quote":"2.1.1. Opslag van afvalstoffen niet aan een 1 O,T B A\nverwerking van de afvalstoffen\nverbonden\nUitzondering\nDe hiernavolgende opslag is geen\ninrichting voor het verwerken van"},{"id":"e37","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-049449ca54e47bbb777981c6","quote":"a) de opslag van inerte bouw en\nsloopafval op de bedrijfsterreinen van\naannemers van bouw en\nwegeniswerken voor zover deze\nopgeslagen afvalstoffen nuttig\nworden toegepast of aangewend\nworden als grondstoffen zoals\ngedefinieerd in het besluit van de\nVlaamse Regering van 17 februari\n2012 tot vaststelling van het Vlaams"},{"id":"e38","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-483f30b3fafe85052edd2b50","quote":"reglement betreffende het duurzaam\nbeheer van materiaalkringlopen en\nafvalstoffen bij de uitoefening van de\nnormale bedrijfsactiviteit;"},{"id":"e39","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-483f30b3fafe85052edd2b50","quote":"b) de opslag van inerte bouw- en\nsloopafval op terreinen of bij\ninstallaties waarvoor een geldige\nmilieu- of bouwvergunning werd\nafgeleverd en voor zover deze opslag\nbijdraagt tot het realiseren van het\nvoorwerp van de vergunning;"},{"id":"e40","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-483f30b3fafe85052edd2b50","quote":"Deze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek (zie o.a.\nrubriek 30)"},{"id":"e41","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-d1aa1305f4c36b2ef425e44e","quote":"De opslag en overslag van dierlijke\nbijproducten die worden beschouwd als\nafvalstoffen zoals bedoeld in hetdecreet\nvan 23 december 2011 betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, zijn\ningedeeld onder de subrubriek 2.2.4 en"},{"id":"e42","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-049449ca54e47bbb777981c6","quote":"vallen niet onder deze subrubriek 2.1."},{"id":"e43","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e44","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e45","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e46","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"The operator (exploitant) of an installation within archived historical rubric 2.1.1 (Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden) whose operation began before 1 June 2015, and the transferor (overdrager) of the land concerned: Annex I footnote (1) refers to the obligations of the operator and transferor that follow from the Soil Decree or VLAREBO.","evidenceIds":["e1","e2","e4","e14"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"Row 2.1.1 sits in Annex I rubric 2 (Afvalstoffen), whose description reads 'inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten'. Under Annex I footnote (2) that referenced legislation is read as in force on 31 May 2015, unless expressly stated otherwise. The VLAREM I list of 31 May 2015 names the Materials Decree of 23 December 2011 instead. The definitions of waste in that legislation were not read for this record.","evidenceIds":["e15","e16","e35"]},{"text":"Row 2.1.1 is not the only Annex I row for waste storage not linked to processing. In the same group 2.1 (consolidated version 1356683), row 2.1.2 lists storage and transfer (overslag) of waste not linked to processing with a storage capacity above 1 tonne of waste that may also include asbestos waste (b) or of bonded asbestos-cement or other bonded asbestos building-material waste (c) in category A (see lk-7016b71a-2f4a-42a2-af92-000000000106), and row 2.1.3 lists an intermediate storage site for excavated soil that does not meet a use under the Soil Decree and VLAREBO in category O up to 10,000 m3 capacity (exploratory soil investigation at transfer, closure and bankruptcy, and for some land also once under Soil Decree art. 31, before 31 January 2027; see timing) and category A above 10,000 m3 (see lk-7016b71a-2f4a-42a2-af92-000000000107). An installation may therefore match both row 2.1.1 and a more specific row. The archived Annex I does not say how such an overlap is resolved, and the remarks to rubrics 2 and 2.1 in the unofficial consolidation of the VLAREM I list of 31 May 2015 do not say it either; the resolution is UNKNOWN, and category A must not be assumed to be the only category for such storage, in particular for an excavated-soil depot of at most 10,000 m3.","evidenceIds":["e2","e3","e5","e13","e17","e18","e19","e20","e21","e22","e23","e43","e44"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); that column was not read, so this record states nothing about such establishments, including any Soil Decree art. 33bis investigation duty.","evidenceIds":["e7"]},{"text":"Thresholds: under the remarks of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list, the thresholds generally refer to production capacity, power or storage capacity. If the operator carries out several activities of the same rubric in the same environmental-technical unit, their capacities are added up. Storage capacity means the sum of all capacities for storing the different kinds of waste.","evidenceIds":["e13","e34"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities as referred to in DABM art. 5.1.1, 11° (establishments and activities designated by the Flemish Government that are used temporarily, for at most one year when linked to a construction site or at most three months otherwise, and whose operation has no lasting effects on people and the environment) and mobile or movable establishments or activities as referred to in DABM art. 5.1.1, 10° (establishments or activities designated by the Flemish Government that by their nature can be used at different locations, whether or not within a permitted establishment). Which establishments the Flemish Government has designated is not stated in these definitions and was not read for this record, so it is UNKNOWN here.","evidenceIds":["e9","e10","e24","e25"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e11","e12"]},{"text":"Exception of row 2.1.1 itself in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not an installation for processing waste: (a) storage of inert construction and demolition waste on the business premises of building and road contractors, as far as the stored waste is usefully applied, or used as raw material as defined in the Flemish decree of 17 February 2012 (VLAREMA), in the normal business activity; (b) storage of inert construction and demolition waste on land or at installations for which a valid environmental or building permit was issued, as far as the storage helps to carry out what was permitted. Such storage can still be classified under another rubric (the list points to rubric 30, among others).","evidenceIds":["e13","e36","e37","e38","e39","e40"]},{"text":"Exceptions of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not installations for processing waste: (a) provisional storage, and dismantling, splitting, cutting, pressing and/or sawing, of waste at the place of production, before any collection, if the storage and the mechanical treatment take place in function of an organised removal of the waste, unless that list provides otherwise; (b) storage of waste that arises from an acceptance duty, a take-back duty or voluntary take-back, if it is kept at the final seller, intermediary, producer or importer of the substances and in function of an organised, regular removal, unless that list provides otherwise (it can then be classified under another rubric). Further exceptions, each with its own conditions, concern collection points for discarded portable batteries, reuse centres for discarded electrical equipment, and short collection campaigns for very small household appliances. Animal by-products regarded as waste are classified under 2.2.4, not under 2.1.","evidenceIds":["e13","e26","e27","e28","e29","e30","e32","e31","e33","e41","e42"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e45","e46"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years. Soil Decree art. 31 adds a one-time investigation for some land (next entry).","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e43","e44"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 3, row 3 (global row 9); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. It gives no time limit for the excepted storage and does not define \"normal business activity\"; whether a given yard meets the exception is a question of fact.","Row and category are the same in the consolidated Annex I (version 1356683) and in the fragment 1540429 of the merged record lk-7016b71a-2f4a-42a2-af92-000000000105. The Flemish Government designations of temporary and mobile installations were not read.","LR5 improvement 2026-12-25: the exceptions of row 2.1.1 and of rubric 2 and the rule for adding up capacities were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, is added."],"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000105","evidenceIds":["e1","e2","e3"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000105 stated the same Annex I row (rubric 2.1.1, category A) from the Codex fragment version 1540429 with identical wording; merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e24"],"note":"Latest start among the quoted parts: art. 5.1.1 of the Flemish decree of 5 April 1995 on environmental policy, which defines the excluded temporary and mobile installations, is archived in the version from 3 November 2026. The quoted parts of VLAREBO start earlier (annex I at the latest on 1 April 2019, art. 21 on 12 February 2024), so the classification itself probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8787ca72-6e5b-46a3-928e-f9467b5b474e

- inputSha256: `b8965b5d1717ad0d859e94cee971a891eeb2d1b5990b7b98f0e5e6c1ee8fcc87`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-c13565f3000b6ac114f8a196 (context), flemish-vlarebo-2007/p-01a9e18589a3176ed5a71227 (cited), flemish-vlarebo-2007/p-9f7513715f9a14aa43a23a8e (cited), flemish-vlarebo-2007/p-016b0e140bfb2035e850a47b (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), ovam-vlarem-i-annex1-2015-05-31/p-38744da976c0766e116aad2a (context), ovam-vlarem-i-annex1-2015-05-31/p-f0d99c2d82cef04db0c6919e (cited), ovam-vlarem-i-annex1-2015-05-31/p-e3cb1c3c3c7dbca5d053c879 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8787ca72-6e5b-46a3-928e-f9467b5b474e","kind":"reference","title":"VLAREBO Annex I: historical rubric 27.1. category O","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-01a9e18589a3176ed5a71227","versionId":"1356683","versionStart":"2019-04-01","quote":"27.1."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-01a9e18589a3176ed5a71227","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichtingen voor het vervaardigen van lucifers, toortsen en analoge producten"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-9f7513715f9a14aa43a23a8e","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e13","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-f0d99c2d82cef04db0c6919e","quote":"27.1. Inrichtingen voor het 1 T B E J O\nvervaardigen van lucifers,\ntoortsen en analoge producten"},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"Installation matching archived rubric 27.1.: Inrichtingen voor het vervaardigen van lucifers, toortsen en analoge producten","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category O for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (VLAREBO art. 21, first paragraph, 2°, version 1494946 in force since 12 February 2024); that column was not read, so this record states nothing about such establishments.","evidenceIds":["e4","e6"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the description of the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. In the unofficial consolidation of that list row 27.1 has no remark or exception.","evidenceIds":["e12","e13"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e16","e17"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e14","e15"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 24, row 1 (global row 553); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Soil Decree art. 31 (see timing), Article 64 transfer exemptions and the site history.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the content of the unofficial consolidation of the VLAREM I list for this row and the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, are added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e6"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ef94152b-f3af-4198-bba0-ca99287bef19

- inputSha256: `2e910e093978384004b1ae57de149f34de6b9cdee08a83fb034eefa47035369a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-57d6aa2d8ec269ac464ec189 (context), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (cited), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-b07a67014297a069141cbec8 (context), ovam-vlarem-i-annex1-2015-05-31/p-59e918ff339cca14bf8ab17c (cited), ovam-vlarem-i-annex1-2015-05-31/p-47fb6ee60e565957fb295137 (cited), ovam-vlarem-i-annex1-2015-05-31/p-2bc3e3075fb363b8476392d4 (context), ovam-vlarem-i-annex1-2015-05-31/p-4843c887ccdd9038f43ca940 (context), ovam-vlarem-i-annex1-2015-05-31/p-05b7812d71599dfd68290a66 (cited), ovam-vlarem-i-annex1-2015-05-31/p-43971ad9b918eee894318dc6 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef94152b-f3af-4198-bba0-ca99287bef19","kind":"reference","title":"VLAREBO Annex I: historical rubric 29.5.8. category O","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"29.5.8."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichting voor het uitstampen van metalen door middel van springstoffen"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59e918ff339cca14bf8ab17c","quote":"Uitzondering:\nHet mechanisch, thermisch of\nfysisch bewerken van metaal,\nalsook het stralen met zand of\nandere producten gekoppeld aan de\nuitvoering van eigenlijke bouw- of\nsloopwerken, is niet in deze rubriek"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"ingedeeld."},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-05b7812d71599dfd68290a66","quote":"29.5.8. Inrichting voor het uitstampen 1 M B P J O\nvan metalen door middel van\nspringstoffen"},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e19","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e20","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e21","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"Installation matching archived rubric 29.5.8.: Inrichting voor het uitstampen van metalen door middel van springstoffen","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category O for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. The actual installation must match the full historical rubric description.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Annex I applies only to risk installations whose operation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°); for operation begun after 31 May 2015 the risk-installation list is column 8 of the DABM classification list (art. 21, first paragraph, 2°), not this historical row. The rubric number is indicative (Annex I footnote (1)); the explanations, remarks and exceptions in the VLAREM I annex 1 rubric description as in force on 31 May 2015 apply correspondingly to this row (Annex I footnote (4)). In the unofficial consolidation of that list, row 29.5.8 has no remark of its own, but rubric 29 as a whole has an exception for metalworking linked to building or demolition works (see the exceptions).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4","e15","e16","e17"]}],"exceptions":[{"text":"VLAREBO art. 21, second paragraph (version in force since 12 February 2024), excludes from the risk-installation concept, for the Soil Decree and VLAREBO: installations closed before 11 February 1946; temporary installations and activities (DABM art. 5.1.1, 11°); mobile or movable installations or activities (DABM art. 5.1.1, 10°); the use of waste for functional paving on existing soil where the waste is clearly distinguishable from the soil material; and installations within soil-remediation works whose remediation-project conformity certificate counts as notification or environmental permit. Such an installation is not a risk installation even if its activity matches this rubric.","evidenceIds":["e8","e10","e11","e12","e13","e14"]},{"text":"Exception of rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: mechanical, thermal or physical working of metal, and blasting with sand or other products, linked to the carrying out of actual building or demolition works, is not classified under rubric 29.","evidenceIds":["e7","e15","e16"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e20","e21"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e18","e19"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 26, row 74 (global row 643); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required: check the one-time term of Soil Decree art. 31 (see timing; category O has no schedule under arts. 61-62), the art. 64 transfer exemptions, and the site history. No generic construction-site obligation is inferred.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived.","LR5 improvement 2026-12-25: the exception of rubric 29 for metalworking linked to building or demolition works was added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, is added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-93fe33b2-6e29-4891-b425-b574fc979746

- inputSha256: `fc91f4686b0fbdb68cd99022cb56cc4590d7566b48267f2376937e11780f3c86`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-0b564fa0820959decd886341 (context), flemish-vlarebo-2007/p-e6a6b51961651870335f8bc3 (cited), flemish-vlarebo-2007/p-b294012d1bf4cfa391bfff1b (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (context), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (cited), flemish-vlarebo-2007/p-e78024e88973c006c6f50e9b (context), flemish-vlarebo-2007/p-2427ff72d41cb373a2815a98 (cited), flemish-vlarebo-2007/p-49187057208961b4566085e9 (cited), flemish-vlarebo-2007/p-8d5f231af0e1173990f091ea (context), ovam-vlarem-i-annex1-2015-05-31/p-0ebb31caff22436bd80ba578 (context), ovam-vlarem-i-annex1-2015-05-31/p-8a9030f764ad6506dc863e3b (cited), ovam-vlarem-i-annex1-2015-05-31/p-bf752e1aa63959683861e2b6 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93fe33b2-6e29-4891-b425-b574fc979746","kind":"reference","title":"VLAREBO Annex I: historical rubric 30.9. category O","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-e6a6b51961651870335f8bc3","versionId":"1356683","versionStart":"2019-04-01","quote":"30.9."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-e6a6b51961651870335f8bc3","versionId":"1356683","versionStart":"2019-04-01","quote":"Steenbakkerijen"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-e6a6b51961651870335f8bc3","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-e4eade3c2e83b957d11b808d","versionId":"1356683","versionStart":"2019-04-01","quote":"zie ook rubriek 20.3"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-e4eade3c2e83b957d11b808d","versionId":"1356683","versionStart":"2019-04-01","quote":"voorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-2427ff72d41cb373a2815a98","versionId":"1356683","versionStart":"2019-04-01","quote":"Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-2427ff72d41cb373a2815a98","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-2427ff72d41cb373a2815a98","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-2427ff72d41cb373a2815a98","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-2427ff72d41cb373a2815a98","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-49187057208961b4566085e9","versionId":"1356683","versionStart":"2019-04-01","quote":"een productiecapaciteit in gewicht van meer dan 75 ton per dag"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-49187057208961b4566085e9","versionId":"1356683","versionStart":"2019-04-01","quote":"een ovencapaciteit van meer dan 4 m3 en met een plaatsingsdichtheid per oven van meer dan 300 kg/m3"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-8a9030f764ad6506dc863e3b","quote":"30.9. Steenbakkerijen 1 N,M B E J O\nZie ook rubriek 20.3.5."},{"id":"e25","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e26","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e27","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e28","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"Installation matching archived rubric 30.9.: Steenbakkerijen","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category O for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); that column was not read, so this record states nothing about such establishments, including any Soil Decree art. 33bis investigation duty.","evidenceIds":["e7"]},{"text":"Row 30.9 is not the only Annex I row that can cover brickworks. The rubric 30 heading adds 'zie ook rubriek 20.3', and Annex I row 20.3.5 (same version 1356683) lists the manufacture of ceramic products by heating, expressly including bricks (bakstenen), in category A (exploratory soil investigation also every twenty years) where installed motive power exceeds 200 kW (installation wholly in an industrial area) or 100 kW (wholly or partly elsewhere), production capacity exceeds 75 tonnes a day, or kiln capacity exceeds 4 m3 with a setting density per kiln above 300 kg/m3; see lk-7016b71a-2f4a-42a2-af92-000000000154. A brickworks meeting one of those thresholds is therefore also listed in category A. The archived Annex I does not say how such a double listing is resolved; that stays UNKNOWN, and category O must not be assumed to be the only category for such a brickworks.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21","e22","e23"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e9","e10"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e11","e12"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. In the unofficial consolidation of that list row 30.9 has no exception; its only remark is \"see also rubric 20.3.5\" (see the conditions).","evidenceIds":["e13","e24"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e27","e28"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e25","e26"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 27, row 13 (global row 665); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","Record lk-7016b71a-2f4a-42a2-af92-000000000102 stated the same Annex I row (fragment 1540326) and is merged into this one (MERGED_FROM). Art. 21 is quoted from version 1494946 (from 12 February 2024). Brickworks are expressly excluded from rubric 30.2, 1° (lk-7016b71a-2f4a-42a2-af92-000000000097), so no second classification follows from that rubric's general installed-power thresholds; this does not exclude row 20.3.5 (see the conditions).","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. It does not say how a double listing under 30.9 and 20.3.5 is resolved.","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Soil Decree art. 31 (see timing), Article 64 transfer exemptions and the site history.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the content of the unofficial consolidation of the VLAREM I list for this row and the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, are added."],"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000102","evidenceIds":["e1","e2","e3"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000102 stated the same Annex I row (rubric 30.9, category O) from the Codex fragment version 1540326 with identical wording; merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e6"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0b0de976-a97c-404c-9778-39bce6ef86a8

- inputSha256: `beb4f3e008f7991e5114fbca70693f4710b209b67a27126923540d3ade7db96f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-0b564fa0820959decd886341 (context), flemish-vlarebo-2007/p-e6a6b51961651870335f8bc3 (cited), flemish-vlarebo-2007/p-b294012d1bf4cfa391bfff1b (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b0de976-a97c-404c-9778-39bce6ef86a8","kind":"reference","title":"VLAREBO Annex I: historical rubric 33.1. category O","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-e6a6b51961651870335f8bc3","versionId":"1356683","versionStart":"2019-04-01","quote":"33.1."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-e6a6b51961651870335f8bc3","versionId":"1356683","versionStart":"2019-04-01","quote":"De fabricage, in industriële installaties, van papierpulp uit hout of uit andere vezelstoffen"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-e6a6b51961651870335f8bc3","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"Installation matching archived rubric 33.1.: De fabricage, in industriële installaties, van papierpulp uit hout of uit andere vezelstoffen","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category O for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015. The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e17","e18"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e15","e16"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 29, row 1 (global row 669); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Soil Decree art. 31 (see timing), the operative schedule (Articles 61–62 as applicable), Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation is inferred.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, is added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"],"note":"Start of the archived Codex Vlaanderen version of Art. 21 of VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row and legend are quoted from the version of 1 April 2019. The footnotes are quoted from an annex version of 1 February 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-3cdfc78e-9bf1-405a-a841-64f10a902059

- inputSha256: `97711f9b56555ef5f06f2277bfcd555d52a04d55c3431859f2be0099271c34be`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-32ba42aa64b608b83f034967 (context), flemish-vlarebo-2007/p-2f3124f1879c60ae1267fec2 (cited), flemish-vlarebo-2007/p-618023694cc81bc9241cc283 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3cdfc78e-9bf1-405a-a841-64f10a902059","kind":"reference","title":"VLAREBO Annex I: historical rubric 34.3. category O","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2f3124f1879c60ae1267fec2","versionId":"1356683","versionStart":"2019-04-01","quote":"34.3."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-2f3124f1879c60ae1267fec2","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslagplaatsen voor reinigingsmiddelen en poetsmiddelen met een capaciteit van meer dan 10 ton, met uitzondering van deze bedoeld onder rubriek 17 en 48."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-2f3124f1879c60ae1267fec2","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"Installation described by historical rubric 34.3. (Opslagplaatsen voor reinigingsmiddelen en poetsmiddelen met een capaciteit van meer dan 10 ton, met uitzondering van deze bedoeld onder rubriek 17 en 48.)","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Archived Annex I assigns category O.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Match actual installation, historical definitions and applicable exceptions.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e17","e18"]}],"timing":[{"text":"Legend: exploratory soil investigation on transfer, closure and bankruptcy. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e15","e16"]}],"limitations":["Unreviewed research from archived Codex version 1356683. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Soil Decree art. 31 (see timing), Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, is added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2b8764fd-bd38-4ded-9786-74d2a609fc99

- inputSha256: `c856ee9849b4e9fce288dde4b41a4733e07b13ac7088bc055dd2f8cb82e7cf70`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-c8cb1b1c0ede6d6f0fe85700 (context), flemish-vlarebo-2007/p-f809709dc474c7bafb0fc0f4 (cited), flemish-vlarebo-2007/p-e114546b40af6dafc01fc0d3 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b8764fd-bd38-4ded-9786-74d2a609fc99","kind":"reference","title":"VLAREBO Annex I: historical rubric 41.7. category O","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-f809709dc474c7bafb0fc0f4","versionId":"1356683","versionStart":"2019-04-01","quote":"41.7."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-f809709dc474c7bafb0fc0f4","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichtingen voor het aanbrengen van een kunststofonderlaag bij tapijten met uitzondering van de precoat voor de poolverankering en de secundaire backing van textiel"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-f809709dc474c7bafb0fc0f4","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"Installation matching archived rubric 41.7.: Inrichtingen voor het aanbrengen van een kunststofonderlaag bij tapijten met uitzondering van de precoat voor de poolverankering en de secundaire backing van textiel","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category O for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e17","e18"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e15","e16"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 34, row 20 (global row 742); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Soil Decree art. 31 (see timing), Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, is added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000107

- inputSha256: `d3eaf3072b27b4db8cd6e9ecb648d958cf6b701738496b59ce255bc3106283bc`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-3a3cdf867b23d11a83f77919 (context), flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (cited), flemish-vlarebo-2007/p-2a3db7343f2b9138aa331d20 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), ovam-vlarem-i-annex1-2015-05-31/p-e8927e5b7f1f2065c06f7b6a (context), ovam-vlarem-i-annex1-2015-05-31/p-c071c72be889963d6d2cd669 (cited), ovam-vlarem-i-annex1-2015-05-31/p-b39f9caca83ab5eeea53d686 (cited), ovam-vlarem-i-annex1-2015-05-31/p-004f6d790b6f12f6b602326e (cited), ovam-vlarem-i-annex1-2015-05-31/p-c8a950830e02e6b36ed5a30b (cited), ovam-vlarem-i-annex1-2015-05-31/p-a9fdd2090a4eafaf73620202 (context), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (context), ovam-vlarem-i-annex1-2015-05-31/p-7d0c7c382adf80a2f7016b99 (cited), ovam-vlarem-i-annex1-2015-05-31/p-483f30b3fafe85052edd2b50 (context), ovam-vlarem-i-annex1-2015-05-31/p-224d685c9ae8b181f8c1eea0 (cited), ovam-vlarem-i-annex1-2015-05-31/p-6107f8fe0d81754d5a8daa22 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000107","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 2, such as provisional storage at the place of production in function of an organised removal), rubric 2.1.3: an intermediate storage site for excavated soil that does not meet a use under the Soil Decree and VLAREBO is category O up to 10,000 m3 capacity (orienting soil investigation at transfer, closure and bankruptcy) and category A above 10,000 m3 (also every twenty years, per art. 62)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"2.1.3. Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan een toepassing als vermeld in het Bodemdecreet en het Vlarebo.\n1° met een capaciteit van maximaal 10.000 m3 O\n2° met een capaciteit van meer dan 10.000 m3 A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e14","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"Uitzonderingen:\nDe voorlopige opslag en het demonteren,\nklieven, knippen, persen en / of zagen\nvan afvalstoffen op de plaats van de\nproductie, voorafgaand aan elke\ninzameling, zijn geen inrichtingen voor\nhet verwerken van afvalstoffen indien de\nopslag en de mechanische behandeling\ngebeuren in functie van een\ngeorganiseerde afvoer van afvalstoffen,\ntenzij anders bepaald in deze bijlage."},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"De opslag van afvalstoffen die ontstaan\nuit de aanvaardingsplicht of\nterugnameplicht of de vrijwillige\nterugname van stoffen, is geen inrichting\nvoor de verwerking van afvalstoffen"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"indien aan beide volgende voorwaarden is\nvoldaan :\nde opslag gebeurt bij de\neindverkoper, tussenhandelaar,\nproducent of invoerder van de\nstoffen;\nde opslag gebeurt in functie van\neen georganiseerde regelmatige\nafvoer van de afvalstoffen, tenzij\nanders bepaald in deze bijlage.\nDeze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek."},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"Hergebruikcentra voor EEA waar\nuitsluitend afgedankte EEA die een\nvisuele voorselectie op herbruikbaarheid\nhebben ondergaan,\nworden opgeslagen, gesorteerd, getest\nen, als dat nodig is, worden gereinigd\nen/of hersteld, zijn geen inrichtingen voor\nde verwerking van afvalstoffen."},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"De opslag van afgedankte draagbare\nbatterijen, zoals gedefinieerd in het\nbesluit van de Vlaamse Regering van 17\nfebruari 2012 tot vaststelling van het\nVlaams reglement betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, op\neen inzamelpunt waar alleen"},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"De opslag van heel kleine huishoudelijke\nafgedankte elektrische en elektronische\napparaten"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"eindgebuikers ze kunnen inleveren, is\ngeen inrichting voor de verwerking van\nafvalstoffen als de afvalstoffen regelmatig\nvoor verwerking worden afgevoerd en als\ndat gekoppeld is aan educatieve acties\ninzake preventie."},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c8a950830e02e6b36ed5a30b","quote":"is geen inrichting voor de verwerking van\nafvalstoffen als er cumulatief aan de\nvolgende voorwaarden wordt voldaan"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d0c7c382adf80a2f7016b99","quote":"De hieronder genoemde drempelwaarden\nhebben in het algemeen betrekking op de\nproductiecapaciteit, op het vermogen, of\nop de opslagcapaciteit. Wanneer de\nexploitant in dezelfde milieutechnische\neenheid verscheidene activiteiten van\ndezelfde rubriek verricht, worden de\ncapaciteiten van de activiteiten bij elkaar\nopgeteld.\nOpslagcapaciteit : waar opslagcapaciteit\nwordt gebruikt, wordt de som bedoeld\nvan alle capaciteiten voor opslag van de\nverschillende soorten afvalstoffen"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-224d685c9ae8b181f8c1eea0","quote":"2.1.3. Tussentijdse opslagplaats voor\nuitgegraven bodem die niet voldoet aan\neen toepassing als vermeld in het\nBodemdecreet en het Vlarebo.\nBijhorende beperkte mechanische\nactiviteiten, zoals het sorteren en/of\nzeven van uitgegraven bodem zijn\nbegrepen in deze rubriek"},{"id":"e24","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e25","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e26","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e27","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an intermediate storage site (tussentijdse opslagplaats) for excavated soil that does not meet a use as referred to in the Soil Decree and the VLAREBO, under rubric 2.1.3.","evidenceIds":["e1","e4"]},"action":{"text":"Category O for a capacity of at most 10,000 m3; category A for a capacity of more than 10,000 m3. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. The operative periodic schedules are in art. 62 (A) and art. 61 (B). Soil Decree art. 31 separately imposes a one-time orienting soil investigation keyed to these letters for land on which establishments begun before 29 October 1995 are or were operated (see timing).","evidenceIds":["e1","e2","e3","e6","e13","e24"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e6"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e7"]},{"text":"Thresholds: under the remarks of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list, the thresholds generally refer to production capacity, power or storage capacity. If the operator carries out several activities of the same rubric in the same environmental-technical unit, their capacities are added up. Storage capacity means the sum of all capacities for storing the different kinds of waste. In row 2.1.3 the related limited mechanical activities, such as sorting and/or sieving excavated soil, are included in the rubric.","evidenceIds":["e5","e22","e23"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e9","e10"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e11","e12"]},{"text":"The rubric number refers to the VLAREM I list as in force on 31 May 2015 and is only indicative (footnote 1). The remarks, explanations and exceptions of the corresponding rubric of that list apply correspondingly (footnote 4); they are stated in the next entry and in the conditions.","evidenceIds":["e4","e5"]},{"text":"Exceptions of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not installations for processing waste: (a) provisional storage, and dismantling, splitting, cutting, pressing and/or sawing, of waste at the place of production, before any collection, if the storage and the mechanical treatment take place in function of an organised removal of the waste, unless that list provides otherwise; (b) storage of waste that arises from an acceptance duty, a take-back duty or voluntary take-back, if it is kept at the final seller, intermediary, producer or importer of the substances and in function of an organised, regular removal, unless that list provides otherwise (it can then be classified under another rubric). Further exceptions, each with its own conditions, concern collection points for discarded portable batteries, reuse centres for discarded electrical equipment, and short collection campaigns for very small household appliances.","evidenceIds":["e5","e14","e15","e16","e17","e18","e20","e19","e21"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e26","e27"]}],"timing":[{"text":"Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e2"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e24","e25"]},{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e3"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e13"]}],"quantities":[{"text":"At most 10,000 m3: O; more than 10,000 m3: A.","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","Annex I row from version 1540429 (from 1 February 2016); art. 21 from version 1494946 (from 12 February 2024); art. 62 from version 1553778 (from 6 December 2026). Column 8 of the classification list of DABM art. 5.2.1, § 1 and DABM art. 5.1.1, 10° and 11° (meaning of temporary and mobile establishments) were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. For a construction company the row rarely applies to site work, since temporary and mobile establishments or activities are excluded by art. 21; it can apply to a permanent yard or workshop begun before 1 June 2015.","This record covers only the annex I soil-investigation category. The earth-moving (grondverzet) chapter of VLAREBO separately defines an intermediate storage site (art. 158, 9°) and regulates its registration with a recognised soil management organisation, acceptance of soil materials and transport documents (e.g. arts. 174/1, 175, 183); those duties are not stated here and the category alone does not establish when a site-bound temporary soil storage is itself a risk establishment (see the art. 21 exclusion of temporary establishments and activities).","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. Row 2.1.3 has no exception of its own there. Whether a soil depot on the site of the excavation counts as provisional storage at the place of production in function of an organised removal is not decided here.","LR5 improvement 2026-12-25: the exceptions of rubric 2, the remark on sorting and sieving and the rule for adding up capacities were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, is added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e13"],"note":"Latest version start among the quoted passages (art. 62, version 1553778, from 6 December 2026): the day from which all quoted versions apply together, not the day the classification first applied. The quoted annex I row (item version 1540429) is in force from 1 February 2016, art. 21 (version 1494946) from 12 February 2024; the previous version of art. 62 (1310286, 23 February 2017 to 5 December 2026) had the same schedule. Earlier versions were not checked. Soil Decree art. 31 (version 1329949, from 12 February 2018) starts earlier, so the date is unchanged."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000113

- inputSha256: `b3071a5e83fa2fe4ac387b0ab7c1b16ffcf215732bd34c1fc6763cde480ccf5b`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-0487c96fb04a101414e9eba5 (cited), flemish-vlarebo-2007/p-9581318fe12441d83273fc80 (cited), flemish-vlarebo-2007/p-ce427f07557b031792203344 (cited), flemish-vlarebo-2007/p-241032ecd55b56e1cd20f96f (context), flemish-vlarebo-2007/p-fb88e9b70b7dcae07a2b9cdb (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (cited), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), ovam-vlarem-i-annex1-2015-05-31/p-b07a67014297a069141cbec8 (context), ovam-vlarem-i-annex1-2015-05-31/p-59e918ff339cca14bf8ab17c (cited), ovam-vlarem-i-annex1-2015-05-31/p-47fb6ee60e565957fb295137 (cited), ovam-vlarem-i-annex1-2015-05-31/p-2bc3e3075fb363b8476392d4 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e546fcdf8658f22961f599b0 (context), ovam-vlarem-i-annex1-2015-05-31/p-fc466c94a3ce4659154659d7 (context), ovam-vlarem-i-annex1-2015-05-31/p-0f8d5ce4f6133a718f16f5dd (cited), ovam-vlarem-i-annex1-2015-05-31/p-75c6550a6055177bf94da109 (cited), ovam-vlarem-i-annex1-2015-05-31/p-0a5f62c60c4317a8cde741fc (context), flemish-vlarebo-2007/p-5f83ff6dde1a5a1aef8be61f (context), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (cited), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000113","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 29, such as metalworking linked to actual building or demolition works), rubric 29.5.2: smithies other than 29.5.1 and establishments for mechanical treatment of metals or manufacture of metal articles are category O from 5 kW up to 200 kW (wholly in an industrial area) or 100 kW (elsewhere) installed motive power, and category A above those values (also every twenty years, per art. 62)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-9581318fe12441d83273fc80","versionId":"1540451","versionStart":"2019-04-01","quote":"29.5.2. Smederijen, andere dan deze bedoeld in rubriek 29.5.1, en inrichtingen voor het mechanisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:\n1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-ce427f07557b031792203344","versionId":"1540451","versionStart":"2019-04-01","quote":"b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O\n2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nb) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A\n3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nb) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-3cd2049d10a34e66593de49b","versionId":"1540451","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3cd2049d10a34e66593de49b","versionId":"1540451","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59e918ff339cca14bf8ab17c","quote":"Uitzondering:\nHet mechanisch, thermisch of\nfysisch bewerken van metaal,\nalsook het stralen met zand of\nandere producten gekoppeld aan de\nuitvoering van eigenlijke bouw- of\nsloopwerken, is niet in deze rubriek"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"ingedeeld."},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"De in deze rubriek vermelde\ngebieden betreffen de gebieden\nzoals bepaald door de\nstedenbouwkundige voorschriften\nvan een goedgekeurd plan van\naanleg, een ruimtelijk\nuitvoeringsplan of een behoorlijk\nvergunde, niet vervallen\nverkavelingsvergunning.\nAls de bestemming is vastgelegd in\neen ruimtelijk uitvoeringsplan,\nwordt onder “industriegebied” de\ncategorie van gebiedsaanduiding\n“bedrijvigheid” verstaan, met\nuitzondering van de volgende\ngebiedsaanduidingen die onder deze\ncategorie vallen:\n- specifiek regionaal\nbedrijventerrein voor kantoren;"},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2bc3e3075fb363b8476392d4","quote":"- specifiek regionaal\nbedrijventerrein voor kleinhandel;\n- buffer voor bedrijventerreinen."},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-0f8d5ce4f6133a718f16f5dd","quote":"De inrichtingen voor het\nmechanisch behandelen van\nmetalen, vallend onder de\ntoepassing van rubriek 15.5 en\nvan rubriek 19.8, zijn niet"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-75c6550a6055177bf94da109","quote":"ingedeeld in onderhavige\nrubriek."},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"15.5.\nSTANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN\nA"},{"id":"e22","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e23","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e24","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e25","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, a smithy other than those of rubric 29.5.1 or an establishment for the mechanical treatment of metals and the manufacture of metal articles, under rubric 29.5.2.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Category O or A according to installed total motive power and location. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. The operative periodic schedules are in art. 62 (A) and art. 61 (B). Soil Decree art. 31 separately imposes a one-time orienting soil investigation keyed to these letters for land on which establishments begun before 29 October 1995 are or were operated (see timing).","evidenceIds":["e1","e2","e3","e4","e7","e14","e22"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e7"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e8"]},{"text":"Meaning of the areas in rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: the areas are those set by the zoning rules of an approved plan of construction (plan van aanleg), a spatial implementation plan (ruimtelijk uitvoeringsplan) or a duly granted subdivision permit that has not lapsed. If a spatial implementation plan sets the destination, 'industrial area' means the category 'bedrijvigheid' (business), except specific regional business parks for offices, those for retail, and buffers for business parks.","evidenceIds":["e6","e17","e18"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e10","e11"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e12","e13"]},{"text":"Exception of rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: mechanical, thermal or physical working of metal, and blasting with sand or other products, linked to the carrying out of actual building or demolition works, is not classified under rubric 29. The rubric number refers to that VLAREM I list and is only indicative (footnote 1).","evidenceIds":["e5","e6","e15","e16"]},{"text":"Remark of rubric 29.5.2 in the same list: establishments for the mechanical treatment of metals that fall under rubric 15.5 (standard garages and bodywork companies) or 19.8 (standard woodworking companies) are not classified in this rubric. A standard garage or bodywork company has its own row 15.5 (category A) in annex I, so leaving this row does not make its land free of soil duties; the consolidation shows no soil category for rubric 19.8.","evidenceIds":["e6","e19","e20","e21"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e24","e25"]}],"timing":[{"text":"Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e3"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e22","e23"]},{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e4"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e14"]}],"quantities":[{"text":"Wholly in an industrial area: 5 kW to 200 kW inclusive O; more than 200 kW A (2° a and 3° a). Wholly or partly in an area other than an industrial area: 5 kW to 100 kW inclusive O; more than 100 kW A (2° b and 3° b). Below 5 kW the row lists no category.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. Whether particular metalworking is linked to actual building or demolition works depends on the facts; the text does not say that a permanent workshop is excepted because it makes parts for building works.","The legend, footnotes and row are quoted from annex I as archived; art. 21 from version 1494946 (from 12 February 2024); arts. 61 and 62 from versions 1310285 and 1553778 where cited. Column 8 of the DABM classification list and DABM art. 5.1.1, 10° and 11° (meaning of temporary and mobile establishments) were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. For a construction company the row rarely applies to site work, since temporary and mobile establishments or activities are excluded by art. 21; it can apply to a permanent yard or workshop begun before 1 June 2015.","LR5 improvement 2026-12-25: the exceptions of rubric 29 and the meaning of the areas were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, is added, and the note on the start date is clearer."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e14"],"note":"Latest version start among the quoted passages (art. 62, version 1553778, from 6 December 2026): the day from which all quoted versions apply together, not the day the classification first applied. The quoted annex I row is archived from 1 April 2019, art. 21 (version 1494946) from 12 February 2024; the previous version of art. 62 (1310286, 23 February 2017 to 5 December 2026) had the same schedule. Earlier versions were not checked. Soil Decree art. 31 (version 1329949, from 12 February 2018) starts earlier, so the date is unchanged."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000114

- inputSha256: `108754c2d57e661abec434ef98cda5fd98493326ccc8f6356cc06f47d5d57c64`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9581318fe12441d83273fc80 (context), flemish-vlarebo-2007/p-ce427f07557b031792203344 (cited), flemish-vlarebo-2007/p-241032ecd55b56e1cd20f96f (context), flemish-vlarebo-2007/p-fb88e9b70b7dcae07a2b9cdb (context), flemish-vlarebo-2007/p-0487c96fb04a101414e9eba5 (cited), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (cited), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), ovam-vlarem-i-annex1-2015-05-31/p-b07a67014297a069141cbec8 (context), ovam-vlarem-i-annex1-2015-05-31/p-59e918ff339cca14bf8ab17c (cited), ovam-vlarem-i-annex1-2015-05-31/p-47fb6ee60e565957fb295137 (cited), ovam-vlarem-i-annex1-2015-05-31/p-2bc3e3075fb363b8476392d4 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e546fcdf8658f22961f599b0 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000114","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 29, such as metalworking linked to actual building or demolition works), rubric 29.5.3: establishments for thermal treatment of metals or metal articles are category O, A or B according to thermal power and location (industrial area: 5-200 kW O, above 200-1,000 kW A, above 1,000 kW B; elsewhere: 5-100 kW O, above 100-500 kW A, above 500 kW B)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ce427f07557b031792203344","versionId":"1540451","versionStart":"2019-04-01","quote":"29.5.3. Inrichtingen voor het thermisch behandelen van metalen of voorwerpen uit metaal met een thermisch vermogen van:\n1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O\nb) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O\n2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nb) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A\n3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B\nb) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-3cd2049d10a34e66593de49b","versionId":"1540451","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3cd2049d10a34e66593de49b","versionId":"1540451","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59e918ff339cca14bf8ab17c","quote":"Uitzondering:\nHet mechanisch, thermisch of\nfysisch bewerken van metaal,\nalsook het stralen met zand of\nandere producten gekoppeld aan de\nuitvoering van eigenlijke bouw- of\nsloopwerken, is niet in deze rubriek"},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"ingedeeld."},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"De in deze rubriek vermelde\ngebieden betreffen de gebieden\nzoals bepaald door de\nstedenbouwkundige voorschriften\nvan een goedgekeurd plan van\naanleg, een ruimtelijk\nuitvoeringsplan of een behoorlijk\nvergunde, niet vervallen\nverkavelingsvergunning.\nAls de bestemming is vastgelegd in\neen ruimtelijk uitvoeringsplan,\nwordt onder “industriegebied” de\ncategorie van gebiedsaanduiding\n“bedrijvigheid” verstaan, met\nuitzondering van de volgende\ngebiedsaanduidingen die onder deze\ncategorie vallen:\n- specifiek regionaal\nbedrijventerrein voor kantoren;"},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2bc3e3075fb363b8476392d4","quote":"- specifiek regionaal\nbedrijventerrein voor kleinhandel;\n- buffer voor bedrijventerreinen."},{"id":"e20","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e21","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e22","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e23","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment for the thermal treatment of metals or metal articles under rubric 29.5.3.","evidenceIds":["e1","e5"]},"action":{"text":"Category O, A or B according to thermal power and location. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. Category B (annex I legend): orienting investigation compulsory at transfer, closure and bankruptcy, and every ten years. The operative periodic schedules are in art. 62 (A) and art. 61 (B). Soil Decree art. 31 separately imposes a one-time orienting soil investigation keyed to these letters for land on which establishments begun before 29 October 1995 are or were operated (see timing).","evidenceIds":["e1","e2","e3","e4","e7","e15","e14","e20"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e7"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e8"]},{"text":"Meaning of the areas in rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: the areas are those set by the zoning rules of an approved plan of construction (plan van aanleg), a spatial implementation plan (ruimtelijk uitvoeringsplan) or a duly granted subdivision permit that has not lapsed. If a spatial implementation plan sets the destination, 'industrial area' means the category 'bedrijvigheid' (business), except specific regional business parks for offices, those for retail, and buffers for business parks.","evidenceIds":["e6","e18","e19"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e10","e11"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e12","e13"]},{"text":"Exception of rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: mechanical, thermal or physical working of metal, and blasting with sand or other products, linked to the carrying out of actual building or demolition works, is not classified under rubric 29. The rubric number refers to that VLAREM I list and is only indicative (footnote 1).","evidenceIds":["e5","e6","e16","e17"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e22","e23"]}],"timing":[{"text":"Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e2"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e20","e21"]},{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e3"]},{"text":"Category B (annex I legend): orienting investigation compulsory at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e4"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e15"]},{"text":"Art. 61 (version 1310285, from 23 February 2017) requires operators of category B risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2011 for exploitation begun before 29 October 1995; before 31 December 2015 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within six years if no orienting investigation was done in the preceding ten years, otherwise within ten years of commencement; then every ten years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e14"]}],"quantities":[{"text":"Wholly in an industrial area: 5 kW to 200 kW inclusive O; more than 200 kW up to 1,000 kW inclusive A; more than 1,000 kW B. Wholly or partly in another area: 5 kW to 100 kW inclusive O; more than 100 kW up to 500 kW inclusive A; more than 500 kW B. Below 5 kW the row lists no category.","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. Whether particular metalworking is linked to actual building or demolition works depends on the facts; the text does not say that a permanent workshop is excepted because it makes parts for building works.","The legend, footnotes and row are quoted from annex I as archived; art. 21 from version 1494946 (from 12 February 2024); arts. 61 and 62 from versions 1310285 and 1553778 where cited. Column 8 of the DABM classification list and DABM art. 5.1.1, 10° and 11° (meaning of temporary and mobile establishments) were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. For a construction company the row rarely applies to site work, since temporary and mobile establishments or activities are excluded by art. 21; it can apply to a permanent yard or workshop begun before 1 June 2015.","LR5 improvement 2026-12-25: the exceptions of rubric 29 and the meaning of the areas were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, is added, and the note on the start date is clearer."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e15"],"note":"Latest version start among the quoted passages (art. 62, version 1553778, from 6 December 2026): the day from which all quoted versions apply together, not the day the classification first applied. The quoted annex I row is archived from 1 April 2019, art. 21 (version 1494946) from 12 February 2024; the previous version of art. 62 (1310286, 23 February 2017 to 5 December 2026) had the same schedule. Earlier versions were not checked. Soil Decree art. 31 (version 1329949, from 12 February 2018) starts earlier, so the date is unchanged."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000115

- inputSha256: `4b0076af1e5308045def3bca163d2c2701d6c6edbdf2b7abbd6bcef6385a0df9`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9581318fe12441d83273fc80 (context), flemish-vlarebo-2007/p-ce427f07557b031792203344 (cited), flemish-vlarebo-2007/p-241032ecd55b56e1cd20f96f (context), flemish-vlarebo-2007/p-fb88e9b70b7dcae07a2b9cdb (context), flemish-vlarebo-2007/p-0487c96fb04a101414e9eba5 (cited), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (cited), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), ovam-vlarem-i-annex1-2015-05-31/p-b07a67014297a069141cbec8 (context), ovam-vlarem-i-annex1-2015-05-31/p-59e918ff339cca14bf8ab17c (cited), ovam-vlarem-i-annex1-2015-05-31/p-47fb6ee60e565957fb295137 (cited), ovam-vlarem-i-annex1-2015-05-31/p-2bc3e3075fb363b8476392d4 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e546fcdf8658f22961f599b0 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000115","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 29, such as metalworking linked to actual building or demolition works), rubric 29.5.4: establishments for physical treatment of metals or metal articles or blasting with sand or other products (not blasting a building or other fixed structure) are category O, A or B according to installed motive power and location","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ce427f07557b031792203344","versionId":"1540451","versionStart":"2019-04-01","quote":"29.5.4. Inrichtingen voor het fysisch behandelen van metalen of voorwerpen uit metaal of stralen met zand of andere producten (uitgezonderd het stralen van een gebouw of enige andere vaste constructie) met een geïnstalleerde totale drijfkracht van:\n1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O\nb) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O\n2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nb) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A\n3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B\nb) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-3cd2049d10a34e66593de49b","versionId":"1540451","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3cd2049d10a34e66593de49b","versionId":"1540451","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59e918ff339cca14bf8ab17c","quote":"Uitzondering:\nHet mechanisch, thermisch of\nfysisch bewerken van metaal,\nalsook het stralen met zand of\nandere producten gekoppeld aan de\nuitvoering van eigenlijke bouw- of\nsloopwerken, is niet in deze rubriek"},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"ingedeeld."},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"De in deze rubriek vermelde\ngebieden betreffen de gebieden\nzoals bepaald door de\nstedenbouwkundige voorschriften\nvan een goedgekeurd plan van\naanleg, een ruimtelijk\nuitvoeringsplan of een behoorlijk\nvergunde, niet vervallen\nverkavelingsvergunning.\nAls de bestemming is vastgelegd in\neen ruimtelijk uitvoeringsplan,\nwordt onder “industriegebied” de\ncategorie van gebiedsaanduiding\n“bedrijvigheid” verstaan, met\nuitzondering van de volgende\ngebiedsaanduidingen die onder deze\ncategorie vallen:\n- specifiek regionaal\nbedrijventerrein voor kantoren;"},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2bc3e3075fb363b8476392d4","quote":"- specifiek regionaal\nbedrijventerrein voor kleinhandel;\n- buffer voor bedrijventerreinen."},{"id":"e20","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e21","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e22","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e23","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment for the physical treatment of metals or metal articles or for blasting with sand or other products under rubric 29.5.4.","evidenceIds":["e1","e5"]},"action":{"text":"Category O, A or B according to installed total motive power and location. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. Category B (annex I legend): orienting investigation compulsory at transfer, closure and bankruptcy, and every ten years. The operative periodic schedules are in art. 62 (A) and art. 61 (B). Soil Decree art. 31 separately imposes a one-time orienting soil investigation keyed to these letters for land on which establishments begun before 29 October 1995 are or were operated (see timing).","evidenceIds":["e1","e2","e3","e4","e7","e15","e14","e20"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e7"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e8"]},{"text":"Meaning of the areas in rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: the areas are those set by the zoning rules of an approved plan of construction (plan van aanleg), a spatial implementation plan (ruimtelijk uitvoeringsplan) or a duly granted subdivision permit that has not lapsed. If a spatial implementation plan sets the destination, 'industrial area' means the category 'bedrijvigheid' (business), except specific regional business parks for offices, those for retail, and buffers for business parks.","evidenceIds":["e6","e18","e19"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e10","e11"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e12","e13"]},{"text":"The row excludes the blasting of a building or any other fixed structure; on-site blasting of structures by a contractor is outside this rubric.","evidenceIds":["e1"]},{"text":"Exception of rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: mechanical, thermal or physical working of metal, and blasting with sand or other products, linked to the carrying out of actual building or demolition works, is not classified under rubric 29. The rubric number refers to that VLAREM I list and is only indicative (footnote 1).","evidenceIds":["e5","e6","e16","e17"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e22","e23"]}],"timing":[{"text":"Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e2"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e20","e21"]},{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e3"]},{"text":"Category B (annex I legend): orienting investigation compulsory at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e4"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e15"]},{"text":"Art. 61 (version 1310285, from 23 February 2017) requires operators of category B risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2011 for exploitation begun before 29 October 1995; before 31 December 2015 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within six years if no orienting investigation was done in the preceding ten years, otherwise within ten years of commencement; then every ten years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e14"]}],"quantities":[{"text":"Wholly in an industrial area: 5 kW to 200 kW inclusive O; more than 200 kW up to 1,000 kW inclusive A; more than 1,000 kW B. Wholly or partly in another area: 5 kW to 100 kW inclusive O; more than 100 kW up to 500 kW inclusive A; more than 500 kW B. Below 5 kW the row lists no category.","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. Whether particular metalworking is linked to actual building or demolition works depends on the facts; the text does not say that a permanent workshop is excepted because it makes parts for building works.","The legend, footnotes and row are quoted from annex I as archived; art. 21 from version 1494946 (from 12 February 2024); arts. 61 and 62 from versions 1310285 and 1553778 where cited. Column 8 of the DABM classification list and DABM art. 5.1.1, 10° and 11° (meaning of temporary and mobile establishments) were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. For a construction company the row rarely applies to site work, since temporary and mobile establishments or activities are excluded by art. 21; it can apply to a permanent yard or workshop begun before 1 June 2015.","LR5 improvement 2026-12-25: the exceptions of rubric 29 and the meaning of the areas were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, is added, and the note on the start date is clearer."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e15"],"note":"Latest version start among the quoted passages (art. 62, version 1553778, from 6 December 2026): the day from which all quoted versions apply together, not the day the classification first applied. The quoted annex I row is archived from 1 April 2019, art. 21 (version 1494946) from 12 February 2024; the previous version of art. 62 (1310286, 23 February 2017 to 5 December 2026) had the same schedule. Earlier versions were not checked. Soil Decree art. 31 (version 1329949, from 12 February 2018) starts earlier, so the date is unchanged."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000118

- inputSha256: `919ced9080ffb03e6408d52b44c4dfa93dfb5df2be72e67f331388d7358ecf3c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9aff58caeb21fa7f9a20e3b5 (context), flemish-vlarebo-2007/p-b2f2d146a4f31e42005d325c (cited), flemish-vlarebo-2007/p-cca06ffde6e6d0102ce2e232 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), ovam-vlarem-i-annex1-2015-05-31/p-e992666088291256422b8b12 (context), ovam-vlarem-i-annex1-2015-05-31/p-059f9f2effcd2722919ab6c7 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e82e0c05326f001e3411a97b (cited), ovam-vlarem-i-annex1-2015-05-31/p-3aaeea60b7134f4d5194527e (cited), ovam-vlarem-i-annex1-2015-05-31/p-8d898ec19c817db1301d03f6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-8e6e252ec4276ef1ed400502 (context), ovam-vlarem-i-annex1-2015-05-31/p-32e8e269fcec1c46d814ef2a (cited), ovam-vlarem-i-annex1-2015-05-31/p-f8733665d77f00650eaae5ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000118","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 3, such as oil separators and grease traps), rubric 3.6.4: a treatment installation for wastewater supplied through public sewers or collectors is category O from 500 to under 100,000 inhabitant equivalents and category A at 100,000 inhabitant equivalents or more (also every twenty years, per art. 62)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"4. voor de behandeling van afvalwater aangevoerd via openbare riolen en/of collectoren met een zuiveringscapaciteit :\n3° met een capaciteit van 500 tot 100.000 inwonerequivalenten O\n4° met een capaciteit van 100.000 inwonerequivalenten of meer A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."},{"id":"e18","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e19","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-059f9f2effcd2722919ab6c7","quote":"2. De hierna vermelde inrichtingen zijn\nniet ingedeeld:\na) het lozen van huishoudelijk\nafvalwater, met inbegrip van de\neventueel bijbehorende\nafvalwaterzuiveringsinstallatie,\nvoor zover dit afvalwater"},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-059f9f2effcd2722919ab6c7","quote":"afkomstig is van\nwoongelegenheden"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-059f9f2effcd2722919ab6c7","quote":"b) het lozen van huishoudelijk\nafvalwater, ander dan afkomstig\nvan woongelegenheden, met\ninbegrip van de eventueel\nbijbehorende\nafvalwaterzuiveringsinstallatie,\nvoor zover die niet meer bedraagt"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e82e0c05326f001e3411a97b","quote":"dan 600 m³/jaar;"},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e82e0c05326f001e3411a97b","quote":"c) het beheren van\ninrichtingsmaatregelen in een\nonbevaarbare waterloop of een\nkunstmatige afvoerweg voor\nhemelwater die tot doel hebben\nhet zelfzuiverend vermogen van de\nwaterloop te verbeteren;\nd) het afscheiden van grove\nbestanddelen uit het waterig\nmedium door middel van een zeef\nof een rooster;\ne) het scheiden van bestanddelen\naanwezig in het waterig medium\nop basis van het verschil in\ndichtheid tussen de aanwezige\nvervuilde bestanddelen en het\nwaterig medium (bv. KWS-\nafscheider, vetvanger),\nuitgezonderd centrifuges;"},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-3aaeea60b7134f4d5194527e","quote":"f) een septische put behorende bij de\nlozing van huishoudelijk afvalwater"},{"id":"e26","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-8d898ec19c817db1301d03f6","quote":"4. De lozingen van afvalwater, vallend\nonder de toepassing van rubriek 15.5\nen rubriek 19.8 zijn niet ingedeeld in\nonderhavige rubriek 3"},{"id":"e27","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-32e8e269fcec1c46d814ef2a","quote":"De in de indelingslijst genoemde drempelwaarden hebben in het algemeen betrekking op de\nproductiecapaciteit of op het vermogen. Wanneer een exploitant in dezelfde inrichting of op dezelfde\nplaats verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de\nactiviteiten bij elkaar opgeteld."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, a wastewater treatment installation for wastewater supplied through public sewers and/or collectors, including discharge of the effluent and dewatering of the resulting sludge, under historical rubric 3.6.4.","evidenceIds":["e1","e4"]},"action":{"text":"Category O or A according to the listed bands. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. The operative periodic schedule for A is in art. 62. Soil Decree art. 31 separately imposes a one-time orienting soil investigation keyed to these letters for land on which establishments begun before 29 October 1995 are or were operated (see timing).","evidenceIds":["e1","e2","e3","e6","e13","e14"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e6"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e7"]},{"text":"Adding up: the introduction to the VLAREM I list of 31 May 2015 (read in the unofficial consolidation) says that, if an operator carries out several activities of the same rubric in the same establishment or at the same place, their capacities are added up. This rule stands outside the descriptions of the rubrics. Whether annex I footnote (4), which applies the explanations, remarks and exceptions in those descriptions, also covers it is UNKNOWN; separate units at one place that only together reach a threshold need a check.","evidenceIds":["e27","e5"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM. DABM art. 5.1.1 (version from 3 November 2026) limits both to establishments or activities designated by the Flemish Government; temporary ones must be used for at most one year if linked to a construction site (at most three months otherwise) and their exploitation must have no lasting effects on people and the environment.","evidenceIds":["e9","e10","e19","e18"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e11","e12"]},{"text":"The rubric number refers to the VLAREM I list as in force on 31 May 2015 and is only indicative (footnote 1). The remarks, explanations and exceptions of the corresponding rubric of that list apply correspondingly (footnote 4); they are stated in the last exception.","evidenceIds":["e4","e5"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e16","e17"]},{"text":"Remarks to rubric 3 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not classified: separating coarse parts from the water with a sieve or screen; separating parts by the difference in density between the polluted parts and the water, for example a hydrocarbon (oil) separator or grease trap, except centrifuges; the discharge of household waste water from dwellings, or of at most 600 m³ a year of other household waste water, with its treatment installation; a septic tank for household waste water; and managing measures in a non-navigable watercourse or an artificial storm-water channel that improve self-purification. Discharges of waste water that fall under rubric 15.5 (standard garages) or 19.8 (standard woodworking businesses) are not classified under rubric 3 either.","evidenceIds":["e5","e20","e21","e22","e23","e24","e25","e26"]}],"timing":[{"text":"Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e2"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e14","e15"]},{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e3"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e13"]}],"quantities":[{"text":"Treatment capacity from 500 up to 100,000 inhabitant equivalents ('500 tot 100.000'; the table writes 'tot en met' where an upper bound is included): O; 100,000 inhabitant equivalents or more: A. A capacity of exactly 100,000 inhabitant equivalents therefore falls in A. The row lists no sub-rubrics 1° and 2°: below 500 inhabitant equivalents no category is listed.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Earlier revisions called the 100,000 inhabitant-equivalent boundary an apparent overlap; on the archived text the A row ('100.000 inwonerequivalenten of meer') expressly includes 100,000, so a plant at exactly 100,000 inhabitant equivalents is category A.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Annex I row from item version 1540291 (from 4 October 2014); art. 21 from version 1494946 (from 12 February 2024); art. 62 from version 1553778 (from 6 December 2026). Column 8 of the DABM classification list and the Flemish Government designation lists of temporary and mobile establishments were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. On a construction site art. 21 excludes only establishments and activities that fit the DABM art. 5.1.1, 10° and 11° definitions: mobile or transportable ones designated by the Flemish Government, and temporary ones designated by the Flemish Government that are used for at most one year if linked to a construction site (at most three months otherwise) and whose exploitation has no lasting effects on people and the environment. The Government designation lists were not read, so whether a given site installation is excluded is unknown; a permanent establishment begun before 1 June 2015 is not excluded on that ground.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. The remarks are written for whole installations or discharges. Whether a sieve or separator that is one step of a larger treatment plant is left out of account for that plant is not decided here.","LR5 improvement 2026-12-25: the remarks to rubric 3 were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used.","LR7 improvement 2026-12-25: the rule for adding up capacities in the introduction to the VLAREM I list of 31 May 2015 is added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e13"],"note":"Latest version start among the quoted passages (art. 62, version 1553778, from 6 December 2026): the day from which all quoted versions apply together, not the day the classification first applied. The quoted annex I row (item version 1540291) is in force from 4 October 2014, art. 21 (version 1494946) from 12 February 2024; the previous version of art. 62 (1310286, 23 February 2017 to 5 December 2026) had the same schedule. Earlier versions were not checked. Soil Decree art. 31 (version 1329949, from 12 February 2018) and DABM art. 5.1.1 (version from 3 November 2026) start earlier, so the date is unchanged."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000119

- inputSha256: `f09267a230bc75a9e24c6a268fe7a3393d7c37177b3e3260750cc75841bc7cbc`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9aff58caeb21fa7f9a20e3b5 (context), flemish-vlarebo-2007/p-b2f2d146a4f31e42005d325c (cited), flemish-vlarebo-2007/p-cca06ffde6e6d0102ce2e232 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), ovam-vlarem-i-annex1-2015-05-31/p-e992666088291256422b8b12 (context), ovam-vlarem-i-annex1-2015-05-31/p-059f9f2effcd2722919ab6c7 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e82e0c05326f001e3411a97b (cited), ovam-vlarem-i-annex1-2015-05-31/p-3aaeea60b7134f4d5194527e (cited), ovam-vlarem-i-annex1-2015-05-31/p-8d898ec19c817db1301d03f6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-8e6e252ec4276ef1ed400502 (context), ovam-vlarem-i-annex1-2015-05-31/p-b43af7ceb41f2de077821aa8 (context), ovam-vlarem-i-annex1-2015-05-31/p-154ee608a5e0b82c8a53b299 (cited), ovam-vlarem-i-annex1-2015-05-31/p-56cee290d9a28027087beb00 (context), ovam-vlarem-i-annex1-2015-05-31/p-1388f909bb42780d9a21314f (context), ovam-vlarem-i-annex1-2015-05-31/p-41aa36736058a80c40139ec6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-32e8e269fcec1c46d814ef2a (cited), ovam-vlarem-i-annex1-2015-05-31/p-f8733665d77f00650eaae5ba (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000119","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 3, such as oil separators and grease traps), rubric 3.6.6: an independently operated industrial wastewater treatment installation serving activities marked 'R' in the seventh column of the list is category A at a capacity of 10,000 m3 per day or more (also every twenty years, per art. 62)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"6. onafhankelijk geëxploiteerde installaties voor de behandeling van industrieel afvalwater ten dienste van een of meer activiteiten, aangeduid met een “R” in de zevende kolom van deze lijst, met een capaciteit van 10.000 m3 per dag of meer A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e14","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-059f9f2effcd2722919ab6c7","quote":"2. De hierna vermelde inrichtingen zijn\nniet ingedeeld:\na) het lozen van huishoudelijk\nafvalwater, met inbegrip van de\neventueel bijbehorende\nafvalwaterzuiveringsinstallatie,\nvoor zover dit afvalwater"},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-059f9f2effcd2722919ab6c7","quote":"afkomstig is van\nwoongelegenheden"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-059f9f2effcd2722919ab6c7","quote":"b) het lozen van huishoudelijk\nafvalwater, ander dan afkomstig\nvan woongelegenheden, met\ninbegrip van de eventueel\nbijbehorende\nafvalwaterzuiveringsinstallatie,\nvoor zover die niet meer bedraagt"},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e82e0c05326f001e3411a97b","quote":"dan 600 m³/jaar;"},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e82e0c05326f001e3411a97b","quote":"c) het beheren van\ninrichtingsmaatregelen in een\nonbevaarbare waterloop of een\nkunstmatige afvoerweg voor\nhemelwater die tot doel hebben\nhet zelfzuiverend vermogen van de\nwaterloop te verbeteren;\nd) het afscheiden van grove\nbestanddelen uit het waterig\nmedium door middel van een zeef\nof een rooster;\ne) het scheiden van bestanddelen\naanwezig in het waterig medium\nop basis van het verschil in\ndichtheid tussen de aanwezige\nvervuilde bestanddelen en het\nwaterig medium (bv. KWS-\nafscheider, vetvanger),\nuitgezonderd centrifuges;"},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-3aaeea60b7134f4d5194527e","quote":"f) een septische put behorende bij de\nlozing van huishoudelijk afvalwater"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-8d898ec19c817db1301d03f6","quote":"4. De lozingen van afvalwater, vallend\nonder de toepassing van rubriek 15.5\nen rubriek 19.8 zijn niet ingedeeld in\nonderhavige rubriek 3"},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-154ee608a5e0b82c8a53b299","quote":"Kolom 7 \"Jaarverslag\""},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-154ee608a5e0b82c8a53b299","quote":"R = Inrichting waarvoor de exploitant op grond van de verordening nr. 166/2006 van het\nEuropees Parlement en de Raad van 18 januari 2006 jaarlijks moet rapporteren op basis van\nmetingen, berekeningen of ramingen voor de stoffen, vermeld in de verordening,\novereenkomstig de in verordening vermelde drempelwaarden."},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-41aa36736058a80c40139ec6","quote":"2.4.4. Stortplaatsen die meer dan 10 ton 1 G,O,T,X A P J,R B,S"},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"3. voor de behandeling van bedrijfsafvalwater dat al of niet één of meer van de in bijlage 2C bij titel I van het VLAREM bedoelde gevaarlijke stoffen bevat in concentraties hoger dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van titel II van het Vlarem, met uitzondering van de in rubriek 3.6.5 ingedeelde inrichtingen, met een effluent:"},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"3° van meer dan 50 m3/h B"},{"id":"e26","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e27","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-32e8e269fcec1c46d814ef2a","quote":"De in de indelingslijst genoemde drempelwaarden hebben in het algemeen betrekking op de\nproductiecapaciteit of op het vermogen. Wanneer een exploitant in dezelfde inrichting of op dezelfde\nplaats verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de\nactiviteiten bij elkaar opgeteld."},{"id":"e28","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e29","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e30","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e31","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an independently operated installation for the treatment of industrial wastewater serving one or more activities marked with an 'R' in the seventh column of the list, under historical rubric 3.6.6.","evidenceIds":["e1","e3"]},"action":{"text":"Category A according to the listed bands. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. The operative periodic schedule is in art. 62. Soil Decree art. 31 separately imposes a one-time orienting soil investigation keyed to these letters for land on which establishments begun before 29 October 1995 are or were operated (see timing).","evidenceIds":["e1","e2","e6","e13","e28"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e6"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e7"]},{"text":"The rubric applies only to an installation serving activities marked with an 'R' in the seventh column of the VLAREM I list. In the unofficial consolidation of that list as of 31 May 2015 this is column 7, 'Jaarverslag' (annual report). 'R' marks an installation whose operator must report every year under Regulation (EC) No 166/2006 for the substances and thresholds named there. The mark stands per row, for example 'J,R' at row 2.4.4 (landfills above 10 tonnes a day or 25,000 tonnes in total); each activity served has to be looked up there.","evidenceIds":["e1","e4","e21","e22","e23"]},{"text":"The same plant can also match row 3.6.3, 3°, of annex I: treatment of industrial waste water with an effluent of more than 50 m³ per hour is category B (orienting investigation also every ten years; art. 61, see lk-7016b71a-2f4a-42a2-af92-000000000117). That row excepts only installations classified in rubric 3.6.5. A capacity of 10,000 m³ per day is about 417 m³ per hour on average, so an effluent above 50 m³ per hour is likely. Annex I does not say how such an overlap is resolved; that is UNKNOWN, so category A and the twenty-year interval must not be assumed to be the only ones.","evidenceIds":["e24","e25","e26","e1"]},{"text":"Adding up: the introduction to the VLAREM I list of 31 May 2015 (read in the unofficial consolidation) says that, if an operator carries out several activities of the same rubric in the same establishment or at the same place, their capacities are added up. This rule stands outside the descriptions of the rubrics. Whether annex I footnote (4), which applies the explanations, remarks and exceptions in those descriptions, also covers it is UNKNOWN; separate units at one place that only together reach a threshold need a check.","evidenceIds":["e27","e5"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e9","e10"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e11","e12"]},{"text":"The rubric number refers to the VLAREM I list as in force on 31 May 2015 and is only indicative (footnote 1). The remarks, explanations and exceptions of the corresponding rubric of that list apply correspondingly (footnote 4); they are stated in the last exception.","evidenceIds":["e3","e5"]},{"text":"Remarks to rubric 3 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not classified: separating coarse parts from the water with a sieve or screen; separating parts by the difference in density between the polluted parts and the water, for example a hydrocarbon (oil) separator or grease trap, except centrifuges; the discharge of household waste water from dwellings, or of at most 600 m³ a year of other household waste water, with its treatment installation; a septic tank for household waste water; and managing measures in a non-navigable watercourse or an artificial storm-water channel that improve self-purification. Discharges of waste water that fall under rubric 15.5 (standard garages) or 19.8 (standard woodworking businesses) are not classified under rubric 3 either.","evidenceIds":["e5","e14","e15","e16","e17","e18","e19","e20"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e30","e31"]}],"timing":[{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. Soil Decree art. 31 adds a one-time investigation for some land (next entry).","evidenceIds":["e2"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e28","e29"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e13"]}],"quantities":[{"text":"At least 10,000 m³/day. The row lists a category only for a capacity of 10,000 m3 per day or more; a smaller capacity has no category under this rubric.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","This record does not list all rows marked 'R'; look up the activity served in the VLAREM I list of 31 May 2015.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Annex I row from item version 1540291 (from 4 October 2014); art. 21 from version 1494946 (from 12 February 2024); art. 62 from version 1553778 (from 6 December 2026). Column 8 of the DABM classification list and DABM art. 5.1.1, 10° and 11° were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. For a construction company the row rarely applies to site work, since temporary and mobile establishments or activities are excluded by art. 21; it can apply to a permanent establishment begun before 1 June 2015.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. The remarks are written for whole installations or discharges. Whether a sieve or separator that is one step of a larger treatment plant is left out of account for that plant is not decided here.","LR5 improvement 2026-12-25: the remarks to rubric 3 were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the possible overlap with row 3.6.3, 3°, the rule for adding up capacities and the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, are added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e13"],"note":"Latest version start among the quoted passages (art. 62, version 1553778, from 6 December 2026): the day from which all quoted versions apply together, not the day the classification first applied. The quoted annex I row (item version 1540291) is in force from 4 October 2014, art. 21 (version 1494946) from 12 February 2024; the previous version of art. 62 (1310286, 23 February 2017 to 5 December 2026) had the same schedule. Earlier versions were not checked. Soil Decree art. 31 (version 1329949, from 12 February 2018) starts earlier, so the date is unchanged."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000120

- inputSha256: `9d2b57e22c465c5a0ff5f4c4f3f72b80acb836e34a7e6129830d0e074f49ecb5`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-cca06ffde6e6d0102ce2e232 (context), flemish-vlarebo-2007/p-fde99cdc8520bd4f2b384fa7 (cited), flemish-vlarebo-2007/p-ee7ff1a03f81626150843c72 (cited), flemish-vlarebo-2007/p-1174c405435ddec8c976fdad (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), ovam-vlarem-i-annex1-2015-05-31/p-e950abb0d61bbd8737f16203 (context), ovam-vlarem-i-annex1-2015-05-31/p-83d7ba295384a7bd36c553a0 (cited), ovam-vlarem-i-annex1-2015-05-31/p-30d593fdc924e01c01e18579 (cited), ovam-vlarem-i-annex1-2015-05-31/p-ba8b103b76e0cedb2f98b7a1 (context), ovam-vlarem-i-annex1-2015-05-31/p-32e8e269fcec1c46d814ef2a (cited), ovam-vlarem-i-annex1-2015-05-31/p-f8733665d77f00650eaae5ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000120","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions), rubric 6.1: establishments for the mechanical treatment and processing of solid fuels are category O from 5 kW up to 200 kW (wholly in an industrial area as the VLAREM I list of 31 May 2015 defines it) or 100 kW (elsewhere) installed motive power, and category A above those values (also every twenty years, per art. 62)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fde99cdc8520bd4f2b384fa7","versionId":"1540296","versionStart":"2014-10-04","quote":"6.1. Inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:\n1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O\nb) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O\n2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nb) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A\n3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nb) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-fde99cdc8520bd4f2b384fa7","versionId":"1540296","versionStart":"2014-10-04","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-fde99cdc8520bd4f2b384fa7","versionId":"1540296","versionStart":"2014-10-04","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-ee7ff1a03f81626150843c72","versionId":"1540296","versionStart":"2014-10-04","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-ee7ff1a03f81626150843c72","versionId":"1540296","versionStart":"2014-10-04","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."},{"id":"e18","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e19","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-83d7ba295384a7bd36c553a0","quote":"De in deze rubriek vermelde gebieden"},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-30d593fdc924e01c01e18579","quote":"betreffen de gebieden zoals bepaald door\nde stedenbouwkundige voorschriften van\neen goedgekeurd plan van aanleg, een"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-30d593fdc924e01c01e18579","quote":"ruimtelijk uitvoeringsplan of een\nbehoorlijk vergunde, niet vervallen\nverkavelingsvergunning.\nAls de bestemming is vastgelegd in een\nruimtelijk uitvoeringsplan, wordt onder\n“industriegebied” de categorie van\ngebiedsaanduiding “bedrijvigheid”\nverstaan, met uitzondering van de\nvolgende gebiedsaanduidingen die onder\ndeze categorie vallen:\n- specifiek regionaal bedrijventerrein voor\nkantoren;\n- specifiek regionaal bedrijventerrein voor\nkleinhandel;\n- buffer voor bedrijventerreinen"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-32e8e269fcec1c46d814ef2a","quote":"De in de indelingslijst genoemde drempelwaarden hebben in het algemeen betrekking op de\nproductiecapaciteit of op het vermogen. Wanneer een exploitant in dezelfde inrichting of op dezelfde\nplaats verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de\nactiviteiten bij elkaar opgeteld."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment for the mechanical treatment and processing of solid fuels, under historical rubric 6.1.","evidenceIds":["e1","e4"]},"action":{"text":"Category O or A according to the listed bands. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. The operative periodic schedule for A is in art. 62. Soil Decree art. 31 separately imposes a one-time orienting soil investigation keyed to these letters for land on which establishments begun before 29 October 1995 are or were operated (see timing).","evidenceIds":["e1","e2","e3","e6","e13","e14"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e6"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e7"]},{"text":"Areas, remark of rubric 6.1 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: the areas are those set by the planning rules of an approved plan (plan van aanleg), a regional zoning plan (ruimtelijk uitvoeringsplan) or a properly granted, unexpired allotment permit. If a ruimtelijk uitvoeringsplan sets the use, \"industrial area\" means its category \"bedrijvigheid\" (business activity), except the designations specific regional business park for offices, specific regional business park for retail, and buffer for business parks. Such an area counts as an area other than industrial area.","evidenceIds":["e5","e20","e21","e22"]},{"text":"Adding up: the introduction to the VLAREM I list of 31 May 2015 (read in the unofficial consolidation) says that, if an operator carries out several activities of the same rubric in the same establishment or at the same place, their capacities are added up. This rule stands outside the descriptions of the rubrics. Whether annex I footnote (4), which applies the explanations, remarks and exceptions in those descriptions, also covers it is UNKNOWN; separate units at one place that only together reach a threshold need a check.","evidenceIds":["e23","e5"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM. DABM art. 5.1.1 (version from 3 November 2026) limits both to establishments or activities designated by the Flemish Government; temporary ones must be used for at most one year if linked to a construction site (at most three months otherwise) and their exploitation must have no lasting effects on people and the environment.","evidenceIds":["e9","e10","e19","e18"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e11","e12"]},{"text":"The rubric number refers to the VLAREM I list as in force on 31 May 2015 and is only indicative (footnote 1). The remarks, explanations and exceptions of the corresponding rubric of that list apply correspondingly (footnote 4). Rubric 6.1 has no exception there; its remark on the areas is stated in the conditions.","evidenceIds":["e4","e5"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e16","e17"]}],"timing":[{"text":"Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e2"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e14","e15"]},{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e3"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e13"]}],"quantities":[{"text":"Entirely industrial: 5–200 kW O; >200 kW A. Wholly or partly nonindustrial: 5–100 kW O; >100 kW A. Below 5 kW installed total motive power the row lists no category.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Annex I row from item version 1540296 (from 4 October 2014); art. 21 from version 1494946 (from 12 February 2024); art. 62 from version 1553778 (from 6 December 2026). Column 8 of the DABM classification list and the Flemish Government designation lists of temporary and mobile establishments were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. On a construction site art. 21 excludes only establishments and activities that fit the DABM art. 5.1.1, 10° and 11° definitions: mobile or transportable ones designated by the Flemish Government, and temporary ones designated by the Flemish Government that are used for at most one year if linked to a construction site (at most three months otherwise) and whose exploitation has no lasting effects on people and the environment. The Government designation lists were not read, so whether a given site installation is excluded is unknown; a permanent establishment begun before 1 June 2015 is not excluded on that ground.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived.","LR5 improvement 2026-12-25: the definition of the areas was added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used.","LR7 improvement 2026-12-25: the rule for adding up capacities in the introduction to the VLAREM I list of 31 May 2015 is added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e13"],"note":"Latest version start among the quoted passages (art. 62, version 1553778, from 6 December 2026): the day from which all quoted versions apply together, not the day the classification first applied. The quoted annex I row (item version 1540296) is in force from 4 October 2014, art. 21 (version 1494946) from 12 February 2024; the previous version of art. 62 (1310286, 23 February 2017 to 5 December 2026) had the same schedule. Earlier versions were not checked. Soil Decree art. 31 (version 1329949, from 12 February 2018) and DABM art. 5.1.1 (version from 3 November 2026) start earlier, so the date is unchanged."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-dd477420-44e1-4085-8ac1-1c6a67433987

- inputSha256: `f55d88afd3b1cedbd8c78b23600e284b857c0d8ed545c86c2a4981186e3a0bd8`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e6ba0f57b52d11631920c9c5 (context), flemish-vlarebo-2007/p-3bee78df6ed9bf8b52ad72cb (cited), flemish-vlarebo-2007/p-987cf6eaa684f45738283d65 (context), flemish-vlarebo-2007/p-3b651ae05f059a743c466d68 (context), flemish-vlarebo-2007/p-65e8bf9e35721e3e66d14632 (cited), flemish-vlarebo-2007/p-101096c59b3923db0f05d1e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd477420-44e1-4085-8ac1-1c6a67433987","kind":"exception","title":"VLAREBO art. 147, first paragraph: the acquirer, a person with a valid title to have the transfer carried out, or a third party may take over performance of the Soil Decree duties (arts. 102 to 112) that must be met before risk land is transferred","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"De verplichtingen die krachtens artikel 102 tot en met 112 van het Bodemdecreet moeten worden vervuld voordat tot overdracht van een risicogrond kan worden overgegaan, kunnen worden overgenomen door de volgende personen :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"1° de verwerver. In dat geval meldt de verwerver, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"2° een persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"Die persoon meldt aan de OVAM dat hij gebruik wenst te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"Hij voegt bij die melding een afschrift van die rechtsgeldige titel;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"3° een derde. In dat geval melden de derde, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-65e8bf9e35721e3e66d14632","versionId":"1106205","versionStart":"2008-06-01","quote":"In geval van openbare verkoop van een risicogrond waarbij de verwerver met toepassing van artikel 147 de uitvoering van de verplichtingen overneemt, kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-65e8bf9e35721e3e66d14632","versionId":"1106205","versionStart":"2008-06-01","quote":"heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld."}],"actor":{"text":"One of three persons: the acquirer; a person who holds a legally valid title to have the transfer carried out; or a third party.","evidenceIds":["e1","e2","e3","e6"]},"action":{"text":"May take over the performance of the duties under arts. 102 to 112 of the Soil Decree that must be fulfilled before risk land can be transferred.","evidenceIds":["e1"]},"conditions":[{"text":"Acquirer: the acquirer and the transferor or, where applicable, the mandatary notify that they wish to use this possibility by mutual consent.","evidenceIds":["e2"]},{"text":"Person with a valid title: this person notifies OVAM that they wish to use the possibility and attaches a copy of the title. The text asks for no mutual consent here.","evidenceIds":["e3","e4","e5"]},{"text":"Third party: the third party and the transferor or, where applicable, the mandatary notify that they wish to use this possibility by mutual consent.","evidenceIds":["e6"]}],"exceptions":[{"text":"Public sale where the acquirer takes over the duties (art. 148): the transfer may take place before the acquirer has fulfilled certain of them, if the conditions of sale contain, as a resolutory condition, that the sale is dissolved when they are not fulfilled within 45 days after the date of the transfer.","evidenceIds":["e7","e8"]}],"limitations":["Archived Codex Vlaanderen text of VLAREBO, art. 147 in the version that Codex starts on 1 April 2019. The amending decree, the Gazette text and any later change were not read; the start date rests on the Codex version.","The Soil Decree itself is only referred to: the pre-transfer duties of arts. 102 to 112, the exemptions and the co-ownership rules are not restated, and which of them apply to a plot depends on its facts. Excavating or building on a site does not by itself trigger this transfer rule.","For the acquirer and the third party the text says that the parties 'notify' but does not name OVAM as addressee in that sentence; only the second route names OVAM. Art. 148 is given in outline: the duties it covers are those of art. 104, § 2, 2° and 3°, and art. 109, § 2, 2° and 3°, of the Soil Decree, and it applies likewise to art. 115, § 4.","Financial security in the accelerated transfer procedure is a separate rule: lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a.","LR7-D correction 2026-12-23: split from lk-17915250-6cd2-41f4-b088-a46d43abdce1. Taking over the performance of the pre-transfer duties (art. 147, first paragraph).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of VLAREBO art. 147. An earlier wording may have applied before this date. Art. 148, quoted for the public sale, is archived from 1 June 2008."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-17915250-6cd2-41f4-b088-a46d43abdce1","evidenceIds":["e1"],"note":"Taking over the performance of the pre-transfer duties (art. 147, first paragraph)."}]}
```

## lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a

- inputSha256: `0e6d65a2f9c9577347e2b22831077769312c8108c2dfc194ccd7a59b68ab8c24`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e6ba0f57b52d11631920c9c5 (context), flemish-vlarebo-2007/p-3bee78df6ed9bf8b52ad72cb (cited), flemish-vlarebo-2007/p-987cf6eaa684f45738283d65 (context), flemish-soil-decree-2006/p-935153af3461d9e9d7bda7d5 (context), flemish-soil-decree-2006/p-d76d07c7466737d8f38e671d (cited), flemish-soil-decree-2006/p-4354cc07d9f506ab2132af49 (context), flemish-soil-decree-2006/p-a7875f9fbc44ea3c2faffa0c (context), flemish-soil-decree-2006/p-6bddb95a6315a00554fe5ad1 (cited), flemish-soil-decree-2006/p-9c5841468eeecdca3adcfbcc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a","kind":"exception","title":"VLAREBO art. 147, second paragraph: in the accelerated transfer procedure of Soil Decree art. 115, the transferor or a third party may provide the financial security that otherwise falls on the acquirer","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"De financiële zekerheid in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115, § 4, 2°, van het Bodemdecreet, kan worden gesteld door de overdrager of een derde."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"In dat geval melden de verwerver en de overdrager of de derde dat ze met onderlinge toestemming gebruik wensen te maken van die mogelijkheid."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-d76d07c7466737d8f38e671d","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"kan de overdracht niet plaatsvinden vooraleer de verwerver :"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-d76d07c7466737d8f38e671d","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"2° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van zijn verplichtingen overeenkomstig 1°."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-6bddb95a6315a00554fe5ad1","versionId":"1429129","versionStart":"3000-01-01","quote":"2° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van zijn verplichtingen overeenkomstig 1°."}],"actor":{"text":"The transferor of the risk land, or a third party.","evidenceIds":["e1"]},"action":{"text":"May provide the financial security of art. 115, § 4, 2°, of the Soil Decree in the accelerated transfer procedure.","evidenceIds":["e1"]},"conditions":[{"text":"The acquirer together with the transferor or the third party (whoever provides the security) notifies that they wish to use this possibility by mutual consent.","evidenceIds":["e2"]},{"text":"The rule concerns the security that art. 115, § 4, asks of the acquirer before the transfer can take place, where that paragraph applies to the plot.","evidenceIds":["e3","e4"]}],"limitations":["Archived Codex Vlaanderen text of VLAREBO, art. 147 in the version that Codex starts on 1 April 2019. The amending decree, the Gazette text and any later change were not read; the dates rest on the Codex versions.","Only the provision of the security can shift under this sentence. The text does not say that the acquirer's own undertaking towards OVAM under art. 115, § 4, 1°, shifts with it.","Art. 115 of the Soil Decree is quoted from the version that Codex starts on 22 June 2024. Codex shows a future version without a known start date; its § 4 has the same words; the rest was not compared. When the accelerated procedure is open and how the security is set are not covered.","Taking over the pre-transfer duties themselves is a separate rule: lk-dd477420-44e1-4085-8ac1-1c6a67433987.","LR7-D correction 2026-12-23: split from lk-17915250-6cd2-41f4-b088-a46d43abdce1. Who may provide the financial security in the accelerated transfer procedure (art. 147, second paragraph).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e3","e4","e1","e2"],"note":"Latest start among the quoted parts: art. 115 of the Soil Decree, which holds the security duty, is archived in the version from 22 June 2024. VLAREBO art. 147, second paragraph, is archived from 1 April 2019, so the option probably applied before, with an earlier version of art. 115."},"applicationUntil":{"status":"OPEN_ENDED","evidenceIds":["e5"],"note":"The archived version of VLAREBO art. 147 shows no end date. An adopted successor of art. 115 of the Soil Decree waits for a start date still to be set by the Flemish Government; its § 4 has the same words. Later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-17915250-6cd2-41f4-b088-a46d43abdce1","evidenceIds":["e1"],"note":"Who may provide the financial security in the accelerated transfer procedure (art. 147, second paragraph)."}]}
```

## lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d

- inputSha256: `17ff396c835f182d15573f15eef463d7720863950e71762e2a5a2f5de4226dd1`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-4904b2337effea02cafe27ec (context), flemish-vlarebo-2007/p-db81d485ae02e4900589b970 (cited), flemish-vlarebo-2007/p-a8969f1c5ffec58f557c8391 (context), flemish-soil-decree-2006/p-f247e1779c97bf6574f7acfd (context), flemish-soil-decree-2006/p-e275cfbb905878e7f39d649c (cited), flemish-soil-decree-2006/p-b6901bd5a748ba38dd8bdf1d (context), flemish-vlarebo-2007/p-5da8412794125b5c6e9a2544 (context), flemish-vlarebo-2007/p-86a906bcc3f21110dbc27e79 (cited), flemish-vlarebo-2007/p-de52515231a2a62347fb428d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d","kind":"obligation","title":"VLAREBO art. 48 (soil remediation): the evaluation of the best available techniques that do not entail excessive cost must take into account local and regional or global environmental criteria, technical and social criteria, and the cost of the remediation; the selection does not depend on the financial means of the person who must remediate (Soil Decree art. 10, § 6)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"Bij de evaluatie van de beste beschikbare technieken die geen overmatige kosten met zich meebrengen, moet rekening worden gehouden met al de volgende elementen :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"1° de verschillende lokaal-milieuhygiënische criteria van de beschouwde technieken, zoals :"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"a) de mate waarin de decretale doelstellingen behaald worden;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"b) de totale vuilvrachtvermindering;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"c) de rechtstreekse emissie naar andere milieucompartimenten;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"d) de tijd die nodig is om de bodem te saneren, rekening houdend met eventueel geldende beleidsdoelstellingen;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"2° de verschillende regionaal/globaal-milieuhygiënische criteria van de beschouwde technieken, zoals :"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"a) het verbruik van grondstoffen en gerecycleerde materialen;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"b) de productie van niet-herbruikbaar afval tijdens de sanering;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"3° de verschillende technische en maatschappelijke criteria van de beschouwde technieken, zoals :"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"a) de mogelijke hinder voor de omgeving tijdens de sanering;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"b) de eventuele beperkingen op het gebruik van de grond na de bodemsanering;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"c) de mate waarin bij de uitvoering onbedoelde schade kan worden vermeden;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"d) de noodzakelijke maatregelen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"4° de kosten van de uitvoering van de bodemsanering en de eventuele bijkomende kosten die gekoppeld zijn aan de restverontreiniging."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-e275cfbb905878e7f39d649c","versionId":"1478420","versionStart":"2024-04-15","quote":"§ 6. De selectie van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, gebeurt onafhankelijk van de financiële draagkracht van de saneringsplichtige. De Vlaamse Regering kan bepalen met welke elementen in concreto rekening moet worden gehouden bij de evaluatie van de beste beschikbare technieken die geen overmatige kosten met zich meebrengen."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-86a906bcc3f21110dbc27e79","versionId":"1106106","versionStart":"2008-06-01","quote":"De nadere regels voor de afweging van de verschillende technieken worden bepaald in de standaardprocedure, vermeld in artikel 47, § 2, van het Bodemdecreet."}],"actor":{"text":"Person evaluating best available techniques without excessive cost","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},"action":{"text":"Take all four groups of elements into account: (1) local environmental criteria, such as how far the aims of the decree are met, the total reduction of the pollution load, direct emissions to other environmental compartments and the time needed; (2) regional or global environmental criteria, such as the use of raw and recycled materials and the production of waste that cannot be reused; (3) technical and social criteria, such as nuisance during the works, later limits on the use of the land, avoidable damage, and environmental and occupational safety; (4) the cost of carrying out the remediation and any extra cost linked to the residual pollution.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},"conditions":[{"text":"The techniques are selected regardless of the financial means of the person who must remediate (Soil Decree art. 10, § 6).","evidenceIds":["e16"]},{"text":"Further rules for weighing the techniques are in the standard procedure of Soil Decree art. 47, § 2 (VLAREBO art. 49).","evidenceIds":["e17"]}],"limitations":["Read in the archived Codex Vlaanderen text of VLAREBO (art. 48, version 1356476) and of the Soil Decree. The Belgian Official Gazette text and the standard procedure of art. 47, § 2, of the Soil Decree were not read. The site facts must be checked before use. Empty arrays do not establish that no other conditions or exceptions exist.","No executable rule, eligibility determination or government submission.","No automatic BAT ranking or remediation design; the full criteria require specialist evaluation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-15","evidenceIds":["e16","e1"],"note":"Later than strictly necessary: start of the archived version of art. 10 of the Soil Decree, whose § 6 is the basis of the rule and is stated in the record. VLAREBO art. 48 is older. The archive shows 1 April 2018 as its start, which looks like a publisher error: in the Codex Vlaanderen open data, read on 24 December 2026 and not archived, the Flemish government decree of 21 September 2018 replaced art. 48 from 1 April 2019. Both dates are before the date used here."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex versions show no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-2a96ffdefbe9e7699cec3bda (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098)

```text
b) 1.000 ton tot en met 25.000 ton mest B
c) meer dan 25.000 ton mest B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-b64933fbc3944967935420ba (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 30. MINERALE INDUSTRIE (niet-metaalachtige producten, bouwmaterialen en soortgelijke materialen) zie ook rubriek 20.3
30.2. De productie van:
1° voorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :
b) meer dan 10 kW tot en met 200 kW O
c) meer dan 200 kW O
2° cementklinkers in draaiovens met een productiecapaciteit van meer dan 500 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag O
3° kalk of het calcineren van dolomiet of magnesiet, in draaiovens met een productiecapaciteit van meer dan 50 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag O
4° magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag O
30.4. Asfaltbetoncentrales A
30.5. Inrichtingen voor het verwerken van vrij asbest B
30.6. Inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:
2. meer dan 10 kW tot en met 200 kW A
3. meer dan 200 kW B
30.9. Steenbakkerijen O
Toelichting
```

### flemish-vlarebo-2007 p-88fa5f212359d51c074da825 (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-4c26cbbf4b8071721c8ef43e (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
c)
meer dan 5.000 l
B
29.5.8.
Inrichting voor het uitstampen van metalen door middel van springstoffen
O
29.5.9.
Installaties voor de verwerking van ferrometalen door:
-
warmwalsen;
-
koudwalsen van vlakke platen;
-
smeden met hamers;
-
het aanbrengen van deklagen van gesmolten metaal;
met een productiecapaciteit van 100.000 ton per jaar of meer.
B
```

### flemish-vlarebo-2007 p-e4eade3c2e83b957d11b808d (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
29.5.10.
Thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
2°
Overige:
a)
tot en met 0,2 MW, waarbij wel een of meer van de in 29.5.10.2.1° vermelde verwijderingsactiviteiten plaatsvinden;
O
b)
meer dan 0,2 MW.
A
Rubriek30. MINERALE INDUSTRIE (niet-metaalachtige producten, bouwmaterialen en soortgelijke materialen) zie ook rubriek 20.3
30.2.
De productie van:
1°
voorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :
b)
meer dan 10 kW tot en met 200 kW
O
c)
meer dan 200 kW
```

### flemish-vlarebo-2007 p-0b564fa0820959decd886341 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-0b0de976-a97c-404c-9778-39bce6ef86a8)

```text
O
2°
cementklinkers in draaiovens met een productiecapaciteit van meer dan 500 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag
O
3°
kalk of het calcineren van dolomiet of magnesiet, in draaiovens met een productiecapaciteit van meer dan 50 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag
O
4°
magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag
O
30.4.
Asfaltbetoncentrales
A
30.5.
Inrichtingen voor het verwerken van vrij asbest
B
30.6.
Inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:
2.
meer dan 10 kW tot en met 200 kW
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99)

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

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99)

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

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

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

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-93fe33b2-6e29-4891-b425-b574fc979746)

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

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
Bijlage II
```

### ovam-vlarem-i-annex1-2015-05-31 p-e9689ade6fbdb50c271a76f0 (context by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
volledig is gelegen in
een industriegebied
2) meer dan 500 kW, 1 M A P J
wanneer de inrichting
volledig of gedeeltelijk
is gelegen in een gebied
ander dan
industriegebied
2° met een productiecapaciteit 1 M A P J
van 30.000 ton per jaar of
meer.
Er is overlapping mogelijk met
1°.
3° Fabricage van 1 Yk J
isolatiemateriaal uit minerale
wol met gebruikmaking van
glas, steen of slakken met een
smeltcapaciteit van meer dan
20 ton per dag
20.3.4. De fabricage van glas:
```

### ovam-vlarem-i-annex1-2015-05-31 p-bba984d2be7ccb2fad035c53 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
1° de fabricage van glas, met
inbegrip van installaties voor
de fabricage van glasvezels,
met een smeltcapaciteit per
dag van:
a) 4 ton tot en met 20 ton 2 O
b) meer dan 20 ton 1 M,X,Yk A P J,R A,S
2° installaties voor het 1 M A P J A
vervaardigen en behandelen
van glas (met inbegrip van
glasvezels) met een
productie-capaciteit van
30.000 ton per jaar of meer.
(Er is overlapping mogelijk
met punt 1°.)
20.3.5. Het fabriceren van keramische
producten door middel van
verhitting, met name dakpannen,
bakstenen, vuurvaste stenen,
tegels, aardewerk of porselein
```

### ovam-vlarem-i-annex1-2015-05-31 p-d0fa88cd861f65376c91fb36 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
met:
De in deze rubriek vermelde
gebieden betreffen de gebieden
zoals bepaald door de
stedenbouwkundige voorschriften
van een goedgekeurd plan van
aanleg, een ruimtelijk
uitvoeringsplan of een behoorlijk
vergunde, niet vervallen
verkavelingsvergunning.
Als de bestemming is vastgelegd
in een ruimtelijk uitvoeringsplan,
wordt onder "industriegebied" de
categorie van gebiedsaanduiding
"bedrijvigheid" verstaan, met
uitzondering van de volgende
gebiedsaanduidingen die onder
deze categorie vallen:
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 95/199
```

### ovam-vlarem-i-annex1-2015-05-31 p-11cf741f7d471d17edcb97a3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
1° specifiek regionaal
bedrijventerrein voor kantoren
2° specifiek regionaal
bedrijventerrein voor
kleinhandel
3° buffer voor bedrijventerreinen
a) een totaal geïnstalleerde
drijfkracht van:
1° a) 5 kW tot en met 200 3 [...]
kW als de inrichting
volledig in een
industriegebied ligt
b) 5 kW tot en met 100 3 [...]
kW als de inrichting
volledig of gedeeltelijk
in een ander gebied dan
een industriegebied ligt
2° a) meer dan 200 kW tot 2 A A
en met 1.000 kW als de
inrichting volledig in
```

### ovam-vlarem-i-annex1-2015-05-31 p-2510ef56fbb5f0e7413d5038 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
een industriegebied ligt
b) meer dan 100 kW tot 2 A A
en met 500 kW als de
inrichting volledig of
gedeeltelijk in een
ander gebied dan een
industriegebied ligt
3° a) meer dan 1.000 kW als 1 N,M A P J A
de inrichting volledig in
een industriegebied ligt
b) meer dan 500 kW als 1 N,M A P J A
de inrichting volledig of
gedeeltelijk in een
ander gebied dan een
industriegebied ligt
b) een productiecapaciteit in 1 M,X,Yk A P J,R A,S
gewicht van meer dan 75 ton
per dag
c) een ovencapaciteit van meer 1 M,X A P J,R A,S
dan 4 m3 en met een
```

### ovam-vlarem-i-annex1-2015-05-31 p-7d7f5f77d3bf5b5c91dd2382 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
plaatsingsdichtheid per oven
van meer dan 300 kg/m 3
20.3.6. Het smelten van minerale stoffen,
met inbegrip van installaties voor
de fabricage van mineraalvezels
met een smeltcapaciteit per dag
van :
1° 10 ton tot en met 20 ton 2
2° meer dan 20 ton 1 M,X A P J,R
20.3.7. De fabricage van koolstof (harde 1 X B E J,R
gebrande steenkool) of
elektrografiet door verbranding of
grafitisering
20.3.8. Het drogen of calcineren van gips 1 Yk A J A
of het produceren van gipsplaten
en andere gipsproducten waarbij
verbrandingseenheden met een
totaal nominaal thermisch
ingangsvermogen van meer dan
20 MW worden gebruikt
```

### ovam-vlarem-i-annex1-2015-05-31 p-797c8e3014281e32db41252c (context by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
Rubriek 20.4. Chemische industrie (zie ook rubriek 7)
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 96/199
kingen nator verslag
20.4. Chemische industrie (zie ook rubriek 7)
20.4.1. Chemische inrichtingen voor de
productie van alkenen,
alkeenderivaten, monomeren en
polymeren, niet begrepen in
rubriek 7.3):
1° met een productiecapaciteit 2 A
van minder dan 10 ton per
jaar
2° met een productiecapaciteit 1 G,M A P J B
van 10 ton per jaar of meer
20.4.2. Chemische inrichtingen voor de
fabricage van organische
tussenproducten, niet begrepen
in rubriek 7:
```

### ovam-vlarem-i-annex1-2015-05-31 p-5885a61a48e39acd4ae331e0 (context by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
30.1. Inrichtingen voor het mechanisch
behandelen van minerale
producten met een geïnstalleerde
totale drijfkracht van:
(Vallen niet onder onderhavige
rubriek:
- beperkte mechanische
activiteiten, zoals het sorteren
en/of zeven van uitgegraven
bodem begrepen in rubrieken 60
en 61;
- inrichtingen voor het
mechanisch behandelen van
inerte afvalstoffen die bij de
uitvoering van wegenis- en/of
sloopwerken ontstaan, vallen niet
onder onderhavige rubriek; zie
hieromtrent rubrieken 2.2.2, a)
en b))
1° 5 kW tot en met 10 kW 3
```

### ovam-vlarem-i-annex1-2015-05-31 p-4cbfe60a295610a28dcbfec5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098)

```text
2° meer dan 10 kW tot en met 2 A,T N
200 kW
3° meer dan 200 kW 1 T N
Rubriek 30.2. Productie
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
30.2. De productie van:
1° voorwerpen uit klei, gips, asse,
enz. of ceramiek, gebakken
aarde, beton en andere
dergelijke materialen, met
uitzondering van deze bedoeld
in rubriek 20.3.5, 30.2.2° en
30.9, met een totaal
geïnstalleerde drijfkracht van :
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 122/199
a) 5 kW tot en met 10 kW 3 [...]
b) meer dan 10 kW tot en 2 A O
met 200 kW
```

### ovam-vlarem-i-annex1-2015-05-31 p-be255456f6295b7ea5c6376a (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098)

```text
c) meer dan 200 kW 1 B O
2° cementklinkers in draaiovens 1 X,Yk B J,R O,S
met een productiecapaciteit
van meer dan 500 ton per dag
of in andere ovens met een
productiecapaciteit van meer
dan 50 ton per dag
3° kalk of het calcineren van 1 X,Yk B J,R O,S
dolomiet of magnesiet, in
draaiovens met een
productiecapaciteit van meer
dan 50 ton per dag of in andere
ovens met een
productiecapaciteit van meer
dan 50 ton per dag
4° magnesiumoxide in ovens met 1 X B J O,S
een productiecapaciteit van
meer dan 50 ton per dag
Rubriek 30.3. Mortel- en betonmortelcentrales
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
```

### ovam-vlarem-i-annex1-2015-05-31 p-93d1a68df03e0306c6f23ba9 (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098)

```text
thermisch vermogen van:
1° tot en met 0,2 MW 3
(vermogen zonder
naverbrander of ontstoffing),
waarbij:
- geen verwijdering van
halogeenhoudende stoffen,
zoals vinyl, chloropreen,
pvc, PVDC, gechloreerde
polymeren, teflon, PVDF
gebeurt, en;
- geen rubbers of
viscosehoudende producten
verwijderd worden;
- geen asbestcontaminanten
verwijderd worden;
2° Overige:
a) tot en met 0,2 MW, 2 A O
waarbij wel een of meer
van de hierboven
```

### ovam-vlarem-i-annex1-2015-05-31 p-63ca356359262872fe45ece6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098)

```text
vermelde
verwijderingsactiviteiten
plaatsvinden;
b) meer dan 0,2 MW. 1 M B P J A
Rubriek 30. MINERALE INDUSTRIE (niet-metaalachtige producten, bouwmaterialen en soortgelijke
materialen) zie ook rubriek 20.3
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
30. Minerale industrie (niet-
metaalachtige producten,
bouwmaterialen en soortgelijke
materialen)
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 121/199
zie ook rubriek 20.3
De in deze rubriek vermelde
gebieden betreffen de gebieden
zoals bepaald door de
stedenbouwkundige voorschriften
van een goedgekeurd plan van
```

### ovam-vlarem-i-annex1-2015-05-31 p-7b4c67975fe0f4e51a8c794f (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098)

```text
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
- specifiek regionaal
bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Rubriek 30.1. Mechanisch behandelen van minerale producten
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
```

### ovam-vlarem-i-annex1-2015-05-31 p-d5f318fc106d515db96d1d75 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098)

```text
kingen nator verslag
30.3. Mortel en betonmortelcentrales
met een geïnstalleerde totale
drijfkracht van:
a) 5 kW tot en met 10 kW 3
b) meer dan 10 kW tot en met 2 A,T N
200 kW
c) meer dan 200 kW 1 T N
Rubriek 30.4. Asfaltbetoncentrales
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
30.4. Asfaltbetoncentrales 1 M,T B E J A
(Koud-asfaltproductie valt onder
rubriek 30.1.)
Rubriek 30.5. Verwerken van vrij asbest
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
30.5. Inrichtingen voor het verwerken 1 G,M A P J B
van vrij asbest
Rubriek 30.6. Mechanisch bewerken van voorwerpen die asbest bevatten
```

### ovam-vlarem-i-annex1-2015-05-31 p-353c54e6c19fefcf656c2cb7 (context by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
30.6. Inrichtingen voor het mechanisch
bewerken van voorwerpen die
asbest bevatten met een totale
drijfkracht van:
1. 5 kW tot en met 10 kW 3
2. meer dan 10 kW tot en met 2 G A
200 kW
3. meer dan 200 kW 1 G,M B P J B
Rubriek 30.7. Bewerken van marmer, natuur- of kunststeen
Rubriek Omschrijving en Klasse Bemer- Coördi- Audit jaar- Vlarebo
Subrubrieken kingen nator verslag
30.7. Inrichtingen voor het
bewerken van marmer,
natuur- of kunststeen
met een geïnstalleerde
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 123/199
totale drijfkracht van:
```

### flemish-vlarebo-2007 p-2427ff72d41cb373a2815a98 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
2°
installaties voor het vervaardigen en behandelen van glas (met inbegrip van glasvezels) met een productie-capaciteit van 30.000 ton per jaar of meer.
A
20.3.5.
Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:
a)
een totaal geïnstalleerde drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt
A
b)
meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
A
3°
a)
meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt
A
b)
meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
```

### flemish-vlarebo-2007 p-49187057208961b4566085e9 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
A
b)
een productiecapaciteit in gewicht van meer dan 75 ton per dag
A
c)
een ovencapaciteit van meer dan 4 m3 en met een plaatsingsdichtheid per oven van meer dan 300 kg/m3
A
20.3.8.
Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt
A
20.4.
Chemische industrie (zie ook rubriek 7)
20.4.1.
Chemische inrichtingen voor de productie van alkenen, alkeenderivaten, monomeren en polymeren, niet begrepen in rubriek 7.3):
1°
met een productiecapaciteit van minder dan 10 ton per jaar
A,I
2°
met een productiecapaciteit van 10 ton per jaar of meer
B,I
```

### flemish-vlarebo-2007 p-8d5f231af0e1173990f091ea (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
20.4.2.
Chemische inrichtingen voor de fabricage van organische tussenproducten, niet begrepen in rubriek 7:
1°
met een productiecapaciteit van minder dan 10 ton per jaar
B,I
2°
met een productiecapaciteit van 10 ton per jaar of meer
B,I
20.4.3.
Inrichtingen voor de fabricage van anorganische chemische basisproducten, niet begrepen in rubriek 7:
1°
met een productiecapaciteit van minder dan 10 ton per jaar
B,I
2°
met een productiecapaciteit van 10 ton per jaar of meer
B,I
20.5.
Diverse industrieën: Inrichtingen voor de chemische fabricage van papierpap met een productiecapaciteit van:
1°
1.000 ton tot en met 25.000 ton per jaar
```

### flemish-soil-decree-2006 p-d6f426300e5d99da503f20f1 (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
...
```

### flemish-soil-decree-2006 p-5ec9643f4e6c5838931d3e99 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:
1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;
2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.
De bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM.
```

### flemish-soil-decree-2006 p-ebd4450c8c76bf131a38bf47 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:
1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;
2° voor de risicogronden, vermeld in paragraaf 1, 2° :
a) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;
b) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;
c) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027.
```

### flemish-soil-decree-2006 p-bb2dea57996875406ae9a152 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:
1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;
2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;
3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;
4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°.
De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren. De OVAM onderzoekt het gemotiveerd standpunt van de ontvankelijke aanvraag en oordeelt of de eigenaar voldoet aan de vrijstellingsvoorwaarden. De OVAM stelt de eigenaar in kennis van haar beslissing binnen een termijn van negentig dagen na ontvangst van de aanvraag.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9b269763a12d276b4dec9e91 (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
§ 4. Als de eigenaar van de risicogrond vrijstelling van de bodemonderzoeksplicht heeft verkregen, gaat die vrijstelling op het moment van de overdracht van de grond van rechtswege over op de verwerver als die de risico-inrichtingen niet zelf heeft geëxploiteerd op de grond.
```

### flemish-vlarebo-2007 p-e6a6b51961651870335f8bc3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000098, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-0b0de976-a97c-404c-9778-39bce6ef86a8)

```text
A
3.
meer dan 200 kW
B
30.9.
Steenbakkerijen
O
Rubriek 32. ONTSPANNINGSINRICHTINGEN EN SCHIETSTANDEN
32.7.
Schietstanden
2°
voor kleiduifschieten met vuurwapens
O
3°
voor vuurwapens, uitgezonderd paintball shooting en kleiduifschieten
O
Rubriek33. PAPIER (papierdeeg, papier, karton en soortgelijke materialen)
33.1.
De fabricage, in industriële installaties, van papierpulp uit hout of uit andere vezelstoffen
O
```

### flemish-vlarebo-2007 p-9c74c985c71f1b74d2a1adf7 (context by lk-7016b71a-2f4a-42a2-af92-000000000104)

```text
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-3a3cdf867b23d11a83f77919 (cited by lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### flemish-vlarebo-2007 p-69d966f71da0e8828495b495 (cited by lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### flemish-vlarebo-2007 p-9ba3dfeb6fe246350645f440 (context by lk-7016b71a-2f4a-42a2-af92-000000000104)

```text
59.13
Aanbrengen van lijmlagen
1°
met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton
B
2°
met een jaarlijks oplosmiddelverbruik van meer dan 15 ton
B
59.14
Vervaardiging van coatingmengsels, lak, inkt en kleefstoffen
1°
met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton
B
2°
met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton
B
59.15
Bewerking van natuurlijk of synthetisch rubber
1°
met een jaarlijks oplosmiddelverbruik van meer dan 15 ton
```

### ovam-vlarem-i-annex1-2015-05-31 p-480f32656f3039c2d1340028 (context by lk-7016b71a-2f4a-42a2-af92-000000000104)

```text
Rubriek 59.17. Vervaardiging van geneesmiddelen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
59.17 Vervaardiging van geneesmiddelen
de chemische synthese,
fermentatie, extractie, formulering
en afwerking van geneesmiddelen
en de vervaardiging van
halffabrikaten, voorzover die op
dezelfde plaats gebeurt
1° met een jaarlijks 1 B
oplosmiddelverbruik van meer
dan 50 ton
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
60 Geheel of gedeeltelijk opvullen
van groeven, graverijen,
uitgravingen en andere putten,
met inbegrip van waterplassen en
```

### ovam-vlarem-i-annex1-2015-05-31 p-26bc4dc64fd10855b19d6db6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000104)

```text
vijvers
Opmerking:
Indien afvalstoffen worden
gebruikt voor de opvulling geldt
rubriek 2.
Het grondverzet en het gebruik
van uitgegraven bodem, niet
verontreinigde bagger- en
ruimingsspecie of grondstoffen
die overeenkomstig het VLAREMA
voldoen aan de voorwaarden voor
het gebruik als bodem in het
kader van functionele ophogingen
en aanvullingen, boven het
maaiveld, voor het bouwrijp
maken van terreinen of voor de
realisatie van een grond- of
bouwwerk valt niet onder deze
rubriek.
VLAREM I + bijlage(n)
```

### ovam-vlarem-i-annex1-2015-05-31 p-2b8bdab5ae6ba61fa89aef71 (cited by lk-7016b71a-2f4a-42a2-af92-000000000104)

```text
Geconsolideerde versie van 31-05-2015 Pagina 197/199
Beperkte mechanische activiteiten,
zoals het sorteren en/of zeven van
uitgegraven bodem zijn begrepen
in deze rubriek, en zijn niet
vergunningsplichtig volgens
rubriek 30.
1° met een capaciteit van 1000 2 N,O,W
tot en met 10.000 m³
2° met een capaciteit van meer 1 N,O,W O
dan 10.000 m³
Rubriek 61. TUSSENTIJDSE OPSLAGPLAATSEN VOOR UITGEGRAVEN BODEM
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
61. Tussentijdse opslagplaats voor
uitgegraven bodem
Dit zijn permanente inrichtingen
(die langer dan 1 jaar in
exploitatie zullen zijn) voor
grondpartijen die er tijdelijk
```

### ovam-vlarem-i-annex1-2015-05-31 p-98e5c07b3dd831b844bbc436 (context by lk-7016b71a-2f4a-42a2-af92-000000000104)

```text
worden gestockeerd.
Beperkte mechanische activiteiten,
zoals het sorteren en/of zeven van
uitgegraven bodem zijn begrepen
in deze rubriek, en zijn niet
vergunningsplichtig volgens
rubriek 30.
Rubriek 61.1. Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet
[...]
Rubriek 61.2. Tussentijdse opslagplaats voor uitgegraven bodem die voldoet
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
61.2. Tussentijdse opslagplaats voor
uitgegraven bodem die voldoet
aan een toepassing
overeenkomstig het Vlarebo
1° met een capaciteit van 1000 3
m³ tot en met 10.000 m³
2° met een capaciteit van meer 2 N,O[...] N O
dan 10.000 m³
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

### ovam-vlarem-i-annex1-2015-05-31 p-e8927e5b7f1f2065c06f7b6a (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### ovam-vlarem-i-annex1-2015-05-31 p-c071c72be889963d6d2cd669 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### ovam-vlarem-i-annex1-2015-05-31 p-b39f9caca83ab5eeea53d686 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### ovam-vlarem-i-annex1-2015-05-31 p-004f6d790b6f12f6b602326e (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### ovam-vlarem-i-annex1-2015-05-31 p-c8a950830e02e6b36ed5a30b (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### ovam-vlarem-i-annex1-2015-05-31 p-a9fdd2090a4eafaf73620202 (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### ovam-vlarem-i-annex1-2015-05-31 p-0fba26945ce5940abec23440 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### ovam-vlarem-i-annex1-2015-05-31 p-7d0c7c382adf80a2f7016b99 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### ovam-vlarem-i-annex1-2015-05-31 p-1cb9e8389b55678beb1987a4 (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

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

### ovam-vlarem-i-annex1-2015-05-31 p-6107f8fe0d81754d5a8daa22 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### ovam-vlarem-i-annex1-2015-05-31 p-224d685c9ae8b181f8c1eea0 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### flemish-vlarebo-2007 p-a8ca442caf8b92d029def3b1 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
29.4.
Metaalgieterijen en metaalpoeders:
29.4.1.
Gieterijen
```

### flemish-vlarebo-2007 p-3f25c0c310ea490484d1ec0e (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Met gebruik van smeltkroezen, met een totaal inhoudsvermogen van:
a)
1 dm3 tot en met 1 m3
A
b)
meer dan 1 m3
B
29.4.2.
Metaalpoeders (inrichtingen voor het vervaardigen van)
B,I
29.4.3.
Inrichtingen voor het vervaardigen van metaaloxiden
B,I
29.5.
Metalen of voorwerpen uit metaal (bewerking of behandeling van)
29.5.2.
Smederijen, andere dan deze bedoeld in rubriek 29.5.1, en inrichtingen voor het mechanisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
```

### flemish-vlarebo-2007 p-85afec1b9c7133d09bfdbd11 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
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
A
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
29.5.3.
Inrichtingen voor het thermisch behandelen van metalen of voorwerpen uit metaal met een thermisch vermogen van:
```

### flemish-vlarebo-2007 p-4f7cc932ed30d95d38a4bd51 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
29.5.5.
Oppervlaktebehandeling, met inbegrip van ontvetting van metalen door middel van een elektrolytisch of chemisch procedé, als de gezamenlijke inhoud van de gebruikte behandelingsbaden en spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën, als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, uit de volgende volumes bestaat:
2°
a)
meer dan 1.000 liter tot en met 5.000 liter als de inrichting volledig in een industriegebied ligt;
A
b)
meer dan 300 liter tot en met 5.000 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt;
A
3°
meer dan 5.000 liter, voor een andere installatie dan die vermeld in punt 4;
B
4°
meer dan 30.000 liter inhoud van alleen de behandelingsbaden (exclusief spoelbaden).
B
29.5.6.
```

### flemish-vlarebo-2007 p-d37e6331c3be775f7b67dab2 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Aanbrengen van deklagen van gesmolten metaal
a)
met een verwerkingscapaciteit van meer dan 2 ton ruwstaal per uur
B
b)
door indompeling, in baden met een vloeibaar metaal (verzinken, vertinnen, enz.) en met een gezamenlijk inhoudsvermogen van de baden en de spoelbaden :
2°
meer dan 300 l tot en met 5.000 l
B
3°
meer dan 5.000 l
B
29.5.7.
Ontvetten van metalen of voorwerpen van metaal door middel van:
1°
gehalogeneerde oplosmiddelen of oplosmiddelen met een ontvlammingspunt tot en met 55° C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a)
1)
10 l tot en met 1.000 l, wanneer de inrichting volledig is gelegen in een industriegebied
O
```

### flemish-vlarebo-2007 p-57d6aa2d8ec269ac464ec189 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-ef94152b-f3af-4198-bba0-ca99287bef19)

```text
2)
10 l tot en met 300 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
b)
1)
meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied
B
2)
meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
c)
meer dan 5.000 l
B
2°
andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
b)
1)
meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied
B
2)
```

### ovam-vlarem-i-annex1-2015-05-31 p-3a895d9d7bda447c0bc8624b (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
industriegebied ligt;
b) meer dan 300 liter tot 2 A
en met 5.000 liter, als
de inrichting volledig of
gedeeltelijk in een ander
gebied dan een
industriegebied ligt;
3° meer dan 5.000 liter, voor 1 M B P J B
een andere installatie dan die
vermeld in punt 4;
4° meer dan 30.000 liter inhoud 1 M,X B P J,R B,S
van alleen de
behandelingsbaden (exclusief
spoelbaden).
29.5.6. Aanbrengen van deklagen van
gesmolten metaal
a) met een 1 M,X B P J,R B,S
verwerkingscapaciteit van
meer dan 2 ton ruwstaal per
uur
```

### ovam-vlarem-i-annex1-2015-05-31 p-565e0ef37d511bcb2e0adaef (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
b) door indompeling, in baden
met een vloeibaar metaal
(verzinken, vertinnen, enz.)
en met een gezamenlijk
inhoudsvermogen van de
baden en de spoelbaden :
1° 10 l tot en met 300 l 3
2° meer dan 300 l tot en 2 B
met 5.000 l
3° meer dan 5.000 l 1 B
Er kan overlapping zijn tussen
a) en b).
29.5.7. Ontvetten van metalen of
voorwerpen van metaal door
middel van:
Opmerkingen:
De inrichtingen voor het
ontvetten van metalen of
voorwerpen uit metaal met
organische oplosmiddelen,
```

### ovam-vlarem-i-annex1-2015-05-31 p-9f103f083f4f5511ae688ffd (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
vallend onder de toepassing van
rubriek 15.5 en rubriek 19.8,
zijn niet ingedeeld in
onderhavige rubriek.
De in deze rubriek vermelde
gebieden betreffen de gebieden
zoals bepaald door de
stedenbouwkundige
voorschriften van een
goedgekeurd plan van aanleg,
een ruimtelijk uitvoeringsplan of
een behoorlijk vergunde, niet
vervallen
verkavelingsvergunning.
1° gehalogeneerde
oplosmiddelen of
oplosmiddelen met een
vlampunt tot en met 55° C
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 119/199
```

### ovam-vlarem-i-annex1-2015-05-31 p-626b9b8c9e23efdcd0881c59 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
met een totaal
inhoudsvermogen van de
baden en de spoelbaden of
van de opvangrecipiënten
voor de opvang van de
gebruikte chemicaliën als
niet gebruikgemaakt wordt
van behandelingsbaden en
spoelbaden, van:
a) 1) 10 l tot en met 3 O
1.000 l, wanneer de
inrichting volledig is
gelegen in een
industriegebied
2) 10 l tot en met 300 3 O
l, wanneer de
inrichting volledig of
gedeeltelijk is
gelegen in een
gebied ander dan
```

### ovam-vlarem-i-annex1-2015-05-31 p-7da4c5088106141503cb3b75 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
15.4. Niet-huishoudelijke inrichtingen
voor het wassen van voertuigen en
hun aanhangwagens, andere dan
deze bedoeld in rubriek 15.5:
1° volledig gelegen in een 3
industriegebied
2° volledig of gedeeltelijk gelegen
in een gebied ander dan het
sub 1° vermelde
industriegebied, waarin:
a) minder dan 10 voertuigen 3
en hun aanhangwagens per
dag worden gewassen
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 60/199
b) 10 en meer voertuigen en 2
hun aanhangwagens per
dag worden gewassen
```

### ovam-vlarem-i-annex1-2015-05-31 p-c7229b4b8a49cfd7132d585f (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Rubriek 15.5. Standaardgarages en -carrosseriebedrijven
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
15.5. STANDAARDGARAGES EN - 3 A
CAROSSERIEBEDRIJVEN
Garages en/of carrosseriebedrijven die:
1° ten minste één of meer van de
volgende onderdelen omvatten:
a) werkplaatsen voor het nazicht, het
herstellen en het onderhouden van
motorvoertuigen (al of niet met
inbegrip van
carrosseriewerkzaamheden) met
gebruik van maximum 4
schouwputten of hefbruggen,
wanneer volledig of gedeeltelijk
gelegen in een gebied ander dan
industriegebied, respectievelijk
maximum 10 schouwputten of
hefbruggen, wanneer volledig
```

### ovam-vlarem-i-annex1-2015-05-31 p-2ebd3a08a1626ef4de84cc50 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
gelegen in industriegebied
b) installaties voor het mechanisch,
pneumatisch of elektrostatisch
aanbrengen van
bedekkingsmiddelen waarmee
enkel producten voor het
overspuiten van voertuigen
worden aangebracht met een
maximaal gehalte aan vluchtige
organische stoffen, zoals conform
de EG-richtlijn 2004/42/EG
bepaald in bijlage 2B van het
koninklijk besluit van 7 oktober
2005 inzake de reductie van het
gehalte aan vluchtige organische
stoffen in bepaalde verven en
vernissen en in producten voor het
overspuiten van voertuigen (zie B
van voetnota onder rubriek 4.3,
b)), met een geïnstalleerde totale
```

### ovam-vlarem-i-annex1-2015-05-31 p-d4f546441660eb8b76cc7482 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
gebied ander dan
industriegebied:
a) meer dan 20 ton tot en met 3
100 ton of meer dan 40 tot
en met 200 m³ in een
lokaal
b) meer dan 100 ton tot en 3
met 400 ton of meer dan
200 m³ tot en met 800 m³
in open lucht
3° a) meer dan 200 ton of 400 2 T
m³ in een lokaal of 800 ton
of 1.600 m³ in open lucht,
wanneer de inrichting
volledig is gelegen in een
industriegebied
b) meer dan 100 ton of 200 2 T
m³ in een lokaal of 400 ton
of 800 m³ in open lucht,
wanneer de inrichting
```

### ovam-vlarem-i-annex1-2015-05-31 p-1d732ba02e9abf6219d0ab9d (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
volledig of gedeeltelijk is
gelegen in een gebied
ander dan industriegebied
Rubriek 19.7. Houtvezelplaat- spaanderplaat-, duplex-, triplex- en multiplexfabrieken met een
productiecapaciteit van 200 ton en meer
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi Audit jaar- Vlarebo
kingen -nator verslag
19.7. Houtvezelplaat- spaanderplaat-, 1 B
duplex-, triplex- en
multiplexfabrieken met een
productiecapaciteit van 200 ton per
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 82/199
dag en meer.
Er kan overlapping zijn met een of
meer subrubrieken van rubriek 19.
Rubriek 19.8. Standaardhoutbewerkingsbedrijven
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi Audit jaar- Vlarebo
kingen -nator verslag
19.8 STANDAARDHOUTBEWERKINGSBEDRIJVEN 3
```

### ovam-vlarem-i-annex1-2015-05-31 p-02cb8472bd944976513769f4 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Houtbewerkingsbedrijven die:
1° ten minste één of meer van de
volgende onderdelen omvatten:
a) werkplaatsen voor het mechanisch
behandelen en het vervaardigen
van artikelen van hout e.d. met een
geïnstalleerde totale drijfkracht van
5 kW tot en met 100 kW, wanneer
volledig of gedeeltelijk gelegen in
gebied ander dan industriegebied,
respectievelijk van 5 kW tot en met
200 kW wanneer volledig gelegen in
industriegebied
b) installaties voor houtverduurzaming
met een jaarlijks
oplosmiddelenverbruik van
maximum 25 ton met:
producten met minder dan 150 g
VOS/l op emulsie- of dispersiebasis
door instrijken/indompeling of
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000120)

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

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### ovam-vlarem-i-annex1-2015-05-31 p-d1aa1305f4c36b2ef425e44e (cited by lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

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

### ovam-vlarem-i-annex1-2015-05-31 p-049449ca54e47bbb777981c6 (cited by lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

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

### ovam-vlarem-i-annex1-2015-05-31 p-483f30b3fafe85052edd2b50 (cited by lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### flemish-vlarebo-2007 p-c13565f3000b6ac114f8a196 (context by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e)

```text
B
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
26.2.
Opslagplaatsen voor lijmen en niet voor consumptie bestemde gelatine, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 10 ton
A
26.3.
Inrichtingen voor de productie van gelatine en osseïne met een geïnstalleerde totale drijfkracht van:
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
```

### flemish-vlarebo-2007 p-01a9e18589a3176ed5a71227 (cited by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e)

```text
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
Rubriek27. LUCIFERS, TOORTSEN EN ANALOGE PRODUCTEN
27.1.
Inrichtingen voor het vervaardigen van lucifers, toortsen en analoge producten
```

### flemish-vlarebo-2007 p-9f7513715f9a14aa43a23a8e (cited by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e)

```text
O
Rubriek28. MEST OF MESTSTOFFEN
28.1.
Kunstmest, waaronder verstaan elke speciaal vervaardigde één of meer mineralen bevattende stof die wordt aangebracht ter bevordering van de gewasgroei, andere dan dierlijke mest
a)
Productie van fosfaatmeststoffen, superfosfaten, fosforzuren en technische fosfaten met een geïnstalleerde totale drijfkracht van:
1°
5 kW tot en met 200 kW
A
2°
meer dan 200 kW
B
b)
Productie van stikstofmeststoffen met een geïnstalleerde totale drijfkracht van:
1°
5 kW tot en met 200 kW
A
2°
meer dan 200 kW
B
```

### flemish-vlarebo-2007 p-016b0e140bfb2035e850a47b (context by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e)

```text
c)
Productie van samengestelde meststoffen met een geïnstalleerde totale drijfkracht van:
1°
5 kW tot en met 200 kW
A
2°
meer dan 200 kW
B
d)
Productie verbonden aan of aanverwant met deze van de subrubrieken a), b) of c) die wegens hun speciaal of afwijkend karakter er niet mee kunnen gelijkgesteld worden met een geïnstalleerde totale drijfkracht van:
1°
5 kW tot en met 200 kW
A
2°
meer dan 200 kW
B
28.3.
Inrichtingen waar dierlijke mest bewerkt of verwerkt wordt, met uitzondering van de installaties voor de bewerking en/of verwerking van dierlijke mest zoals bedoeld in de rubrieken 9.3 tot en met 9.8, met een bewerkings- of verwerkingscapaciteit op jaarbasis van:
b)
1.000 ton tot en met 25.000 ton mest
```

### ovam-vlarem-i-annex1-2015-05-31 p-38744da976c0766e116aad2a (context by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e)

```text
b) meer dan 100 2 A B
kW tot en met
500 kW,
wanneer de
inrichting
volledig of
gedeeltelijk is
gelegen in een
gebied ander
dan
industriegebied
3° a) meer dan 1 M A P J B
1.000 kW,
wanneer de
inrichting
volledig is
gelegen in een
industriegebied
b) meer dan 500 1 M A P J B
kW, wanneer
```

### ovam-vlarem-i-annex1-2015-05-31 p-f0d99c2d82cef04db0c6919e (cited by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e)

```text
de inrichting
volledig of
gedeeltelijk is
gelegen in een
gebied ander
dan
industriegebied
Rubriek 27. LUCIFERS, TOORTSEN EN ANALOGE PRODUCTEN
Rubriek 27.1. Vervaardigen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
27.1. Inrichtingen voor het 1 T B E J O
vervaardigen van lucifers,
toortsen en analoge producten
Rubriek 27.2. Opslagplaatsen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
27.2. Opslagplaatsen voor lucifers, 2
toortsen en analoge producten,
met uitzondering van deze
```

### ovam-vlarem-i-annex1-2015-05-31 p-e3cb1c3c3c7dbca5d053c879 (context by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e)

```text
bedoeld onder rubriek 48, vanaf 1
ton
Rubriek 28. MEST OF MESTSTOFFEN
(Opslagplaats voor ammoniumnitraatmeststoffen : zie ook rubriek 17.2.)
Rubriek 28.1. Kunstmest
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 110/199
28.1. Kunstmest, waaronder verstaan
elke speciaal vervaardigde één of
meer mineralen bevattende stof die
wordt aangebracht ter bevordering
van de gewasgroei, andere dan
dierlijke mest
a) Productie van
fosfaatmeststoffen,
superfosfaten, fosforzuren en
technische fosfaten met een
geïnstalleerde totale drijfkracht
```

### flemish-vlarebo-2007 p-ed03268162a6e284f069ec81 (context by lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### flemish-vlarebo-2007 p-4b62adab5e717eb82d53e244 (cited by lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-7016b71a-2f4a-42a2-af92-000000000107)

```text
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-6eb8cbd8867e4d5b38d788c1 (context by lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### ovam-vlarem-i-annex1-2015-05-31 p-b07a67014297a069141cbec8 (context by lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115)

```text
van meer dan 100 m 3 tot
en met 1.000 m3
3° 1 N
van meer dan 1.000 m 3
c) in een agrarisch gebied:
1° 3
van 10 m3 tot en met
5.000 m3
2° 2 N
van meer dan 5.000 m 3
Rubriek 28.3. Mestbewerking of -verwerking
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
28.3. Inrichtingen waar dierlijke mest
bewerkt of verwerkt wordt, met
uitzondering van de installaties
voor de bewerking en/of
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 112/199
verwerking van dierlijke mest zoals
```

### ovam-vlarem-i-annex1-2015-05-31 p-59e918ff339cca14bf8ab17c (cited by lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115)

```text
bedoeld in de rubrieken 9.3 tot en
met 9.8, met een bewerkings- of
verwerkingscapaciteit op jaarbasis
van:
a) 2 ton tot en met 1.000 ton 2
mest
b) 1.000 ton tot en met 25.000 1 B
ton mest
c) meer dan 25.000 ton mest 1 B P J B
Rubriek 29. METALEN (zie ook rubriek 20.2)
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
29. Metalen (zie ook rubriek 20.2)
Uitzondering:
Het mechanisch, thermisch of
fysisch bewerken van metaal,
alsook het stralen met zand of
andere producten gekoppeld aan de
uitvoering van eigenlijke bouw- of
sloopwerken, is niet in deze rubriek
```

### ovam-vlarem-i-annex1-2015-05-31 p-47fb6ee60e565957fb295137 (cited by lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115)

```text
ingedeeld.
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

### ovam-vlarem-i-annex1-2015-05-31 p-2bc3e3075fb363b8476392d4 (cited by lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115)

```text
- specifiek regionaal
bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Rubriek 29.1. Ertsen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
29.1. Ertsen:
29.1.1. Niet in rubriek 20.2.1
begrepen inrichtingen
voor het behandelen
van ertsen met een
geïnstalleerde totale
drijfkracht van:
1° a) 5 kW tot en 3 O
met 200 kW,
wanneer de
inrichting
volledig is
gelegen in een
industriegebied
```

### ovam-vlarem-i-annex1-2015-05-31 p-4843c887ccdd9038f43ca940 (context by lk-ef94152b-f3af-4198-bba0-ca99287bef19)

```text
van de opvangrecipiënten
voor de opvang van de
gebruikte chemicaliën als
niet gebruikgemaakt wordt
van behandelingsbaden en
spoelbaden, van:
a) 1) 10 l tot en met 3
1.000 l, wanneer de
inrichting volledig is
gelegen in een
industriegebied
2) 10 l tot en met 300 3
l, wanneer de
inrichting volledig of
gedeeltelijk is
gelegen in een
gebied ander dan
industriegebied
b) 1) meer dan 1.000 l tot 2 T N B
en met 5.000 l
```

### ovam-vlarem-i-annex1-2015-05-31 p-05b7812d71599dfd68290a66 (cited by lk-ef94152b-f3af-4198-bba0-ca99287bef19)

```text
wanneer de
inrichting volledig is
gelegen in een
industriegebied
2) meer dan 300 l tot 2 T N B
en met 5.000 l,
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 120/199
wanneer de
inrichting volledig of
gedeeltelijk is
gelegen in een
gebied ander dan
industriegebied
c) meer dan 5.000 l 1 T B P J B
29.5.8. Inrichting voor het uitstampen 1 M B P J O
van metalen door middel van
springstoffen
29.5.9. Installaties voor de verwerking 1 M B P J B
van ferrometalen door:
```

### ovam-vlarem-i-annex1-2015-05-31 p-43971ad9b918eee894318dc6 (context by lk-ef94152b-f3af-4198-bba0-ca99287bef19)

```text
- warmwalsen;
- koudwalsen van vlakke platen;
- smeden met hamers;
- het aanbrengen van deklagen
van gesmolten metaal;
met een productiecapaciteit van
100.000 ton per jaar of meer.
Er kan overlapping zijn met een
of meer deelrubrieken van de
rubrieken 20 en 29
29.5.10. Thermisch reinigen van metalen
voorwerpen met het oog op
onderhoud of reiniging voor
gebruik in de oorspronkelijke
functie door middel van
pyrolyseovens, wervelbed of
gelijkaardige installaties voor
het verwijderen van
bedekkingsmiddelen en
voedingsresten, met een totaal
```

### flemish-vlarebo-2007 p-b294012d1bf4cfa391bfff1b (context by lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-0b0de976-a97c-404c-9778-39bce6ef86a8)

```text
33.2.
Papier- en kartonfabrieken:
a)
Vervaardigen van papier met minder dan 15 % as van kraft-liner en edele verpakkingen en/of van tissues met een geïnstalleerde totale drijfkracht van:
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
A
3°
a)
```

### flemish-vlarebo-2007 p-e78024e88973c006c6f50e9b (context by lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
A
3°
alsmede- voor andere toepassingsmogelijkheden van asbest- met een gebruik van:
a)
minder dan 100 ton per jaar
O
b)
100 ton per jaar en meer
A
20.3.4.
De fabricage van glas:
1°
de fabricage van glas, met inbegrip van installaties voor de fabricage van glasvezels,
met een smeltcapaciteit per dag van:
a)
4 ton tot en met 20 ton
O
b)
meer dan 20 ton
A
```

### ovam-vlarem-i-annex1-2015-05-31 p-0ebb31caff22436bd80ba578 (context by lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
2° a) meer dan 200 2 A,T N
kW tot en met
1.000 kW,
wanneer de
inrichting
volledig is
gelegen in een
industriegebied
b) meer dan 100 2 A,T N
kW tot en met
500 kW,
wanneer de
inrichting
volledig of
gedeeltelijk is
gelegen in een
gebied ander
dan
industriegebied
3° a) meer dan 1 N
```

### ovam-vlarem-i-annex1-2015-05-31 p-8a9030f764ad6506dc863e3b (cited by lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
1.000 kW,
wanneer de
inrichting
volledig is
gelegen in een
industriegebied
b) meer dan 500 1 N
kW, wanneer
de inrichting
volledig of
gedeeltelijk is
gelegen in een
gebied ander
dan
industriegebied
Rubriek 30.9. Steenbakkerijen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
30.9. Steenbakkerijen 1 N,M B E J O
Zie ook rubriek 20.3.5.
```

### ovam-vlarem-i-annex1-2015-05-31 p-bf752e1aa63959683861e2b6 (context by lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
Rubriek 30.10. Opslag en overslag van ertsen en andere minerale producten
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar-
Vlarebo
kingen nator verslag
30.10. Inrichtingen voor de opslag of
overslag van ertsen en/of andere
minerale producten, met
uitzondering van deze bedoeld
onder rubriek 48, met een
oppervlakte van:
1° 1 tot en met 10 ha 2 T
2° meer dan 10 ha 1 B
Rubriek 31. MOTOREN MET INWENDIGE VERBRANDING (stationaire motoren en gasturbines)
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 125/199
Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
Rubriek kingen nator verslag
31. Motoren met inwendige
verbranding (stationaire motoren
en gasturbines)
```

### flemish-vlarebo-2007 p-32ba42aa64b608b83f034967 (context by lk-3cdfc78e-9bf1-405a-a841-64f10a902059)

```text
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
A
3°
a)
dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
```

### flemish-vlarebo-2007 p-2f3124f1879c60ae1267fec2 (cited by lk-3cdfc78e-9bf1-405a-a841-64f10a902059)

```text
B
34.3.
Opslagplaatsen voor reinigingsmiddelen en poetsmiddelen met een capaciteit van meer dan 10 ton, met uitzondering van deze bedoeld onder rubriek 17 en 48.
O
Rubriek36. RUBBER (RUBBER EN ANDERE ELASTOMEREN)
36.1.
Inrichtingen voor het vervaardigen van synthetische rubber
B,I
36.2.
Bandenfabrieken
A
36.3.
Inrichtingen voor het vervaardigen en behandelen van producten op basis van elastomeren:
1°
met een geïnstalleerde totale drijfkracht:
b)
1)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
2)
```

### flemish-vlarebo-2007 p-618023694cc81bc9241cc283 (context by lk-3cdfc78e-9bf1-405a-a841-64f10a902059)

```text
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
c)
1)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
2)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
2°
met een verwerkingscapaciteit van 100.000 ton per jaar of meer
A
Rubriek38. SPRINGSTOFFEN
38.1.
Inrichtingen voor de bereiding, behandeling of verwerking van springstof, met inbegrip van de installaties voor de terugwinning of vernietiging van explosieve stoffen, met uitzondering van de werkplaatsen voor het laden van jachtpatronen bij wapensmeden en andere kleinhandelaars
B,I
Rubriek40. TABAK
40.1.
Inrichtingen voor het behandelen van tabak of het vervaardigen van tabakswaren met een geïnstalleerde totale drijfkracht van:
2°
```

### flemish-vlarebo-2007 p-c8cb1b1c0ede6d6f0fe85700 (context by lk-2b8764fd-bd38-4ded-9786-74d2a609fc99)

```text
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
```

### flemish-vlarebo-2007 p-f809709dc474c7bafb0fc0f4 (cited by lk-2b8764fd-bd38-4ded-9786-74d2a609fc99)

```text
41.6.
Inrichtingen voor het vervaardigen van tapijten met een geïnstalleerde totale drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
41.7.
Inrichtingen voor het aanbrengen van een kunststofonderlaag bij tapijten met uitzondering van de precoat voor de poolverankering en de secundaire backing van textiel
O
41.9.
```

### flemish-vlarebo-2007 p-e114546b40af6dafc01fc0d3 (context by lk-2b8764fd-bd38-4ded-9786-74d2a609fc99)

```text
Productie van viscose (cellulosenatriumxanthogenaat) voor vezels, filamentgaren, film, sponsen, kunstdarmen, enzovoort, alsook installaties voor het produceren en bewerken van celstof met een geïnstalleerde totale drijfkracht van :
1°
a)
5 kW tot en met 200 kW, als de inrichting volledig ligt in een industriegebied
A
b)
5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
A
2°
a)
meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt
B
b)
meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt
B
3°
a)
meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt
B
b)
```

### flemish-vlarebo-2007 p-2a3db7343f2b9138aa331d20 (context by lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### flemish-vlarebo-2007 p-3cd2049d10a34e66593de49b (cited by lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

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

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (cited by lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (context by lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-0487c96fb04a101414e9eba5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 29. METALEN (zie ook rubriek 20.2)
29.1. Ertsen:
29.1.1. Niet in rubriek 20.2.1 begrepen inrichtingen voor het behandelen van ertsen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A, I
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A, I
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B, I
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B, I
29.1.2. Inrichtingen voor de opslag of overslag van ertsen, met uitzondering van die, vermeld in rubriek 48, met een oppervlakte van:
1° 1 tot en met 10 ha A
2° meer dan 10 ha A
29.2. De verwerking van ferro-metalen:
29.2.1. Walserijen
1° warmwalsen met een capaciteit van meer dan 20 ton ruwstaal per uur B
```

### flemish-vlarebo-2007 p-9581318fe12441d83273fc80 (cited by lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115)

```text
2° overige walserijen B
29.2.2. Staaldraadtrekkerijen B
29.3. Non-ferrometalen:
29.3.1. Walserijen of trekkerijen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
29.4. Metaalgieterijen en metaalpoeders:
29.4.1. Gieterijen
Met gebruik van smeltkroezen, met een totaal inhoudsvermogen van:
a) 1 dm3 tot en met 1 m3 A
b) meer dan 1 m3 B
29.4.2. Metaalpoeders (inrichtingen voor het vervaardigen van) B, I
29.4.3. Inrichtingen voor het vervaardigen van metaaloxiden B, I
29.5. Metalen of voorwerpen uit metaal (bewerking of behandeling van)
29.5.2. Smederijen, andere dan deze bedoeld in rubriek 29.5.1, en inrichtingen voor het mechanisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
```

### flemish-vlarebo-2007 p-ce427f07557b031792203344 (cited by lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115)

```text
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
29.5.3. Inrichtingen voor het thermisch behandelen van metalen of voorwerpen uit metaal met een thermisch vermogen van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
29.5.4. Inrichtingen voor het fysisch behandelen van metalen of voorwerpen uit metaal of stralen met zand of andere producten (uitgezonderd het stralen van een gebouw of enige andere vaste constructie) met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
29.5.5. Oppervlaktebehandeling, met inbegrip van ontvetting van metalen door middel van een elektrolytisch of chemisch procedé, als de gezamenlijke inhoud van de gebruikte behandelingsbaden en spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën, als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, uit de volgende volumes bestaat:
```

### flemish-vlarebo-2007 p-241032ecd55b56e1cd20f96f (context by lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115)

```text
2° a) meer dan 1.000 liter tot en met 5.000 liter als de inrichting volledig in een industriegebied ligt; A
b) meer dan 300 liter tot en met 5.000 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt; A
3° meer dan 5.000 liter, voor een andere installatie dan die vermeld in punt 4; B
4° meer dan 30.000 liter inhoud van alleen de behandelingsbaden (exclusief spoelbaden). B
29.5.6. Aanbrengen van deklagen van gesmolten metaal
a) met een verwerkingscapaciteit van meer dan 2 ton ruwstaal per uur B
b) door indompeling, in baden met een vloeibaar metaal (verzinken, vertinnen, enz.) en met een gezamenlijk inhoudsvermogen van de baden en de spoelbaden :
2° meer dan 300 l tot en met 5.000 l B
3° meer dan 5.000 l B
29.5.7. Ontvetten van metalen of voorwerpen van metaal door middel van:
1° gehalogeneerde oplosmiddelen of oplosmiddelen met een ontvlammingspunt tot en met 55° C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) 1) 10 l tot en met 1.000 l, wanneer de inrichting volledig is gelegen in een industriegebied O
2) 10 l tot en met 300 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
b) 1) meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied B
2) meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
c) meer dan 5.000 l B
2° andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
b) 1) meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied B
2) meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
c) meer dan 5.000 l B
```

### flemish-vlarebo-2007 p-fb88e9b70b7dcae07a2b9cdb (context by lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115)

```text
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m3 O
```

### ovam-vlarem-i-annex1-2015-05-31 p-e546fcdf8658f22961f599b0 (context by lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115)

```text
b) 5 kW tot en 3 O
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 113/199
met 100 kW,
wanneer de
inrichting
volledig of
gedeeltelijk is
gelegen in een
gebied ander
dan
industriegebied
2° a) meer dan 200 2 A A
kW tot en met
1.000 kW,
wanneer de
inrichting
volledig is
gelegen in een
industriegebied
```

### ovam-vlarem-i-annex1-2015-05-31 p-fc466c94a3ce4659154659d7 (context by lk-7016b71a-2f4a-42a2-af92-000000000113)

```text
kingen nator verslag
29.4. Metaalgieterijen en metaalpoeders:
29.4.1. Gieterijen
Met gebruik van
smeltkroezen, met een
totaal inhoudsvermogen
van:
a) 2 A
1 dm3 tot en met 1 m3
b) 3 1 M A P J B
meer dan 1 m
29.4.2. Metaalpoeders (inrichtingen 2 B
voor het vervaardigen van)
29.4.3. Inrichtingen voor het 1 M A P J B
vervaardigen van
metaaloxiden
Rubriek 29.5. Metalen of voorwerpen uit metaal (bewerking of behandeling van)
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
29.5. Metalen of voorwerpen uit metaal
```

### ovam-vlarem-i-annex1-2015-05-31 p-0f8d5ce4f6133a718f16f5dd (cited by lk-7016b71a-2f4a-42a2-af92-000000000113)

```text
(bewerking of behandeling van)
29.5.1. Smeden met hamers met een 1 X N J,R
slagarbeid van meer dan 50
kilojoule per hamer, wanneer
een thermisch vermogen van
meer dan 20 MW wordt gebruikt
29.5.2. Smederijen, andere dan deze
bedoeld in rubriek 29.5.1, en
inrichtingen voor het
mechanisch behandelen van
metalen en het vervaardigen
van voorwerpen uit metaal met
een geïnstalleerde totale
drijfkracht van:
Opmerkingen:
De inrichtingen voor het
mechanisch behandelen van
metalen, vallend onder de
toepassing van rubriek 15.5 en
van rubriek 19.8, zijn niet
```

### ovam-vlarem-i-annex1-2015-05-31 p-75c6550a6055177bf94da109 (cited by lk-7016b71a-2f4a-42a2-af92-000000000113)

```text
ingedeeld in onderhavige
rubriek.
1° a) 5 kW tot en met 200 3 O
kW, wanneer de
inrichting volledig is
gelegen in een
industriegebied
b) 5 kW tot en met 100 3 O
kW, wanneer de
inrichting volledig of
gedeeltelijk is gelegen
in een gebied ander dan
industriegebied
2° a) meer dan 200 kW tot en 2 A,T N A
met 1.000 kW, wanneer
de inrichting volledig is
gelegen in een
industriegebied
b) meer dan 100 kW tot en 2 A,T A
VLAREM I + bijlage(n)
```

### ovam-vlarem-i-annex1-2015-05-31 p-0a5f62c60c4317a8cde741fc (context by lk-7016b71a-2f4a-42a2-af92-000000000113)

```text
Geconsolideerde versie van 31-05-2015 Pagina 116/199
met 500 kW, wanneer
de inrichting volledig of
gedeeltelijk is gelegen
in een gebied ander dan
industriegebied
3° a) meer dan 1.000 kW, 1 T N A
wanneer de inrichting
volledig is gelegen in
een industriegebied
b) meer dan 500 kW, 1 T N A
wanneer de inrichting
volledig of gedeeltelijk is
gelegen in een gebied
ander dan
industriegebied
29.5.3. Inrichtingen voor het thermisch
behandelen van metalen of
voorwerpen uit metaal met een
thermisch vermogen van:
```

### flemish-vlarebo-2007 p-5f83ff6dde1a5a1aef8be61f (context by lk-7016b71a-2f4a-42a2-af92-000000000113)

```text
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
Rubriek 15. GARAGES, PARKEERPLAATSEN EN HERSTELLINGSWERKPLAATSEN VOOR MOTORVOERTUIGEN
15.2.
Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.3 en 15.5
```

### flemish-vlarebo-2007 p-73f4066aabe0c68c1915ab42 (cited by lk-7016b71a-2f4a-42a2-af92-000000000113)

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

### flemish-vlarebo-2007 p-667a627ee408a6e85ee980a6 (context by lk-7016b71a-2f4a-42a2-af92-000000000113)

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

### flemish-vlarebo-2007 p-670f7b4066f693413d7e9a50 (context by lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115)

```text
In de gemeentelijke inventaris wordt minstens de volgende informatie over een grond opgenomen en beheerd :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het coördinatenstelsel dat in het Vlaamse Gewest gehanteerd wordt en dat onweerlegbaar de ligging ten opzichte van de perceelgrenzen bepaalt;
2° de inrichtingen, vermeld in artikel 22, die op de grond gevestigd zijn of waren :
a) nummer, beschrijving en categorie van de inrichting, zoals ingedeeld in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
b) start- en einddatum van de exploitatie van de inrichting, als die informatie beschikbaar is;
3° de identiteit van de eigenaar.
```

### flemish-vlarebo-2007 p-30d19601cf2c99135f1bf068 (cited by lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de tien jaar.
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (context by lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-9aff58caeb21fa7f9a20e3b5 (context by lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119)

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

### flemish-vlarebo-2007 p-b2f2d146a4f31e42005d325c (cited by lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119)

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

### flemish-vlarebo-2007 p-cca06ffde6e6d0102ce2e232 (context by lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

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

### ovam-vlarem-i-annex1-2015-05-31 p-e992666088291256422b8b12 (context by lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119)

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

### ovam-vlarem-i-annex1-2015-05-31 p-059f9f2effcd2722919ab6c7 (cited by lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119)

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

### ovam-vlarem-i-annex1-2015-05-31 p-e82e0c05326f001e3411a97b (cited by lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119)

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

### ovam-vlarem-i-annex1-2015-05-31 p-3aaeea60b7134f4d5194527e (cited by lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119)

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

### ovam-vlarem-i-annex1-2015-05-31 p-8d898ec19c817db1301d03f6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119)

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

### ovam-vlarem-i-annex1-2015-05-31 p-8e6e252ec4276ef1ed400502 (context by lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119)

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

### ovam-vlarem-i-annex1-2015-05-31 p-32e8e269fcec1c46d814ef2a (cited by lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
VLAREM I + bijlage(n)
Besluit van de Vlaamse regering van 6 februari 1991 houdende
vaststelling van het vlaams reglement betreffende de
milieuvergunning
Bijlage 1 Lijst van als hinderlijk beschouwde inrichtingen
Tot vaststelling, overeenkomstig het bedoelde in artikel 3 van het decreet van 28 juni 1985
betreffende de milieuvergunning, bij welke van de drie klassen van inrichtingen zij worden ingedeeld,
naargelang van de graad waarin zij geacht worden belastend te zijn voor de mens en het leefmilieu.
De in onderhavige lijst opgenomen inrichtingen worden als hinderlijk ingedeeld in de klasse,
aangegeven in de derde kolom van de tabel van de hierna vermelde lijst.
De in de indelingslijst genoemde drempelwaarden hebben in het algemeen betrekking op de
productiecapaciteit of op het vermogen. Wanneer een exploitant in dezelfde inrichting of op dezelfde
plaats verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de
activiteiten bij elkaar opgeteld.
Wanneer een inrichting onder de toepassing valt van verschillende indelingsrubrieken behorend tot
verschillende klassen, geldt voor deze inrichting de procedure van de hoogste klasse.
Met behoud van de toepassing van de definities van dit besluit zijn tevens de definities, vermeld in
```

### ovam-vlarem-i-annex1-2015-05-31 p-f8733665d77f00650eaae5ba (context by lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120)

```text
artikel 1.1.2 van titel II van het VLAREM van toepassing.
Onderzoeksactiviteiten, ontwikkelingsactiviteiten of het testen van nieuwe producten en processen
worden geacht niet ingedeeld te zijn:
1° onder een rubriek met de vermelding X of Y;
2° onder de rubriek 59.";
VERKLARING VAN DE SYMBOLEN AANGEGEVEN IN DE KOLOMMEN 4 TOT EN MET 8:
Kolom 4 "bemerkingen"
A = inrichting van klasse 2 waarvoor de overheidsorganen, vermeld in artikel 20, §1, 1° en 2°,
van titel I van het VLAREM, advies verstrekken.
E = Inrichting waarvoor het Vlaams Energieagentschap advies verstrekt.
G = Inrichting waarvoor de afdeling van het Agentschap Zorg en Gezondheid, bevoegd voor het
toezicht volksgezondheid, advies verstrekt.
M = Inrichting waarvoor de afdeling van de Vlaame Milieumaatschappij, bevoegd voor het lozen
van afvalwater en de emissie van afvalgassen in de atmosfeer, advies verstrekt.
O = Inrichting waarvoor de Openbare Vlaamse Afvalstoffenmaatschappij advies verstrekt.
T = Inrichting waarvoor een tijdelijke vergunning kan worden verkregen.
W = Inrichting waarvoor de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor
grondwater advies verstrekt.
N = Inrichting waarvoor de afdeling, bevoegd voor natuurlijke rijkdommen, advies verstrekt.
X = Inrichting als vermeld in artikel 1, 16°, van titel I van het VLAREM en als vermeld in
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

### ovam-vlarem-i-annex1-2015-05-31 p-1388f909bb42780d9a21314f (context by lk-7016b71a-2f4a-42a2-af92-000000000119)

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

### ovam-vlarem-i-annex1-2015-05-31 p-41aa36736058a80c40139ec6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000119)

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

### ovam-vlarem-i-annex1-2015-05-31 p-e950abb0d61bbd8737f16203 (context by lk-7016b71a-2f4a-42a2-af92-000000000120)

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

### ovam-vlarem-i-annex1-2015-05-31 p-83d7ba295384a7bd36c553a0 (cited by lk-7016b71a-2f4a-42a2-af92-000000000120)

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

### flemish-vlarebo-2007 p-e6ba0f57b52d11631920c9c5 (context by lk-dd477420-44e1-4085-8ac1-1c6a67433987, lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a)

```text
De vrijstelling van de saneringsplicht die krachtens artikel 145 op de verwerver of een volgende verwerver is overgegaan, vervalt van rechtswege wanneer de aanwezige bodemverontreiniging die in het oriënterend en beschrijvend bodemonderzoek of van het beschrijvend bodemonderzoek, of in de eindverklaring werd gekwalificeerd als geen ernstige bodemverontreiniging, opnieuw een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu door een wijziging van de kenmerken, functies of eigenschappen van de bodem.
```

### flemish-vlarebo-2007 p-3bee78df6ed9bf8b52ad72cb (cited by lk-dd477420-44e1-4085-8ac1-1c6a67433987, lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a)

```text
De verplichtingen die krachtens artikel 102 tot en met 112 van het Bodemdecreet moeten worden vervuld voordat tot overdracht van een risicogrond kan worden overgegaan, kunnen worden overgenomen door de volgende personen :
1° de verwerver. In dat geval meldt de verwerver, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen;
2° een persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren. Die persoon meldt aan de OVAM dat hij gebruik wenst te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen. Hij voegt bij die melding een afschrift van die rechtsgeldige titel;
3° een derde. In dat geval melden de derde, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen.
De financiële zekerheid in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115, § 4, 2°, van het Bodemdecreet, kan worden gesteld door de overdrager of een derde. In dat geval melden de verwerver en de overdrager of de derde dat ze met onderlinge toestemming gebruik wensen te maken van die mogelijkheid.
```

### flemish-vlarebo-2007 p-987cf6eaa684f45738283d65 (context by lk-dd477420-44e1-4085-8ac1-1c6a67433987, lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a)

```text
De melding van sluiting van een risico-inrichting, vermeld in artikel 122, § 3, van het Bodemdecreet, moet bij brief worden gericht aan de OVAM.
De melding moet gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting. Het model van dat meldingsformulier wordt vastgesteld bij besluit van de minister en voorziet in ieder geval in de opvraging van de volgende gegevens :
1° de gegevens van de exploitant;
2° de gegevens van de persoon die de melding doet;
3° de identificatie van de grond waar de risico-inrichting gevestigd was;
4° de verwijzing naar het verslag van het laatst uitgevoerde oriënterend bodemonderzoek of oriënterend en beschrijvend bodemonderzoek;
5° de datum van de sluiting of voorgenomen sluiting van de risico-inrichting;
6° gegevens op basis waarvan kan worden bepaald of krachtens het Bodemdecreet voor de sluiting van de risico-inrichting geen nieuw oriënterend bodemonderzoek moet worden uitgevoerd;
7° het bewijs van lastgeving als de exploitant niet de melding doet.
```

### flemish-vlarebo-2007 p-3b651ae05f059a743c466d68 (context by lk-dd477420-44e1-4085-8ac1-1c6a67433987)

```text
De risicogrond kan overgedragen worden als de OVAM haar beslissing heeft meegedeeld dat aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, voldaan is, en dat de afwijking vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, niet van toepassing is.
```

### flemish-vlarebo-2007 p-65e8bf9e35721e3e66d14632 (cited by lk-dd477420-44e1-4085-8ac1-1c6a67433987)

```text
In geval van openbare verkoop van een risicogrond waarbij de verwerver met toepassing van artikel 147 de uitvoering van de verplichtingen overneemt, kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen, vermeld in artikel 104, § 2, 2° en 3°, van het Bodemdecreet of artikel 109, § 2, 2° en 3° van het Bodemdecreet, heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld. Hetzelfde geldt voor de verplichtingen, vermeld in artikel 115, § 4, van het Bodemdecreet, in geval van openbare verkoop van een risicogrond door de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-101096c59b3923db0f05d1e8 (context by lk-dd477420-44e1-4085-8ac1-1c6a67433987)

```text
Het verslag van het waterbodemonderzoek dat uitgevoerd is krachtens artikel 124, § 1, van het Bodemdecreet, wordt binnen een termijn van dertig dagen na het afsluiten ervan bij de OVAM ingediend.
```

### flemish-soil-decree-2006 p-935153af3461d9e9d7bda7d5 (context by lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a)

```text
§ 3. Binnen een termijn van zestig dagen na de ontvangst van alle documenten, vermeld in § 2, spreekt de OVAM zich uit over het verzoek tot toepassing van de versnelde overdrachtsprocedure.
Als de OVAM zich niet binnen de termijn van zestig dagen heeft uitgesproken, kan de overdracht plaatsvinden, met behoud van de mogelijkheid om de andere bepalingen van dit decreet later toe te passen.
```

### flemish-soil-decree-2006 p-d76d07c7466737d8f38e671d (cited by lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a)

```text
§ 4. Als uit het verslag van beschrijvend bodemonderzoek, uit het verslag van oriënterend en beschrijvend bodemonderzoek of uit het grondeninformatieregis-ter blijkt dat de grond is aangetast door een nieuwe bodemverontreinging die de bodemsaneringsnormen overschrijdt, door een ernstige historische bodemverontreiniging of door een gemengde bodemverontreiniging die de bodemsaneringsnormen overschrijdt dan wel een ernstige bodemverontreiniging vormt naargelang de toepasselijke regeling krachtens de bepalingen van artikel 27, kan de overdracht niet plaatsvinden vooraleer de verwerver :
1° jegens de OVAM de verbintenis heeft aangegaan om een bodemsaneringsproject op te stellen en de verdere bodemsanering en de eventuele nazorg uit te voeren;
2° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van zijn verplichtingen overeenkomstig 1°. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld.
De verplichting om de bodemsanering en de eventuele nazorg uit te voeren, moet voldaan worden overeenkomstig de voorwaarden van de eenzijdige verbintenis, vermeld in het eerste lid, 1°.
```

### flemish-soil-decree-2006 p-4354cc07d9f506ab2132af49 (context by lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a)

```text
§ 5. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 3 beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-a7875f9fbc44ea3c2faffa0c (context by lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a)

```text
§ 3. Binnen een termijn van zestig dagen na de ontvangst van alle documenten, vermeld in § 2, spreekt de OVAM zich uit over het verzoek tot toepassing van de versnelde overdrachtsprocedure.
Als de OVAM zich niet binnen de termijn van zestig dagen heeft uitgesproken, kan de overdracht plaatsvinden, met behoud van de mogelijkheid om de andere bepalingen van dit decreet later toe te passen.
```

### flemish-soil-decree-2006 p-6bddb95a6315a00554fe5ad1 (cited by lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a)

```text
§ 4. Als uit het verslag van beschrijvend bodemonderzoek, uit het verslag van oriënterend en beschrijvend bodemonderzoek of uit het grondeninformatieregis-ter blijkt dat de grond is aangetast door een nieuwe bodemverontreinging die de bodemsaneringsnormen overschrijdt, door een ernstige historische bodemverontreiniging of door een gemengde bodemverontreiniging die de bodemsaneringsnormen overschrijdt dan wel een ernstige bodemverontreiniging vormt naargelang de toepasselijke regeling krachtens de bepalingen van artikel 27, kan de overdracht niet plaatsvinden vooraleer de verwerver :
1° jegens de OVAM de verbintenis heeft aangegaan om een bodemsaneringsproject op te stellen en de verdere bodemsanering en de eventuele nazorg uit te voeren;
2° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van zijn verplichtingen overeenkomstig 1°. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld.
De verplichting om de bodemsanering en de eventuele nazorg uit te voeren, moet voldaan worden overeenkomstig de voorwaarden van de eenzijdige verbintenis, vermeld in het eerste lid, 1°.
```

### flemish-soil-decree-2006 p-9c5841468eeecdca3adcfbcc (context by lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a)

```text
§ 5. ...
```

### flemish-vlarebo-2007 p-4904b2337effea02cafe27ec (context by lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d)

```text
De minister bepaalt welke kennisgevingen, meldingen, verzendingen en procedures in het kader van het Bodemdecreet en dit besluit digitaal kunnen worden gedaan of verlopen conform de regels die hij vaststelt.
```

### flemish-vlarebo-2007 p-db81d485ae02e4900589b970 (cited by lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d)

```text
Bij de evaluatie van de beste beschikbare technieken die geen overmatige kosten met zich meebrengen, moet rekening worden gehouden met al de volgende elementen :
1° de verschillende lokaal-milieuhygiënische criteria van de beschouwde technieken, zoals :
a) de mate waarin de decretale doelstellingen behaald worden;
b) de totale vuilvrachtvermindering;
c) de rechtstreekse emissie naar andere milieucompartimenten;
d) de tijd die nodig is om de bodem te saneren, rekening houdend met eventueel geldende beleidsdoelstellingen;
2° de verschillende regionaal/globaal-milieuhygiënische criteria van de beschouwde technieken, zoals :
a) het verbruik van grondstoffen en gerecycleerde materialen;
b) de productie van niet-herbruikbaar afval tijdens de sanering;
3° de verschillende technische en maatschappelijke criteria van de beschouwde technieken, zoals :
a) de mogelijke hinder voor de omgeving tijdens de sanering;
b) de eventuele beperkingen op het gebruik van de grond na de bodemsanering;
c) de mate waarin bij de uitvoering onbedoelde schade kan worden vermeden;
d) de noodzakelijke maatregelen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;
4° de kosten van de uitvoering van de bodemsanering en de eventuele bijkomende kosten die gekoppeld zijn aan de restverontreiniging.
```

### flemish-vlarebo-2007 p-a8969f1c5ffec58f557c8391 (context by lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d)

```text
Bij de beoordeling van het feit of de eigenaar al dan niet op de hoogte was of op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving, vermeld in artikel 12, § 2, 3°, en artikel 23, § 2, 3°, van het Bodemdecreet, wordt in het bijzonder rekening gehouden met de volgende elementen :
1° het tijdstip van de verwerving;
2° vermeldingen of aanwijzingen in de aankoopakte;
3° de hoedanigheid van de eigenaar;
4° de ervaring of beroepskennis van de eigenaar;
5° de aard, de zintuiglijke waarneembaarheid of de algemene bekendheid van de bodemverontreiniging;
6° de aard van de inrichting die aanleiding heeft gegeven tot de bodemverontreiniging;
7° de toestand van en de voorkennis over de verontreinigde grond;
8° beschikbare documenten met betrekking tot de verontreinigde grond;
9° de verwerving van de verontreinigde risicogrond zonder oriënterend bodemonderzoek op grond van artikel 102, § 1, derde lid, van het Bodemdecreet.
```

### flemish-soil-decree-2006 p-f247e1779c97bf6574f7acfd (context by lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d)

```text
§ 5. Als de bodemverontreiniging omwille van haar bijzondere aard niet aan richtwaarden voor de bodemkwaliteit kan worden getoetst, wordt het saneringsdoel, vermeld in artikel 21, § 1, gehanteerd. De bepalingen van § 4 zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-e275cfbb905878e7f39d649c (cited by lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d)

```text
§ 6. De selectie van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, gebeurt onafhankelijk van de financiële draagkracht van de saneringsplichtige. De Vlaamse Regering kan bepalen met welke elementen in concreto rekening moet worden gehouden bij de evaluatie van de beste beschikbare technieken die geen overmatige kosten met zich meebrengen.
```

### flemish-soil-decree-2006 p-b6901bd5a748ba38dd8bdf1d (context by lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d)

```text
§ 1. Bodemsanering is er bij historische bodemverontreiniging op gericht om te vermijden dat de bodemkwaliteit een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen.
Ingeval de grond in het kader van een voorlopig vastgesteld ontwerp van plan van aanleg, ruimtelijk uitvoeringsplan of projectbesluit een andere bestemming krijgt, wordt de bodemsanering er op gericht te vermijden dat de bodemkwaliteit een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu binnen deze toekomstige bestemming.
```

### flemish-vlarebo-2007 p-5da8412794125b5c6e9a2544 (context by lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d)

```text
De bodemsaneringsnormen, vermeld in artikel 9, § 1, van het Bodemdecreet, worden vastgesteld in bijlage IV, gevoegd bij dit besluit.
```

### flemish-vlarebo-2007 p-86a906bcc3f21110dbc27e79 (cited by lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d)

```text
De nadere regels voor de afweging van de verschillende technieken worden bepaald in de standaardprocedure, vermeld in artikel 47, § 2, van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-de52515231a2a62347fb428d (context by lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d)

```text
Het bodemsaneringsproject is onontvankelijk als de kennisgeving van het bodemsaneringsproject niet conform de bepalingen van artikel 77 is.
Het bodemsaneringsproject is onvolledig als het bodemsaneringsproject niet minstens de gegevens, vermeld in artikel 78, bevat.
```

