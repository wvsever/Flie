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
  "detail": "run by the remote factory executor at c0d27480b0ca29839d7b0b47fb14a5bc5466f38c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at c0d27480b0ca29839d7b0b47fb14a5bc5466f38c"
 }
]
```

## lk-066c797f-b3a8-4191-98f5-20db1a5a77a1

- inputSha256: `23be62c6e7cb3f699303f6309e40b4b649b8ce5e84921810b07b1af08995885f`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8875e1801c927d596c64b197 (context), flemish-permit-free-acts-decree-2010-07-16/p-cc97b77cfc8a04a3df02d513 (cited), flemish-permit-free-acts-decree-2010-07-16/p-5e852954790032a399c3d2f7 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c3f15c4b9fc86725c1d9fe40 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-241d78e420519f38a6642a94 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c31a0b43a5a54e9b870430c0 (context), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (cited), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-066c797f-b3a8-4191-98f5-20db1a5a77a1","kind":"exception","title":"Permit-free acts decree art. 2.1, 8°, with art. 2.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted dwellings no environmental permit for urban-development acts is needed to place non-covered constructions (constructions without building volume at most 1.5 m above ground level) in the side and rear garden, placed at least 1 m from the plot boundary or against an existing party wall, if their total area, including all existing non-covered constructions in side and rear garden, does not exceed 80 m² and the rainwater falling on them is not drained off the property; the overflow of a swimming pool may be connected to the sewer; from 1 March 2026 the item does not cover above-ground parts of heat pumps and air conditioners (item 8°/1 governs those); the acts are carried out entirely within 30 m of the dwelling and not in a spatially vulnerable area other than a park area, with no permit-bound change of function and no change in the number of dwelling units","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"8° [2 de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt [5 en voor zover het hemelwater dat op de niet-overdekte constructies valt, [6 niet wordt afgevoerd van het eigen terrein]6 ]5]2."},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-cc97b77cfc8a04a3df02d513","quote":"6° niet-overdekte constructies : constructies zonder bouwvolume waarvan de hoogte beperkt is tot 1,5 meter boven het maaiveld;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"[6 De overloop van een zwembad mag worden aangesloten op de riolering]6. [7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;"},{"id":"e5","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-241d78e420519f38a6642a94","versionId":"1539327","versionStart":"2026-03-01","quote":"5° aan punt 8° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s;”;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>\n(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;\n3° het aantal woongelegenheden blijft ongewijzigd;"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"[6 8° /1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [7 in de tuin, op een gevel of op een plat dak]7, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]6"}],"actor":{"text":"Owner of a mainly permitted or deemed-permitted dwelling and the landscaper or builder placing terraces or other non-covered constructions.","evidenceIds":["e1","e2"]},"action":{"text":"May place non-covered constructions in the side and rear garden without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Non-covered constructions are constructions without building volume whose height is at most 1.5 m above ground level (art. 1.1, 6°).","evidenceIds":["e3"]},{"text":"Placed in the side or rear garden at least 1 m from the plot boundary or against an existing party wall; total area at most 80 m² including all existing non-covered constructions in side and rear garden; rainwater falling on them is not drained off the property; the overflow of a swimming pool may be connected to the sewer.","evidenceIds":["e2","e4"]},{"text":"Carried out entirely within a radius of 30 m of the mainly permitted or deemed-permitted residential dwelling or business dwelling concerned (art. 2.2, 1°).","evidenceIds":["e7"]},{"text":"No permit-bound change of function is made and the number of dwelling units stays unchanged (art. 2.2, 2° and 3°).","evidenceIds":["e9"]}],"exceptions":[{"text":"Not exempt in a spatially vulnerable area, except a park area (art. 2.2, 5°).","evidenceIds":["e8"]},{"text":"Item 8° does not cover the placement of above-ground parts of heat pumps and air conditioners; these are exempt only under art. 2.1, 8°/1 (in the garden, on a façade or on a flat roof, at least two metres from the plot boundary or against an existing party wall; see lk-e489ebb4-2828-40d3-a12a-55dbeb88015f).","evidenceIds":["e4","e5","e10"]}],"timing":[{"text":"The heat-pump and air-conditioner exclusion applies from 1 March 2026 (art. 2, 5°, of the decree of 6 February 2026); the swimming-pool overflow sentence dates from the amendment in force on 24 August 2024, according to the Justel footnotes.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"1.5 m maximum height; 1 m from the plot boundary; 80 m² total; 30 m radius.","evidenceIds":["e3","e2","e7"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 2.1 from 5 September 2026 and of art. 2.2 from 1 March 2026, each with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","'Spatially vulnerable area' (ruimtelijk kwetsbaar gebied) is not defined in art. 1.1 of this decree; the Flemish Spatial Planning Code defines 'ruimtelijk kwetsbare gebieden' in art. 1.1.2, 10°, for the application of that codex (archived vcro-codex, p-cbd7e860d2a5a3d63def2606), and its list includes park areas (parkgebieden). That the decree uses this definition is a reading, not stated in the decree.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-44311a43-16ed-4519-bd6e-ccdd6460d09f, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined seven exemptions of art. 2.1 (items 5° to 11°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 2.1, 8° (non-covered constructions in side and rear garden). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44311a43-16ed-4519-bd6e-ccdd6460d09f","evidenceIds":["e2"],"note":"Atomic successor: art. 2.1, 8° (non-covered constructions in side and rear garden)."}]}
```

## lk-37cb372c-0554-4b59-9651-c1fc3e6b0210

