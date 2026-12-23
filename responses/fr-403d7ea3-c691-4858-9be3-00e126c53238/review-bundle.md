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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 }
]
```

## lk-1644167d-c14d-4d52-9ea0-b28ba0344edd

- inputSha256: `22f0202b86fc9fb04887dd3649c5ac4842507bb79b1518fd72bc1e7c93b7f1ff`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5de6622e78f87d177e2373dd (context), flemish-vlarem-ii-1995/p-20c18d93c7eb9423bb9dad51 (cited), flemish-vlarem-ii-1995/p-d0b761213e52dbe9459354ca (context), flemish-vlarem-ii-1995/p-a212a2242eb578072d9cc995 (context), flemish-vlarem-ii-1995/p-b6ab68ec5b9a37883d709caf (cited), flemish-vlarem-ii-1995/p-3b4c56c273ebedf1806dface (context), flemish-vlarem-ii-1995/p-a13f0d5d316d3e7889767ba3 (context), flemish-vlarem-ii-1995/p-be34f758add79b8a9acbefd7 (cited), flemish-vlarem-ii-1995/p-f944a07956ca007ccff8f119 (context), flemish-vlarem-ii-1995/p-fcef8027ca7ba6b9d12538aa (context), flemish-vlarem-ii-1995/p-04520f92d1dcb01a7a7d1822 (cited), flemish-vlarem-ii-1995/p-d015b3353cb10402ca09004f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1644167d-c14d-4d52-9ea0-b28ba0344edd","kind":"obligation","title":"VLAREM II arts. 5.6.1.2.8 § 3, second and third subparagraphs, and 5.17.4.2.8 § 3, second and third subparagraphs (underground tanks, versions from 1 January 2025): tanks are definitively taken out of service under arts. 5.6.1.2.13 or 5.17.4.2.13 on the first of the date on which the calculated or expected service life under annex 5.17.2 expires and the date on which the remaining minimum service life, determined with the control method of § 2, third subparagraph, 6°, expires; by derogation the service life may be extended after it is reached if a control method accepted by the Environment department is used, the expert draws up a certificate of the extension, and the tank is taken out of service when the extended life expires","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-20c18d93c7eb9423bb9dad51","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.8. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ab68ec5b9a37883d709caf","versionStart":"2025-01-01","quote":"Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:\n1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;\n2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ab68ec5b9a37883d709caf","versionStart":"2025-01-01","quote":"In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be34f758add79b8a9acbefd7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.8. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04520f92d1dcb01a7a7d1822","versionStart":"2025-01-01","quote":"Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:\n1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;\n2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04520f92d1dcb01a7a7d1822","versionStart":"2025-01-01","quote":"In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13."}],"actor":{"text":"Operator of a classified underground tank for flammable or dangerous liquids; the expert who draws up the certificate of a service-life extension.","evidenceIds":["e2","e3","e5","e6"]},"action":{"text":"Takes the tank definitively out of service on the first of the dates on which its calculated or expected service life or its remaining minimum service life expires.","evidenceIds":["e2","e5"]},"conditions":[{"text":"The remaining minimum service life is determined with the control method of § 2, third subparagraph, 6°.","evidenceIds":["e2","e5"]}],"exceptions":[{"text":"By derogation from the second subparagraph, the service life may be extended after the calculated or expected service life or the remaining minimum service life has been reached, provided a control method is used that allows the quality state and remaining minimum service life to be estimated and that is accepted by the Environment department competent for the environmental permit; the expert draws up a certificate of the extension, and the tank is definitively taken out of service when the extended life expires.","evidenceIds":["e3","e6"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e4"]}],"limitations":["Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.6.1.2.8 and 5.17.4.2.8 in the version from 1 January 2025 with an open end date and no later or future version (table of contents, p-6cf065d4707699eace3f6f04 and p-39b4abca03006c1a136b1289), and its text of both articles is identical to the archived copy quoted here (SHA-256 1acee144…). A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The service life comes from the annex 5.17.2 construction documents, which apply to tanks built from 1 January 2025; how this paragraph applies to older tanks without a stated service life was not established.","Decommissioning itself (emptying, cleaning and removal within 36 months) is covered by the proposition on arts. 5.6.1.2.13 and 5.17.4.2.13.","The separate deviation from the inspection periods for tanks outside water-catchment areas and protection zones (§ 3, first subparagraph) is stated in lk-e27b644b-d2d5-48c6-ab60-229cafd9633e.","LR5 improvement 2026-12-23: split from the compound record lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) found listed the deviation from the inspection periods as an exception to decommissioning, which it does not qualify; this record states the decommissioning date and its extension only. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-99725d9a-a75f-4ef8-b593-52e9f5f94850","evidenceIds":["e2","e3","e5","e6"],"note":"Atomic successor: § 3, second and third subparagraphs (date of definitive decommissioning and its extension)."}]}
```

## lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1

- inputSha256: `484a2db3e52133da91c1be42264cd70ab991838453a086851d49e4535e9d91d1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7d83463bfcd1bb8bad820c6d (context), flemish-vlarem-ii-1995/p-eb88769fff4a1e5d194881d9 (cited), flemish-vlarem-ii-1995/p-1d4e18456919c84f890816a4 (cited), flemish-vlarem-ii-1995/p-1cda99383119161eb8159d99 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context), flemish-vlarem-ii-1995/p-f2e96759510dad01f98391ed (context), flemish-vlarem-ii-1995/p-d063c725ad43ce4e40f3d17a (cited), flemish-vlarem-ii-1995/p-9f8b6dc7f0493ad91ad1f613 (context), flemish-vlarem-ii-1995/p-af6b04fed955c0c8fdac7dae (context), flemish-vlarem-ii-1995/p-2888080a0056a5fe06800d1a (cited), flemish-vlarem-ii-1995/p-4f6f7a5c20fb22dd18b2511f (context), flemish-vlarem-ii-1995/p-d99a6a99e265fb17ef1541c8 (context), flemish-vlarem-ii-1995/p-26b4706558ad9e766113f6a4 (cited), flemish-vlarem-ii-1995/p-ce872b994cf919620b8eee9b (context), flemish-vlarem-ii-1995/p-10f1213f0a4b58ce9c1089ea (context), flemish-vlarem-ii-1995/p-26b7929c9cb4477936a52712 (cited), flemish-vlarem-ii-1995/p-38b42e13efe236bb00adf26d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1","kind":"obligation","title":"VLAREM II art. 5.2.1.5 § 1 (waste-processing installations, version from 1 October 2019): unless the environmental permit provides otherwise and except where the installation only processes waste from the operator's own activities, a sign of at least 1 m² is placed at the entrance, clearly legible, stating the nature of the installation, the operator's name, address and telephone number, the expiry date of the permit ('vergund tot ...'), the normal opening hours, the address and telephone number of the supervising authority and the fire-brigade number for fire or disaster","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eb88769fff4a1e5d194881d9","versionStart":"2019-10-01","quote":"ART. 5.2.1.5. (vanaf 2019-10-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1d4e18456919c84f890816a4","versionStart":"2019-10-01","quote":"§ 1. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en behalve in het geval dat in de inrichting uitsluitend afvalstoffen afkomstig van de eigen bedrijfsactiviteiten worden verwerkt, wordt bij de ingang van de inrichting een uithangbord van minstens 1 m² grootte aangebracht waarop duidelijk leesbaar volgende vermeldingen voorkomen:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1d4e18456919c84f890816a4","versionStart":"2019-10-01","quote":"1° de aard van de inrichting;\n2° de naam, het adres en het telefoonnummer van de exploitant;\n3° de vervaldatum van de vergunning: \"vergund tot ...\";\n4° de normale openingsuren;\n5° het adres en het telefoonnummer van de toezichthoudende overheid;\n6° bij brand of onheil: telefoonnummer brandweer."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d063c725ad43ce4e40f3d17a","versionStart":"2012-03-31","quote":"Ook artikel 5.2.1.5, § 1 en § 2, zijn niet van toepassing op dierenbegraafplaatsen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2888080a0056a5fe06800d1a","versionStart":"2017-02-23","quote":"Deze subafdeling is van toepassing op de inrichtingen die ingedeeld zijn in subrubriek 2.3.13 van de indelingslijst."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2888080a0056a5fe06800d1a","versionStart":"2017-02-23","quote":"De algemene voorwaarden, vermeld in artikel 5.2.1.2, § 2 en § 3, en artikel 5.2.1.5, zijn niet van toepassing op de inrichtingen die alleen afvalstoffen behandelen die afkomstig zijn van bedrijfseigen activiteiten."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26b4706558ad9e766113f6a4","quote":"§ 3. In afwijking van artikel 5.2.1.5, § 1, moet geen uithangbord worden voorzien."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26b7929c9cb4477936a52712","quote":"Deze subafdeling is van toepassing op inrichtingen voor de behandeling van afvalstoffen in, of deel uitmakend van, rioolwaterzuiveringsinstal­laties."}],"actor":{"text":"Operator of an installation for the processing of waste classified under rubric 2 of the classification list (chapter 5.2, general provisions of section 5.2.1).","evidenceIds":["e2","e4"]},"action":{"text":"Place at the entrance of the installation a sign of at least 1 m² on which the listed particulars are clearly legible.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The sign states: the nature of the installation; the name, address and telephone number of the operator; the expiry date of the permit ('vergund tot ...'); the normal opening hours; the address and telephone number of the supervising authority; in case of fire or disaster, the fire-brigade telephone number.","evidenceIds":["e3"]}],"exceptions":[{"text":"The environmental permit may provide otherwise.","evidenceIds":["e2"]},{"text":"No sign is required when the installation only processes waste from the operator's own activities.","evidenceIds":["e2"]},{"text":"Section 5.2.1 does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list (art. 5.2.1.1, § 6).","evidenceIds":["e5"]},{"text":"The conditions on fitting-out and infrastructure (inrichting en infrastructuur) do not apply to the storage of waste, with a view to its regular removal, in the installation where the waste is produced (art. 5.2.1.1, § 3).","evidenceIds":["e6"]},{"text":"Art. 5.2.1.5, §§ 1 and 2, do not apply to animal cemeteries (art. 5.2.7.2).","evidenceIds":["e7"]},{"text":"Art. 5.2.1.5 does not apply to installations of subrubric 2.3.13 (infectious waste) that only treat waste from their own activities (art. 5.2.2.13.1, third subparagraph).","evidenceIds":["e8","e9"]},{"text":"By derogation from art. 5.2.1.5, § 1, no sign is required for installations treating waste in, or forming part of, sewage-treatment plants (art. 5.2.2.11.2, § 3, with the scope of art. 5.2.2.11.1).","evidenceIds":["e10","e11"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e1"]}],"quantities":[{"text":"Sign of at least 1 m².","evidenceIds":["e2"]}],"limitations":["Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.2.1.5 in the version from 1 October 2019 with an open end date and no later or future version (table of contents, p-d4a64f7bd392384aa5f16d46), and its text of the article is identical to the archived copy quoted here (SHA-256 1acee144…). A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read.","Read by the reviewer in the archived classification list (annex 1 of VLAREM II, version of 3 November 2026, source flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03): rubric 2.2.2, h) is the storage and mechanical treatment of waste from one specific construction and demolition site or road work, with at least 50% reused at the place of origin and at most one year of operation, so such a temporary site installation falls outside section 5.2.1 and under subsection 5.2.2.4bis. The heading of rubric 2 also says that provisional storage and sorting of waste at its place of production, with a view to organised regular removal, is not a waste-processing installation, and that for a producer who normally works at external locations the business seat counts as the place of production. A contractor's yard that stores, sorts or crushes waste beyond this (for example rubric 2.2.1 or 2.2.2, a) to g)) is covered; the classification of a given yard was not checked.","That art. 5.2.1.5 belongs to the conditions on 'inrichting en infrastructuur' named in art. 5.2.1.1 § 3 follows from the archive's table of contents, where arts. 5.2.1.4 and 5.2.1.5 stand under that heading; § 3 itself lists no article numbers.","Arts. 5.2.2.11.1 and 5.2.2.11.2 are shown in the archived copy without a version date ('(vanaf )'; the Codex table of contents shows '(... - ...)'); whether that version is in force was not established. The existing record lk-7016b71a-2f4a-42a2-af92-000000000040 on art. 5.2.2.11.2, § 3 has no typed link to this record and was not edited here.","The derogations listed are those found by searching the archived VLAREM II text for references to art. 5.2.1.5; derogations worded without that reference, and permit-specific conditions, were not searched.","LR5 improvement 2026-12-23: split from the compound record lk-9f96830e-4058-4c61-adb4-f1f971ec429d, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) found joined three paragraphs of art. 5.2.1.5 that other articles of chapter 5.2 derogate from separately; this record states § 1 (the entrance sign). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9f96830e-4058-4c61-adb4-f1f971ec429d","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 5.2.1.5, § 1 (entrance sign)."}]}
```

## lk-8cfdbb99-3019-4e0e-b5c3-2a3fa7ce6d47

