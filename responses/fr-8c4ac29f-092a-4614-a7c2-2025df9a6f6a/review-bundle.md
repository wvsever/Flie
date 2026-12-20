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
  "seconds": 15.5,
  "detail": "run by the remote factory executor at 6e7eb119c4a9a06009b28eb0cc5fe7e505185c35"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at 6e7eb119c4a9a06009b28eb0cc5fe7e505185c35"
 }
]
```

## lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20

- inputSha256: `d475aa83eaf316da7010a21b917fb4f75ccc8c9ea96e7c26a6effb17a03aec4e`
- dependencyDigests: `{}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7315c565ffbde643dc30b67a (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-79747d0142ba1bc8bd9a6f84 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-027e91992e42aa133ac96177 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-d9a0a882cb73710797d12db5 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-cb1adf6c2e51bd077b1442db (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-3310f8c9baa14dc8ba18f7db (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-d4f5b94a2b52e3147027d1a8 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-b1a1cf7611423e5b0b395c87 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-589a8a9fee92625cbf67de0d (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-54cd9a1157a97b51d00aaa74 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-d5c2acb5d3b538eef698d895 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-162c61f6992b59df5e6ff26a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9a0801fa6cdad8dcde425e25 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7f1ba6e57a32bfabe5835242 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-655bc70eddd10866ad99395b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7e772187a80f463ca0f4eb5d (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-6340f0b25a575e4b19f2425a (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-bfcb9d32769a35e4fd9a0821 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9d168038d15baa1b677f0e21 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-101a3905991bb61f57af17a8 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c75efd77d34f46efa3a80ff5 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-f161cd4f90465a0af494154b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-d4aa362bf87ff009328f9e1a (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature headings E (annex volumes such as a garage, workshop or pool house), F (covered parking), G (garden shed) and J (awnings, terrace covers, terraces, garden greenhouses): the rows are marked as not requiring an architect, including one detached annex of at most 40,00 m² (2,50 m under the cornice, 3,50 m at the ridge) at least 2,00 m from the boundary, one carport of at most 40,00 m², one garden shed of at most 20,00 m² at least 1,00 m from the boundaries, and awnings and terrace covers of at most 40,00 m² in total and 3,50 m high","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-79747d0142ba1bc8bd9a6f84","quote":"E Placement Conforme aux prescriptions décrétales et\nd’installations et réglementaires du plan de secteur ou aux\nconstruction ou normes du guide régional d’urbanisme.\nreconstruction Un seul par propriété c’est-à-dire qu’il n’en\nd’un volume existe pas d’autre sur la propriété.\nannexe tels que : 1 Non destiné à l’habitation ou à l’hébergement\ntouristique.\n• garage, Situation :\nx x"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-027e91992e42aa133ac96177","quote":"• atelier, • Les actes et travaux ne sont pas situés\n• pool house, dans une zone soumise à un aléa élevé\n• dalle de d’inondation. .\nstockage, • Sauf lorsqu’il s’agit d’un volume destiné à\n• bâtiments un véhicule motorisé, il est érigé à\npréfabriqués, l'arrière d’un bâtiment existant.\n•… • Lorsqu’il s’agit d’un volume destiné à un\nvéhicule motorisé, ce volume est en"},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-d9a0a882cb73710797d12db5","quote":"relation directe avec la voirie de desserte\net le plan de l’élévation à rue du volume\nannexe n’est pas situé au-delà du plan de\nl’élévation arrière du bâtiment principal.\nImplantation : à 2,00 m minimum de la limite\nmitoyenne.\nSuperficie maximale : 40,00 m².\nVolumétrie : sans étage, toiture plate ou à un\nversant ou plusieurs versants.\nHauteurs maximales calculées par rapport au\nniveau naturel du sol et pour autant que le\nniveau de gouttière soit inférieur au niveau de\ngouttière du volume principal et que les\nconditions suivantes soient respectées :\na) 2,50 m sous corniche ;\nb) 3,50 m au faîte ;\nc) le cas échéant, 3,20 m à l'acrotère.\nMatériaux : bois pour les élévations ou tout"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-cb1adf6c2e51bd077b1442db","quote":"autre matériau de tonalité similaire à ceux du\nbâtiment principal."},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-b1a1cf7611423e5b0b395c87","quote":"La construction d’un volume annexe ou le\nplacement d’une installation non visé (e) au\npoint 1 à 4 ou qui ne remplit pas les conditions\nvisées aux points 1 à 4, non destinée à\n5 l’habitation ou à l’hébergement touristique et x x\nqui forme une unité fonctionnelle avec une\nconstruction ou un ensemble de constructions\nexistant pour autant que l’emprise au sol de\nl’ensemble formé soit au maximum doublée."},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-589a8a9fee92625cbf67de0d","quote":"La démolition ou l’enlèvement d’une annexe,\nd’une installation technique, d’une construction\nou d’un bâtiment préfabriqué visés aux points 1\nà 5 pour autant que les déchets provenant de la\n6 x x\ndémolition ou l’enlèvement soient évacués."},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-54cd9a1157a97b51d00aaa74","quote":"F Espace de Un seul espace de stationnement couvert par\nstationnement propriété c’est-à-dire qu’il n’en existe pas\ncouvert, accès et d’autre sur la propriété\nparcage Situation :\na) en relation directe avec la voirie de\ndesserte ;\nb) le plan de l’élévation à rue de l’espace de\nstationnement couvert ne peut être\nsitué au-delà du plan de l’élévation\narrière du bâtiment principal ;\nc) les actes et travaux ne sont pas situés\ndans une zone soumise à un aléa élevé\nd’inondation.\nSuperficie maximale : 40,00 m²\nVolumétrie : toiture plate ou à un ou plusieurs\nversants\n1 Hauteurs maximales : x x\na) 2,50 m sous corniche ;"},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-d5c2acb5d3b538eef698d895","quote":"b) 3,50 m au faîte ;\nc) le cas échéant, 3,20 m à l'acrotère.\nMatériaux :\na) structure constituée de poteaux en bois,\nen béton, métalliques ou de piliers en\nmatériaux similaires au parement du\nbâtiment existant ou d’une tonalité\nsimilaire à ceux-ci ;\nb) toiture à un ou plusieurs versants en\nmatériaux similaires à ceux du bâtiment\nprincipal."},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-162c61f6992b59df5e6ff26a","quote":"L’espace de stationnement couvert autre qui ne\n3 remplit pas les conditions visées aux points 1 et x x\n2."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7f1ba6e57a32bfabe5835242","quote":"G Abri de jardin et Un seul abri ou une seule remise par propriété\nremise c’est-à-dire qu’il n’en existe pas d’autre sur la\n1 propriété. x x\nSituation :\na) dans les espaces de cours et jardins ;"},{"id":"e14","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-655bc70eddd10866ad99395b","quote":"b) soit non visible de la voirie, soit situé(e) à\nl’arrière du bâtiment par rapport au\ndomaine public de la voirie ;\nc) les actes et travaux ne sont pas situés\ndans une zone soumise à un aléa élevé\nd’inondation.\nImplantation : à 1,00 m au moins des limites\nmitoyennes.\nSuperficie maximale : 20,00 m².\nVolumétrie : toiture à un ou plusieurs versants\nou toiture plate.\nHauteurs maximales :\na) 2,50 m à la gouttière ;"},{"id":"e15","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7e772187a80f463ca0f4eb5d","quote":"b) 3,50 m au faîte ;\nc) Le cas échéant, 3,20 m à l’acrotère.\nMatériaux : en bois ou tout autre matériau de\ntonalité similaire avec le bâtiment ou le milieu\nauquel il se rapporte.\nLes abris de jardin ou les remises qui ne\n2 x x\nremplissent pas les conditions visées au point 1."},{"id":"e16","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-9d168038d15baa1b677f0e21","quote":"J Aménagements, Le placement d’auvents, de tentes solaires ou\naccessoires et de couvertures d’une terrasse située au niveau\nmobiliers du sol, accolés ou isolés.\nSituation : dans les espaces de cours et jardins.\n1 Hauteur maximale : 3,50 m. x x\nSuperficie maximale totale de l’ensemble de ces\naménagements : 40,00 m².\nImplantation : à 2,00 m au moins des limites\nmitoyennes."},{"id":"e17","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c75efd77d34f46efa3a80ff5","quote":"La création de terrasses aux abords d’une ou\nplusieurs constructions existantes.\nSituation : Les actes et travaux ne sont pas situés\ndans une zone soumise à un aléa élevé\nd’inondation.\n4 x x\nImplantation : au niveau du sol.\nCondition : la création ne requiert pas de\nmodification sensible du relief du sol au sens de"},{"id":"e18","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-f161cd4f90465a0af494154b","quote":"Le placement de serres de jardin qui totalisent\nune superficie maximale de 20 m2.\n5 Situation : x x"},{"id":"e19","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-65b4ac53be4e0e79f8f90ba6","quote":"12° volume annexe : une construction d’un volume isolé, situé sur la même propriété que le\nbâtiment principal et qui forme une unité fonctionnelle avec celui-ci ;"},{"id":"e20","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout\nou en partie dans une zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa\nélevé par ruissellement concentré identifié dans la cartographie de l’aléa d’inondation"},{"id":"e21","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e22","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e23","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-54cd9a1157a97b51d00aaa74","quote":"Les actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e24","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-f161cd4f90465a0af494154b","quote":"5 Situation : x x\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e25","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e26","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe et\nqui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e27","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe d’un\nbien repris pastillé à l’inventaire régional du patrimoine ;"}],"actor":{"text":"The applicant or building owner who would otherwise have to call on an architect; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e2","e3"]},"action":{"text":"For rows E1, E5, E6, F1, F3, G1, G2, J1, J4 and J5, described below, the table marks the column of works that do not require the compulsory intervention of an architect; E1, E6, F1, G1, J1, J4 and J5 are also marked exempt from a planning permit, and E5, F3 and G2 of limited impact.","evidenceIds":["e1","e3","e4","e8","e9","e10","e12","e13","e15","e16","e17","e18"]},"conditions":[{"text":"E1: placing, building or rebuilding an annex volume (a detached volume on the same property forming a functional unit with the main building), such as a garage, workshop, pool house, storage slab or prefabricated building: conforming to the sector plan or the regional planning guide; only one on the property; not for housing or tourist accommodation; not in a high flood-hazard zone; built at the rear of an existing building unless it is for a motor vehicle, in which case it relates directly to the serving road and its street elevation is not beyond the main building's rear elevation; at least 2,00 m from the boundary; at most 40,00 m²; no upper floor; heights from natural ground level, gutter below the main volume's, of at most 2,50 m under the cornice, 3,50 m at the ridge and, where relevant, 3,20 m at the parapet; wooden elevations or another material of a tone similar to the main building.","evidenceIds":["e4","e5","e6","e7","e19","e20"]},{"text":"E5 (limited impact): building another annex volume or installation, or one that does not meet the conditions of points 1 to 4, not for housing or tourist accommodation and forming a functional unit with existing constructions, provided the footprint of the whole is at most doubled. E6: demolishing or removing an annex, technical installation, construction or prefabricated building of points 1 to 5, provided the waste is removed and the works are not in a high flood-hazard zone (the 'Situation' line that follows row 6 is inside row 6's cell on the rendered page).","evidenceIds":["e8","e9","e23"]},{"text":"F1: one covered parking space per property, directly related to the serving road, its street elevation not beyond the main building's rear elevation, not in a high flood-hazard zone; at most 40,00 m²; heights of at most 2,50 m under the cornice, 3,50 m at the ridge and, where relevant, 3,20 m at the parapet; a structure of wooden, concrete or metal posts or pillars matching the existing building, and a pitched roof in materials similar to the main building. F3 (limited impact): other covered parking spaces.","evidenceIds":["e10","e11","e12"]},{"text":"G1: one garden shed or store per property, in the yard or garden, either not visible from the road or at the rear of the building, not in a high flood-hazard zone, at least 1,00 m from the boundaries, at most 20,00 m², heights of at most 2,50 m at the gutter, 3,50 m at the ridge and, where relevant, 3,20 m at the parapet, in wood or a material of similar tone. G2 (limited impact): sheds that do not meet these conditions.","evidenceIds":["e13","e14","e15"]},{"text":"J1: awnings, sun blinds or covers of a ground-level terrace, attached or detached, in the yard or garden, at most 3,50 m high, at most 40,00 m² in total, at least 2,00 m from the boundaries. J4: terraces next to existing constructions, at ground level, not in a high flood-hazard zone and without a significant change of the ground relief. J5: garden greenhouses totalling at most 20 m2, not in a high flood-hazard zone.","evidenceIds":["e16","e17","e18","e24"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that building or rebuilding an annex volume, and enlarging, destroying or demolishing a building, construction or installation, are not exempt from a planning permit where they are in a protection zone within the Walloon Heritage Code or concern a property marked ('pastillé') in the regional heritage inventory. The passage speaks of the permit exemption only; it does not say whether the architect mark of the table still applies to such works.","evidenceIds":["e25","e26","e27"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived table is the version applicable from that date.","evidenceIds":["e21","e22"]}],"quantities":[{"text":"Thresholds quoted: annex 40,00 m², 2,00 m from the boundary, 2,50 m under the cornice and 3,50 m at the ridge (E1); carport 40,00 m² (F1); shed 20,00 m², 1,00 m from the boundaries (G1); awnings and terrace covers 3,50 m high and 40,00 m² in total, 2,00 m from the boundaries (J1); greenhouses 20 m2 (J5).","evidenceIds":["e6","e10","e14","e16","e18"]}],"limitations":["How the marks were read: the archived Wallex PDF gives each row an 'x' in up to three columns, headed 'Sont exonérés du permis d’urbanisme', 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'. The extracted text quoted here keeps the marks ('1 x x') but not their horizontal position, so the quotes themselves do not show which column each 'x' is in. The columns were read from the PDF's text positions (pdftotext -layout) and checked by Fable on 10 December 2026 on a copy of the archived PDF, from the word coordinates (pdftotext -tsv) and from rendered pages: the marks sit at three horizontal positions only (about 425, 471 and 530 pt), under the three headings in that order, and the columns stated for the rows of this proposition match. Of the 175 mark lines found on the 43 pages, 135 fall in the permit-exempt and architect columns, 35 in the limited-impact and architect columns, 3 in the architect column alone (B5, K1, K2) and 2 in the limited-impact column alone (B7 and D2, which therefore do not carry the architect exemption); each of the 175 numbered rows has a mark line. A spot check of the Gazette's own table of 29 April 2025 as page images (pp. 45483 to 45486: rows A9 to A13, B1 to B9, C1 to C3, D1, D2 and E1) showed the same marks; the other rows were not compared with the Gazette, whose table has no usable text layer in the archived copy.","Rows E2 to E4 (technical installations, buildings and storage slabs of an existing business in an economic activity zone), F2 (covered bicycle parking of at most 60 m²), F4 to F6 (removal and open-air parking), G3 (removal of sheds), J2, J3 and J6 to J9 (garden furniture, lighting, paths, fences and walls not on the boundary), H (pools) and I (ponds) are also marked as not requiring an architect but are not described here; boundary fences and walls are in lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4. Several E1 conditions are bullet points in the table; whether the 'Situation' bullets are cumulative is not stated in so many words.","Source: Wallex consolidated annex to art. R.IV.1-1 (v.41.2, 'version applicable à partir du 1er mai 2025'), archived as walloon-codt-r-iv-1-1-nomenclature-wallex-2025; it begins in the definitions (11° onwards), so the first paragraphs of art. R.IV.1-1 are quoted from the Gazette of 29 April 2025. Whether the table changed after the version archived, and force on 10 December 2026, were not verified. Rubrics U1, V1 and V2 entered into force on 1 July 2025 and are not covered here. The German-speaking Community's own version of R.IV.1-1 is not covered.","Art. R.IV.1-2 adds further acts that need no architect (see lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'structure portante', 'non visible depuis la voirie', 'mêmes matériaux' or 'tonalité similaire' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-274f12b5-3836-4dc7-8246-30740dd9974b

- inputSha256: `c72513f008922836de7dbcd54e976acb47219f669ea325fa709f0cb0ccb206fb`
- dependencyDigests: `{}`
- passages: public-road-code-royal-decree-2024/p-30ed2ac73a6fc040b5454d87 (context), public-road-code-royal-decree-2024/p-612f1d4037e65f3294572c66 (cited), public-road-code-royal-decree-2024/p-13ba44b6e190b47dfdc14ff1 (context), public-road-code-royal-decree-2024/p-512cb4faacb685cb3fafc4a2 (context), public-road-code-royal-decree-2024/p-c5727dfd0d1338950d1a8669 (cited), public-road-code-royal-decree-2024/p-d2335ea226b680b576cc72fd (cited), public-road-code-royal-decree-2024/p-48848655076bbceb9d20eb16 (context), vehicle-technical-royal-decree-1968/p-41a26f23fe4c6fb245ed3776 (context), vehicle-technical-royal-decree-1968/p-4ae2b15c048342e2c4cb7008 (cited), vehicle-technical-royal-decree-1968/p-f728424dcb8210f9a132d901 (cited), vehicle-technical-royal-decree-1968/p-28c726b1879e930efa0556f5 (context), road-code-1975/p-76921fa150d6ff9b677e8c76 (context), road-code-1975/p-e203cc77dc0cc85c61220747 (cited), road-code-1975/p-5090a281831716f6e5039a0b (context), public-road-code-royal-decree-2024/p-fed31dc324732b7f374974d5 (context), public-road-code-royal-decree-2024/p-71ec8dbdae590bf47463643b (cited), public-road-code-royal-decree-2024/p-8a359b709e6006646a5f8f43 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-274f12b5-3836-4dc7-8246-30740dd9974b","kind":"prohibition","title":"Code of the public road (royal decree of 3 June 2024, in force 1 June 2027), arts. 44, § 1 and 46, §§ 1, 3 and 4: orange-yellow flashing lights may only be used in two listed cases, 1° while the vehicles fitted with them are actually used for the tasks for which the technical regulation of cars allows them, 2° when the vehicle's presence on the public road is a hindrance or danger to traffic (the list has no connecting word; art. 32.2 of the 1975 regulation, which the report says is taken over, says \"of\"); they must be visible in all directions; search lights and projectors used during work may only be used when absolutely necessary and may never hinder other road users; lights other than those provided for are prohibited; under art. 28 of the technical regulation of cars of 15 March 1968, vehicles used to build, maintain, supervise or inspect the road network and installations on, above or under the roads may carry them, tow trucks and vehicles wider than 3 m must, and the minister may allow other vehicles","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"public-road-code-royal-decree-2024","passageId":"p-612f1d4037e65f3294572c66","quote":"Het is verboden andere lichten te gebruiken dan die welke in deze code of in de technische reglementen van de auto's of van de bromfietsen en motorfietsen voorgeschreven of voorzien zijn."},{"id":"e2","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c5727dfd0d1338950d1a8669","quote":"De oranje-gele knipperlichten mogen slechts gebruikt worden:"},{"id":"e3","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c5727dfd0d1338950d1a8669","quote":"gedurende de tijd dat de voertuigen uitgerust met deze lichten werkelijk gebruikt worden voor de taken waarvoor zij ermee mogen uitgerust zijn overeenkomstig het technisch reglement van de auto's;"},{"id":"e4","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c5727dfd0d1338950d1a8669","quote":"wanneer de aanwezigheid van die voertuigen op de openbare weg een hinder of gevaar voor het verkeer vormt."},{"id":"e5","sourceId":"public-road-code-royal-decree-2024","passageId":"p-d2335ea226b680b576cc72fd","quote":"De oranje-gele knipperlichten moeten zodanig zijn geplaatst dat zij in alle richtingen zichtbaar zijn."},{"id":"e6","sourceId":"public-road-code-royal-decree-2024","passageId":"p-d2335ea226b680b576cc72fd","quote":"Zoeklichten en tijdens het werk te gebruiken projectoren mogen slechts gebruikt worden wanneer het volstrekt noodzakelijk is."},{"id":"e7","sourceId":"public-road-code-royal-decree-2024","passageId":"p-d2335ea226b680b576cc72fd","quote":"Deze lichten mogen in geen geval de andere weggebruikers hinderen."},{"id":"e8","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-4ae2b15c048342e2c4cb7008","quote":"De takelauto's en de voertuigen waarvan de breedte meer dan 3 m bedraagt moeten"},{"id":"e9","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-4ae2b15c048342e2c4cb7008","quote":"de voertuigen die gebruikt worden voor de aanleg, het onderhoud, het toezicht of de controle van het wegennet en van de inrichtingen op, boven of onder de wegen"},{"id":"e10","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-4ae2b15c048342e2c4cb7008","quote":"oranje-gele knipperlichten voeren die zo geplaatst zijn dat zij in alle richtingen zichtbaar zijn."},{"id":"e11","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-f728424dcb8210f9a132d901","quote":"Minister bevoegd voor het wegverkeer of zijn gemachtigde]12 andere voertuigen toelaten"},{"id":"e12","sourceId":"road-code-1975","passageId":"p-e203cc77dc0cc85c61220747","quote":"De oranjegele knipperlichten mogen slechts gebruikt worden gedurende de tijd dat de voertuigen werkelijk gebruikt worden voor de taken om dewelke zij hiermede mogen uitgerust zijn, overeenkomstig het technisch reglement van de auto's, of wanneer hun aanwezigheid op de openbare weg een hinder of gevaar voor het verkeer vormt."},{"id":"e13","sourceId":"public-road-code-royal-decree-2024","passageId":"p-71ec8dbdae590bf47463643b","quote":"Dit artikel neemt het oude artikel 32 over, dat geherstructureerd is."}],"actor":{"text":"Drivers and users of vehicles fitted with orange-yellow flashing lights, search lights or work projectors.","evidenceIds":["e2","e6"]},"action":{"text":"Use orange-yellow flashing lights only in the two listed cases: 1° while the vehicle is actually used for the task for which it may carry them; 2° when its presence on the road hinders or endangers traffic; use search lights and work projectors only when absolutely necessary and never so as to hinder other road users; use no lights other than those provided for.","evidenceIds":["e1","e2","e3","e4","e6","e7"]},"conditions":[{"text":"The orange-yellow flashing lights must be placed so that they are visible in all directions.","evidenceIds":["e5"]},{"text":"Which vehicles may carry orange-yellow flashing lights is set by art. 28 of the technical regulation of cars (royal decree of 15 March 1968), not by this code: tow trucks and vehicles wider than 3 m must carry one or two; vehicles used for the construction, maintenance, supervision or control of the road network and of installations on, above or under the roads (among other listed vehicles) may carry one or two, placed so as to be visible in all directions; the minister for road traffic or a delegate may allow other vehicles to carry them.","evidenceIds":["e3","e8","e9","e10","e11"]},{"text":"Art. 46, § 1 lists the two cases as 1° and 2° without a connecting word. Art. 32.2 of the 1975 regulation (in force until 31 May 2027) joins the same two cases with \"of\" (or), and the report to the King on the 2024 code (explanatory, not normative) says art. 46 takes over the old art. 32, restructured.","evidenceIds":["e12","e13"]}],"limitations":["Source: royal decree of 3 June 2024 on the Code of the public road (Belgian Official Gazette 20 September 2024, numac 2024005817), Justel consolidation with text updates to 31 August 2026, as archived by the project (SHA-256 49f298bf…125e9ce), registry status FUTURE_EFFECTIVE. The Code enters into force on 1 June 2027 (art. 86, date set by art. 58 of the royal decree of 30 June 2026); until then the general road traffic regulation of 1 December 1975 applies (archived as `road-code-1975`, Justel text updated to 16 October 2026); its corresponding rule was not compared for this proposition. Amendments printed in the copy are dated 16 July 2026 (royal decree of 30 June 2026) or 1 September 2026 (royal decree of 27 August 2026); later amendments were not verified.","The regions have their own road texts beside this federal code (the Brussels code of 29 August 2024, the Walloon government decree of 17 July 2025 and the Flemish traffic regulation of 19 July 2024, all from 1 June 2027); whether a regional text adds to or replaces the cited rule in a given region was not verified.","The two cases of § 1 are listed as 1° and 2° without a connecting word; the 1975 wording (\"of\") and the report point to either case sufficing, but the Code itself does not say so and the French text was not read. Art. 28 of the technical regulation of cars (`vehicle-technical-royal-decree-1968`, Justel consolidation without version dates, read on 10 December 2026) appears in the copy in a general version and in Walloon, Brussels and Flemish versions; the quoted sentences are taken from the general version and the list of vehicles reads the same in the regional versions checked. Whether a contractor's vehicle that serves a site but not the road network or installations on, above or under the roads is covered, and any ministerial authorisation, were not established. Specific duties in § 2 for tow trucks, agricultural vehicles and others are not covered.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-27b82057-31cd-4272-bc83-32e882a25d9b

- inputSha256: `c74d4dd63570cdf8ed331cf7303598c52a82359fb77eeb6cf456e3e04f4ad8c9`
- dependencyDigests: `{}`
- passages: sibelga-gas-technical-regulation-proposal-2024/p-438741b538906f0f069d3c60 (cited), sibelga-gas-technical-regulation-proposal-2024/p-5652ca3cf6e59154c5fc4da5 (cited), sibelga-gas-technical-regulation-proposal-2024/p-6abab2198ea9df84f9dd32b2 (cited), sibelga-gas-technical-regulation-proposal-2024/p-22c8b67c01252c5deba4d0d5 (cited), sibelga-gas-technical-regulation-proposal-2024/p-558b9f08aa1cd68f2748748e (cited), sibelga-gas-technical-regulation-proposal-2024/p-8a5ff0bd49a7228d0d75608e (context), sibelga-gas-technical-regulation-proposal-2024/p-3ae2b7a194f3de50193364e9 (context), sibelga-gas-technical-regulation-proposal-2024/p-56c7f9679f58f883dd96870a (cited), sibelga-gas-technical-regulation-proposal-2024/p-3e6532f11b360ff4e0f70308 (context), sibelga-gas-technical-regulation-proposal-2024/p-cd9c6484aa7c62b10cb3e427 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-27b82057-31cd-4272-bc83-32e882a25d9b","kind":"obligation","title":"Sibelga 2024 proposal for the Brussels gas technical regulation, art. 9quinquies §§ 2-5 and 8: where gas is consumed without a contract on a point with a closed or disconnected meter recorded less than 13 months earlier, the DSO writes to the network user at the address and to the owner (who is presumed to be the user) inviting regularisation with an access holder; regularisation within six weeks closes the file without cost; otherwise, or if the closed-meter record is older than 13 months, the DSO plans visits, closes the valve upstream of the meter if it has access to the metering equipment and takes the actions needed to end the off-contract consumption; the quantity is determined by the meter and split pro rata between successive beneficiaries, with costs charged to the first","jurisdiction":"BE-BRU","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-5652ca3cf6e59154c5fc4da5","quote":"Lorsque le gestionnaire du réseau de distribution constate que du gaz a été consommé sans base\ncontractuelle, en dehors d’une obligation légale ou réglementaire, sur un point pour lequel un constat\nde compteur fermé et/ou déconnecté date de moins de 13 mois, le gestionnaire du réseau de\ndistribution envoie à l’ utilisateur du réseau de distribution de l’adresse du point d’accès et au\npropriétaire du site de consommation un courrier ou un courriel les informant de l’absence de contrat\net les invitant à régulariser la situation."},{"id":"e2","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-5652ca3cf6e59154c5fc4da5","quote":"Dans ce courrier, le gestionnaire du réseau de distribution invite les destinataires à régulariser la\nsituation via la prise d’un contrat avec un détenteur d’accès."},{"id":"e3","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-438741b538906f0f069d3c60","quote":"Le propriétaire du lieu de consommation est présumé être l’utilisateur du réseau de distribution\nvisé au paragraphe 1er."},{"id":"e4","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-6abab2198ea9df84f9dd32b2","quote":"Si l’utilisateur du réseau de distribution se régularise dans les six semaines du courrier visé au\nparagraphe 3 via son détenteur d’accès en indiquant l’index communiqué par le gestionnaire de réseau\nde distribution, le gestionnaire du réseau de distribution clôture le dossier, sans frais."},{"id":"e5","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-558b9f08aa1cd68f2748748e","quote":"Une visite est planifiée lorsque le constat de compteur fermé et/ou déconnecté sur le point d'accès\nconcerné date de plus de 13 mois ou dans les cas où l'utilisateur du réseau de distribution ne se\nrégularise pas endéans les six semaines de l'envoi du courrier visé au §3."},{"id":"e6","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-558b9f08aa1cd68f2748748e","quote":"de distribution a accès à l’équipement de comptage, il ferme le robinet en amont du compteur et\ndépose à proximité de l’équipement de comptage le courrier de demande de régularisation."},{"id":"e7","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-558b9f08aa1cd68f2748748e","quote":"Le gestionnaire du réseau de distribution prend\nles actions nécessaires pour mettre fin à la consommation hors contrat."},{"id":"e8","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-56c7f9679f58f883dd96870a","quote":"La quantité de gaz consommée sans base contractuelle, en dehors d’une obligation légale ou\nréglementaire est déterminée par le compteur."},{"id":"e9","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-56c7f9679f58f883dd96870a","quote":"Si plusieurs bénéficiaires de consommation en dehors d’un contrat, d’une obligation légale ou\nrèglementaire se sont succédés, la répartition de la quantité de gaz se fait par principe, au prorata , sauf\nexceptions justifiées par le gestionnaire du réseau de distribution."},{"id":"e10","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-56c7f9679f58f883dd96870a","quote":"Les frais techniques et/ou administratifs sont facturés au premier bénéficiaire."},{"id":"e11","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-22c8b67c01252c5deba4d0d5","quote":"Le présent article s’applique pour le gaz consommée sans base contractuelle sans\nqu’il n’y ait eu atteinte à l’équipement de comptage, en dehors d’une obligation légale ou\nréglementaire."}],"actor":{"text":"The Brussels gas DSO, towards the network user and the owner of a consumption site where gas is used without a supply contract (for example a building under renovation whose meter was closed and is used again).","evidenceIds":["e1","e3"]},"action":{"text":"Informs the user and the owner and invites them to take a contract with an access holder; if they do not regularise, plans visits, closes the valve upstream of the meter where it has access to the metering equipment and ends the off-contract consumption.","evidenceIds":["e1","e2","e5","e6","e7"]},"conditions":[{"text":"Gas consumed without contractual, legal or regulatory basis on a point with a closed and/or disconnected meter record less than 13 months old (for the letter procedure).","evidenceIds":["e1"]},{"text":"The owner of the consumption site is presumed to be the network user.","evidenceIds":["e3"]},{"text":"The article applies to gas consumed without a contractual basis and outside a legal or regulatory obligation, where the metering equipment has not been tampered with (§ 1).","evidenceIds":["e11"]}],"exceptions":[{"text":"If the user regularises within six weeks through the access holder with the index communicated by the DSO, the file is closed without cost.","evidenceIds":["e4"]}],"timing":[{"text":"Six weeks from the letter to regularise; a visit is planned if not regularised by then or if the closed-meter record is older than 13 months.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"The off-contract quantity is determined by the meter, shared pro rata between successive beneficiaries unless the DSO justifies an exception; technical and/or administrative costs are invoiced to the first beneficiary.","evidenceIds":["e8","e9","e10"]}],"limitations":["Source: Sibelga proposal of 2024 to amend the Brussels gas distribution technical regulation, as published by Brugel (archived PDF SHA-256 dac9a245…; Poppler text extraction). This is a PROPOSAL by the distribution system operator, not the text in force and not binding law per se: whether Brugel approved it, with or without changes, and what the Brussels gas technical regulation in force on 9 December 2026 says was not verified.","The proposal's own Article 20 states an entry into force on 1 April 2024 (context passage p-11fee40916afff0be83fe8b4); that date is the proposed one and was not confirmed against a published approval.","'Utilisateur du réseau de distribution' is the network user at the connection point, normally the occupant or owner; a construction company is concerned only for its own premises or when it handles the meter or connection on a client's behalf.","The owner's rebuttal of the presumption (§ 2, second sentence), retroactive contracts and tariffs (§ 4, § 9), and the degree-day proration (§ 8 with art. 9ter) were read and not claimed in detail; personal identification details mentioned in § 2 are not reproduced.","Passage p-22c8b67c01252c5deba4d0d5 (§ 1, scope of art. 9quinquies) is a context passage.","Research proposition rejected by Opus: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-8fdb868c-c648-4a0d-87b4-46f71f66e17b

- inputSha256: `63f65235979e7df770bfdc0ab6e5f1921a173a71572c270d2ab8404aefa633c8`
- dependencyDigests: `{}`
- passages: sibelga-gas-technical-regulation-proposal-2024/p-691176d9f246f90dd4d0755d (context), sibelga-gas-technical-regulation-proposal-2024/p-01c84f9b1322ad4c1dbe5f29 (cited), sibelga-gas-technical-regulation-proposal-2024/p-8f8c43acf5bf807d6605d5c1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8fdb868c-c648-4a0d-87b4-46f71f66e17b","kind":"obligation","title":"Sibelga 2024 proposal for the Brussels gas technical regulation, new art. 22bis: save duly justified exceptional circumstances, a planned service postponed by the DSO is rescheduled on the first following working day with priority for the network user, who may claim compensation under the Civil Code if the DSO did not warn them on the working day before the service and the postponement is attributable only to the DSO","jurisdiction":"BE-BRU","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-01c84f9b1322ad4c1dbe5f29","quote":"Sauf circonstance exceptionnelle dûment justifiée par le gestionnaire du réseau de distribution, tout\nreport d’une prestation planifiée du fait du gestionnaire du réseau de distribution fait l’objet d’une\nreplanification dans le premier jour ouvrable qui suit."},{"id":"e2","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-01c84f9b1322ad4c1dbe5f29","quote":"l’utilisateur du réseau de distribution peut demander, sur la base des dispositions pertinentes du Code\ncivil, une indemnisation pour le report visé à l’alinéa 1er, si le gestionnaire du réseau de distribution n’a\npas averti l’utilisateur du réseau de distribution dans le jour ouvrable qui précède la prestation et que\nce report n’est attribuable qu’au gestionnaire du réseau de distribution."},{"id":"e3","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-01c84f9b1322ad4c1dbe5f29","quote":"Lors de la replanification visée à l’alinéa 1er, le gestionnaire du réseau de distribution donne priorité à\nl’utilisateur du réseau de distribution concerné et l’informe, le cas échéant, de sa possibilité visée à\nl’alinéa 2."}],"actor":{"text":"The Brussels gas DSO, for a planned service (for example a connection or meter appointment) it postpones.","evidenceIds":["e1"]},"action":{"text":"Reschedules the postponed service on the first following working day, gives the network user priority and informs them of the possible compensation claim.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The postponement is caused by the DSO.","evidenceIds":["e1"]},{"text":"Compensation may be claimed under the Civil Code only if the DSO did not warn the user on the working day before the service and the postponement is attributable solely to the DSO.","evidenceIds":["e2"]}],"exceptions":[{"text":"Exceptional circumstances duly justified by the DSO.","evidenceIds":["e1"]}],"timing":[{"text":"Rescheduling within the first following working day; warning needed by the working day before the service to avoid a compensation claim.","evidenceIds":["e1","e2"]}],"limitations":["Source: Sibelga proposal of 2024 to amend the Brussels gas distribution technical regulation, as published by Brugel (archived PDF SHA-256 dac9a245…; Poppler text extraction). This is a PROPOSAL by the distribution system operator, not the text in force and not binding law per se: whether Brugel approved it, with or without changes, and what the Brussels gas technical regulation in force on 9 December 2026 says was not verified.","The proposal's own Article 20 states an entry into force on 1 April 2024 (context passage p-11fee40916afff0be83fe8b4); that date is the proposed one and was not confirmed against a published approval.","'Utilisateur du réseau de distribution' is the network user at the connection point, normally the occupant or owner; a construction company is concerned only for its own premises or when it handles the meter or connection on a client's behalf.","Passage label 'Art. 8' is the article of the amending proposal that inserts art. 22bis; the article numbering in the regulation actually in force may differ. Flie may use this only as an informational planning note for a client's gas appointment, never to promise compensation.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5

- inputSha256: `5dd5ebef04a01906506c4f6f07132f031802604a286dfcbb75ca6834103ce246`
- dependencyDigests: `{}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c870f64c1ded152367b31dc9 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-91b4a0bc1bed49261ff0ed39 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-be9947e85f7975f67386e3c6 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-fc157d6d13819177d3ef8f2d (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9f00fc74e5de31cc985321be (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-476a163eb66cd3573d4934f2 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-53a059af109fff713db0722b (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature heading A (changes to a building's envelope: insulation, façades, roof, openings): every row of heading A is marked as not requiring an architect, including cladding and roof coverings replaced to meet energy standards (same appearance, thickness increase at most 0,30 m), shutters, railings, paint, render and repointing, doors and window frames, openings in roof slopes or elevations (at most a quarter of the elevation's length, one level) and chimneys, gutters and exhaust ducts","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"2° sont d’impact limité au sens des articles D.IV.16 et D.IV.48 ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"A Modification de Le placement des matériaux de parements\nl’enveloppe d’un d’élévation ou de couvertures de toiture\nbâtiment formant l’enveloppe du bâtiment ou le\n1 x x\n(isolation, remplacement de ceux-ci par d’autres matériaux\nélévations, en vue d’atteindre les normes énergétiques en\ntoiture, baies) vigueur aux conditions suivantes :"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-779beb3e49d0bec86bfec4ae","quote":"a) les matériaux présentent le même aspect\nextérieur ;\nb) l'accroissement d'épaisseur n'excède pas\n0,30 m ;"},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-779beb3e49d0bec86bfec4ae","quote":"les couleurs et les matériaux\nsont conformes aux indications et\nprescriptions concernées ."},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-779beb3e49d0bec86bfec4ae","quote":"La réalisation de façade(s) végétale(s) non\nvisible(s) depuis la voirie ou de toiture(s)\n2 x x"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"3 toiture par des matériaux de parements qui ne x x\nremplissent pas les conditions visées aux points\n1 et 2."},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"4 La pose de volets x x\nLa pose d’un grillage ou d’un garde-corps non\n5 x x\nvisible depuis le domaine public"},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"La pose d’une peinture ou d’un enduit sur une\nconstruction existante ou le sablage ou le\n6 x x\nrejointoyage d’une construction existante qui\nmodifie son aspect architectural."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"Le placement ou le remplacement de portes ou\nde châssis, en élévation ou en toiture, par des\n7 x x\nportes ou des châssis visant à atteindre les"},{"id":"e14","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-91b4a0bc1bed49261ff0ed39","quote":"L'obturation, l'ouverture ou la modification de\nbaies situées dans le plan des versants de la\ntoiture, sur maximum un niveau et totalisant au\nmaximum un quart de la longueur de l'élévation\n8 x x\ncorrespondante, pour autant que l’obturation\nou la modification soit effectuée dans les mêmes\nmatériaux que ceux de la toiture."},{"id":"e15","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-be9947e85f7975f67386e3c6","quote":"L’obturation, l’ouverture ou la modification de\nbaies situées dans le plan d’une toiture\nplateforme pour autant que l’obturation soit\neffectuée dans les mêmes matériaux que ceux\nde la toiture et que l’ouverture ou la\nmodification ne soit pas visible depuis la voirie."},{"id":"e16","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-be9947e85f7975f67386e3c6","quote":"portes ou de baies dans les élévations totalisant\nau maximum un quart de la longueur de\nl'élévation correspondante pour autant que,\ncumulativement :"},{"id":"e17","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-be9947e85f7975f67386e3c6","quote":"modification n’est pas effectuée dans une\nélévation située à l’alignement ou dont le\nplan est orienté vers la voirie de desserte\n9 x x\ndu bâtiment principal concerné ;"},{"id":"e18","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-fc157d6d13819177d3ef8f2d","quote":"b) l'obturation ou la modification est\neffectuée avec les mêmes matériaux de\nparement que ceux de l'élévation ;\nc) chaque ouverture ou modification\ns'étend sur maximum un niveau ;\nd) lorsque le bien est soumis à un guide\nrégional ou communal d’urbanisme, les\nactes et travaux sont conformes au guide."},{"id":"e19","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-fc157d6d13819177d3ef8f2d","quote":"10 quart de la longueur de l'élévation x x\ncorrespondante qui ne remplissent pas les\nconditions visées aux points 7, 8 et 9."},{"id":"e20","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-fc157d6d13819177d3ef8f2d","quote":"Le placement ou le remplacement de cheminées\nou de conduits de cheminée, de gouttières ou de\ntuyaux de descentes d'eau de pluie, de systèmes\nd’évacuation pour des installations telles que\nhotte, chaudière, pour autant que, lorsque le\n11 bien est soumis aux dispositions du guide x x"},{"id":"e21","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-9f00fc74e5de31cc985321be","quote":"12 visés au point 11 qui ne remplissent pas les x x"},{"id":"e22","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-476a163eb66cd3573d4934f2","quote":"La démolition ou l’enlèvement des éléments\nvisés aux points 11 et 12 pour autant que les\n13 x x"},{"id":"e23","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e24","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e25","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e26","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e27","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"}],"actor":{"text":"The applicant or building owner who would otherwise have to call on an architect; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e2","e5"]},"action":{"text":"For the acts and works of heading A of the nomenclature ('Modification de l’enveloppe d’un bâtiment (isolation, élévations, toiture, baies)'), the table marks the column of works that do not require the compulsory intervention of an architect; rows A1, A2, A4, A5, A7, A8, A9, A11 and A13 are also marked exempt from a planning permit, and rows A3, A6, A10 and A12 of limited impact.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"A1: placing facing materials of elevations or roof coverings forming the building's envelope, or replacing them by other materials, to reach the energy standards in force, on the conditions that the materials have the same external appearance, the thickness increase does not exceed 0,30 m and, where the property is subject to the listed provisions of the regional planning guide or of the Code, colours and materials comply with them.","evidenceIds":["e6","e7","e8"]},{"text":"A2: green façades not visible from the road, or green roofs, on an existing construction or installation; A3 (limited impact): facing and roof materials that do not meet the conditions of points 1 and 2.","evidenceIds":["e9","e10"]},{"text":"A4 and A5: placing shutters; placing a grille or railing not visible from the public domain. A6 (limited impact): paint or render on an existing construction, or sandblasting or repointing an existing construction, that changes its architectural aspect.","evidenceIds":["e11","e12"]},{"text":"A7: placing or replacing doors or window frames, in an elevation or in the roof, by doors or frames meant to reach the energy standards in force.","evidenceIds":["e13"]},{"text":"A8: closing, opening or changing openings in the plane of the roof slopes, on at most one level and totalling at most a quarter of the length of the corresponding elevation, provided closing or changing is done in the same materials as the roof. The table then lists, without a row number of its own, openings in the plane of a flat roof, provided closing is done in the roof's materials and the opening or change is not visible from the road.","evidenceIds":["e14","e15"]},{"text":"A9: closing, opening or changing doors or openings in elevations totalling at most a quarter of the length of the corresponding elevation, provided, cumulatively, that the elevation is not on the alignment or facing the road serving the main building, closing or changing uses the elevation's facing materials, each opening or change spans at most one level, and the works comply with any regional or municipal planning guide that applies. A10 (limited impact): such changes of at most a quarter that do not meet the conditions of points 7, 8 and 9.","evidenceIds":["e16","e17","e18","e19"]},{"text":"A11: placing or replacing chimneys or flues, gutters or downpipes and exhaust systems for installations such as a hood or boiler, provided the works comply with the regional planning guide where its provisions on protected zones or rural buildings apply; A12 (limited impact): such elements that do not meet the conditions; A13: demolishing or removing them, provided the waste is removed.","evidenceIds":["e20","e21","e22"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that works changing the envelope of a building in a protection zone within the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, are not exempt from a planning permit. The passage read speaks of the permit exemption only; it does not say whether the architect mark of the table still applies to such works.","evidenceIds":["e23","e24","e25"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived table is the version applicable from that date.","evidenceIds":["e26","e27"]}],"quantities":[{"text":"Thresholds quoted: thickness increase of at most 0,30 m (A1); openings totalling at most a quarter of the length of the corresponding elevation, on at most one level (A8, A9, A10).","evidenceIds":["e7","e14","e16","e18","e19"]}],"limitations":["How the marks were read: the archived Wallex PDF gives each row an 'x' in up to three columns, headed 'Sont exonérés du permis d’urbanisme', 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'. The extracted text quoted here keeps the marks ('1 x x') but not their horizontal position, so the quotes themselves do not show which column each 'x' is in. The columns were read from the PDF's text positions (pdftotext -layout) and checked by Fable on 10 December 2026 on a copy of the archived PDF, from the word coordinates (pdftotext -tsv) and from rendered pages: the marks sit at three horizontal positions only (about 425, 471 and 530 pt), under the three headings in that order, and the columns stated for the rows of this proposition match. Of the 175 mark lines found on the 43 pages, 135 fall in the permit-exempt and architect columns, 35 in the limited-impact and architect columns, 3 in the architect column alone (B5, K1, K2) and 2 in the limited-impact column alone (B7 and D2, which therefore do not carry the architect exemption); each of the 175 numbered rows has a mark line. A spot check of the Gazette's own table of 29 April 2025 as page images (pp. 45483 to 45486: rows A9 to A13, B1 to B9, C1 to C3, D1, D2 and E1) showed the same marks; the other rows were not compared with the Gazette, whose table has no usable text layer in the archived copy.","A1 and A7 are worded around reaching the energy standards in force ('en vue d’atteindre les normes énergétiques en vigueur'); envelope works with another purpose are not addressed by these rows. Whether the unnumbered flat-roof row belongs to A8 (it follows A8 across a page break) is not settled by the text: on the rendered page it is a cell at the top of the page with no row number and no mark of its own, in the Wallex PDF and in the Gazette (p. 45483) alike, which fits a continuation of row 8 but does not prove it. Purely interior works have no row of their own in heading A; see the transformation rows in lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71.","Source: Wallex consolidated annex to art. R.IV.1-1 (v.41.2, 'version applicable à partir du 1er mai 2025'), archived as walloon-codt-r-iv-1-1-nomenclature-wallex-2025; it begins in the definitions (11° onwards), so the first paragraphs of art. R.IV.1-1 are quoted from the Gazette of 29 April 2025. Whether the table changed after the version archived, and force on 10 December 2026, were not verified. Rubrics U1, V1 and V2 entered into force on 1 July 2025 and are not covered here. The German-speaking Community's own version of R.IV.1-1 is not covered.","Art. R.IV.1-2 adds further acts that need no architect (see lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'structure portante', 'non visible depuis la voirie', 'mêmes matériaux' or 'tonalité similaire' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-a95704cc-9110-4639-9405-2fc3389e4ec9

- inputSha256: `8f720466e68c200171af3aa97e5765d34cce5d0fb98867aec87678349ab0288a`
- dependencyDigests: `{}`
- passages: sibelga-gas-technical-regulation-proposal-2024/p-e47f2ba1f3ee875b77852537 (context), sibelga-gas-technical-regulation-proposal-2024/p-7f81523b0cece1a370d9e7f3 (cited), sibelga-gas-technical-regulation-proposal-2024/p-d48e4448f607aa776b7b82a2 (context), sibelga-gas-technical-regulation-proposal-2024/p-e9afca820ff665bf7c400cd0 (cited), sibelga-gas-technical-regulation-proposal-2024/p-9caf1636d49ff6e71dc6e731 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a95704cc-9110-4639-9405-2fc3389e4ec9","kind":"obligation","title":"Sibelga 2024 proposal for the Brussels gas technical regulation, art. 9 §§ 1 and 3: where gas was consumed with a contract but not correctly measured because the integrity of the connection or metering equipment was breached, the DSO invoices the network user for the unmeasured volume (less the quantity already billed by the access holder) at the applicable tariff plus technical and administrative costs; a specialised DSO agent, identified by staff number, draws up a report of the manipulations with photographs (unless this endangers the agents), a replaced meter is kept at least three years, and the report is valid until proof to the contrary","jurisdiction":"BE-BRU","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-7f81523b0cece1a370d9e7f3","quote":"Le présent article s’applique pour le gaz consommé avec une base contractuelle mais sans\nmesure correcte de la consommation suite à une atteinte à l’intégrité du raccordement et/ou de\nl’équipement de comptage."},{"id":"e2","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-7f81523b0cece1a370d9e7f3","quote":"Le gestionnaire du réseau de distribution facture et récupère, auprès de l’utilisateur du réseau de\ndistribution :\n1° les coûts du volume total de gaz consommé non mesuré correctement, déduction faite de la\nquantité de gaz facturée avec une base contractuelle par le détenteur d'accès, selon le tarif\napplicable et,\n2° les frais techniques et administratifs liés à l’accomplissement de cette tâche."},{"id":"e3","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-e9afca820ff665bf7c400cd0","quote":"Lorsque le gestionnaire du réseau de distribution constate qu’il a été porté atteinte à l’intégrité du\nraccordement et/ou de l’équipement de comptage de quelque manière que ce soit, le gestionnaire du\nréseau de distribution dresse un constat des manipulations opérées."},{"id":"e4","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-e9afca820ff665bf7c400cd0","quote":"Le constat visé à l’alinéa 1er est dressé par un agent spécialisé du gestionnaire du réseau de distribution."},{"id":"e5","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-e9afca820ff665bf7c400cd0","quote":"Le gestionnaire du réseau de distribution prend des photographies des manipulations observées et les\njoint au constat, sauf en cas de risque pour la sécurité de ses agents dûment notifiée dans le constat."},{"id":"e6","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-e9afca820ff665bf7c400cd0","quote":"Si le compteur est remplacé, le compteur auquel il a été porté atteinte est conservé sur\nle site du gestionnaire du réseau de distribution pendant un délai de minimum trois ans à dater du\nremplacement."},{"id":"e7","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-e9afca820ff665bf7c400cd0","quote":"Les constats du gestionnaire de réseau de distribution font foi jusqu’à preuve du contraire."},{"id":"e8","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-e9afca820ff665bf7c400cd0","quote":"L’agent spécialisé instrumentant est valablement identifié, dans\nle constat et vis-à-vis des tiers, par son numéro de matricule."}],"actor":{"text":"The Brussels gas distribution system operator (Sibelga), towards the network user at a connection whose connection or metering equipment was tampered with.","evidenceIds":["e2","e3"]},"action":{"text":"Draws up a report of the manipulations and invoices the network user for the unmeasured gas and the technical and administrative costs.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies to gas consumed with a contractual basis but not correctly measured following a breach of the integrity of the connection and/or metering equipment.","evidenceIds":["e1"]},{"text":"The report is drawn up by a specialised DSO agent, identified in the report and towards third parties by staff number.","evidenceIds":["e4","e8"]},{"text":"Photographs of the observed manipulations are attached to the report.","evidenceIds":["e5"]},{"text":"The DSO's reports are valid until proof to the contrary.","evidenceIds":["e7"]}],"exceptions":[{"text":"No photographs where there is a risk to the agents' safety, duly noted in the report.","evidenceIds":["e5"]}],"timing":[{"text":"A replaced tampered meter is kept at the DSO's site for at least three years from replacement.","evidenceIds":["e6"]}],"quantities":[{"text":"Invoiced volume: total gas not correctly measured, less the quantity billed with a contractual basis by the access holder, at the applicable tariff.","evidenceIds":["e2"]}],"limitations":["Source: Sibelga proposal of 2024 to amend the Brussels gas distribution technical regulation, as published by Brugel (archived PDF SHA-256 dac9a245…; Poppler text extraction). This is a PROPOSAL by the distribution system operator, not the text in force and not binding law per se: whether Brugel approved it, with or without changes, and what the Brussels gas technical regulation in force on 9 December 2026 says was not verified.","The proposal's own Article 20 states an entry into force on 1 April 2024 (context passage p-11fee40916afff0be83fe8b4); that date is the proposed one and was not confirmed against a published approval.","'Utilisateur du réseau de distribution' is the network user at the connection point, normally the occupant or owner; a construction company is concerned only for its own premises or when it handles the meter or connection on a client's behalf.","Read and not claimed: art. 9 § 2 (the network user invoiced is the one linked to the access point in the access register for the period concerned; exceptionally a third party shown by supporting evidence to be the actual beneficiary), § 4 (the unmeasured volume is estimated under art. 9ter, less the consumption actually measured), § 5 (what the technical and administrative costs cover, set by tariff) and § 6 (the DSO does its utmost to send the payment request within fourteen months of replacing or repairing the meter and sends the report at least three months before it). The tariffs themselves are not in the source. Flie should only use this to warn that handling a sealed meter or connection without the DSO is treated as tampering, not to compute any amount.","Research proposition rejected by Opus: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f

- inputSha256: `334513c2e3d62be8df7cfeb8641499bdbc37acdd6180e82622e06e57a3f895f2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-77b3aa24dec34e26b88c98ba (context), flemish-vlarem-ii-1995/p-76ad92fcc10f787fb4468e36 (cited), flemish-vlarem-ii-1995/p-9f53b3c59d262bad4fa48864 (cited), flemish-vlarem-ii-1995/p-f7c105532d8e8a5d0e18f277 (context), flemish-vlarem-ii-1995/p-f9fa26506596a8e69f35bbed (context), flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (cited), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-c2ca6aae462061f1a3378721 (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-0e5178b43d95c59ff10c46f9 (cited), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-68597ebd5853327cae86f819 (context), vehicle-technical-royal-decree-1968/p-7a5b60c1ce02d6c60d2255ba (context), vehicle-technical-royal-decree-1968/p-274ab3b9bde924a8e76beabd (cited), vehicle-technical-royal-decree-1968/p-0d19587eef5802e93ec92219 (cited), vehicle-technical-royal-decree-1968/p-dbc2cd715c75827e6747757a (context), vehicle-technical-royal-decree-1968/p-96dc6b82f818c753f9caa6b2 (cited), vehicle-technical-royal-decree-1968/p-da6c081d9d5c596f646cb17b (cited), vehicle-technical-royal-decree-1968/p-825647deb7f308a753b0a035 (context), vehicle-technical-royal-decree-1968/p-013d8cfaf8094f130b682198 (context), vehicle-technical-royal-decree-1968/p-a6ade412b8c1204384053e87 (cited), vehicle-technical-royal-decree-1968/p-3e69f4d66255c71a3b05e1fd (context), vehicle-technical-royal-decree-1968/p-14ca8b0b82b6a0e62a8c8d0c (context), vehicle-technical-royal-decree-1968/p-e13cf0daeea7f09742138475 (cited), vehicle-technical-royal-decree-1968/p-b0f7b856825fd57740613fc3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f","kind":"obligation","title":"VLAREM II art. 5.15.0.6 §§ 1-2: at car parks, garages and repair workshops (rubric 15), noise-disturbing activities are prohibited on working days between 19:00 and 7:00 and on Sundays and public holidays unless the permit provides otherwise; measures prevent noise and vibration nuisance from vehicle traffic, ventilation and air-conditioning, and from warming up engines or running refrigeration units on parked vehicles, in particular at least 50 m between an open-air car park and any neighbouring dwelling and, for refrigeration units, a noise buffer screen towards dwellings within 100 m, or equivalent measures","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76ad92fcc10f787fb4468e36","versionStart":"2019-10-01","quote":"§ 1. Onverminderd de bepalingen van hoofdstuk 4.5. zijn rustverstorende werkzaamheden verboden op werkdagen tussen 19 uur en 7 uur alsmede op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f53b3c59d262bad4fa48864","versionStart":"2019-10-01","quote":"§ 2. De nodige maatregelen dienen getroffen om de buurt niet te hinderen door geluid en trillingen veroorzaakt door:\n1° het verkeer van motorvoertuigen van, naar en op de parkeerplaatsen;\n2° de luchtconditioneringsapparaten, ventilatoren enz. aangewend om de parkeerruimten, garages en herstellings-werkplaatsen te verluchten of te ventileren;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f53b3c59d262bad4fa48864","versionStart":"2019-10-01","quote":"3° het warmdraaien van motoren of de werking van koelinstallaties op geparkeerde motorvoertuigen; hiertoe dient inzonderheid tussen een niet in een gesloten lokaal ingerichte parkeerplaats en elke naburige woning een ruimtelijke scheiding te bestaan van tenminste 50 m; bij werking van koelinstallaties op geparkeerde voertuigen dient daarenboven tussen de parkeerplaats en de naburige woningen gelegen binnen een straal van 100 m een geluidsdempend buffer-scherm voorzien."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f53b3c59d262bad4fa48864","versionStart":"2019-10-01","quote":"Andere maatregelen die gelijkwaardige waarborgen om de buurt te vrijwaren van geluid- en trillingshinder bieden, zijn eveneens toegelaten."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f6be92769453c9643f4fb0e2","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-0e5178b43d95c59ff10c46f9","versionId":"1553165","versionStart":"2026-11-03","quote":"15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-0e5178b43d95c59ff10c46f9","versionId":"1553165","versionStart":"2026-11-03","quote":"15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:\n15.1. | 1° | | | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | | | | 3\n15.1. | 2° | | | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | | | | 2"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-0e5178b43d95c59ff10c46f9","versionId":"1553165","versionStart":"2026-11-03","quote":"15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | | | | | | | 3 | | | | A"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-0e5178b43d95c59ff10c46f9","versionId":"1553165","versionStart":"2026-11-03","quote":"15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:\n15.3. | 1° | | | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | | | | 2 | | | | A\n15.3. | 2° | | | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | | | | 2 | | | | A"},{"id":"e10","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-274ab3b9bde924a8e76beabd","quote":"Art. 1_VLAAMS_GEWEST.\n<KB 16-11-1984, art. 1> � 1. Classificatie volgens de internationale voertuigcategorie�n :\n(1. (Categorie M : Voor het vervoer van passagiers ontworpen en gebouwde motorvoertuigen met tenminste vier wielen.) <KB 2003-03-17/34, art. 1, 026; Inwerkingtreding : 01-05-2003>\n(Categorie M1 : Voor het vervoer van passagiers ontworpen en gebouwde voertuigen met ten hoogste acht zitplaatsen, die van de bestuurder niet meegerekend.)"},{"id":"e11","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-0d19587eef5802e93ec92219","quote":"AF - Voertuig voor meerdere doeleinden\nAndere motorvoertuigen dan die genoemd onder AA tot en met AC bestemd voor het vervoer van personen en hun bagage of goederen, in ��n enkele ruimte.\nEvenwel, zal een voertuig van type AF niet beschouwd worden als van categorie M1, maar van categorie N en gecodificeerd als FA, indien het aan de twee volgende voorwaarden voldoet :\n1. Het aantal zitplaatsen met uitzondering van die voor de bestuurder bedraagt niet meer dan zes;\nEen \"zitplaats\" wordt als aanwezig beschouwd indien het voertuig is uitgerust met \"toegankelijke\" zitplaatsverankeringen;\nOnder \"toegankelijke zitplaatsverankeringen\" worden verstaan verankeringen die kunnen worden gebruikt. Om te voorkomen dat verankeringen \"toegankelijk\" zijn maakt de fabrikant het gebruik ervan fysiek onmogelijk, door bijvoorbeeld de afdekplaten vast te lassen of door soortgelijke vaste bevestigingsmiddelen aan te brengen die niet met behulp van gewoonlijk beschikbaar gereedschap kunnen worden verwijderd;\n2. P - (M + N x 68) > N x 68, waarin :\nP = de technische toelaatbare maximummassa in beladen toestand (in kg);\nM = massa in rijklare toestand (in kg);\nN = aantal zitplaatsen met uitzondering van die van de bestuurder."},{"id":"e12","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-96dc6b82f818c753f9caa6b2","quote":"2. [Categorie N : Voor het vervoer van goederen ontworpen en gebouwde motorvoertuigen met ten minste vier wielen."},{"id":"e13","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-da6c081d9d5c596f646cb17b","quote":"Categorie N1 : Voor het vervoer van goederen ontworpen en gebouwde voertuigen met een maximummassa van ten hoogste 3,5 ton."},{"id":"e14","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-da6c081d9d5c596f646cb17b","quote":"BB Bestelwagen\nBC Opleggertrekkend voertuig\nBD Aanhangwagentrekkend voertuig (aanhangwagentrekker)\nEen als BB geclassificeerd voertuig met een technisch toelaatbare maximummassa van niet meer dan 3500 kg wordt echter niet als een voertuig van de categorie N beschouwd indien :\n1. het meer dan zes zitplaatsen heeft, die van de bestuurder niet meegerekend,\nof\n2. het aan beide hierna genoemde voorwaarden voldoet :\ni) het aantal zitplaatsen, die van de bestuurder niet meegerekend, bedraagt niet meer dan zes, en\nii) P - (M + N x 68) <= N x 68, waarbij :\nP = technisch toelaatbare maximummassa in beladen toestand (in kg);\nM = massa in rijklare toestand (in kg);\nN = aantal zitplaatsen, die van de bestuurder niet meegerekend.\nEen zitplaats wordt als aanwezig beschouwd indien het voertuig met \"toegankelijke\" zitplaatsverankeringen is uitgerust."},{"id":"e15","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-a6ade412b8c1204384053e87","quote":"44. \"personenwagen\" : elk voertuig van de categorie M1 waarvan de passagiersruimte uitsluitend is ontworpen en gebouwd voor het vervoer van personen en dat, bij gebruik voor het bezoldigde vervoer van personen, ten hoogste acht plaatsen mag bevatten, die van de bestuurder niet meegerekend;"},{"id":"e16","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-a6ade412b8c1204384053e87","quote":"47. \"wagen voor dubbel gebruik\" : elk voertuig van de categorie M1 ontworpen en gebouwd voor het vervoer van personen en zaken dat, bij het gebruik voor het bezoldigde vervoer van personen, ten hoogste acht plaatsen mag bevatten, die van de bestuurder niet meegerekend;"},{"id":"e17","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-e13cf0daeea7f09742138475","quote":"4. categorie N1 omvat de auto's voor dubbel gebruik ingericht voor het vervoer van goederen, de trekkers en de lichte vrachtauto's met een maximale massa kleiner of gelijk aan 3 500 kg;"},{"id":"e18","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-e13cf0daeea7f09742138475","quote":"1. categorie M1 omvat de personenauto's, de auto's voor dubbel gebruik en de minibussen;"}],"actor":{"text":"Operator of a car park, garage or repair workshop for motor vehicles classified under rubric 15.","evidenceIds":["e1","e2","e5","e6","e7","e8","e9"]},"action":{"text":"Keep noise-disturbing work within 7:00-19:00 on working days and off Sundays and public holidays, and take measures against noise and vibration from vehicles, ventilation and engines or refrigeration units.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The 50 m separation applies to a car park not set up in a closed room where engines are warmed up or refrigeration units run; the buffer screen applies when refrigeration units run on parked vehicles and dwellings lie within 100 m.","evidenceIds":["e3"]},{"text":"Rubric 15 (classification list, version from 3 November 2026) covers: 15.1, a covered or open space where 3 to 25 motor vehicles or trailers that are not passenger cars, mopeds, motorcycles or rail vehicles are parked (class 3), or more than 25 (class 2); 15.2, workshops for inspecting, repairing and maintaining motor vehicles, bodywork included, other than those of 15.3 (class 3); 15.3, such workshops using more than 10 inspection pits or lifts when wholly in an industrial area, or more than 4 elsewhere (class 2).","evidenceIds":["e6","e7","e8","e9"]},{"text":"How vehicles count for rubric 15.1: the rubric itself refers to art. 1, § 2, 44° of the royal decree of 15 March 1968 for the definition of 'personenwagen'. In the version of art. 1 for the Flemish Region, 44° defines a 'personenwagen' as a category M1 vehicle whose passenger space is designed and built exclusively for carrying persons. Category N1 covers vehicles designed and built for carrying goods with a maximum mass of at most 3.5 tonnes, § 3 places dual-use cars fitted for goods, tractors and light lorries up to 3 500 kg in N1, and places passenger cars, dual-use cars and minibuses in M1. A contractor's van of category N1 is not of category M1, so it is not a 'personenwagen' and counts towards rubric 15.1, as do its lorries and trailers. An M1 multi-purpose vehicle of body type AF is treated as category N (code FA) when it has at most six seats besides the driver's and P - (M + N x 68) > N x 68; such a vehicle also counts. A van of body type BB of at most 3 500 kg is not treated as category N when it has more than six seats besides the driver's, or at most six and P - (M + N x 68) <= N x 68. An employee's private car of category M1 whose passenger space is built only to carry persons is a 'personenwagen' and is not counted.","evidenceIds":["e6","e7","e10","e11","e12","e13","e14","e15","e16","e17","e18"]}],"exceptions":[{"text":"The environmental permit may provide otherwise for the quiet hours.","evidenceIds":["e1"]},{"text":"Other measures offering equivalent protection against noise and vibration are allowed.","evidenceIds":["e4"]}],"timing":[{"text":"No noise-disturbing activities on working days between 19:00 and 7:00, nor on Sundays and public holidays.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 50 m separation; buffer screen for dwellings within a 100 m radius.","evidenceIds":["e3"]}],"limitations":["Research proposition reviewed by Opus against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines.","Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","Chapter 5.15 applies to installations under rubric 15 of the classification list (art. 5.15.0.1). Rubric 15 is quoted from the saved annex extract (flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03, publisher version 1553165 from 3 November 2026, passage p-0e5178b43d95c59ff10c46f9), read on 10 December 2026. On that reading, a contractor's depot falls under 15.1 when 3 or more motor vehicles or trailers other than passenger cars, mopeds, motorcycles and rail vehicles are parked there, covered or not, and a workshop where it inspects, repairs or maintains its own vehicles falls under 15.2 or 15.3; 15.2 names no lower threshold in the quoted row. The definition of 'personenwagen' that rubric 15 relies on is stated by the rubric itself: its heading refers to art. 1, § 2, 44° of the royal decree of 15 March 1968. VLAREM II art. 1.1.2 gives no definition of its own, and the saved VLAREM II text does not define the term elsewhere. That decree is saved (vehicle-technical-royal-decree-1968, Justel consolidation updated to 27 November 2026) and was read on 10 December 2026: art. 1, §§ 1 to 3, in the version for the Flemish Region (last footnote: decree of the Flemish Government of 15 July 2022, in force 1 November 2022). Point 44° reads the same in the federal, Walloon and Brussels versions. The rubric does not say which regional version or which date of the decree it means; using the Flemish version as in force now is a reading. That a dual-use M1 car ('wagen voor dubbel gebruik', 47°) is not a 'personenwagen' and so counts is a literal reading of 44° and 47°, not stated. The rubric counts the vehicles parked in the space and does not distinguish who owns them; that an employee's private N1 van parked at the depot counts, and a private M1 passenger car does not, is a reading. Which category a BB van of at most 3 500 kg has when it is not treated as category N, and so whether it counts, is not stated in the quoted text and is not claimed. Whether a minibus (48°, category M1 with a van or bus body) is a 'personenwagen' is not claimed. Where a vehicle's category is shown (for instance on its registration papers) is not in the quoted text. The class figure is read from the position in the extracted table rows, which carry no column headings. The letter A at the end of the 15.2 and 15.3 rows is not claimed: counted by position it stands four cells after the class figure, in the last column of the row, and not in column 5 (the environmental coordinator column of art. 4.1.9.2.1). Rubrics 15.4 (vehicle washing) and 15.6 (damaged vehicles and wrecks) were read and are not claimed.","Chapter 4.5 (general noise conditions) applies in addition and was not read."]}
```

## lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06

- inputSha256: `24975f5fc39b2fc867fce3148f50b7edfe136fb1add85a3fcef33693783aea35`
- dependencyDigests: `{}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-96b304cae3af762884f18318 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-00a06159517ec6b08d0fb67b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-572f29ada8a44137465a8fec (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8a18cb9991ce4ba97e315fbb (context), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06","kind":"exception","title":"Walloon CoDT art. R.IV.1-1 nomenclature (Wallex consolidation, applicable from 1 May 2025), heading W (acts and works on the public domain of roads, railways and watercourses): exempt from a planning permit and needing no architect are, among others, renewing the foundations and surface of roads, verges, kerbs, pavements, islands and public squares without widening the road, except changes of natural-stone surfaces and, for squares, works that increase impervious surfaces (W1); placing or moving accessory items such as safety barriers, except retaining walls and noise barriers (W2); installing, moving, transforming or extending fluid networks up to 20 bar for gas, energy networks up to 70 kV for electricity and telecommunication networks in, on or over the public domain, including private connections, technical cabinets and poles up to 14 m (W3); and removing such networks provided the ground is restored to a depth of 50 cm in a building zone or 80 cm elsewhere (W4)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"Sont exonérés du"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-00a06159517ec6b08d0fb67b","quote":"Actes et travaux Pour autant qu'il n'y ait pas d'élargissement de"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-00a06159517ec6b08d0fb67b","quote":"sur le domaine l'assiette des voiries, le renouvellement des"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-00a06159517ec6b08d0fb67b","quote":"public de la fondations et du revêtement des voiries,"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-00a06159517ec6b08d0fb67b","quote":"cours d’eau revêtements constitués de pierres naturelles et,"},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-00a06159517ec6b08d0fb67b","quote":"actes et travaux n’augmentent pas la superficie"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-00a06159517ec6b08d0fb67b","quote":"des revêtements en matériau imperméable."},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-00a06159517ec6b08d0fb67b","quote":"2 les radars, parapets, les glissières et bordures de x x"},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-00a06159517ec6b08d0fb67b","quote":"et des écrans anti-bruits."},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-00a06159517ec6b08d0fb67b","quote":"ou l'extension des réseaux de fluides, d’une"},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-00a06159517ec6b08d0fb67b","quote":"pression inférieure ou égale à 20 bars pour le"},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-572f29ada8a44137465a8fec","quote":"gaz, d’énergie, d’une tension inférieure ou égale"},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-572f29ada8a44137465a8fec","quote":"à 70 KV pour l’électricité, et de"},{"id":"e14","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-572f29ada8a44137465a8fec","quote":"compris les raccordements privés, les éléments"},{"id":"e15","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-572f29ada8a44137465a8fec","quote":"poteaux d’une hauteur maximale de 14 mètres."},{"id":"e16","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-572f29ada8a44137465a8fec","quote":"L’enlèvement des réseaux de fluides, d’une"},{"id":"e17","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-572f29ada8a44137465a8fec","quote":"soient remis en état sur une profondeur de"},{"id":"e18","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-572f29ada8a44137465a8fec","quote":"a) 50 centimètres en zone urbanisable ;"},{"id":"e19","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-572f29ada8a44137465a8fec","quote":"b) 80 centimètres en zone non urbanisable."},{"id":"e20","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e21","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."}],"actor":{"text":"Road authorities, network operators and their contractors carrying out works on the public domain, relying on the nomenclature.","evidenceIds":["e2","e10"]},"action":{"text":"The listed road and network works may be carried out without a planning permit and without an architect.","evidenceIds":["e1","e2","e3","e4","e10","e11"]},"conditions":[{"text":"W1: road renewal only where the roadway is not widened; changes of natural-stone surfaces are excluded and, for public squares, the works must not increase the area of impervious surfaces.","evidenceIds":["e2","e5","e6","e7"]},{"text":"W2: accessory items such as radars, parapets, safety barriers and kerbs, except retaining walls and noise barriers.","evidenceIds":["e8","e9"]},{"text":"W3: networks inserted in, anchored to, resting on or overhanging the public domain, including private connections, accessories and related equipment such as bollards, technical cabinets, pylons and poles up to 14 m.","evidenceIds":["e12","e13","e14","e15"]},{"text":"W4: removal of such networks provided the ground is restored over a depth of 50 cm in a building zone or 80 cm in a non-building zone.","evidenceIds":["e16","e17","e18","e19"]}],"exceptions":[{"text":"The heritage non-exemption of art. R.IV.1-1 overrides the nomenclature where it applies.","evidenceIds":["e20"]}],"timing":[{"text":"The decree replacing art. R.IV.1-1 entered into force on 1 May 2025.","evidenceIds":["e21"]}],"quantities":[{"text":"Gas up to 20 bar; electricity up to 70 kV; poles up to 14 m; restoration depth 50 cm or 80 cm.","evidenceIds":["e11","e13","e15","e18","e19"]}],"limitations":["Source: Wallex consolidation of the nomenclature annexed to art. R.IV.1-1 of the CoDT regulatory part (`walloon-codt-r-iv-1-1-nomenclature-wallex-2025`, table v.41.2, 'version applicable à partir du 1er mai 2025', 43 pages; Wallex's consolidation of the regulatory part in force from 1 October 2026 links to the same annex), read with the Official Gazette of 29 April 2025 (`gazette-2025-04-29-codt-r-iv-1-1`) for the decree's entry into force. Wallex is the Walloon administration's consolidation, not the authentic text; the authentic Gazette table does not extract as text and was not compared row by row. Amendments after this consolidation and force on 10 December 2026 were not verified; the German-speaking Community has its own text, not covered.","The table's columns are 'Sont exonérés du permis d'urbanisme', 'Sont d'impact limité' and 'Ne requièrent pas l'intervention obligatoire d'un architecte'. The column marks (x) do not survive text extraction, so which column a row is marked in is a reading of the rendered table, not a quotation.","Heading W continues with rows W5 to W23 (temporary road layouts up to five years, pedestrian and cycle spaces, street furniture, signalling, lighting, speed bumps, bank protection and works after a recognised natural disaster), not stated here; heading X covers private connections and networks outside the public domain. Row W1's text begins in the previous passage's heading column, so the quoted lines mix the heading and the description columns as extracted.","A permit exemption does not replace the road manager's or municipality's authorisations for occupying and signalling the public road, nor the Walloon public-road rules (`walloon-public-road-code-decree-2025-fr`, not read here).","For Flie: documentation for a contractor's work order on Walloon public roads; Flie does not decide whether a permit is needed and builds no block on it.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-b0d7f514-2981-41c8-9832-94dcf045b6e5

- inputSha256: `ce7f902d28455b93ea27bc96a883d78e6fd948c62912e016e3c624d2bce48fd9`
- dependencyDigests: `{}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c870f64c1ded152367b31dc9 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-91b4a0bc1bed49261ff0ed39 (context), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b0d7f514-2981-41c8-9832-94dcf045b6e5","kind":"exception","title":"Walloon CoDT art. R.IV.1-1 nomenclature (Wallex consolidation, applicable from 1 May 2025), heading A: placing or replacing the cladding of elevations or roof coverings forming a building's envelope with other materials to reach the energy standards in force is exempt from a planning permit and needs no architect, provided the materials have the same exterior appearance, the thickness grows by at most 0.30 m and, where the property falls under the regional planning guide's protected-zone or rural-building provisions or the listed articles, colours and materials follow them (A1); cladding or roofing that does not meet these conditions is of limited impact (A3); placing or replacing doors or window frames, in elevations or roofs, with ones aimed at reaching the energy standards in force is exempt (A7)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"Sont exonérés du"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"A Modification de Le placement des matériaux de parements"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"élévations, en vue d’atteindre les normes énergétiques en"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-779beb3e49d0bec86bfec4ae","quote":"a) les matériaux présentent le même aspect"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-779beb3e49d0bec86bfec4ae","quote":"b) l'accroissement d'épaisseur n'excède pas"},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-779beb3e49d0bec86bfec4ae","quote":"0,30 m ;"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-779beb3e49d0bec86bfec4ae","quote":"R.II.37-12, les couleurs et les matériaux"},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-779beb3e49d0bec86bfec4ae","quote":"d’urbanisme relatives aux zones"},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"3 toiture par des matériaux de parements qui ne x x"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"remplissent pas les conditions visées aux points"},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"Le placement ou le remplacement de portes ou"},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"de châssis, en élévation ou en toiture, par des"},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"portes ou des châssis visant à atteindre les"},{"id":"e14","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e15","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."}],"actor":{"text":"The owner or applicant, and the contractor carrying out the works, relying on the nomenclature.","evidenceIds":["e2","e11"]},"action":{"text":"Envelope insulation, cladding and roofing works and door or window replacement aimed at the energy standards in force may be carried out without a planning permit (A1, A7) when the listed conditions are met; otherwise cladding and roofing changes are of limited impact (A3).","evidenceIds":["e1","e2","e3","e9","e11","e12","e13"]},"conditions":[{"text":"A1: the materials have the same exterior appearance.","evidenceIds":["e4"]},{"text":"A1: the increase in thickness does not exceed 0.30 m.","evidenceIds":["e5","e6"]},{"text":"A1: where the property falls under the regional planning guide's provisions on protected zones of certain municipalities or on rural buildings, or under the articles listed in the row (R.II.36-6 to R.II.37-12 and D.II.37, § 4), colours and materials follow the indications and prescriptions concerned.","evidenceIds":["e8","e7"]},{"text":"A3: placing or replacing elevation cladding and roof coverings with cladding that does not meet the conditions of points 1 and 2 is in the limited-impact column (rendered-table reading).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"The heritage non-exemption of art. R.IV.1-1 (protection zones, marked inventory properties, small popular heritage) overrides these rows.","evidenceIds":["e14"]}],"timing":[{"text":"The decree replacing art. R.IV.1-1 entered into force on 1 May 2025.","evidenceIds":["e15"]}],"quantities":[{"text":"Thickness increase at most 0.30 m.","evidenceIds":["e5","e6"]}],"limitations":["Source: Wallex consolidation of the nomenclature annexed to art. R.IV.1-1 of the CoDT regulatory part (`walloon-codt-r-iv-1-1-nomenclature-wallex-2025`, table v.41.2, 'version applicable à partir du 1er mai 2025', 43 pages; Wallex's consolidation of the regulatory part in force from 1 October 2026 links to the same annex), read with the Official Gazette of 29 April 2025 (`gazette-2025-04-29-codt-r-iv-1-1`) for the decree's entry into force. Wallex is the Walloon administration's consolidation, not the authentic text; the authentic Gazette table does not extract as text and was not compared row by row. Amendments after this consolidation and force on 10 December 2026 were not verified; the German-speaking Community has its own text, not covered.","The table's columns are 'Sont exonérés du permis d'urbanisme', 'Sont d'impact limité' and 'Ne requièrent pas l'intervention obligatoire d'un architecte'. The column marks (x) do not survive text extraction, so which column a row is marked in is a reading of the rendered table, not a quotation.","Art. R.IV.1-1 itself says these exemptions do not apply, whatever the nomenclature says, to changing the envelope of, extending, destroying or demolishing a building in a heritage protection zone or on a marked (pastillé) inventory property: see lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","A1's own condition list continues with point 2 (green facades and roofs) in the same heading; the rest of heading A (shutters, railings, painting and rendering, roof openings, A4 to A8) is not stated here. Row A7 continues 'normes énergétiques en vigueur.' at the top of the next passage (p-91b4a0bc1bed49261ff0ed39).","The PEB decree still applies to permit-exempt works (lk-148a1311-5c8a-4a7a-8354-1384b5675788).","For Flie: a Walloon renovation work order could carry the company's own note that the job relies on rows A1 or A7 (for example insulation within 0.30 m and the same appearance); Flie does not decide whether a permit is needed and builds no block on it.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-ceaa1306-2b92-421c-80c1-1648740f1332

- inputSha256: `937f3a916100454f3d889420e86dbc637f419eedd3768b7cf59b6a979ac986e1`
- dependencyDigests: `{}`
- passages: public-road-code-royal-decree-2024/p-58768afad98d2f34d6656904 (context), public-road-code-royal-decree-2024/p-24475874ed3016d83e0b6570 (cited), public-road-code-royal-decree-2024/p-c7a7b8d006cd5d5b17c94d0f (cited), public-road-code-royal-decree-2024/p-dc5f232ad6585f0d1ba3a3b7 (context), public-road-code-royal-decree-2024/p-e4b261b0e8113d90dd7227ba (context), public-road-code-royal-decree-2024/p-992ed8f5566b44e267ea3e03 (cited), public-road-code-royal-decree-2024/p-197953cf934f7d4421948a97 (cited), public-road-code-royal-decree-2024/p-13bb55442f9fff0c4f0aa2cf (cited), public-road-code-royal-decree-2024/p-c2a8028eaafe88867e988e83 (cited), public-road-code-royal-decree-2024/p-248f04c9bc0b70d928f94dd0 (context), public-road-code-amendment-royal-decree-2026-06-30/p-de5c0251ed7df51dae8288be (context), public-road-code-amendment-royal-decree-2026-06-30/p-ce7265e10d30eba90d0fe639 (cited), public-road-code-amendment-royal-decree-2026-06-30/p-c334778b98f88a44748f7b80 (context), public-road-code-amendment-royal-decree-2026-06-30/p-f959cc500167feb4e1e2a9fd (context), public-road-code-amendment-royal-decree-2026-06-30/p-f1d5b4c4c80010727116520d (cited), public-road-code-amendment-royal-decree-2026-06-30/p-244eab4a8f0bcf8891521bd1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ceaa1306-2b92-421c-80c1-1648740f1332","kind":"exception","title":"Code of the public road (royal decree of 3 June 2024, in force 1 June 2027), art. 2, 52., 4° and arts. 28, § 1, 8°, 29, § 1, 4° and 30, § 1, 3° (wording of the royal decree of 30 June 2026): vehicles serving a work on that public road count as local traffic, and vehicles serving a work on a reserved road (voorbehouden weg), in a pedestrian zone or in a play street have access there; school streets (art. 31) list no such access; drivers in those zones give priority to pedestrians and playing persons","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"public-road-code-royal-decree-2024","passageId":"p-24475874ed3016d83e0b6570","quote":"52. Plaatselijk verkeer of plaatselijke bediening:"},{"id":"e2","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c7a7b8d006cd5d5b17c94d0f","quote":"de voertuigen die dienen voor een werk op die openbare weg;"},{"id":"e3","sourceId":"public-road-code-royal-decree-2024","passageId":"p-992ed8f5566b44e267ea3e03","quote":"hebben toegang tot voorbehouden wegen:"},{"id":"e4","sourceId":"public-road-code-royal-decree-2024","passageId":"p-992ed8f5566b44e267ea3e03","quote":"de voertuigen die dienen voor een werk op deze voorbehouden weg;"},{"id":"e5","sourceId":"public-road-code-royal-decree-2024","passageId":"p-197953cf934f7d4421948a97","quote":"Alleen de volgende bestuurders hebben toegang tot de voetgangerszones:"},{"id":"e6","sourceId":"public-road-code-royal-decree-2024","passageId":"p-197953cf934f7d4421948a97","quote":"de voertuigen die dienen voor een werk in de voetgangerszone;"},{"id":"e7","sourceId":"public-road-code-royal-decree-2024","passageId":"p-13bb55442f9fff0c4f0aa2cf","quote":"Alleen de volgende bestuurders hebben toegang tot de speelstraat:"},{"id":"e8","sourceId":"public-road-code-royal-decree-2024","passageId":"p-13bb55442f9fff0c4f0aa2cf","quote":"de voertuigen die dienen voor een werk in de speelstraat;"},{"id":"e9","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c2a8028eaafe88867e988e83","quote":"Alleen de volgende bestuurders hebben toegang tot de schoolstraat:"},{"id":"e10","sourceId":"public-road-code-royal-decree-2024","passageId":"p-197953cf934f7d4421948a97","quote":"De bestuurders die er rijden, moeten voorrang verlenen aan de voetgangers en de personen die er spelen en er zo nodig voor stoppen."},{"id":"e11","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-ce7265e10d30eba90d0fe639","quote":"Art. 15. In artikel 28 van hetzelfde besluit worden de volgende wijzigingen aangebracht:"},{"id":"e12","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-ce7265e10d30eba90d0fe639","quote":"de voertuigen die dienen voor een werk op deze voorbehouden weg;"},{"id":"e13","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-f1d5b4c4c80010727116520d","quote":"De toegang tot voorbehouden wegen (art. 28) wordt aangepast zodat die beter aansluit bij de realiteit; zo is het logisch dat bewoners, voertuigen die er moeten leveren en voertuigen van en naar de aanliggende percelen er steeds toegang hebben."}],"actor":{"text":"Drivers of vehicles that serve a work on the public road concerned.","evidenceIds":["e2","e4","e6","e8"]},"action":{"text":"Have access, as an exception to the access restrictions, to a reserved road, a pedestrian zone or a play street where the vehicle serves a work in that road or zone; are counted as local traffic (plaatselijk verkeer) for a work on that public road.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Access to pedestrian zones and play streets is limited to the listed drivers; the works vehicle must serve a work in that zone or street.","evidenceIds":["e5","e6","e7","e8"]},{"text":"Drivers in these zones give priority to pedestrians and persons playing there and stop if necessary.","evidenceIds":["e10"]},{"text":"Art. 28, § 1 was replaced by art. 15 of the royal decree of 30 June 2026; the report to the King explains the access list was adapted to practice.","evidenceIds":["e11","e12","e13"]}],"exceptions":[{"text":"School streets: art. 31, § 1 lists only cycles and speed pedelecs, medical and home-care vehicles, and holders of a free-passage card; vehicles serving a work are not listed.","evidenceIds":["e9"]}],"limitations":["Source: royal decree of 3 June 2024 on the Code of the public road (Belgian Official Gazette 20 September 2024, numac 2024005817), Justel consolidation with text updates to 31 August 2026, as archived by the project (SHA-256 49f298bf…125e9ce), registry status FUTURE_EFFECTIVE. The Code enters into force on 1 June 2027 (art. 86, date set by art. 58 of the royal decree of 30 June 2026); until then the general road traffic regulation of 1 December 1975 applies (archived as `road-code-1975`, Justel text updated to 16 October 2026); its corresponding rule was not compared for this proposition. Amendments printed in the copy are dated 16 July 2026 (royal decree of 30 June 2026) or 1 September 2026 (royal decree of 27 August 2026); later amendments were not verified.","The regions have their own road texts beside this federal code (the Brussels code of 29 August 2024, the Walloon government decree of 17 July 2025 and the Flemish traffic regulation of 19 July 2024, all from 1 June 2027); whether a regional text adds to or replaces the cited rule in a given region was not verified.","Amending text: royal decree of 30 June 2026 amending the royal decree of 3 June 2024 on the Code of the public road and annexes (Belgian Official Gazette 15 July 2026, numac 2026004490, in force 16 July 2026 by its art. 62; erratum published 27 July 2026), Justel page archived by the project (SHA-256 e192f24d…4138cf). Its \"Verslag aan de Koning\" is an explanatory report to the King, not normative text; statements quoted from it are the minister's explanation only.","What counts as a vehicle that \"serves a work\" (dienen voor een werk) is not defined in the cited text; access signs (for example C3 with sub-plates or R9 symbols) and municipal regulations may set their own conditions, which were not read. A free-passage card issued by the road authority is a separate route (art. 28, § 1, 10°). Municipal permits for occupying the public road are not covered.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-65b4ac53be4e0e79f8f90ba6 (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20, lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5)

```text
pour l’épuration des eaux ;
11° unité fonctionnelle : un ensemble d’éléments qui sont situés à proximité l’un de l’autre et
qui, pris séparément peuvent avoir des fonctions différentes mais qui, conjointement,
contribuent à remplir une seule fonction principale ;
12° volume annexe : une construction d’un volume isolé, situé sur la même propriété que le
bâtiment principal et qui forme une unité fonctionnelle avec celui-ci ;
13° volume secondaire : un volume contigu au bâtiment principal, autre qu’une véranda et
qui forme une unité fonctionnelle avec celui-ci ; le volume secondaire peut être raccordé
au volume principal par un élément avec toiture. » ;
14° point d'accès sans fil à portée limitée : un équipement d'accès sans fil au réseau à faible
puissance, de taille réduite et de portée limitée, comprenant différents éléments tels
qu'une unité de traitement du signal, une unité de radiofréquence, un système d'antenne,
des connections câblées et un boitier, et utilisant le spectre radioélectrique sous licence
ou en exemption de licence ou une combinaison de spectre radioélectrique sous licence
et en exemption de licence, qui peut être utilisé comme une partie d'un réseau de
communications électroniques public, qui peut être équipé d'une ou plusieurs antennes
à faible impact visuel, et qui permet l'accès sans fil des utilisateurs aux réseaux de
communications électroniques quelle que soit la topologie de réseau sous-jacente, qu'il
s'agisse d'un réseau mobile ou fixe ;
15° zone d’actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-882ec6125af9a2c4395546ad (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20, lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, lk-b0d7f514-2981-41c8-9832-94dcf045b6e5)

```text
et travaux ou implantées les installations visées par la nomenclature ;
16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout
ou en partie dans une zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa
élevé par ruissellement concentré identifié dans la cartographie de l’aléa d’inondation
adoptée par l’autorité de bassin en application de l’article D.53-2 du livre II du Code de
l’environnement ;
17° engin de mobilité active : les cycles au sens du 2.15.1, les engins de déplacement non
motorisé au sens du 2.15.2, 1°, et les cycles motorisés au sens de l’article 2.15.3 du Code
de la route.
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-577bbbcbbeeae35e35dc8b44 (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20, lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, lk-b0d7f514-2981-41c8-9832-94dcf045b6e5)

```text
installations
A Modification de Le placement des matériaux de parements
l’enveloppe d’un d’élévation ou de couvertures de toiture
bâtiment formant l’enveloppe du bâtiment ou le
1 x x
(isolation, remplacement de ceux-ci par d’autres matériaux
élévations, en vue d’atteindre les normes énergétiques en
toiture, baies) vigueur aux conditions suivantes :
64
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
```

### gazette-2025-04-29-codt-r-iv-1-1 p-9501626ff2901a452f2433e6 (context by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20, lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, lk-b0d7f514-2981-41c8-9832-94dcf045b6e5)

```text
Vu l’avis 77.420/4 du Conseil d’État, donné le 19 février 2025, en application de l’article 84, § 1er, alinéa 1er, 2°, des
lois sur le Conseil d’État, coordonnées le 12 janvier 1973 ;
Considérant le règlement (UE) 2022/2577 du Conseil du 22 décembre 2022 établissant un cadre en vue d’accélérer
le déploiement des énergies renouvelables ;
Considérant la directive (UE) 2023/2413 du Parlement européen et du Conseil du 18 octobre 2033 modifiant la
directive (UE) 2018/2001, le règlement (UE) 2018/1999 et la directive 98/70/CE en ce qui concerne la promotion de
l’énergie produite à partir de sources renouvelables, et abrogeant la directive (UE) 2015/652 du Conseil ;
Considérant le décret du 29 avril 2024 relatif à l’accélération du déploiement des énergies renouvelables ;
Considérant l’arrêté du Gouvernement wallon du 15 février 2024 remplaçant la partie règlementaire du Code
wallon du Patrimoine et portant des dispositions diverses ;
Considérant l’arrêté du Gouvernement wallon du 23 juillet 2024 reportant l’entrée en vigueur des articles 43 et 45,
2°, ainsi que de certaines annexes de l’arrêté du Gouvernement wallon du 25 avril 2024 modifiant le Code du
développement territorial, partie règlementaire et abrogeant diverses dispositions en la matière ;
Considérant l’avis du Groupe transversal Inondation, donné le 28 novembre 2024 ;
Sur la proposition du Ministre du Territoire ;
Après délibération,
Arrête :
```

### gazette-2025-04-29-codt-r-iv-1-1 p-d20cb55f6942716c07fc29e0 (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20, lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, lk-b0d7f514-2981-41c8-9832-94dcf045b6e5)

```text
Article 1er. L’article R.IV.1-1 du Code du Développement territorial - Partie règlementaire, modifié en dernier lieu
par l’arrêté du Gouvernement wallon du 25 avril 2024, est remplacé par ce qui suit :
« Art. R.IV.1-1. Actes, travaux et installations exonérés du permis d’urbanisme, d’impact limité ou qui ne requièrent
pas le concours obligatoire d’un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d’urbanisme ;
2° sont d’impact limité au sens des articles D.IV.16 et D.IV.48 ;
3° ne requièrent pas l’intervention obligatoire d’un architecte.
Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :
1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe et
qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;
2° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe d’un
bien repris pastillé à l’inventaire régional du patrimoine ;
3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit
patrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région.
Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :
1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;
2° de l’avis préalable obligatoire du fonctionnaire délégué visé
```

### gazette-2025-04-29-codt-r-iv-1-1 p-f96512b5e0e375bbdfa7fc53 (context by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20, lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, lk-b0d7f514-2981-41c8-9832-94dcf045b6e5)

```text
a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;
b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation
des sols ou au guide régional d’urbanisme ;
MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD 45481
3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l’application du décret du 28 novembre 2013 relatif
à la performance énergétique des bâtiments et de ses arrêtés d’exécution conformément aux dispositions de ce décret ;
Au sens de la présente nomenclature, on entend par :
1° armoire technique : l’armoire installée à proximité d’une antenne de télécommunication ou d’un site d’antennes
et à l’intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d’une antenne ou
d’un site d’antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de
transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution
et les raccordements privés d’électricité et de gaz, à l’intérieur desquelles sont placés les éléments techniques
nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des
armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de
télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l’extérieur des murs,
de l’installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des
oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
3° enveloppe : l’ensemble des parois du volume protégé qui est constitué de tous les espaces d’un bâtiment qui est
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-7315c565ffbde643dc30b67a (context by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
Actes / travaux /
Descriptions/caractéristiques
installations
Superficie maximale : 40,00 m².
Volumétrie : sans étage, toiture plate ou à un
versant ou plusieurs versants
Hauteurs maximales calculées par rapport au
niveau naturel du sol et pour autant que le
niveau de gouttière soit inférieur au niveau de
gouttière du volume principal et aux conditions
cumulatives suivantes :
a) 3,00 m sous corniche ;
b) 5,00 m au faîte ;
c) le cas échéant, 3,20 m à l'acrotère.
Matériaux : structure légère et parois
majoritairement en verre ou en polycarbonate
tant en élévation qu’en toiture
La construction d’une véranda d’une superficie
2 maximale de 40,00 m² qui ne remplit pas les x x
conditions visées au point 1.
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-79747d0142ba1bc8bd9a6f84 (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
La démolition d’une véranda pour autant que les
3 déchets provenant de la démolition soient x x
évacués.
D Création d’un ou La création d’un deuxième logement dans un
plusieurs bâtiment pour autant que les actes et travaux
1 x x
logements de transformation ne requièrent pas
l’intervention obligatoire d’un architecte.
La création d’un logement qui ne remplit pas
2 les conditions visées au point 1 ou la création x
de plusieurs logements dans un bâtiment.
E Placement Conforme aux prescriptions décrétales et
d’installations et réglementaires du plan de secteur ou aux
construction ou normes du guide régional d’urbanisme.
reconstruction Un seul par propriété c’est-à-dire qu’il n’en
d’un volume existe pas d’autre sur la propriété.
annexe tels que : 1 Non destiné à l’habitation ou à l’hébergement
touristique.
• garage, Situation :
x x
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-027e91992e42aa133ac96177 (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
• atelier, • Les actes et travaux ne sont pas situés
• pool house, dans une zone soumise à un aléa élevé
• dalle de d’inondation. .
stockage, • Sauf lorsqu’il s’agit d’un volume destiné à
• bâtiments un véhicule motorisé, il est érigé à
préfabriqués, l'arrière d’un bâtiment existant.
•… • Lorsqu’il s’agit d’un volume destiné à un
véhicule motorisé, ce volume est en
69
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-d9a0a882cb73710797d12db5 (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
Descriptions/caractéristiques
installations
relation directe avec la voirie de desserte
et le plan de l’élévation à rue du volume
annexe n’est pas situé au-delà du plan de
l’élévation arrière du bâtiment principal.
Implantation : à 2,00 m minimum de la limite
mitoyenne.
Superficie maximale : 40,00 m².
Volumétrie : sans étage, toiture plate ou à un
versant ou plusieurs versants.
Hauteurs maximales calculées par rapport au
niveau naturel du sol et pour autant que le
niveau de gouttière soit inférieur au niveau de
gouttière du volume principal et que les
conditions suivantes soient respectées :
a) 2,50 m sous corniche ;
b) 3,50 m au faîte ;
c) le cas échéant, 3,20 m à l'acrotère.
Matériaux : bois pour les élévations ou tout
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-cb1adf6c2e51bd077b1442db (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
autre matériau de tonalité similaire à ceux du
bâtiment principal.
Placement, transformation, agrandissement
d’une installation technique au sens de l’article
R.IV.1-1, alinéa 6, 5°, en ce compris un
encuvement, qui forme une unité fonctionnelle
avec l’entreprise existante.
Trois maximum par propriété c’est-à-dire qu’il
n’en existe pas plus de trois sur la propriété.
« Situation :
a) en zone d’activité économique ;
b) les actes et travaux ne sont pas situés
dans une zone soumise à un aléa élevé
2 x x
d’inondation.
Implantation :
a) non situé entre une façade principale et
une voirie publique ;
b) dans un rayon de 30,00 m du bâtiment
principal autorisé ;
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-3310f8c9baa14dc8ba18f7db (context by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
c) à 20,00 m minimum de tout logement
autre que celui de l’exploitant ;
d) à 3,00 m minimum de limites
mitoyennes ;
e) à 10,00 m minimum d’un cours d’eau ;
70
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
f) en dehors du périmètre ou du dispositif
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-d4f5b94a2b52e3147027d1a8 (context by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
Hauteur maximale de l’acrotère ou du faîte :
7,00 m et inférieure à celle du bâtiment le plus
haut situé sur la propriété.
Matériaux : de tonalité similaire avec ceux du
bâtiment principal.
L'établissement d'une dalle de stockage pour
autant qu’il n’implique aucune modification
sensible du relief du sol.
Une seule dalle par propriété c’est-à-dire qu’il
n’en existe pas d’autre sur la propriété.
« Situation :
a) en zone d’activité économique ;
b) les actes et travaux ne sont pas situés
dans une zone soumise à un aléa élevé
d’inondation.
Implantation :
a) non situé entre une façade principale et
4 x x
une voirie publique ;
b) à 3,00 m minimum de limites
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-b1a1cf7611423e5b0b395c87 (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
mitoyennes ;
c) à 10,00 m minimum d’un cours d’eau ;
d) en dehors du périmètre ou du dispositif
d’isolement de la zone d’activité
économique visé à l’article D.II.28, alinéa
3, du Code;
e) n’impliquant pas d’abattage d’arbre, de
haie ou d’allée au sens de l’article D.IV.4,
11°.
Superficie maximale : 75,00 m².
La construction d’un volume annexe ou le
placement d’une installation non visé (e) au
point 1 à 4 ou qui ne remplit pas les conditions
visées aux points 1 à 4, non destinée à
5 l’habitation ou à l’hébergement touristique et x x
qui forme une unité fonctionnelle avec une
construction ou un ensemble de constructions
existant pour autant que l’emprise au sol de
l’ensemble formé soit au maximum doublée.
72
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-589a8a9fee92625cbf67de0d (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
La démolition ou l’enlèvement d’une annexe,
d’une installation technique, d’une construction
ou d’un bâtiment préfabriqué visés aux points 1
à 5 pour autant que les déchets provenant de la
6 x x
démolition ou l’enlèvement soient évacués.
Situation :
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-54cd9a1157a97b51d00aaa74 (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
F Espace de Un seul espace de stationnement couvert par
stationnement propriété c’est-à-dire qu’il n’en existe pas
couvert, accès et d’autre sur la propriété
parcage Situation :
a) en relation directe avec la voirie de
desserte ;
b) le plan de l’élévation à rue de l’espace de
stationnement couvert ne peut être
situé au-delà du plan de l’élévation
arrière du bâtiment principal ;
c) les actes et travaux ne sont pas situés
dans une zone soumise à un aléa élevé
d’inondation.
Superficie maximale : 40,00 m²
Volumétrie : toiture plate ou à un ou plusieurs
versants
1 Hauteurs maximales : x x
a) 2,50 m sous corniche ;
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-d5c2acb5d3b538eef698d895 (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
b) 3,50 m au faîte ;
c) le cas échéant, 3,20 m à l'acrotère.
Matériaux :
a) structure constituée de poteaux en bois,
en béton, métalliques ou de piliers en
matériaux similaires au parement du
bâtiment existant ou d’une tonalité
similaire à ceux-ci ;
b) toiture à un ou plusieurs versants en
matériaux similaires à ceux du bâtiment
principal.
c) lorsqu’il s’agit d’abriter des vélos,
l’espace peut être fermé à l’aide d’une
barrière légère métallique ou en bois.
73
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-162c61f6992b59df5e6ff26a (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
Le placement d’infrastructures couvertes de
stationnement pour les engins de mobilité active
de 60 m² maximum.
2 x x
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
L’espace de stationnement couvert autre qui ne
3 remplit pas les conditions visées aux points 1 et x x
2.
L’enlèvement ou la démolition d’un espace de
stationnement couvert visé aux points 1 à 3 pour
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-9a0801fa6cdad8dcde425e25 (context by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
4 x x
autant que les déchets provenant de la
démolition soient évacués.
Les emplacements de stationnement en plein air
ainsi que leurs accès aux conditions cumulatives
suivantes :
a) ils sont situés aux abords d’un bâtiment
dûment autorisé et forment une unité
fonctionnelle avec celui-ci ;
b) ils sont en relation directe avec la voirie
de desserte ;
c) ils sont constitués en matériaux
perméables et discontinus ;
5 x x
d) ils présentent une superficie maximale de
300 m² ;
e) ils ne nécessitent pas de modification
sensible du relief du sol au sens de
l’article R.IV.4-3, points 1° à 5°, 7° à 9°,
11°, 12° et 15°.
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-7f1ba6e57a32bfabe5835242 (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
Les emplacements de stationnement en plein air
ainsi que leurs accès, situés aux abords d’une
6 construction ou d’une installation dûment x x
autorisée et formant une unité fonctionnelle
avec celle-ci, autres que ceux visés au point 5.
G Abri de jardin et Un seul abri ou une seule remise par propriété
remise c’est-à-dire qu’il n’en existe pas d’autre sur la
1 propriété. x x
Situation :
a) dans les espaces de cours et jardins ;
74
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-655bc70eddd10866ad99395b (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
b) soit non visible de la voirie, soit situé(e) à
l’arrière du bâtiment par rapport au
domaine public de la voirie ;
c) les actes et travaux ne sont pas situés
dans une zone soumise à un aléa élevé
d’inondation.
Implantation : à 1,00 m au moins des limites
mitoyennes.
Superficie maximale : 20,00 m².
Volumétrie : toiture à un ou plusieurs versants
ou toiture plate.
Hauteurs maximales :
a) 2,50 m à la gouttière ;
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-7e772187a80f463ca0f4eb5d (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
b) 3,50 m au faîte ;
c) Le cas échéant, 3,20 m à l’acrotère.
Matériaux : en bois ou tout autre matériau de
tonalité similaire avec le bâtiment ou le milieu
auquel il se rapporte.
Les abris de jardin ou les remises qui ne
2 x x
remplissent pas les conditions visées au point 1.
L’enlèvement ou la démolition des abris de
jardins ou remises visés aux points 1 et 2 pour
3 x x
autant que les déchets provenant de la
démolition soient évacués.
H Piscine extérieure Situation : dans les espaces de cours et jardins,
non visible depuis la voirie.
1 Implantation : à 1,00 m au moins des limites x x
mitoyennes.
Hors sol ou autoportante.
Une seule par propriété c’est-à-dire qu’il n’existe
pas d’autre piscine enterrée, partiellement ou
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-6340f0b25a575e4b19f2425a (context by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
complètement, sur la propriété
Enterrée partiellement ou complètement, ainsi
que tout dispositif de sécurité d'une hauteur
maximale de 2,00 m entourant la piscine et
pour autant que les conditions suivantes soient
2 x x
respectées :
a) non couverte ou couverte par un abri
télescopique à structure légère et
repliable qui en recouvre la surface pour
autant que la hauteur du faîte soit
inférieure à 3, 50 m ;
b) à usage privé ;
75
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-bfcb9d32769a35e4fd9a0821 (context by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
- qui n’est pas affectée au plan de secteur
en zone d’habitat ou en zone d’habitat à
caractère rural.
Implantation : à 3,00 m au moins des limites
mitoyennes.
Superficie : maximum 300,00 m².
Les déblais nécessaires à ces aménagements
n'entraînent aucune modification sensible du
relief naturel du sol au sens de l’article R.IV.4-3
sur le reste de la propriété.
Les étangs et mares qui ne remplissent pas les
3 x x
conditions visées aux points 1 et 2.
La suppression ou le remblaiement des étangs et
mares visés aux points 1 et 2.
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-9d168038d15baa1b677f0e21 (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
4 Situation : x x
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
J Aménagements, Le placement d’auvents, de tentes solaires ou
accessoires et de couvertures d’une terrasse située au niveau
mobiliers du sol, accolés ou isolés.
Situation : dans les espaces de cours et jardins.
1 Hauteur maximale : 3,50 m. x x
Superficie maximale totale de l’ensemble de ces
aménagements : 40,00 m².
Implantation : à 2,00 m au moins des limites
mitoyennes.
Le placement de mobilier de jardin, tel que
bancs, tables, sièges, feux ouverts ou barbecues,
poubelles, compostières, pergolas, colonnes,
bacs à plantations, fontaines décoratives,
bassins de jardin, jeux pour enfants, structures
pour arbres palissés.
Le placement de candélabres et de poteaux
d'éclairage, de manière telle que le faisceau
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-101a3905991bb61f57af17a8 (context by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
2 x x
lumineux issu de lampes reporté au sol n'excède
pas les limites mitoyennes.
Les aires de jeux et de sport en matériaux
perméables et les appareillages strictement
nécessaires à leur pratique.
Situation : soit dans les espaces de cours et
jardins, soit aux abords d’une construction
située dans une zone destinée à l’urbanisation et
77
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-c75efd77d34f46efa3a80ff5 (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
Actes / travaux /
Descriptions/caractéristiques
installations
formant une unité fonctionnelle avec cette
construction.
Hauteur maximale : 3,50 m.
La création de chemins en matériaux
perméables, aux abords d’une ou plusieurs
3 constructions existantes, au niveau du sol et qui x x
ne requiert pas de modification sensible du relief
du sol au sens de l’article R.IV.4-3.
La création de terrasses aux abords d’une ou
plusieurs constructions existantes.
Situation : Les actes et travaux ne sont pas situés
dans une zone soumise à un aléa élevé
d’inondation.
4 x x
Implantation : au niveau du sol.
Condition : la création ne requiert pas de
modification sensible du relief du sol au sens de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-f161cd4f90465a0af494154b (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
l’article R.IV.4-3.
Le placement de serres de jardin qui totalisent
une superficie maximale de 20 m2.
5 Situation : x x
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
S’ils sont visibles depuis le domaine public, pour
autant qu’ils ne délimitent pas la propriété :
a) la pose de clôture constituées soit
i) de piquets reliés entre eux par des
fils ou treillis avec, éventuellement, à
la base, une plaque de béton ou un
muret de 1,00 m de hauteur
maximum ;
ii) de piquets reliés entre eux par une
6 ou deux traverses horizontales ; x x
iii) de palissades en bois de 1,00 m de
hauteur maximum ;
iv) de gabions d’une épaisseur
maximale de 20 cm et de 1,00 m de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-d4aa362bf87ff009328f9e1a (context by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20)