- inputSha256: `deff210b7cd6b39abb7d4ec5ebc39248ea41f180b9431a43f92e5a2821a35246`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-3709dc3476f70a80f8c7b245 (context), flemish-permit-free-acts-decree-2010-07-16/p-a849d529521069655837167a (cited), flemish-permit-free-acts-decree-2010-07-16/p-b230a92c460bcded3c909a33 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8a1a9646209826ab67b87e4e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37cb372c-0554-4b59-9651-c1fc3e6b0210","kind":"exception","title":"Permit-free acts decree art. 6.1, 4° (Justel text updated to 26 November 2026): no environmental permit for urban-development acts is needed to fell tall trees that are part of land-use systems combining tree growing with agriculture on the same land, applied on a parcel of agricultural land referred to in art. 2, 12°, of the decree of 22 December 2006, where the registration via the combined application (verzamelaanvraag) and the planting of the trees took place after 1 June 2012","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"Art. 6.1.Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"4° het vellen van hoogstammige bomen die deel uitmaken van systemen voor grondgebruik waarbij de teelt van bomen wordt gecombineerd met landbouw op dezelfde grond, toegepast op een perceel landbouwgrond als vermeld in artikel 2, 12°, van het decreet van 22 december 2006 houdende inrichting van een gemeenschappelijke identificatie van landbouwers, exploitaties en landbouwgrond in het kader van het meststoffenbeleid en van het landbouwbeleid en waarvan de aanmelding via de verzamelaanvraag en het aanplanten van de bomen is gedaan na 1 juni 2012;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"[4 In het eerste lid wordt verstaan onder hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft.]4"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b230a92c460bcded3c909a33","quote":"(4)<BVR 2024-06-07/26, art. 12, 021; Inwerkingtreding : 24-08-2024>"}],"actor":{"text":"The farmer or whoever fells the agroforestry trees; the item names no actor.","evidenceIds":["e2"]},"action":{"text":"May fell the trees described in this item without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The trees are part of a land-use system combining tree growing with agriculture on the same land, on a parcel of agricultural land within art. 2, 12°, of the decree of 22 December 2006; both the registration via the combined application and the planting of the trees took place after 1 June 2012.","evidenceIds":["e2"]}],"timing":[{"text":"According to the Justel footnotes, the definition of tall tree in art. 6.1, second paragraph, dates from the amendment marked (4), in force on 24 August 2024.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Tall tree (hoogstammige boom): a tree with a trunk circumference of one metre at a height of one metre above ground level (art. 6.1, second paragraph).","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 6.1 from 1 March 2026 with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","Forest, nature and species-protection rules (Forest Decree, Nature Decree, breeding-season restrictions), the definition of forest and municipal tree regulations were not researched and may still apply.","The decree of 22 December 2006 (art. 2, 12°) and the combined-application rules were not read.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined seven exemptions of art. 6.1 (items 1° to 7°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 6.1, 4° (agroforestry systems). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf","evidenceIds":["e2"],"note":"Atomic successor: art. 6.1, 4° (agroforestry systems)."}]}
```

## lk-37e9d586-bb62-4535-84c5-998610ba3c5e

- inputSha256: `d4f97d0d1e5ba655e312f9244687b96f5df55ff941ac020b8db04367348f0bba`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-5e852954790032a399c3d2f7 (context), flemish-permit-free-acts-decree-2010-07-16/p-32e33dc16e3d55ae29dc54c0 (cited), flemish-permit-free-acts-decree-2010-07-16/p-f4fca4e60d9b76ab34f1a436 (cited), flemish-permit-free-acts-decree-2010-07-16/p-7586c4a72d68980d67d91330 (cited), flemish-permit-free-acts-decree-2010-07-16/p-a1b569eaf483168d9cd65c91 (cited), flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (cited), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (context), flemish-permit-government-decree-2015/p-7ca809d0683194046d32f895 (context), flemish-permit-government-decree-2015/p-c0164bf024c85d4d3b0c00c9 (cited), flemish-permit-government-decree-2015/p-f9552c33c2fc2862b760b576 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-d7a4fccf269555d4f8f83cd0 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-03c47f66de1acf65fdf8a19a (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-f0429990d80e1b406a810b27 (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-e5f92665e9bd4c39ee58ae73 (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-b41d391572d3f468a95d5425 (cited), flemish-permit-free-acts-amendment-decree-2016-07-15/p-fff6dbcbbd1b6f0504f76b6b (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-f5e1dfb8ffe3504d59ace167 (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-b64ca42d38b6b67f6895f3df (cited), flemish-permit-free-acts-amendment-decree-2016-07-15/p-cc44b9d31c668224be67d042 (context), vcro-codex/p-60d43bc6973bd5f55f1a3a30 (context), vcro-codex/p-0b1ebeed58d3a71c17d879b1 (cited), vcro-codex/p-598982f71e4140d4a06dc4f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37e9d586-bb62-4535-84c5-998610ba3c5e","kind":"exception","title":"Permit-free acts decree of 16 July 2010, arts. 1.2 to 1.6 (Justel text updated to 26 November 2026): the exemptions apply without prejudice to other rules, in particular on protected monuments, town- and villagescapes, cultural-historical landscapes, archaeological sites and archaeology; only insofar as the acts do not conflict with the prescriptions and express permit conditions named in art. 1.3 (regional, provincial or municipal urban-development regulations and the express conditions of environmental permits for urban-development acts, as the Codex Vlaanderen text and both amending decrees read; the Justel consolidation misplaces the 2015 replacement), nor with municipal spatial implementation plans, special plans of aanleg or subdivision permits (verkavelingsvergunningen) or environmental permits for subdividing land less than fifteen years old that are not on the municipal list drawn up under art. 4.4.1, § 3, of the Flemish Spatial Planning Code; they never apply to acts requiring an EIA, appropriate assessment or mobility study, nor to acts wholly or partly in the five-metre strip from the top of the bank of classified watercourses (and their bed), servitude zones along ditches of general interest or delineated riparian zones, unless carried out by, on behalf of or with the approval or authorisation of the manager of the watercourse or ditch or concerning demolition under chapter 13","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-32e33dc16e3d55ae29dc54c0","quote":"Art. 1.2. De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, [1 cultuurhistorische]1 landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt [2 , en de regelgeving inzake archeologie]2."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f4fca4e60d9b76ab34f1a436","quote":"Art. 1.3.De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van [1 gewestelijke, provinciale of gemeentelijke]1 [2 omgevingsvergunningen voor stedenbouwkundige handelingen]2, of met de uitdrukkelijke voorwaarden van stedenbouwkundige vergunningen."},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-7586c4a72d68980d67d91330","quote":"Art. 1.4.De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, [1 ...]1 bijzondere plannen van aanleg of [3 minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden]3 die niet opgenomen zijn in de gemeentelijke lijst"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a1b569eaf483168d9cd65c91","quote":"zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt."},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:\n1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;\n2° de erfdienstbaarheidszone langs grachten van algemeen belang"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"3° een afgebakende oeverzone"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4."},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c0164bf024c85d4d3b0c00c9","versionId":"1284443","versionStart":"2017-02-23","quote":"In artikel 1.3 van hetzelfde besluit worden de woorden \"stedenbouwkundige vergunningen\" vervangen door de woorden \"omgevingsvergunningen voor stedenbouwkundige handelingen\"."},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-03c47f66de1acf65fdf8a19a","versionId":"1285442","versionStart":"2017-02-23","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen."},{"id":"e11","sourceId":"flemish-permit-free-acts-amendment-decree-2016-07-15","passageId":"p-b41d391572d3f468a95d5425","versionId":"1299003","versionStart":"2016-09-29","quote":"In artikel 1.3 van hetzelfde besluit wordt tussen de woorden \"de voorschriften van\" en de woorden \"stedenbouwkundige verordeningen\" de woorden \"gewestelijke, provinciale of gemeentelijke\" ingevoegd."},{"id":"e12","sourceId":"flemish-permit-free-acts-amendment-decree-2016-07-15","passageId":"p-b64ca42d38b6b67f6895f3df","versionId":"1298999","versionStart":"2016-09-29","quote":"(zie ook de verduidelijking van het begrip verordeningen in artikel 1.3, waardoor niet enkel gemeentelijke verordeningen nageleefd moeten worden, maar ook gewestelijke en provinciale)"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-7586c4a72d68980d67d91330","quote":"minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden]3 die niet opgenomen zijn in de gemeentelijke lijst, opgemaakt in toepassing van artikel 4.4.1, § 3 van de Vlaamse Codex Ruimtelijke Ordening."},{"id":"e14","sourceId":"vcro-codex","passageId":"p-0b1ebeed58d3a71c17d879b1","versionId":"1510518","versionStart":"2026-03-01","quote":"Handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt, worden uitgesloten van de lijst van handelingen waarvoor in afwijking van artikel 4.2.1 geen omgevingsvergunning voor stedenbouwkundige handelingen vereist is."}],"actor":{"text":"Anyone relying on an exemption of the decree (building owner, contractor) for urban-development acts in Flanders.","evidenceIds":["e1","e4"]},"action":{"text":"Can rely on an exemption only within these general limits; outside them, a permit or other authorisation may still be needed.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Other rules still apply, in particular heritage permissions (protected monuments, townscapes, landscapes, archaeological sites) and archaeology rules.","evidenceIds":["e1"]},{"text":"The acts must not conflict with the prescriptions of regional, provincial or municipal urban-development regulations (stedenbouwkundige verordeningen), nor with the express conditions of environmental permits for urban-development acts. This is the wording of the Codex Vlaanderen text (version from 23 February 2017) and follows from the two amending articles: art. 2 of the decree of 15 July 2016 inserts \"gewestelijke, provinciale of gemeentelijke\" before \"stedenbouwkundige verordeningen\" (its explanatory report: not only municipal but also regional and provincial regulations must be respected), and art. 664 of the decree of 27 November 2015 replaces \"stedenbouwkundige vergunningen\" by \"omgevingsvergunningen voor stedenbouwkundige handelingen\". The Justel consolidation instead shows the 2015 replacement in place of \"stedenbouwkundige verordeningen\" and keeps \"stedenbouwkundige vergunningen\" at the end; it departs from both amending instruments.","evidenceIds":["e2","e9","e10","e11","e12"]},{"text":"The acts must not conflict with municipal spatial implementation plans, special plans of aanleg, or subdivision permits (verkavelingsvergunningen) or environmental permits for subdividing land (omgevingsvergunningen voor het verkavelen van gronden) less than fifteen years old that are not on the municipal list drawn up under art. 4.4.1, § 3, of the Flemish Spatial Planning Code.","evidenceIds":["e3","e13"]}],"exceptions":[{"text":"The decree does not apply to acts for which an EIA, an appropriate assessment or a mobility study must be drawn up. VCRO art. 4.2.3, second paragraph (Codex version from 1 March 2026), likewise excludes acts needing an EIA, an appropriate assessment or a mobility study from the list of permit-free acts.","evidenceIds":["e4","e14"]},{"text":"The decree does not apply to acts wholly or partly in the five-metre strip from the top of the bank of classified watercourses (and in their bed), in servitude zones along ditches of general interest or in delineated riparian zones.","evidenceIds":["e5","e6"]},{"text":"It does apply there to acts carried out by, on behalf of or with the approval or authorisation of the watercourse or ditch manager, and to demolition under chapter 13.","evidenceIds":["e7"]}],"timing":[{"text":"The current wording of art. 1.6 dates from an amendment in force on 1 January 2025.","evidenceIds":["e8"]}],"quantities":[{"text":"Five-metre strip along classified watercourses; subdivision permits less than fifteen years old.","evidenceIds":["e3","e5"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation (flemish-permit-free-acts-decree-2010-07-16-codex) lists the versions of arts. 1.2 to 1.6 with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","Arts. 1.2, 1.3 and 1.4 (p-32e33dc16e3d55ae29dc54c0, p-f4fca4e60d9b76ab34f1a436, p-7586c4a72d68980d67d91330) are outside this batch and cited as context; art. 1.2 shows one amendment with entry into force 'onbepaald'.","VCRO art. 4.2.3 was read (archived vcro-codex, p-0b1ebeed58d3a71c17d879b1); VCRO art. 4.4.1, § 3, and the Integrated Water Policy Decree definitions were not read.","Art. 1.3 settled on 10 December 2026: the Codex Vlaanderen consolidation (flemish-permit-free-acts-decree-2010-07-16-codex, p-03c47f66de1acf65fdf8a19a), art. 2 of the amending decree of 15 July 2016 (flemish-permit-free-acts-amendment-decree-2016-07-15, p-b41d391572d3f468a95d5425, with its report p-b64ca42d38b6b67f6895f3df) and art. 664 of the decree of 27 November 2015 agree; the Justel wording (p-f4fca4e60d9b76ab34f1a436) is an error of that consolidation and is not followed. Arts. 1.2 and 1.4 to 1.6 read the same in both consolidations.","This is the companion proposition on arts. 1.2 to 1.6 that the other propositions on this decree refer to.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723), the art. 1.4 condition now names both kinds of subdivision permit and the municipal list of art. 4.4.1, § 3, VCRO (e13), and the title names the manager of the watercourse or ditch, as art. 1.6, second paragraph, reads. The art. 1.3 conclusion is unchanged. The general limits stay in this one companion record, which the other records of this decree cite.","LR5 improvement 2026-12-23: after a blind Opus final review (claude-w25-rev-a), the art. 1.5 exclusion now also cites VCRO art. 4.2.3, second paragraph, and the currency limitation records that the Codex versions of arts. 1.2 to 1.6 have no end date and no future version.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b

- inputSha256: `318bf40e0f5f256c96ce61dfe0ddce9f6455c09bbb95ad7faee10cd5c1de2f15`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (context), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (cited), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (context), flemish-permit-free-acts-decree-2010-07-16/p-8875e1801c927d596c64b197 (context), flemish-permit-free-acts-decree-2010-07-16/p-cc97b77cfc8a04a3df02d513 (cited), flemish-permit-free-acts-decree-2010-07-16/p-5e852954790032a399c3d2f7 (context), flemish-permit-free-acts-decree-2010-07-16/p-51fa6ccb0346625a154e420b (context), flemish-permit-free-acts-decree-2010-07-16/p-2a12e8585c34d665e399bc17 (cited), flemish-permit-free-acts-decree-2010-07-16/p-4e6044e291c217e782837ec3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b","kind":"exception","title":"Permit-free acts decree art. 2.1, 9°, with art. 2.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted dwellings no environmental permit for urban-development acts is needed to place in the front garden the strictly necessary access and driveway to the building, if the rainwater falling on it is not drained off the property; the exemption does not cover covering or piping ditches and watercourses, except covering or piping a road ditch (baangracht) referred to in art. 12/1.3; the acts are carried out entirely within 30 m of the dwelling, with no permit-bound change of function and no change in the number of dwelling units","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"9° [6 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [7 vermeld in artikel 12/1.3]7]6]4;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;\n3° het aantal woongelegenheden blijft ongewijzigd;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-cc97b77cfc8a04a3df02d513","quote":"[4 3° /0 baangracht: een gracht die parallel loopt met een weg en als prioriteit heeft het hemelwater van de weg [5 ...]5 op te vangen, te infiltreren en af te voeren en die geen ingedeelde waterloop is;]4"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2a12e8585c34d665e399bc17","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het aanbrengen van maximaal één overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter. De lengtebeperking geldt niet als de overwelving gebeurt ten behoeve van de aanleg van vrijliggende fietspaden."}],"actor":{"text":"Owner of a mainly permitted or deemed-permitted dwelling and the landscaper or builder laying the access or driveway.","evidenceIds":["e1","e2"]},"action":{"text":"May lay the strictly necessary front-garden access and driveway without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only the strictly necessary access to and driveway to the building, in the front garden; the rainwater falling on it is not drained off the property.","evidenceIds":["e2"]},{"text":"Carried out entirely within a radius of 30 m of the mainly permitted or deemed-permitted residential dwelling or business dwelling concerned (art. 2.2, 1°).","evidenceIds":["e3"]},{"text":"No permit-bound change of function is made and the number of dwelling units stays unchanged (art. 2.2, 2° and 3°).","evidenceIds":["e4"]}],"exceptions":[{"text":"The exemption does not apply to covering or piping ditches and watercourses, except covering or piping a road ditch (baangracht) referred to in art. 12/1.3; a road ditch is a ditch running parallel to a road whose priority is to collect, infiltrate and drain the road's rainwater and that is not a classified watercourse (art. 1.1, 3°/0). Art. 12/1.3 exempts at most one covering or piping of a road ditch per property, at most five metres long (the length limit does not apply when the covering serves the construction of separate cycle paths), with a minimum internal diameter of 400 millimetres.","evidenceIds":["e2","e5","e6"]}],"quantities":[{"text":"30 m radius.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 2.1 from 5 September 2026 and of art. 2.2 from 1 March 2026, each with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-44311a43-16ed-4519-bd6e-ccdd6460d09f, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined seven exemptions of art. 2.1 (items 5° to 11°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 2.1, 9° (front-garden access and driveway). Quotations re-checked against the archived Justel text. The original keeps its text and history.","LR5 improvement 2026-12-24: after a blind Opus initial review (claude-w25-rev-a, package lp-a3e832f6bd45509df9e81ed2), the road-ditch carve-back now states the limits of art. 12/1.3 (one covering or piping per property, at most 5 m long except for separate cycle paths, at least 400 mm internal diameter), checked against the archived Justel text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44311a43-16ed-4519-bd6e-ccdd6460d09f","evidenceIds":["e2"],"note":"Atomic successor: art. 2.1, 9° (front-garden access and driveway)."}]}
```

## lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee

- inputSha256: `ce7827fa742c85eabf3fd8164157f224ec3a47482665620d8e83623e90ed469e`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-ed5e1ae7866cf652e1b9ccb1 (context), flemish-permit-free-acts-decree-2010-07-16/p-d99b55289ffa103f47c16146 (cited), flemish-permit-free-acts-decree-2010-07-16/p-415c8a8feaa7de46905f3b29 (context), flemish-permit-free-acts-decree-2010-07-16/p-8875e1801c927d596c64b197 (context), flemish-permit-free-acts-decree-2010-07-16/p-cc97b77cfc8a04a3df02d513 (cited), flemish-permit-free-acts-decree-2010-07-16/p-5e852954790032a399c3d2f7 (context), vcro-codex/p-261f462533f1b4e97905c671 (context), vcro-codex/p-cbd7e860d2a5a3d63def2606 (cited), vcro-codex/p-18adde10734ce595d8e147f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee","kind":"exception","title":"Permit-free acts decree art. 7.2 (Justel text updated to 26 November 2026): no urban-development permit is needed for the temporary placement of constructions other than advertising devices if, on the same property (adjoining cadastral parcels of the same owner count as one property), a maximum of four periods of thirty consecutive days per calendar year is not exceeded (each period starts on the first day of placement and periods do not overlap), the placement is not in a spatially vulnerable area other than a park area, it does not jeopardise the general zoning of the area, and it involves no deforestation, change of vegetation or small landscape elements, significant relief change or change of water bodies","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d99b55289ffa103f47c16146","quote":"is niet nodig voor de tijdelijke plaatsing van constructies, met uitzondering van publiciteitsinrichtingen, op voorwaarde dat aan de volgende voorwaarden voldaan is :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d99b55289ffa103f47c16146","quote":"1° [2 op hetzelfde goed wordt een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschreden. Op de eerste dag van de plaatsing van de constructie begint de periode van dertig dagen te lopen, ongeacht of de constructie de volle dertig dagen geplaatst blijft. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;]2"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d99b55289ffa103f47c16146","quote":"2° de plaatsing gebeurt niet in een ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;\n3° de constructies brengen de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;\n4° de plaatsing gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.]1"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-cc97b77cfc8a04a3df02d513","quote":"4° het goed : het kadastrale perceel of de kadastrale percelen waarop de handelingen betrekking hebben, of, voor de percelen zonder kadastraal nummer, de grond of de gronden waarop de handelingen betrekking hebben;[4 Hierbij worden de aangrenzende kadastrale percelen, die dezelfde eigenaar hebben, beschouwd als deel uitmakend van het goed]4;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d99b55289ffa103f47c16146","quote":"(1)<BVR 2014-01-17/15, art. 7, 004; Inwerkingtreding : 28-02-2014>\n(2)<BVR 2016-07-15/42, art. 21, 008; Inwerkingtreding : 29-09-2016>\n(3)<BVR 2015-11-27/29, art. 674, 009; Inwerkingtreding : 23-02-2017>"},{"id":"e6","sourceId":"vcro-codex","passageId":"p-cbd7e860d2a5a3d63def2606","versionId":"1548759","versionStart":"2026-08-20","quote":"10° ruimtelijk kwetsbare gebieden :\na) de volgende gebieden, aangewezen op plannen van aanleg :"},{"id":"e7","sourceId":"vcro-codex","passageId":"p-cbd7e860d2a5a3d63def2606","versionId":"1548759","versionStart":"2026-08-20","quote":"11) parkgebieden,"}],"actor":{"text":"Anyone temporarily placing constructions (for example a tent, stand or temporary unit) on a property, including a company setting up for an event or short job.","evidenceIds":["e1"]},"action":{"text":"May place temporary constructions, except advertising devices, without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1"]},"conditions":[{"text":"Not in a spatially vulnerable area (except park area); not jeopardising the general zoning of the area; no deforestation, change of vegetation or small landscape elements, significant relief change or change of water bodies. 'Spatially vulnerable area' is not defined in art. 1.1 of this decree; the Flemish Spatial Planning Code defines 'ruimtelijk kwetsbare gebieden' in art. 1.1.2, 10°, for the application of that codex, and its list of areas designated on plans of aanleg includes park areas (parkgebieden). That the decree uses this definition is a reading, not stated in the decree.","evidenceIds":["e3","e6","e7"]},{"text":"'The same property' (hetzelfde goed) is the cadastral parcel or parcels concerned (or, without cadastral number, the land concerned); adjoining cadastral parcels with the same owner count as part of the property (art. 1.1, 4°).","evidenceIds":["e2","e4"]}],"timing":[{"text":"At most four periods of thirty consecutive days per calendar year on the same property; each period starts on the first day of placement even if removed earlier; periods may follow each other but do not overlap.","evidenceIds":["e2"]},{"text":"According to the Justel footnotes, art. 7.2 was inserted by an amendment in force on 28 February 2014, the current wording of 1° (four periods of thirty consecutive days) dates from 29 September 2016 and the term 'omgevingsvergunning voor stedenbouwkundige handelingen' from 23 February 2017. The earlier wording of 1° was not reconstructed.","evidenceIds":["e5"]}],"quantities":[{"text":"Four periods of thirty days per calendar year.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Temporary acts needed to carry out permitted, notified or exempt works, and movable constructions during renovation or rebuilding, fall under art. 7.1 (first paragraph: lk-01c1d237-09a3-4152-9eee-3e3420ac79cd; second paragraph: lk-d1a78b41-8337-430f-99a5-f24cccc2fe61, the successors of the split record lk-ee178905-8769-4ce3-8812-a3e4156cf2e5), not under this article; art. 7.3 (temporary change of the main function of an existing building) is a separate exemption not stated here. The Council of State advice of 4 May 2010 (in this source, not normative) called the zoning condition of the draft art. 7.2, 3°, vague.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723), verified against arts. 1.1, 4°, 7.1, 7.2 and 7.3: added the definition of property from art. 1.1, 4° (adjoining parcels of the same owner count together), the amendment dates that the Justel footnotes give for art. 7.2, and the distinction from arts. 7.1 and 7.3. The four conditions of art. 7.2 are unchanged.","LR5 improvement 2026-12-23: after a blind Opus final review (claude-w25-rev-a), added the definition of spatially vulnerable areas in VCRO art. 1.1.2, 10° (archived vcro-codex, version from 20 August 2026, p-cbd7e860d2a5a3d63def2606), which lists park areas, as context for the first condition.","LR5 improvement 2026-12-24: the reference to the art. 7.1 companion now names the active successors lk-01c1d237-09a3-4152-9eee-3e3420ac79cd and lk-d1a78b41-8337-430f-99a5-f24cccc2fe61 of the split record lk-ee178905-8769-4ce3-8812-a3e4156cf2e5 (finding f1 of the blind Opus final review claude-w25-rev-b, package lp-8e09609e22f7115d53809a94).","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-5daba718-34eb-4ff9-8255-959e4361ede2