- inputSha256: `a37cd1e61c93ed03b9189f69c4a233b5c9aa187d6fa8649fb030bc19c9a0cc16`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-60e856b825203c2499c1a6ca (context), flemish-vlarem-ii-1995/p-bfe8dc70fffdc298a6196367 (cited), flemish-vlarem-ii-1995/p-ffea21c4d6ecc23a912af8b6 (cited), flemish-vlarem-ii-1995/p-a9d58308e31938b5d26883c2 (context), flemish-vlarem-ii-1995/p-b8685eeb55de17fb2d2ed40d (context), flemish-vlarem-ii-1995/p-5bc4d086a961c963c02852d6 (cited), flemish-vlarem-ii-1995/p-ae73106a0ead3f8fcaf584de (cited), flemish-vlarem-ii-1995/p-bf9610b2484b7f64d96050c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8cfdbb99-3019-4e0e-b5c3-2a3fa7ce6d47","kind":"obligation","title":"VLAREM II art. 5.17.3.1.9 § 1 (stores of dangerous gases, version from 1 June 2015) and art. 5.16.1.9 § 1 (installations for gases, version from 4 October 2014): the certificate of the environmental expert in the discipline of containers for gases or dangerous substances contains the detailed list of the checks and tests the expert carried out and the relevant findings; the reasons for a decision to carry out a pressure-resistance test; the unambiguous conclusion whether the installation meets the sectoral conditions, the special permit conditions and all other requirements for its proper and safe operation, and whether its proper operation is endangered by its layout, the intended conditions of use or any other visible defect; for a shortcoming, whether the installation may be put into operation and if so within which term the shortcomings must be remedied and which interim precautions the operator must take; where there is no user manual, a list of the required safety facilities and maintenance operations; and the term within which the installation must be examined again to stay in service","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bfe8dc70fffdc298a6196367","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.9. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"1° de gedetailleerde opgave van de gedane controles en beproevingen, die de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen zelf heeft uitgevoerd alsmede van de hierbij gedane relevante vaststellingen;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"2° in het geval hij beslist heeft een drukweerstandsproef uit te voeren, de motivatie van deze beslissing;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"a) de installatie wel of niet voldoet aan de sectorale voorwaarden van deze afdeling , aan de bijzondere vergunningsvoorwaarden alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"b) de goede werking van de installatie wel of niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"4° bij een tekort: of de installatie al dan niet in werking mag gesteld werden en zo ja binnen welke termijn deze tekorten moeten verholpen worden en welke voorzorgsmaatregelen de exploitant dient te treffen om ondertussen een aanvaardbaar veiligheidspeil te waarborgen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"5° bij het ontbreken van een gebruiksaanwijzing, een opsomming van de vereiste veiligheidsvoorzieningen en onderhoudshandelingen;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"6° de termijn waarbinnen de inrichting aan een nieuw onderzoek moet onderworpen worden om in dienst te mogen blijven met in acht name van de maximumtermijnen vastgesteld in deze afdeling."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5bc4d086a961c963c02852d6","versionStart":"2014-10-04","quote":"ART. 5.16.1.9. (vanaf 2014-10-04)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae73106a0ead3f8fcaf584de","versionStart":"2014-10-04","quote":"§ 1. Het attest, vermeld in artikel 5.16.1.8, bevat :\n1° de gedetailleerde opgave van de gedane controles en beproevingen, die de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen zelf heeft uitgevoerd alsmede van de hierbij gedane relevante vaststellingen;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae73106a0ead3f8fcaf584de","versionStart":"2014-10-04","quote":"a) de installatie wel of niet voldoet aan de sectorale voorwaarden van hoofdstuk 5.16 van titel II van het Vlarem, aan de bijzondere vergunningsvoorwaarden alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae73106a0ead3f8fcaf584de","versionStart":"2014-10-04","quote":"b) de goede werking van de installatie wel of niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae73106a0ead3f8fcaf584de","versionStart":"2014-10-04","quote":"6° de termijn waarbinnen de inrichting aan een nieuw onderzoek moet onderworpen worden om in dienst te mogen blijven met in acht name van de maximumtermijnen vastgesteld in dit hoofdstuk."}],"actor":{"text":"The environmental expert in the discipline of containers for gases or dangerous substances who draws up the certificate of an examination under section 5.17.3 or chapter 5.16.","evidenceIds":["e2","e10"]},"action":{"text":"Draws up the certificate with the content listed in § 1.","evidenceIds":["e2","e10"]},"conditions":[{"text":"The certificate details the checks and tests the expert carried out personally and the relevant findings (1°) and, if the expert decided to carry out a pressure-resistance test, the reasons for that decision (2°).","evidenceIds":["e2","e3","e10"]},{"text":"It contains the unambiguous conclusion whether the installation meets the sectoral conditions, the special permit conditions and all other requirements for proper and safe operation (3°, a), and whether its proper operation is endangered by its layout, the intended conditions of use or any other visible defect (3°, b).","evidenceIds":["e4","e5","e11","e12"]},{"text":"For a shortcoming, it states whether the installation may be put into operation and, if so, within which term the shortcomings must be remedied and which precautions the operator must take meanwhile to ensure an acceptable level of safety (4°).","evidenceIds":["e6"]},{"text":"Where there is no user manual, it lists the required safety facilities and maintenance operations (5°).","evidenceIds":["e7"]}],"timing":[{"text":"The certificate sets the term within which the installation must be examined again to stay in service, within the maximum terms of the section or chapter (6°).","evidenceIds":["e8","e13"]},{"text":"Article versions from 1 June 2015 (art. 5.17.3.1.9) and 4 October 2014 (art. 5.16.1.9).","evidenceIds":["e1","e9"]}],"limitations":["Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.17.3.1.9 in the version from 1 June 2015 and art. 5.16.1.9 in the version from 4 October 2014, each with an open end date and no later or future version (table of contents, p-92848926070d27591959dd5a and p-2c610890321e6f62f550aff3), and its text of both articles is identical to the archived copy quoted here (SHA-256 1acee144…). A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read.","Art. 5.17.3.1.9 belongs to section 5.17.3 (stores of dangerous gases) and art. 5.16.1.9 to chapter 5.16 (installations for gases); each paragraph refers to the examinations that its own section or chapter prescribes. Which installation of a company falls under which regime, and the maximum examination terms (art. 5.17.3.1.8, in lk-280bba18-b92b-4c0b-9e6d-8645a427f9d5), were not checked here.","Items 2° to 5° of art. 5.16.1.9, § 1 have the same wording as in art. 5.17.3.1.9, § 1 (passage p-ae73106a0ead3f8fcaf584de) but are quoted here only from art. 5.17.3.1.9, except item 3°, a) and b).","For Flie: certificates with their next-examination date can be stored as depot documents; Flie does not judge their content.","LR5 improvement 2026-12-23: split from the compound record lk-9ffc0684-fd0c-4a10-bae5-292064a064e5, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) found joined four rules of arts. 5.17.3.1.9 and 5.16.1.9 with different actors and triggers; this record states § 1 (the content of the expert's certificate). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9ffc0684-fd0c-4a10-bae5-292064a064e5","evidenceIds":["e2","e10"],"note":"Atomic successor: § 1 of both articles (content of the certificate)."}]}
```

## lk-99725d9a-a75f-4ef8-b593-52e9f5f94850

- inputSha256: `254fc47d891626e30e4017d63e6daa0affc84d969019960368908808cf79d67b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5de6622e78f87d177e2373dd (context), flemish-vlarem-ii-1995/p-20c18d93c7eb9423bb9dad51 (cited), flemish-vlarem-ii-1995/p-d0b761213e52dbe9459354ca (context), flemish-vlarem-ii-1995/p-a212a2242eb578072d9cc995 (context), flemish-vlarem-ii-1995/p-b6ab68ec5b9a37883d709caf (cited), flemish-vlarem-ii-1995/p-3b4c56c273ebedf1806dface (context), flemish-vlarem-ii-1995/p-a13f0d5d316d3e7889767ba3 (context), flemish-vlarem-ii-1995/p-be34f758add79b8a9acbefd7 (cited), flemish-vlarem-ii-1995/p-f944a07956ca007ccff8f119 (context), flemish-vlarem-ii-1995/p-fcef8027ca7ba6b9d12538aa (context), flemish-vlarem-ii-1995/p-04520f92d1dcb01a7a7d1822 (cited), flemish-vlarem-ii-1995/p-d015b3353cb10402ca09004f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-99725d9a-a75f-4ef8-b593-52e9f5f94850","kind":"obligation","title":"VLAREM II arts. 5.6.1.2.8 § 3 and 5.17.4.2.8 § 3 (underground tanks, versions from 1 January 2025): outside water-catchment areas and protection zones the inspection intervals may be deviated from when a control method recognised by the environmental-permit division estimates the tank's condition and remaining minimum service life; tanks are permanently taken out of service under arts. 5.6.1.2.13 or 5.17.4.2.13 on the earlier of the end of the calculated or expected service life under annex 5.17.2 and the end of the remaining minimum service life, unless the expert extends the service life with an accepted control method and issues a certificate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-20c18d93c7eb9423bb9dad51","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.8. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ab68ec5b9a37883d709caf","versionStart":"2025-01-01","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ab68ec5b9a37883d709caf","versionStart":"2025-01-01","quote":"Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:\n1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;\n2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ab68ec5b9a37883d709caf","versionStart":"2025-01-01","quote":"In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be34f758add79b8a9acbefd7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.8. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04520f92d1dcb01a7a7d1822","versionStart":"2025-01-01","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04520f92d1dcb01a7a7d1822","versionStart":"2025-01-01","quote":"Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:\n1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;\n2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04520f92d1dcb01a7a7d1822","versionStart":"2025-01-01","quote":"In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13."}],"actor":{"text":"Operator of a classified underground tank for flammable or dangerous liquids; the expert performing the inspection.","evidenceIds":["e3","e4","e7"]},"action":{"text":"Takes the tank permanently out of service on the first of the dates on which its calculated or expected service life or its remaining minimum service life expires.","evidenceIds":["e3","e7"]},"conditions":[{"text":"The remaining minimum service life is determined with the control method of § 2, third subparagraph, 6°.","evidenceIds":["e3","e7"]}],"exceptions":[{"text":"Outside water-catchment areas and protection zones the periods of §§ 1 and 2 may be deviated from when a control method estimating the tank's quality state and remaining minimum service life is used, recognised by the environmental-permit division with criteria for the maximum re-inspection term, and shown to serve as basis for preventing environmental damage.","evidenceIds":["e2","e6"]},{"text":"The service life may be extended after it has been reached if an accepted control method is used; the expert draws up a certificate of extension, and the tank is taken out of service when the extended life ends.","evidenceIds":["e4","e8"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.8 and 5.17.4.2.8 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The service life comes from the annex 5.17.2 construction documents, which apply to tanks built from 1 January 2025; how this paragraph applies to older tanks without a stated service life was not established.","Decommissioning itself (emptying, cleaning and removal within 36 months) is covered by the proposition on arts. 5.6.1.2.13 and 5.17.4.2.13.","LR5 improvement 2026-12-23: split into lk-e27b644b-d2d5-48c6-ab60-229cafd9633e (§ 3, first subparagraph: deviation from the inspection periods, an exception to lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be) and lk-1644167d-c14d-4d52-9ea0-b28ba0344edd (§ 3, second and third subparagraphs: date of definitive decommissioning and its extension); this record is kept unchanged as history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the deviation from the inspection periods of §§ 1 and 2 (§ 3, first subparagraph) with the separate rule on the date of definitive decommissioning and its extension (§ 3, second and third subparagraphs), and stating the deviation as an exception to decommissioning; two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-8ebda56fea8d39c3cbb668f1) asked for the split. Original meaning and history are kept.","successorIds":["lk-e27b644b-d2d5-48c6-ab60-229cafd9633e","lk-1644167d-c14d-4d52-9ea0-b28ba0344edd"]}}
```

## lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8

- inputSha256: `f9b66cb295f06b017cc77ebfbfc1a49c1618d0897eab3bd99ee552a299e68fe3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fd25ec58702a07f81cbcd5ef (context), flemish-vlarem-ii-1995/p-f4aec2381511715f1ff53368 (cited), flemish-vlarem-ii-1995/p-7e631734c5de845c07153c18 (cited), flemish-vlarem-ii-1995/p-854f1cd9bdea3018ad6722f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8","kind":"obligation","title":"VLAREM II arts. 4.1.3.2 and 4.1.3.3, nuisance: the operator of a classified installation takes, as a normally careful person, all necessary measures not to cause nuisance to the neighbourhood by odour, smoke, dust, noise, vibration, non-ionising radiation, light and the like, and when nuisance occurs takes the necessary measures immediately to remedy it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4aec2381511715f1ff53368","versionStart":"2013-09-20","quote":"treft de exploitant als normaal zorgvuldig persoon alle nodige maatregelen om de buurt niet te hinderen door geur, rook, stof, geluid, trillingen, niet-ioniserende stralingen, licht en dergelijke meer."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e631734c5de845c07153c18","versionStart":"2013-09-20","quote":"Bij hinder moet de exploitant onmiddellijk de nodige maatregelen treffen om die toestand te verhelpen."}],"actor":{"text":"The operator of a classified installation or activity in Flanders.","evidenceIds":["e1","e2"]},"action":{"text":"Prevents nuisance to the neighbourhood and, when nuisance occurs, immediately takes the measures needed to remedy it.","evidenceIds":["e1","e2"]},"timing":[{"text":"Immediately once nuisance occurs.","evidenceIds":["e2"]}],"limitations":["Research package rq-080cf3e16f608c5f4bbdd97dd35b701f (flemish-vlarem-ii-1995). Assigned passages p-7e631734c5de845c07153c18; context passages p-f4aec2381511715f1ff53368.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. The Codex consolidation on 9 December 2026 shows the cited versions (arts. 4.1.3.2 and 4.1.3.3, both from 20 September 2013) as current, with no later or announced version. A Codex consolidation is not the Belgian Official Gazette: the amending decrees published there were not read.","Part 4 of VLAREM II sets general environmental conditions for classified installations or activities (ingedeelde inrichtingen) and applies to the whole environmental-technical unit (art. 4.1.0.1, not cited). The duty is the operator's (exploitant) under the environmental permit or notification; whether a company depot, workshop, fuel storage or a temporary site installation (for example dewatering) is a classified installation, and who its operator is, was not checked.","Art. 4.1.3.2 (context passage p-f4aec2381511715f1ff53368, same version) applies without prejudice to art. 4.1.2.1 (best available techniques, not read). Art. 4.1.3.4 (assigned passage p-854f1cd9bdea3018ad6722f7) is shown as '...' (no text) in this version. Specific noise standards are in chapter 4.5 (now archived; art. 4.5.1.1 § 1, version from 26 November 2022, makes the operator limit noise at the source and its transfer using best available techniques; arts. 4.5.3.1 and 4.5.4.1 are proposed in lk-1e9b9015 and lk-6e554dd8) and in sectoral chapters.","For Flie: a nuisance complaint about a depot or site installation could be recorded as an incident with the measures taken and their time; Flie must not judge whether a nuisance exists.","LR5 improvement 2026-12-23: split into lk-c392ac7f-9c48-4867-b56b-1888efd53005 (art. 4.1.3.2, prevention of nuisance, with its 'without prejudice to art. 4.1.2.1' clause) and lk-bdbe5cb7-7337-4b9a-9dc4-aae20be5ec91 (art. 4.1.3.3, immediate remedy once nuisance occurs); this record is kept unchanged as history.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the continuing duty to prevent nuisance (art. 4.1.3.2) with the separate duty to remedy nuisance once it occurs (art. 4.1.3.3), which has a different trigger; a GPT-6.2 initial review (chatgpt-p1020-20261214-review, package lp-fc9653b9d2431a82efd0c670) asked for the split. Original meaning and history are kept.","successorIds":["lk-c392ac7f-9c48-4867-b56b-1888efd53005","lk-bdbe5cb7-7337-4b9a-9dc4-aae20be5ec91"]}}
```

## lk-9f96830e-4058-4c61-adb4-f1f971ec429d

- inputSha256: `adf1715e015f8937fae44bd59dfdeb5ba863e59c081f14a36751e9cde257bbf6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-eb88769fff4a1e5d194881d9 (context), flemish-vlarem-ii-1995/p-1d4e18456919c84f890816a4 (cited), flemish-vlarem-ii-1995/p-1cda99383119161eb8159d99 (cited), flemish-vlarem-ii-1995/p-36fccfbded8b75a318dcee6c (context), flemish-vlarem-ii-1995/p-29eaa3b43345d0b0294f3119 (context), flemish-vlarem-ii-1995/p-71a92fa3d8172b7163529041 (cited), flemish-vlarem-ii-1995/p-01d658f061977259ea56b412 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f96830e-4058-4c61-adb4-f1f971ec429d","kind":"obligation","title":"VLAREM II art. 5.2.1.5 §§ 1, 2 and 5: unless the environmental permit provides otherwise, a waste-processing installation has at its entrance a sign of at least 1 m² naming the installation, the operator with address and telephone, 'vergund tot ...', opening hours, the supervising authority and the fire brigade number (not when it only processes waste from its own activities); it is closed to unauthorised persons with a fence of about two metres and gates locked outside opening hours; and a green screen at least 5 m wide of native shrubs and trees runs along its edges","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1d4e18456919c84f890816a4","versionStart":"2019-10-01","quote":"§ 1. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en behalve in het geval dat in de inrichting uitsluitend afvalstoffen afkomstig van de eigen bedrijfsactiviteiten worden verwerkt, wordt bij de ingang van de inrichting een uithangbord van minstens 1 m² grootte aangebracht waarop duidelijk leesbaar volgende vermeldingen voorkomen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1d4e18456919c84f890816a4","versionStart":"2019-10-01","quote":"1° de aard van de inrichting;\n2° de naam, het adres en het telefoonnummer van de exploitant;\n3° de vervaldatum van de vergunning: \"vergund tot ...\";\n4° de normale openingsuren;\n5° het adres en het telefoonnummer van de toezichthoudende overheid;\n6° bij brand of onheil: telefoonnummer brandweer."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cda99383119161eb8159d99","versionStart":"2019-10-01","quote":"De inrichting dient ontoegankelijk te zijn voor onbevoegden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt de inrichting omheind met een stevige en voldoende ongeveer twee meter hoge afsluiting. Alle toegangswegen tot de inrichting worden met een poort afgesloten."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cda99383119161eb8159d99","versionStart":"2019-10-01","quote":"De poorten worden enkel open gehouden onder toezicht van de exploitant of zijn bevoegde afgevaardigde. Buiten de normale openingsuren worden de poorten op slot gehouden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a92fa3d8172b7163529041","versionStart":"2019-10-01","quote":"Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt langsheen de randen van de inrichting een groenscherm van minstens 5m breedte aangelegd. Het groenscherm bestaat uit streekeigen laag- en hoogstammige dichtgroeiende gewassen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a92fa3d8172b7163529041","versionStart":"2019-10-01","quote":"Voor nieuwe inrichtingen wordt het groenscherm aangeplant zodra de bouwwerken dat toelaten en het plantseizoen is aangebroken. Indien geen bouwwerken worden uitgevoerd , wordt het groenscherm aangeplant in het eerste plantseizoen dat bij de aanvang van de uitbating aansluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cda99383119161eb8159d99","versionStart":"2019-10-01","quote":"De in- en uitrit voor vrachtwagens is voldoende breed om geen gevaarlijke verkeerssituaties te creëren noch op het terrein, noch op de openbare weg."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."}],"actor":{"text":"Operator of an installation for the processing of waste classified under rubric 2 of the classification list (chapter 5.2, general provisions of section 5.2.1).","evidenceIds":["e1","e3","e5","e8"]},"action":{"text":"Place an entrance sign with the listed particulars, fence the installation and lock its gates outside opening hours, keep the truck entrance wide enough for safe traffic, and plant a green screen along the edges.","evidenceIds":["e1","e2","e3","e4","e5","e7"]},"conditions":[{"text":"Gates are open only under supervision of the operator or an authorised representative.","evidenceIds":["e4"]}],"exceptions":[{"text":"The environmental permit may provide otherwise for the sign, the fence and the green screen.","evidenceIds":["e1","e3","e5"]},{"text":"No sign is required when the installation only processes waste from the operator's own activities.","evidenceIds":["e1"]},{"text":"Section 5.2.1 does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list.","evidenceIds":["e9"]},{"text":"The conditions on fitting-out and infrastructure do not apply to the storage of waste, with a view to its regular removal, in the installation where the waste is produced.","evidenceIds":["e10"]}],"timing":[{"text":"For a new installation the green screen is planted as soon as the building works allow and the planting season has begun, or, without building works, in the first planting season after operation starts.","evidenceIds":["e6"]}],"quantities":[{"text":"Sign of at least 1 m²; fence about two metres high; green screen at least 5 m wide.","evidenceIds":["e1","e3","e5"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","Art. 5.2.2.1.4 § 3 (in this batch) disapplies § 2 and § 5 for mini recycling parks; other subsections of chapter 5.2 may contain further derogations that were not all read.","Read by the reviewer in the archived classification list (annex 1 of VLAREM II, version of 3 November 2026, source flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03): rubric 2.2.2, h) is the storage and mechanical treatment of waste from one specific construction and demolition site or road work, with at least 50% reused at the place of origin and at most one year of operation, so such a temporary site installation falls outside section 5.2.1 and under subsection 5.2.2.4bis. The heading of rubric 2 also says that provisional storage and sorting of waste at its place of production, with a view to organised regular removal, is not a waste-processing installation, and that for a producer who normally works at external locations the business seat counts as the place of production. A contractor's yard that stores, sorts or crushes waste beyond this (for example rubric 2.2.1 or 2.2.2, a) to g)) is covered; the classification of a given yard was not checked.","That art. 5.2.1.5 belongs to the conditions on 'inrichting en infrastructuur' named in art. 5.2.1.1 § 3 follows from the archive's table of contents, where arts. 5.2.1.4 and 5.2.1.5 stand under that heading; § 3 itself lists no article numbers.","LR5 improvement 2026-12-23: split into lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1 (§ 1, entrance sign), lk-ece72bb3-3c81-4257-ace6-45be766fdeb5 (§ 2, closure, fence, gates and lorry access) and lk-dc960576-2952-47ac-89d6-9a47adefe39e (§ 5, green screen), each with the derogations that apply to it; this record is kept unchanged as history.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining three paragraphs of art. 5.2.1.5 (§ 1 entrance sign, § 2 closure and access, § 5 green screen) that other articles of chapter 5.2 derogate from separately (for example arts. 5.2.2.1.4, § 3, 5.2.7.2, 5.2.2.3.2 and 5.2.2.11.2, § 3); two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-8ebda56fea8d39c3cbb668f1) asked for the split. Original meaning and history are kept.","successorIds":["lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1","lk-ece72bb3-3c81-4257-ace6-45be766fdeb5","lk-dc960576-2952-47ac-89d6-9a47adefe39e"]}}
```

## lk-9ffc0684-fd0c-4a10-bae5-292064a064e5

- inputSha256: `e3ed0d04c4d5aec85ac8a1fd1a8aa728783dfaf35788a4c0422af38d53d0c2b2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-60e856b825203c2499c1a6ca (context), flemish-vlarem-ii-1995/p-bfe8dc70fffdc298a6196367 (cited), flemish-vlarem-ii-1995/p-ffea21c4d6ecc23a912af8b6 (cited), flemish-vlarem-ii-1995/p-a9d58308e31938b5d26883c2 (cited), flemish-vlarem-ii-1995/p-a42832eb7d0ba2c6af4cd9d1 (cited), flemish-vlarem-ii-1995/p-9e2521cb198e07ef999e8b63 (cited), flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (cited), flemish-vlarem-ii-1995/p-b8685eeb55de17fb2d2ed40d (context), flemish-vlarem-ii-1995/p-5bc4d086a961c963c02852d6 (cited), flemish-vlarem-ii-1995/p-ae73106a0ead3f8fcaf584de (cited), flemish-vlarem-ii-1995/p-bf9610b2484b7f64d96050c4 (context), flemish-vlarem-ii-1995/p-012134435d7e24cba1f99a22 (context), flemish-vlarem-ii-1995/p-35c8dbd653b321e47cb0392e (cited), flemish-vlarem-ii-1995/p-54d653da8be10204fbb416a2 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ffc0684-fd0c-4a10-bae5-292064a064e5","kind":"obligation","title":"Environmental expert's certificate for gas installations and stores (VLAREM II art. 5.17.3.1.9 and art. 5.16.1.9): the certificate lists the checks and tests the expert performed, states unambiguously whether the installation meets the sectoral and special permit conditions and whether its layout or use endangers its proper operation, says for any shortcoming whether it may be used, by when it must be remedied and which interim precautions apply, and sets the date of the next examination; the installation may be used only if the certificate shows safe operation or shortcomings are being remedied within the term; the operator keeps each certificate until that of the second following examination is available; any repair, modification or welding on a gas tank subject to expert examinations needs the expert's prior written consent","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bfe8dc70fffdc298a6196367","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.9. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"1° de gedetailleerde opgave van de gedane controles en beproevingen, die de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen zelf heeft uitgevoerd alsmede van de hierbij gedane relevante vaststellingen;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"a) de installatie wel of niet voldoet aan de sectorale voorwaarden van deze afdeling , aan de bijzondere vergunningsvoorwaarden alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"4° bij een tekort: of de installatie al dan niet in werking mag gesteld werden en zo ja binnen welke termijn deze tekorten moeten verholpen worden en welke voorzorgsmaatregelen de exploitant dient te treffen om ondertussen een aanvaardbaar veiligheidspeil te waarborgen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"6° de termijn waarbinnen de inrichting aan een nieuw onderzoek moet onderworpen worden om in dienst te mogen blijven met in acht name van de maximumtermijnen vastgesteld in deze afdeling."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9d58308e31938b5d26883c2","versionStart":"2015-06-01","quote":"§2. De exploitant houdt elk door deze afdeling voorgeschreven attest van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen ter inzage van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a42832eb7d0ba2c6af4cd9d1","versionStart":"2015-06-01","quote":"mogen de desbetreffende installaties slechts in gebruik genomen of verder worden gebruikt indien uit het attest blijkt dat de goede en veilige werking van de installatie is gewaarborgd"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9e2521cb198e07ef999e8b63","versionStart":"2015-06-01","quote":"§4. Voor elke herstelling, het aanbrengen van iedere wijziging aan het reservoir en het lassen van bijhorigheden op een gasreservoir, die volgens deze afdeling aan onderzoeken door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen is onderworpen, is de voorafgaande schriftelijke toestemming vereist van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5bc4d086a961c963c02852d6","versionStart":"2014-10-04","quote":"ART. 5.16.1.9. (vanaf 2014-10-04)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae73106a0ead3f8fcaf584de","versionStart":"2014-10-04","quote":"a) de installatie wel of niet voldoet aan de sectorale voorwaarden van hoofdstuk 5.16 van titel II van het Vlarem, aan de bijzondere vergunningsvoorwaarden alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-35c8dbd653b321e47cb0392e","versionStart":"2014-10-04","quote":"moet het door dit hoofdstuk voorgeschreven onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal zijn uitgevoerd uiterlijk op 1 januari 2011."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0431ce45c05a7db852e35005","versionStart":"2015-06-01","quote":"wordt het onderzoek, vermeld in deze afdeling, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal uitgevoerd uiterlijk op 1 januari 2011."}],"actor":{"text":"The operator of a store of dangerous gases (section 5.17.3) or of a gas-handling installation (chapter 5.16), and the environmental expert in the discipline of containers for gases or dangerous substances.","evidenceIds":["e1","e9"]},"action":{"text":"Uses the installation only on a certificate of the expert that shows proper and safe operation (or with shortcomings remedied within the term set), keeps the certificates, and obtains the expert's prior written consent for repairs, modifications or welding on a gas tank.","evidenceIds":["e7","e6","e8"]},"conditions":[{"text":"The certificate details the checks and tests the expert performed and the findings, states unambiguously whether the installation meets the sectoral conditions, special permit conditions and other safety requirements, and for any shortcoming whether it may be used, by when it must be remedied and which interim precautions apply.","evidenceIds":["e2","e3","e10","e4"]}],"timing":[{"text":"The certificate sets the term within which the installation must be examined again, within the maximum terms of the section.","evidenceIds":["e5"]},{"text":"Certificates are kept available to the inspector at least until the certificate of the second following similar examination is available.","evidenceIds":["e6"]},{"text":"For installations permitted or notified on 1 January 2009 that needed no certificate under the rules of 1 January 2008, the first examination was due by 1 January 2011 (art. 5.16.1.9 § 5; the same rule is in art. 5.17.3.1.9 § 5).","evidenceIds":["e11","e12"]},{"text":"Article versions recorded as in force from 4 October 2014 (art. 5.16.1.9) and 1 June 2015 (art. 5.17.3.1.9).","evidenceIds":["e1","e9"]}],"limitations":["Research packages rq-79be8929fe8c0dcc36e3318e1e4949e9, rq-11ba9efd1e2caf6fe4afb1700dad08a3 (flemish-vlarem-ii-1995). Assigned passages p-35c8dbd653b321e47cb0392e, p-5bc4d086a961c963c02852d6, p-ae73106a0ead3f8fcaf584de, p-bfe8dc70fffdc298a6196367, p-ffea21c4d6ecc23a912af8b6; context passages p-9e2521cb198e07ef999e8b63, p-a42832eb7d0ba2c6af4cd9d1, p-a9d58308e31938b5d26883c2.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.16.1.9 (from 4 October 2014) and art. 5.17.3.1.9 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Art. 5.17.3.1.9 §§ 2-5 are context passages (p-a9d58308e31938b5d26883c2, p-a42832eb7d0ba2c6af4cd9d1, p-9e2521cb198e07ef999e8b63, p-0431ce45c05a7db852e35005), not assigned to this batch; the parallel paragraphs of art. 5.16.1.9 §§ 2-4 were read. Phase 2: the content and maximum terms of the examinations (art. 5.17.3.1.8, version from 23 February 2017: at least every five years, six for vacuum-insulated tanks, LPG tanks up to 13,000 l external only, internal every twenty years above 13,000 l) are now in lk-280bba18-b92b-4c0b-9e6d-8645a427f9d5; the LPG repair procedure and the expert's consent for modifications and welding (art. 5.17.3.3.12) are in lk-1e041aa8-6be6-4be1-8f17-9cb781c4da8a.","For Flie: the welding consent matters to a contractor's workers: welding on a gas tank subject to expert examination needs the expert's prior written consent. A work order for such a job could ask the office to attach that consent before work starts, as advice and never as a block. Certificates with their next-examination date can be stored as depot documents.","LR5 improvement 2026-12-23: split into lk-8cfdbb99-3019-4e0e-b5c3-2a3fa7ce6d47 (§ 1, content of the certificate), lk-defbef02-08c4-402a-a104-e3393c5f070f (§ 2, keeping the certificates), lk-a28aba0b-2bb1-4504-b33c-1c80f95545a1 (§ 3, use only on a favourable certificate, with the § 5 transitional rule) and lk-a8468d18-fcb7-4b9b-9cf4-19b9cbaaa9ee (§ 4, the expert's prior written consent for repairs, modifications and welding); this record is kept unchanged as history.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining four rules of arts. 5.17.3.1.9 and 5.16.1.9 with different actors and triggers (content of the expert's certificate, keeping certificates, use only on a favourable certificate, prior written consent for repairs and welding); two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-8ebda56fea8d39c3cbb668f1) asked for the split. Original meaning and history are kept.","successorIds":["lk-8cfdbb99-3019-4e0e-b5c3-2a3fa7ce6d47","lk-defbef02-08c4-402a-a104-e3393c5f070f","lk-a28aba0b-2bb1-4504-b33c-1c80f95545a1","lk-a8468d18-fcb7-4b9b-9cf4-19b9cbaaa9ee"]}}
```

## lk-dc960576-2952-47ac-89d6-9a47adefe39e

- inputSha256: `dc72e74854b2e38e57a22be95d115ecf5d6ec530c51c347354be3a487bb05bf1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7d83463bfcd1bb8bad820c6d (context), flemish-vlarem-ii-1995/p-eb88769fff4a1e5d194881d9 (cited), flemish-vlarem-ii-1995/p-1d4e18456919c84f890816a4 (context), flemish-vlarem-ii-1995/p-29eaa3b43345d0b0294f3119 (context), flemish-vlarem-ii-1995/p-71a92fa3d8172b7163529041 (cited), flemish-vlarem-ii-1995/p-01d658f061977259ea56b412 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context), flemish-vlarem-ii-1995/p-be1234e9a5ebb748a76f1e2c (context), flemish-vlarem-ii-1995/p-46c429cb0dc53b5e68d82258 (cited), flemish-vlarem-ii-1995/p-2ac7f84ab608666f916e98bb (context), flemish-vlarem-ii-1995/p-783ef937ceb5564dc2b2c54b (context), flemish-vlarem-ii-1995/p-0e6d832e1b3f19f7fdf3c6c4 (cited), flemish-vlarem-ii-1995/p-82289a705bd600c29446d272 (cited), flemish-vlarem-ii-1995/p-77429acdab900d1a1e5f00cd (context), flemish-vlarem-ii-1995/p-e8b14ca58aef362d6002d201 (context), flemish-vlarem-ii-1995/p-ad4420b8574e9971c7577416 (cited), flemish-vlarem-ii-1995/p-424e323952cb179ee04067eb (cited), flemish-vlarem-ii-1995/p-05b6664667a3b6df1bce17d5 (context), flemish-vlarem-ii-1995/p-af6b04fed955c0c8fdac7dae (context), flemish-vlarem-ii-1995/p-2888080a0056a5fe06800d1a (cited), flemish-vlarem-ii-1995/p-4f6f7a5c20fb22dd18b2511f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc960576-2952-47ac-89d6-9a47adefe39e","kind":"obligation","title":"VLAREM II art. 5.2.1.5 § 5 (waste-processing installations, version from 1 October 2019): unless the environmental permit provides otherwise, a green screen at least 5 m wide of native, densely growing low and tall plants is laid out along the edges of the installation; the operator takes the measures needed to obtain an efficient green screen as quickly as possible; for new installations it is planted as soon as the building works allow and the planting season has begun, or, without building works, in the first planting season following the start of operation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eb88769fff4a1e5d194881d9","versionStart":"2019-10-01","quote":"ART. 5.2.1.5. (vanaf 2019-10-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a92fa3d8172b7163529041","versionStart":"2019-10-01","quote":"Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt langsheen de randen van de inrichting een groenscherm van minstens 5m breedte aangelegd. Het groenscherm bestaat uit streekeigen laag- en hoogstammige dichtgroeiende gewassen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a92fa3d8172b7163529041","versionStart":"2019-10-01","quote":"De exploitant neemt de nodige maatregelen om zo snel mogelijk een efficiënt groenscherm te bekomen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a92fa3d8172b7163529041","versionStart":"2019-10-01","quote":"Voor nieuwe inrichtingen wordt het groenscherm aangeplant zodra de bouwwerken dat toelaten en het plantseizoen is aangebroken. Indien geen bouwwerken worden uitgevoerd , wordt het groenscherm aangeplant in het eerste plantseizoen dat bij de aanvang van de uitbating aansluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46c429cb0dc53b5e68d82258","versionStart":"2019-10-01","quote":"§3. In afwijking van de algemene bepalingen voor inrichtingen voor de verwerking van afvalstoffen zijn voor minirecyclageparken de volgende bepalingen niet van toepassing:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46c429cb0dc53b5e68d82258","versionStart":"2019-10-01","quote":"4° Artikel 5.2.1.5, § 5, inzake het groenscherm. Er wordt wel maximaal gestreefd naar de afscherming van het minirecyclagepark."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e6d832e1b3f19f7fdf3c6c4","versionStart":"2009-03-01","quote":"De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen, vermeld in de subrubrieken 2.2.3, a), b) en c) van de indelingslijst."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-82289a705bd600c29446d272","versionStart":"2009-03-01","quote":"In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad4420b8574e9971c7577416","versionStart":"2009-03-01","quote":"De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in de subrubriek 2.2.3, d) van de indelingslijst."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-424e323952cb179ee04067eb","versionStart":"2009-03-01","quote":"In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2888080a0056a5fe06800d1a","versionStart":"2017-02-23","quote":"Deze subafdeling is van toepassing op de inrichtingen die ingedeeld zijn in subrubriek 2.3.13 van de indelingslijst."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2888080a0056a5fe06800d1a","versionStart":"2017-02-23","quote":"De algemene voorwaarden, vermeld in artikel 5.2.1.2, § 2 en § 3, en artikel 5.2.1.5, zijn niet van toepassing op de inrichtingen die alleen afvalstoffen behandelen die afkomstig zijn van bedrijfseigen activiteiten."}],"actor":{"text":"Operator of an installation for the processing of waste classified under rubric 2 of the classification list (chapter 5.2, general provisions of section 5.2.1).","evidenceIds":["e2","e3","e5"]},"action":{"text":"Lay out along the edges of the installation a green screen at least 5 m wide of native, densely growing low and tall plants, and take the measures needed to obtain an efficient green screen as quickly as possible.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"The environmental permit may provide otherwise.","evidenceIds":["e2"]},{"text":"Section 5.2.1 does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list (art. 5.2.1.1, § 6).","evidenceIds":["e6"]},{"text":"The conditions on fitting-out and infrastructure (inrichting en infrastructuur) do not apply to the storage of waste, with a view to its regular removal, in the installation where the waste is produced (art. 5.2.1.1, § 3).","evidenceIds":["e7"]},{"text":"Art. 5.2.1.5, § 5 does not apply to mini recycling parks, although screening of the park is to be pursued as far as possible (art. 5.2.2.1.4, § 3, 4°).","evidenceIds":["e8","e9"]},{"text":"No green screen is required for class 3 installations of subrubrics 2.2.3, a), b) and c) (art. 5.2.2.3.2, with the scope of art. 5.2.2.3.1) or of subrubric 2.2.3, d) (art. 5.2.2.3bis.2, with the scope of art. 5.2.2.3bis.1).","evidenceIds":["e10","e11","e12","e13"]},{"text":"Art. 5.2.1.5 does not apply to installations of subrubric 2.3.13 (infectious waste) that only treat waste from their own activities (art. 5.2.2.13.1, third subparagraph).","evidenceIds":["e14","e15"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e1"]},{"text":"For a new installation the green screen is planted as soon as the building works allow and the planting season has begun, or, without building works, in the first planting season following the start of operation.","evidenceIds":["e4"]}],"quantities":[{"text":"Green screen at least 5 m wide.","evidenceIds":["e2"]}],"limitations":["Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.2.1.5 in the version from 1 October 2019 with an open end date and no later or future version (table of contents, p-d4a64f7bd392384aa5f16d46), and its text of the article is identical to the archived copy quoted here (SHA-256 1acee144…). A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read.","Read by the reviewer in the archived classification list (annex 1 of VLAREM II, version of 3 November 2026, source flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03): rubric 2.2.2, h) is the storage and mechanical treatment of waste from one specific construction and demolition site or road work, with at least 50% reused at the place of origin and at most one year of operation, so such a temporary site installation falls outside section 5.2.1 and under subsection 5.2.2.4bis. The heading of rubric 2 also says that provisional storage and sorting of waste at its place of production, with a view to organised regular removal, is not a waste-processing installation, and that for a producer who normally works at external locations the business seat counts as the place of production. A contractor's yard that stores, sorts or crushes waste beyond this (for example rubric 2.2.1 or 2.2.2, a) to g)) is covered; the classification of a given yard was not checked.","That art. 5.2.1.5 belongs to the conditions on 'inrichting en infrastructuur' named in art. 5.2.1.1 § 3 follows from the archive's table of contents, where arts. 5.2.1.4 and 5.2.1.5 stand under that heading; § 3 itself lists no article numbers.","The derogations listed are those found by searching the archived VLAREM II text for references to art. 5.2.1.5 and for the word 'groenscherm'; derogations worded otherwise, and permit-specific conditions, were not searched. Arts. 5.2.2.1.4 (version from 1 October 2019), 5.2.2.3.2 and 5.2.2.3bis.2 (from 1 March 2009) and 5.2.2.13.1 (from 23 February 2017) are listed with an open end in the Codex copy of 13 December 2026 (p-1efe0dbeae2bb6c8776a0f64, p-a6ec25de4c83f0973c03d365, p-e50e2d8cfa42e797880b1c6b, p-32781464100b82bf001d7c40). The existing exception records lk-82289a70-5bd6-40c2-a446-d272a7c49b16 (art. 5.2.2.3.2) and lk-424e3239-52cb-479e-a040-67eba7c49b19 (art. 5.2.2.3bis.2) have no typed link to this record and were not edited here.","LR5 improvement 2026-12-23: split from the compound record lk-9f96830e-4058-4c61-adb4-f1f971ec429d, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) found joined three paragraphs of art. 5.2.1.5 that other articles of chapter 5.2 derogate from separately; this record states § 5 (the green screen). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9f96830e-4058-4c61-adb4-f1f971ec429d","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: art. 5.2.1.5, § 5 (green screen)."}]}
```

## lk-e27b644b-d2d5-48c6-ab60-229cafd9633e

- inputSha256: `6a94b4d37387abcac43d7aa4e9078c7282d647648a4e7886f899d8e2c11331a5`
- dependencyDigests: `{"lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be": "5e53a6bce82af96907e7acd519345202a6e8003644c82d38a2261cbb4ba8e55f"}`
- passages: flemish-vlarem-ii-1995/p-5de6622e78f87d177e2373dd (context), flemish-vlarem-ii-1995/p-20c18d93c7eb9423bb9dad51 (cited), flemish-vlarem-ii-1995/p-d0b761213e52dbe9459354ca (context), flemish-vlarem-ii-1995/p-a212a2242eb578072d9cc995 (context), flemish-vlarem-ii-1995/p-b6ab68ec5b9a37883d709caf (cited), flemish-vlarem-ii-1995/p-3b4c56c273ebedf1806dface (context), flemish-vlarem-ii-1995/p-a13f0d5d316d3e7889767ba3 (context), flemish-vlarem-ii-1995/p-be34f758add79b8a9acbefd7 (cited), flemish-vlarem-ii-1995/p-f944a07956ca007ccff8f119 (context), flemish-vlarem-ii-1995/p-fcef8027ca7ba6b9d12538aa (context), flemish-vlarem-ii-1995/p-04520f92d1dcb01a7a7d1822 (cited), flemish-vlarem-ii-1995/p-d015b3353cb10402ca09004f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e27b644b-d2d5-48c6-ab60-229cafd9633e","kind":"exception","title":"VLAREM II arts. 5.6.1.2.8 § 3, first subparagraph, and 5.17.4.2.8 § 3, first subparagraph (underground tanks, versions from 1 January 2025): for tanks outside water-catchment areas and protection zones, the inspection periods of §§ 1 and 2 may be departed from when a control method is used that allows the tank's quality state and remaining minimum service life to be estimated; the method and the criteria for setting the maximum term for re-inspection are recognised by the Environment department competent for the environmental permit, and it must also be shown that the method serves as a basis for preventing the environmental damage that can arise from the first inspection with it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-20c18d93c7eb9423bb9dad51","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.8. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ab68ec5b9a37883d709caf","versionStart":"2025-01-01","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be34f758add79b8a9acbefd7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.8. (vanaf 2025-01-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04520f92d1dcb01a7a7d1822","versionStart":"2025-01-01","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem."}],"actor":{"text":"Applies to classified underground tanks for flammable or dangerous liquids located outside water-catchment areas and protection zones; the paragraph names no actor. It qualifies the periodic inspections of §§ 1 and 2, which the operator must have carried out.","evidenceIds":["e2","e4"]},"action":{"text":"The inspection periods of §§ 1 and 2 may be departed from when a control method is used that allows the tank's quality state and remaining minimum service life to be estimated.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The tank lies outside water-catchment areas and protection zones.","evidenceIds":["e2","e4"]},{"text":"The control method and the associated criteria for determining the maximum term for re-inspection are recognised by the Environment department competent for the environmental permit.","evidenceIds":["e2","e4"]},{"text":"In addition it is shown that the control method serves as a basis for preventing the environmental damage that can arise from the first inspection with this system.","evidenceIds":["e2","e4"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e3"]}],"limitations":["Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.6.1.2.8 and 5.17.4.2.8 in the version from 1 January 2025 with an open end date and no later or future version (table of contents, p-6cf065d4707699eace3f6f04 and p-39b4abca03006c1a136b1289), and its text of both articles is identical to the archived copy quoted here (SHA-256 1acee144…). A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The periodic inspections and their periods (§§ 1 and 2) are stated in lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be; this record is linked to it as an exception. Which control methods have been recognised, and the maximum re-inspection terms set under them, are not in the archived texts and stay unknown.","LR5 improvement 2026-12-23: split from the compound record lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) found joined this deviation from the inspection periods with the separate rule on the date of definitive decommissioning; this record states the deviation only. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-99725d9a-a75f-4ef8-b593-52e9f5f94850","evidenceIds":["e2","e4"],"note":"Atomic successor: § 3, first subparagraph (deviation from the inspection periods)."},{"type":"EXCEPTION_TO","target":"lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be","evidenceIds":["e2","e4"],"note":"§ 3, first subparagraph, allows a departure from the periods of §§ 1 and 2 ('van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden')."}]}
```