```text
hauteur maximum ;
b) la pose de portique, portail, portillon
d’une hauteur maximale de 2,00 m ;
c) la construction et la transformation de
murs de soutènement, en ce compris en
78
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
gabions, d’une hauteur maximale de 1.00
```

### gazette-2025-04-29-codt-r-iv-1-1 p-7941befad215c45d62493969 (context by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20, lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, lk-b0d7f514-2981-41c8-9832-94dcf045b6e5)

```text
Art. 6. A l’article 152 du même arrêté du 25 avril 2024, tel que modifié par l’arrêté du Gouvernement wallon du
23 juillet 2024, les modifications suivantes sont apportées :
1° à l’alinéa 2, les mots « 43, 1° à 26°, a), 45, 2° « sont abrogés ;
2° à l’alinéa 2, la phrase « Le dernier alinéa de l’article 43 insérant une rubrique « Z/1 « , « Commerces « entre en
vigueur le 1er août 2024 » est abrogée.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ed16b4f394ed0b58a38753cd (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20, lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, lk-b0d7f514-2981-41c8-9832-94dcf045b6e5)

```text
Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025.
Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-98ea961f61093908f58bda7f (context by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20, lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, lk-b0d7f514-2981-41c8-9832-94dcf045b6e5)

```text
Art. 8. Le Ministre qui a l’aménagement du territoire dans ses attributions est chargé de l’exécution du présent
arrêté.
Namur, le 10 avril 2025.
Pour le Gouvernement :
Le Ministre-Président et Ministre du Budget, des Finances, de la Recherche et du Bien-être animal,
A. DOLIMONT
Le Ministre du Territoire, des Infrastructures, de la Mobilité et des Pouvoirs locaux,
F. DESQUESNES
VERTALING
WAALSE OVERHEIDSDIENST
[C − 2025/003388]
10 APRIL 2025. — Besluit van de Waalse Regering ter vervanging van artikel R.IV.1-1 van hetWaalse Wetboek
van Ruimtelijke Ontwikkeling - Reglementair deel
De Waalse Regering,
Gelet op het Wetboek van Ruimtelijke Ontwikkeling, artikel D.IV.1, laatst gewijzigd bij het decreet van
13 december 2023;
Gelet op het Waalse Wetboek van Ruimtelijke Ontwikkeling (Reglementair deel);
Gelet op het rapport van 20 september 2024, opgemaakt overeenkomstig artikel 3, 2°, van het decreet van
11 april 2014 houdende uitvoering van de resoluties van de Vrouwenconferentie van de Verenigde Naties die
in september 1995 in Peking heeft plaatsgehad en tot integratie van de genderdimensie in het geheel van de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-779beb3e49d0bec86bfec4ae (cited by lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20, lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, lk-b0d7f514-2981-41c8-9832-94dcf045b6e5)

```text
Descriptions/caractéristiques
installations
a) les matériaux présentent le même aspect
extérieur ;
b) l'accroissement d'épaisseur n'excède pas
0,30 m ;
c) lorsque le bien est soumis aux
dispositions du guide régional
d’urbanisme relatives aux zones
protégées de certaines communes en
matière d’urbanisme ou relatives aux
bâtisses en site rural, ou aux articles
R.II.36-6 à R.II.36-9, D.II.37, §4, R.II.37-3,
R.II.37-4 et R.II.37-7 à R.II.37-9, R.II.37-11,
R.II.37-12, les couleurs et les matériaux
sont conformes aux indications et
prescriptions concernées .
La réalisation de façade(s) végétale(s) non
visible(s) depuis la voirie ou de toiture(s)
2 x x
```

### public-road-code-royal-decree-2024 p-30ed2ac73a6fc040b5454d87 (context by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
Art. 43.Gebruik van de valhelm en beschermende kleding.
� 1. De bestuurders en passagiers van de volgende voertuigen zonder passagiersruimte moeten [1 een goedgekeurde valhelm, geschikt voor het gebruikte voertuig,]1 dragen op een wijze die de beschermende werking ervan niet negatief be�nvloedt:
1� de bromfietsen klasse A en B;
2� de motorfietsen;
3� de drie- en vierwielers met motor;
4� [1 de landbouwvoertuigen met een lege massa lager dan 400 kg, of 550 kg voor voertuigen gebruikt voor het goederenvervoer, uitgezonderd landbouwvoertuigen met een door de constructie bepaalde maximumsnelheid van ten hoogste 40 km per uur die niet zijn uitgerust met een stuur zoals op een motorfiets;]1
5� de speedpedelecs. Echter, de bestuurders en passagiers van speedpedelecs hebben de keuze tussen een bromfietshelm of een fietshelm.
[2 6� gemotoriseerde voortbewegingstoestellen met een door constructie bepaalde maximumsnelheid van meer dan 20 km per uur. Echter, de bestuurders en passagiers van deze voortbewegingstoestellen hebben de keuze tussen een bromfietshelm of een fietshelm.]2
De fietshelm, gedragen door bestuurders en passagiers van speedpedelecs [2 of van gemotoriseerde voortbewegingstoestellen met een door constructie bepaalde maximumsnelheid van meer dan 20 km per uur]2, moet bescherming bieden aan de slapen en het achterhoofd.
[2 Het eerste lid, 6� en het tweede lid zijn niet van toepassing op personen met een verminderde mobiliteit die gemotoriseerde voortbewegingstoestellen gebruiken die uitsluitend voor hen zijn bestemd.]2
� 2. De bestuurders en passagiers van motorfietsen en van drie- en vierwielers met motor met passagiersruimte moeten een valhelm dragen, behalve wanneer zij de veiligheidsgordel dragen of vervoerd worden in een kinderbeveiligingssysteem.
Wanneer iemand vrijgesteld is van het verplicht gebruik van de veiligheidsgordel en het kinderbeveiligingssysteem, moet de valhelm worden gedragen.
� 3. Bestuurders en passagiers van motorfietsen dragen handschoenen, een jas met lange mouwen en een lange broek of een overall, alsook laarzen of bottines die de enkels beschermen.
----------
(1)<KB 2026-06-30/09, art. 28, 002; Inwerkingtreding : 16-07-2026>
(2)<KB 2026-08-27/01, art. 2, 003; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 5. - Gebruik van de lichten, geluidstoestellen en andere systemen.
```