- inputSha256: `a6fb8a4b6eccbf4e9839461cdee6365892dc461e1ae6207748561c1f3d237a96`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-3709dc3476f70a80f8c7b245 (context), flemish-permit-free-acts-decree-2010-07-16/p-a849d529521069655837167a (cited), flemish-permit-free-acts-decree-2010-07-16/p-b230a92c460bcded3c909a33 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8a1a9646209826ab67b87e4e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5daba718-34eb-4ff9-8255-959e4361ede2","kind":"exception","title":"Permit-free acts decree art. 6.1, 7° (Justel text updated to 26 November 2026): no environmental permit for urban-development acts is needed to fell tall trees that are not part of a forest, on public domain, provided they are replanted in the immediate surroundings in the next planting season","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"Art. 6.1.Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"7° het vellen van hoogstammige bomen die geen deel uitmaken van een bos, op openbaar domein, mits in de onmiddellijke omgeving in het eerstvolgende plantseizoen een heraanplanting gebeurt.]1"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"[4 In het eerste lid wordt verstaan onder hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft.]4"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b230a92c460bcded3c909a33","quote":"(4)<BVR 2024-06-07/26, art. 12, 021; Inwerkingtreding : 24-08-2024>"}],"actor":{"text":"Whoever fells the trees on public domain, typically the public manager and its contractor; the item names no actor.","evidenceIds":["e2"]},"action":{"text":"May fell the trees described in this item without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The trees are not part of a forest and stand on public domain; replanting takes place in the immediate surroundings in the next planting season.","evidenceIds":["e2"]}],"timing":[{"text":"According to the Justel footnotes, the definition of tall tree in art. 6.1, second paragraph, dates from the amendment marked (4), in force on 24 August 2024.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Tall tree (hoogstammige boom): a tree with a trunk circumference of one metre at a height of one metre above ground level (art. 6.1, second paragraph).","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 6.1 from 1 March 2026 with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","Forest, nature and species-protection rules (Forest Decree, Nature Decree, breeding-season restrictions), the definition of forest and municipal tree regulations were not researched and may still apply.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined seven exemptions of art. 6.1 (items 1° to 7°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 6.1, 7° (public domain, with replanting). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf","evidenceIds":["e2"],"note":"Atomic successor: art. 6.1, 7° (public domain, with replanting)."}]}
```

## lk-bcaa8a46-2b3d-4b19-be6b-36e92857ac77

- inputSha256: `9499573caae25454eafc986f9abfab3b2cfc2c8239700260fe623315ce91e3d3`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-3709dc3476f70a80f8c7b245 (context), flemish-permit-free-acts-decree-2010-07-16/p-a849d529521069655837167a (cited), flemish-permit-free-acts-decree-2010-07-16/p-b230a92c460bcded3c909a33 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8a1a9646209826ab67b87e4e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bcaa8a46-2b3d-4b19-be6b-36e92857ac77","kind":"exception","title":"Permit-free acts decree art. 6.1, 5° (Justel text updated to 26 November 2026): no environmental permit for urban-development acts is needed to fell tall trees that are not part of a forest, by or at the request of the pipeline or network operator (leidingbeheerder), in the protected or reserved zone on either side of existing underground transport installations for gas or liquid, in the 25 m safety strip on either side of existing overhead high-voltage lines or in the five-metre safety strip on either side of existing underground high-voltage lines","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"Art. 6.1.Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"5° het vellen van hoogstammige bomen die geen deel uitmaken van een bos, door of op verzoek van de leidingbeheerder:\na) in de beschermde of voorbehouden zone aan weerszijden van bestaande ondergrondse vervoersinstallaties voor gas of vloeistof;\nb) in de veiligheidsstrook van 25 meter aan weerszijden van bestaande bovengrondse hoogspanningslijnen;\nc) in de veiligheidsstrook van vijf meter aan weerszijden van bestaande ondergrondse hoogspanningslijnen;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"[4 In het eerste lid wordt verstaan onder hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft.]4"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b230a92c460bcded3c909a33","quote":"(4)<BVR 2024-06-07/26, art. 12, 021; Inwerkingtreding : 24-08-2024>"}],"actor":{"text":"The pipeline or network operator (leidingbeheerder), or whoever fells the trees at its request.","evidenceIds":["e2"]},"action":{"text":"May fell the trees described in this item without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The trees are not part of a forest and are felled by or at the request of the operator, in one of: the protected or reserved zone on either side of existing underground gas or liquid transport installations; the 25 m safety strip on either side of existing overhead high-voltage lines; the five-metre safety strip on either side of existing underground high-voltage lines.","evidenceIds":["e2"]}],"timing":[{"text":"According to the Justel footnotes, the definition of tall tree in art. 6.1, second paragraph, dates from the amendment marked (4), in force on 24 August 2024.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Tall tree (hoogstammige boom): a tree with a trunk circumference of one metre at a height of one metre above ground level (art. 6.1, second paragraph).","evidenceIds":["e3"]},{"text":"Safety strips of 25 m (overhead lines) and 5 m (underground lines) on either side.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 6.1 from 1 March 2026 with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","Forest, nature and species-protection rules (Forest Decree, Nature Decree, breeding-season restrictions), the definition of forest and municipal tree regulations were not researched and may still apply.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined seven exemptions of art. 6.1 (items 1° to 7°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 6.1, 5° (pipeline and high-voltage strips, by or at the request of the operator). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf","evidenceIds":["e2"],"note":"Atomic successor: art. 6.1, 5° (pipeline and high-voltage strips, by or at the request of the operator)."}]}
```

## lk-bcc17fcf-ae68-457b-9ca0-db36a1a367c6