## lk-eab0b1ae-b989-4301-9842-c682606425dd

- inputSha256: `294b77ea03800e9abe5b9de93f1d5c8fa6b5339622c041dd5eb3a61c3ca2a07d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c2b1588c5d46554f59dd24b2 (context), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (cited), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eab0b1ae-b989-4301-9842-c682606425dd","kind":"deadline","title":"VLAREM II art. 5.17.4.2.10, fourth subparagraph, last sentence (underground tanks for dangerous liquids, section 5.17.4, version from 1 January 2025): within fourteen days after a red sticker or plate has been fixed, the recognised environmental expert, competent expert or fuel-oil technician reports it to the supervisor and, for tanks in a water-catchment area or a protection zone of type I, II or III of groundwater abstractions for public water supply, also to the drinking-water company concerned; not for short-term storage linked to transport","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c7e271f764e626da1757b8b","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.10. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c7e271f764e626da1757b8b","versionStart":"2025-01-01","quote":"Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."}],"actor":{"text":"The recognised environmental expert, the competent expert or the fuel-oil technician ('stookolietechnicus') who fixed the red sticker or plate.","evidenceIds":["e2"]},"action":{"text":"Reports the red sticker or plate to the supervisor ('toezichthouder') and, for tanks in the zones named, also to the drinking-water company concerned.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.17.4 applies to installations of rubric 17 of the classification list in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1); subsection 5.17.4.2 covers underground tanks.","evidenceIds":["e3"]},{"text":"Trigger: a red sticker or plate has been fixed on the filling pipe.","evidenceIds":["e2"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the regulation; stores in ports, along quays or in railway yards intended for regular short-term storage of such products are subject to it (art. 5.17.4.1.2, § 2).","evidenceIds":["e4","e5"]}],"timing":[{"text":"Within fourteen days after the red label is fixed; the text does not say calendar or working days. Article version from 1 January 2025.","evidenceIds":["e2","e1"]}],"quantities":[{"text":"Fourteen days.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), arts. 5.17.4.2.9 and 5.17.4.2.10 in the version 'vanaf 2025-01-01', the only version in that copy; arts. 5.17.4.1.1 and 5.17.4.1.2 in the version from 1 June 2015. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists the same single version of arts. 5.17.4.2.9 and 5.17.4.2.10, word for word identical, with no later or future version; force rests on the Codex consolidation, and the Official Gazette texts of the amending decrees were not read.","Related records: the same scheme for rubric 6.4 flammable-liquid tanks is in lk-a0888021-6403-43ae-83e1-749d1579abbf (certificate and label), lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7 (filling), lk-fd6e9078-6892-493a-b203-699c6da3542e (operator repair) and lk-cad9d7c1-4abe-4433-bcb2-a386c7014171 (fourteen-day report), successors of lk-6fdadc6a-677f-4814-8051-e6d010cd6126; for above-ground dangerous-liquid tanks in lk-b612e91d-7b40-4bba-9656-5408b25c81a5, lk-0398cacc-5802-4960-892e-c7904b2fd767 and lk-9681c676-b22c-49f5-af7f-06c5a89f0b18, successors of lk-9ade937a-2bd6-4335-a24d-b09763fd62d7. Groups 1, 2 and 3 of dangerous liquids are defined in art. 1.1.2, not re-read; whether a given tank is classified was not verified.","The text does not say in what form the report is made, nor who the 'toezichthouder' is in a given case; both are left open. The certificate and label are in lk-c399b58e-eb94-47cb-bf9f-6120fcf2d3d8, the filling rules in lk-d748098d-df57-4086-a939-c7f74bf241fb and the operator's repair duty in lk-09a077de-7999-4309-b7c2-02f3d6a870f8.","For Flie: an office record could hold the label colour and next-check month as read from the tank; Flie must not decide the colour, tell a driver a tank may be filled, or block a worker.","LR5 improvement 2026-12-23: split from the compound record lk-6384ae63-20f5-42c1-bdef-fa16c03fe4c7, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d) found joined duties with different actors, triggers and recipients (certificate and label, filling rules by label colour, operator repair after a red label, expert's fourteen-day report); this record states the expert's fourteen-day report of a red label, with the scope of art. 5.17.4.1.1 and the transport exclusion of art. 5.17.4.1.2, § 2. Quotations re-read in the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6384ae63-20f5-42c1-bdef-fa16c03fe4c7","evidenceIds":["e2"],"note":"Atomic successor: art. 5.17.4.2.10, the expert's fourteen-day report of a red label."}]}
```