### public-road-code-royal-decree-2024 p-612f1d4037e65f3294572c66 (cited by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
Art. 44.Gebruik van de lichten: voertuigen en weggebruikers die de openbare weg volgen.
� 1. Het is verboden andere lichten te gebruiken dan die welke in deze code of in de technische reglementen van de auto's of van de bromfietsen en motorfietsen voorgeschreven of voorzien zijn.
� 2. De lichten mogen de andere weggebruikers niet verblinden.
� 3. Tussen het vallen van de avond en het aanbreken van de dag en in alle omstandigheden waarin het niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m, worden de hierna vermelde lichten gebruikt:
1� een georganiseerde groep voetgangers zoals bedoeld in artikel 38, � 1, die de rijbaan volgt:
a) vooraan links, een wit of geel licht;
b) achteraan links, een rood licht; een licht van dezelfde kleur mag rechts gedragen worden;
c) de flanken van die groepen moeten, indien dat wegens hun lengte vereist is, door ��n of meer witte of gele lichten worden gesignaleerd, die in alle richtingen moeten zichtbaar zijn.
De lichten bedoeld in de bepalingen onder a), b) en c) mogen worden vervangen door retro-reflecterende veiligheidsvesten die zichtbaar gedragen worden door alle deelnemers van die groep.
De verplichting de lichten bedoeld in de bepalingen onder a), b) en c) te gebruiken geldt niet tijdens maneuvers voor afdelingen van militaire kolonnes bestaande uit een op mars zijnde troep. In dat geval bepaalt de minister van Landsverdediging of zijn gemachtigde welke voorzorgen de militaire overheden moeten nemen om de veiligheid van het verkeer te verzekeren;
2� rijwielen:
Bestuurders van rijwielen moeten vooraan en achteraan ten minste ��n niet-verblindend vast licht of knipperlicht voeren. Vooraan moet het licht wit of geel zijn, achteraan rood.
Bestuurders van rijwielen mogen bijkomend gebruik maken van witte, gele of oranje zijdelingse signalisatiemiddelen;
3� motorvoertuigen:
a) vooraan, de dimlichten of de grootlichten, die gelijktijdig mogen gebruikt worden. De grootlichten moeten echter gedoofd en door de dimlichten vervangen worden:
i) bij het naderen van een tegemoetkomende weggebruiker, op de nodige afstand opdat deze laatste zijn weg gemakkelijk en zonder gevaar zou kunnen voortzetten;
ii) bij het naderen van een spoorvoertuig of een boot waarvan de bestuurder of de stuurman door de grootlichten zou kunnen verblind worden;
iii) wanneer het voertuig een ander voertuig op korte afstand volgt, behalve wanneer het nodig is voor het inhalen;
iv) wanneer de rijbaan onafgebroken en voldoende verlicht is zodat de bestuurder in staat is tot op een afstand van ongeveer 100 m duidelijk te zien;
b) achteraan, de rode lichten;
```

### public-road-code-royal-decree-2024 p-13ba44b6e190b47dfdc14ff1 (context by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
4� aanhangwagens, voor zover zij met lichten moeten uitgerust zijn:
a) vooraan, twee witte lichten;
b) achteraan, de rode lichten;
De bepaling onder b) is ook van toepassing voor defecte voertuigen die gesleept worden.
De door rijwielen getrokken aanhangwagens moeten een rood licht voeren wanneer hun omvang het rood licht van het rijwiel onzichtbaar maakt;
5� gespannen, handkarren, niet-ingespannen trek-, last- of rijdieren en vee:
a) vooraan, een wit of geel licht;
b) achteraan, een rood licht.
Deze lichten mogen [1 door ��n enkel toestel worden uitgestraald]1, dat links geplaatst of gedragen wordt, behalve in de volgende gevallen:
a) indien het gespan een ander voertuig trekt;
b) indien een kudde bestaat uit zes of meer dieren.
� 4. Wanneer het voertuig voorzien is van achtermistlichten, moeten deze lichten gebruikt worden bij mist, sneeuwval of felle neerslag die de zichtbaarheid verminderen tot minder dan ongeveer 100 m. Deze lichten mogen in geen andere omstandigheden gebruikt worden.
De voormistlichten mogen slechts gebruikt worden bij mist, sneeuwval of felle neerslag die de zichtbaarheid verminderen tot minder dan ongeveer 100 m. Zij mogen de dimlichten of de grootlichten vervangen, of gelijktijdig met deze lichten branden.
� 5. Specifieke bepalingen:
1� het dimlicht en het rode achterlicht van de tweewielige bromfietsen [1 , de motorfietsen, en hun aanhangwagens]1 die op de openbare weg rijden, moeten bestendig gebruikt worden. Indien het voertuig voorzien is van dagrijlichten mogen die het dimlicht vervangen;
2� voertuigen die meer dan 2,55 m breed zijn gebruiken, buiten de lichten voorgeschreven in de bepalingen onder paragraaf 3, 3�, 4�, 5� en paragraaf 4, de omtreklichten. Deze lichten worden vooraan, achteraan, aan weerszijden en, in voorkomend geval, aan de uiterste zijdelingse uitstekken van het voertuig geplaatst. De lichten die vooraan zichtbaar zijn moeten wit zijn, die welke achteraan zichtbaar zijn, rood;
3� konvooien van legervoertuigen gebruiken, zowel tijdens de dag als de nacht, de dimlichten of de grootlichten indien het gebruik van deze laatste is toegestaan[1 ;]1
[1 4� voetgangers mogen gebruik maken van signalisatiemiddelen.]1
----------
(1)<KB 2026-06-30/09, art. 29, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-512cb4faacb685cb3fafc4a2 (context by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
Art. 45. Gebruik van de lichten bij het stilstaan of parkeren.
� 1. Wanneer het voertuig is geparkeerd of stilstaat op de rijbaan tussen het vallen van de avond en het aanbreken van de dag en in alle omstandigheden waarin het niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 100 m, worden de hierna vermelde lichten gebruikt:
1� de stand- of de dimlichten voor de motorvoertuigen, met uitzondering van de tweewielige bromfietsen;
2� de parkeerlichten mogen gebruikt worden in plaats van de in 1� vermelde lichten indien het voertuig evenwijdig met de as van de rijbaan is geplaatst en er geen aanhangwagen aan gekoppeld is.
Alleen het parkeerlicht dat zich aan de kant van de aslijn van de rijbaan bevindt, mag gebruikt worden.
� 2. de auto of aanhangwagen waarvan de verlichtings- of signalisatiemiddelen defect zijn moet overeenkomstig artikel 52, � 3, gesignaleerd worden.
� 3. De andere dan de in paragraaf 1 bedoelde voertuigen en de andere weggebruikers die stilstaan of parkeren op de rijbaan moeten dezelfde lichten gebruiken als die voorgeschreven zijn wanneer zij de openbare weg volgen.
Wanneer die lichten, om technische redenen, niet kunnen gebruikt worden, moeten zij vervangen worden, aan de kant van de aslijn van de rijbaan, door een wit of geel licht vooraan en een rood licht achteraan.
� 4. Bij mistig weer, sneeuwval of felle neerslag, mogen de voor- en achtermistlichten gebruikt worden.
� 5. Het gebruik van de in dit artikel vermelde lichten tijdens het parkeren is niet verplicht binnen de bebouwde kom.
```