- inputSha256: `9045261faa287a8f8cef4d85c83425b619a346f23f4836356af36048ccf9bb1e`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-3709dc3476f70a80f8c7b245 (context), flemish-permit-free-acts-decree-2010-07-16/p-a849d529521069655837167a (cited), flemish-permit-free-acts-decree-2010-07-16/p-b230a92c460bcded3c909a33 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8a1a9646209826ab67b87e4e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bcc17fcf-ae68-457b-9ca0-db36a1a367c6","kind":"exception","title":"Permit-free acts decree art. 6.1, 3° (Justel text updated to 26 November 2026): no environmental permit for urban-development acts is needed to fell tall trees on land for which a management plan or management vision approved by the competent authority or administration under environmental and nature legislation exists, if the felling of the tall trees is included as an activity in that plan or vision","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"Art. 6.1.Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"3° het vellen van hoogstammige bomen, gelegen op terreinen waarvoor een door de bevoegde overheid of bevoegde administratie(s) goedgekeurd beheersplan of beheersvisie bestaat op basis van de milieu- en natuurwetgeving, als het vellen van de hoogstammige bomen als activiteit in dat beheersplan of beheersvisie is opgenomen;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"[4 In het eerste lid wordt verstaan onder hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft.]4"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b230a92c460bcded3c909a33","quote":"(4)<BVR 2024-06-07/26, art. 12, 021; Inwerkingtreding : 24-08-2024>"}],"actor":{"text":"Whoever fells the trees on land covered by the approved management plan or vision; the item names no actor.","evidenceIds":["e2"]},"action":{"text":"May fell the trees described in this item without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The land has a management plan or management vision approved by the competent authority or administration under environmental and nature legislation, and the felling of the tall trees is included as an activity in that plan or vision.","evidenceIds":["e2"]}],"timing":[{"text":"According to the Justel footnotes, the definition of tall tree in art. 6.1, second paragraph, dates from the amendment marked (4), in force on 24 August 2024.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Tall tree (hoogstammige boom): a tree with a trunk circumference of one metre at a height of one metre above ground level (art. 6.1, second paragraph).","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 6.1 from 1 March 2026 with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","Forest, nature and species-protection rules (Forest Decree, Nature Decree, breeding-season restrictions), the definition of forest and municipal tree regulations were not researched and may still apply.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined seven exemptions of art. 6.1 (items 1° to 7°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 6.1, 3° (felling included in an approved management plan or vision). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf","evidenceIds":["e2"],"note":"Atomic successor: art. 6.1, 3° (felling included in an approved management plan or vision)."}]}
```

## lk-c2687d0a-492a-4e32-97b2-782ba483e9da

- inputSha256: `25b2ee7ba4ff9fa99dfa7a25db7477bee2b9da6b26c2d5c6f9e77a1eacc736de`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-477e9be3f82bd2897ab5a1a6 (context), flemish-permit-free-acts-decree-2010-07-16/p-f52c36f1694baf6daa770830 (cited), flemish-permit-free-acts-decree-2010-07-16/p-0b1acf7eddd53505303ef8b3 (cited), flemish-permit-free-acts-decree-2010-07-16/p-aa137cd6d2f0c5231ed05703 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-f3dd292e2fedd6f569638292 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c76b5aa119c5162bef01dd2b (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-1b0e006bf276bf16a4b3df62 (context), vcro-codex/p-261f462533f1b4e97905c671 (context), vcro-codex/p-cbd7e860d2a5a3d63def2606 (cited), vcro-codex/p-18adde10734ce595d8e147f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c2687d0a-492a-4e32-97b2-782ba483e9da","kind":"exception","title":"Permit-free acts decree arts. 8.1 and 8.2 (Justel text updated to 26 November 2026): no urban-development permit is needed for re-arranging, in line with their function, only the following sites, whether or not fenced: public cemeteries; public parks, public green zones and publicly accessible zoos; recreation grounds, public or not; public railway domain if the number of tracks is not increased or tracks are re-arranged within existing track bundles; public carpool and park-and-ride car parks and Hoppin points; sports grounds; water-treatment sites including their installations; sites with underground or above-ground installations for producing, transporting and distributing drinking water, electricity or natural gas; airports if the take-off or landing runway is not changed; and motorway service areas; if no covered constructions over 100 m² or buildings over 40 m² are erected; only if the existing sites, buildings and pavements are mainly permitted, the site is not extended and existing buffer and green zones are kept, there is no permit-bound change of function, no demolition of buildings except under chapter 13, no spatially vulnerable area other than parks, no deforestation, significant relief change or change of water bodies, and rainwater falling on the buildings, constructions and pavements is not drained off the site; the 100 m² and 40 m² limits apply from 1 March 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"is niet nodig voor de herinrichting van de volgende [1 al dan niet omheinde]1 terreinen, als er [4 geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter]4 opgericht worden en als de herinrichting eigen is aan de functie van het terrein :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"6° terreinen voor waterzuivering, met inbegrip van de installaties;\n7° terreinen [1 ondergrondse of bovengrondse]1 met installaties voor de productie, het transport en de distributie van drinkwater, elektriciteit of aardgas;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0b1acf7eddd53505303ef8b3","quote":"1° de bestaande terreinen, gebouwen, constructies en verhardingen zijn hoofdzakelijk vergund of vergund geacht;\n2° het terrein wordt niet uitgebreid en de [7 bestaande buffer- en groenzones rond het terrein blijven behouden]7;\n3° er wordt geen vergunningsplichtige functiewijziging uitgevoerd;\n4° [4 de handelingen betreffen niet het slopen of verwijderen van gebouwen, met uitzondering van het slopen of verwijderen, vermeld in hoofdstuk 13]4;\n5° de handelingen zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;\n6° de handelingen gaan niet gepaard met een ontbossing, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.\n7° [3 [5 het hemelwater dat op de gebouwen, constructies en verhardingen valt, [6 wordt niet afgevoerd van het eigen terrein]6 ]5]3"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0b1acf7eddd53505303ef8b3","quote":"(7)<BVR 2026-02-06/03, art. 17, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"1° openbare begraafplaatsen,\n2° openbare parken, openbare groenzones en publiek toegankelijke dierentuinen;\n3° al dan niet openbare terreinen voor recreatie;\n4° [4 openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat]4;\n[3 4° /1 openbare carpoolparkings, park-and-ride parkings en Hoppinpunten;]3\n5° sportterreinen;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"8° luchthavens als de start- of landingsbaan niet gewijzigd wordt;\n[1 9° dienstenzones langs autosnelwegen.]1"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"(4)<BVR 2026-02-06/03, art. 16, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e8","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-c76b5aa119c5162bef01dd2b","versionId":"1539342","versionStart":"2026-03-01","quote":"1° in de aanhef worden de woorden “geen gebouwen” vervangen door de woorden “geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter”;"},{"id":"e9","sourceId":"vcro-codex","passageId":"p-cbd7e860d2a5a3d63def2606","versionId":"1548759","versionStart":"2026-08-20","quote":"10° ruimtelijk kwetsbare gebieden :\na) de volgende gebieden, aangewezen op plannen van aanleg :"},{"id":"e10","sourceId":"vcro-codex","passageId":"p-cbd7e860d2a5a3d63def2606","versionId":"1548759","versionStart":"2026-08-20","quote":"11) parkgebieden,"}],"actor":{"text":"Manager or owner of the listed sites (for example a utility, water-treatment or sports site) and the contractor re-arranging it.","evidenceIds":["e1","e2"]},"action":{"text":"May re-arrange the site in line with its function without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1","e5"]},"conditions":[{"text":"No covered constructions over 100 m² and no buildings over 40 m²; the re-arrangement is proper to the site's function.","evidenceIds":["e1"]},{"text":"Existing sites, buildings, constructions and pavements mainly permitted or deemed permitted; site not extended; existing buffer and green zones kept; no permit-bound change of function; no demolition of buildings except under chapter 13; not in a spatially vulnerable area other than parks; no deforestation, significant relief change or change of water bodies; rainwater falling on the buildings, constructions and pavements not drained off the site. 'Spatially vulnerable area' is not defined in art. 1.1 of this decree; the Flemish Spatial Planning Code defines 'ruimtelijk kwetsbare gebieden' in art. 1.1.2, 10°, for the application of that codex, and its list of areas designated on plans of aanleg includes park areas (parkgebieden). That the decree uses this definition is a reading, not stated in the decree.","evidenceIds":["e3","e9","e10"]},{"text":"Site-specific qualifications of art. 8.1: public railway domain only if the number of tracks is not increased or the tracks are re-arranged within existing track bundles; airports only if the take-off or landing runway is not changed. The listed site categories, fenced or not, are exhaustive: public cemeteries; public parks, green zones and publicly accessible zoos; recreation grounds, public or not; public railway domain; public carpool and park-and-ride car parks and Hoppin points; sports grounds; water-treatment sites; sites with installations for drinking water, electricity or natural gas; airports; motorway service areas.","evidenceIds":["e5","e2","e6","e1"]}],"timing":[{"text":"The buffer-zone wording of art. 8.2, 2°, dates from an amendment in force on 1 March 2026.","evidenceIds":["e4"]},{"text":"The limits of 100 m² for covered constructions and 40 m² for buildings in the opening words of art. 8.1, and the current wording of item 4°, apply from 1 March 2026 (art. 16 of the decree of 6 February 2026); before, the opening words read 'geen gebouwen' (no buildings).","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Covered constructions up to 100 m², buildings up to 40 m².","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Art. 8.1 (p-f52c36f1694baf6daa770830) is outside this batch's assigned passages and is cited as context for its conditions in art. 8.2. Whether a given site falls within a listed category (for example 'sites with installations for the production, transport and distribution of drinking water, electricity or natural gas') is a question of fact; the categories are not to be extended to other utility or sports sites.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723) and two blind Opus reviews (claude-w25-rev-a, claude-w25-rev-b), verified against arts. 8.1 and 8.2 and art. 16 of the decree of 6 February 2026: restored the railway alternative (re-arrangement within existing track bundles), Hoppin points, the airport runway condition and motorway service areas, the rainwater wording of art. 8.2, 7°, and the 1 March 2026 date of the 100 m² / 40 m² limits and of item 4°.","LR5 improvement 2026-12-23: after two blind Opus final reviews (claude-w25-rev-a, claude-w25-rev-b), the title now states the art. 8.1 list as exhaustive, with 'whether or not fenced' (al dan niet omheinde) and recreation grounds 'public or not' (al dan niet openbare); the definition of spatially vulnerable areas in VCRO art. 1.1.2, 10° (archived vcro-codex, p-cbd7e860d2a5a3d63def2606), which lists park areas, is added as context for the second condition.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-d9a429e8-1621-4a38-8bf5-905d9dded3e2

- inputSha256: `070ea23a2999e3ede30bddeeb0bb4a2bf2dd7479aea0550f7a02a598bcc4d4cc`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-3709dc3476f70a80f8c7b245 (context), flemish-permit-free-acts-decree-2010-07-16/p-a849d529521069655837167a (cited), flemish-permit-free-acts-decree-2010-07-16/p-b230a92c460bcded3c909a33 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8a1a9646209826ab67b87e4e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9a429e8-1621-4a38-8bf5-905d9dded3e2","kind":"exception","title":"Permit-free acts decree art. 6.1, 2° (Justel text updated to 26 November 2026): no environmental permit for urban-development acts is needed to fell single tall trees or a few trees in a row because of acute danger to buildings or third parties from the risk of the tree or trees falling over, after prior written consent of the mayor; the danger wording applies from 1 March 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"Art. 6.1.Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"2° het vellen van alleenstaande hoogstammige bomen of van enkele bomen in lijnverband omwille van acuut gevaar [5 voor gebouwen of voor derden door het risico op omvallen van de boom of bomen]5 en na voorafgaande schriftelijke instemming van [1 de burgemeester]1;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b230a92c460bcded3c909a33","quote":"(5)<BVR 2026-02-06/03, art. 12, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"[4 In het eerste lid wordt verstaan onder hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft.]4"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b230a92c460bcded3c909a33","quote":"(4)<BVR 2024-06-07/26, art. 12, 021; Inwerkingtreding : 24-08-2024>"}],"actor":{"text":"Whoever fells the trees, after prior written consent of the mayor.","evidenceIds":["e2"]},"action":{"text":"May fell the trees described in this item without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Single tall trees or a few trees in a row; acute danger to buildings or to third parties from the risk of the tree or trees falling over; prior written consent of the mayor.","evidenceIds":["e2"]}],"timing":[{"text":"According to the Justel footnotes, the definition of tall tree in art. 6.1, second paragraph, dates from the amendment marked (4), in force on 24 August 2024.","evidenceIds":["e4","e5"]},{"text":"According to the Justel footnotes, the words 'voor gebouwen of voor derden door het risico op omvallen van de boom of bomen' date from art. 12 of the decree of 6 February 2026, in force on 1 March 2026.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Tall tree (hoogstammige boom): a tree with a trunk circumference of one metre at a height of one metre above ground level (art. 6.1, second paragraph).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 6.1 from 1 March 2026 with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","Forest, nature and species-protection rules (Forest Decree, Nature Decree, breeding-season restrictions), the definition of forest and municipal tree regulations were not researched and may still apply.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined seven exemptions of art. 6.1 (items 1° to 7°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 6.1, 2° (acute danger, with the mayor's prior written consent). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf","evidenceIds":["e2"],"note":"Atomic successor: art. 6.1, 2° (acute danger, with the mayor's prior written consent)."}]}
```

## lk-efd47405-3c7e-4e83-81dd-2fffca92889f

- inputSha256: `56e2c459f737e74e4ac1440aea7ccb5e19b402af80cfaef7ae4bfc5c938578fa`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-3709dc3476f70a80f8c7b245 (context), flemish-permit-free-acts-decree-2010-07-16/p-a849d529521069655837167a (cited), flemish-permit-free-acts-decree-2010-07-16/p-b230a92c460bcded3c909a33 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8a1a9646209826ab67b87e4e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-efd47405-3c7e-4e83-81dd-2fffca92889f","kind":"exception","title":"Permit-free acts decree art. 6.1, 6° (Justel text updated to 26 November 2026): no environmental permit for urban-development acts is needed to fell tall trees that are not part of a forest, by or at the request of the railway manager, where the planting conflicts with art. 20 of the Railway Police Act of 27 April 2018; this wording applies from 24 August 2024","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"Art. 6.1.Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"6° [4 het vellen van hoogstammige bomen die geen deel uitmaken van een bos, door of op verzoek van de spoorwegbeheerder, als de beplanting in strijd is met artikel 20 van de wet van 27 april 2018 op de politie van de spoorwegen]4;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"[4 In het eerste lid wordt verstaan onder hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft.]4"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b230a92c460bcded3c909a33","quote":"(4)<BVR 2024-06-07/26, art. 12, 021; Inwerkingtreding : 24-08-2024>"}],"actor":{"text":"The railway manager, or whoever fells the trees at its request.","evidenceIds":["e2"]},"action":{"text":"May fell the trees described in this item without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The trees are not part of a forest; they are felled by or at the request of the railway manager; the planting conflicts with art. 20 of the Railway Police Act of 27 April 2018.","evidenceIds":["e2"]}],"timing":[{"text":"According to the Justel footnotes, the definition of tall tree in art. 6.1, second paragraph, dates from the amendment marked (4), in force on 24 August 2024.","evidenceIds":["e3","e4"]},{"text":"According to the Justel footnotes, the wording of item 6° dates from the amendment marked (4), in force on 24 August 2024.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Tall tree (hoogstammige boom): a tree with a trunk circumference of one metre at a height of one metre above ground level (art. 6.1, second paragraph).","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 6.1 from 1 March 2026 with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","Forest, nature and species-protection rules (Forest Decree, Nature Decree, breeding-season restrictions), the definition of forest and municipal tree regulations were not researched and may still apply.","The Railway Police Act of 27 April 2018 (art. 20) was not read.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined seven exemptions of art. 6.1 (items 1° to 7°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 6.1, 6° (by or at the request of the railway manager). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf","evidenceIds":["e2"],"note":"Atomic successor: art. 6.1, 6° (by or at the request of the railway manager)."}]}
```

## lk-f5370e3d-d059-4017-be9b-d9c588017642

- inputSha256: `124e3b9aac558336c57f2bd16abd08fa91190adb1be0ef784fbab60fd2c85dfc`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-3709dc3476f70a80f8c7b245 (context), flemish-permit-free-acts-decree-2010-07-16/p-a849d529521069655837167a (cited), flemish-permit-free-acts-decree-2010-07-16/p-b230a92c460bcded3c909a33 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8a1a9646209826ab67b87e4e (context), flemish-municipal-permit-acts-list-decree-2026-02-06/p-dae89634d07782b72dbcbe5e (context), flemish-municipal-permit-acts-list-decree-2026-02-06/p-2709d79c47a10052b0f795b0 (cited), flemish-municipal-permit-acts-list-decree-2026-02-06/p-b0f720f91e841c2228578aac (cited), flemish-municipal-permit-acts-list-decree-2026-02-06/p-cae93e02fa5c8d4094259f49 (context), vcro-codex/p-0b1ebeed58d3a71c17d879b1 (context), vcro-codex/p-598982f71e4140d4a06dc4f5 (cited), vcro-codex/p-2926c75157a1cb2268911a51 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f5370e3d-d059-4017-be9b-d9c588017642","kind":"exception","title":"Permit-free acts decree art. 6.1, 1° (Justel text updated to 26 November 2026): no environmental permit for urban-development acts is needed to fell tall trees (trunk circumference of one metre at one metre above ground level) that are not part of a forest, lie in a residential, agricultural or industrial area in the broad sense and not in a residential-park area, lie within a radius of at most 15 m around the permitted dwelling, the permitted farm dwelling or farm buildings or the permitted business dwelling or business buildings, and do not lie on public domain","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"Art. 6.1.Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"1° het vellen van hoogstammige bomen, op voorwaarde dat aan al de volgende vereisten voldaan is :\na) ze maken geen deel uit van een bos;\nb) ze liggen in een woongebied in de ruime zin, in een agrarisch gebied in de ruime zin of in een industriegebied in de ruime zin, en niet in een woonparkgebied;\nc) ze liggen binnen een straal van maximaal 15 meter rondom de vergunde woning, de vergunde landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de vergunde bedrijfswoning of bedrijfsgebouwen;\n[3 d) ze liggen niet op openbaar domein;]3"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"[4 In het eerste lid wordt verstaan onder hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft.]4"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b230a92c460bcded3c909a33","quote":"(4)<BVR 2024-06-07/26, art. 12, 021; Inwerkingtreding : 24-08-2024>"},{"id":"e5","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"Voor de volgende stedenbouwkundige handelingen kan de gemeenteraad met een stedenbouwkundige verordening een vergunningsplicht invoeren:"},{"id":"e6","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"1° hoogstammige bomen vellen die geen deel uitmaken van een bos, die liggen binnen een straal van maximaal vijftien meter rondom de woning, de landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de bedrijfswoning of bedrijfsgebouwen. De vergunningsplicht geldt niet als die bomen geveld worden om de redenen, vermeld in artikel 6.1, eerste lid, 2° tot en met 7°, van het Stedenbouwkundig Vrijstellingenbesluit;"},{"id":"e7","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-b0f720f91e841c2228578aac","versionId":"1539374","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e8","sourceId":"vcro-codex","passageId":"p-598982f71e4140d4a06dc4f5","versionId":"1510519","versionStart":"2024-07-20","quote":"Een gemeentelijke stedenbouwkundige verordening kan voor het gehele grondgebied van de gemeente of voor een deel ervan, alleen een vergunningsplicht invoeren voor vrijgestelde of niet-vergunningsplichtige stedenbouwkundige handelingen die voorkomen op een door de Vlaamse Regering vast te stellen limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau."}],"actor":{"text":"Whoever fells the trees, typically the land owner and the contractor or landscaper; the item names no actor.","evidenceIds":["e2"]},"action":{"text":"May fell the trees described in this item without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"All of: the trees are not part of a forest; they lie in a residential area, an agricultural area or an industrial area in the broad sense, and not in a residential-park area; they lie within a radius of at most 15 m around the permitted dwelling, the permitted farm dwelling or farm buildings or the permitted business dwelling or business buildings; they do not lie on public domain.","evidenceIds":["e2"]}],"exceptions":[{"text":"A municipal council may, by an urban-development regulation, impose a permit duty for felling tall trees that are not part of a forest and lie within a radius of at most 15 m around the dwelling, the farm dwelling or farm buildings or the business dwelling or business buildings (decree of 6 February 2026 on the limitative list of municipal permit duties, art. 1, first paragraph, 1°, in force on 1 March 2026, under VCRO art. 4.2.5); that municipal permit duty does not apply where the trees are felled for the reasons of art. 6.1, first paragraph, 2° to 7°, so felling under item 1° can be made permit-bound where such a regulation applies. See the companion proposition lk-2172a676-6e1f-4525-a76d-5d17552973bf.","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"According to the Justel footnotes, the definition of tall tree in art. 6.1, second paragraph, dates from the amendment marked (4), in force on 24 August 2024.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Tall tree (hoogstammige boom): a tree with a trunk circumference of one metre at a height of one metre above ground level (art. 6.1, second paragraph).","evidenceIds":["e3"]},{"text":"Radius of at most 15 m.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 6.1 from 1 March 2026 with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","Forest, nature and species-protection rules (Forest Decree, Nature Decree, breeding-season restrictions) and the definition of forest were not researched and may still apply. Whether a given municipality has adopted a regulation under art. 1, first paragraph, 1°, of the decree of 6 February 2026 was not researched.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined seven exemptions of art. 6.1 (items 1° to 7°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 6.1, 1° (tall trees near permitted buildings). Quotations re-checked against the archived Justel text. The original keeps its text and history.","LR5 improvement 2026-12-24: replaced the note that municipal tree regulations were not researched with the archived municipal permit-duty option of art. 1, first paragraph, 1°, of the decree of 6 February 2026 (blind Opus initial review claude-w25-rev-a, package lp-84e1325481b18ad24ed2b75a); quotations taken from the archived Codex texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf","evidenceIds":["e2"],"note":"Atomic successor: art. 6.1, 1° (tall trees near permitted buildings)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (cited by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1, lk-37e9d586-bb62-4535-84c5-998610ba3c5e, lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
Art. 1.6.[1 De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van [5 artikel 23 ter van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen]5;
3° een afgebakende oeverzone als vermeld in [3 artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]3.
[4 [5 In afwijking van het eerste lid, is dit besluit]5 van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 5, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 9, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2019-04-26/48, art. 96, 014; Inwerkingtreding : 01-01-2019>
(4)<BVR 2022-11-25/07, art. 18, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Handelingen in, aan en bij woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (cited by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1, lk-37e9d586-bb62-4535-84c5-998610ba3c5e, lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
Art. 2.1.[3 Een omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :
1° [6 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]6;
2° [7 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
2/1° [7 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]7;
3° [7 zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]7;
4° [7 binnenverbouwingen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [2 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]2
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
8° [2 de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt [5 en voor zover het hemelwater dat op de niet-overdekte constructies valt, [6 niet wordt afgevoerd van het eigen terrein]6 ]5]2. [6 De overloop van een zwembad mag worden aangesloten op de riolering]6. [7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;
[6 8° /1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [7 in de tuin, op een gevel of op een plat dak]7, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]6
9° [6 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [7 vermeld in artikel 12/1.3]7]6]4;
9° /1 [7 ...]7;
10° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;
11° van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen. De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt. De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. [1 De maximale hoogte is beperkt tot 3,5 meter]1 [5 .Het hemelwater dat op de bijgebouwen valt, [6 wordt niet afgevoerd van het eigen terrein]6]5;
12° het opslaan van allerhande bij de woning horende materialen en materieel met een totaal maximaal volume van 10 kubieke meter, niet Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodemzichtbaar vanaf de openbare weg;
```

### flemish-permit-free-acts-decree-2010-07-16 p-198352833445d4dccfdc8429 (cited by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1, lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
13° het plaatsen van één verplaatsbare inrichting die voor bewoning kan worden gebruikt, zoals één woonwagen, kampeerwagen of tent, niet zichtbaar vanaf de openbare weg, zonder er effectief te wonen;
[2 14° [6 gebruikelijke technische constructies aan of op een woning, op voorwaarde dat ze niet meer dan drie meter boven de nok van de woning uitsteken]6. [7 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]7;
15° de plaatsing van elektrische laadpalen;
16° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.]2
----------
(1)<BVR 2014-01-17/15, art. 2, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 6, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 666, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2021-05-07/18, art. 38, 016; Inwerkingtreding : 08-07-2021>
(5)<BVR 2023-02-10/14, art. 13, 019; Inwerkingtreding : 02-10-2023>
(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>
(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>
(8)<BVR 2026-07-10/20, art. 14, 024; Inwerkingtreding : 05-09-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-8875e1801c927d596c64b197 (context by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1, lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b, lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
```

### flemish-permit-free-acts-decree-2010-07-16 p-cc97b77cfc8a04a3df02d513 (cited by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1, lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b, lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

```text
Artikel 1.1.In dit besluit wordt verstaan onder :
1° achtergevel : gevel die geen voorgevel of zijgevel is;
2° achtertuin : tuingedeelte van het goed dat geen voortuin of zijtuin is;
[1 2° /1. afgebakend zeehavengebied: gebied binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;]1
3° agrarisch gebied in de ruime zin : elk gebied, hoofdzakelijk bestemd voor de landbouw, ook als het onderworpen is aan bijzondere voorwaarden;
[4 3° /0 baangracht: een gracht die parallel loopt met een weg en als prioriteit heeft het hemelwater van de weg [5 ...]5 op te vangen, te infiltreren en af te voeren en die geen ingedeelde waterloop is;]4
3° /1. [5 erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 57 van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid]5;
[3 3° /2. gebied met middelgrote kans op overstromingen: het als dusdanig vastgestelde gebied, in bijlage IV en V bij het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;]3
4° het goed : het kadastrale perceel of de kadastrale percelen waarop de handelingen betrekking hebben, of, voor de percelen zonder kadastraal nummer, de grond of de gronden waarop de handelingen betrekking hebben;[4 Hierbij worden de aangrenzende kadastrale percelen, die dezelfde eigenaar hebben, beschouwd als deel uitmakend van het goed]4;
5° industriegebied in de ruime zin : elk gebied, bestemd voor industrie en [5 bedrijvigheid]5, ook als het onderworpen is aan bijzondere voorwaarden;
6° niet-overdekte constructies : constructies zonder bouwvolume waarvan de hoogte beperkt is tot 1,5 meter boven het maaiveld;
7° [4 ...]4;
8° open afsluiting : afsluiting in draad of draadgaas;
[5 8° /1 peilgestuurde drainage: drainagesysteem waarbij de individuele waterdoorlatende drains uitmonden in een gesloten verzamelbuis of moerdrain, en tussen de moerdrain en het oppervlaktewater een regelput aanwezig is om het ontwateringsniveau van de drainage te beheren;]5
[3 ...]3
9° Ramsargebied : een gebied dat aangewezen is krachtens de overeenkomst inzake watergebieden die van internationale betekenis zijn, opgemaakt in Ramsar op 2 februari 1971;
10° schuilhok : een eenvoudige constructie, waarin een of meer weidedieren tijdelijk kunnen verblijven. Schuilhokken zijn geenszins uitgerust zoals stallen, die bestemd zijn om dieren permanent te huisvesten;
11° [5 voorgevel: elke gevel of alle gevels gericht op de voorliggende weg of wegen, met uitzondering van garagewegen of voetwegen, en met inbegrip van insprongen van deze gevels]5;
12° voorgevellijn : de lijn die gevormd wordt door de voorgevel of voorgevels door te trekken tot op de zijgrenzen van het goed;
13° voortuin : gedeelte van het goed dat voor de voorgevellijn [5 of voorgevellijnen]5 van het hoofdgebouw ligt;
```

### flemish-permit-free-acts-decree-2010-07-16 p-5e852954790032a399c3d2f7 (context by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1, lk-37e9d586-bb62-4535-84c5-998610ba3c5e, lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b, lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

```text
14° woongebied in de ruime zin : elk gebied, bestemd voor de oprichting van residentiële woningen, ook als het onderworpen is aan bijzondere voorwaarden;
15° [5 zijgevel: een gevel die niet gericht is op een voorliggende weg en die zich bevindt aan de zijkant van het hoofdgebouw]5;
16° zijtuin : gedeelte van het goed dat ter hoogte van een zijgevel ligt;
[5 16° projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken hiervan]5.
----------
(1)<BVR 2016-07-15/42, art. 1, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2019-04-26/48, art. 95, 014; Inwerkingtreding : 01-01-2019>
(3)<BVR 2022-11-25/07, art. 17, 018; Inwerkingtreding : 01-01-2023>
(4)<BVR 2024-06-07/26, art. 1, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 1, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c3f15c4b9fc86725c1d9fe40 (context by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1)

```text
In artikel 1.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016, 25 november 2022 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 3°/0 worden de woorden “en de aanpalende percelen” opgeheven;
2° punt 3°/1 wordt vervangen door wat volgt:
“3°/1. erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 57 van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;”;
3° in punt 5° wordt het woord “ambacht” vervangen door het woord “bedrijvigheid”;
4° een punt 8°/1 wordt ingevoegd, dat luidt als volgt:
“8°/1 peilgestuurde drainage: drainagesysteem waarbij de individuele waterdoorlatende drains uitmonden in een gesloten verzamelbuis of moerdrain, en tussen de moerdrain en het oppervlaktewater een regelput aanwezig is om het ontwateringsniveau van de drainage te beheren;”;
5° punt 11° wordt vervangen door wat volgt:
“11° voorgevel: elke gevel of alle gevels gericht op de voorliggende weg of wegen, met uitzondering van garagewegen of voetwegen, en met inbegrip van insprongen van deze gevels;”;
6° in punt 13° worden tussen de woorden “voor de voorgevellijn” en de woorden “van het hoofdgebouw” de zinsnede “of voorgevellijnen” ingevoegd;
7° punt 15° wordt vervangen door wat volgt:
“15° zijgevel: een gevel die niet gericht is op een voorliggende weg en die zich bevindt aan de zijkant van het hoofdgebouw;
8° er wordt een punt 16 ° toegevoegd dat luidt als volgt:
“16° projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken hiervan.“.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-241d78e420519f38a6642a94 (cited by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1)

```text
In artikel 2.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen;”;
2° punt 2/1° wordt vervangen door wat volgt:
“2/1° het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt;”;
3° punt 3° wordt vervangen door wat volgt:
“3° zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting;”;
4° punt 4° wordt vervangen door wat volgt:
“4° binnenverbouwingen;”;
5° aan punt 8° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s;”;
6° in punt 8/1° wordt de zinsnede “in een voortuin, een zijtuin en een achtertuin of op een zij- en achtergevel” vervangen door de zinsnede “in de tuin, op een gevel of op een plat dak”;
7° in punt 9° wordt de zinsnede “vermeld in punt 9°/1” vervangen door de zinsnede “vermeld in artikel 12/1.3”;
8° punt 9°/1 wordt opgeheven;
9° aan punt 14° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c31a0b43a5a54e9b870430c0 (context by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1)

```text
In artikel 2.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 17 januari 2014, 15 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “artikel 2.1, 1° tot 5°” vervangen door de zinsnede “artikel 2.1, 1° tot en met 5°” en wordt de zinsnede “11° tot 14°” vervangen door de zinsnede “11° tot en met 14°”;
2° er wordt een punt 6° toegevoegd, dat luidt als volgt:
“6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn.”.
```

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (cited by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1, lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
Art. 2.2.De vrijstelling, vermeld in artikel 2.1, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden :
1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3
2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
3° het aantal woongelegenheden blijft ongewijzigd;
4° [3 ...]3
5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;
[5 6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn]5.
----------
(1)<BVR 2014-01-17/15, art. 3, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(3)<BVR 2016-07-15/42, art. 7, 008; Inwerkingtreding : 29-09-2016>
(4)<BVR 2024-06-07/26, art. 4, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 3, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 3. - Handelingen in, aan en bij andere gebouwen dan woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (context by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1, lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
Art. 3.1.[2 Een omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de volgende handelingen [5 in, aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen, die geen woningen zijn]5 :
1° [5 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]5;
2° [6 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
2/1° [6 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]6;
3° [6 zonnepanelen of zonneboilers die aan een van de volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]6;
4° [6 binnenverbouwingen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [1 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]1
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
[1 7° /1. open afsluitingen en toegangspoorten tot een hoogte van drie meter in een afgebakend zeehavengebied;]1
[5 7° /2 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [6 in de tuin, op een gevel of op een plat dak]6, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]5
8° [5 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [6 vermeld in artikel 12/1.3 van dit besluit]6]5]3;
[5 8° /1 het aanbrengen van maximaal één overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter;]5
9° de plaatsing van seizoensgebonden, niet-overdekte terrassen bij horecazaken;
[1 10° [5 gebruikelijke technische constructies aan of op een gebouw, op voorwaarde dat ze niet meer dan drie meter boven de nok van het gebouw uitsteken]5. [6 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]6;
11° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen en barbecues;
```

### flemish-permit-free-acts-decree-2010-07-16 p-3709dc3476f70a80f8c7b245 (context by lk-37cb372c-0554-4b59-9651-c1fc3e6b0210, lk-5daba718-34eb-4ff9-8255-959e4361ede2, lk-bcaa8a46-2b3d-4b19-be6b-36e92857ac77, lk-bcc17fcf-ae68-457b-9ca0-db36a1a367c6, lk-d9a429e8-1621-4a38-8bf5-905d9dded3e2, lk-efd47405-3c7e-4e83-81dd-2fffca92889f, lk-f5370e3d-d059-4017-be9b-d9c588017642)

```text
Art. 5.3.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van constructies, in agrarisch gebied in de ruime zin als aan al de volgende voorwaarden voldaan is:
1° de constructies staan in functie van de professionele teelt van landbouwgewassen of van de professionele veeteelt;
2° het betreft geen gebouwen [4 ...]4;
3° de constructies worden opgericht binnen een straal van dertig meter van een hoofdzakelijk vergund of vergund geacht landbouwbedrijfsgebouw;
4° de van vergunning vrijgestelde constructies zijn niet groter dan 100 vierkante meter per goed;
5° de constructies liggen op minstens vijf meter van de zijdelingse en achterste perceelsgrenzen;
6° de constructies zijn niet hoger dan tien meter;
7° de constructies liggen niet voor de rooilijn;
8° de handelingen gaan niet gepaard met een ontbossing;
9° [3 ...]3.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 16, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 12, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2024-06-07/26, art. 11, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 11, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 6. - Groen
```

### flemish-permit-free-acts-decree-2010-07-16 p-a849d529521069655837167a (cited by lk-37cb372c-0554-4b59-9651-c1fc3e6b0210, lk-5daba718-34eb-4ff9-8255-959e4361ede2, lk-bcaa8a46-2b3d-4b19-be6b-36e92857ac77, lk-bcc17fcf-ae68-457b-9ca0-db36a1a367c6, lk-d9a429e8-1621-4a38-8bf5-905d9dded3e2, lk-efd47405-3c7e-4e83-81dd-2fffca92889f, lk-f5370e3d-d059-4017-be9b-d9c588017642)

```text
Art. 6.1.Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor :
1° het vellen van hoogstammige bomen, op voorwaarde dat aan al de volgende vereisten voldaan is :
a) ze maken geen deel uit van een bos;
b) ze liggen in een woongebied in de ruime zin, in een agrarisch gebied in de ruime zin of in een industriegebied in de ruime zin, en niet in een woonparkgebied;
c) ze liggen binnen een straal van maximaal 15 meter rondom de vergunde woning, de vergunde landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de vergunde bedrijfswoning of bedrijfsgebouwen;
[3 d) ze liggen niet op openbaar domein;]3
2° het vellen van alleenstaande hoogstammige bomen of van enkele bomen in lijnverband omwille van acuut gevaar [5 voor gebouwen of voor derden door het risico op omvallen van de boom of bomen]5 en na voorafgaande schriftelijke instemming van [1 de burgemeester]1;
3° het vellen van hoogstammige bomen, gelegen op terreinen waarvoor een door de bevoegde overheid of bevoegde administratie(s) goedgekeurd beheersplan of beheersvisie bestaat op basis van de milieu- en natuurwetgeving, als het vellen van de hoogstammige bomen als activiteit in dat beheersplan of beheersvisie is opgenomen;
[1 4° het vellen van hoogstammige bomen die deel uitmaken van systemen voor grondgebruik waarbij de teelt van bomen wordt gecombineerd met landbouw op dezelfde grond, toegepast op een perceel landbouwgrond als vermeld in artikel 2, 12°, van het decreet van 22 december 2006 houdende inrichting van een gemeenschappelijke identificatie van landbouwers, exploitaties en landbouwgrond in het kader van het meststoffenbeleid en van het landbouwbeleid en waarvan de aanmelding via de verzamelaanvraag en het aanplanten van de bomen is gedaan na 1 juni 2012;
5° het vellen van hoogstammige bomen die geen deel uitmaken van een bos, door of op verzoek van de leidingbeheerder:
a) in de beschermde of voorbehouden zone aan weerszijden van bestaande ondergrondse vervoersinstallaties voor gas of vloeistof;
b) in de veiligheidsstrook van 25 meter aan weerszijden van bestaande bovengrondse hoogspanningslijnen;
c) in de veiligheidsstrook van vijf meter aan weerszijden van bestaande ondergrondse hoogspanningslijnen;
6° [4 het vellen van hoogstammige bomen die geen deel uitmaken van een bos, door of op verzoek van de spoorwegbeheerder, als de beplanting in strijd is met artikel 20 van de wet van 27 april 2018 op de politie van de spoorwegen]4;
7° het vellen van hoogstammige bomen die geen deel uitmaken van een bos, op openbaar domein, mits in de onmiddellijke omgeving in het eerstvolgende plantseizoen een heraanplanting gebeurt.]1
[4 In het eerste lid wordt verstaan onder hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft.]4
----------
(1)<BVR 2016-07-15/42, art. 17, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 671, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2018-09-28/07, art. 13, 012; Inwerkingtreding : 22-11-2018>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b230a92c460bcded3c909a33 (cited by lk-37cb372c-0554-4b59-9651-c1fc3e6b0210, lk-5daba718-34eb-4ff9-8255-959e4361ede2, lk-bcaa8a46-2b3d-4b19-be6b-36e92857ac77, lk-bcc17fcf-ae68-457b-9ca0-db36a1a367c6, lk-d9a429e8-1621-4a38-8bf5-905d9dded3e2, lk-efd47405-3c7e-4e83-81dd-2fffca92889f, lk-f5370e3d-d059-4017-be9b-d9c588017642)

```text
(4)<BVR 2024-06-07/26, art. 12, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 12, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-8a1a9646209826ab67b87e4e (context by lk-37cb372c-0554-4b59-9651-c1fc3e6b0210, lk-5daba718-34eb-4ff9-8255-959e4361ede2, lk-bcaa8a46-2b3d-4b19-be6b-36e92857ac77, lk-bcc17fcf-ae68-457b-9ca0-db36a1a367c6, lk-d9a429e8-1621-4a38-8bf5-905d9dded3e2, lk-efd47405-3c7e-4e83-81dd-2fffca92889f, lk-f5370e3d-d059-4017-be9b-d9c588017642)

```text
Art. 6.2.[1 Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor volgende handelingen:
1° [7 het aanleggen, vervangen of herinrichten van perceelsopritten, met inbegrip van de eventueel daarvoor strikt noodzakelijke overwelving of inbuizing van grachten met een maximum van één overwelving of inbuizing per goed of landbouwgoed. De lengte van de overwelving of inbuizing bedraagt maximaal tien meter, als de aanliggende weg een rijbaanbreedte heeft die kleiner is dan vier meter, en maximaal 7,50 meter in de andere gevallen. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter]7;]5
2° [5 ...]5 [6 het aanleggen [7 ...]7, openleggen, herprofileren of geheel of gedeeltelijk dempen van grachten, als de bodem van de gracht die wordt aangelegd niet dieper is dan 1,5 meter, gemeten vanaf het maaiveld. [7 ...]7;]6
3° het uitvoeren van reliëfwijzigingen van minder dan een meter [6 hoogte]6 [4 ...]4;
4° het plaatsen of herinrichten van kleinschalige toeristisch-recreatieve infrastructuur zoals zitbanken, picknicktafels, vuilbakken, fietsenrekken, speeltoestellen, infopanelen en infokiosken;
5° het plaatsen of herinrichten van kleinschalige faunavoorzieningen;
6° het aanleggen of herinrichten van infiltratie- of buffervoorzieningen met een maximale oppervlakte van 100 vierkante meter;
7° het aanleggen of herinrichten van poelen in functie van natuur- of landschapsbeheer met een maximale oppervlakte van 100 vierkante meter [6 ;]6
[6 8° het plaatsen of wijzigen van open afsluitingen.]6
De vrijstelling, vermeld in het eerste lid, geldt alleen voor handelingen ter uitvoering van:
1° een ingesteld landinrichtingsproject als vermeld in artikel 3.1.1 van het decreet van 28 maart 2014 betreffende de landinrichting;
2° een ingesteld natuurinrichtingsproject als vermeld in artikel 47 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
3° een vastgestelde inrichtingsnota als vermeld in artikel 4.2.1 van het decreet van 28 maart 2014 betreffende de landinrichting;
4° een project als vermeld in artikel 7.2.5 van het decreet van 28 maart 2014 betreffende de landinrichting;
5° een nuttig verklaarde ruilverkaveling met toepassing van artikel 11 van de wet van 22 juli 1970 op de ruilverkaveling van landeigendommen uit kracht van de wet;
6° een ingestelde gebruiksruil of daarop volgende ruilverkaveling met toepassing van artikel 2 van de wet van 12 juli 1976 houdende bijzondere maatregelen inzake ruilverkaveling van landeigendommen uit kracht van de wet bij de uitvoering van grote infrastructuurwerken;
7° een nuttig verklaarde ruilverkaveling met toepassing van artikel 14 van de wet van 10 januari 1978 houdende bijzondere maatregelen inzake ruilverkaveling van landeigendommen in der minne;
8° een goedgekeurd beheersplan op basis van artikel 43 van het Bosdecreet van 13 juni 1990;
9° een goedgekeurd beheersplan op basis van artikel 34 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
10° een goedgekeurd beheersplan zoals bedoeld in artikel 8.1.1. of artikel 8.1.3. van het Onroerenderfgoeddecreet van 12 juli 2013;]1
```

### flemish-permit-free-acts-decree-2010-07-16 p-32e33dc16e3d55ae29dc54c0 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Art. 1.2. De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, [1 cultuurhistorische]1 landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt [2 , en de regelgeving inzake archeologie]2.
----------
(1)<BVR 2014-01-17/15, art. 1, 004; Inwerkingtreding : onbepaald >
(2)<BVR 2015-12-04/12, art. 62, 007; Inwerkingtreding : 01-06-2016 (AM 2016-03-25/02, art. 1, 1°)> >
```

### flemish-permit-free-acts-decree-2010-07-16 p-f4fca4e60d9b76ab34f1a436 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Art. 1.3.De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van [1 gewestelijke, provinciale of gemeentelijke]1 [2 omgevingsvergunningen voor stedenbouwkundige handelingen]2, of met de uitdrukkelijke voorwaarden van stedenbouwkundige vergunningen.
----------
(1)<BVR 2016-07-15/42, art. 2, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 664, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-7586c4a72d68980d67d91330 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Art. 1.4.De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, [1 ...]1 bijzondere plannen van aanleg of [3 minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden]3 die niet opgenomen zijn in de gemeentelijke lijst, opgemaakt in toepassing van artikel 4.4.1, § 3 van de Vlaamse Codex Ruimtelijke Ordening.
----------
(1)<BVR 2016-07-15/42, art. 3, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 665, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2018-09-28/07, art. 8, 012; Inwerkingtreding : 22-11-2018>
```

### flemish-permit-free-acts-decree-2010-07-16 p-a1b569eaf483168d9cd65c91 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Art. 1.5. [1 Overeenkomstig artikel 4.2.3. van de Vlaamse Codex Ruimtelijke Ordening zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 4, 008; Inwerkingtreding : 29-09-2016>
```

### flemish-permit-government-decree-2015 p-7ca809d0683194046d32f895 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In het opschrift van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is worden de volgende wijzigingen aangebracht :
1° tussen de woorden "tot bepaling van" en het woord "handelingen" wordt het woord "stedenbouwkundige" ingevoegd;
2° de woorden "stedenbouwkundige vergunning" worden vervangen door het woord "omgevingsvergunning".
```

### flemish-permit-government-decree-2015 p-c0164bf024c85d4d3b0c00c9 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In artikel 1.3 van hetzelfde besluit worden de woorden "stedenbouwkundige vergunningen" vervangen door de woorden "omgevingsvergunningen voor stedenbouwkundige handelingen".
```

### flemish-permit-government-decree-2015 p-f9552c33c2fc2862b760b576 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In artikel 1.4 van hetzelfde besluit worden de woorden "of verkavelingsvergunningen" vervangen door de zinsnede ", verkavelingsvergunningen of omgevingsvergunningen voor het verkavelen van gronden".
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-d7a4fccf269555d4f8f83cd0 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, cultuurhistorische landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt, en de regelgeving inzake archeologie.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-03c47f66de1acf65fdf8a19a (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-f0429990d80e1b406a810b27 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van constructies, met uitzondering van publiciteitsinrichtingen, op voorwaarde dat aan de volgende voorwaarden voldaan is :
1° op hetzelfde goed wordt een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschreden. Op de eerste dag van de plaatsing van de constructie begint de periode van dertig dagen te lopen, ongeacht of de constructie de volle dertig dagen geplaatst blijft. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;
2° de plaatsing gebeurt niet in een ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;
3° de constructies brengen de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° de plaatsing gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-e5f92665e9bd4c39ee58ae73 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In artikel 1.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is, worden volgende wijzigingen aangebracht:
1° een punt 2° /1 wordt ingevoegd, dat luidt als volgt:
"2° /1. afgebakend zeehavengebied: gebied binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;";
2° een punt 3° /1 wordt ingevoegd, dat luidt als volgt:
"3° /1. erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 59 van het besluit van de Vlaamse Regering van 24 oktober 2014 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van de steunregelingen van het gemeenschappelijk landbouwbeleid;";
3° in punt 7° wordt tussen de zinsnede "openbaar nut," en de woorden "met telkens" de zinsnede "de onbevaarbare waterlopen," ingevoegd;
4° een punt 8° /1 wordt ingevoegd, dat luidt als volgt:
"8° /1. overstromingsgevoelig gebied: gebied opgenomen in bijlage I van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstantie en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 8 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid;".
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-b41d391572d3f468a95d5425 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In artikel 1.3 van hetzelfde besluit wordt tussen de woorden "de voorschriften van" en de woorden "stedenbouwkundige verordeningen" de woorden "gewestelijke, provinciale of gemeentelijke" ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-fff6dbcbbd1b6f0504f76b6b (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In artikel 1.4 van hetzelfde besluit wordt de zinsnede ", algemene plannen van aanleg" opgeheven en wordt het woord "verkavelingsvergunningen" vervangen door het woord "verkavelingen".
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-f5e1dfb8ffe3504d59ace167 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
VERSLAG AAN DE LEDEN VAN DE VLAAMSE REGERING
Op 16 juli 2010 heeft de Vlaamse Regering het besluit tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is (het "Vrijstellingenbesluit), goedgekeurd.
Op dezelfde datum werd ook het Meldingenbesluit goedgekeurd (het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening).
Drie jaar na de inwerkingtreding van het Vrijstellingenbesluit bleek dat er een paar, beperkte, bijsturingen aan dit besluit nodig waren, wat leidde tot het besluit van de Vlaamse Regering van 17 januari 2014 tot wijziging van diverse artikelen van en tot invoeging van artikel 5.2, 8.4 en 8.5 in het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is.
Thans dringen een aantal bijsturingen zich weer op.
Deze wijzigingen hebben ook gevolgen voor het Meldingenbesluit en (in beperkte mate) de gewestelijke verordening hemelwater.
De verslagen die bekendgemaakt werden bij de besluiten van 16 juli 2010 en 17 januari 2014 zijn nog steeds actueel, buiten eventueel verder aangegeven punten.
HOOFDSTUK 1. - Wijzigingen van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is
o Definiëring van de begrippen "afgebakend zeehavengebied" en "overstromingsgevoelig gebied" (art. 1.1, 2° /1 en 8° /1, Vrijstellingenbesluit)
Sommige vrijstellingen gelden enkel in afgebakend zeehavengebied, of onder afwijkende voorwaarden.
Om duidelijk te maken wat moet worden verstaan onder dergelijk gebied, wordt een definitie opgenomen in het Vrijstellingenbesluit.
Dit geldt ook voor handelingen, uitgevoerd in overstromingsgevoelig gebied.
Dit zijn de gebieden die opgenomen zijn in bijlage I van het Watertoetsbesluit. Voor de meest recente gebieden dient hiervoor gekeken te worden naar de recentste bij ministerieel besluit vastgestelde kaarten.
o Uitbreiding van het begrip "openbaar domein" tot onbevaarbare waterlopen en hun aanhorigheden (art. 1.1, 7°, Vrijstellingenbesluit)
De definitie "openbaar domein" wordt uitgebreid naar de onbevaarbare waterlopen. Zodoende is bijvoorbeeld niet enkel oeverversteviging van bevaarbare waterlopen vrijgesteld van vergunning, maar ook de oeverversteviging van kleinere waterlopen.
o Verduidelijking van het begrip "stedenbouwkundige verordeningen" (art. 1.3 Vrijstellingenbesluit)
Hier wordt verduidelijkt dan niet enkel gemeentelijke verordeningen nageleefd moeten worden, maar ook gewestelijke en provinciale. Meer bepaald kan hier gedacht worden aan de gewestelijke verordening inzake hemelwaterputten en infiltratievoorzieningen.
Dit impliceert bijvoorbeeld dat als men van vergunning vrijgestelde verhardingen aanlegt, men toch een infiltratievoorziening zal moeten plaatsen als de gewestelijke verordening dit oplegt. Wil men dit niet doen, maar gebruik maken van de afwijkingsregelingen die de gewestelijke verordening voorziet, dan moet men een stedenbouwkundige vergunning (of in de toekomst een omgevingsvergunning voor stedenbouwkundige handelingen) aanvragen.
o Opheffen van algemene plannen van aanleg in art. 1.4 Vrijstellingenbesluit
Aangezien de drie enige algemene plannen van aanleg die in Vlaanderen bestaan (Roeselare, Lochristi en Hoeilaart) een detailleringsgraad hebben die vergelijkbaar is met deze van het gewestplan, is het aangewezen deze APA's op gelijke voet met het gewestplan te behandelen.
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-b64ca42d38b6b67f6895f3df (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Tegelijkertijd wordt een technische rechtzetting doorgevoerd door niet langer te spreken van verkavelingsvergunningen, maar wel van verkavelingen. Op die wijze is het besluit reeds aangepast aan de nieuwe terminologie die in het decreet van 25 april 2014 betreffende de omgevingsvergunning gebruikt wordt.
o Verwijzing naar de decretale uitzonderingsgronden (art. 1.5 Vrijstellingenbesluit)
Artikel 4.2.3 VCRO werd met het decreet van 18 december 2015 aangepast, waarbij werd bepaald dat de vrijstellingen niet gelden voor handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt.
Deze verwijzing is nuttig omdat de decretale bepalingen anders vergeten dreigen te worden als een burger enkel het besluit leest.
o Generieke uitsluiting van de vrijstellingsregeling in gebieden met waterproblematiek (art. 1.6 Vrijstellingenbesluit)
Er wordt generiek bepaald dat de vrijstellingen niet gelden in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van artikel 32quaterdecies, § 2, van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging;
3° een afgebakende oeverzone als vermeld in artikel 3, § 2, 43°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid.
Deze uitsluiting geldt natuurlijk niet als het handelingen betreft die uitgevoerd worden door of in opdracht van de beheerder van de waterloop. Dan kan de vrijstellingsregeling wel van toepassing zijn. Dat wordt in het tweede lid verduidelijkt.
o Verduidelijking van de geldende vrijstelling voor open afsluitingen bij woningen of gebouwen (art. 2.1, 6°, en art. 3.1, 6°, Vrijstellingenbesluit)
We nemen alle twijfel weg over de vraag of toegangspoorten, pijlers en dergelijke onder de bestaande vrijstelling vallen.
Dit geldt zowel voor woningen als voor gebouwen, andere dan woningen.
Ook laten we de plaatsing van open afsluitingen toe, buiten de straal van 30 meter van de woning of het gebouw.
o Verduidelijking van de geldende vrijstelling voor niet-overdekte constructies bij woningen (art. 2.1, 8°, Vrijstellingenbesluit)
Artikel 2.1, 8° van het Vrijstellingenbesluit wordt aangepast zodat het duidelijk wordt dat:
i) de vrijstelling enkel slaat op niet overdekte constructies die geplaatst worden in de zij- of achtertuin en
ii) voor de berekening van de 80m² alleen de niet-overdekte constructies (bestaande en nieuwe constructies samen) in de zijtuin en achtertuin meegerekend moeten worden.
o Verstrenging inzake waterbeheersing (art. 2.1, en art. 3.1, Vrijstellingenbesluit)
De gewestelijke verordening hemelwater legt momenteel enkel infiltratievoorzieningen op bij vergunningsplichtige of meldingsplichtige handelingen. Daardoor kunnen belangrijke van vergunning of melding vrijgestelde oppervlakten verhard worden en rechtstreeks op de riolering aangesloten worden. Meerdere gemeenten signaleren dat hierdoor hun afkoppelingsbeleid doorkruist wordt. Door de aanpassing van de gewestelijke verordening hemelwater (verderop in het besluit) geldt de vrijstelling voor verhardingen enkel als de gewestelijke verordening wordt nageleefd (zie ook de verduidelijking van het begrip verordeningen in artikel 1.3, waardoor niet enkel gemeentelijke verordeningen nageleefd moeten worden, maar ook gewestelijke en provinciale). Aangezien de gewestelijke verordening van toepassing is vanaf 40 vierkante meter, betekent dit dat verhardingen groter dan 40 vierkante meter niet zonder voorafgaande infiltratievoorziening op de riolering kunnen worden aangesloten.
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-cc44b9d31c668224be67d042 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
o Vrijstelling voor constructies zoals ventilatiebuizen, airconditioningsinstallaties, schoorsteenpijpen, schoorstenen, dakgoten en hemelwaterafvoerbuizen aan of op een woning of gebouw (art. 2.1, 14° en art. 3.1, 10° )
Omwille van het eenvoudige en gangbare karakter werden een aantal handelingen en/of constructies aan zijgevels, achtergevels en daken van gebouwen (zowel woningen als andere gebouwen) reeds vrijgesteld van een vergunning. Het was de bedoeling van de Vlaamse Regering in 2010 om de vrijstelling vrij algemeen te formuleren zodat ook constructies zoals ventilatiebuizen, airco's, schoorsteenpijpen, schoorstenen, dakgoten en hemelwaterafvoerbuizen eronder zouden vallen.
Er rijst echter soms in de buitenwereld twijfel over de vraag hoe ver de bestaande vrijstelling gaat. Vandaar dat nu uitdrukkelijk aangegeven wordt dat voor het plaatsen van constructies zoals ventilatiebuizen, airco's, schoorsteenpijpen, schoorstenen, dakgoten en hemelwaterafvoerbuizen geen stedenbouwkundige vergunning nodig is, op voorwaarde dat deze niet meer dan drie meter boven de nok van het gebouw uitsteken.
Dit geldt zowel voor woningen als voor gebouwen, andere dan woningen.
o Vrijstelling voor afsluitingen en poorten in zeehavengebied (art. 3.1, 7° /1)
Een hoogte van 2 meter is in zeehavengebied, waar het over grote, weinig bewaakte terreinen kan gaan, vrij laag te noemen. Om voldoende veiligheid te verzekeren is een grotere afsluitingshoogte in deze gebieden aangewezen. Bovendien stoort dergelijke grotere hoogte er niet uit ruimtelijk oogpunt.
o Vrijstelling voor kleine tuinconstructies bij een gebouw (art. 3.2, 11° )
Kleine tuinconstructies bij woningen zijn vandaag de dag reeds vrijgesteld.
Echter, ook bij gebouwen, andere dan woningen, kunnen kleine tuinconstructies voorkomen. Zo zal een industrieel gebouw ook over een brievenbus beschikken.
De plaatsing van deze constructies wordt dan ook vrijgesteld.
o Vrijstelling voor selectieve verzameling en ophaling van afval (art. 2.1, 16°, 3.1, 12° en art. 10, 12° )
Voor de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval bij gebouwen is niet langer een vergunning vereist.
Voor de plaatsing ervan op privé-gebied, bij woningen, geldt dat de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.
Voor de plaatsing ervan op privé-gebied, bij gebouwen andere dan woningen, geldt dat de gezamenlijke oppervlakte kleiner is dan twintig vierkante meter.
Hierdoor wordt het mogelijk dat glasbollen of kledingcontainers geplaatst worden op bv. de parking van een grootwarenhuis.
Voor wat betreft selectieve verzameling en ophaling van afval op openbaar domein geldt dat de oppervlakte beperkt is tot maximaal 20 vierkante meter.
o Vrijstelling voor plaatsing van elektrische laadpalen (art. 2.1, 15° en art. 3.1, 14° )
De Vlaamse overheid ondersteunt en moedigt het gebruik van elektrische wagens aan. De batterij van dergelijke wagens moet echter op geregelde tijdstippen opgeladen worden.
De plaatsing van oplaadpalen bij woningen en andere gebouwen dan woningen wordt dan ook vrijgesteld.
De plaatsing van dergelijke oplaadpalen op openbaar domein is reeds vrijgesteld aangezien deze als gewone aanhorigheden van het openbaar wegdomein kunnen beschouwd worden.
```

### vcro-codex p-60d43bc6973bd5f55f1a3a30 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
§ 3. Regulariserende meldingen kunnen worden verricht onverminderd de strafbaarstelling van inbreuken op de meldingsplicht.
```

### vcro-codex p-0b1ebeed58d3a71c17d879b1 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e, lk-f5370e3d-d059-4017-be9b-d9c588017642)

```text
De Vlaamse Regering bepaalt de lijst van de handelingen waarvoor in afwijking van artikel 4.2.1 geen omgevingsvergunning voor stedenbouwkundige handelingen vereist is. Ze houdt hierbij rekening met:
1° het occasioneel karakter van de handelingen, of;
2° de ruimtelijke impact van de handelingen omwille van hun omvang, aard of ligging.
Handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt, worden uitgesloten van de lijst van handelingen waarvoor in afwijking van artikel 4.2.1 geen omgevingsvergunning voor stedenbouwkundige handelingen vereist is.
```

### vcro-codex p-598982f71e4140d4a06dc4f5 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e, lk-f5370e3d-d059-4017-be9b-d9c588017642)

```text
Een gemeentelijke stedenbouwkundige verordening kan voor het gehele grondgebied van de gemeente of voor een deel ervan, alleen een vergunningsplicht invoeren voor vrijgestelde of niet-vergunningsplichtige stedenbouwkundige handelingen die voorkomen op een door de Vlaamse Regering vast te stellen limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau.
Een verordening kan de vergunningsplicht niet vervangen door een meldingsplicht of vrijstelling. Een verordening kan een meldingsplicht niet vervangen door een vergunningsplicht of vrijstelling.
```

### flemish-permit-free-acts-decree-2010-07-16 p-51fa6ccb0346625a154e420b (context by lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
Art. 12/1.2. [1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van elektrische laadpalen op of aan bestaande, hoofdzakelijk vergunde of vergund geachte verhardingen.]1
----------
(1)<Ingevoegd bij BVR 2024-06-07/26, art. 20, 021; Inwerkingtreding : 24-08-2024>
```

### flemish-permit-free-acts-decree-2010-07-16 p-2a12e8585c34d665e399bc17 (cited by lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
Art. 12/1.3. [1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het aanbrengen van maximaal één overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter. De lengtebeperking geldt niet als de overwelving gebeurt ten behoeve van de aanleg van vrijliggende fietspaden.]1
----------
(1)<Ingevoegd bij BVR 2026-02-06/03, art. 25, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-4e6044e291c217e782837ec3 (context by lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
Art. 12/1.4. [1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het plaatsen van jachtkansels voor zover aan een van volgende voorwaarden voldaan:
1° plaatsing buiten woongebied;
2° plaatsing op minstens 500 meter verwijderd van een verspreide of geclusterde bewoning buiten woongebied.]1
----------
(1)<Ingevoegd bij BVR 2026-02-06/03, art. 25, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-ed5e1ae7866cf652e1b9ccb1 (context by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

```text
Art. 7.1.[1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde handelingen uit te voeren als die tijdelijke handelingen plaatsvinden op openbaar domein, op het goed of binnen de [2 werk- en werfstrook]2 die afgebakend is in de omgevingsvergunning voor stedenbouwkundige handelingen of in de meldingsakte. [2 De tijdelijke handelingen worden ongedaan gemaakt binnen de dertig dagen na het einde der werken]2 .
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van verplaatsbare constructies tijdens de uitvoering van vergunde verbouwingen of herbouwingen van gebouwen, meldingsplichtige verbouwingen of herbouwingen waarvan akte is genomen of van vergunning vrijgestelde [3 of niet vergunningsplichtige]3 verbouwingen als aan al de volgende voorwaarden is voldaan :
1° de constructies worden gebruikt om functies in onder te brengen die door de uitvoering van de handelingen niet meer kunnen plaatsvinden in de te verbouwen of herbouwen gebouwen;
2° de constructies worden niet langer dan twee jaar geplaatst in geval van vergunde of meldingsplichtige verbouwingen of herbouwingen en niet langer dan een jaar in geval van verbouwingen die vrijgesteld zijn van vergunning [3 of niet vergunningsplichtig zijn]3;
3° de maximale hoogte is beperkt tot 3,5 meter;
4° bij plaatsing op een goed dat niet tot het openbaar domein behoort, wordt de constructie op minimaal twee meter afstand van de zijdelingse en van de achterste perceelsgrens geplaatst;
5° de constructies worden verwijderd binnen dertig dagen nadat de verbouwde of herbouwde gebouwen in gebruik zijn genomen.]1
----------
(1)<BVR 2018-09-28/07, art. 16, 012; Inwerkingtreding : 22-11-2018>
(2)<BVR 2024-06-07/26, art. 14, 021; Inwerkingtreding : 24-08-2024>
(3)<BVR 2026-02-06/03, art. 15, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-d99b55289ffa103f47c16146 (cited by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

```text
Art. 7.2.[1 Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de tijdelijke plaatsing van constructies, met uitzondering van publiciteitsinrichtingen, op voorwaarde dat aan de volgende voorwaarden voldaan is :
1° [2 op hetzelfde goed wordt een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschreden. Op de eerste dag van de plaatsing van de constructie begint de periode van dertig dagen te lopen, ongeacht of de constructie de volle dertig dagen geplaatst blijft. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;]2
2° de plaatsing gebeurt niet in een ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;
3° de constructies brengen de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° de plaatsing gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.]1
----------
(1)<BVR 2014-01-17/15, art. 7, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 21, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 674, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-415c8a8feaa7de46905f3b29 (context by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

```text
Art. 7.3.[1 Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor een tijdelijke wijziging van de hoofdfunctie van een bestaand, hoofdzakelijk vergund of vergund geacht gebouw, als de tijdelijke functiewijziging een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschrijdt. Op de eerste dag van de functiewijziging begint de periode van dertig dagen te lopen, ongeacht of de functiewijziging de volle dertig dagen gebeurt. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet.
Een stedenbouwkundige vergunning is niet nodig voor een tijdelijke wijziging van de hoofdfunctie van een bestaand, hoofdzakelijk vergund of vergund geacht gebouw, waar op regelmatige basis aan jeugdwerk wordt gedaan, naar tijdelijke overnachtingsplaats voor jeugd, als aan al volgende voorwaarden is voldaan:
1° het jeugdwerk wordt georganiseerd door een lokaal jeugdwerkinitiatief als bedoeld in artikel 9, § 3, tweede lid, van het decreet van 20 januari 2012 houdende een vernieuwd jeugd- en kinderrechtenbeleid;
2° het lokaal jeugdwerkinitiatief is aangesloten bij een landelijk georganiseerde jeugdvereniging, erkend met toepassing van artikel 9, § 2, van het voormelde decreet;
3° het jeugdwerk wordt voornamelijk georganiseerd voor jongeren tot en met zestien jaar.]1
----------
(1)<BVR 2016-07-15/42, art. 22, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 675, 009; Inwerkingtreding : 23-02-2017>
```

### vcro-codex p-261f462533f1b4e97905c671 (context by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee, lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Voor de toepassing van deze codex wordt verstaan onder :
1° afschrift : een fotokopie of een digitale kopie;
2° ...
3° beveiligde zending : één van de hiernavolgende betekeningswijzen :
a) een aangetekend schrijven,
b) een afgifte tegen ontvangstbewijs,
c) elke andere door de Vlaamse Regering toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
4° departement: het Departement Omgeving;
4°/0 dienst bevoegd voor veiligheidsrapportage: de administratie, vermeld in artikel 4/1.1.1, eerste lid, 2°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
4° /1 effectbeoordeling : de effectonderzoeken en effectrapportages die noodzakelijk zijn om een ruimtelijk uitvoeringsplan te onderbouwen, of als ondersteuning voor de te nemen beslissingen;
4° /2 erkennings-, rangschikkings- en beschermingsbesluiten inzake onroerend erfgoed : de erkennings-, rangschikkings- en beschermingsbesluiten, genomen met toepassing van de wet van 7 augustus 1931 op het behoud van monumenten en landschappen, het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg en het Onroerenderfgoeddecreet van 12 juli 2013;
5° functie : het feitelijk gebruik van een onroerend goed of een gedeelte daarvan;
6° grondruilplan : het grondruilplan, vermeld in artikel 2.1.65 van het decreet van 28 maart 2014 betreffende de landinrichting;
7° handelingen : werkzaamheden, wijzigingen of activiteiten met ruimtelijke implicaties;
8° herverkaveling uit kracht van wet met planologische ruil : de herverkaveling uit kracht van wet met planologische ruil, vermeld in artikel 2.1.61 van het decreet van 28 maart 2014 betreffende de landinrichting;
8°/1 kwaliteitsbeoordeling:
a) in geval van een milieueffectrapportage: de beoordeling van het milieueffectrapport door het Vlaams expertisecentrum m.e.r., waarin wordt beoordeeld of het milieueffectrapport voldoet aan de essentiële kenmerken, vermeld in artikel 4.2.1, tweede lid, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, door over de inhoudsafbakening van het milieueffect-rapport te adviseren en het milieueffectrapport daaraan te toet-sen;
b) in geval van een veiligheidsrapportage: de beoordeling van de vei-ligheidsrapportage door de dienst, bevoegd voor veiligheidsrappor-tage, waarin wordt beoordeeld of de veiligheidsrapportage voldoet aan de essentiële kenmerken, vermeld in artikel 4/1.1.3, tweede lid, van het voormelde decreet, door:
1) vast te stellen dat geen ruimtelijk veiligheidsrapport vereist is;
2) de inhoudsafbakening van het ruimtelijk veiligheidsrapport te bepalen en het ruimtelijk veiligheidsrapport daaraan te toetsen;
```

### vcro-codex p-cbd7e860d2a5a3d63def2606 (cited by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee, lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
8° /2 landcommissie: een landcommissie als vermeld in artikel 2.2.1 van het decreet van 28 maart 2014 betreffende de landinrichting;
9° plan van aanleg : een gewestplan, een algemeen plan van aanleg of een bijzonder plan van aanleg;
9° /1 projectbesluit : een besluit als vermeld in artikel 2, 10°, van het decreet van 25 april 2014 betreffende complexe projecten;
9° /2 rooilijn: de scheiding tussen de openbare weg en de aangelande eigendommen, vermeld in het decreet van 8 mei 2009 houdende vaststelling en realisatie van de gewestelijke rooilijnen en het decreet van 3 mei 2019 houdende de gemeentewegen;
9° /3 rooilijnplan: een plan houdende de vaststelling van de rooilijn als vermeld in het decreet van 8 mei 2009 houdende vaststelling en realisatie van de gewestelijke rooilijnen en het decreet van 3 mei 2019 houdende de gemeentewegen;
10° ruimtelijk kwetsbare gebieden :
a) de volgende gebieden, aangewezen op plannen van aanleg :
1) agrarische gebieden met ecologisch belang,
2) agrarische gebieden met ecologische waarde,
3) bosgebieden,
4) brongebieden,
5) groengebieden,
6) natuurgebieden,
7) natuurgebieden met wetenschappelijke waarde,
8) natuurontwikkelingsgebieden,
9) natuurreservaten,
10) overstromingsgebieden,
11) parkgebieden,
12) valleigebieden,
b) de volgende gebieden, aangewezen op ruimtelijke uitvoeringsplannen:
```

### vcro-codex p-18adde10734ce595d8e147f5 (context by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee, lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
1) gebieden sorterend onder de categorie van gebiedsaanduiding bos;
2) gebieden sorterend onder de subcategorie van gebiedsaanduiding parkgebied;
3) gebieden sorterend onder de categorie van gebiedsaanduiding reservaat en natuur;
4) agrarische gebieden met ecologisch belang
c) het Vlaams Ecologisch Netwerk, bestaande uit de gebiedscategorieën Grote Eenheden Natuur en Grote Eenheden Natuur in Ontwikkeling, vermeld in het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu,
d) de beschermde duingebieden en de voor het duingebied belangrijke landbouwgebieden, aangeduid krachtens artikel 52, § 1, van de wet van 12 juli 1973 op het natuurbehoud;
11° stedenbouwkundige ambtenaar : de gewestelijke, de provinciale of de gemeentelijke stedenbouwkundige ambtenaar die bevoegd is voor het geografische gebied waarop zijn taken vermeld in deze codex betrekking hebben;
12° ...;
13° stedenbouwkundig voorschrift: een reglementaire bepaling, opgenomen in:
a) een ruimtelijk uitvoeringsplan;
b) een plan van aanleg;
c) een stedenbouwkundige verordening, of een bouwverordening vastgelegd op grond van het decreet betreffende de ruimtelijke ordening, gecoördineerd op 22 oktober 1996;
d) het herkenbare onderdeel van een projectbesluit dat geldt als ruimtelijk uitvoeringsplan;
14° strategische adviesraad : de strategische adviesraad, opgericht bij het decreet van 10 maart 2006 houdende de oprichting van de strategische adviesraad Ruimtelijke Ordening - Onroerend Erfgoed;
15° (sub)categorie van gebiedsaanduiding : een generieke gebiedsbestemming, vermeld in artikel 2.2.6, § 2;
16° Vlaamse Belastingdienst : de gewestelijke administratie, bevoegd voor de inning en invordering van de Vlaamse belastingen;
16°/1 Vlaams expertisecentrum m.e.r.: het Vlaams expertisecentrum m.e.r., vermeld in artikel 4.1.1, 19°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
17° Vlaamse Grondenbank : afdeling van de Vlaamse Landmaatschappij, opgericht volgens het decreet van 16 juni 2006 betreffende de oprichting van de Vlaamse Grondenbank en houdende wijziging van diverse bepalingen.
18° voorkeursbesluit : een besluit als vermeld in artikel 2, 19°, van het decreet van 25 april 2014 betreffende complexe projecten;
19° woonreservegebied: een gebied dat ressorteert onder:
```