## lk-ece72bb3-3c81-4257-ace6-45be766fdeb5

- inputSha256: `d244672b2521b4e3409899a7800f3a398d6140b2492220c2d95f7fd6eb5486eb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7d83463bfcd1bb8bad820c6d (context), flemish-vlarem-ii-1995/p-eb88769fff4a1e5d194881d9 (cited), flemish-vlarem-ii-1995/p-1d4e18456919c84f890816a4 (context), flemish-vlarem-ii-1995/p-1cda99383119161eb8159d99 (cited), flemish-vlarem-ii-1995/p-36fccfbded8b75a318dcee6c (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context), flemish-vlarem-ii-1995/p-be1234e9a5ebb748a76f1e2c (context), flemish-vlarem-ii-1995/p-46c429cb0dc53b5e68d82258 (cited), flemish-vlarem-ii-1995/p-2ac7f84ab608666f916e98bb (context), flemish-vlarem-ii-1995/p-f2e96759510dad01f98391ed (context), flemish-vlarem-ii-1995/p-d063c725ad43ce4e40f3d17a (cited), flemish-vlarem-ii-1995/p-9f8b6dc7f0493ad91ad1f613 (context), flemish-vlarem-ii-1995/p-af6b04fed955c0c8fdac7dae (context), flemish-vlarem-ii-1995/p-2888080a0056a5fe06800d1a (cited), flemish-vlarem-ii-1995/p-4f6f7a5c20fb22dd18b2511f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ece72bb3-3c81-4257-ace6-45be766fdeb5","kind":"obligation","title":"VLAREM II art. 5.2.1.5 § 2 (waste-processing installations, version from 1 October 2019): the installation must be inaccessible to unauthorised persons; unless the environmental permit provides otherwise it is enclosed by a sturdy fence about two metres high; all access roads are closed by a gate; the entrance and exit for lorries are wide enough not to create dangerous traffic situations on the site or on the public road; the gates are kept open only under the supervision of the operator or an authorised representative and are locked outside normal opening hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eb88769fff4a1e5d194881d9","versionStart":"2019-10-01","quote":"ART. 5.2.1.5. (vanaf 2019-10-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cda99383119161eb8159d99","versionStart":"2019-10-01","quote":"De inrichting dient ontoegankelijk te zijn voor onbevoegden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt de inrichting omheind met een stevige en voldoende ongeveer twee meter hoge afsluiting. Alle toegangswegen tot de inrichting worden met een poort afgesloten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cda99383119161eb8159d99","versionStart":"2019-10-01","quote":"De in- en uitrit voor vrachtwagens is voldoende breed om geen gevaarlijke verkeerssituaties te creëren noch op het terrein, noch op de openbare weg."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cda99383119161eb8159d99","versionStart":"2019-10-01","quote":"De poorten worden enkel open gehouden onder toezicht van de exploitant of zijn bevoegde afgevaardigde. Buiten de normale openingsuren worden de poorten op slot gehouden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46c429cb0dc53b5e68d82258","versionStart":"2019-10-01","quote":"§3. In afwijking van de algemene bepalingen voor inrichtingen voor de verwerking van afvalstoffen zijn voor minirecyclageparken de volgende bepalingen niet van toepassing:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46c429cb0dc53b5e68d82258","versionStart":"2019-10-01","quote":"2° Artikel 5.2.1.5, § 2, inzake de toegankelijkheid en verkeersveiligheid van de inrichting;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d063c725ad43ce4e40f3d17a","versionStart":"2012-03-31","quote":"Ook artikel 5.2.1.5, § 1 en § 2, zijn niet van toepassing op dierenbegraafplaatsen."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2888080a0056a5fe06800d1a","versionStart":"2017-02-23","quote":"Deze subafdeling is van toepassing op de inrichtingen die ingedeeld zijn in subrubriek 2.3.13 van de indelingslijst."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2888080a0056a5fe06800d1a","versionStart":"2017-02-23","quote":"De algemene voorwaarden, vermeld in artikel 5.2.1.2, § 2 en § 3, en artikel 5.2.1.5, zijn niet van toepassing op de inrichtingen die alleen afvalstoffen behandelen die afkomstig zijn van bedrijfseigen activiteiten."}],"actor":{"text":"Operator of an installation for the processing of waste classified under rubric 2 of the classification list (chapter 5.2, general provisions of section 5.2.1).","evidenceIds":["e2","e4","e5"]},"action":{"text":"Keep the installation inaccessible to unauthorised persons: fence it, close all access roads with a gate, keep the lorry entrance and exit wide enough for safe traffic, and keep the gates open only under supervision and locked outside normal opening hours.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The gates are kept open only under the supervision of the operator or an authorised representative.","evidenceIds":["e4"]}],"exceptions":[{"text":"The environmental permit may provide otherwise for the fence.","evidenceIds":["e2"]},{"text":"Section 5.2.1 does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list (art. 5.2.1.1, § 6).","evidenceIds":["e6"]},{"text":"The conditions on fitting-out and infrastructure (inrichting en infrastructuur) do not apply to the storage of waste, with a view to its regular removal, in the installation where the waste is produced (art. 5.2.1.1, § 3).","evidenceIds":["e7"]},{"text":"Art. 5.2.1.5, § 2 does not apply to mini recycling parks (art. 5.2.2.1.4, § 3, 2°).","evidenceIds":["e8","e9"]},{"text":"Art. 5.2.1.5, §§ 1 and 2, do not apply to animal cemeteries (art. 5.2.7.2).","evidenceIds":["e10"]},{"text":"Art. 5.2.1.5 does not apply to installations of subrubric 2.3.13 (infectious waste) that only treat waste from their own activities (art. 5.2.2.13.1, third subparagraph).","evidenceIds":["e11","e12"]}],"timing":[{"text":"Article version from 1 October 2019; the gates are locked outside normal opening hours.","evidenceIds":["e1","e4"]}],"quantities":[{"text":"Fence about two metres high.","evidenceIds":["e2"]}],"limitations":["Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.2.1.5 in the version from 1 October 2019 with an open end date and no later or future version (table of contents, p-d4a64f7bd392384aa5f16d46), and its text of the article is identical to the archived copy quoted here (SHA-256 1acee144…). A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read.","Read by the reviewer in the archived classification list (annex 1 of VLAREM II, version of 3 November 2026, source flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03): rubric 2.2.2, h) is the storage and mechanical treatment of waste from one specific construction and demolition site or road work, with at least 50% reused at the place of origin and at most one year of operation, so such a temporary site installation falls outside section 5.2.1 and under subsection 5.2.2.4bis. The heading of rubric 2 also says that provisional storage and sorting of waste at its place of production, with a view to organised regular removal, is not a waste-processing installation, and that for a producer who normally works at external locations the business seat counts as the place of production. A contractor's yard that stores, sorts or crushes waste beyond this (for example rubric 2.2.1 or 2.2.2, a) to g)) is covered; the classification of a given yard was not checked.","That art. 5.2.1.5 belongs to the conditions on 'inrichting en infrastructuur' named in art. 5.2.1.1 § 3 follows from the archive's table of contents, where arts. 5.2.1.4 and 5.2.1.5 stand under that heading; § 3 itself lists no article numbers.","The derogations listed are those found by searching the archived VLAREM II text for references to art. 5.2.1.5; derogations worded without that reference, and permit-specific conditions, were not searched. Arts. 5.2.2.1.4 (version from 1 October 2019), 5.2.7.2 (from 31 March 2012) and 5.2.2.13.1 (from 23 February 2017) are listed with an open end in the Codex copy of 13 December 2026 (p-1efe0dbeae2bb6c8776a0f64, p-66200e048a640e2254cbcc43, p-32781464100b82bf001d7c40).","LR5 improvement 2026-12-23: split from the compound record lk-9f96830e-4058-4c61-adb4-f1f971ec429d, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) found joined three paragraphs of art. 5.2.1.5 that other articles of chapter 5.2 derogate from separately; this record states § 2 (closure, fence, gates and lorry access). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9f96830e-4058-4c61-adb4-f1f971ec429d","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: art. 5.2.1.5, § 2 (closure, fence, gates and lorry access)."}]}
```