### public-road-code-royal-decree-2024 p-c5727dfd0d1338950d1a8669 (cited by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
Art. 46.Gebruik van de oranje-gele knipperlichten en zoeklichten.
� 1. De oranje-gele knipperlichten mogen slechts gebruikt worden:
1� gedurende de tijd dat de voertuigen uitgerust met deze lichten werkelijk gebruikt worden voor de taken waarvoor zij ermee mogen uitgerust zijn overeenkomstig het technisch reglement van de auto's;
2� wanneer de aanwezigheid van die voertuigen op de openbare weg een hinder of gevaar voor het verkeer vormt.
� 2. Gebruik door bepaalde categorie�n van weggebruikers:
1� takelwagens:
de oranje-gele knipperlichten van deze voertuigen moeten gebruikt worden:
a) op de plaats van het depanneren;
b) tijdens het wegslepen;
c) wanneer ze gebruik maken van de pechstrook of de spitsstrook in het geval bedoeld in artikel 9, � 4, 3� ;
d) wanneer ze op de reddingsstrook rijden.
Buiten die omstandigheden mogen zij niet gebruikt worden;
2� landbouwvoertuigen:
de oranje-gele knipperlichten van deze voertuigen moeten gebruikt worden:
a) tussen het vallen van de avond en het aanbreken van de dag;
b) in alle omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer [1 200]1 m;
c) op openbare wegen met meer dan twee rijstroken;
3� voertuigen van personen of diensten die worden opgeroepen door het openbaar ministerie, de federale of lokale politie:
de oranje-gele knipperlichten van deze voertuigen moeten gebruikt worden wanneer zij gebruik maken van de pechstrook, de spitsstrook in het geval bedoeld in artikel 9, � 4, 2� of de reddingsstrook;
4� het openings- en sluitingsvoertuig, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alleterreinwedstrijden:
```

### public-road-code-royal-decree-2024 p-d2335ea226b680b576cc72fd (cited by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
de oranje-gele knipperlichten van deze voertuigen moeten tijdens de wielerwedstrijd gebruikt worden.
� 3. De oranje-gele knipperlichten moeten zodanig zijn geplaatst dat zij in alle richtingen zichtbaar zijn.
� 4. Zoeklichten en tijdens het werk te gebruiken projectoren mogen slechts gebruikt worden wanneer het volstrekt noodzakelijk is.
Deze lichten mogen in geen geval de andere weggebruikers hinderen.
----------
(1)<KB 2026-06-30/09, art. 30, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-48848655076bbceb9d20eb16 (context by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
Art. 47.Gelijktijdig gebruik van de richtingaanwijzers.
De inrichting die toelaat al de richtingaanwijzers van een voertuig gelijktijdig te laten werken, mag slechts gebruikt worden:
1� door de voertuigen voor schoolvervoer wanneer kinderen in- of uitstappen;
2� bij het signaleren van een ongeval of een defect voertuig;
3� om de andere weggebruikers te wijzen op gevaar voor een ongeval of het naderen van een file;
4� door motorfietsers die tussen de rijstroken rijden overeenkomstig artikel 17, � 2, 6�[1 ;]1
[1 5� bij gebruik van een beweegbaar laadplatform of enig ander achteraan aan het voertuig bevestigd middel bestemd om het laden en lossen te vergemakkelijken en van beweegbare bedieningstoestellen.]1
----------
(1)<KB 2026-06-30/09, art. 31, 002; Inwerkingtreding : 16-07-2026>
```