### flemish-permit-free-acts-decree-2010-07-16 p-477e9be3f82bd2897ab5a1a6 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Art. 7.5.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het tijdelijk gebruiken van een terrein om op te kamperen in het kader van een evenement of door georganiseerde groepen kampeerders die onder toezicht van een of meer begeleiders staan als aan al de volgende voorwaarden is voldaan:
1° een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar wordt niet overschreden. Op de eerste dag van het gebruik begint de periode van dertig dagen te lopen, ongeacht of het gebruik de volle dertig dagen gebeurt. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;
2° het terrein ligt niet in een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
3° het gebruik brengt de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° het gebruik gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 23, 008; Inwerkingtreding : 01-04-2017>
(2)<BVR 2018-09-28/07, art. 17, 012; Inwerkingtreding : 22-11-2018>
HOOFDSTUK 8. - Wijzigingen van al ingerichte terreinen
```

### flemish-permit-free-acts-decree-2010-07-16 p-f52c36f1694baf6daa770830 (cited by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Art. 8.1.Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de herinrichting van de volgende [1 al dan niet omheinde]1 terreinen, als er [4 geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter]4 opgericht worden en als de herinrichting eigen is aan de functie van het terrein :
1° openbare begraafplaatsen,
2° openbare parken, openbare groenzones en publiek toegankelijke dierentuinen;
3° al dan niet openbare terreinen voor recreatie;
4° [4 openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat]4;
[3 4° /1 openbare carpoolparkings, park-and-ride parkings en Hoppinpunten;]3
5° sportterreinen;
6° terreinen voor waterzuivering, met inbegrip van de installaties;
7° terreinen [1 ondergrondse of bovengrondse]1 met installaties voor de productie, het transport en de distributie van drinkwater, elektriciteit of aardgas;
8° luchthavens als de start- of landingsbaan niet gewijzigd wordt;
[1 9° dienstenzones langs autosnelwegen.]1
----------
(1)<BVR 2016-07-15/42, art. 24, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 677, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2024-06-07/26, art. 15, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 16, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-0b1acf7eddd53505303ef8b3 (cited by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Art. 8.2.De vrijstelling, vermeld in artikel 8.1, geldt alleen als de handelingen voldoen aan de volgende voorwaarden :
1° de bestaande terreinen, gebouwen, constructies en verhardingen zijn hoofdzakelijk vergund of vergund geacht;
2° het terrein wordt niet uitgebreid en de [7 bestaande buffer- en groenzones rond het terrein blijven behouden]7;
3° er wordt geen vergunningsplichtige functiewijziging uitgevoerd;
4° [4 de handelingen betreffen niet het slopen of verwijderen van gebouwen, met uitzondering van het slopen of verwijderen, vermeld in hoofdstuk 13]4;
5° de handelingen zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;
6° de handelingen gaan niet gepaard met een ontbossing, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.
7° [3 [5 het hemelwater dat op de gebouwen, constructies en verhardingen valt, [6 wordt niet afgevoerd van het eigen terrein]6 ]5]3
8° [3 ...]3
----------
(1)<BVR 2014-01-17/15, art. 8, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(3)<BVR 2016-07-15/42, art. 25, 008; Inwerkingtreding : 29-09-2016>
(4)<BVR 2018-09-28/07, art. 18, 012; Inwerkingtreding : 22-11-2018>
(5)<BVR 2023-02-10/14, art. 17, 019; Inwerkingtreding : 02-10-2023>
(6)<BVR 2024-06-07/26, art. 16, 021; Inwerkingtreding : 24-08-2024>
(7)<BVR 2026-02-06/03, art. 17, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-aa137cd6d2f0c5231ed05703 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Art. 8.3.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor het optrekken van installaties en gebouwen van militair strategisch belang in gebieden die op de plannen van aanleg of op de uitvoeringsplannen aangegeven zijn als militair domein.
[2 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de aanleg van leidingen van militair strategisch belang en hun aanhorigheden.]2
[3 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het optrekken van installaties van militair strategisch belang, door of in opdracht van de militaire overheid, gericht op de verdediging van belangrijke infrastructuur.]3
----------
(1)<BVR 2015-11-27/29, art. 679, 009; Inwerkingtreding : 23-02-2017>
(2)<BVR 2018-09-28/07, art. 19, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 18, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-f3dd292e2fedd6f569638292 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
In artikel 7.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 28 september 2018 en gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “handelingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
2° in het tweede lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “verbouwingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
3° in het tweede lid, 2°, worden na de woorden “vrijgesteld zijn van vergunning” de woorden “of niet vergunningsplichtig zijn“ ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c76b5aa119c5162bef01dd2b (cited by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
In artikel 8.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015, 17 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in de aanhef worden de woorden “geen gebouwen” vervangen door de woorden “geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter”;
2° punt 4° wordt vervangen door wat volgt:
“4° openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat;“.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-1b0e006bf276bf16a4b3df62 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
In artikel 8.2, 2°, van hetzelfde besluit worden de woorden “bestaande bufferzones blijven behouden” vervangen door de woorden “bestaande buffer- en groenzones rond het terrein blijven behouden”.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-dae89634d07782b72dbcbe5e (context by lk-f5370e3d-d059-4017-be9b-d9c588017642)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- de Vlaamse Codex Ruimtelijke Ordening, artikel 4.2.5, vervangen bij decreet het decreet van 17 mei 2024.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 17 juni 2025.
- De Strategische Adviesraad Ruimtelijke Ordening - Onroerend Erfgoed heeft advies gegeven op 27 augustus 2025.
- De Raad van State heeft advies nr. 78.589/1 gegeven op 24 december 2025, met toepassing van artikel 84, §1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-2709d79c47a10052b0f795b0 (cited by lk-f5370e3d-d059-4017-be9b-d9c588017642)

```text
Voor de volgende stedenbouwkundige handelingen kan de gemeenteraad met een stedenbouwkundige verordening een vergunningsplicht invoeren:
1° hoogstammige bomen vellen die geen deel uitmaken van een bos, die liggen binnen een straal van maximaal vijftien meter rondom de woning, de landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de bedrijfswoning of bedrijfsgebouwen. De vergunningsplicht geldt niet als die bomen geveld worden om de redenen, vermeld in artikel 6.1, eerste lid, 2° tot en met 7°, van het Stedenbouwkundig Vrijstellingenbesluit;
2° bomen vellen die op een hoogte van één meter boven het maaiveld een stamomtrek tussen 50 centimeter en één meter hebben, en die liggen buiten een straal van vijftien meter rondom de woning, de landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de bedrijfswoning of bedrijfsgebouwen en die geen deel uitmaken van een bos. De vergunningsplicht geldt niet als die bomen geveld worden om de redenen, vermeld in artikel 6.1, eerste lid, 2° tot en met 7°, van het Stedenbouwkundig Vrijstellingenbesluit;
3° bomen vellen die op een hoogte van één meter boven het maaiveld een stamomtrek tussen 50 centimeter en één meter hebben, en die liggen binnen een straal van maximaal vijftien meter rondom de woning, de landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de bedrijfswoning of bedrijfsgebouwen en die geen deel uitmaken van een bos. De vergunningsplicht geldt niet als die bomen geveld worden om de redenen, vermeld in artikel 6.1, eerste lid, 2° tot en met 7°, van het Stedenbouwkundig Vrijstellingenbesluit;
4° houtige beplantingen met erfgoedwaarde, opgenomen in de inventaris van landschappelijk erfgoed, vermeld in artikel 4.1.1, eerste lid, 4°, van het Onroerenderfgoeddecreet van 12 juli 2013, vellen of rooien;
5° de volgende handelingen aan het dak en de buitenmuren uitgevoerd aan beschermde monumenten en aan goederen in beschermde stads- en dorpsgezichten:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het wijzigen van de kleur van de afwerkingslagen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van de textuur of samenstelling van de afwerkingslagen, inclusief het verwijderen van voegen en het hervoegen;
d) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
e) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
f) het aanbrengen van publiciteitsinrichtingen;
g) het aanbrengen van zonnepanelen of zonneboilers, of van bovengrondse onderdelen van warmtepompen en airco’s.
6° de handelingen, vermeld in punt 5°, uitgevoerd aan niet beschermd onroerend erfgoed. De gemeentelijke stedenbouwkundige verordening bakent het deel van het grondgebied af dat omwille van zijn architectonische, stedenbouwkundige, esthetische, culturele, historische of wetenschappelijke waarde, aan de vergunningsplicht onderworpen wordt. De afbakening kan per gebied, per straatwand, per kadastraal perceel of op een andere wijze gebeuren.
In het eerste lid wordt verstaan onder:
1° hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft;
2° Stedenbouwkundig Vrijstellingenbesluit: het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is.
De gemeentelijke stedenbouwkundige verordening, vermeld in het eerste lid, geeft aan voor welke van de punten, vermeld in het eerste lid, 1° tot en met 6°, de gemeente in kwestie een vergunningsplicht invoert. De gemeentelijke stedenbouwkundige verordening kan daarbij niet afwijken van de tekst van die punten.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-b0f720f91e841c2228578aac (cited by lk-f5370e3d-d059-4017-be9b-d9c588017642)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-cae93e02fa5c8d4094259f49 (context by lk-f5370e3d-d059-4017-be9b-d9c588017642)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### vcro-codex p-2926c75157a1cb2268911a51 (context by lk-f5370e3d-d059-4017-be9b-d9c588017642)

```text
De gemeenteraden en provincieraden brengen eventueel bestaande bouwverordeningen of stedenbouwkundige verordeningen waarin bijkomende vergunningsplichten of meldingsplichten zijn opgenomen die niet zijn voorzien in artikel 4.2.5, in overeenstemming met de bepalingen van deze codex binnen een termijn van twee jaar na datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld.
Bepalingen in bestaande gemeentelijke of provinciale stedenbouwkundige verordeningen die bijkomende vergunningsplichten ingevoerd hebben, die niet zijn voorzien in artikel 4.2.5, worden van rechtswege opgeheven twee jaar na de datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld.
Bepalingen in bestaande gemeentelijke of provinciale stedenbouwkundige verordeningen die bijkomende meldingsplichten regelen, worden van rechtswege opgeheven twee jaar na de datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld.
```