## lk-eeb5571d-c9fe-4113-a95e-64b13acde096

- inputSha256: `a50824a5256c485f4b7c66b720560b792e4e25e1d19949b523e2b137e2315bb7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9394f3dcd2d465bc22b58fdc (context), flemish-vlarem-ii-1995/p-4ce6a96f227813279c4c5d42 (cited), flemish-vlarem-ii-1995/p-d43225701d011130d74ead4c (cited), flemish-vlarem-ii-1995/p-8ebfced2e761c6e9bc7b8a58 (cited), flemish-vlarem-ii-1995/p-e8448aba6c102db380061212 (context), flemish-vlarem-ii-1995/p-df3169f40aa954844459463c (context), flemish-vlarem-ii-1995/p-21738c00dcb7662a02e1193b (cited), flemish-vlarem-ii-1995/p-e1792b638f9a25af1c84645e (cited), flemish-vlarem-ii-1995/p-9a9ca853e71ca12902216ac6 (cited), flemish-vlarem-ii-1995/p-b8378bec699a701a62f7a188 (cited), flemish-vlarem-ii-1995/p-5747bc46679de8f31a8266e5 (context), flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (context), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (cited), flemish-vlarem-ii-1995/p-45297ed4abecc1046b30513c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eeb5571d-c9fe-4113-a95e-64b13acde096","kind":"obligation","title":"VLAREM II art. 4.5.4.1 §§ 1-3 (existing class 1 or 2 installations, version from 23 February 2017), with annexes 4.5.2 and 4.5.3: when a limited acoustic study finds an excess of the guide values of annex 4.5.4, 4.5.5 and/or 2.2.2 caused by the installation, the supervisor may require a full acoustic study at the operator's cost; if the full study shows the specific noise in the open air exceeds the annex 4.5.4 guide value by 10 dB(A) or more, the operator must draw up and carry out a remediation plan under annex 4.5.3 at its own cost; if the excess is less than 10 dB(A), the permitting authority may impose one; not during the actual construction, demolition or road works (art. 4.5.1.1, § 2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ce6a96f227813279c4c5d42","versionStart":"2017-02-23","quote":"§ 1. Indien volgens een beperkt akoestisch onderzoek een door de inrichting veroorzaakte overschrijding van de in bijlage 4.5.4, 4.5.5 en/of bijlage 2.2.2 bij dit besluit bepaalde richtwaarden wordt vastgesteld, kan de toezichthouder de exploitant(en) verplichten tot uitvoering van een volledig akoestisch onderzoek en dit op kosten van de exploitant(en)."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ce6a96f227813279c4c5d42","versionStart":"2017-02-23","quote":"kan de toezichthouder de exploitant(en) verplichten tot uitvoering van een volledig akoestisch onderzoek en dit op kosten van de exploitant(en)."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d43225701d011130d74ead4c","versionStart":"2017-02-23","quote":"§ 2. Indien het volledige akoestische onderzoek, bedoeld in § 1, uitwijst dat het specifieke geluid in open lucht voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bedoelde richtwaarde met 10 dB(A) of meer overschrijdt, moet(en) de exploitant(en) van de betrokken inrichting(en) op zijn (hun) kosten een saneringsplan opstellen en uitvoeren overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ebfced2e761c6e9bc7b8a58","versionStart":"2017-02-23","quote":"de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden met minder dan 10 dB(A) overschrijdt, kan de vergunningverlenende overheid"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ebfced2e761c6e9bc7b8a58","versionStart":"2017-02-23","quote":"een saneringsplan ter uitvoering opleggen overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21738c00dcb7662a02e1193b","versionStart":"2017-02-23","quote":"Een volledig akoestisch onderzoek wordt uitgevoerd door een milieudeskundige, erkend in de discipline geluid en trillingen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21738c00dcb7662a02e1193b","versionStart":"2017-02-23","quote":"Het volledige akoestische onderzoek wordt door de exploitant in drie exemplaren toegestuurd aan de vergunningverlenende overheid, die het ter beoordeling en goedkeuring voorlegt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9a9ca853e71ca12902216ac6","versionStart":"2017-02-23","quote":"Het saneringsplan of ontwerp-saneringsplan wordt opgesteld in overleg met een milieudeskundige, erkend in de discipline geluid en trillingen. Het wordt ondertekend door deze milieudeskundige en de exploitant die zich hierdoor akkoord verklaart met de inhoud."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9a9ca853e71ca12902216ac6","versionStart":"2017-02-23","quote":"Het saneringsplan wordt door de exploitant in drie exemplaren toegestuurd aan de vergunningverlenende overheid"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8378bec699a701a62f7a188","versionStart":"2017-02-23","quote":"Na de beoordeling en de goedkeuring, bedoeld in artikel 2 van deze bijlage, vat de exploitant de uitvoering van het saneringsplan onmiddellijk aan."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1792b638f9a25af1c84645e","versionStart":"2017-02-23","quote":"Het bevat eveneens een voorstel betreffende de uitvoeringstermijnen van de voorgestelde saneringsmaatregelen."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d9444f521eefa692a5278f7","versionStart":"2022-11-26","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."}],"actor":{"text":"The operator of an existing classified installation of class 1 or 2 (section 4.5.4 of VLAREM II).","evidenceIds":["e3"]},"action":{"text":"Draws up and carries out, at its own cost, a remediation plan under annex 4.5.3 when a full acoustic study shows that the specific noise in the open air exceeds the annex 4.5.4 guide value by 10 dB(A) or more.","evidenceIds":["e3"]},"conditions":[{"text":"The full acoustic study may be required by the supervisor (toezichthouder), at the operator's cost, after a limited acoustic study finds an excess, caused by the installation, of the guide values of annex 4.5.4, 4.5.5 and/or annex 2.2.2.","evidenceIds":["e1","e2"]},{"text":"If the excess is less than 10 dB(A), the permitting authority may impose a remediation plan (on advice of the environment department and, for class 2, the municipal environment service).","evidenceIds":["e4","e5"]},{"text":"Annex 4.5.2: the full acoustic study is carried out by an environmental expert recognised in the discipline noise and vibrations and sent by the operator in three copies to the permitting authority for assessment and approval.","evidenceIds":["e6","e7"]},{"text":"Annex 4.5.3: the remediation plan is drawn up with such an expert, signed by the expert and the operator, contains a proposal for implementation deadlines, and is sent in three copies to the permitting authority.","evidenceIds":["e8","e9","e11"]}],"exceptions":[{"text":"Art. 4.5.1.1, § 2 (version from 26 November 2022): sections 4.5.2 to 4.5.5 apply unless this decree makes other provisions for certain categories of installations, and not during the actual construction, demolition or road works ('uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken').","evidenceIds":["e12"]}],"timing":[{"text":"After assessment and approval, the operator starts carrying out the remediation plan immediately.","evidenceIds":["e10"]}],"quantities":[{"text":"Excess of 10 dB(A) or more over the annex 4.5.4 guide value: remediation plan mandatory; less than 10 dB(A): remediation plan possible.","evidenceIds":["e3","e4"]}],"limitations":["Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.5.4.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.5.4.1 and of annexes 4.5.2 and 4.5.3 (all from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.5.4.1 or annexes 4.5.2 and 4.5.3. The versions from 23 February 2017 come from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 239 (p-5d1edbf265ace02c524795bd) renames the advising division in art. 4.5.4.1 § 3 and replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in § 4, third paragraph, and its arts. 533 and 534 (p-c5c343945f33c9a3b43a10ec, p-fd68d876f2c4bd7be0b79790) rename the division in art. 2 of annexes 4.5.2 and 4.5.3. The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","Force check: the later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists the same single versions of art. 4.5.4.1 (from 23 February 2017) and art. 4.5.1.1 (from 26 November 2022), word for word identical; the Official Gazette texts were not read.","Scope: existing classified installations of class 1 or 2 only (section 4.5.4). Whether a company's yard, workshop or crushing installation is class 1 or 2 depends on the classification list (annex 1) and its permit; which works count as 'eigenlijke bouw-, sloop- of wegenwerken' is not concluded.","§ 5 of art. 4.5.4.1 (p-6944328d13c8ad2c885655ad, read) applies the annex 4.5.5 guide values to open-air noise of an incidental, fluctuating, intermittent or impulsive character; it is not claimed here. Annexes 4.5.2 (p-df3169f40aa954844459463c, p-21738c00dcb7662a02e1193b) and 4.5.3 (p-e1792b638f9a25af1c84645e, p-9a9ca853e71ca12902216ac6, p-b8378bec699a701a62f7a188) were read; the minimum content of the study (art. 1 of annex 4.5.2) is not repeated here.","The indoor-noise duty of § 4 is a separate record, lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a.","For Flie: Flie may at most hold the permit, any acoustic study and a remediation-plan deadline as documents and dates the office enters; it must not assess noise compliance.","LR5 improvement 2026-12-23: split from the compound record lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d) found joined the remediation-plan procedure of §§ 1 to 3 with the independent indoor-noise duty of § 4; this record states §§ 1 to 3 with annexes 4.5.2 and 4.5.3, with the scope exclusion of art. 4.5.1.1, § 2 for the actual construction, demolition or road works. Quotations re-read in the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d","evidenceIds":["e1","e3","e4"],"note":"Atomic successor: art. 4.5.4.1 §§ 1-3, full acoustic study and remediation plan for existing class 1 or 2 installations."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-5de6622e78f87d177e2373dd (context by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd, lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
ART. 5.6.1.2.7. (vanaf 2025-01-01)
Vóór het plaatsen van de houder, hetzij rechtstreeks in de grond, hetzij in een groeve, wordt gecontroleerd of de houder en in voorkomend geval ook de groeve, beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° in voorkomend geval, de kathodische bescherming;
6° in voorkomend geval, de vloeistofdichte piste;
7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.6.1.2.8, §2, derde lid, 5°.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
Voormelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag brandbare vloeistoffen, bestemd voor de verwarming van gebouwen van een erkend technicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-20c18d93c7eb9423bb9dad51 (cited by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd, lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
ART. 5.6.1.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d0b761213e52dbe9459354ca (context by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd, lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden, wordt de installatie onderworpen aan een beperkt onderzoek. Dat beperkte onderzoek omvat de volgende elementen als die relevant zijn:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;
3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, conform artikel 5.6.1.2.8, §2, 5°, uitgevoerd;
4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4);
5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;
6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;
7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;
8° een dichtheidsbeproeving conform punt 5° van paragraaf 2 van dit artikel op de houders, vermeld in artikel 5.6.1.2.11, §5.
9° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-a212a2242eb578072d9cc995 (context by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd, lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen.
In afwijking van het eerste lid wordt de installatie onderworpen aan een algemeen onderzoek tijdens de kortste van de volgende de periodes voor alle houders die gebouwd zijn vanaf 1 januari 2025:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen;
3° ten minste om een periode van 50% van de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:
1° het beperkte onderzoek, vermeld in paragraaf 1;
2° de staat van de binnenwand bij een vastgestelde belangrijke aanwezigheid van water of slib. Als een inwendige inspectie vereist is, wordt de houder inwendig gereinigd. Als dat technisch mogelijk is, worden de binnenwand en de inwendige delen van de houder onderzocht en wordt, waar dat nodig is, een niet-destructief onderzoek uitgevoerd om de wanddikte van de houder te bepalen;
3° de staat van de buitenbekleding, als dat technisch mogelijk is en zonder dat de houder daarvoor moet worden blootgelegd;
4° in geval van de situatie, vermeld in artikel 5.6.1.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-b6ab68ec5b9a37883d709caf (cited by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd, lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13.
```