### vehicle-technical-royal-decree-1968 p-41a26f23fe4c6fb245ed3776 (context by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
Het type D is slechts toegestaan voor voertuigen waarvan de afstand tussen de lichtdoorlatende vlakken van de richtingaanwijzers v��r en achter niet groter is dan 6 m.
2. De aanhangwagens moeten op de achterzijde van twee richtingaanwijzers zijn voorzien.
3. Aanvullende richtingaanwijzers mogen op de zijkanten van de voertuigen worden aangebracht, doch moeten voldoen aan de in punt 4 hierna gestelde eisen.
4. Alleen vaste knipperende richtingaanwijzers zijn toegestaan.
De frequentie van de knipperingen moet gelegen zijn tussen 60 en 120 periodes per minuut.
De kleur van deze lichten moet wit of oranje naar voren en rood of oranje naar achteren zijn.
Een uit twee aan dezelfde zijde geplaatste lichten bestaande richtingaanwijzer is toegelaten indien het verspringen van deze lichten van gelijke frequentie is.
De onderlinge afstand tussen de linker en de rechter richtingaanwijzer moet, zowel aan de voor- als aan de achterzijde, minstens 60 cm bedragen.
De hoogte van de richtingaanwijzers is minimaal (35 cm), en maximaal 190 cm. <KB 11-03-1977, art. 5>
De voor autobusdiensten aangewende voertuigen mogen voorzien zijn van een bijkomende richtingaanwijzer achteraan het voertuig. Dit bijkomend licht moet op een hoogte tussen 250 en 290 cm geplaatst zijn.
De richtingaanwijzers moeten waarneembaar zijn aan de voorzijde of aan de achterzijde, naargelang het geval, voor een waarnemer die zich in het verticale langsvlak door het midden van het voertuig bevindt, op een afstand van 10 m van het voertuig.
Nochtans moeten de richtingaanwijzers op de zijkant van het type B en C, slechts zichtbaar zijn voor een waarnemer die zich op 10 m achter de richtingaanwijzer en op 1 m van de zijkant van het voertuig bevindt.
Wanneer een auto een aanhangwagen of een oplegger trekt moet deze sleep uitgerust zijn met richtingaanwijzers op de zijkanten. Deze richtingaanwijzers moeten op een afstand van ten hoogste 1,80 m van de voorzijde van de auto geplaatst zijn.
(Deze bepaling is van toepassing op de auto's waarvoor de aanvraag om type-goedkeuring werd ingediend na 1 januari 1976.) <KB 11-08-1976, art. 9>
(Voor de auto's die het voorwerp hebben uitgemaakt van een type-goedkeuring v��r die datum, mogen de richtingaanwijzers tegen de zijkant ofwel op het trekkend voertuig geplaatst worden ofwel op het getrokken voertuig.) <KB 11-08-1976, art. 9>
5. De voertuigen of de voertuigcombinaties mogen voorzien zijn van een inrichting waarmede alle richtingaanwijzers van het voertuig gelijktijdig door een afzonderlijke schakelaar kunnen worden bediend. De werking van deze inrichting moet door een optisch of akoestisch signaal aan de bestuurder worden kenbaar gemaakt.
6. De v��r 15 juni 1968 in dienst gestelde voertuigen moeten, wanneer zij niet kunnen voldoen aan de voorschriften van � 2, 1�, b, 1 tot 5, uitgerust zijn met richtingaanwijzers die tot ��n van volgende types van lichten behoren :
ofwel een inrichting bestaande uit een verstelbare wijzer die ten minste 0,15 m buiten de omtrek van het voertuig op de rechter- of de linkerzijde, volgens het geval, uitsteekt wanneer hij in werking is.
Indien de verstelbare wijzer een vaste stand aanneemt wanneer hij in werking is, moet hij een permanent of een knipperlicht vertonen.
Indien de verstelbare wijzer op en neer beweegt wanneer hij in werking is, moet hij een permanent licht vertonen.
```

### vehicle-technical-royal-decree-1968 p-4ae2b15c048342e2c4cb7008 (cited by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
ofwel een inrichting met vaste stand en knipperlicht, op de rechter- en linkerzijwand van het voertuig aangebracht;
ofwel een inrichting met vaste stand en knipperlicht, op de rechter- en linkerzijde van het voor- en achtereind van het voertuig aangebracht.
Die lichten mogen met de standlichten en achterlichten of de stoplichten ingebouwd worden.
De kleur van het door de richtingaanwijzers uitgestraalde licht is :
naar voren wit of oranje;
naar achter rood of oranje.
Die richtingaanwijzers moeten zodanig op het voertuig aangebracht zijn dat de door die lichten gegeven aanduidingen zowel 's nachts als overdag en zowel v��r als achter het voertuig zichtbaar zijn voor een waarnemer die zich bevindt in het vlak dat evenwijdig is met het overlangs vlak van symmetrie en het voertuig terzijde aan de kant der richtingaanwijzers begrenst. De richtingaanwijzers moeten 's nachts, bij helder weer, van op ten minste 150 m afstand, en overdag, bij zonnig weer, van op ten minste 20 meter afstand zichtbaar zijn.
Het hoogste punt van die richtingaanwijzer mag zich op niet meer dan 1,90 m boven de grond bevinden als het voertuig ledig is.
[3 7. Er mogen twee facultatieve richtingaanwijzers achteraan worden ge�nstalleerd op alle voertuigen van de categorie�n M2, M3, N2, N3, O2, O3 en O4.
Indien facultatieve richtingaanwijzers worden ge�nstalleerd, moeten deze worden geplaatst op een hoogte die verenigbaar is met de toepasselijke voorschriften met betrekking tot de breedte, de symmetrie van de lichten, en op een verticale afstand die zo groot is als de vorm van de carrosserie mogelijk maakt, maar niet minder dan 600 mm boven de verplichte lichten.
In de breedterichting moet de afstand tussen de binnenranden van de zichtbare vlakken in de richting van de referentieas ten minste 600 mm bedragen. Deze afstand mag tot 400 mm worden teruggebracht wanneer de grootste breedte van het voertuig minder dan 1 300 mm bedraagt.]3
c) Bijzondere lichten.
1. De voertuigen voor traag vervoer en het materieel van speciale constructie mogen tijdens het werk te gebruiken projectoren voeren, voor zover de bediening ervan onafhankelijk is van die van de andere lichten.
2. De voertuigen die aangewend worden voor een taxidienst moeten voorzien zijn van een lichtinstallatie op het dak, gekoppeld aan de taximeter.
De eisen waaraan die installaties moeten voldoen worden door de Minister van Verkeerswezen bepaald.
3. De voertuigen van een openbare of een bijzondere autobusdienst mogen een verlichtingsinrichting van witte of gele kleur voeren om de aanduidingen betreffende de gevolgde weg of de bestemming te geven.
4. [13 De voertuigen van de politiediensten, de niet gebanaliseerde voertuigen van de dienst wegcontrole van het Bestuur van de Verkeersreglementering en van de Infrastructuur te Land, de niet gebanaliseerde voertuigen van de Administratie der Douane en Accijnzen aangeduid door de Minister van Financi�n, de niet gebanaliseerde voertuigen van de militaire politie en van de diensten voor het ophalen en vernietigen van explosieven aangeduid door de Minister van Landsverdediging, de voertuigen van de Federale Overheidsdienst van Justitie bestemd voor het vervoer van gedetineerden en voor het Openbaar Ministerie, het dienstvoertuig van de provinciegouverneurs, de herkenbare voertuigen van de inspectiediensten van de gewesten en van de maatschappijen voor openbaar vervoer belast met wegcontrole, de ziekenauto's, de voertuigen voor dringende medische interventie van de dienst 112, de brandweervoertuigen, de voertuigen van de Civiele Bescherming, de voertuigen voor hulpverlening van de Nationale Maatschappij der Belgische Spoorwegen, de voertuigen voor hulpverlening van Infrabel, de voertuigen voor hulpverlening bij ernstig incident veroorzaakt door water, gas, elektriciteit of radioactieve stoffen, de niet gebanaliseerde voertuigen van de noodplanningsco�rdinators, mogen vooraan of op het dak ��n of meer blauwe knipperlichten voeren.]13
Bij wijze van uitzondering kan de [11 Minister bevoegd voor het wegverkeer of zijn gemachtigde]11 de toelating verlenen om andere voertuigen, bestemd voor een openbare dienst, vooraan of op het dak uit te rusten met ��n of meerdere blauwe knipperlichten.) <KB 1995-04-10/15, art. 2, A, 016; Inwerkingtreding : 01-07-1995>
(5. De takelauto's en de voertuigen waarvan de breedte meer dan 3 m bedraagt moeten ��n of twee oranje-gele knipperlichten voeren die zodanig geplaatst zijn dat zij in alle richtingen zichtbaar zijn.
De voertuigen die speciaal bestemd zijn voor wegenhulp, de voertuigen die gebruikt worden voor de aanleg, het onderhoud, het toezicht of de controle van het wegennet en van de inrichtingen op, boven of onder de wegen, de voertuigen gebruikt voor het opruimen van vuilnis, de trage voertuigen voor landbouwgebruik, de voertuigen gebruikt voor uitzonderlijk vervoer evenals de begeleidende voertuigen ervan [10 , het openings- en sluitingsvoertuig van de wielerwedstrijden zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alle-terreinwedstrijden]10 en de door de Minister van Landsverdediging aangeduide voertuigen van de Krijgsmacht mogen ��n of twee oranje-gele knipperlichten voeren die zo geplaatst zijn dat zij in alle richtingen zichtbaar zijn.
```

### vehicle-technical-royal-decree-1968 p-f728424dcb8210f9a132d901 (cited by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
Bij uitzondering kan de [12 Minister bevoegd voor het wegverkeer of zijn gemachtigde]12 andere voertuigen toelaten ��n of twee oranje-gele knipperlichten te voeren.) <KB 1988-05-09/33, art. 2, 003; Inwerkingtreding : 11-07-1988>
[9 De voertuigen, andere dan deze die vermeld zijn in het eerste, tweede of derde lid van dit punt, en die overeenkomstig artikel 9.7.2� van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, op de pechstrook rijden, mogen alleen in dat geval ��n of twee oranjegele knipperlichten voeren die zo geplaatst zijn dat zij in alle richtingen zichtbaar zijn.]9
(6. De voertuigen van de wegenhulp en die van de autorijscholen mogen op het dak een verlicht paneel voeren. Dit paneel mag geen enkel vlak of opschrift vertonen bestaande uit reflecterend of fluorescerend materiaal.) <KB 11-08-1976, art. 9>
(7. De lijkwagens mogen op de vier hoeken van de wagen een witlicht voeren.) <KB 11-08-1976, art. 9>
8. De Minister van Verkeerswezen kan, onder de door hem gestelde voorwaarden, het aanbrengen van bepaalde lichten op voertuigen, aangewend voor publicitaire doeleinden, toelaten.
9. [6 ...]6
2� Lichtsterkte.
a)
1. Bij de goedkeuring van het voertuig, dienen de lichten, hun montage en hun voedingssysteem zodanig te zijn dat zij, in de richting evenwijdig met de lengteas van het voertuig, en onder de in punt b) bepaalde metingsvoorwaarden, de minimum en maximum lichtsterkte uitgedrukt in candela, de in onderstaande tabel vermelde waarden eerbiedigen :
Minimum Maximum
--- ---
Voor de lichten met een niveau :
standlichten 3 60
achterlichten 1,5 12
stoplichten 20 100
richtingsaanwijzers
vooraan 88 700
richtingsaanwijzers
achteraan 25 200
achteruitrijlichten 40 600
```

### vehicle-technical-royal-decree-1968 p-28c726b1879e930efa0556f5 (context by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
[achtermistlichten
alleen of per paar 75 300
uitsluitend per paar 65 300]
<KB 11-08-1976, art. 9>
Voor de lichten met twee niveaus :
`s nachts :
stoplichten 15 80
richtingsaanwijzers
achteraan 20 120
overdag :
stoplichten 65 520
richtingsaanwijzers
achteraan 88 700
[1 dagrijlichten 400 1200]1
2. Voor de in dienst zijnde voertuigen mogen de gemeten lichtsterkten niet lager zijn dan 50 pct. van de minima, noch hoger dan de maxima die opgegeven zijn in de tabel onder punt 1.
Deze voorschriften zijn niet van toepassing voor voertuigen die sedert lange tijd stilstaan.
b) De metingen gebeuren met stilstaande motor en met een elektromotorische kracht aan de polen die gestabiliseerd is. De stabilisatie wordt geacht bereikt te zijn wanneer de grootlichten ongeveer twintig seconden gebrand hebben na het afzetten van de motor.
Tijdens de meting van de lichtsterkte van de lichten, mag slechts het licht dat getest wordt, branden. Wanneer ingevolge de voorschriften voor de montage, andere lichten simultaan gaan branden, moet hun aantal beperkt worden tot het minimum, mogelijk door de bedieningsknoppen. Alle electrische apparaten andere dan de lichten zijn buiten dienst.
Bij de richtingaanwijzers wordt de piekwaarde in acht genomen als waarde, d.w.z. de maximum waarde die tijdens elke werkingscyclus wordt bereikt.
c) De in de tabel onder a), 1, vermelde maximumwaarden voor de richtingaanwijzers, gelden niet voor de laterale herhalers.
```

### road-code-1975 p-76921fa150d6ff9b677e8c76 (context by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
Art. 31. GEBRUIK VAN DE LICHTEN BIJ HET STILSTAAN OF PARKEREN.
31.1. Tussen het vallen van de avond en het aanbreken van de dag en in alle omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 meter, moet de aanwezigheid op de openbare weg van de hierna vermelde voertuigen, weggebruikers en dieren, op de volgende wijze gesignaleerd worden :
31.1.1. Motorvoertuigen, met uitzondering van de tweewielige bromfietsen, volgens de voorgeschreven uitrusting :
vooraan, door een of twee witte of gele standlichten;
achteraan, door een of twee rode lichten.
Evenwel : 1� bij mistig weer, sneeuwval of felle regen, mogen de dimlichten of voormistlichten gebruikt worden;
(2� bij mistig weer, sneeuwval of felle regen mogen ook de achtermistlichten gebruikt worden.) <KB 11-05-1982, art. 3>
3� binnen de bebouwde kommen mogen de standlichten en de rode achterlichten vervangen worden door een parkeerlicht, wanneer het voertuig evenwijdig met de aslijn van de rijbaan geplaatst is en er geen aanhangwagen aan gekoppeld is.
Alleen het parkeerlicht dat zich aan de kant van de aslijn van de rijbaan bevindt, mag gebruikt worden.
31.1.2. Voertuigen, weggebruikers en dieren, vermeld in artikel 30.3., met uitzondering van de rijwielen :
door dezelfde lichten als voorgeschreven wanneer zij de openbare weg volgen;
wanneer die lichten, om technische redenen, niet kunnen gebruikt worden :
vooraan, door een wit of geel licht;
achteraan, door een rood licht.
Die lichten worden aan de kant van de aslijn van de rijbaan aangebracht.
Onder de in 31.1.1.3� bepaalde voorwaarden mogen de niet aangekoppelde aanhangwagens eveneens gesignaleerd worden door een parkeerlicht.
31.2. Het gebruik van de in artikel 31.1. voorgeschreven lichten is alleen verplicht wanneer de openbare verlichting niet toelaat het voertuig van op ongeveer 100 meter duidelijk te zien.
```

### road-code-1975 p-e203cc77dc0cc85c61220747 (cited by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
Art. 32.GEBRUIK VAN SPECIALE LICHTEN.
32.1. Zoeklichten en tijdens het werk te gebruiken projectoren, mogen slechts branden wanneer het volstrekt noodzakelijk is.
Deze lichten, evenals de achteruitrijlichten, mogen in geen geval de andere bestuurders hinderen.
32.2. De oranjegele knipperlichten mogen slechts gebruikt worden gedurende de tijd dat de voertuigen werkelijk gebruikt worden voor de taken om dewelke zij hiermede mogen uitgerust zijn, overeenkomstig het technisch reglement van de auto's, of wanneer hun aanwezigheid op de openbare weg een hinder of gevaar voor het verkeer vormt.
De oranjegele knipperlichten van de takelwagens moeten op de plaats van het depanneren en gedurende het wegslepen gebruikt worden.
Buiten die omstandigheden mogen zij niet branden.
(De bestuurders van landbouwtractoren moeten ��n of twee oranjegele knipperlichten gebruiken die zodanig zijn geplaatst dat zij in alle richtingen zichtbaar zijn, tussen het vallen van de avond en het aanbreken van de dag en in alle omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 meter en, bestendig op openbare wegen met meer dan twee rijstroken.) <KB 1991-09-18/32, art. 14, 006; Inwerkingtreding : 01-01-1992>
[2 De oranje-gele knipperlichten van het openings- en sluitingsvoertuig, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alle-terreinwedstrijden, moeten tijdens de wielerwedstrijd gebruikt worden.]2
[1 32.3. In afwijking van artikel 32.2 moeten de takelvoertuigen en de voertuigen van de door het openbaar ministerie of door de federale of lokale politie opgeroepen personen of diensten, wanneer zij op de pechstrook rijden om zich naar de plaats van een incident op of langs de autosnelweg of autoweg te begeven, [3 of die op de reddingsstrook rijden,]3 ��n of twee oranjegele knipperlichten gebruiken.]1
----------
(1)<KB 2014-01-29/13, art. 11, 062; Inwerkingtreding : 01-03-2014>
(2)<KB 2019-09-16/02, art. 2, 084; Inwerkingtreding : 01-01-2020>
(3)<KB 2023-03-12/01, art. 9, 102; Inwerkingtreding : 01-04-2023>
```

### road-code-1975 p-5090a281831716f6e5039a0b (context by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
Art. 32bis. <KB 23-06-1978, art. 6> GELIJKTIJDIG GEBRUIK VAN AL DE RICHTINGSAANWIJZERS.
De inrichting die toelaat al de richtingsaanwijzers van een voertuig gelijktijdig te laten werken, mag slechts gebruikt worden in de gevallen voorzien in (artikelen 39bis.2. en 51) of om de andere weggebruikers te wijzen op een dreigend gevaar voor ongeval. <KB 1991-09-18/32, art. 15, 006; Inwerkingtreding : 01-09-1992>
```

### public-road-code-royal-decree-2024 p-fed31dc324732b7f374974d5 (context by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
Art. 45 - Gebruik van de lichten bij het stilstaan en parkeren.
Dit artikel (oude artikel 31) wordt ook helemaal geherstructureerd.
� 1. Algemene regel voor de motorvoertuigen.
De oude regel voorzag in een afstand van ongeveer 200 meter. Deze afstand wordt teruggebracht naar 100 meter. Dit met het oog op uniformiteit met de regels die vervat waren in de oude artikelen 31.2 en 51.1, vijfde lid (die laatste wordt opgenomen in � 3).
� 2. Het oude artikel 51.1 met betrekking tot het signaleren van voertuigen waarvan de verlichting defect is, wordt hier opgenomen.
� 3. Voor de andere voertuigen en weggebruikers blijft de regel dat ze dezelfde lichten moeten gebruiken als deze die voorgeschreven zijn wanneer zij de openbare weg volgen.
� 4. De voor- en achtermistlichten.
In de Franse tekst worden de woorden "ou de forte pluie" vervangen door de woorden "fortes pr�cipitations".
� 5. Er wordt expliciet voorzien dat binnen de bebouwde kom het gebruik van de lichten bij het parkeren niet verplicht is. Bij het stilstaan blijft de verplichting gelden omdat dit de zichtbaarheid (en dus de veiligheid) ten goede komt bij activiteiten als het laden en lossen van goederen of het in- en uitstappen van personen.
```

### public-road-code-royal-decree-2024 p-71ec8dbdae590bf47463643b (cited by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
Art. 46 - Gebruik van de oranjegele knipperlichten en zoeklichten.
Dit artikel neemt het oude artikel 32 over, dat geherstructureerd is.
Om veiligheidsredenen wordt de afstand van 200 meter teruggebracht tot 100 meter.
Er wordt nu gepreciseerd dat de oranje-gele knipperlichten van de takelwagens ook moeten gebruikt worden:
- wanneer ze gebruik maken van de pechstrook of de spitsstrook, om zich bij sterk vertraagd of stilstaand verkeer, naar de plaats van een incident langs of op de autosnelweg of autoweg te begeven;
- op de reddingstrook.
```

### public-road-code-royal-decree-2024 p-8a359b709e6006646a5f8f43 (context by lk-274f12b5-3836-4dc7-8246-30740dd9974b)

```text
Art. 47 - Gelijktijdig gebruik van de richtingaanwijzers.
Dit artikel neemt het oude artikel 32bis over. In plaats van te verwijzen naar de gevallen waarin alle richtingaanwijzers mogen worden gebruikt (vroeger werd enkel verwezen naar de artikelnummers), wordt nu in dit artikel zelf een opsomming gegeven van die gevallen: schoolvervoer, ongeval, defect, gevaar voor een ongeval en in het bijzonder bij het naderen van een file (dit laatste met het oog op het vermijden van kop-staartaanrijdingen), filteren motorfietsers. Er wordt gesproken van "een gevaar voor een ongeval" en niet langer van een "dreigend gevaar voor ongeval".
De grote nieuwigheid is echter de toelating die wordt gegeven aan motorfietsers om gelijktijdig de richtingaanwijzers te gebruiken wanneer ze tussen de rijen rijden, overeenkomstig artikel 17, � 2, 6�. Immers, dit zorgt er voor dat ze hun zichtbaarheid kunnen verhogen en wordt in de praktijk door de meeste motorrijders reeds toegepast.
```

### sibelga-gas-technical-regulation-proposal-2024 p-438741b538906f0f069d3c60 (cited by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
§2. Le propriétaire du lieu de consommation est présumé être l’utilisateur du réseau de distribution
visé au paragraphe 1er. Le propriétaire du site de consommation peut toutefois communiquer au
gestionnaire du réseau de distribution une identification suffisamment certaine de l’utilisateur du
réseau de distribution, sur la base d‘éléments probants qui permettent de considérer que cet utilisateur
du réseau de distribution a consommé de gaz sans base contractuelle, légale ou règlementaire (soit un
bail dûment enregistré, des données d’identification suffisantes pour une recherche par huissier telles
que le nom, prénom et date de naissance, etc.).
```

### sibelga-gas-technical-regulation-proposal-2024 p-5652ca3cf6e59154c5fc4da5 (cited by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
§3. Lorsque le gestionnaire du réseau de distribution constate que du gaz a été consommé sans base
contractuelle, en dehors d’une obligation légale ou réglementaire, sur un point pour lequel un constat
de compteur fermé et/ou déconnecté date de moins de 13 mois, le gestionnaire du réseau de
distribution envoie à l’ utilisateur du réseau de distribution de l’adresse du point d’accès et au
propriétaire du site de consommation un courrier ou un courriel les informant de l’absence de contrat
et les invitant à régulariser la situation.
5 / 13
Un constat de compteur fermé et/ou déconnecté au sens du présent article résulte soit d’un compteur
fermé et/ou déconnecté par un technicien du gestionnaire du réseau de distribution, soit de relevés
d’index inchangés par rapport au relevé de fermeture.
Le courrier visé à l’alinéa 1er reprend l’index du dernier relevé probant ou de fin du précédent contrat.
Dans ce courrier, le gestionnaire du réseau de distribution invite les destinataires à régulariser la
situation via la prise d’un contrat avec un détenteur d’accès. Lorsque la personne qui se régularise est
le bénéficiaire de la consommation hors contrat, il lui est proposé de se régulariser via la prise d’un
contrat dans le passé sur la base des index du dernier relevé probant ou de la fin du précédent contrat.
Lorsque la personne qui doit se régulariser n’est pas la personne bénéficiaire de toute la consommation
hors contrat, elle contacte le gestionnaire du réseau de distribution et prend un contrat avec un
détenteur d’accès à la date et à l’index de son entrée dans les lieux.
```

### sibelga-gas-technical-regulation-proposal-2024 p-6abab2198ea9df84f9dd32b2 (cited by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
§4. Si l’utilisateur du réseau de distribution se régularise dans les six semaines du courrier visé au
paragraphe 3 via son détenteur d’accès en indiquant l’index communiqué par le gestionnaire de réseau
de distribution, le gestionnaire du réseau de distribution clôture le dossier, sans frais.
Si un détenteur d’accès refuse une prise de contrat rétroactive mais que l’utilisateur du réseau de
distribution s’est régularisé en prenant un contrat avec une date d’effet immédiate et maintient sa
volonté de se régulariser pour le passé en prenant contact avec le gestionnaire du réseau de
distribution, le gestionnaire du réseau de distribution facture à l’utilisateur du réseau de distribution la
consommation sur la base des index, sans frais, au tarif défini conformément au paragraphe 9, 3°. Ce
tarif n’est pas applicable lorsque l’utilisateur du réseau de distribution concerné a déjà été identifié par
le gestionnaire du réseau de distribution pour une consommation sans contrat. Dans ce dernier cas, il
sera facturé sur base du tarif défini au paragraphe 9, 2°.
Si l’utilisateur du réseau de distribution, en prenant un contrat de fourniture, lors de son entrée sur un
point, met en lumière une consommation hors contrat qui ne lui est pas imputable, cette
consommation sera facturée au bénéficiaire que le gestionnaire de réseau de distribution pourra
identifier conformément au paragraphe 2, sur base des tarifs définis au paragraphe 9.
```

### sibelga-gas-technical-regulation-proposal-2024 p-22c8b67c01252c5deba4d0d5 (cited by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
Art. 9quinquies. §1er. Le présent article s’applique pour le gaz consommée sans base contractuelle sans
qu’il n’y ait eu atteinte à l’équipement de comptage, en dehors d’une obligation légale ou
réglementaire.
Le gestionnaire du réseau de distribution facture et récupère auprès de l’utilisateur du réseau de
distribution :
1° les coûts du gaz consommé sans base contractuelle, en dehors d’une obligation légale ou
réglementaire au tarif visé au paragraphe 9,
2° les frais techniques liés à l’accomplissement de cette tâche, et
3° les frais administratifs liés à l’accomplissement de cette tâche.
```