### flemish-vlarem-ii-1995 p-3b4c56c273ebedf1806dface (context by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd, lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van brandbare vloeistoffen, bestemd voor de verwarming van gebouwen, door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-a13f0d5d316d3e7889767ba3 (context by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd, lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
ART. 5.17.4.2.7. (vanaf 2025-01-01)
Vóór het plaatsen van de houder, hetzij rechtstreeks in de grond, hetzij in een groeve, wordt gecontroleerd of de houder en in voorkomend geval ook de groeve, beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° in voorkomend geval, de kathodische bescherming;
6° in voorkomend geval, de vloeistofdichte piste;
7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Vermelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2, bestemd voor de verwarming van gebouwen van een erkende stookolietechnicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.17.4.2.8, §2, derde lid, 5°.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
```

### flemish-vlarem-ii-1995 p-be34f758add79b8a9acbefd7 (cited by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd, lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
ART. 5.17.4.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f944a07956ca007ccff8f119 (context by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd, lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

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

### flemish-vlarem-ii-1995 p-fcef8027ca7ba6b9d12538aa (context by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd, lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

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

### flemish-vlarem-ii-1995 p-04520f92d1dcb01a7a7d1822 (cited by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd, lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13.
```

### flemish-vlarem-ii-1995 p-d015b3353cb10402ca09004f (context by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd, lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-7d83463bfcd1bb8bad820c6d (context by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
ART. 4.7.0.3. (vanaf 2019-10-01)
Voor de emissies in de lucht en de afvalwaterlozingen gelden inzonderheid respectievelijk de bepalingen:
1° afvalwaterlozingen die asbest bevatten zijn verboden. Het afvalwater mag geen meetbare asbestvezels bevatten, zoals bepaald conform bijlage 4.4.5, A;
2° artikel 4, § 4, van bijlage 4.2.5.2, en bijlage 4.4.5, A, voor de meetmethoden voor de lozing van afvalwater;
3° van artikel 4.4.3.1 en de bijlage 4.4.2 voor wat de grenswaarden voor de emissies in de lucht betreft;
4° van artikel 4.4.4.1 en de bijlagen 4.4.3 en 4.4.4 en 4.4.5.B voor wat de meetverplichtingen en de meetmethode voor de emissies in de lucht betreft. (ing. B.V.R. 24 maart 1998, art. 8, I: 30 april 1998) ]
```

### flemish-vlarem-ii-1995 p-eb88769fff4a1e5d194881d9 (cited by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-9f96830e-4058-4c61-adb4-f1f971ec429d, lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
ART. 5.2.1.5. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-1d4e18456919c84f890816a4 (cited by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-9f96830e-4058-4c61-adb4-f1f971ec429d, lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
§ 1. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en behalve in het geval dat in de inrichting uitsluitend afvalstoffen afkomstig van de eigen bedrijfsactiviteiten worden verwerkt, wordt bij de ingang van de inrichting een uithangbord van minstens 1 m² grootte aangebracht waarop duidelijk leesbaar volgende vermeldingen voorkomen:
1° de aard van de inrichting;
2° de naam, het adres en het telefoonnummer van de exploitant;
3° de vervaldatum van de vergunning: "vergund tot ...";
4° de normale openingsuren;
5° het adres en het telefoonnummer van de toezichthoudende overheid;
6° bij brand of onheil: telefoonnummer brandweer.
```