### sibelga-gas-technical-regulation-proposal-2024 p-558b9f08aa1cd68f2748748e (cited by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
§5. Une visite est planifiée lorsque le constat de compteur fermé et/ou déconnecté sur le point d'accès
concerné date de plus de 13 mois ou dans les cas où l'utilisateur du réseau de distribution ne se
régularise pas endéans les six semaines de l'envoi du courrier visé au §3. Dans ce dernier cas, un courrier
est adressé au propriétaire pour l’aviser de la situation, de ses conséquences et de la visite planifiée.
Dans le cadre de cette visite, le gestionnaire du réseau de distribution dépose un courrier de demande
de régularisation dans l’entrée donnant accès aux lieux de consommation. Si le gestionnaire du réseau
de distribution a accès à l’équipement de comptage, il ferme le robinet en amont du compteur et
dépose à proximité de l’équipement de comptage le courrier de demande de régularisation. Tant que
le robinet en amont du compteur est fermé, le gestionnaire du réseau de distribution veille à ne pas
quitter immédiatement les lieux afin de donner des informations utiles à quiconque qui se
manifesterait. Tant que la situation contractuelle n’est pas régularisée, le gestionnaire du réseau de
distribution planifie autant de visites que nécessaire. Le gestionnaire du réseau de distribution prend
les actions nécessaires pour mettre fin à la consommation hors contrat.
```

### sibelga-gas-technical-regulation-proposal-2024 p-8a5ff0bd49a7228d0d75608e (context by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
§6. En toute hypothèse et lors de chaque passage, le gestionnaire du réseau de distribution informe
l’utilisateur du réseau de distribution qu’à défaut de se régulariser, l’accès au réseau sera suspendu et
la consommation sera facturée à un tarif supérieur au tarif d’un détenteur d’accès, sans préjudice des
coûts (frais administratifs ou techniques) pouvant être facturés en fonction des interventions du
gestionnaire du réseau de distribution.
```

### sibelga-gas-technical-regulation-proposal-2024 p-3ae2b7a194f3de50193364e9 (context by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
§7. Les coûts sont définis comme suit :
1° Les coûts du gaz consommé sans base contractuelle comme définis au §1er.
2° Les frais techniques visés comprennent, sur la base des tarifs applicables, un montant fixe avec
une ou plusieurs visites sur le terrain.
6 / 13
3° Les frais administratifs comprennent, sur la base des tarifs applicables, un montant fixe sans
visite terrain.
Ces coûts s’appliquent lorsque le constat de compteur fermé sur le point d’accès date de plus de treize
mois ou dans le cas où l’utilisateur du réseau de distribution ne se régularise pas endéans les six
semaines de l’envoi du courrier visé au paragraphe 3.
```

### sibelga-gas-technical-regulation-proposal-2024 p-56c7f9679f58f883dd96870a (cited by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
§8. La quantité de gaz consommée sans base contractuelle, en dehors d’une obligation légale ou
réglementaire est déterminée par le compteur.
Si plusieurs bénéficiaires de consommation en dehors d’un contrat, d’une obligation légale ou
règlementaire se sont succédés, la répartition de la quantité de gaz se fait par principe, au prorata , sauf
exceptions justifiées par le gestionnaire du réseau de distribution. Le prorata sera basé sur les
différentes attributions de période de consommation et sur une consommation moyenne par
degré/jour au sens de l’article 9ter, §1er, lorsque la majorité de la consommation est sensiblement
impactée par les facteurs climatiques. Dans les autres cas de prorata, ce sera basé sur les différentes
attributions de période de consommation et ce sur une consommation moyenne par jour.
Les frais techniques et/ou administratifs sont facturés au premier bénéficiaire.
```

### sibelga-gas-technical-regulation-proposal-2024 p-3e6532f11b360ff4e0f70308 (context by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
§9. Le gestionnaire de réseau applique :
1° Le tarif par défaut ;
2° Le tarif majoré, si :
- l’accès au point d’accès est refusé et que le gestionnaire du réseau de distribution peut prouver
qu’il n’y a eu aucune volonté de donner accès au point d’accès, ou
- un utilisateur du réseau de distribution a déjà été facturé par le gestionnaire du réseau de
distribution pour du gaz consommé sans base contractuelle, en dehors d'une obligation légale ou
réglementaire, ou avec une base contractuelle mais sans mesure correcte de la consommation
3° le tarif minoré.
```

### sibelga-gas-technical-regulation-proposal-2024 p-cd9c6484aa7c62b10cb3e427 (context by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
article 9quinquies rédigé comme suit :
```

### sibelga-gas-technical-regulation-proposal-2024 p-691176d9f246f90dd4d0755d (context by lk-8fdb868c-c648-4a0d-87b4-46f71f66e17b)

```text
§3. Le constat et la facturation seront effectués conformément aux articles 9 et suivants.
```

### sibelga-gas-technical-regulation-proposal-2024 p-01c84f9b1322ad4c1dbe5f29 (cited by lk-8fdb868c-c648-4a0d-87b4-46f71f66e17b)

```text
Article 8. Il est inséré, après l’article 22 du même règlement technique, un article 22bis, rédigé comme suit :
« Sauf circonstance exceptionnelle dûment justifiée par le gestionnaire du réseau de distribution, tout
report d’une prestation planifiée du fait du gestionnaire du réseau de distribution fait l’objet d’une
replanification dans le premier jour ouvrable qui suit.
Sauf circonstance exceptionnelle dûment justifiée par le gestionnaire du réseau de distribution,
l’utilisateur du réseau de distribution peut demander, sur la base des dispositions pertinentes du Code
civil, une indemnisation pour le report visé à l’alinéa 1er, si le gestionnaire du réseau de distribution n’a
pas averti l’utilisateur du réseau de distribution dans le jour ouvrable qui précède la prestation et que
ce report n’est attribuable qu’au gestionnaire du réseau de distribution.
Lors de la replanification visée à l’alinéa 1er, le gestionnaire du réseau de distribution donne priorité à
l’utilisateur du réseau de distribution concerné et l’informe, le cas échéant, de sa possibilité visée à
l’alinéa 2. »
```

### sibelga-gas-technical-regulation-proposal-2024 p-8f8c43acf5bf807d6605d5c1 (context by lk-8fdb868c-c648-4a0d-87b4-46f71f66e17b)

```text
Article 9. A l’article 135 du même règlement technique, à l’alinéa 3, les mots « article 9 » est remplacé par les
mots « article 9quinquies ».
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-c870f64c1ded152367b31dc9 (cited by lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, lk-b0d7f514-2981-41c8-9832-94dcf045b6e5)

```text
végétale(s) sur une construction ou une
installation existante.
Le placement ou le remplacement de matériaux
de parements d'élévation et de couvertures de
3 toiture par des matériaux de parements qui ne x x
remplissent pas les conditions visées aux points
1 et 2.
4 La pose de volets x x
La pose d’un grillage ou d’un garde-corps non
5 x x
visible depuis le domaine public
La pose d’une peinture ou d’un enduit sur une
construction existante ou le sablage ou le
6 x x
rejointoyage d’une construction existante qui
modifie son aspect architectural.
Le placement ou le remplacement de portes ou
de châssis, en élévation ou en toiture, par des
7 x x
portes ou des châssis visant à atteindre les
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-91b4a0bc1bed49261ff0ed39 (cited by lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, lk-b0d7f514-2981-41c8-9832-94dcf045b6e5)

```text
normes énergétiques en vigueur.
L'obturation, l'ouverture ou la modification de
baies situées dans le plan des versants de la
toiture, sur maximum un niveau et totalisant au
maximum un quart de la longueur de l'élévation
8 x x
correspondante, pour autant que l’obturation
ou la modification soit effectuée dans les mêmes
matériaux que ceux de la toiture.
65
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-be9947e85f7975f67386e3c6 (cited by lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5)

```text
Actes / travaux /
Descriptions/caractéristiques
installations
L’obturation, l’ouverture ou la modification de
baies situées dans le plan d’une toiture
plateforme pour autant que l’obturation soit
effectuée dans les mêmes matériaux que ceux
de la toiture et que l’ouverture ou la
modification ne soit pas visible depuis la voirie.
L'obturation, l'ouverture ou la modification de
portes ou de baies dans les élévations totalisant
au maximum un quart de la longueur de
l'élévation correspondante pour autant que,
cumulativement :
a) l'obturation, l'ouverture ou la
modification n’est pas effectuée dans une
élévation située à l’alignement ou dont le
plan est orienté vers la voirie de desserte
9 x x
du bâtiment principal concerné ;
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-fc157d6d13819177d3ef8f2d (cited by lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5)

```text
b) l'obturation ou la modification est
effectuée avec les mêmes matériaux de
parement que ceux de l'élévation ;
c) chaque ouverture ou modification
s'étend sur maximum un niveau ;
d) lorsque le bien est soumis à un guide
régional ou communal d’urbanisme, les
actes et travaux sont conformes au guide.
L'obturation, l'ouverture ou la modification de
portes ou de baies totalisant au maximum un
10 quart de la longueur de l'élévation x x
correspondante qui ne remplissent pas les
conditions visées aux points 7, 8 et 9.
Le placement ou le remplacement de cheminées
ou de conduits de cheminée, de gouttières ou de
tuyaux de descentes d'eau de pluie, de systèmes
d’évacuation pour des installations telles que
hotte, chaudière, pour autant que, lorsque le
11 bien est soumis aux dispositions du guide x x
régional d’urbanisme relatives aux zones
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-9f00fc74e5de31cc985321be (cited by lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5)

```text
protégées de certaines communes en matière
d’urbanisme ou relatives aux bâtisses en site
rural, les actes et travaux soient conformes au
guide.
Le placement ou le remplacement des éléments
12 visés au point 11 qui ne remplissent pas les x x
conditions.
66
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-476a163eb66cd3573d4934f2 (cited by lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5)

```text
installations
La démolition ou l’enlèvement des éléments
visés aux points 11 et 12 pour autant que les
13 x x
déchets provenant de la démolition ou de
l’enlèvement soient évacués.
B Transformation Le remplacement de la structure portante
d’une d’une toiture sans modification du volume
1 x x
construction construit et pour autant que les points A1 et A8
existante soient respectés.
La transformation sans agrandissement d’une
construction existante en vue de créer une ou
plusieurs pièces non destinées à l’habitation ou
2 x x
à l’hébergement touristique, pour autant que, le
cas échéant, les actes et travaux soient repris
aux points A1, A2, A4, A5, A7, A8, A9 et A11.
La transformation sans agrandissement d’une
construction existante non visée aux points 1 et
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-53a059af109fff713db0722b (context by lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5)

```text
3 x x
2 et qui ne portent pas atteinte à la structure
portante de la construction.
La transformation avec agrandissement
conforme aux prescriptions décrétales et
réglementaires du plan de secteur ou aux
normes du guide régional d’urbanisme d’une
construction existante en vue de créer une pièce
non destinée à l’habitation ou à l’hébergement
touristique, aux conditions cumulatives
suivantes :
a) un seul volume secondaire par propriété,
c’est-à-dire qu’il n’existe pas d’autre
volume secondaire sur la propriété, et
qu’il n’existe pas plus d’une véranda sur
4 la propriété ; x x
b) l’extension est d’une emprise au sol
inférieure ou égale 40,00 m² et est :
i) soit un volume secondaire sans
étage, ni sous-sol ;
```

### sibelga-gas-technical-regulation-proposal-2024 p-e47f2ba1f3ee875b77852537 (context by lk-a95704cc-9110-4639-9405-2fc3389e4ec9)

```text
Article 2. Dans la sous-section 1.3.1., insérée par l’article 1er, l’article 9 du même règlement technique est
remplacé comme suit :
```

### sibelga-gas-technical-regulation-proposal-2024 p-7f81523b0cece1a370d9e7f3 (cited by lk-a95704cc-9110-4639-9405-2fc3389e4ec9)

```text
Art. 9. §1er. Le présent article s’applique pour le gaz consommé avec une base contractuelle mais sans
mesure correcte de la consommation suite à une atteinte à l’intégrité du raccordement et/ou de
l’équipement de comptage.
Le gestionnaire du réseau de distribution facture et récupère, auprès de l’utilisateur du réseau de
distribution :
1° les coûts du volume total de gaz consommé non mesuré correctement, déduction faite de la
quantité de gaz facturée avec une base contractuelle par le détenteur d'accès, selon le tarif
applicable et,
2° les frais techniques et administratifs liés à l’accomplissement de cette tâche.
```

### sibelga-gas-technical-regulation-proposal-2024 p-d48e4448f607aa776b7b82a2 (context by lk-a95704cc-9110-4639-9405-2fc3389e4ec9)

```text
§2. L’utilisateur du réseau de distribution visé au paragraphe 1er est l’utilisateur du réseau de
distribution lié au point d’accès dans le registre d’accès pour la période de consommation concernée.
A titre exceptionnel lorsque l’utilisateur du réseau de distribution lié au point d’accès dans le registre
d’accès pour la période de consommation concernée peut démontrer, sur la base d’éléments probants,
qu’un tiers est effectivement le bénéficiaire de la consommation non mesurée, l’utilisateur du réseau
de de distribution visé au paragraphe 1er est ce tiers bénéficiaire de la consommation non mesurée de
gaz.
Si, pour la période de consommation concernée, l’utilisateur du réseau de distribution lié au point
d’accès dans le registre d’accès ne permet pas d’identifier une personne physique ou une personne
morale, le gestionnaire du réseau de distribution identifie l’utilisateur du réseau de distribution, par
toutes voies de droit, sur la base des informations dont il peut disposer.
```

### sibelga-gas-technical-regulation-proposal-2024 p-e9afca820ff665bf7c400cd0 (cited by lk-a95704cc-9110-4639-9405-2fc3389e4ec9)

```text
§3. Lorsque le gestionnaire du réseau de distribution constate qu’il a été porté atteinte à l’intégrité du
raccordement et/ou de l’équipement de comptage de quelque manière que ce soit, le gestionnaire du
réseau de distribution dresse un constat des manipulations opérées.
Le constat visé à l’alinéa 1er est dressé par un agent spécialisé du gestionnaire du réseau de distribution.
Les agents spécialisés sont engagés sur la base de leurs compétences et de critères d’honorabilité.
Le constat visé à l’alinéa 1er reprend les éléments de manipulation observés et les opérations effectuées
sur le compteur par l’agent spécialisé. L’agent spécialisé instrumentant est valablement identifié, dans
le constat et vis-à-vis des tiers, par son numéro de matricule.
Le gestionnaire du réseau de distribution prend des photographies des manipulations observées et les
joint au constat, sauf en cas de risque pour la sécurité de ses agents dûment notifiée dans le constat.
Les photographies doivent permettre l'identification claire de l'équipement de comptage ou du
raccordement. Si le compteur est remplacé, le compteur auquel il a été porté atteinte est conservé sur
le site du gestionnaire du réseau de distribution pendant un délai de minimum trois ans à dater du
remplacement.
Les constats du gestionnaire de réseau de distribution font foi jusqu’à preuve du contraire.
```

### sibelga-gas-technical-regulation-proposal-2024 p-9caf1636d49ff6e71dc6e731 (context by lk-a95704cc-9110-4639-9405-2fc3389e4ec9)

```text
§4. Sur la base du constat du gestionnaire du réseau de distribution et de l’analyse de l’historique des
consommations, le gestionnaire du réseau de distribution opère la facturation des coûts visés au
paragraphe 1er, al. 2, 1°, par estimation de la quantité du volume total de gaz consommée non mesuré
correctement et ce, en estimant la consommation totale de l’utilisateur du réseau de distribution
conformément à l’article 9ter, à laquelle le gestionnaire du réseau de distribution soustrait la
consommation effectivement mesurée. Pour la facturation, le gestionnaire du réseau de distribution
prend en compte les spécificités du constat et l’évolution de la consommation de l’utilisateur du réseau
concerné.
```

### flemish-vlarem-ii-1995 p-77b3aa24dec34e26b88c98ba (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
ART. 5.15.0.6. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-76ad92fcc10f787fb4468e36 (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
§ 1. Onverminderd de bepalingen van hoofdstuk 4.5. zijn rustverstorende werkzaamheden verboden op werkdagen tussen 19 uur en 7 uur alsmede op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-9f53b3c59d262bad4fa48864 (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
§ 2. De nodige maatregelen dienen getroffen om de buurt niet te hinderen door geluid en trillingen veroorzaakt door:
1° het verkeer van motorvoertuigen van, naar en op de parkeerplaatsen;
2° de luchtconditioneringsapparaten, ventilatoren enz. aangewend om de parkeerruimten, garages en herstellings-werkplaatsen te verluchten of te ventileren;
3° het warmdraaien van motoren of de werking van koelinstallaties op geparkeerde motorvoertuigen; hiertoe dient inzonderheid tussen een niet in een gesloten lokaal ingerichte parkeerplaats en elke naburige woning een ruimtelijke scheiding te bestaan van tenminste 50 m; bij werking van koelinstallaties op geparkeerde voertuigen dient daarenboven tussen de parkeerplaats en de naburige woningen gelegen binnen een straal van 100 m een geluidsdempend buffer-scherm voorzien.
Andere maatregelen die gelijkwaardige waarborgen om de buurt te vrijwaren van geluid- en trillingshinder bieden, zijn eveneens toegelaten.
```

### flemish-vlarem-ii-1995 p-f7c105532d8e8a5d0e18f277 (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
ART. 5.15.0.7. (vanaf 2019-10-01)
De volgende plaatsen zijn uitgerust met een vloeistofdichte vloer:
1° de plaatsen waar voertuigwrakken worden gestald waarvan de opslag niet is ingedeeld in de rubriek 2.2.2, d);
2° de plaatsen waar geaccidenteerde voertuigen worden gestald.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de vloeistofdichte vloer aangesloten op een lekdicht afwateringssysteem dat voorzien is van een koolwaterstofafscheider en slibvangput, zodat gelekte vloeistoffen noch de bodem noch het grondwater noch het oppervlaktewater kunnen verontreinigen.
De koolwaterstofafscheider werkt en wordt onderhouden conform afdeling 4.2.3bis.
```

### flemish-vlarem-ii-1995 p-f9fa26506596a8e69f35bbed (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
§ 3. De verbodsbepalingen van § 2 gelden niet voor bestaande inrichtingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03 p-c2ca6aae462061f1a3378721 (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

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

### flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03 p-0e5178b43d95c59ff10c46f9 (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
14. | 2° | | | a) | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | | | | A
14. | 2° | | | b) | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A
14. | 3° | | | a) | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | B | M2 | B
14. | 3° | | | b) | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | B | M2 | B
15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg.
15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:
15.1. | 1° | | | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | | | | 3
15.1. | 2° | | | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | | | | 2
15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | | | | | | | 3 | | | | A
15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:
15.3. | 1° | | | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | | | | 2 | | | | A
15.3. | 2° | | | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | | | | 2 | | | | A
15.4. | niet-huishoudelijke inrichtingen voor het wassen van motorvoertuigen en hun aanhangwagens:
15.4. | 1° | | | volledig gelegen in een industriegebied | | | | 3
15.4. | 2° | | | volledig of gedeeltelijk gelegen in een ander gebied dan het industriegebied, vermeld in 1°, waarin:
15.4. | 2° | | | a) | | minder dan 10 motorvoertuigen en hun aanhangwagens per dag worden gewassen | | 3
15.4. | 2° | | | b) | | 10 en meer motorvoertuigen en hun aanhangwagens per dag worden gewassen | | 2
15.5. | ...
15.6. | Het al dan niet overdekt stallen van geaccidenteerde voertuigen of van voertuigwrakken waarvan de opslag niet is ingedeeld in de rubriek 2.2.2, d), van:
15.6. | 1° | | | maximaal 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | | | | 3 | | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03 p-68597ebd5853327cae86f819 (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
15.6. | 2° | | | meer dan 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | | | | 2 | | | | B
15.6. | | | | Opmerking: Indien meer dan 15 ton voertuigwrakken gestald worden, wordt dit ingedeeld onder rubriek 2.2.2, d).
```

### vehicle-technical-royal-decree-1968 p-7a5b60c1ce02d6c60d2255ba (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
[8 126. "gebreken": de technische defecten of andere incidenten van niet-naleving die tijdens een technische controle langs de weg worden vastgesteld;]8
[7 127. "kleine gebreken": gebreken die geen belangrijke gevolgen hebben voor de veiligheid van het voertuig of geen gevolgen voor het milieu, en andere kleine vormen van niet-naleving;]7
[7 128. "grote gebreken": gebreken die de veiligheid van het voertuig in gevaar kunnen brengen of gevolgen kunnen hebben voor het milieu, of andere weggebruikers in gevaar kunnen brengen, en andere belangrijke gevallen van niet-naleving;]7
[7 129. "gevaarlijke gebreken": gebreken die een direct en onmiddellijk gevaar vormen voor de verkeersveiligheid of gevolgen hebben voor het milieu, en die rechtvaardigen dat een lidstaat of zijn bevoegde instanties het gebruik van het voertuig op de openbare weg kan of kunnen verbieden.]7
[9 130. "intermodale vervoerverrichting":
a) gecombineerd vervoer als gedefinieerd in artikel 1 van richtlijn 92/106/EEG van de Raad (*) voor het vervoer van een of meer containers of wissellaadbakken, met een totale lengte van ten hoogste 45 voet, of
b) het vervoer van een of meer containers of wissellaadbakken, met een totale lengte van ten hoogste 45 voet, waarbij gebruik wordt gemaakt van vervoer over water, op voorwaarde dat de afstand van het begin- of het eindvervoer over de weg op het grondgebied van de Unie niet groter is dan 150 km. De bovenvermelde afstand van 150 km mag worden overschreden om de dichtstbij gelegen, geschikte vervoersterminal voor de voorgenomen dienst te bereiken, indien het vervoer wordt verricht met:
i) voertuigen die voldoen aan artikel 32bis, 3.2.3., eerste lid, c), e), f), of
ii) voertuigen die voldoen aan artikel 32bis, eerste lid, 1 3.2.3., d) et g), indien dergelijke afstanden zijn toegelaten in de betrokken lidstaat.
Voor intermodale vervoersverrichtingen kan de dichtstbij gelegen, geschikte vervoersterminal die de dienst verleent, gelegen zijn in een andere lidstaat dan de lidstaat waarin de zending werd ingeladen of uitgeladen;]9
[9 "Emissievrij voertuig": een emissievrij zwaar voertuig, zoals gedefinieerd in artikel 3, punt 11, van Verordening EU 2019/1242 van het Europees Parlement en de Raad."]9
� 3. Verhoudingen tussen de internationale en de nationale voertuigcategorie�n :
1. categorie M1 omvat de personenauto's, de auto's voor dubbel gebruik en de minibussen;
2. categorie M2 omvat de autobussen en autocars met een maximale massa kleiner of gelijk aan 5 000 kg;
3. categorie M3 omvat de autobussen en autocars met een maximale massa boven 5 000 kg;
4. categorie N1 omvat de auto's voor dubbel gebruik ingericht voor het vervoer van goederen, de trekkers en de lichte vrachtauto's met een maximale massa kleiner of gelijk aan 3 500 kg;
5. categorie N2 omvat de vrachtwagens en de trekkers met een maximale massa boven 3 500 kg maar kleiner of gelijk aan 12 000 kg;
6. categorie N3 omvat de vrachtwagens en de trekkers met een maximale massa boven 12 000 kg;
7. categorie 01 omvat de aanhangers met een maximale massa beneden of gelijk aan 750 kg;
8. categorie 02 omvat de aanhangwagens en opleggers met een maximale massa boven 750 kg maar kleiner of gelijk aan 3 500 kg;
```

### vehicle-technical-royal-decree-1968 p-274ab3b9bde924a8e76beabd (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
9. categorie 03 omvat de aanhangwagens en opleggers met een maximale massa boven 3 500 kg maar kleiner of gelijk aan 10 000 kg.
10. categorie 04 omvat de aanhangwagens en opleggers met een maximale massa boven 10 000 kg.
----------
(1)<KB 2009-04-14/22, art. 2, 040; Inwerkingtreding : 08-05-2009>
(2)<KB 2009-04-14/25, art. 2, 041; Inwerkingtreding : 29-04-2009 of later, volgens categorie�n>
(3)<KB 2013-06-17/03, art. 1, 055; Inwerkingtreding : 01-07-2013>
(4)<KB 2013-07-10/38, art. 1, 056; Inwerkingtreding : 01-09-2013>
(5)<KB 2013-10-18/24, art. 1, 059; Inwerkingtreding : 05-12-2013>
(6)<KB 2017-10-02/06, art. 1, 074; Inwerkingtreding : 03-11-2017>
(7)<BESL 2018-11-29/02, art. 2, 082; Inwerkingtreding : 01-12-2018>
(8)<BWG 2018-05-17/18, art. 1, 083; Inwerkingtreding : 20-05-2018>
(9)<BESL 2022-09-01/11, art. 4, 095; Inwerkingtreding : 06-10-2022>
Art. 1_VLAAMS_GEWEST.
<KB 16-11-1984, art. 1> � 1. Classificatie volgens de internationale voertuigcategorie�n :
(1. (Categorie M : Voor het vervoer van passagiers ontworpen en gebouwde motorvoertuigen met tenminste vier wielen.) <KB 2003-03-17/34, art. 1, 026; Inwerkingtreding : 01-05-2003>
(Categorie M1 : Voor het vervoer van passagiers ontworpen en gebouwde voertuigen met ten hoogste acht zitplaatsen, die van de bestuurder niet meegerekend.) <KB 2003-03-17/34, art. 1, 026; Inwerkingtreding : 01-05-2003>
Voertuigen van categorie M1 worden onderverdeeld volgens type en code van het koetswerk op volgende wijze :
[2 ...]2
AA - Sedan
ISO norm 3833 - 1977, punt 3.1.1.1, met inbegrip van voertuigen met meer dan vier zijramen.
```

### vehicle-technical-royal-decree-1968 p-0d19587eef5802e93ec92219 (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
AB - Voertuig met achterklep
Sedan (AA) met een klep aan de achterzijde van het voertuig.
AC - Stationwagen
ISO norm 333 - 1977, punt 3.1.1.4.
AD - Coup�
ISO norm 3833 - 1977, punt 3.1.1.5.
AE - Cabriolet
ISO norm 3833 - 1977, punt 3.1.1.6.
AF - Voertuig voor meerdere doeleinden
Andere motorvoertuigen dan die genoemd onder AA tot en met AC bestemd voor het vervoer van personen en hun bagage of goederen, in ��n enkele ruimte.
Evenwel, zal een voertuig van type AF niet beschouwd worden als van categorie M1, maar van categorie N en gecodificeerd als FA, indien het aan de twee volgende voorwaarden voldoet :
1. Het aantal zitplaatsen met uitzondering van die voor de bestuurder bedraagt niet meer dan zes;
Een "zitplaats" wordt als aanwezig beschouwd indien het voertuig is uitgerust met "toegankelijke" zitplaatsverankeringen;
Onder "toegankelijke zitplaatsverankeringen" worden verstaan verankeringen die kunnen worden gebruikt. Om te voorkomen dat verankeringen "toegankelijk" zijn maakt de fabrikant het gebruik ervan fysiek onmogelijk, door bijvoorbeeld de afdekplaten vast te lassen of door soortgelijke vaste bevestigingsmiddelen aan te brengen die niet met behulp van gewoonlijk beschikbaar gereedschap kunnen worden verwijderd;
2. P - (M + N x 68) > N x 68, waarin :
P = de technische toelaatbare maximummassa in beladen toestand (in kg);
M = massa in rijklare toestand (in kg);
N = aantal zitplaatsen met uitzondering van die van de bestuurder.
[2 ...]2
(Categorie M2 : Voor het vervoer van passagiers ontworpen en gebouwde voertuigen met meer dan acht zitplaatsen, die van de bestuurder niet meegerekend, en met een maximale massa van ten hoogste 5 ton.) <KB 2003-03-17/34, art. 1, 026; Inwerkingtreding : 01-05-2003>
```

### vehicle-technical-royal-decree-1968 p-dbc2cd715c75827e6747757a (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
(Categorie M3 : Voor het vervoer van passagiers ontworpen en gebouwde voertuigen met meer dan acht zitplaatsen, die van de bestuurder niet meegerekend, en met een maximale massa van meer dan 5 ton.) <KB 2003-03-17/34, art. 1, 026; Inwerkingtreding : 01-05-2003>
Afzonderlijke classificatie voor voertuigen van de categorie�n M2 en M3 :
Voertuigen van de categorie�n M2 en M3 zijn onderverdeeld in klassen volgens volgende criteria :
a) voor de voertuigen met een capaciteit van meer dan 22 passagiers, de bestuurder niet inbegrepen :
Klasse I : voertuigen gebouwd met ruimte voor staande passagiers, zodat passagiers vaak kunnen in- en uitstappen;
Klasse II: voertuigen voornamelijk gebouwd voor het vervoer van zittende passagiers en ontworpen voor het vervoer van staande passagiers in het gangpad en/of op een zone die overeenkomt met maximaal twee dubbele zitplaatsen;
Klasse III : voertuigen uitsluitend gebouwd voor het vervoer van zittende passagiers;
b) voor voertuigen met een capaciteit van maximaal 22 passagiers, de bestuurder niet meegerekend :
Klasse A : voertuigen bestemd voor het vervoer van staande passagiers; een voertuig van deze klasse heeft zitplaatsen en moet zones voor staande passagiers hebben;
Klasse B : voertuigen bestemd voor het vervoer van zittende passagiers; een voertuig van deze klasse heeft geen enkele voorziening voor staande passagiers.) <KB 2002-10-21/32, art. 1, 023; Inwerkingtreding : 30-10-2002>
[2 De voertuigen van de categorie�n M2 en M3 worden onderverdeeld volgens type en code van het koetswerk op volgende wijze :
a) Voertuigen van klasse I
CA enkeldeks
CB dubbeldeks
CC geleed en enkeldeks
CD geleed en dubbeldeks
CE enkeldeks met lage vloer
CF dubbeldeks met lage vloer
CG geleed enkeldeks met lage vloer
CH geleed dubbeldeks met lage vloer
```

### vehicle-technical-royal-decree-1968 p-96dc6b82f818c753f9caa6b2 (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
b) Voertuigen van klasse II
CI enkeldeks
CJ dubbeldeks
CK geleed enkeldeks
CL geleed dubbeldeks
CM enkeldeks met lage vloer
CN dubbeldeks met lage vloer
CO geleed enkeldeks met lage vloer
CP geleed dubbeldeks met lage vloer
c) Voertuigen van klasse III
CQ enkeldeks
CR dubbeldeks
CS geleed enkeldeks
CT geleed dubbeldeks
d) Voertuigen van klasse A
CU enkeldeks
CV enkeldeks met lage vloer
e) Voertuigen van klasse B
CW enkeldeks]2
2. [Categorie N : Voor het vervoer van goederen ontworpen en gebouwde motorvoertuigen met ten minste vier wielen.
```

### vehicle-technical-royal-decree-1968 p-da6c081d9d5c596f646cb17b (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
Categorie N1 : Voor het vervoer van goederen ontworpen en gebouwde voertuigen met een maximummassa van ten hoogste 3,5 ton.
Categorie N2 : Voor het vervoer van goederen ontworpen en gebouwde voertuigen met een maximummassa van meer dan 3,5 ton, doch niet meer dan 12 ton.
Categorie N3 : Voor het vervoer van goederen ontworpen en gebouwde voertuigen met een maximummassa van meer dan 12 ton.]2
[2 De voertuigen van de categorie N worden onderverdeeld volgens type en code van het koetswerk op volgende wijze :
BA Vrachtwagen
BB Bestelwagen
BC Opleggertrekkend voertuig
BD Aanhangwagentrekkend voertuig (aanhangwagentrekker)
Een als BB geclassificeerd voertuig met een technisch toelaatbare maximummassa van niet meer dan 3500 kg wordt echter niet als een voertuig van de categorie N beschouwd indien :
1. het meer dan zes zitplaatsen heeft, die van de bestuurder niet meegerekend,
of
2. het aan beide hierna genoemde voorwaarden voldoet :
i) het aantal zitplaatsen, die van de bestuurder niet meegerekend, bedraagt niet meer dan zes, en
ii) P - (M + N x 68) <= N x 68, waarbij :
P = technisch toelaatbare maximummassa in beladen toestand (in kg);
M = massa in rijklare toestand (in kg);
N = aantal zitplaatsen, die van de bestuurder niet meegerekend.
Een zitplaats wordt als aanwezig beschouwd indien het voertuig met "toegankelijke" zitplaatsverankeringen is uitgerust.
Een voertuig dat als BA, BB geclassificeerd is met een technisch toelaatbare maximummassa van meer dan 3500 kg en dat voor BC of BD aan ten minste ��n van de onderstaande voorwaarden voldoet, wordt echter niet als een voertuig van de categorie N beschouwd :
1) het aantal zitplaatsen, die van de bestuurder niet meegerekend, bedraagt meer dan acht, of
```

### vehicle-technical-royal-decree-1968 p-825647deb7f308a753b0a035 (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
2) P - (M + N x 68) <= N x 68 waarbij :
P = technisch toelaatbare maximummassa in beladen toestand (in kg);
M = massa in rijklare toestand (in kg);
N = aantal zitplaatsen, die van de bestuurder niet meegerekend.
Een zitplaats wordt als aanwezig beschouwd indien het voertuig met "toegankelijke" zitplaatsverankeringen is uitgerust]2
3. Categorie 0 : Aanhangwagens (met inbegrip van opleggers).
- Categorie 01 : Aanhangwagens met een maximale massa van ten hoogste 0,75 ton.
- Categorie 02 : Aanhangwagens met een maximale massa van meer dan 0,75 ton, doch niet meer dan 3,5 ton.
- Categorie 03 : Aanhangwagens met een maximale massa van meer dan 3,5 ton, doch niet meer dan 10 ton.
- Categorie 04 : Aanhangwagens met een maximale massa van meer dan 10 ton.
[2 De voertuigen van de categorie O worden op de volgende manier gecodeerd :
DA Oplegger
DB Autonome aanhangwagen
DC Middenasaanhangwagen]2
(4. Terreinvoertuigen (symbool G).
a) De voertuigen van categorie N1 met een maximale massa van ten hoogste 2 ton en de voertuigen van categorie M1 worden als terreinvoertuigen beschouwd, indien ze voorzien zijn van :
- ten minste ��n vooras en ten minste ��n achteras die ontworpen zijn om gelijktijdig te worden aangedreven, met inbegrip van voertuigen waarvan de aandrijving op ��n van de assen kan worden ontkoppeld,
- ten minste ��n differentieelblokkerings-mechanisme of ten minste ��n mechanisme waarmee een soortgelijk effect wordt bewerkstelligd, en indien met het voertuig een helling van 30 % kan worden overwonnen, berekend voor een voertuig zonder aanhangwagen.
Voorts voldoen ze aan ten minste vijf van de volgende zes eisen :
- een oploophoek hebben van ten minste 25�,
```

### vehicle-technical-royal-decree-1968 p-013d8cfaf8094f130b682198 (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
15. "eenstapstypegoedkeuring" : de procedure voor de goedkeuring van een voertuig in zijn geheel in ��n handeling;
16. "gemengde typegoedkeuring" : de stapsgewijze typegoedkeuringsprocedure waarbij in de laatste fase van de goedkeuring van het gehele voertuig een of meer systemen worden goedgekeurd zonder dat voor deze systemen een goedkeuringscertificaat moet worden afgegeven;
17. "typegoedkeuringscertificaat" : het document waarmee de goedkeuringsinstantie officieel certificeert dat aan een type voertuig, systeem, onderdeel of technische eenheid goedkeuring is verleend;
18. "individueel goedkeuringscertificaat" : het document waarmee de goedkeuringsinstantie officieel certificeert dat voor een bepaald voertuig goedkeuring is verleend;
19. "certificaat van overeenstemming" : het document in bijlage 31 dat door de fabrikant wordt afgegeven om te certificeren dat een voertuig op het ogenblik van de productie aan alle regelgevingen voldeed;
20. "keuringsbewijs" : document dat aan diegene die het voertuig aanbiedt, door het keuringsstation wordt afgeleverd en dat het resultaat van de keuring vermeldt;
21. "de inverkeerstelling van een voertuig in Belgi�" : de handeling waarbij het voertuig in het verkeer wordt gebracht onder dekking van een Belgische kentekenplaat;
22. "technische fiche" : document dat door de fabrikant of zijn gemachtigde voor de voertuigen van de categorie�n N2, N3, O3 en O4 wordt afgeleverd en dat de specifieke technische gegevens van het voertuig vermeldt;
23. "keuringsvignet" : klever die de geldigheidsduur van het keuringsbewijs voor bedrijfsvoertuigen vermeldt;
24. "voertuigtype" : alle tot een categorie behorende voertuigen die ten minste op de in bijlage 24 vermelde essenti�le punten identiek zijn. Een voertuigtype kan varianten en uitvoeringen omvatten;
25. "basisvoertuig" : elk voertuig dat in de eerste fase van een meerfasentypegoedkeuringsprocedure wordt gebruikt;
26. "incompleet voertuig" : elk voertuig dat nog minstens ��n voltooiingsfase moet ondergaan om aan de toepasselijke technische voorschriften van dit besluit te voldoen;
27. "voltooid voertuig" : elk voertuig dat na de meerfasentypegoedkeuringsprocedure te hebben doorlopen aan de toepasselijke technische voorschriften van dit besluit voldoet;
28. "compleet voertuig" : elk voertuig dat niet hoeft te worden voltooid om aan de toepasselijke technische voorschriften van dit besluit te voldoen;
29. "voertuig uit restantvoorraad" : elk voertuig dat deel uitmaakt van een voorraad en dat niet kan worden geregistreerd, verkocht of in het verkeer gebracht omdat nieuwe technische voorschriften in werking zijn getreden waarvoor het niet is goedgekeurd;
30. "systeem" : een geheel van inrichtingen die gecombineerd zijn om in een voertuig een of meer specifieke functies te vervullen, en dat aan de voorschriften van de regelgevingen moet voldoen;
31. "onderdeel" : een inrichting die aan de voorschriften van een regelgeving moet voldoen, en die bedoeld is om deel uit te maken van een voertuig en waarvoor onafhankelijk van een voertuig typegoedkeuring kan worden verleend indien de regelgeving daarin uitdrukkelijk voorziet;
32. "technische eenheid" : een inrichting die aan de voorschriften van een regelgeving moet voldoen, en die bedoeld is om deel uit te maken van een voertuig en waarvoor afzonderlijk, maar alleen met betrekking tot een of meer specifieke voertuigtypes, typegoedkeuring kan worden verleend indien de regelgeving daarin uitdrukkelijk voorziet;
33. "originele onderdelen of uitrustingsstukken" : onderdelen of uitrustingsstukken die worden geproduceerd volgens de specificaties en productienormen die de voertuigfabrikant heeft verstrekt voor de productie van onderdelen of uitrustingsstukken die bestemd zijn voor de montage van het betrokken motorvoertuig. Hieronder vallen ook onderdelen en uitrustingsstukken die in dezelfde productielijn als de betrokken onderdelen of uitrustingsstukken zijn geproduceerd. Tot het bewijs van het tegendeel wordt ervan uitgegaan dat onderdelen originele onderdelen zijn, indien de onderdelenfabrikant certificeert dat de onderdelen van gelijke kwaliteit zijn als de onderdelen die voor de montage van het betrokken motorvoertuig zijn gebruikt en dat zij volgens de specificaties en productienormen van de fabrikant van het voertuig zijn vervaardigd;
34. "fabrikant" : persoon of instantie die tegenover de goedkeuringsinstantie verantwoordelijk is voor alle aspecten van de goedkeurings- en vergunningsprocedure en die instaat voor de overeenstemming van de productie. Het is niet noodzakelijk dat deze persoon of instantie rechtstreeks betrokken is bij alle fasen van de constructie van het voertuig, het systeem, het onderdeel of de technische eenheid dat/die aan de goedkeuringsprocedure wordt onderworpen;
```

### vehicle-technical-royal-decree-1968 p-a6ade412b8c1204384053e87 (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
35. "vertegenwoordiger van de fabrikant" : elke in de Gemeenschap gevestigde natuurlijke of rechtspersoon die door de fabrikant is aangewezen om hem bij de goedkeuringsinstantie te vertegenwoordigen en namens hem op te treden bij aangelegenheden die onder dit besluit vallen. Wanneer de term "fabrikant" wordt gebruikt, wordt daaronder de fabrikant of zijn vertegenwoordiger verstaan;
36. "virtuele testmethode" : computer-simulatie, daaronder begrepen berekeningen die aantonen dat een voertuig, systeem, onderdeel of technische eenheid aan de technische voorschriften van een regelgeving voldoet. Voor testdoeleinden hoeft bij de virtuele methode geen gebruik te worden gemaakt van fysieke voertuigen, systemen, onderdelen of technische eenheden;
37. "informatiedossier" : het complete dossier met, naargelang het gewenste type goedkeuring, de informatie bedoeld in artikel 7, die door de aanvrager is verstrekt;
38. "informatiepakket" : het informatiedossier met de testrapporten en alle andere documenten die de technische dienst of de goedkeuringsinstantie tijdens de uitoefening van haar functie aan het informatiedossier heeft toegevoegd;
39. "inhoudsopgave bij het informatiepakket" : het document met de inhoudsopgave van het informatiepakket, waarvan alle bladzijden zijn genummerd of van andere tekens zijn voorzien. Dit document geeft een overzicht van de opeenvolgende stappen in het beheer van de typegoedkeuringsprocedure, met name de data van alle herzieningen en bijwerkingen;
40. "voertuig" : elk motorvoertuig of zijn aanhangwagen, volgens de onderstaande definities;
41. "motorvoertuig" : elk gemotoriseerd voertuig dat zich op eigen kracht voortbeweegt, ten minste vier wielen heeft, compleet, voltooid of incompleet is en een door de constructie bepaalde maximumsnelheid van meer dan 25 km/h kan bereiken, met uitzondering van motorvoertuigen van de categorie L bepaald in richtlijn 2002/24/EG en omgezet in het koninklijk besluit van 26 februari 2003 tot wijziging van artikel 1 van het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen;
42. "hybride motorvoertuig" : een voertuig met ten minste twee verschillende energie-omzetters en twee verschillende energieopslagsystemen (aan boord) ten behoeve van de aandrijving van het voertuig;
43. "hybride elektrisch voertuig" : een hybride voertuig dat ten behoeve van de mechanische aandrijving energie put uit beide van de volgende aan boord opgeslagen energiebronnen/krachtbronnen :
- een verbruiksbrandstof;
- een opslagvoorziening voor elektrische energie/kracht (bv. accu, condensator, vliegwiel/generator enz.);
44. "personenwagen" : elk voertuig van de categorie M1 waarvan de passagiersruimte uitsluitend is ontworpen en gebouwd voor het vervoer van personen en dat, bij gebruik voor het bezoldigde vervoer van personen, ten hoogste acht plaatsen mag bevatten, die van de bestuurder niet meegerekend;
45. "voertuig voor speciale doeleinden" : een voertuig dat bedoeld is voor het verrichten van diensten waarvoor een bijzondere carrosserie-uitvoering en/of uitrusting vereist is. Deze categorie omvat ook de voor rolstoelen toegankelijke voertuigen;
46. "voertuigen voor speciale doeleinden andere dan een kampeerwagen, gepantserd voertuig, ambulance, lijkwagen, voor rolstoelen toegankelijk voertuig" : voertuigen bedoeld voor het verrichten van diensten waarvoor een bijzondere koetswerkuitvoering en/of uitrusting is vereist. De code voor deze voertuigen is SG;
47. "wagen voor dubbel gebruik" : elk voertuig van de categorie M1 ontworpen en gebouwd voor het vervoer van personen en zaken dat, bij het gebruik voor het bezoldigde vervoer van personen, ten hoogste acht plaatsen mag bevatten, die van de bestuurder niet meegerekend;
48. "minibus" : elk voertuig van de categorie M1 ontworpen en gebouwd voor het vervoer van personen, dat bij gebruik voor het bezoldigde vervoer van personen, ten hoogste acht plaatsen mag bevatten, die van de bestuurder niet meegerekend, en dat is voorzien van een koetswerk van hetzelfde type als dat van bestelwagens of autobussen;
49. "autobus" of "autocar" : elk voertuig van de categorie M2 of M3 ontworpen en gebouwd voor het vervoer van zittende passagiers of zittende en staande passagiers;
50. "gelede autobus of autocar" : elke autobus of autocar bestaande uit twee of meer stijve delen met een scharnierende verbinding. Een verbinding tussen de passagiersruimten van de onderscheiden delen biedt de passagiers vrije doorgang; de stijve delen zijn permanent verbonden, zodat zij slechts kunnen worden gescheiden door een ingreep met behulp van faciliteiten die normaliter alleen in een werkplaats aanwezig zijn;
51. "dubbeldeksbus of - autocar" : elke autobus of autocar waarvan de passagiersruimten zich ten minste in ��n deel boven elkaar bevinden en waarvan de bovenruimte geen plaats biedt aan staande passagiers;
52. "trolleybus" : elke met een elektrische motor uitgeruste autobus die de nodige voortbewegingsenergie via een bovenleiding opneemt. Het uitrusten van een trolleybus met een hulpmotor die toelaat de opname van elektrische energie te onderbreken zonder het voortbewegen van het voertuig daarbij te moeten onderbreken, wijzigt de aard van het voertuig niet;
```

### vehicle-technical-royal-decree-1968 p-3e69f4d66255c71a3b05e1fd (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f; excerpt; retrieve the complete passage with source.passages)

```text
53. "met bezoldigd vervoer van personen gelijkgesteld gratis vervoer" : de vervoerdiensten voorzien bij artikel 2, tweede lid, 1� en 2�, van de besluitwet van 30 december 1946 betreffende het bezoldigd vervoer van personen over de weg met autobussen en met autocars, en bij artikel 1 van de wet van 26 april 1962 betreffende het gemeenschappelijk vervoer van de leerlingen van de onderwijsinrichtingen;
54. "bestelwagen" : een vrachtwagen met een in het koetswerk ge�ntegreerde cabine;
55. "vrachtwagen" : elk motorvoertuig van de categorie N1, N2 of N3 dat uitsluitend of hoofdzakelijk is ontworpen en gebouwd voor het vervoer van goederen.
Hij kan ook een aanhangwagen trekken;
56. "trekker" : elk motorvoertuig van de categorie N1, N2 of N3 dat uitsluitend of hoofdzakelijk is ontworpen of gebouwd voor het trekken van opleggers of aanhangwagens;
57. "aanhangwagentrekkend voertuig" ("aanhangwagentrekker") : elk trekkend voertuig dat uitsluitend of hoofdzakelijk is ontworpen en gebouwd voor het trekken van aanhangwagens anders dan opleggers. Een dergelijk voertuig kan zijn uitgerust met een laadplatform;
58. "opleggertrekkend voertuig" ("opleggertrekker") : elk trekkend voertuig dat uitsluitend of hoofdzakelijk is ontworpen en gebouwd voor het trekken van opleggers;
59. "landbouw- of bosbouwtrekker" : elk motorvoertuig op wielen of rupsbanden, met ten minste twee assen en een door de constructie bepaalde maximumsnelheid van niet minder dan 6 km/h, dat voornamelijk voor tractiedoeleinden is bestemd en in het bijzonder is ontworpen voor het trekken, duwen, dragen of in beweging brengen van bepaalde verwisselbare uitrustingsstukken die voor gebruik in de land- of bosbouw zijn bestemd, of voor het trekken van aanhangwagens voor de land- of bosbouw. Hij kan zijn ingericht om een lading te vervoeren voor landbouw- of bosbouwdoeleinden en/of kan met zitplaatsen voor meerijders worden uitgerust;
60. "aanhangwagen voor de land- of bosbouw" : elk voertuig dat is bestemd voor het vervoeren van ladingen en is ontworpen om door een landbouw- of bosbouwtrekker te worden getrokken. Aanhangwagens waarvan een gedeelte van de lading door het trekkende voertuig wordt gedragen, vallen onder deze categorie. Elk voertuig dat aan een trekker is gekoppeld en van een vast gemonteerd werktuig is voorzien, wordt gelijkgesteld met een aanhangwagen voor de land- of bosbouw indien de verhouding tussen de totale technisch toelaatbare massa en de lege massa van dit voertuig ten minste 3,0 bedraagt en het voertuig niet is ontworpen om materiaal te bewerken;
61. "verwisselbare getrokken landbouw- of bosbouwmachine" : elke in de landbouw of bosbouw gebruikte inrichting die is ontworpen om door een trekker te worden getrokken en die de trekker een andere of extra functie geeft. Zij kan bovendien een laadplatform omvatten dat is ontworpen en gebouwd om de voor de uitvoering van de werkzaamheden noodzakelijke gereed-schappen en hulpstukken te dragen en om het tijdens het werk geproduceerde of benodigde materiaal tijdelijk op te slaan. Elk landbouw- of bosbouwvoertuig dat bestemd is om door een trekker te worden getrokken en van een vast gemonteerd werktuig is voorzien of voor de bewerking van materiaal is ontworpen, wordt gelijkgesteld met een verwisselbare getrokken machine, indien de verhouding tussen de totale technisch toelaatbare massa en de lege massa van dit voertuig kleiner is dan 3,0;
[4 61bis. "gedragen machine voor land- of bosbouwdoeleinden" : iedere in de landbouw of bosbouw gebruikte inrichting die niet tot de categorie R of de categorie S behoort, die ontworpen is om volledig door een landbouw- of bosbouwtrekker te worden gedragen, en die deze landbouw- of bosbouwtrekker een andere of extra functie geeft. De gedragen machine voor land- of bosbouwdoeleinden kan aan de voorzijde, de achterzijde of op een tussenpunt van de landbouw- of bosbouwtrekker los worden gemonteerd. Onder "inrichting bestemd om in zijn geheel door een landbouw- of bosbouwtrekker te worden gedragen" dient te worden begrepen : een inrichting die niet beschikt over een verticale scharnieras ten opzichte van de landbouw- of bosbouwtrekker, wanneer deze trekker op de openbare weg wordt gebruikt.]4
62. "landbouwmotor" : elk landbouw-motorvoertuig voor verschillend gebruik dat slechts ��n as bezit en door middel van armen wordt bestuurd door een bestuurder die normaal te voet is; sommige landbouwmotors kunnen worden uitgerust met een aanhangwagen of een getrokken landbouwwerktuig voorzien van een zitplaats;
63. "niet voor de weg bestemde mobiele machine" : elk mobiel werktuig, vervoerbare industri�le uitrusting of voertuig met of zonder koetswerk, niet bestemd voor personen- of goederenvervoer over de weg, waarin een inwendige verbrandingsmotor is gemonteerd, met uitzondering van de motorvoertuigen van de categorie�n L en T;
64. "voertuigen speciaal ontworpen voor het vervoer van goederen bij een geregelde temperatuur" : voertuigen van de categorie�n N en O uitgerust met "ge�soleerde", "niet-mechanisch gekoelde", "mechanisch gekoelde", "cryogeen gekoelde" of "verwarmde" vervoermiddelen;
65. "speciale vervoermiddelen voor het internationale vervoer van aan bederf onderhevige levensmiddelen (ATP)" : "ge�soleerde", "niet-mechanisch gekoelde", "mechanisch gekoelde" of verwarmde vervoermiddelen die aan de bepalingen en normen van de Overeenkomst van Gen�ve van 1 september 1970 voldoen. Deze overeenkomst is omgezet door de wet van 11 juli 1979. Deze vervoermiddelen behoren tot de categorie�n N en O;
66. "voertuigen en containers op voertuigen speciaal ontworpen voor het vervoer van dieren" : vervoermiddelen ontworpen, gebouwd, onderhouden en gebruikt om ervoor te zorgen dat de dieren geen letsel oplopen of onnodig lijden en om hun veiligheid te waarborgen. Deze vervoermiddelen moeten aan de technische voorschriften van Verordening (EG) nr. 1/2005 voldoen;
67. "voertuigen bestemd voor het vervoer van gevaarlijke goederen over de weg (ADR)" : voertuigen van de cat
[... 646 more characters]
```

### vehicle-technical-royal-decree-1968 p-14ca8b0b82b6a0e62a8c8d0c (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
De controle van de massa's en de belastingen per as van motorvoertuigen van de categorie M1 en van kampeerwagens (categorie M) wordt uitgevoerd conform bijlage II, aanhangsel bij richtlijn 95/48/EG van de Commissie van 20 september 1995 houdende aanpassing aan de technische vooruitgang van richtlijn 92/21/EEG van de Raad betreffende massa's en afmetingen van motorvoertuigen van categorie M1.
114. "laadvermogen" : het verschil tussen de technisch toelaatbare maximummassa in beladen toestand en de massa in rijklare toestand, voor zover dat de maximummassa op de grond onder elk van de assen niet hoger is dan de door de fabrikant voorziene waarde en dat de door de fabrikant voorziene minimummassa op de grond onder de vooras wordt bereikt.
Het maximumlaadvermogen kan om technische (berekening van de massaverdeling, te hoog zwaartepunt) en fysieke (ladingzekering) redenen worden beperkt.
115. "massa van de additionele belasting bij voertuigen van de categorie M1" : het verschil tussen de technisch toelaatbare massa in beladen toestand en de massa in rijklare toestand verhoogd met de massa van 75 kg vermenigvuldigd met het aantal passagierszitplaatsen (inclusief klapstoeltjes).
De massa van de additionele belasting kan de massa van de optionele uitrusting omvatten bijvoorbeeld open dak, airconditioning, koppelinrichting;
Code : e-DIV : S.1 (het aantal zitplaatsen, die van de bestuurder meegerekend)
S.2 (desgevallend, het aantal staanplaatsen).
116. "datum van eerste inverkeerstelling" :het ogenblik waarop het voertuig in nieuwe staat voor de eerste maal wordt gebruikt;
117. "datum van eerste inverkeerstelling in Belgi�" :het ogenblik waarop het voertuig voor de eerste maal in Belgi� wordt gebruikt, hetzij als voertuig in nieuwe staat, hetzij als ingevoerd voertuig in gebruikte staat;
118. "datum van opnieuw in het verkeer stellen in Belgi�" :het ogenblik waarop het voertuig opnieuw in het verkeer wordt gesteld in Belgi� na verandering van titularis of op het ogenblik waarop het voertuig, dat in Belgi� slechts tijdelijk was ingeschreven, opnieuw in het verkeer wordt gesteld onder een Belgische nummerplaat.]2
[3 119� " commercieel gebruik " : elk gebruik dat bedoeld is voor of gericht is op zakelijk of persoonlijk financieel gewin;
120� " professioneel gebruik " : elk gebruik ten behoeve van de beroepsuitoefening of de bedrijfsvoering;
121� " woon-werkverkeer " : de verplaatsing van en naar de plaats van tewerkstelling;
122� " woon-schoolverkeer " : de verplaatsing van en naar een onderwijsinstelling door studerenden;]3
[7 124� gebreken: de technische defecten of andere vormen van niet-naleving die tijdens een technische controle worden vastgesteld;
125� kleine gebreken: de gebreken die geen belangrijke gevolgen hebben voor de veiligheid van het voertuig of geen gevolgen hebben voor het milieu, en andere kleine vormen van niet-naleving;
126� grote gebreken: de gebreken die de veiligheid van het voertuig in gevaar brengen of gevolgen hebben voor het milieu, of andere weggebruikers in gevaar brengen en andere belangrijke gevallen van niet-naleving;
127� gevaarlijke gebreken: de gebreken die een direct en onmiddellijk gevaar voor de verkeersveiligheid vormen of gevolgen hebben voor het milieu;]7
[9 128� algemene verordening gegevensbescherming: verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming).]9
[5 De RD methode is een methode ontwikkeld voor de evaluatie van de remdoelmatigheid bij MTM op een leeg voertuig. In de grafiek remkracht in functie van remcilinderdruk wordt voor elke as en het voertuig de minimumcriteria, die overeenkomen met de vereiste remdoelmatigheid voor dat specifiek voertuig met zijn specifieke maximale massa's en MTM, opgesteld waaraan het opgemeten voertuig minimaal dient te voldoen.]5
```

### vehicle-technical-royal-decree-1968 p-e13cf0daeea7f09742138475 (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
� 3. Verhoudingen tussen de internationale en de nationale voertuigcategorie�n :
1. categorie M1 omvat de personenauto's, de auto's voor dubbel gebruik en de minibussen;
2. categorie M2 omvat de autobussen en autocars met een maximale massa kleiner of gelijk aan 5 000 kg;
3. categorie M3 omvat de autobussen en autocars met een maximale massa boven 5 000 kg;
4. categorie N1 omvat de auto's voor dubbel gebruik ingericht voor het vervoer van goederen, de trekkers en de lichte vrachtauto's met een maximale massa kleiner of gelijk aan 3 500 kg;
5. categorie N2 omvat de vrachtwagens en de trekkers met een maximale massa boven 3 500 kg maar kleiner of gelijk aan 12 000 kg;
6. categorie N3 omvat de vrachtwagens en de trekkers met een maximale massa boven 12 000 kg;
7. categorie 01 omvat de aanhangers met een maximale massa beneden of gelijk aan 750 kg;
8. categorie 02 omvat de aanhangwagens en opleggers met een maximale massa boven 750 kg maar kleiner of gelijk aan 3 500 kg;
9. categorie 03 omvat de aanhangwagens en opleggers met een maximale massa boven 3 500 kg maar kleiner of gelijk aan 10 000 kg.
10. categorie 04 omvat de aanhangwagens en opleggers met een maximale massa boven 10 000 kg.
----------
(1)<KB 2009-04-14/22, art. 2, 040; Inwerkingtreding : 08-05-2009>
(2)<KB 2009-04-14/25, art. 2, 041; Inwerkingtreding : 29-04-2009 of later, volgens categorie�n>
(3)<KB 2013-06-17/03, art. 1, 055; Inwerkingtreding : 01-07-2013>
(4)<KB 2013-07-10/38, art. 1, 056; Inwerkingtreding : 01-09-2013>
(5)<KB 2013-10-18/24, art. 1, 059; Inwerkingtreding : 05-12-2013>
(6)<BVR 2015-07-10/11, art. 1, 067; Inwerkingtreding : 04-09-2015>
(7)<BVR 2018-04-27/14, art. 2, 081; Inwerkingtreding : 20-05-2018>
(8)<BVR 2021-07-16/30, art. 2, 089; Inwerkingtreding : 18-09-2021>
```

### vehicle-technical-royal-decree-1968 p-b0f7b856825fd57740613fc3 (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
(9)<BVR 2022-07-15/36, art. 1, 097; Inwerkingtreding : 01-11-2022>
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-96b304cae3af762884f18318 (context by lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06)

```text
l’article R.IV.4-3.
La construction de cabanes en bois ou le
3 placement de tentes, tipis, yourtes et bulles en x x
zone forestière.
L’enlèvement ou la démolition des
hébergements touristiques ou de loisirs, de
4 terrasses visés aux points 1 à 3 pour autant que x x
les déchets provenant de la démolition ou de
l’enlèvement soient évacués.
92
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-00a06159517ec6b08d0fb67b (cited by lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06)