### flemish-vlarem-ii-1995 p-1cda99383119161eb8159d99 (cited by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-9f96830e-4058-4c61-adb4-f1f971ec429d, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
§ 2. De inrichting dient ontoegankelijk te zijn voor onbevoegden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt de inrichting omheind met een stevige en voldoende ongeveer twee meter hoge afsluiting. Alle toegangswegen tot de inrichting worden met een poort afgesloten. De in- en uitrit voor vrachtwagens is voldoende breed om geen gevaarlijke verkeerssituaties te creëren noch op het terrein, noch op de openbare weg. De poorten worden enkel open gehouden onder toezicht van de exploitant of zijn bevoegde afgevaardigde. Buiten de normale openingsuren worden de poorten op slot gehouden.
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (context by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-9f96830e-4058-4c61-adb4-f1f971ec429d, lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-9f96830e-4058-4c61-adb4-f1f971ec429d, lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-9f96830e-4058-4c61-adb4-f1f971ec429d, lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-a6f6c27e7fe7fd740188e995 (context by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-9f96830e-4058-4c61-adb4-f1f971ec429d, lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
§5. Dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, worden verzameld, behandeld en afgevoerd overeenkomstig de voorschriften van verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-5df3a91da09e0d979d427f31 (cited by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-9f96830e-4058-4c61-adb4-f1f971ec429d, lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-829ca3649e674234ee115dee (context by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-9f96830e-4058-4c61-adb4-f1f971ec429d, lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
ART. 5.2.2.3ter.1. (vanaf 2014-10-04)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.3, e), 2.2.3, f), 2.3.3,a) en 2.3.7,d) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-516a3862efc1c268a557b9e6 (cited by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-9f96830e-4058-4c61-adb4-f1f971ec429d, lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd.
```

### flemish-vlarem-ii-1995 p-2f3a8665f4e0fdefa9d18311 (context by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-9f96830e-4058-4c61-adb4-f1f971ec429d, lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
§ 4. De hierna volgende algemene uitbatingsvoorwaarden worden, naargelang het type inrichting, aangevuld door de voorwaarden, opgenomen onder de afdelingen 5.2.2. (inrichtingen voor het opslaan en behandelen van afvalstoffen), 5.2.3. (verbrandingsinrichtingen voor afvalstoffen), 5.2.4. (stortplaatsen voor afvalstoffen in of op de bodem) en 5.2.5. (mono-stortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net).
```

### flemish-vlarem-ii-1995 p-f2e96759510dad01f98391ed (context by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
ART. 5.2.5.7.2. (vanaf 2012-03-31)
De Openbare Vlaamse Afvalstoffenmaatschappij kan op de wijze, vermeld in het tweede tot en met het vijfde lid, aanspraak maken op een gestelde financiële zekerheid.
Op gemotiveerd verzoek van de toezichthoudende overheid houdende vaststelling van niet-naleving van de vergunningsvoorwaarden of op basis van eigen vaststellingen stelt de Openbare Vlaamse Afvalstoffenmaatschappij per aangetekende brief de exploitant in gebreke. In de ingebrekestelling wordt vermeld welke maatregelen van de exploitant worden verwacht, alsook de termijn voor de uitvoering ervan. Een afschrift van de ingebrekestelling wordt aangetekend bezorgd aan de verstrekker van de financiële zekerheid.
Als de exploitant binnen een termijn van één maand niet schriftelijk het engagement aangaat om de gevraagde maatregelen stipt uit te voeren, of als de exploitant zich niet aan die stipte uitvoering houdt, beslist de Openbare Vlaamse Afvalstoffenmaatschappij om de nodige maatregelen ambtshalve uit te voeren.
De beslissing tot ambtshalve uitvoering wordt per aangetekende brief meegedeeld aan de exploitant van de stortplaats, alsook aan de verstrekker van de financiële zekerheid en aan de toezichthoudende overheid.
Voor de aanvang van de uitvoering van de nodige maatregelen bezorgt de Openbare Vlaamse Afvalstoffenmaatschappij het goedgekeurde bestek, met inbegrip van de prijsraming, inclusief de planning voor de uitvoering en de financiering van de werken, aan de verstrekker van de financiële zekerheid. De verstrekker van de financiële zekerheid staat in voor de betaling van de door de Openbare Vlaamse Afvalstoffenmaatschappij voorgelegde facturen en draagt de verantwoordelijkheid voor de betaling ervan.
```

### flemish-vlarem-ii-1995 p-d063c725ad43ce4e40f3d17a (cited by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
ART. 5.2.7.2. (vanaf 2012-03-31)
Het bodemmateriaal mag het proces van de krengvertering niet in ongunstige zin beïnvloeden. Kleigronden en zware kleigronden, zeer droge gronden, uiterst natte gronden en zuurstofarme gronden zijn niet geschikt voor dierenbegraafplaatsen.
Een kreng van een gezelschapsdier wordt ten minste zestig centimeter boven het niveau van de gemiddeld hoogste grondwaterstand begraven.
Een dierenbegraafplaats wordt niet gevestigd in een beschermingszone van een grondwaterwinningsgebied.
In afwijking van de algemeen geldende voorwaarden voor inrichtingen voor de verwerking van afvalstoffen, is geen weegbrug vereist. Ook artikel 5.2.1.5, § 1 en § 2, zijn niet van toepassing op dierenbegraafplaatsen.
```

### flemish-vlarem-ii-1995 p-9f8b6dc7f0493ad91ad1f613 (context by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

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

### flemish-vlarem-ii-1995 p-af6b04fed955c0c8fdac7dae (context by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
§ 3. ...
```

### flemish-vlarem-ii-1995 p-2888080a0056a5fe06800d1a (cited by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
ART. 5.2.2.13.1. (vanaf 2017-02-23)
Deze subafdeling is van toepassing op de inrichtingen die ingedeeld zijn in subrubriek 2.3.13 van de indelingslijst.
In de inrichtingen, vermeld in het eerste lid, mogen uitsluitend de volgende afvalstoffen worden verwerkt :
1° infectieuze afvalstoffen die in aanmerking komen voor decontaminatie als vermeld in artikel 1.2.1, § 2, 74° /1, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
2° infectieuze afvalstoffen afkomstig van GGO's en pathogene organismen van inrichtingen die ingedeeld zijn onder de rubriek 51 van de indelingslijst, behalve wanneer ze behoren tot inperkingsniveau 3 of 4. Decontaminatie sluit de mogelijkheden waarin voorzien is voor ingeperkt gebruik niet uit.
De algemene voorwaarden, vermeld in artikel 5.2.1.2, § 2 en § 3, en artikel 5.2.1.5, zijn niet van toepassing op de inrichtingen die alleen afvalstoffen behandelen die afkomstig zijn van bedrijfseigen activiteiten.
```

### flemish-vlarem-ii-1995 p-4f6f7a5c20fb22dd18b2511f (context by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1, lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
ART. 5.2.3bis.1.6. (vanaf 2017-02-23)
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen afwijkingen van artikel 5.2.3bis.1.4 en artikel 5.2.3bis.1.5 worden toegestaan voor industriële installaties en ondernemingen die uitsluitend de door henzelf geproduceerde afvalstoffen verbranden of meeverbranden op de plaats waar ze werden geproduceerd, op voorwaarde dat wordt voldaan aan de voorschriften van deze afdeling.
```

### flemish-vlarem-ii-1995 p-d99a6a99e265fb17ef1541c8 (context by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1)

```text
§ 2. In afwijking van artikel 5.2.1.3 moet het werk­plan enkel omvatten:
1° de organisatie van de aanvoer van de afvalstoffen;
2° de organisatie van de verwerking van de aange­voer­de afvalstoffen;
3° de organisatie van de afvoer van de afvalstoffen;
4° de verwerkingswijze van de aangevoerde afval­stoffen indien de inrichting (tijdelijk) buiten werking is;
5° de maatregelen voor het opvangen van ongewenste neveneffecten en het voorkomen van de hinder.
```

### flemish-vlarem-ii-1995 p-26b4706558ad9e766113f6a4 (cited by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1)

```text
§ 3. In afwijking van artikel 5.2.1.5, § 1, moet geen uithangbord worden voorzien. (ing. B.V.R. 19 januari 1999, art. 64, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-ce872b994cf919620b8eee9b (context by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1)

```text
ART. 5.2.3.1.1. (vanaf )
[... (opgeh. BVR 1 juni 1995, art. 5.2.3bis.1.37, I: 28 december 2005)]
```

### flemish-vlarem-ii-1995 p-10f1213f0a4b58ce9c1089ea (context by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1)

```text
ART. 5.2.2.9.1. (vanaf )
De volgende voorwaarden gelden voor de rei­nigings­activiteit onver­minderd de voor­waar­den die gelden voor andere activitei­ten zoals het uit­blut­sen, stralen en verven ­van meta­len of andere mate­ria­len.
```

### flemish-vlarem-ii-1995 p-26b7929c9cb4477936a52712 (cited by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1)

```text
ART. 5.2.2.11.1. (vanaf )
Deze subafdeling is van toepassing op inrichtingen voor de behandeling van afvalstoffen in, of deel uitmakend van, rioolwaterzuiveringsinstal­laties. (ing. B.V.R. 19 januari 1999, art. 64, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-38b42e13efe236bb00adf26d (context by lk-1e72ef8f-675d-4b52-9cc6-ed187e04a0f1)

```text
ART. 5.2.2.11.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-60e856b825203c2499c1a6ca (context by lk-8cfdbb99-3019-4e0e-b5c3-2a3fa7ce6d47, lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
6° de aanvulling van de uitgraving alsook de eventuele ophoging gebeurt met niet-corrosieve grond met korrelgrootte kleiner dan 2 mm en voor zover noodzakelijk mag een verharding ter bescherming tegen mechanische beschadiging door motorvoertuigen aangebracht worden;
7° de exploitant beschikt over een attest van een milieudeskundige in de discipline bodemcorrosie; het attest vermeldt ten minste:
a) de goedkeuring van de bekleding van het reservoir en van de ondergrondse leidingen, rekening houdend met de bodemgesteldheid;
b) de goedkeuring van de keuze van de kathodische bescherming als deze is vereist;
c) het resultaat van de meting van de diëlektrische weerstand van de bekleding, vermeld in punt 4°;
d) de polarisatiepotentiaal van het te beschermen oppervlak gemeten ten opzichte van de Cu/CuSO4 referentie-elektrode.
De exploitant houdt het attest ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-bfe8dc70fffdc298a6196367 (cited by lk-8cfdbb99-3019-4e0e-b5c3-2a3fa7ce6d47, lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
ART. 5.17.3.1.9. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-ffea21c4d6ecc23a912af8b6 (cited by lk-8cfdbb99-3019-4e0e-b5c3-2a3fa7ce6d47, lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§1. Het attest, vermeld in artikel 5.17.3.1.8, bevat:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de gedetailleerde opgave van de gedane controles en beproevingen, die de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen zelf heeft uitgevoerd alsmede van de hierbij gedane relevante vaststellingen;
2° in het geval hij beslist heeft een drukweerstandsproef uit te voeren, de motivatie van deze beslissing;
3° het ondubbelzinnige besluit dat:
a) de installatie wel of niet voldoet aan de sectorale voorwaarden van deze afdeling , aan de bijzondere vergunningsvoorwaarden alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen;
b) de goede werking van de installatie wel of niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;
4° bij een tekort: of de installatie al dan niet in werking mag gesteld werden en zo ja binnen welke termijn deze tekorten moeten verholpen worden en welke voorzorgsmaatregelen de exploitant dient te treffen om ondertussen een aanvaardbaar veiligheidspeil te waarborgen;
5° bij het ontbreken van een gebruiksaanwijzing, een opsomming van de vereiste veiligheidsvoorzieningen en onderhoudshandelingen;
6° de termijn waarbinnen de inrichting aan een nieuw onderzoek moet onderworpen worden om in dienst te mogen blijven met in acht name van de maximumtermijnen vastgesteld in deze afdeling.
```

### flemish-vlarem-ii-1995 p-a9d58308e31938b5d26883c2 (cited by lk-8cfdbb99-3019-4e0e-b5c3-2a3fa7ce6d47, lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§2. De exploitant houdt elk door deze afdeling voorgeschreven attest van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen ter inzage van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-b8685eeb55de17fb2d2ed40d (context by lk-8cfdbb99-3019-4e0e-b5c3-2a3fa7ce6d47, lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
ART. 5.16.1.7. (vanaf 2015-06-01)
...
```