```text
Actes / travaux /
Descriptions/caractéristiques
installations
Actes et travaux Pour autant qu'il n'y ait pas d'élargissement de
sur le domaine l'assiette des voiries, le renouvellement des
public de la fondations et du revêtement des voiries,
voirie, des voies bermes, bordures, trottoirs, îlots et places
ferrées et des 1 publiques, à l'exception des changements de x x
cours d’eau revêtements constitués de pierres naturelles et,
pour les places publiques, pour autant que les
actes et travaux n’augmentent pas la superficie
des revêtements en matériau imperméable.
La pose, le renouvellement, le déplacement ou
l'enlèvement des éléments accessoires tels que
2 les radars, parapets, les glissières et bordures de x x
sécurité, à l'exception des murs de soutènement
et des écrans anti-bruits.
L'installation, le déplacement, la transformation
ou l'extension des réseaux de fluides, d’une
pression inférieure ou égale à 20 bars pour le
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-572f29ada8a44137465a8fec (cited by lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06)

```text
gaz, d’énergie, d’une tension inférieure ou égale
à 70 KV pour l’électricité, et de
3 télécommunication insérés, ancrés, prenant x x
appui ou surplombant le domaine public en ce
W
compris les raccordements privés, les éléments
accessoires et équipements connexes tels que
bornes, armoires techniques, pylônes et
poteaux d’une hauteur maximale de 14 mètres.
L’enlèvement des réseaux de fluides, d’une
pression inférieure ou égale à 20 bars pour le
gaz, d’énergie et de télécommunication insérés,
ancrés, prenant appui ou surplombant le
domaine public en ce compris les raccordements
4 privés, les éléments accessoires et équipements x x
connexes tels que bornes, armoires techniques,
pylônes et poteaux pour autant que les terrains
soient remis en état sur une profondeur de
a) 50 centimètres en zone urbanisable ;
b) 80 centimètres en zone non urbanisable.
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-8a18cb9991ce4ba97e315fbb (context by lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06)

```text
Les aménagements provisoires de voirie d'une
5 x x
durée maximale de cinq ans.
Les travaux d'aménagement des espaces
réservés aux piétons, personnes à mobilité
6 réduite ou cyclistes, en ce compris les espaces de x x
stationnement, et visant la création ou
l'agrandissement de ces espaces, l'amélioration
93
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
```

### public-road-code-royal-decree-2024 p-58768afad98d2f34d6656904 (context by lk-ceaa1306-2b92-421c-80c1-1648740f1332)

```text
De driewielers met motor met twee wielen die op dezelfde as zijn gemonteerd en waarvan de afstand tussen de middens van de contactvlakken van deze wielen met de grond kleiner is dan 0,46 m worden gelijkgesteld met motorfietsen.
Bevestiging van een aanhangwagen aan een driewieler met motor brengt geen wijziging in de classificatie van dit voertuig.
De bestuurders van driewielers met motor, uitgezonderd deze bedoeld in het tweede lid, worden gelijkgesteld met bestuurders van auto's.
28. Vierwieler met motor: elk vierwielig motorvoertuig dat niet beantwoordt aan de bepaling van het gemotoriseerd voortbewegingstoestel of van de bromfiets, met een massa in rijklare toestand van ten hoogste 450 kg of 600 kg voor voertuigen gebruikt voor het goederenvervoer. Voor de elektrische voertuigen geldt die massa zonder de batterijen.
Bevestiging van een aanhangwagen aan een vierwieler met motor brengt geen wijziging in de classificatie van dit voertuig.
De bestuurders van vierwielers met motor worden gelijkgesteld met bestuurders van auto's.
29. Auto: elk motorvoertuig, dat niet beantwoordt aan de bepaling van het gemotoriseerd voortbewegingstoestel, van de bromfiets, van de motorfiets en van de drie- en van de vierwieler met motor.
30. Personenauto: elke auto ontworpen en gebouwd voor het vervoer van personen met ten hoogste acht plaatsen, zonder die van de bestuurder.
31. Auto voor dubbelgebruik: elke auto ontworpen en gebouwd voor het vervoer van personen en goederen met ten hoogste acht plaatsen, zonder die van de bestuurder.
32. Minibus: elke auto ontworpen en gebouwd voor het vervoer van personen met ten hoogste acht plaatsen, zonder die van de bestuurder, en die voorzien is van een koetswerk van hetzelfde type als dat van bestelwagens of autobussen.
33. Kampeerwagen: elke auto met tenminste vier wielen, ontworpen en gebouwd voor het vervoer van passagiers, waarvan de constructie een woonaccommodatie omvat die ten minste bestaat uit de volgende uitrustingen:
1� zitplaatsen en een tafel;
2� slaapaccommodatie die al of niet met behulp van de zitplaatsen kan worden gecre�erd;
3� kookgelegenheid;
4� en opbergfaciliteiten.
Deze uitrusting moet vast zijn bevestigd; de tafel mag echter zodanig zijn ontworpen dat zij gemakkelijk opklapbaar is.
34. Bestelwagen: elke auto ontworpen en gebouwd voor het vervoer van goederen waarvan de maximale toegelaten massa 3.500 kg niet overschrijdt.
[1 Motorvoertuigen die geheel worden aangedreven door elektriciteit of waterstof, zoals bedoeld in de lijst van alternatieve brandstoffen gedefinieerd in artikel 2, a) en b) van Richtlijn 96/53/EG, en die zijn goedgekeurd overeenkomstig Verordening (EU) 2018/858, met een maximale toegelaten massa van meer dan 3 500 kg maar niet meer dan 4 250 kg worden gelijkgesteld met een bestelwagen, behalve voor de toepassing van het bord C21.]1
35. Autobus: elke auto ontworpen en gebouwd voor het vervoer van zittende en staande passagiers met meer dan acht zitplaatsen, die van de bestuurder niet meegerekend.
36. Autocar: elke auto ontworpen en gebouwd voor het vervoer van uitsluitend zittende passagiers met meer dan acht zitplaatsen, die van de bestuurder niet meegerekend.
```

### public-road-code-royal-decree-2024 p-24475874ed3016d83e0b6570 (cited by lk-ceaa1306-2b92-421c-80c1-1648740f1332)

```text
37. Vrachtauto: elke auto ontworpen en gebouwd voor het vervoer van goederen waarvan de maximale toegelaten massa 3.500 kg overschrijdt.
38. Trekkend voertuig: elke auto ontworpen en gebouwd voor het trekken van een [1 aanhangwagen]1.
39. Aanhangwagen: elk voertuig dat bestemd is om door een ander te worden voortbewogen.
40. Oplegger: elke aanhangwagen zonder vooras, waarvan het voorste gedeelte steunt op het trekkend voertuig door middel van een specifiek dragende koppeling.
41. Kampeeraanhangwagen: elke aanhangwagen die gebouwd of omgebouwd is voor het verblijf van personen en waarvan de binneninrichting blijvend aan het koetswerk bevestigd is.
42. Landbouwvoertuig: elk landbouw- of bosbouwvoertuig op wielen of rupsbanden, met motor, ten minste twee assen en een door de constructie bepaalde maximumsnelheid van ten minste 6 km/u, dat voornamelijk voor tractiedoeleinden is bestemd en in het bijzonder is ontworpen voor het trekken, duwen, dragen of in beweging brengen van bepaalde verwisselbare uitrustingsstukken die voor gebruik in de land- of bosbouw zijn bestemd, of voor het trekken van aanhangwagens of uitrustingsstukken voor de land- of bosbouw; het kan zijn aangepast om een lading te vervoeren voor landbouw- of bosbouwdoeleinden en kan zijn uitgerust met ��n of meer zitplaatsen voor passagiers.
43. Prioritair voertuig: elk voertuig uitgerust met een of meerdere blauwe knipperlichten en een speciaal geluidstoestel.
44. Sleep: elke groep voertuigen die aan elkaar gekoppeld zijn met het doel door ��n en dezelfde kracht te worden voortbewogen.
45. Folkloristische voertuig: elk voertuig dat uitsluitend bestemd is voor folkloristische manifestaties en slechts bij uitzondering op de openbare weg komt ofwel ter gelegenheid van een toegelaten folkloristische manifestatie, of op de weg er naartoe ofwel voor proefritten met het oog op die manifestatie.
46. Passagiersruimte: het oorspronkelijk of door ombouw voor het vervoer van de bestuurder en de passagiers ingerichte deel van het voertuig en voorzien van zijdelingse bescherming of een dak.
III - Andere definities:
47. Stilstaan: het stilstaan van een voertuig voor een tijdspanne die nodig is voor het in- of uitstappen van personen of voor het laden of lossen van goederen.
48. Parkeren: het stilstaan van een voertuig voor een langere tijdspanne dan nodig is voor het in- of uitstappen van personen of voor het laden of lossen van goederen. Tanken of de batterij van een elektrisch of hybride elektrisch voertuig opladen wordt beschouwd als parkeren.
49. Deelvoertuig: voertuigen gebruikt via een vereniging of een vennootschap voor deelvoertuigen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop.
50. Voertuigen voor het geregeld openbaar vervoer: de voertuigen van de exploitanten die overeenkomstig Verordening (EG) nr. 1370/2007 van het Europees Parlement en de Raad van 23 oktober 2007 betreffende het openbaar personenvervoer per spoor en over de weg en tot intrekking van Verordening (EEG) nr. 1191/69 van de Raad en Verordening (EEG) nr. 1107/70 van de Raad zijn belast met een openbare dienstverplichting en die worden ingezet voor het geregeld openbaar vervoer van personen of de voertuigen die belast zijn met het toezicht, controle of onderhoud ervan.
51. [1 Parkeerkaart: een kaart die de houder ervan recht geeft op een bijzondere parkeerregeling, zoals voor onder meer bewoners, deelvoertuigen, personen met een handicap. De minister bevoegd voor personen met een handicap duidt de personen aan die de parkeerkaart voor personen met een handicap kunnen bekomen en de overheden die bevoegd zijn om ze af te geven; hij bepaalt er het model van, alsmede de modaliteiten van afgifte en van intrekking. Het document dat in een ander land door de bevoegde overheid van dat land aan personen met een handicap wordt afgegeven, wordt hiermee gelijkgesteld.]1
52. Plaatselijk verkeer of plaatselijke bediening:
1� de voertuigen van de bewoners en hun bezoekers, de voertuigen die er leveren en de voertuigen van en naar de aanliggende percelen;
2� de voertuigen voor het geregeld openbaar vervoer en de voertuigen gebruikt voor schoolvervoer;
3� de voertuigen voor het wegruimen van vuilnis;
```

### public-road-code-royal-decree-2024 p-c7a7b8d006cd5d5b17c94d0f (cited by lk-ceaa1306-2b92-421c-80c1-1648740f1332)

```text
4� de voertuigen die dienen voor een werk op die openbare weg;
5� de prioritaire voertuigen;
6� rijwielen, speedpedelecs en [1 trek, -last of rijdieren]1;
7� de begeleidende voertuigen van een groep;
8� de voertuigen voor toezicht, controle en onderhoud van het wegennet, als de aard van hun opdracht het vereist.
53. Technisch reglement van de auto's: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen.
54. Technisch reglement van de bromfietsen en motorfietsen: het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen.
55. Lading: elk goed of materiaal dat door een voertuig wordt vervoerd.
56. Maximaal toegelaten massa (MTM): de maximale totale massa van het voertuig, bepaald volgens de weerstand van de onderdelen van het chassis overeenkomstig de voorschriften van het technisch reglement van de auto's.
57. Eigen massa: de massa van een rijklaar voertuig met carrosserie, uitrusting en toebehoren, dat brandstof, water en smeerolie heeft ingenomen, echter zonder inbegrip van de vervoerde personen of goederen.
58. Lege massa [1 ...]1: de eigen massa van het voertuig[1 ...]1 met de aanvullende uitrusting voor zijn normaal gebruik, alsook met de reglementaire uitrusting, met uitzondering van bijkomende benodigdheden.
59. Massa in beladen toestand (MBT): het geheel van de eigen massa van het voertuig en van de massa van zijn lading, van de bestuurder en van elke andere vervoerde persoon.
60. [1 Reddingsstrook: de vrije ruimte tussen twee rijstroken in een file.]1
----------
(1)<KB 2026-06-30/09, art. 1, 002; Inwerkingtreding : 16-07-2026>
HOOFDSTUK 2. - Bevoegde personen en signaalgevers.
```

### public-road-code-royal-decree-2024 p-dc5f232ad6585f0d1ba3a3b7 (context by lk-ceaa1306-2b92-421c-80c1-1648740f1332)

```text
Art. 3.Bevoegde personen.
� 1. De personen bevoegd om toezicht uit te oefenen op de naleving van de wetten betreffende de politie over het wegverkeer en de ter uitvoering daarvan genomen reglementen uitgevaardigd door de federale overheid en de gewesten, zijn:
1� het personeel van het operationele kader van de federale en de lokale politie;
2� het personeel van het administratieve en logistieke kader van de federale en lokale politie voor wat de vaststellingen die gesteund zijn op materi�le bewijsmiddelen die door bemande of onbemande automatisch werkende toestellen worden opgeleverd, betreft.
� 2. De personen bevoegd om toezicht uit te oefenen op de naleving van de wetten betreffende de politie over het wegverkeer en de ter uitvoering daarvan genomen reglementen uitgevaardigd door de federale overheid, zijn:
1� het personeel van het Directoraat-generaal bevoegd voor het Wegvervoer en de Verkeersveiligheid van de FOD Mobiliteit en Vervoer, die met een mandaat van gerechtelijke politie belast zijn;
2� het douanepersoneel bij de uitoefening van zijn dienst;
3� de veldwachters, bedoeld in artikel 61 van het veldwetboek, aangesteld door de deputaties van de provincieraden, binnen de grenzen van hun territoriale bevoegdheid;
4� de conducteurs, controleurs en opzichters van de Algemene Dienst der Militaire Gebouwen, voor wat het gebruik van de militaire wegen betreft;
5� het personeel van de Belgische militaire politie bij de uitoefening van zijn dienst, uitsluitend inzake de toepassing van artikel 4, �� 1 tot 3;
6� de interveni�rende leden van de openbare brandweerdiensten en van de diensten van de civiele bescherming op de plaats van de interventie, uitsluitend inzake de toepassing van artikel 4 en voor zover het in punt � 1, 1�, bedoelde personeel niet op de plaats van de interventie aanwezig is;
7� [1 de vaststellende beambten die deel uitmaken van het personeel van de veiligheidsdienst en van de infrastructuurbeheerder als bedoeld in de wet op de politie van de spoorwegen bij de uitoefening van hun dienst en uitsluitend inzake de toepassing van de artikelen 4, �� 1 tot 4, 18, � 1, 1�, 21, 1�, a), 23, 62, � 2 en het verbod zich op een overweg te begeven wanneer het verkeersbord C3 of C19 dat verbiedt.]1
----------
(1)<KB 2026-06-30/09, art. 2, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-e4b261b0e8113d90dd7227ba (context by lk-ceaa1306-2b92-421c-80c1-1648740f1332)

```text
Art. 27. Rotondes.
� 1. Wanneer er bij het naderen van en op de rotonde meer dan ��n rijstrook in de gevolgde richting aanwezig is, mogen de bestuurders op een andere dan de rechterrijstrook rijden als:
1� hij de rotonde niet verlaat via de eerste uitrit;
2� hij zich op de rotonde niet begeeft naar de meest rechts gelegen rijstrook voordat de eerste uitrit werd gepasseerd.
� 2. Wanneer er bij het naderen van en op de rotonde geen rijstroken zijn, moet de bestuurder niet zo dicht mogelijk bij de rechterrand van de rijbaan rijden.
� 3. Het oprijden en verlaten van een rotonde wordt beschouwd als een richtingsverandering. Echter, de richtingaanwijzers moeten slechts gebruikt worden bij het verlaten van de rotonde.
```

### public-road-code-royal-decree-2024 p-992ed8f5566b44e267ea3e03 (cited by lk-ceaa1306-2b92-421c-80c1-1648740f1332)

```text
Art. 28.Voorbehouden wegen.
� 1. [1 Behoudens de categorie�n van weggebruikers die afgebeeld staan op het verkeersbord R9, hebben toegang tot voorbehouden wegen:
1� de voertuigen van de bewoners en hun bezoekers;
2� de voertuigen die er leveren;
3� de voertuigen van en naar de aanliggende percelen;
4� rijwielen, als het symbool van een landbouwvoertuig of een gespan is aangebracht op het verkeersbord R9;
5� gespannen, als het symbool van een landbouwvoertuig is aangebracht op het verkeersbord R9;
6� ruiters, als het symbool van een landbouwvoertuig of een gespan is aangebracht op het verkeersbord R9;
7� bestuurders van vee;
8� de voertuigen die dienen voor een werk op deze voorbehouden weg;
9� de voertuigen die gebruikt worden in het kader van de uitoefening van een medisch beroep of thuisverzorging om zorgen te verlenen aan een persoon die er zich bevindt;
10� houders van een vrije doorgangskaart.
Houders van een vrije doorgangskaart moeten deze aan de binnenkant van de voorruit van het voertuig aanbrengen of moeten drager zijn van deze kaart indien het voertuig geen voorruit heeft of wanneer het een digitale kaart betreft.]1
� 2. Spelen is er toegelaten op de ganse breedte van de openbare weg.
De personen die er spelen en de voetgangers mogen er het verkeer niet nodeloos belemmeren.
� 3. [1 De bestuurders die er rijden, moeten voorrang verlenen aan de voetgangers en de personen die er spelen en er zo nodig voor stoppen. De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs.]1
----------
(1)<KB 2026-06-30/09, art. 15, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-197953cf934f7d4421948a97 (cited by lk-ceaa1306-2b92-421c-80c1-1648740f1332)

```text
Art. 29.Voetgangerszones.
� 1. Alleen de volgende bestuurders hebben toegang tot de voetgangerszones:
1� de rijwielen en de speedpedelecs;
2� [1 ...]1
[1 2]1� de voertuigen voor het geregeld openbaar vervoer;
[1 3]1� in geval van absolute noodzaak, de voertuigen van handelsondernemingen die in die zones gevestigd zijn en slechts via die zones toegankelijk zijn, wanneer deze voertuigen bestemd zijn voor leveringen en indien die leveringen een hoofdactiviteit van deze ondernemingen uitmaken;
[1 4]1� de voertuigen die dienen voor een werk in de voetgangerszone;
[1 5]1� de voertuigen die gebruikt worden in het kader van de uitoefening van een medisch beroep of thuisverzorging om zorgen te verlenen aan een persoon die er zich bevindt;
[1 6]1� houders van een vrije doorgangskaart [1 of wanneer het een digitale kaart betreft]1.
Houders van een vrije doorgangskaart moeten deze aan de binnenkant van de voorruit van het voertuig aanbrengen of moeten drager zijn van deze kaart indien het voertuig geen voorruit heeft.
� 2. Spelen is er toegelaten op de ganse breedte van de openbare weg.
De personen die er spelen en de voetgangers mogen er het verkeer niet nodeloos belemmeren.
� 3. [1 De bestuurders die er rijden, moeten voorrang verlenen aan de voetgangers en de personen die er spelen en er zo nodig voor stoppen. De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs.]1
----------
(1)<KB 2026-06-30/09, art. 16, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-13bb55442f9fff0c4f0aa2cf (cited by lk-ceaa1306-2b92-421c-80c1-1648740f1332)

```text
Art. 30.Speelstraten.
� 1. Alleen de volgende bestuurders hebben toegang tot de speelstraat:
1� de bewoners en de personen die er een garage hebben;
2� de rijwielen en de speedpedelecs;
3� [1 ...]1
[1 3]1� de voertuigen die dienen voor een werk in de speelstraat;
[1 4]1� de voertuigen die gebruikt worden in het kader van de uitoefening van een medisch beroep of thuisverzorging om zorgen te verlenen aan een persoon die er zich bevindt;
[1 5]1� houders van een vrije doorgangskaart [1 of wanneer het een digitale kaart betreft]1.
Houders van een vrije doorgangskaart moeten deze aan de binnenkant van de voorruit van het voertuig aanbrengen of moeten drager zijn van deze kaart indien het voertuig geen voorruit heeft.
� 2. Spelen is er toegelaten op de ganse breedte van de openbare weg.
De personen die er spelen en de voetgangers mogen er het verkeer niet nodeloos belemmeren.
� 3. [1 De bestuurders die er rijden, moeten voorrang verlenen aan de voetgangers en de personen die er spelen en er zo nodig voor stoppen. De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs.]1
----------
(1)<KB 2026-06-30/09, art. 17, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-c2a8028eaafe88867e988e83 (cited by lk-ceaa1306-2b92-421c-80c1-1648740f1332)

```text
Art. 31.Schoolstraten.
� 1. Alleen de volgende bestuurders hebben toegang tot de schoolstraat:
1� de rijwielen en de speedpedelecs;
2� de voertuigen die gebruikt worden in het kader van de uitoefening van een medisch beroep of thuisverzorging om zorgen te verlenen aan een persoon die er zich bevindt;
3� de houders van een vrije doorgangskaart [1 of wanneer het een digitale kaart betreft]1.
Houders van een vrije doorgangskaart moeten deze aan de binnenkant van de voorruit van het voertuig aanbrengen of moeten drager zijn van deze kaart indien het voertuig geen voorruit heeft.
� 2. De voetgangers mogen er het verkeer niet nodeloos belemmeren.
� 3. [1 De bestuurders die er rijden, moeten voorrang verlenen aan de voetgangers en de personen die er spelen en er zo nodig voor stoppen. De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs.]1
----------
(1)<KB 2026-06-30/09, art. 18, 002; Inwerkingtreding : 16-07-2026>
Afdeling 6. - Gedragsregels van specifieke weggebruikersen het gedrag hiertegenover.
```

### public-road-code-royal-decree-2024 p-248f04c9bc0b70d928f94dd0 (context by lk-ceaa1306-2b92-421c-80c1-1648740f1332)

```text
Art. 32.Prioritaire voertuigen.
� 1. De bestuurder van een prioritair voertuig [1 die]1 een prioritaire opdracht uitvoert:
1� moet gebruik maken van de blauwe knipperlichten;
2� mag gebruik maken van het speciaal geluidstoestel; het speciaal geluidstoestel mag slechts gebruikt worden wanneer het prioritaire voertuig een prioritaire opdracht uitvoert;
3� [1 moet deze code niet naleven, met uitzondering van artikelen 4, 8, � 5, 17, � 4, 1�, 21, 1�, a), 23, 32, 42, 43 en de verkeersborden C21, C22, C26, C27 en C29, op voorwaarde dat dit geen gevaar voor de andere weggebruikers oplevert]1
� 2. Wanneer het verkeer door verkeerslichten wordt geregeld mag het prioritaire voertuig met een prioritaire opdracht, het rood licht voorbijrijden met een gematigde snelheid op voorwaarde dat:
1� de blauwe knipperlichten en het speciaal geluidstoestel worden gebruikt;
2� dit geen gevaar voor de andere weggebruikers oplevert.
� 3. Wanneer het prioritair voertuig geen prioritaire opdracht uitvoert, mogen de blauwe knipperlichten alleen worden gebruikt wanneer de aard van hun opdracht het rechtvaardigt.
� 4. Elk prioritair voertuig heeft toegang tot voetgangerszones, voorbehouden wegen en speel- of schoolstraten, indien zijn opdracht het rechtvaardigt.
----------
(1)<KB 2026-06-30/09, art. 19, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-amendment-royal-decree-2026-06-30 p-de5c0251ed7df51dae8288be (context by lk-ceaa1306-2b92-421c-80c1-1648740f1332)

```text
Art. 14. Artikel 26, � 2 van hetzelfde besluit wordt vervangen als volgt:
" � 2. De bestuurders die er rijden, moeten voorrang verlenen aan de voetgangers en de personen die er spelen en er zo nodig voor stoppen. De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs.".
```

### public-road-code-amendment-royal-decree-2026-06-30 p-ce7265e10d30eba90d0fe639 (cited by lk-ceaa1306-2b92-421c-80c1-1648740f1332)

```text
Art. 15. In artikel 28 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1� paragraaf 1 wordt vervangen als volgt:
" � 1. Behoudens de categorie�n van weggebruikers die afgebeeld staan op het verkeersbord R9, hebben toegang tot voorbehouden wegen:
1� de voertuigen van de bewoners en hun bezoekers;
2� de voertuigen die er leveren;
3� de voertuigen van en naar de aanliggende percelen;
4� rijwielen, als het symbool van een landbouwvoertuig of een gespan is aangebracht op het verkeersbord R9;
5� gespannen, als het symbool van een landbouwvoertuig is aangebracht op het verkeersbord R9;
6� ruiters, als het symbool van een landbouwvoertuig of een gespan is aangebracht op het verkeersbord R9;
7� bestuurders van vee;
8� de voertuigen die dienen voor een werk op deze voorbehouden weg;
9� de voertuigen die gebruikt worden in het kader van de uitoefening van een medisch beroep of thuisverzorging om zorgen te verlenen aan een persoon die er zich bevindt;
10� houders van een vrije doorgangskaart.
Houders van een vrije doorgangskaart moeten deze aan de binnenkant van de voorruit van het voertuig aanbrengen of moeten drager zijn van deze kaart indien het voertuig geen voorruit heeft of wanneer het een digitale kaart betreft.";
2� paragraaf 3 wordt vervangen als volgt:
" � 3. De bestuurders die er rijden, moeten voorrang verlenen aan de voetgangers en de personen die er spelen en er zo nodig voor stoppen. De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs.".
```

### public-road-code-amendment-royal-decree-2026-06-30 p-c334778b98f88a44748f7b80 (context by lk-ceaa1306-2b92-421c-80c1-1648740f1332)

```text
Art. 16. In artikel 29 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1� in paragraaf 1 worden de volgende wijzigingen aangebracht:
a) de bepaling onder 2� wordt opgeheven en de opsomming wordt als gevolg daarvan vernummerd;
b) in de vroegere bepaling onder 7�, die de bepaling onder 6� wordt, wordt het tweede lid aangevuld met de woorden "of wanneer het een digitale kaart betreft";
2� paragraaf 3 wordt vervangen als volgt:
" � 3. De bestuurders die er rijden, moeten voorrang verlenen aan de voetgangers en de personen die er spelen en er zo nodig voor stoppen. De bestuurders van motorvoertuigen die er rijden, moeten bovendien voorrang verlenen aan de bestuurders van rijwielen die er rijden en er zo nodig voor stoppen. Dezelfde regel geldt voor de bestuurders van motorvoertuigen, andere dan speedpedelecs, ten aanzien van bestuurders van speedpedelecs.".
```

### public-road-code-amendment-royal-decree-2026-06-30 p-f959cc500167feb4e1e2a9fd (context by lk-ceaa1306-2b92-421c-80c1-1648740f1332)

```text
Artikel 14.
In de erven (art. 26) wordt de voorrangsregel ten aanzien van bestuurders van speedpedelecs verduidelijkt zodat de bestuurder van een speedpedelec (dat een gemotoriseerd voertuig is) dezelfde voorrang kan genieten als fietsers.
Bovendien wordt, door te specifi�ren dat het gaat om bestuurders die "er" rijden, duidelijk gemaakt dat de voorrangsregels die op kruispunten gelden, van toepassing blijven.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-f1d5b4c4c80010727116520d (cited by lk-ceaa1306-2b92-421c-80c1-1648740f1332)

```text
Artikel 15.
De toegang tot voorbehouden wegen (art. 28) wordt aangepast zodat die beter aansluit bij de realiteit; zo is het logisch dat bewoners, voertuigen die er moeten leveren en voertuigen van en naar de aanliggende percelen er steeds toegang hebben. Daartoe een bijkomend symbool voorzien dat op het verkeersbord kan worden afgebeeld, is overbodig. Er is ook voorzien in een gelijkwaardige toegang tussen bepaalde voertuigen. Zo zijn bv. gespannen er toegelaten wanneer het symbool van een landbouwvoertuig op het bord is afgebeeld. Dit vermijdt een overvloed aan symbolen op het toegangsbord wat nefast is voor het begrip van de weggebruikers.
Dit artikel brengt ook enkele verduidelijkingen aan. De eerste betreft de verplichting om een vrije doorgangskaart aan de binnenzijde van de voorruit aan te brengen, die niet van toepassing is wanneer de vrije doorgangskaart in digitale kaartvorm wordt aangeboden.
De voorrangsregel ten aanzien van bestuurders van speedpedelecs op voorbehouden wegen wordt verduidelijkt zodat de bestuurder van een speedpedelec (dat een gemotoriseerd voertuig is) dezelfde voorrang kan genieten als fietsers.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-244eab4a8f0bcf8891521bd1 (context by lk-ceaa1306-2b92-421c-80c1-1648740f1332)

```text
Artikel 16, 17 & 18.
De voertuigen voor het wegruimen van vuilnis worden niet langer vermeld in de artikelen met betrekking tot de voorbehouden wegen, de voetgangerszones en de speelstraten maar wel in een algemeen artikel waarin de afwijkende bepalingen worden opgenomen (zie infra, artikel 33).
De voorrangsregel ten aanzien van bestuurders van speedpedelecs wordt ook verduidelijkt in voetgangerszones, in speelstraten en in schoolstraten zodat de bestuurder van een speedpedelec (die een gemotoriseerd voertuig is) dezelfde voorrang kan genieten als fietsers.
Bovendien wordt, door te specifi�ren dat het gaat om bestuurders die "er" rijden, duidelijk gemaakt dat de voorrangsregels die op kruispunten gelden, van toepassing blijven.
Er wordt telkens gepreciseerd dat de vrije doorgangskaart niet aan de binnenzijde van de voorruit moet worden aangebracht wanneer het gaat om digitale kaart.
```