### flemish-vlarem-ii-1995 p-5bc4d086a961c963c02852d6 (cited by lk-8cfdbb99-3019-4e0e-b5c3-2a3fa7ce6d47, lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
ART. 5.16.1.9. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-ae73106a0ead3f8fcaf584de (cited by lk-8cfdbb99-3019-4e0e-b5c3-2a3fa7ce6d47, lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§ 1. Het attest, vermeld in artikel 5.16.1.8, bevat :
1° de gedetailleerde opgave van de gedane controles en beproevingen, die de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen zelf heeft uitgevoerd alsmede van de hierbij gedane relevante vaststellingen;
2° in het geval hij beslist heeft een drukweerstandsproef uit te voeren, de motivatie van deze beslissing;
3° het ondubbelzinnige besluit dat :
a) de installatie wel of niet voldoet aan de sectorale voorwaarden van hoofdstuk 5.16 van titel II van het Vlarem, aan de bijzondere vergunningsvoorwaarden alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen;
b) de goede werking van de installatie wel of niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;
4° bij een tekort : of de installatie al dan niet in werking mag gesteld werden en zo ja binnen welke termijn deze tekorten moeten verholpen worden en welke voorzorgsmaatregelen de exploitant dient te treffen om ondertussen een aanvaardbaar veiligheidspeil te waarborgen;
5° bij het ontbreken van een gebruiksaanwijzing, een opsomming van de vereiste veiligheidsvoorzieningen en onderhoudshandelingen;
6° de termijn waarbinnen de inrichting aan een nieuw onderzoek moet onderworpen worden om in dienst te mogen blijven met in acht name van de maximumtermijnen vastgesteld in dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-bf9610b2484b7f64d96050c4 (context by lk-8cfdbb99-3019-4e0e-b5c3-2a3fa7ce6d47, lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§ 2. De exploitant houdt elk door dit hoofdstuk voorgeschreven attest van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen ter inzage van de toezichthouders en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-fd25ec58702a07f81cbcd5ef (context by lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8)

```text
ART. 2.15.0.1. (vanaf 2013-09-20)
Overeenkomstig Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) wordt de Europese Commissie door de bevoegde overheidsorganen, ieder voor wat hun bevoegdheid betreft, via de geëigende kanalen op de hoogte gebracht over de gevraagde informatie conform artikel 72 van deze richtlijn, met behoud van de toepassing van hoofdstuk 2.11.
```

### flemish-vlarem-ii-1995 p-f4aec2381511715f1ff53368 (cited by lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8)

```text
ART. 4.1.3.2. (vanaf 2013-09-20)
Met behoud van de toepassing van artikel 4.1.2.1. treft de exploitant als normaal zorgvuldig persoon alle nodige maatregelen om de buurt niet te hinderen door geur, rook, stof, geluid, trillingen, niet-ioniserende stralingen, licht en dergelijke meer.
```

### flemish-vlarem-ii-1995 p-7e631734c5de845c07153c18 (cited by lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8)

```text
ART. 4.1.3.3. (vanaf 2013-09-20)
Bij hinder moet de exploitant onmiddellijk de nodige maatregelen treffen om die toestand te verhelpen.
```

### flemish-vlarem-ii-1995 p-854f1cd9bdea3018ad6722f7 (context by lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8)

```text
ART. 4.1.3.4. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-36fccfbded8b75a318dcee6c (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
§ 3. Voldoende parkeerruimte voor voertuigen wordt aangelegd.
```

### flemish-vlarem-ii-1995 p-29eaa3b43345d0b0294f3119 (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d, lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§ 4. De breedte, de stabiliteit en het onderhoud van de wegenis is zodanig dat een veilig verkeer wordt gewaarborgd bij alle weersomstandigheden.
```

### flemish-vlarem-ii-1995 p-71a92fa3d8172b7163529041 (cited by lk-9f96830e-4058-4c61-adb4-f1f971ec429d, lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§ 5. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt langsheen de randen van de inrichting een groenscherm van minstens 5m breedte aangelegd. Het groenscherm bestaat uit streekeigen laag- en hoogstammige dichtgroeiende gewassen. De exploitant neemt de nodige maatregelen om zo snel mogelijk een efficiënt groenscherm te bekomen. -Voor nieuwe inrichtingen wordt het groenscherm aangeplant zodra de bouwwerken dat toelaten en het plantseizoen is aangebroken. Indien geen bouwwerken worden uitgevoerd , wordt het groenscherm aangeplant in het eerste plantseizoen dat bij de aanvang van de uitbating aansluit.
```

### flemish-vlarem-ii-1995 p-01d658f061977259ea56b412 (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d, lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.1.6. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-a42832eb7d0ba2c6af4cd9d1 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§3. Als volgens deze afdeling onderzoeken door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist zijn, mogen de desbetreffende installaties slechts in gebruik genomen of verder worden gebruikt indien uit het attest blijkt dat de goede en veilige werking van de installatie is gewaarborgd of indien, wanneer tekorten werden vastgesteld, de nodige maatregelen worden getroffen om de vastgestelde tekorten binnen de in het attest vastgestelde termijn te verhelpen en de in het attest vastgestelde nodige voorzorgsmaatregelen zijn getroffen om ondertussen een aanvaardbaar veiligheidspeil te waarborgen.
```

### flemish-vlarem-ii-1995 p-9e2521cb198e07ef999e8b63 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§4. Voor elke herstelling, het aanbrengen van iedere wijziging aan het reservoir en het lassen van bijhorigheden op een gasreservoir, die volgens deze afdeling aan onderzoeken door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen is onderworpen, is de voorafgaande schriftelijke toestemming vereist van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Deze milieudeskundige deelt de veiligheidsmaatregelen, die vereist zijn bij deze handelingen, schriftelijk aan de exploitant mee.
```

### flemish-vlarem-ii-1995 p-0431ce45c05a7db852e35005 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§5. Voor de vergunningsplichtige en meldingsplichtige installaties die op 1 januari 2009 vergund respectievelijk gemeld zijn waarvoor volgens de op 1 januari 2008 bestaande regeling in deze afdeling geen attest van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist was, wordt het onderzoek, vermeld in deze afdeling, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal uitgevoerd uiterlijk op 1 januari 2011.
Voor bovenvermelde installaties, die bovendien niet voldoen aan de in deze afdeling opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstesten de veiligheidsvoorzieningen van drukapparaten, worden deze voorschriften vervangen door volgende bepalingen: met het oog op het eerste onderzoek bezorgt de exploitant van de installatie aan de erkende milieudeskundige alle documenten die het mogelijk kunnen maken over de veiligheid van de installatie te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de installatie en tot elke andere controle die hij nodig acht.
De op 1 januari 2009 lopende attesten van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen die volgens de op 1 januari 2008 bestaande regeling in deze afdeling vereist waren, blijven geldig tot op de datum die in het attest is vermeld; is er in het attest geen datum vermeld dan blijft het attest van kracht volgens de op 1 januari 2008 bestaande regeling voor de geldigheidsduur van het attest.
```

### flemish-vlarem-ii-1995 p-012134435d7e24cba1f99a22 (context by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§ 4. Voor elke herstelling, het aanbrengen van iedere wijziging aan het reservoir en het lassen van bijhorigheden op een gasreservoir, die volgens dit hoofdstuk aan onderzoeken door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen is onderworpen, is de voorafgaande schriftelijke toestemming vereist van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Deze milieudeskundige deelt de veiligheidsmaatregelen, die vereist zijn bij deze handelingen, schriftelijk aan de exploitant mee.
```

### flemish-vlarem-ii-1995 p-35c8dbd653b321e47cb0392e (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§ 5. Voor de vergunningsplichtige en meldingsplichtige installaties die op 1 januari 2009 vergund respectievelijk gemeld zijn waarvoor volgens de op 1 januari 2008 bestaande regeling in dit hoofdstuk geen attest van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist was, moet het door dit hoofdstuk voorgeschreven onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal zijn uitgevoerd uiterlijk op 1 januari 2011.
Voor bovenvermelde installaties, die bovendien niet voldoen aan de in dit hoofdstuk opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstesten de veiligheidsvoorzieningen van drukapparaten, worden deze voorschriften vervangen door volgende bepalingen : met het oog op het eerste onderzoek bezorgt de exploitant van de installatie aan de erkende milieudeskundige alle documenten die het mogelijk kunnen maken over de veiligheid van de installatie te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de installatie en tot elke andere controle die hij nodig acht.
De op 1 januari 2009 lopende attesten van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen die volgens de op 1 januari 2008 bestaande regeling in dit hoofdstuk vereist waren, blijven geldig tot op de datum die in het attest is vermeld; is er in het attest geen datum vermeld dan blijft het attest van kracht volgens de op 1 januari 2008 bestaande regeling voor de geldigheidsduur van het attest.
```

### flemish-vlarem-ii-1995 p-54d653da8be10204fbb416a2 (context by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
ART. 5.16.2.1.2. (vanaf 2014-10-04)
Dampen, nevels en afgassen, met uitzondering van zuurstofgas, worden op de plaats waar ze ontstaan opgevangen en zo nodig naar een afgasbehandelingsinstallatie geleid.
```

### flemish-vlarem-ii-1995 p-43d3c03c2e9667feaa40563a (context by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
ART. 5.17.3.2.1 (vanaf 2015-06-01)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-be1234e9a5ebb748a76f1e2c (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
§2. Inzameling van asbesthoudend materiaal is niet toegestaan op het minirecyclagepark.
```

### flemish-vlarem-ii-1995 p-46c429cb0dc53b5e68d82258 (cited by lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
§3. In afwijking van de algemene bepalingen voor inrichtingen voor de verwerking van afvalstoffen zijn voor minirecyclageparken de volgende bepalingen niet van toepassing:
1° Artikel 5.2.1.2, § 5, vierde lid, inzake de controle van de aangevoerde afvalstoffen;
2° Artikel 5.2.1.5, § 2, inzake de toegankelijkheid en verkeersveiligheid van de inrichting;
3° Artikel 5.2.1.5, § 3, inzake de aanleg van parkeerruimte;
4° Artikel 5.2.1.5, § 5, inzake het groenscherm. Er wordt wel maximaal gestreefd naar de afscherming van het minirecyclagepark.
```

### flemish-vlarem-ii-1995 p-2ac7f84ab608666f916e98bb (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e, lk-ece72bb3-3c81-4257-ace6-45be766fdeb5)

```text
§4. Buiten de openingsuren wordt het minirecyclagepark afgesloten voor onbevoegden. Binnen de openingsuren is er een gelimiteerde en gecontroleerde toegankelijkheid door middel van een bewakingssysteem.
```

### flemish-vlarem-ii-1995 p-783ef937ceb5564dc2b2c54b (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden.
```

### flemish-vlarem-ii-1995 p-0e6d832e1b3f19f7fdf3c6c4 (cited by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.2.3.1. (vanaf 2009-03-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen, vermeld in de subrubrieken 2.2.3, a), b) en c) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-82289a705bd600c29446d272 (cited by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.2.3.2. (vanaf 2009-03-01)
In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3.
```

### flemish-vlarem-ii-1995 p-77429acdab900d1a1e5f00cd (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.2.3.4. (vanaf 2009-03-01)
De exploitant houdt een compostdagboek bij met vermelding van gegevens inzake temperatuurmetingen, data van het omzetten en afoogsten.
```

### flemish-vlarem-ii-1995 p-e8b14ca58aef362d6002d201 (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.2.3.6. (vanaf 2009-03-01)
In de inrichtingen vermeld in de subrubriek 2.2.3, a) mogen uitsluitend composteerbare afvalstoffen afkomstig van het onderhoud van tuinen en plantsoenen worden aanvaard.
```

### flemish-vlarem-ii-1995 p-ad4420b8574e9971c7577416 (cited by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.2.3bis. 1. (vanaf 2009-03-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in de subrubriek 2.2.3, d) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-424e323952cb179ee04067eb (cited by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.2.3bis. 2. (vanaf 2009-03-01)
In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3.
```

### flemish-vlarem-ii-1995 p-05b6664667a3b6df1bce17d5 (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.2.3bis. 3. (vanaf 2009-03-01)
In de inrichting mag uitsluitend maaisel afkomstig van het beheer van bermen en natuurgebieden worden aanvaard.
```

### flemish-vlarem-ii-1995 p-c2b1588c5d46554f59dd24b2 (context by lk-eab0b1ae-b989-4301-9842-c682606425dd)

```text
ART. 5.17.4.2.9. (vanaf 2025-01-01)
Naar aanleiding van de controle bij de plaatsing, vermeld in artikel 5.17.4.2.7, of de periodieke onderzoeken, vermeld in artikel 5.17.4.2.8, stellen de deskundigen of de erkend technicus een attest op waaruit ondubbelzinnig moet blijken of de houder en de installatie al dan niet voldoen aan de voorschriften van dit reglement. Het voormelde attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of erkende stookolietechnicus, die het onderzoek heeft uitgevoerd. De deskundige of erkende technicus ondertekent het voormelde attest.
Ze brengen op de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan, waarop zijn erkenningsnummer, het jaartal en de maand van hetzij de controle bij de plaatsing hetzij de laatst uitgevoerde controle en van de volgende uit te voeren controle vermeld zijn.
De klever of plaat heeft de volgende kleur:
1° groen: als de houder en de installatie voldoen aan dit besluit en de geldende omgevingsvergunning of aktename;
2° oranje: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, maar de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;
3° rood: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning of aktename en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder, of als na een periode van maximaal zes maanden met oranje label of plaat bij de houder en de installatie nog altijd dezelfde gebreken worden vastgesteld.
```

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (cited by lk-eab0b1ae-b989-4301-9842-c682606425dd)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (context by lk-eab0b1ae-b989-4301-9842-c682606425dd)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-eab0b1ae-b989-4301-9842-c682606425dd)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-eab0b1ae-b989-4301-9842-c682606425dd)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (context by lk-eab0b1ae-b989-4301-9842-c682606425dd)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (context by lk-eab0b1ae-b989-4301-9842-c682606425dd)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-eab0b1ae-b989-4301-9842-c682606425dd)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (context by lk-eab0b1ae-b989-4301-9842-c682606425dd)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-9394f3dcd2d465bc22b58fdc (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
ART. 4.5.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-4ce6a96f227813279c4c5d42 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 1. Indien volgens een beperkt akoestisch onderzoek een door de inrichting veroorzaakte overschrijding van de in bijlage 4.5.4, 4.5.5 en/of bijlage 2.2.2 bij dit besluit bepaalde richtwaarden wordt vastgesteld, kan de toezichthouder de exploitant(en) verplichten tot uitvoering van een volledig akoestisch onderzoek en dit op kosten van de exploitant(en).
Dit volledige akoestische onderzoek wordt uitgevoerd overeenkomstig bijlage 4.5.2 bij dit besluit en bepaalt de bijdrage van de inrichting of, in voorkomend geval, van elke inrichting tot voormelde overschrijding.
```

### flemish-vlarem-ii-1995 p-d43225701d011130d74ead4c (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 2. Indien het volledige akoestische onderzoek, bedoeld in § 1, uitwijst dat het specifieke geluid in open lucht voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bedoelde richtwaarde met 10 dB(A) of meer overschrijdt, moet(en) de exploitant(en) van de betrokken inrichting(en) op zijn (hun) kosten een saneringsplan opstellen en uitvoeren overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit.
```

### flemish-vlarem-ii-1995 p-8ebfced2e761c6e9bc7b8a58 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 3. Indien het volledige akoestische onderzoek, bedoeld in § 1, uitwijst dat het specifieke geluid in open licht voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden met minder dan 10 dB(A) overschrijdt, kan de vergunningverlenende overheid, op advies van de afdeling Milieu, bevoegd voor de omgevingsvergunning voor de inrichtingen van de 1ste klasse en van de afdeling Milieu, bevoegd voor de omgevingsvergunning en van de bevoegde gemeentelijke milieudienst voor inrichtingen van de 2de klasse, een saneringsplan ter uitvoering opleggen overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit.
```

### flemish-vlarem-ii-1995 p-e8448aba6c102db380061212 (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 4. Onverminderd de bepalingen van § 1, 2 en 3 wordt het specifieke geluid binnenshuis van bestaande inrichtingen van klasse 1 of 2 die een gemene muur en/of vloer hebben met bewoonde vertrekken zodanig beperkt dat de richtwaarden van bijlage 2.2.2 bij dit besluit zo goed mogelijk worden benaderd, rekening houdend met de bepalingen van artikel 4.5.1.1 en met gebruik van de beste beschikbare technieken.
Het specifieke geluid van de inrichting wordt gemeten in de bewoonde vertrekken, waarvan vensters en deuren gesloten zijn.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moet het specifieke geluid van de inrichting aan de bepalingen van deze paragraaf voldoen uiterlijk op 1 augustus 1997.
```

### flemish-vlarem-ii-1995 p-df3169f40aa954844459463c (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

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

### flemish-vlarem-ii-1995 p-21738c00dcb7662a02e1193b (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
Art. 2. Uitvoering
Een volledig akoestisch onderzoek wordt uitgevoerd door een milieudeskundige, erkend in de discipline geluid en trillingen. Mits toestemming van de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving en op verantwoordelijkheid van de milieudeskundige, erkend in de discipline geluid en trillingen, mogen evenwel bepaalde metingen door de exploitant worden uitgevoerd.
Het volledige akoestische onderzoek wordt door de exploitant in drie exemplaren toegestuurd aan de vergunningverlenende overheid, die het ter beoordeling en goedkeuring voorlegt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving.
BIJLAGE 4.5.3. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-e1792b638f9a25af1c84645e (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
Artikel 1. Inhoud
Een saneringsplan of ontwerp-saneringsplan bevat, naast de elementen van het in bijlage 4.5.2. bij dit besluit vermelde volledige akoestische onderzoek, een inventarisatie van de te saneren geluidsbronnen met vermelding van hun relevante geluidsvermogenniveau en hun frequentiespectrum, een beschrijving van de mogelijkheden tot verbetering van de situatie en van de maatregelen die moeten getroffen worden opdat het specifieke geluid van de betrokken inrichting de richtwaarden zo goed mogelijk zou benaderen, rekening houdend met de bepalingen van artikel 4.5.1.1.van dit besluit en met gebruik van de beste beschikbare technologie dat geen overmatig hoge kosten met zich meebrengt. Het bevat eveneens een voorstel betreffende de uitvoeringstermijnen van de voorgestelde saneringsmaatregelen.
```

### flemish-vlarem-ii-1995 p-9a9ca853e71ca12902216ac6 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
Art. 2. Redactie
Het saneringsplan of ontwerp-saneringsplan wordt opgesteld in overleg met een milieudeskundige, erkend in de discipline geluid en trillingen. Het wordt ondertekend door deze milieudeskundige en de exploitant die zich hierdoor akkoord verklaart met de inhoud.
Het saneringsplan wordt door de exploitant in drie exemplaren toegestuurd aan de vergunningverlenende overheid, die het ter beoordeling en goedkeuring voorlegt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving.
```

### flemish-vlarem-ii-1995 p-b8378bec699a701a62f7a188 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
Art. 3. Uitvoering
Na de beoordeling en de goedkeuring, bedoeld in artikel 2 van deze bijlage, vat de exploitant de uitvoering van het saneringsplan onmiddellijk aan.
Het saneringsplan wordt uitgevoerd in overleg met de milieudeskundige, erkend in de discipline geluid en trillingen, bedoeld in deze bijlage.
BIJLAGE 5.2.2.13 B (vanaf 2017-02-23)
Bijlage 5.2.2.13.B. Relatie temperatuur en druk voor verzadigde stoom
De relatie tussen temperatuur- en drukcondities voor verzadigde stoom kan worden beschreven op de volgende wijze.
T = A + B/( ln(P/10) + C ) | met | T = temperatuur (K) P = druk (bar) A = 42,6776 K B = -3.892,7 K C = -9,48654
(beeld: niet opgenomen)
Dat resulteert in de volgende koppels (temperatuur - druk).
T (K) | P (MPa) | T (° C) | P (bar)
383,15 | 0,143 | 110 | 1,43
384,15 | 0,148 | 111 | 1,48
385,15 | 0,153 | 112 | 1,53
386,15 | 0,158 | 113 | 1,58
387,15 | 0,163 | 114 | 1,63
388,15 | 0,168 | 115 | 1,68
389,15 | 0,174 | 116 | 1,74
390,15 | 0,180 | 117 | 1,80
391,15 | 0,186 | 118 | 1,86
392,15 | 0,192 | 119 | 1,92
```

### flemish-vlarem-ii-1995 p-5747bc46679de8f31a8266e5 (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
393,15 | 0,198 | 120 | 1,98
394,15 | 0,204 | 121 | 2,04
395,15 | 0,211 | 122 | 2,11
396,15 | 0,217 | 123 | 2,17
397,15 | 0,224 | 124 | 2,24
398,15 | 0,231 | 125 | 2,31
399,15 | 0,238 | 126 | 2,38
400,15 | 0,246 | 127 | 2,46
401,15 | 0,253 | 128 | 2,53
402,15 | 0,261 | 129 | 2,61
403,15 | 0,269 | 130 | 2,69
404,15 | 0,277 | 131 | 2,77
405,15 | 0,286 | 132 | 2,86
406,15 | 0,294 | 133 | 2,94
407,15 | 0,303 | 134 | 3,03
408,15 | 0,312 | 135 | 3,12
409,15 | 0,321 | 136 | 3,21
410,15 | 0,331 | 137 | 3,31
411,15 | 0,340 | 138 | 3,40
412,15 | 0,350 | 139 | 3,50
```

### flemish-vlarem-ii-1995 p-0b061f507b0a41faca9eaf0c (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 1. De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken. Naargelang van de omstandigheden en op basis van de technologisch verantwoorde mogelijkheden volgens de beste beschikbare tech-nieken wordt hierbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie en/of -absorptie en/of -afscherming.
```

### flemish-vlarem-ii-1995 p-6d9444f521eefa692a5278f7 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken.
```

### flemish-vlarem-ii-1995 p-45297ed4abecc1046b30513c (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
ART 4.5.7.0.1. (vanaf 2022-11-26)
Deze afdeling is van toepassing op de laad- en losverrichtingen met vrachtwagens bij inrichtingen die cumulatief aan de volgende voorwaarden voldoen :
1° de inrichting valt onder categorie 47.11 van het referentiekader voor de productie en de verspreiding van statistieken met betrekking tot economische activiteiten in Europa (NACE 2008). Deze categorie wordt omschreven als detailhandel in niet-gespecialiseerde winkels waarbij voedings- en genotsmiddelen overheersen;
2° de inrichting omvat een activiteit als vermeld in rubriek 16.3.2 van de indelingslijst;
3° de inrichting is uitgerust met een bedrijfseigen laad- en losplaats. Een bedrijfseigen laad- en losplaats is een specifieke plaats binnen de perceelsgrenzen van de inrichting die ingericht is voor het laden en lossen van goederen.
```

