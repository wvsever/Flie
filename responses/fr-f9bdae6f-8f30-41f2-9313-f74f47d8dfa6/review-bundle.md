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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.0,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 }
]
```

## lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d

- inputSha256: `1f8541383296226e9cb7553a2fabaf5acba0f219105463e5d2c477f46f32d336`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-b5bbc4e943873d6c76e9e1a4 (context), flemish-permit-government-decree-2015/p-f82b7ec03008fe1cb3602f35 (cited), flemish-permit-government-decree-2015/p-1399ee7fdb06c2a3860a0c1b (context), flemish-unnavigable-watercourses-act-1967-12-28/p-047e7d135d255598b84e83cf (context), flemish-unnavigable-watercourses-act-1967-12-28/p-de5c51e0c0605746399fec02 (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-e6f5412354b98af84ee298fa (context), flemish-unnavigable-watercourses-act-1967-12-28/p-7c24e8cfd3e6689c33a18ab4 (context), flemish-unnavigable-watercourses-act-1967-12-28/p-9c8daa3ac5f3a6f4ad658112 (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-da246554e884a341863f179d (context), flemish-permit-government-decree-2015/p-e2b0b9764399c6c94effe22f (context), flemish-permit-government-decree-2015/p-ca4f905921452ab2c51a4dc9 (cited), flemish-permit-government-decree-2015/p-ed25387492a0db7a5762c33f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d","kind":"reference","title":"Flemish Environmental Permit Government Decree 2015, art. 35, § 9, read with § 1 (version from 1 December 2025): in permit applications or appeals concerning permit-requiring urban-development acts (stedenbouwkundige handelingen) or the subdivision of land, the water manager gives advice when an authorisation is required under arts. 12 and 14 of the law of 28 December 1967 on unnavigable watercourses for improvement or modification works on second- and third-category unnavigable watercourses, unless the applicant already holds that authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f82b7ec03008fe1cb3602f35","versionId":"1533853","versionStart":"2025-12-01","quote":"§ 9. De waterbeheerder verleent advies als een machtiging vereist is voor werken van verbetering en werken van wijziging aan onbevaarbare waterlopen van tweede en derde categorie conform artikel 12 en artikel 14 van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen, tenzij de vergunningsaanvrager al over een machtiging voor die werken beschikt."},{"id":"e2","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"§ 1. Andere personen dan de bevoegde waterbeheerder mogen alleen inrichtingswerken of andere werken aan, over of onder de waterloop uitvoeren nadat ze daarvoor een machtiging van de bevoegde waterbeheerder hebben gekregen."},{"id":"e3","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"Als de bevoegde waterbeheerder een gunstig advies uitbrengt in het kader van de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, geldt dat als machtiging als de eventuele voorwaarden waarvan het gunstige advies afhankelijk wordt gemaakt, in de vergunning in kwestie worden opgelegd."},{"id":"e4","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-9c8daa3ac5f3a6f4ad658112","versionId":"1376425","versionStart":"2019-06-29","quote":"..."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ca4f905921452ab2c51a4dc9","versionId":"1533853","versionStart":"2025-12-01","quote":"§ 1. Over vergunningsaanvragen of beroepen die betrekking hebben op het uitvoeren van vergunningsplichtige stedenbouwkundige handelingen of op het verkavelen van gronden wordt advies verleend door de instanties en in de gevallen vermeld in dit artikel."}],"actor":{"text":"The water manager (waterbeheerder) of the watercourse, as advisory body in the environmental permit procedure.","evidenceIds":["e1"]},"action":{"text":"Gives advice on the permit application or appeal.","evidenceIds":["e1","e5"]},"conditions":[{"text":"Art. 35, § 1 limits the advice cases of art. 35, including § 9, to permit applications or appeals concerning the carrying out of permit-requiring urban-development acts or the subdivision of land; § 9 does not on its own wording cover an application only for operating a classified installation or activity.","evidenceIds":["e5"]},{"text":"Applies when an authorisation under arts. 12 and 14 of the law of 28 December 1967 is required for improvement or modification works on second- or third-category unnavigable watercourses.","evidenceIds":["e1"]},{"text":"In the law of 28 December 1967 as now in force, art. 14 is repealed (shown without text since 29 June 2019) and art. 12, § 1 requires an authorisation of the competent water manager for improvement works or other works on, over or under the watercourse by anyone other than that manager; a favourable advice of the water manager on an application for an environmental permit for urban-development acts or for subdividing land counts as that authorisation if its conditions are imposed in the permit. Art. 35, § 9 still refers to arts. 12 and 14 and to \"werken van verbetering en werken van wijziging\", wording that no longer matches art. 12.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"No advice under this paragraph if the applicant already holds an authorisation for those works.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 35 is shown in its version from 1 December 2025. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Arts. 1, 2, 12, 14 and 19 of the law of 28 December 1967 were read in the Codex Vlaanderen copy (flemish-unnavigable-watercourses-act-1967-12-28); art. 14 is shown as \"...\" and the Codex table of contents heads its chapter as repealed by the decree of 26 April 2019, art. 13, from 29 June 2019; the authorisation duty itself is set out in lk-76bd7e3a-4248-47d2-8ec3-4581a917598c. Whether art. 35, § 9, with its outdated reference, covers every work that needs an authorisation under art. 12, § 1 is not settled by the saved texts. The classification of a given watercourse was not checked; the other paragraphs of art. 35 (§§ 6-8, 10-14) were not read.","LR5 improvement 2026-12-23: two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found that the record stated the advice case for every permit application. Added art. 35, § 1 (e5): the advice cases of art. 35 concern applications or appeals for permit-requiring urban-development acts or the subdivision of land; title, action and conditions now carry that scope, appeals included, and the description of art. 12, § 1, third subparagraph, again names environmental permits for urban-development acts or subdividing land. Art. 35, § 1 was read only in the version from 1 December 2025 shown in the archive.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-23148df0-7bd1-44a4-8920-78446336e1f4

- inputSha256: `a92804601f0bf60869ec320365fad9b8317f1962e25d3be5691ed5aa506261aa`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e9d07d7d5fcb08f12e22c0db (context), flemish-vlarem-ii-1995/p-b67e08f980da06907f2109f7 (cited), flemish-vlarem-ii-1995/p-f9cffd465bfceeb4e3e3db94 (context), flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context), flemish-vlarem-ii-1995/p-08f2b25721432773b2510f40 (context), flemish-vlarem-ii-1995/p-9046add945185ef6c345ae03 (cited), flemish-vlarem-ii-1995/p-e4be754619e4d6dc77cb3d6c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23148df0-7bd1-44a4-8920-78446336e1f4","kind":"obligation","title":"VLAREM II annex 5.28 (version from 1 October 2019), chapter I, binding through art. 5.28.2.3, § 2, a) and art. 5.28.4.3, § 2, 1°: manure cellar base slab construction","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"De grondplaat is een betonplaat, die minstens licht gewapend moet zijn en een dikte heeft van minimum 15 cm."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"een cement met een hoge sulfaatbestendigheid en low alkali moet gebruikt worden;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"maximum water-cementfaktor van 0,5 en een minimum cementgehalte van 300 kg per m3;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"het beton behoort minstens tot sterkteklasse C 25/30;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"De ontwerper dient rekening te houden met de draagkracht en de zettingsgevoeligheid van de grond en met al de krachten, die zullen aangrijpen op de plaat."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"Zij moet worden ontworpen en uitgevoerd volgens NBN N 15-001, NBN B 15-103 en NBN B 15-104. Voor de berekening mag eveneens gebruik gemaakt worden van ENV 1992 (Eurocode 2)."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"Met betrekking tot de duurzaamheid moet zij o.a. voldoen aan AL de volgende voorwaarden"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"het beton moet beantwoorden aan de duurzaamheidseisen met betrekking tot blootstellingsklasse 5b (matig agressieve omgeving);"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"het beton dient nabehandeld te worden zoals voorgeschreven in hoofdstuk 10.6 van NBN B 15-001."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Binnen een waterwingebied of beschermingszones type I, II of III mogen alleen opslagruimten met bodem en opstaande muren uit gewapend beton, overeenkomstig de huidige Belgische of Europese normen en voorschriften of mestsilo's, worden geëxploiteerd."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Als andere materialen worden gebruikt, wordt de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond. Die studie wordt ter beschikking gehouden van de toezichthouder;"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9046add945185ef6c345ae03","versionStart":"2019-10-01","quote":"2° Onverminderd de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde voorwaarden moeten de bestaande opslagplaatsen voor mengmest vanaf 1 januari 1998 voldoen aan de bepalingen van artikel 5.28.2.3. § 2 b) tot en met f)."}],"actor":{"text":"The operator of a slurry store in a classified animal-manure installation (subrubric 28.2) or of a store for other liquid fertilisers (rubric 28.4), who must have the store built to these rules of good workmanship; the designer and builder carry them out.","evidenceIds":["e6","e8","e10"]},"action":{"text":"Build the base slab as at least lightly reinforced concrete of minimum 15 cm, designed and executed under NBN N 15-001, NBN B 15-103 and NBN B 15-104 (ENV 1992 may also be used for the calculation), designed for soil bearing capacity, settlement and all acting forces, and, for durability, meeting among others all of: high sulphate-resistant low-alkali cement, the durability requirements of exposure class 5b, a maximum water-cement ratio of 0.5 with at least 300 kg cement per m3, at least strength class C 25/30, and curing as prescribed in chapter 10.6 of NBN B 15-001.","evidenceIds":["e1","e2","e3","e4","e5","e12","e13","e14","e15"]},"conditions":[{"text":"The rules bind through art. 5.28.2.3, § 2, a) for slurry stores of installations in subrubric 28.2, and through art. 5.28.4.3, § 2, 1° for stores of other liquid fertilisers (rubric 28.4), which are built under the control of an architect or one of the listed engineers.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"Design and execution follow NBN N 15-001, NBN B 15-103 and NBN B 15-104; ENV 1992 (Eurocode 2) may also be used for the calculation.","evidenceIds":["e12"]},{"text":"For durability the slab must meet, among others ('o.a.'), all of the listed conditions, including the durability requirements of exposure class 5b (moderately aggressive environment) and curing as prescribed in chapter 10.6 of NBN B 15-001; the list is not stated to be exhaustive.","evidenceIds":["e13","e14","e15"]},{"text":"Stores of other liquid fertilisers (rubric 28.4, art. 5.28.4.3, § 2, 1°): inside a water-catchment area or protection zone type I, II or III only stores with a bottom and upright walls of reinforced concrete under the current Belgian or European standards and regulations, or manure silos, may be operated.","evidenceIds":["e9","e16"]}],"exceptions":[{"text":"Section 5.28.2 does not apply to animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 of the classification list (art. 5.28.2.1, § 1), so art. 5.28.2.3 does not make the annex binding for those stores.","evidenceIds":["e11"]},{"text":"Stores of other liquid fertilisers (art. 5.28.4.3, § 2, 1°): where other materials are used, the soundness of the proposed construction is shown by an expert study kept available to the supervisor. The text does not say whether other materials means materials other than the annex 5.28 rules or other than reinforced concrete in the protection zones.","evidenceIds":["e9","e17"]},{"text":"Existing slurry stores (art. 5.28.2.3, § 9, 2°): without prejudice to the permit conditions they must meet § 2 b) to f) from 1 January 1998; § 9 does not name § 2 a), which is the route by which annex 5.28 binds slurry stores.","evidenceIds":["e19"]}],"timing":[{"text":"Stores of other liquid fertilisers of installations permitted before 1 October 2019: the obligations of art. 5.28.4.3, § 2 apply from 1 October 2022.","evidenceIds":["e9","e18"]}],"quantities":[{"text":"Minimum thickness 15 cm.","evidenceIds":["e1"]},{"text":"Maximum water-cement ratio 0.5 and minimum 300 kg cement per m3.","evidenceIds":["e3"]},{"text":"Minimum strength class C 25/30.","evidenceIds":["e4"]}],"limitations":["How the annex binds: annex 5.28 has no force of its own. Art. 5.28.2.3, § 2, a) (version from 1 October 2019) requires every slurry store (opslagplaats voor mengmest) of an installation in subrubric 28.2 (storage of animal manure, art. 5.28.2.1, § 1) to be built according to the rules of good workmanship of annex 5.28 (chapter 1 manure cellar, chapter 2 manure silo, chapter 3 foil basin or manure bag); art. 5.28.4.3, § 2, 1° does the same for stores of other liquid fertilisers (rubric 28.4), built under the control of an architect or one of the engineers it lists. Chapters I to III are therefore binding conditions on the operator of those stores, not a recommendation; a) names no alternative code, and departures rest on the annex's own expert-study clauses or on the environmental permit. Art. 5.28.2.3, § 9 applies only § 2, b) to f) to slurry stores that already existed (from 1 January 1998), so a) and the annex do not reach those by that route. A contractor is bound only through the operator's order; the text sets no duty on the builder as such.","Scope gap, added on review: art. 5.28.2.1, § 1 takes animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 (rubric 9, governed by chapter 5.9; the rubric text was not read here) out of section 5.28.2, so art. 5.28.2.3 does not make annex 5.28 binding for them. For those stores art. 5.9.2.3, § 2 (version from 23 February 2017 in the saved copy) still refers to 'bijlage 5.9., hoofdstuk 1 of 2', an annex the saved copy shows as repealed on 1 October 2019. Whether annex 5.28 binds for manure stores attached to such an installation is not settled by the saved texts and is a question for a human.","The cited Belgian standards (NBN N 15-001, NBN B 15-103, NBN B 15-104, ENV 1992) may have been withdrawn or replaced by Eurocodes; the current equivalents were not checked.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use. The Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists annex 5.28 and arts. 5.28.2.3 and 5.28.4.3 in their versions from 1 October 2019 and art. 5.28.2.1 from 4 October 2014, all with no end date.","LR5 improvement 2026-12-23: three initial reviews (Opus claude-w25-rev-a and -b, GPT-6.2 chatgpt-20261221-lr7c-ctx-b731) found the cumulative slab conditions incomplete. Added from the same passage: design and execution standards, the 'o.a.' durability list with exposure class 5b and curing. Added from art. 5.28.4.3, § 2, 1°: the protection-zone restriction, the expert-study clause and the 1 October 2022 transition for rubric 28.4 stores; the art. 5.28.2.3, § 9, 2° transition for existing slurry stores is now bound to its quote. The cited standards are not archived; no current replacement is asserted.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b

- inputSha256: `07fd35db964a394f53ca99b41d801971477742c35d17b99ff37a88d939305b89`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context), flemish-vlarel-2010/p-14aee1e494f1d917ca142080 (cited), flemish-vlarel-2010/p-e9fe6adf8511efc897f52738 (cited), flemish-vlarel-2010/p-68ecd8b3f86c39cf703d3649 (context), flemish-vlarel-2010/p-12ac68192c4242feb91982df (context), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (cited), flemish-vlarel-2010/p-7fc6019a34d12a819c34a36c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b","kind":"definition","title":"VLAREL art. 6, 7°, a), and second subparagraph (wording from 1 January 2026; unchanged on 11 December 2026 and 1 January 2027): a drilling company (boorbedrijf) is recognised for one or more disciplines: 1) dewatering including test dewatering (rubric 53.1, 1°), 2) other groundwater extractions shallower than 500 m, 3) stability and geotechnical borings except those of rubrics 55.2 and 55.3, 4) vertical borings of rubric 55.1 and borings under its exception, 5) other borings; borings under the Soil Decree, foundation borings, drainages, hand borings and horizontal borings that need no permit are excluded from all disciplines; holders of any discipline are also recognised to build and change piezometers; the competent authority is the VMM","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);\nb) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-e9fe6adf8511efc897f52738","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;"}],"actor":{"text":"A company that drills for dewatering, groundwater extraction, geotechnical or stability investigation, vertical boreholes (such as closed geothermal loops of rubric 55.1) or other borings in Flanders.","evidenceIds":["e1"]},"action":{"text":"Recognition as a drilling company is granted per discipline: 1) dewatering, including test dewatering; 2) other groundwater extractions of less than 500 m depth; 3) stability and geotechnical borings except those of rubrics 55.2 and 55.3; 4) vertical borings of rubric 55.1 and borings falling under its exception, in both cases except the borings of point 3); 5) other borings.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Holders of any of these disciplines are also recognised to build, change and convert piezometers (peilputten).","evidenceIds":["e7"]},{"text":"The competent authority is the entity within the Flanders Environment Agency (VMM) competent for recognising drilling companies.","evidenceIds":["e8"]}],"exceptions":[{"text":"Excluded from all disciplines: borings under the Soil Decree and its implementing decrees, foundation borings, drainages, hand borings, and horizontal borings in so far as they need no permit.","evidenceIds":["e1"]}],"limitations":["Geothermal drilling is not named as such; that closed vertical ground loops fall under rubric 55.1 (discipline 4) is an assumption based on VLAREM II, not verified here.","Existing propositions on VLAREM II (lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697) quote an annex that refers geotechnical borings to 'artikel 6, 7°, c)'; in the current VLAREL, geotechnical borings are discipline 7°, a), 3), and 7°, c) is the fire-protection company. The VLAREM reference appears outdated.","Whether the 'foundation borings' exclusion covers piling, ground anchors or soil-mix work by a construction company was not determined; the text gives no definition.","Annex numbering of disciplines a), 1) to 5) is relied on by VLAREM II arts. 5.53.1.2, 5.53.6.1.2, 5.55.1.2 and 6.9.1.1 (existing propositions).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): art. 6, 7°, a), with its discipline list and the second subparagraph on piezometers keeps the same wording in the art. 6 version from 11 to 31 December 2026 (passages p-2c1c256e6620333a0ccd02fe, p-9b5e68cee2f72f0f9e49c5c4, p-6c68374504d9888f251e54f2, p-adf5222c998169ea3903e6c8 and p-0783415fc995ea87fa41d188) and in the art. 6 version from 1 January 2027 (passages p-d62194cccf309d6badd7ce17, p-90dca65d0595dbe20a64e255, p-8cf2fac7aba6445c6e654217, p-ae87c213ab2f86a7df251f40 and p-62eea6bc0b13542b0a4da616); the only changes to art. 6 in those versions are point 5°, b) (air laboratory, new legal basis from 11 December 2026), point 3° (environmental coordinators and verifiers, without content from 1 January 2027) and the reference in point 4°, a) (from 1 January 2027); art. 4, § 1, 43°, f), keeps the same wording in the art. 4 version from 1 January 2027 (passages p-10feb13475555b3adcffdb45, p-2bdcd3c7fe1ec29387601495, p-dd21ee0031dfe004fad89eaa and p-70776ac28a89af87a215d368), whose only change is that § 1, 43°, a) no longer names art. 6, 3° (environmental coordinators). No successor proposition is needed because the quoted wording does not change.","LR5 improvement 2026-12-23: the action now states that both items of discipline 4) except the borings of point 3) (e5). In point 7°, a) the words 'voor zover die niet vergunningsplichtig zijn' follow 'horizontale boringen'; this record reads them as qualifying only horizontal borings, but the text can also be read as qualifying the whole list of excluded borings (e1); the archived text does not settle which reading applies.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0

- inputSha256: `11233ebdb28925454160ae5e8ab298021579c5529acac2bf079c48004b852d14`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5c55f993247e4c3872de6dee (context), flemish-vlarem-ii-1995/p-ba0b0de9b2f5ff9755e3678c (cited), flemish-vlarem-ii-1995/p-1feb00f985dafda0c2b9a34d (cited), flemish-vlarem-ii-1995/p-319024e51a70d8bfa3b292e9 (context), flemish-vlarem-ii-1995/p-70c0024b3babbd976ae52dc5 (context), flemish-vlarem-ii-1995/p-7994c675b60f28b2be8bcd8a (cited), flemish-vlarem-ii-1995/p-880f808d7ad283d5f0e9d0ad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0","kind":"obligation","title":"VLAREM II chapter 6.12 (arts. 6.12.1, 6.12.2 and 6.12.8): for all outdoor building, demolition and infrastructure works carried out by a contractor, the executor of the works takes the necessary measures to keep dust emissions as low as possible; the duties of arts. 6.12.2 to 6.12.7 apply from 1 January 2017","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba0b0de9b2f5ff9755e3678c","versionStart":"2016-09-05","quote":"Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1feb00f985dafda0c2b9a34d","versionStart":"2016-09-05","quote":"De uitvoerder van de werken neemt de nodige maatregelen om stofemissies tijdens bouw-, sloop- en infrastructuurwerken zo laag mogelijk te houden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7994c675b60f28b2be8bcd8a","versionStart":"2016-09-05","quote":"De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7."}],"actor":{"text":"The executor of the works (uitvoerder van de werken).","evidenceIds":["e2"]},"action":{"text":"Take the necessary measures to keep dust emissions during building, demolition and infrastructure works as low as possible.","evidenceIds":["e2"]},"conditions":[{"text":"Outdoor building, demolition or infrastructure works carried out by a contractor.","evidenceIds":["e1"]}],"timing":[{"text":"The duties of arts. 6.12.2 to 6.12.7 apply to the executor from 1 January 2017.","evidenceIds":["e3"]}],"limitations":["Chapter 6.12 sits in part 6 (conditions for non-classified installations); the source's heading records its insertion by the Flemish government decree of 18 March 2016 with effect from 5 September 2016. Who the 'uitvoerder van de werken' is when a main contractor subcontracts was not researched.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","LR5 improvement 2026-12-23: compared with the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13): its table of contents lists arts. 6.12.1, 6.12.2 and 6.12.8 as '05/09/2016 - ...' (no end date) under the chapter heading that records insertion by the Flemish government decree of 18 March 2016 (art. 168) from 5 September 2016, and the quoted wording reads the same there. The specific measures are separate records: art. 6.12.3 (lk-656bcec1-028e-4fd5-893b-60c4cf1f5396), art. 6.12.4 (lk-2e357e8a-9bf4-41df-8d25-fdf4d0ef631d), art. 6.12.6 (lk-c28ed0a5-245d-4c85-8913-53d04132c9a6) and art. 6.12.7 with annex 6.12 (lk-1ec33937-3aae-4fac-9572-6c731d53ea80); art. 6.12.5 (maintenance and control of technical installations that cause or reduce dust emissions, listed as '... - ...' in that copy) has no record. The Gazette text of the decree of 18 March 2016 was not read, and the split of the executor's duties between a main contractor and subcontractors remains unresearched.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-4cc88f44-1e63-4c0c-b51a-a86728784161

- inputSha256: `731518b5676e82d1f986e6d7e464dd2b892e3b8c00ee47f89c4334f061872d5c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4411380cae45dd9afbe2dacc (context), flemish-vlarem-ii-1995/p-7731d5b223eff5621f830f7f (cited), flemish-vlarem-ii-1995/p-7342487f745b6fe9297611e4 (context), flemish-vlarem-ii-1995/p-7dd52f5af161c5e386c953b0 (context), flemish-vlarem-ii-1995/p-8c6590ee880f7a94eb9e9b61 (cited), flemish-vlarem-ii-1995/p-89e4683ae3557a04d5534fc0 (context), flemish-vlarem-ii-1995/p-6989e4aff26ab555d3b2a62b (context), flemish-vlarem-ii-1995/p-fa3cdc80bb33c92285de2833 (cited), flemish-vlarem-ii-1995/p-cea91233db06dd29c3064a5c (context), flemish-vlarem-ii-1995/p-7a35ec4dea494716b8d145bf (context), flemish-vlarem-ii-1995/p-2f86736cd593167aa248f475 (cited), flemish-vlarem-ii-1995/p-499c57cce53305d51c239173 (cited), flemish-vlarem-ii-1995/p-c4880f4c17af41a37506e2ed (context), flemish-vlarem-ii-1995/p-4140b83a8ad20e7b1d9dadf6 (context), flemish-vlarem-ii-1995/p-3d112a522461e64f6d17efe1 (cited), flemish-vlarem-ii-1995/p-9b5a378b2a2061b2b0f0841c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4cc88f44-1e63-4c0c-b51a-a86728784161","kind":"prohibition","title":"VLAREM II art. 4.2.2.1 (version from 23 February 2017), industrial wastewater without hazardous substances: industrial wastewater discharged under section 4.2.2, into surface water or the public sewer, may not contain substances of annex 2C (or of its families and groups) in concentrations above the classification criteria in the column 'indelingscriterium GS' of annex 2.3.1, art. 3, nor any other substance at a level harmful to human health, flora or fauna; for discharge into surface water the same applies to substances that can cause eutrophication; annex 2C substances may be discharged in concentrations higher than those criteria only where the permit sets emission limits for them (art. 4.2.3.1, 3°); both articles say 'hoger dan' (higher than) while the annex 2.3.1 legend makes the criterion the concentration from which ('vanaf wanneer') the water counts as industrial wastewater with hazardous substances, so a concentration exactly equal to a criterion is not settled by the text","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7731d5b223eff5621f830f7f","versionStart":"2017-02-23","quote":"ART. 4.2.2.1. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7731d5b223eff5621f830f7f","versionStart":"2017-02-23","quote":"Het onder deze afdeling bedoelde bedrijfsafvalwater, ongeacht of het in gewone oppervlak-tewateren dan wel in de openbare riolering wordt geloosd, mag binnen de in art. 1.1.2. gegeven omschrijving, geen stoffen bevatten in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, die conform bijlage 2C als gevaarlijke stof zijn te beschouwen of die behoren tot de families en groepen van stoffen vermeld in deze bijlage 2C,"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7731d5b223eff5621f830f7f","versionStart":"2017-02-23","quote":"noch enige andere stoffen met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, van de flora of de fauna."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7731d5b223eff5621f830f7f","versionStart":"2017-02-23","quote":"Hetzelfde geldt eveneens voor de lozing in oppervlaktewateren van stoffen die eutrofiring van de ontvangende wateren kunnen veroorzaken."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c6590ee880f7a94eb9e9b61","quote":"Afdeling 4.2.2. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa3cdc80bb33c92285de2833","versionStart":"2019-01-01","quote":"4° kolom \"Indelingscriterium GS\": de concentratie vanaf wanneer het afvalwater beschouwd moet worden als \"bedrijfsafvalwater met gevaarlijke stoffen\";"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f86736cd593167aa248f475","versionStart":"2017-02-23","quote":"LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN AQUATISCH MILIEU"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f86736cd593167aa248f475","versionStart":"2017-02-23","quote":"7) | metalen en metaalverbindingen"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f86736cd593167aa248f475","versionStart":"2017-02-23","quote":"5) | persistente koolwaterstoffen en persistente en bioaccumuleerbare organische toxische stoffen"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-499c57cce53305d51c239173","versionStart":"2017-02-23","quote":"Lijst II omvat de stoffen, vermeld in artikel 3, in de kolom ‘Parameter’, van bijlage 2.3.1 van titel II van het VLAREM."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d112a522461e64f6d17efe1","versionStart":"2019-01-01","quote":"3° Van de gevaarlijke stoffen als bedoeld in bijlage 2C, mogen in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, enkel die stoffen worden geloosd waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrenswaarden zijn vastgesteld overeenkomstig het bepaalde in art. 2.3.6.1."}],"actor":{"text":"The operator of a classified installation that discharges industrial wastewater without hazardous substances (section 4.2.2), into ordinary surface water or the public sewer.","evidenceIds":["e2","e5"]},"action":{"text":"Ensures that the discharged industrial wastewater contains no annex 2C substances above the classification criteria (GS column of annex 2.3.1, art. 3) and no other substance at a level harmful to human health, flora or fauna.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The annex 2.3.1 legend describes the GS classification criterion as the concentration from which ('vanaf wanneer') wastewater must be treated as 'industrial wastewater with hazardous substances', while art. 4.2.2.1 and art. 4.2.3.1, 3° use concentrations 'hoger dan' (higher than) the criteria; the texts do not say which applies at a concentration exactly equal to a criterion.","evidenceIds":["e6","e2","e11"]},{"text":"Annex 2C covers, among others, list I families and groups such as metals and metal compounds and persistent hydrocarbons, and list II the substances named in the 'Parameter' column of annex 2.3.1, art. 3.","evidenceIds":["e7","e8","e9","e10"]},{"text":"For discharge into surface water, the ban also covers substances that can cause eutrophication of the receiving water.","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. 4.2.3.1, 3°: hazardous substances of annex 2C above the GS criteria may be discharged only where the environmental permit sets emission limits for them; such water then falls under section 4.2.3, not 4.2.2.","evidenceIds":["e11"]}],"limitations":["Written in the phase 2 follow-up of batch P1-080 (9 December 2026), which resolves the report's open point that art. 4.2.2.1 (assigned passage p-7731d5b223eff5621f830f7f, package rq-8f4beda718ca93cf4f8ba0a754dc463a) needed annexes 2C and 2.3.1. Context passages of flemish-vlarem-ii-1995: the table of contents (section 4.2.2 heading), annex 2C (p-2f86736cd593167aa248f475, p-499c57cce53305d51c239173), annex 2.3.1 art. 3 § 4 legend (p-fa3cdc80bb33c92285de2833) and art. 4.2.3.1 (p-3d112a522461e64f6d17efe1).","Source: Codex Vlaanderen open-data consolidation of VLAREM II archived as plain text; the passages carry no version ID. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.2.2.1 (from 23 February 2017), annex 2 with annex 2C (from 23 February 2017), annex 2.3.1 art. 3 (from 1 January 2019) and art. 4.2.3.1 (from 1 January 2019) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.2.2.1, art. 4.2.3.1, annex 2 with annex 2C or annex 2.3.1. The industrial-emissions decree replaces rubric 3.6 of the classification list (waste-water treatment installations, art. 41, 43°) and adds art. 4.2.1.4 (account taken of an external treatment plant when emission limits for indirect discharges are set in a permit); neither changes the rule quoted here. The versions from 23 February 2017 come from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 215 (p-e4d33f4c05e832596a7fbe87) only deletes the words 'van titel II van het Vlarem' from art. 4.2.2.1, and its art. 544 (p-a03333d2323e911495279edd) inserts annex 2 into VLAREM II, but the archived copy holds only the headings of that decree's annexes, not their text. The decree behind the versions from 1 January 2019 of art. 4.2.3.1 and annex 2.3.1, art. 3 is not archived, and the decrees that wrote the rest of art. 4.2.2.1 were not traced in the archive, so that wording and the text of annex 2 with annex 2C still rest on Codex.","The per-substance GS values (for example for benzene, metals or mineral oil) are in the long table of annex 2.3.1, art. 3, parts 1 to 5, which was read only for its legend; no value is proposed here. § 3 of that article adds that where a criterion is below the reporting limit of annex 4.2.5.2, the reporting limit applies. The quoted article text contains extraction artefacts ('oppervlak-tewateren', 'eutrofiring'); quotes keep them.","Scope: section 4.2.2 applies to discharges of classified installations; whether a company's vehicle or machine wash area or yard drainage is a classified discharge (rubric 3 of the classification list) was not checked. The general discharge limits of art. 4.2.2.1.1 (surface water) and 4.2.2.3.1 (public sewer, see lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725) apply alongside.","For Flie: if a depot has a wash bay with a discharge permit, Flie could hold the permit and any sampling reports as documents; Flie must not judge whether water contains hazardous substances.","LR5 improvement 2026-12-23: the equality case is recorded as unresolved, after a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c): arts. 4.2.2.1 and 4.2.3.1, 3° speak of concentrations 'hoger dan' the GS criteria, the legend of annex 2.3.1, art. 3, § 4, 4° of the concentration 'vanaf wanneer' the water counts as industrial wastewater with hazardous substances. No reading is chosen here; a concentration equal to a criterion needs the company's own decision or an authoritative answer before any discharge or classification rule is built on it. The Codex consolidation of 13 December 2026 lists art. 4.2.2.1 as '23/02/2017 - ...' and art. 4.2.3.1 as '01/01/2019 - ...' (no end date).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14

- inputSha256: `dad06b9ac6904a1e495284d2bfb7212dd4a6aac3ce82b8cc12775626bab9da96`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c39c298723d08d9be2fb5b34 (context), flemish-vlarem-ii-1995/p-2ab328d4b08fb733dae4bd93 (cited), flemish-vlarem-ii-1995/p-04b9574253140d50a1312347 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-8a3f2bbbb5eb8d9759824ae6 (context), flemish-vlarem-ii-1995/p-44e9973dcf21be4c7b1a2020 (cited), flemish-vlarem-ii-1995/p-38541cd67662003d455be2d0 (context), flemish-vlarem-ii-1995/p-c010b21e46f8964f1d336461 (context), flemish-vlarem-ii-1995/p-4618df812c03922a2eee3461 (cited), flemish-vlarem-ii-1995/p-5d2ef5fe76f7d45d0855075e (cited), flemish-vlarem-ii-1995/p-e1961126c2102ffaadb4764c (cited), flemish-vlarem-ii-1995/p-14bb781225c6837ce1709d66 (context), flemish-vlarem-ii-1995/p-8a8d08413bff1aae8efb638f (cited), flemish-vlarem-ii-1995/p-030301d4f9e9ab5b88e93c49 (cited), flemish-vlarem-ii-1995/p-0751baa7d49015bbe83d08cf (context), flemish-vlarem-ii-1995/p-ccc2a32aaa60b4b0a82f8207 (context), flemish-vlarem-ii-1995/p-7c562769709e03d36e1ee5c1 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (cited), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (cited), flemish-vlarem-ii-1995/p-0f953bc9c6a25f629f47bff2 (context), flemish-vlarem-ii-1995/p-506eade7d1273ebd5b0ea34a (cited), flemish-vlarem-ii-1995/p-cb9b329b7f66f0dbfae1c07d (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14","kind":"obligation","title":"VLAREM II art. 5.6.1.3.8 (above-ground storage of flammable liquids): unless the environmental permit provides otherwise, tanks stand at least 0.5 m from each other and at least half their height from the inner walls of the bund or the foot of the dykes; the second distance lapses for storage of dangerous liquids in double-walled tanks, tanks with a ring jacket or equivalent shielding that makes leaked liquid end up inside the bund, and for storage of flammable liquids with a flash point above 100 °C or of extra heavy fuel oil regardless of flash point, with a viscosity sufficient for leaked liquid to end up inside the bund; existing tanks and tanks first classified on 1 June 2015 follow transitional rules (arts. 5.6.1.3.17 and 5.6.1.3.18)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ab328d4b08fb733dae4bd93","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bedraagt de afstand tussen de houders onderling ten minste 0,5 m en tussen de houders en de binnenwanden van de inkuiping of de onderkant van de dammen ten minste de helft van de hoogte van de houders."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ab328d4b08fb733dae4bd93","versionStart":"2017-02-23","quote":"Deze laatste verplichting vervalt:\n1° bij opslag van gevaarlijke vloeistoffen in dubbelmantelhouders of houders met ringmantel of een gelijkwaardige afscherming, die er voor zorgt dat eventuele lekvloeistof binnen de inkuiping terechtkomt, of\n2° bij opslag van brandbare vloeistoffen met een vlampunt van meer dan 100 °C of extra zware stookolie, ongeacht het vlampunt, en een voldoende viscositeit waardoor de eventuele lekvloeistof binnen de inkuiping terechtkomt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44e9973dcf21be4c7b1a2020","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44e9973dcf21be4c7b1a2020","versionStart":"2026-11-03","quote":"| 1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4618df812c03922a2eee3461","versionStart":"2019-10-01","quote":"ART. 5.6.1.3.17. (vanaf 2019-10-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5d2ef5fe76f7d45d0855075e","versionStart":"2019-10-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1961126c2102ffaadb4764c","versionStart":"2019-10-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-030301d4f9e9ab5b88e93c49","versionStart":"2019-10-01","quote":"§6. In afwijking van paragraaf 4, voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a8d08413bff1aae8efb638f","versionStart":"2019-10-01","quote":"§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b0bd9ce08a897a0098c7b03","versionStart":"2017-02-23","quote":"ART. 5.6.1.3.18. (vanaf 2017-02-23)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-506eade7d1273ebd5b0ea34a","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1, voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ecec0351acc30204b3b3fd4","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."}],"actor":{"text":"The operator of a classified installation storing flammable liquids in above-ground containers.","evidenceIds":["e1"]},"action":{"text":"Keep the stated distances between containers and between containers and the bund walls.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.6.1 applies to storage places for flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1).","evidenceIds":["e3"]},{"text":"Rubric 6.4 (classification list, version from 3 November 2026) covers storage places for flammable liquids from a total capacity of 200 litres; its lowest class excludes joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels at a property used mainly as a dwelling.","evidenceIds":["e4","e5"]},{"text":"Liquid fuels labelled with GHS02 are not within this section: the rubric 17 note classifies liquid fuels without the GHS02 pictogram under rubric 6.4 instead of rubric 17.3, so GHS02-labelled fuels stay under rubric 17.3 and chapter 5.17, whose art. 5.17.4.3.8 sets the parallel spacing (lk-ee62cb3a-f326-47d0-8b3c-314e4649cc38).","evidenceIds":["e15"]}],"exceptions":[{"text":"Other provisions in the environmental permit.","evidenceIds":["e1"]},{"text":"The distance to the bund walls (not the 0.5 m between tanks) lapses for storage of dangerous liquids in double-walled tanks, tanks with a ring jacket or equivalent shielding that makes any leaked liquid end up inside the bund (second subparagraph, 1°).","evidenceIds":["e2"]},{"text":"The distance to the bund walls also lapses for storage of flammable liquids with a flash point above 100 °C, or of extra heavy fuel oil regardless of its flash point, with a viscosity sufficient for any leaked liquid to end up inside the bund (second subparagraph, 2°).","evidenceIds":["e2"]},{"text":"Existing tanks (art. 5.6.1.3.17, § 1: tanks whose operation was permitted on 1 January 1993 or whose permit renewal was then pending, tanks in use on 1 September 1991 that were not classified under title I of the General Regulation for Labour Protection, and tanks notified before 1 July 1993 under title I of VLAREM): the distance and prohibition rules do not apply to them (§ 2), but in derogation from § 4 existing tanks that are not part of a tank park had to comply with art. 5.6.1.3.8 by 1 January 2003 (§ 6). Read together, this suggests that the exemption from art. 5.6.1.3.8 remains only for existing tanks that are part of a tank park; the text does not say so expressly.","evidenceIds":["e6","e7","e8","e9"]},{"text":"When an existing tank is replaced, the new tank meets all rules of the chapter except the separation distances (art. 5.6.1.3.17, § 5); the text does not say whether the spacing of art. 5.6.1.3.8 counts as a separation distance.","evidenceIds":["e10"]},{"text":"Above-ground tanks not classified before 1 June 2015 and classified in rubric 6.4 from that date: the distance and prohibition rules and the separation distances do not apply (art. 5.6.1.3.18, § 1), but those that are not part of a tank park comply with art. 5.6.1.3.8 by 1 June 2020 at the latest, unless the permit says otherwise (§ 4); a replacement tank meets all rules of the section except the distance and prohibition rules and the separation distances (§ 2).","evidenceIds":["e11","e12","e13","e14"]}],"quantities":[{"text":"At least 0.5 m between containers; at least half the container height between containers and the bund's inner walls.","evidenceIds":["e1"]}],"limitations":["The article belongs to subsection 5.6.1.3 (above-ground storage of flammable liquids) per the source's table of contents, which shows this version (from 23 February 2017) as current; other articles of the subsection have versions from 1 January 2025. Art. 5.6.1.3.7 sets the bund capacity and art. 5.6.1.3.1 exempts double-walled containers with permanent leak detection from the bund; they are not claimed here. Art. 5.6.1.1.1, § 2 excludes short storage linked to transport.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","LR5 improvement 2026-12-23: the two exceptions of the second subparagraph now keep their exact qualifiers (dangerous liquids; ring jacket or equivalent shielding; regardless of flash point; sufficient viscosity), after a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c); the transitional rules of arts. 5.6.1.3.17, §§ 1, 2, 5 and 6, and 5.6.1.3.18, §§ 1, 2 and 4, and the rubric 17.3 boundary for GHS02 fuels were added after a blind Opus initial review (claude-w25-rev-a). Art. 5.6.1.3.18, § 7 (tanks permitted under the former rubrics 17.2 or 17.3 before 1 June 2015) was read but not claimed. The Codex consolidation of 13 December 2026 lists art. 5.6.1.3.8 as '23/02/2017 - ...', art. 5.6.1.3.17 as '01/10/2019 - ...' and art. 5.6.1.3.18 as '23/02/2017 - ...' (no end date).","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5023e19c-639d-49f0-9051-89ff3c3ce65b

- inputSha256: `494b09c405039be0e2b535088c8b29148e275b07aa234c18a4ba8ce22f6be1cf`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-88ac6cdbf5634a15a1417559 (context), flemish-vlarem-ii-1995/p-7031adb5640329e6c78901f1 (cited), flemish-vlarem-ii-1995/p-c67e0db8ea46bb7d9310854e (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context), flemish-vlarem-ii-1995/p-26aca010dd1b4f3d13163a56 (context), flemish-vlarem-ii-1995/p-71769b721271d454f9ad3a02 (cited), flemish-vlarem-ii-1995/p-28087a67bb3a6c2f77d3d958 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5023e19c-639d-49f0-9051-89ff3c3ce65b","kind":"obligation","title":"Groundwater extraction, damage to nearby buildings (VLAREM II art. 6.9.1.1bis, from 1 October 2019): the user of a groundwater extraction that is not classified (chapter 6.9, art. 6.9.0.1) takes all precautions to avoid damage to immovable property within the extraction's radius of influence","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7031adb5640329e6c78901f1","versionStart":"2019-10-01","quote":"De gebruiker van de grondwaterwinning neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedstraal van een grondwaterwinning te vermijden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71769b721271d454f9ad3a02","quote":"De exploitant neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedsstraal van een grondwaterwinning te vermijden."}],"actor":{"text":"The user ('gebruiker') of a groundwater extraction.","evidenceIds":["e1"]},"action":{"text":"Take all precautions to avoid damage to immovable property (buildings, structures) within the radius of influence of the groundwater extraction.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 6.9 applies to non-classified ('niet ingedeelde') discharges into groundwater, groundwater extraction and drilling (art. 6.9.0.1), in part 6 of VLAREM II on non-classified installations. A classified groundwater extraction (chapter 5.53, 'Winning van grondwater') is outside chapter 6.9; for it art. 5.53.1.3 puts a parallel duty on the operator.","evidenceIds":["e2","e3"]},{"text":"Applies within the radius of influence ('invloedstraal') of the extraction; the provision gives no distance or method to determine that radius.","evidenceIds":["e1"]}],"limitations":["Chapter 6.9 sits in part 6 of VLAREM II (environmental conditions for non-classified installations). Whether construction dewatering ('bemaling') of a given site is a classified extraction under the classification list (annex 1 to VLAREM II), and so falls under chapter 5.53 instead of chapter 6.9, depends on facts and on the classification thresholds and exemptions, which were not read here.","The provision states a duty of care but no specific measure (monitoring of settlement, condition surveys, recharge); what counts as 'all precautions' is not defined here.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","LR5 improvement 2026-12-23: the chapter 6.9 scope (art. 6.9.0.1) is now a condition and the classified counterpart is named, after a blind Opus initial review (claude-w25-rev-b): art. 5.53.1.3 makes the operator ('exploitant') of a classified extraction take all precautions against damage to immovable property within the radius of influence and, where settlement-sensitive soils such as peat may be drained, have a condition survey made at its own cost before the extraction is put into use of the constructions in such soils whose stability drainage endangers within the zone of influence; settlement markers are fitted on those constructions and levelled against a reference point outside that zone. That article is shown without a start date ('vanaf ' in flemish-vlarem-ii-1995, '... - ...' in the copy of 13 December 2026) and has no record of its own. The earlier note that a dewatering may fall under 'both' chapters was dropped. Art. 6.9.0.1 is also stated in lk-3891b22d-79b7-46bd-be93-370db8d51c25. The Codex consolidation of 13 December 2026 lists art. 6.9.0.1 as '05/03/2010 - ...' and art. 6.9.1.1bis as '01/10/2019 - ...' (no end date).","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-520fbb18-1918-4184-bf77-6ad9652188d7

- inputSha256: `f33411f0f173f5e508ca1c34bcc9100862ef527befcd344dad08000140699c31`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-807c9b4f2b37d04fbf5e4f9e (context), flemish-vlarem-ii-1995/p-e40ba8319afc6f0d3790d8be (cited), flemish-vlarem-ii-1995/p-32d1b431df1f0da22c14111f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-520fbb18-1918-4184-bf77-6ad9652188d7","kind":"obligation","title":"VLAREM II art. 4.1.7.3, spilled pollutants: without prejudice to section 4.1.12 (risk control), spilled polluting substances, diluted or not, are removed in accordance with the applicable regulations","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40ba8319afc6f0d3790d8be","versionStart":"2013-09-20","quote":"Met behoud van de toepassing van afdeling 4.1.12 moeten gemorste, al dan niet verdunde, verontreinigende stoffen verwijderd overeenkomstig de van toepassing zijnde reglementering."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40ba8319afc6f0d3790d8be","versionStart":"2013-09-20","quote":"Verwijderen van gemorste verontreinigende stoffen"}],"actor":{"text":"Not named: the article is worded in the passive. This record reads it as addressed to the operator of a classified installation in Flanders, as part 4 sets conditions for classified installations; the article itself does not say so.","evidenceIds":["e1"]},"action":{"text":"Removes spilled polluting substances, diluted or not, in accordance with the applicable regulations (waste and soil rules).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies alongside the incident rules of section 4.1.12.","evidenceIds":["e1"]}],"limitations":["Research package rq-080cf3e16f608c5f4bbdd97dd35b701f (flemish-vlarem-ii-1995). Assigned passages p-e40ba8319afc6f0d3790d8be.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. The Codex consolidation on 9 December 2026 shows the cited version (art. 4.1.7.3, from 20 September 2013) as current, with no later or announced version. A Codex consolidation is not the Belgian Official Gazette: the amending decrees published there were not read.","Part 4 of VLAREM II sets general environmental conditions for classified installations or activities (ingedeelde inrichtingen) and applies to the whole environmental-technical unit (art. 4.1.0.1, not cited). The duty is the operator's (exploitant) under the environmental permit or notification; whether a company depot, workshop, fuel storage or a temporary site installation (for example dewatering) is a classified installation, and who its operator is, was not checked.","The 'applicable regulations' (waste decree, VLAREMA, soil decree) were not read. Art. 4.1.7.4 (assigned passage p-32d1b431df1f0da22c14111f) is shown as '...' (no text) in this version.","For Flie: a fuel or oil spill on a site or depot could be logged with photos and the disposal evidence (waste receipt) as for other site waste.","LR5 improvement 2026-12-23: the actor is stated as a reading, not as the article's wording, after a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c). Art. 4.1.0.1 (read) says only that part 4 applies to the whole environmental-technical unit. Section 4.1.12 and the waste and soil rules that the article refers to remain unread; no disposal route, incident notification or soil measure follows from this article alone. The Codex consolidation of 13 December 2026 lists art. 4.1.7.3 as '20/09/2013 - ...' (no end date).","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-52a2bd62-f1d5-4e81-936a-6d323361d5db

- inputSha256: `fa51ab6076d32e26ccc570d02d836ac6cfa3e669bf14c2390995ebfb39d2eba4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-05b7d89811a3d764e95024c0 (context), flemish-vlarem-ii-1995/p-3e2fb30f90c3006e2632bb96 (cited), flemish-vlarem-ii-1995/p-0a70006077381400491dd36a (cited), flemish-vlarem-ii-1995/p-b2073d57f1d0056cee6f823c (context), flemish-vlarem-ii-1995/p-35bf070b6c2e1ac38e76325c (context), flemish-vlarem-ii-1995/p-654eebffec521060ae1db62e (cited), flemish-vlarem-ii-1995/p-8337f0e2d46dbcbea100eb05 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52a2bd62-f1d5-4e81-936a-6d323361d5db","kind":"obligation","title":"VLAREM II annex 4.2.5.1 (version from 1 October 2019), applied by art. 4.2.5.1.1, § 1: flow meter, calibration and logbook for a control installation on a closed discharge","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3e2fb30f90c3006e2632bb96","versionStart":"2019-10-01","quote":"Behalve waar aangetoond wordt dat het technisch niet mogelijk is, wordt in een inductieve magnetische debietmeter voorzien:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3e2fb30f90c3006e2632bb96","versionStart":"2019-10-01","quote":"Dat houdt een fabriekskalibratie en minimaal een tweejaarlijkse controle in."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3e2fb30f90c3006e2632bb96","versionStart":"2019-10-01","quote":"De exploitant houdt een technisch dossier en een logboek per debietsmeter, conform de voormelde code van goede praktijk, ter inzage voor de toezichthouder en de Vlaamse Milieumaatschappij. Dat technisch dossier en logboek moeten uiterlijk op 1 juli 2020 beschikbaar zijn;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3e2fb30f90c3006e2632bb96","versionStart":"2019-10-01","quote":"c) waarvan de meetfout van de gecontroleerde debietmeter niet meer dan 5% mag bedragen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0a70006077381400491dd36a","versionStart":"2019-10-01","quote":"1) die toelaat gedurende ten minste vier dagen autonoom mengmonsters van ten minste 6 liter per dag samen te stellen en dit proportioneel met het debiet van het geloosde afvalwater;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"- voor debieten > 2 m3/uur of > 20 m3/dag: de plaatsing van een meetgoot (bij voorkeur) volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen of een andere evenwaardige meetmogelijkheid;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"- voor debieten > 50 m3/uur (lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat) of > 100 m3/uur (lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat): de plaatsing van debietsmeet- en bemonsteringsapparatuur"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient deze controle-inrichting vanaf de hierna vermelde debieten bovendien te beantwoorden aan de volgende eisen:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3e2fb30f90c3006e2632bb96","versionStart":"2019-10-01","quote":"De controle-inrichting omvat in dit geval de volgende onderdelen: een debietmeetsysteem en, als de meting van andere parameters verplicht is, ook meet- en monstername-apparatuur."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3e2fb30f90c3006e2632bb96","versionStart":"2019-10-01","quote":"d) die voorzien is van een kentekenplaatje met de aanduiding van het debiet dat overeenstemt met 20 mA.\nStroomafwaarts van de inductieve magnetische debietmeter moet een monster van het afvalwater genomen kunnen worden."}],"actor":{"text":"Operator with a wastewater control installation on a closed discharge.","evidenceIds":["e1","e3"]},"action":{"text":"Provide an inductive magnetic flow meter, have it factory-calibrated and checked at least every two years, and keep a technical file and logbook per flow meter available for inspection; the meter carries an identification plate showing the flow that corresponds to 20 mA, and a sample of the wastewater can be taken downstream of it.","evidenceIds":["e1","e2","e3","e10"]},"conditions":[{"text":"Unless the environmental permit says otherwise, art. 4.2.5.1.1, § 1 (version from 23 February 2017) applies the annex: a measuring flume (preferably) per annex 4.2.5.1, or another equivalent measuring arrangement, above 2 m3 an hour or 20 m3 a day of industrial wastewater, and flow-measuring and sampling equipment per the annex above 50 m3 an hour (with hazardous substances) or 100 m3 an hour (without).","evidenceIds":["e8","e6","e7"]},{"text":"Applies to control installations on a closed discharge.","evidenceIds":["e1"]}],"exceptions":[{"text":"No inductive magnetic flow meter where it is shown to be technically impossible.","evidenceIds":["e1"]}],"timing":[{"text":"Technical file and logbook available by 1 July 2020 at the latest.","evidenceIds":["e3"]},{"text":"Minimum check every two years.","evidenceIds":["e2"]}],"quantities":[{"text":"Maximum measuring error 5%.","evidenceIds":["e4"]},{"text":"Only where measuring other parameters is mandatory does the control installation also include measuring and sampling equipment (opening words of part C); that equipment must then be able to compose flow-proportional composite samples of at least 6 litres a day autonomously for at least four days.","evidenceIds":["e9","e5"]}],"limitations":["The annual check and sealing during a sampling campaign for the wastewater levy, and the corrective actions after a measuring error above 5%, are in the same passage but not separately analysed here.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists art. 4.2.5.1.1 and annex 4.2.5.1 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Art. 4.2.5.1.1 is read here only for how it applies the annex; its thresholds are in lk-413fa5a9. Whether a construction site's discharge (for example of dewatering water) needs such an installation depends on that article and the environmental permit, and is not established here. The register entries are the environmental permit conditions (REG-21d350fa) and, for discharges of pumped water, water management (REG-d6256ca1).","LR5 improvement 2026-12-23: the sampling quantity is now tied to the opening words of part C (measuring and sampling equipment only where measuring other parameters is mandatory), after blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b); the identification plate of 1° d) and the downstream sampling point were added. The facilities within 5 m of the meter (running water, earthed sockets, lighting) and the other sampling-equipment requirements of 2° are not claimed.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2

- inputSha256: `fa081ecbb26af9bc1e8c8374069a65b33c6d2b90b98a48026e2d8a6862e46d27`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-eeeb36bf7260f9a9679f5e85 (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (cited), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (context), flemish-vlarel-2010/p-841d56a1f20c4cf7b72c1a7b (context), flemish-vlarel-2010/p-9f4d0be9119fdb71d977fa93 (cited), flemish-vlarel-2010/p-78a9dbd97cd93248c61dad91 (context), flemish-vlarem-ii-1995/p-37ed6edf26a1bee103b19837 (context), flemish-vlarem-ii-1995/p-fa8179b1028bdebef5ca8ad2 (cited), flemish-vlarem-ii-1995/p-6801b64f63f57aeeec3b6f4c (context), flemish-vlarel-2010/p-83e16c23e7ac83f2788a7f4f (context), flemish-vlarel-2010/p-210680f2eccc32b92194e441 (cited), flemish-vlarel-2010/p-c46f0930d183e4fce62e0d72 (context), flemish-vlarem-ii-1995/p-fbde868f384bd1aa340a49c3 (context), flemish-vlarem-ii-1995/p-9560cc6c4357d024c490cfce (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2","kind":"definition","title":"VLAREL art. 6, 1°, c), and art. 11, 1°, with VLAREM II art. 1.3.1.1, § 2 (environmental expert in the discipline noise and vibration): an individually recognised expert must be a natural person (art. 11, 1°), while bodies recognised under the royal decree of 2 April 1974 are recognised by right within the noise subdomain only for testing and checking devices (art. 91, § 2); the recognition covers one or both subdomains — noise: acoustic investigations, drawing up and supervising remediation plans under VLAREM II annexes 4.5.2 and 4.5.3, and testing or checking devices and installations that can cause noise or are meant to measure it or remedy its nuisance, optionally also noise-damping or absorbing devices; vibration: vibration measurements, remediation plans and testing devices that cause vibrations or measure or remedy them; for acoustic investigations and remediation plans required by VLAREM II environmental or permit conditions, VLAREM II means an expert recognised in the subdomain noise","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-9f4d0be9119fdb71d977fa93","versionStart":"2013-05-03","quote":"De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c) :\n1° een natuurlijke persoon zijn;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa8179b1028bdebef5ca8ad2","versionStart":"2019-04-01","quote":"wordt met een milieudeskundige in de discipline geluid en trillingen bedoeld : een milieudeskundige in de discipline geluid en trillingen, deeldomein geluid, erkend volgens het besluit van de Vlaamse Regering van 19 november 2010"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-210680f2eccc32b92194e441","versionStart":"2013-05-03","quote":"Die erkenning geldt niet voor het opstellen en begeleiden van saneringsplannen als vermeld bijlage 4.5.3 van titel II van het VLAREM."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"ART. 6. (vanaf 2026-12-11 tot 2026-12-31)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9560cc6c4357d024c490cfce","versionStart":"2019-04-01","quote":"ART. 1.3.1.1. (vanaf 2019-04-01)"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-210680f2eccc32b92194e441","versionStart":"2013-05-03","quote":"§ 2. De lichamen, erkend met toepassing van het koninklijk besluit van 2 april 1974 houdende de voorwaarden en modaliteiten voor de erkenning van de laboratoria en lichamen die, in het kader van de bestrijding van de geluidshinder, belast zijn met het beproeven van en de controle op apparaten en inrichtingen, zijn binnen de perken van hun erkenning erkend binnen het deeldomein geluid voor het beproeven en controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te dempen, op te slorpen, te meten of de hinder ervan te verhelpen."}],"actor":{"text":"An environmental expert in the discipline noise and vibration recognised under VLAREL art. 6, 1°, c), who must be a natural person.","evidenceIds":["e1","e5"]},"action":{"text":"Is recognised for the subdomain noise (acoustic investigations, remediation plans under VLAREM II annexes 4.5.2 and 4.5.3, testing or checking noise-causing and noise-measuring or nuisance-remedying devices), the subdomain vibration (vibration measurements, remediation plans, testing vibration-causing and vibration-measuring or remedying devices), or both.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Testing or checking noise-damping or noise-absorbing devices is an optional part of the noise subdomain.","evidenceIds":["e3"]},{"text":"Where VLAREM II environmental or permit conditions require acoustic investigations or remediation plans, the expert meant is one recognised in the subdomain noise.","evidenceIds":["e6"]}],"exceptions":[{"text":"Bodies recognised under the royal decree of 2 April 1974 are recognised within the noise subdomain for testing and checking devices only, not for drawing up and supervising remediation plans under VLAREM II annex 4.5.3 (VLAREL art. 91, § 2).","evidenceIds":["e11","e7"]}],"timing":[{"text":"Art. 6 quoted in its version from 11 to 31 December 2026 (the version from 1 January to 10 December 2026 and the version from 1 January 2027 have the same point 1°, c)); VLAREM II art. 1.3.1.1 wording from 1 April 2019.","evidenceIds":["e8","e10"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Evidence also from the consolidated VLAREM II copy (flemish-vlarem-ii-1995, SHA-256 1acee144…dedbe744c, version of art. 1.3.1.1 from 1 April 2019). Whether a construction site, a crushing installation or another activity of the company needs an acoustic investigation or vibration measurement depends on VLAREM II chapter 4.5, sectoral conditions, the permit or municipal rules, none of which were read for this proposition.","The special recognition conditions of art. 11, 2°-3° (degree, three or five years of experience, training on annex 9 topics) and the transitional art. 91, § 1, were read but not restated because they bind the expert, not the company hiring it.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Successor wording (checked 10 December 2026 in the same saved Codex copy): art. 6, 1°, c), keeps the same wording in the art. 6 version from 11 to 31 December 2026 (passages p-2c1c256e6620333a0ccd02fe, p-9b5e68cee2f72f0f9e49c5c4, p-6c68374504d9888f251e54f2, p-adf5222c998169ea3903e6c8 and p-0783415fc995ea87fa41d188) and in the art. 6 version from 1 January 2027 (passages p-d62194cccf309d6badd7ce17, p-90dca65d0595dbe20a64e255, p-8cf2fac7aba6445c6e654217, p-ae87c213ab2f86a7df251f40 and p-62eea6bc0b13542b0a4da616); the only changes to art. 6 in those versions are point 5°, b) (air laboratory, new legal basis from 11 December 2026), point 3° (environmental coordinators and verifiers, without content from 1 January 2027) and the reference in point 4°, a) (from 1 January 2027). No successor proposition is needed because the quoted wording does not change.","LR5 improvement 2026-12-23: the art. 6 quotations (e1 to e4, e8) now cite the art. 6 version in force on 23 December 2026 (from 11 to 31 December 2026, passage p-2c1c256e6620333a0ccd02fe) instead of the version that ended on 10 December 2026; the quoted words are identical. The title no longer says without qualification that the recognition is held by a natural person: art. 11, 1° binds the individually recognised expert and art. 91, § 2 (e11) recognises bodies of the royal decree of 2 April 1974 within the noise subdomain for testing and checking devices only.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7

- inputSha256: `9f9f0072432e7291057afc818e022a1bcde27bfb14f13f892a5c0a2006ea38e7`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-e2bbb6811dbf33a7c42fe427 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-6a3ffd3cfd288f888e55db54 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-85e18185c3a0ba600d89bf96 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-government-decree-2024-07-19/p-50ca62741d7cd66cc20924e6 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-2afff791fdb8f0231bc4a29d (context), flemish-traffic-regulation-government-decree-2024-07-19/p-a4b8549961f39363b14fa27b (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-c12b76eeef1db2c3541c1135 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-6668cd77f0620334ac99112c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-744580074a94b9e2d2a27771 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ef7342bb6ef4a67ffe9c3007 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-12aea6a5af80fb8c9fb45508 (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7","kind":"deadline","title":"Flemish traffic regulation (government decree of 19 July 2024) arts. 1, 2, 61 and 62: the decree applies within the Flemish Region to traffic on and use of the public road, except rail vehicles that use the public road; art. 61 repeals the Road Code of 1 December 1975 (the preamble states that the federal government and the regions repeal it at the same time); it enters into force on 1 June 2027 under art. 62 as amended by art. 1 of the decree of 26 June 2026 (in force 20 July 2026), although the document header still states 1 September 2026; terms not defined in art. 2 take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road, with which the preamble says the decree is read together","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-6a3ffd3cfd288f888e55db54","quote":"Publicatie: 20 september 2024"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-6a3ffd3cfd288f888e55db54","quote":"Inwerkingtreding : 1 september 2026"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b5f39022c3539bebdd0f242a","quote":"Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-a4b8549961f39363b14fa27b","quote":"- Het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt gelijktijdig opgeheven door de federale overheid en de gewesten."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-a4b8549961f39363b14fa27b","quote":"- Dit besluit moet worden gelezen in samenhang met het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg. Beide teksten zijn complementair."},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-744580074a94b9e2d2a27771","quote":"Artikel 1. Dit besluit geldt binnen het Vlaamse Gewest voor het verkeer op de openbare weg en het gebruik ervan."},{"id":"e9","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-ef7342bb6ef4a67ffe9c3007","quote":"Met uitzondering van de begrippen, vermeld in het eerste lid, hebben de begrippen in dit besluit de betekenis, vermeld in het koninklijk besluit van 3 juni 2024."},{"id":"e10","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-744580074a94b9e2d2a27771","quote":"Spoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit."},{"id":"e11","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"In artikel 62 van het besluit van de Vlaamse Regering van 19 juli 2024 tot vaststelling van het Vlaams verkeersreglement wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."},{"id":"e12","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"ART 1. (vanaf 2026-07-20)"}],"actor":{"text":"Road users in the Flemish Region, including a company's drivers, vehicles and works on the public road, except rail vehicles that use the public road.","evidenceIds":["e8","e10"]},"action":{"text":"Apply the Flemish traffic regulation from its entry into force in place of the 1975 Road Code (art. 61), with undefined terms read in the meaning of the royal decree of 3 June 2024 (art. 2).","evidenceIds":["e3","e5","e9"]},"conditions":[{"text":"Applies within the Flemish Region to traffic on, and use of, the public road.","evidenceIds":["e8"]},{"text":"Terms not defined in art. 2 take the meaning given in the royal decree of 3 June 2024.","evidenceIds":["e9"]},{"text":"Context only, not an operative rule: the preamble (Motivering) states that the royal decree of 1 December 1975 is repealed at the same time by the federal government and the regions and that this decree must be read together with the royal decree of 3 June 2024, the two texts being complementary; the operative provisions are art. 61 (repeal) and art. 2, second subparagraph (definitions).","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Rail vehicles that use the public road are outside the scope of the decree (art. 1, second subparagraph).","evidenceIds":["e10"]}],"timing":[{"text":"Published in the Belgian Official Gazette on 20 September 2024.","evidenceIds":["e1"]},{"text":"Entry into force 1 June 2027 (art. 62; art. 1 of the decree of 26 June 2026, in force 20 July 2026, replaced '1 september 2026' by '1 juni 2027'); the header's 1 September 2026 was not updated.","evidenceIds":["e2","e3","e4","e11","e12"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","The regional register (REG-21d350fa) already notes the 1 June 2027 date and that the federal, Brussels and Walloon texts start the same day; the federal royal decree of 3 June 2024 is not part of this source.","Until 1 June 2027 any display in Flie should keep citing the rules in force (the 1975 Road Code) and show the Flemish articles as coming rules.","LR5 improvement 2026-12-23: two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found the art. 1 exclusion of rail vehicles missing and the preamble used as law. Added art. 1, second subparagraph (e10) to the title, actor and exceptions. e6 and e7 are statements of the preamble ('Motivering'), not operative provisions: that the federal government and the regions repeal the 1975 Road Code at the same time and that the decree is read together with the royal decree of 3 June 2024 are stated only as the preamble's words; the operative links are art. 61 (repeal, e5) and art. 2, second subparagraph (definitions, e9). The repeals by the federal government and the other regions are not shown by this source. The start date now also rests on the archived amending decree of 26 June 2026 (source flemish-traffic-regulation-start-date-decree-2026-06-26, art. 1, e11 and e12). Scope, repeal and commencement stay in one record because they state what enters into force on that date.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-government-decree-2015 p-b5bbc4e943873d6c76e9e1a4 (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
§ 8. De adviesinstanties, vermeld in artikel 5 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, verlenen advies in de gevallen, vermeld in artikel 3 van het voormelde besluit.
```

### flemish-permit-government-decree-2015 p-f82b7ec03008fe1cb3602f35 (cited by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
§ 9. De waterbeheerder verleent advies als een machtiging vereist is voor werken van verbetering en werken van wijziging aan onbevaarbare waterlopen van tweede en derde categorie conform artikel 12 en artikel 14 van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen, tenzij de vergunningsaanvrager al over een machtiging voor die werken beschikt.
```

### flemish-permit-government-decree-2015 p-1399ee7fdb06c2a3860a0c1b (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
§ 10. Het havenbedrijf verleent advies als het voorwerp van de vergunningsaanvraag binnen een havengebied ligt waarvan de grenzen zijn vastgesteld conform artikel 3, § 1, van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-047e7d135d255598b84e83cf (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
Titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid is van toepassing op de handhaving van deze wet en de uitvoeringsbesluiten ervan, met inbegrip van de verplichtingen die op grond daarvan worden opgelegd.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-de5c51e0c0605746399fec02 (cited by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
§ 1. Andere personen dan de bevoegde waterbeheerder mogen alleen inrichtingswerken of andere werken aan, over of onder de waterloop uitvoeren nadat ze daarvoor een machtiging van de bevoegde waterbeheerder hebben gekregen. De werken mogen de verwezenlijking van de goedgekeurde stroomgebiedbeheerplannen niet verhinderen en moeten verenigbaar zijn met de doelstellingen, vermeld in artikel 1.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018.
De machtiging kan voorwaarden opleggen om de vermelde werken in overeenstemming te brengen met de vereisten uit het eerste lid.
Als de bevoegde waterbeheerder een gunstig advies uitbrengt in het kader van de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, geldt dat als machtiging als de eventuele voorwaarden waarvan het gunstige advies afhankelijk wordt gemaakt, in de vergunning in kwestie worden opgelegd.
Het derde lid doet geen afbreuk aan artikel 9, § 2, noch aan het precaire recht van gebruik op het domein van de waterbeheerder.
De waterbeheerder oefent toezicht uit op de uitvoering van de werken zodat die verlopen volgens de afgeleverde machtiging en vergunningen.
Voor de waterlopen van de tweede en derde categorie bezorgt de bevoegde waterbeheerder binnen dertig dagen nadat hij de werken heeft goedgekeurd, de volgende gegevens van de uitgevoerde werken met impact op de ligging of het dwarsprofiel van de waterloop aan de provincie om de digitale atlas van de waterlopen en de publieke grachten te actualiseren:
1° de machtiging voor de werken, vermeld in het eerste lid, of de omgevings- vergunning met het geïntegreerde advies, vermeld in het derde lid;
2° een as-builtplan als dat beschikbaar is;
3° als er geen as-builtplan beschikbaar is, het uitvoeringsplan van de werken met de bijbehorende dwarsprofielen, dat bij de machtiging of de omgevingsvergunning hoort;
4° de datum van de controle van de werken door de waterbeheerder.
De Vlaamse Regering kan nadere regels bepalen over de wijze waarop het as- builtplan, vermeld in het zesde lid, 2°, of het uitvoeringsplan, vermeld in het zesde lid, 3°, wordt opgemaakt en bezorgd.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-e6f5412354b98af84ee298fa (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
§ 2. Tegen de beslissingen, vermeld in paragraaf 1, eerste lid, kan beroep worden ingesteld conform artikel 19, tweede tot en met vierde lid.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-7c24e8cfd3e6689c33a18ab4 (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
...
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-9c8daa3ac5f3a6f4ad658112 (cited by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
...
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-da246554e884a341863f179d (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
...
```

### flemish-permit-government-decree-2015 p-e2b0b9764399c6c94effe22f (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
Als een vergunningsaanvraag of een beroep betrekking heeft op twee of meer van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014, zijn de artikels die de adviesinstanties voor de vergunningsplichten in kwestie bepalen van toepassing. Daarbij hoeft dezelfde adviesinstantie als vermeld in artikel 35, 37, 38/1 of 38/3, maar één keer om advies gevraagd te worden en hoeft ze maar één advies uit te brengen.
Als de vergunningsaanvraag of beroep onderworpen is aan een milieubeoordeling conform artikel 4.3.3. van het DABM, worden de adviesinstanties vermeld in het eerste lid maar één keer om advies gevraagd en moeten ze maar één advies uitbrengen over de vergunningsaanvraag en het bijhorende project-MER.
```

### flemish-permit-government-decree-2015 p-ca4f905921452ab2c51a4dc9 (cited by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
§ 1. Over vergunningsaanvragen of beroepen die betrekking hebben op het uitvoeren van vergunningsplichtige stedenbouwkundige handelingen of op het verkavelen van gronden wordt advies verleend door de instanties en in de gevallen vermeld in dit artikel.
```

### flemish-permit-government-decree-2015 p-ed25387492a0db7a5762c33f (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
§ 2. De afdeling RO, bevoegd voor de omgevingsvergunning, verleent advies als het advies van de POVC of van de GOVC moet worden gevraagd.
De afdeling RO, bevoegd voor de omgevingsvergunning, kan subadviezen inwinnen van iedere dienst, instelling of organisatie die activiteiten ontwikkelt op het vlak van energie, leefmilieu, waterbeleid, landinrichting, natuurbehoud, ruimtelijke ordening, veiligheid of mobiliteit.
Tenzij het anders is bepaald in de adviesvraag, verlenen de instanties, vermeld in het tweede lid, het subadvies binnen een vervaltermijn van twintig dagen.
De vervaltermijn, vermeld in het derde lid, gaat in op de dag na de dag van ontvangst van de subadviesvraag.
Het tweede tot het vierde lid zijn niet van toepassing als de instanties, vermeld in het tweede lid, in het kader van de vergunningsaanvraag of het beroep over een eigen adviesbevoegdheid op het vlak van ruimtelijke ordening beschikken.
```

### flemish-vlarem-ii-1995 p-e9d07d7d5fcb08f12e22c0db (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 5. De afdeling, bevoegd voor milieuhandhaving, wordt vooraf schriftelijk op de hoogte gebracht van de datum en de uitvoerder van de emissiemetingen. De resultaten van de emissiemetingen worden ter inzage gehouden van de toezichthoudende overheid.
BIJLAGE 5.28. (vanaf 2019-10-01)
Bijlage 5.28. Opslagplaatsen voor meststoffen
HOOFDSTUK I REGELS VAN GOED VAKMANSCHAP VOOR HET BOUWEN VAN OPSLAGPLAATSEN VOOR MENGMEST EN VLOEIBARE ANDERE MESTSTOFFEN (MESTKELDER)
```

### flemish-vlarem-ii-1995 p-b67e08f980da06907f2109f7 (cited by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§1. Grondplaat
De grondplaat is een betonplaat, die minstens licht gewapend moet zijn en een dikte heeft van minimum 15 cm.
Zij moet worden ontworpen en uitgevoerd volgens NBN N 15-001, NBN B 15-103 en NBN B 15-104. Voor de berekening mag eveneens gebruik gemaakt worden van ENV 1992 (Eurocode 2). De ontwerper dient rekening te houden met de draagkracht en de zettingsgevoeligheid van de grond en met al de krachten, die zullen aangrijpen op de plaat.
Met betrekking tot de duurzaamheid moet zij o.a. voldoen aan AL de volgende voorwaarden :
een cement met een hoge sulfaatbestendigheid en low alkali moet gebruikt worden;
het beton moet beantwoorden aan de duurzaamheidseisen met betrekking tot blootstellingsklasse 5b (matig agressieve omgeving);
maximum water-cementfaktor van 0,5 en een minimum cementgehalte van 300 kg per m3;
het beton behoort minstens tot sterkteklasse C 25/30;
het beton dient nabehandeld te worden zoals voorgeschreven in hoofdstuk 10.6 van NBN B 15-001.
```

### flemish-vlarem-ii-1995 p-f9cffd465bfceeb4e3e3db94 (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§2. Opstaande muur
De dikte en de constructie zijn zodanig dat zowel aan de druk van de omliggende grond als aan deze van de meststof kan worden weerstaan zonder vorming van scheuren welke infiltratie zouden toelaten.
De opstaande muren bestaan uit hetzij:
metselwerk van betonblokken met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte);
De betonblokken moeten beantwoorden aan de norm NBN B 21-001, zijn vol, en behoren tot klasse f20 of hoger. Zij zijn geschikt voor buiten- en grondmetselwerk.
Met betrekking tot de hygrometrische krimp en opzwelling behoren zij tot de klasse ε 0,4. Zij dragen het BENOR-merk.
De metselmortel beantwoordt aan NBN B 14-001 en is van categorie M2. Zij is op basis van cement met een hoge sulfaatbestendigheid.
Omwille van de vereiste mestdichtheid moet de mortel tussen de blokken onderling en tussen de blokken en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
metselwerk op basis van holle betonnen stapelblokken, die achteraf met wapening en beton gevuld worden. Deze stenen worden aanzien als een verloren bekisting. Voor de eisen met betrekking tot het beton, zie «opstaande muur uit gewapend beton».
metselwerk op basis van baksteen met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte). De bakstenen moeten beantwoorden aan de norm NBN B 23-003 en behoren tot klasse f20 of hoger. Zij zijn van de soort «zeer vorstbestand» en geschikt voor buiten- en grondmetselwerk. De metselmortel beantwoordt aan NBN B 14-001, is van categorie M2 en op basis van cement met een hoge sulfaatbestendigheid. Omwille van de vereiste mestdichtheid moet de mortel tussen de stenen onderling en tussen de stenen en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
metselwerk van kalkzandsteen, volle of holle blokken met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte). De stenen moeten beantwoorden aan de norm NBN B 21-003. Met betrekking tot de hygrometrische krimp behoren zij tot de klasse epsilon 0,4. De metselmortel beantwoordt aan de norm NBN B 14-001, is van categorie M3 of van categorie M2 en M1 op voorwaarde dat een cement met een hoge sulfaatbestendigheid wordt gebruikt. Omwille van de vereiste mestdichtheid moet de mortel tussen de blokken onderling en tussen de blokken en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
kalkzandsteen-metselwerk met blokken of elementen, vol of hol, met lijmmortel verwerkt. De dikte bedraagt minimum 14 cm (voor meer dan 80 cm diepte) en minimum 19 cm (voor meer dan 120 cm diepte). De stenen moeten beantwoorden aan de norm NBN B 21-003 en dragen het BENOR-merk. Met betrekking tot de hygrometrische krimp behoren zij tot de klasse epsilon 0,4. De lijmmortel bevat cement als bindmiddel, alsook specifieke vul- en toeslagstoffen. De druksterkte bedraagt minimum 12,5 N/mm2; de hechtsterkte bedraagt minimum 0,4 N/mm2.
gewapend beton:
ontwerp en uitvoering volgens NBN B 15-001, NBN B 15-103 (of EN 1992) en NBN B 15-004. Minimale dikte: 10 cm.
het beton beantwoordt aan de duurzaamheidseisen met betrekking tot blootstellingsklasse 5 b, wanneer de bewaarplaats niet afgesloten is, en 5 c, wanneer ze wel afgesloten is:
5 b (matig agressieve omgeving): W/C < 0,5; min. 300 kg cement/m3
5 c (sterk agressieve omgeving): W/C < 0,45: min. 300 kg cement/m3
het beton met betrekking tot blootstellingsklasse 5 b behoort minstens tot sterkteklasse C 25/30; dit met betrekking tot blootstellingsklasse 5 c minstens tot sterkteklasse C 30/37.
cement met een hoge sulfaatbestendigheid dient aangewend te worden.
in afgesloten bewaarplaatsen dient het beton bedekt te worden met een zuurbestendige coating. Men kan ook opteren voor een verdikking van de betondekking met 1 cm.
```

### flemish-vlarem-ii-1995 p-5cfc8b8dba7fcb98c24337a6 (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
ART. 5.28.2.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b4ee10c1565793dd75f466db (cited by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-120de6f30151304b06751eb8 (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§2. De niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten worden als categorie 1-, categorie 2- of categorie 3-materiaal behandeld, verzameld en afgevoerd overeenkomstig de voorschriften, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-dcc5abfed1870279cd6c866b (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 1. Opslagplaatsen voor vaste dierlijke mest dienen uitgevoerd te worden zoals beschreven is in hoofdstuk 5.9., artikel 5.9.2.2 en artikel 5.9.8.5, § 1, § 2 en § 3.
```

### flemish-vlarem-ii-1995 p-c073a1522e039932ae74d02a (cited by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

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

### flemish-vlarem-ii-1995 p-807547792634a26c2587b41d (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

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

### flemish-vlarem-ii-1995 p-a76736d960b205d6fccc71ea (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 1. Opslagplaatsen voor andere vaste meststoffen voldoen aan al de volgende voorwaarden:
1° permanente opslagplaatsen voor andere vaste meststoffen zijn voorzien van een vloer die uitgevoerd is in verhard materiaal. De vloer is mestdicht. Als dat nodig is, wordt de mestdichtheid verzekerd door een mestbestendige afdichtingslaag. De opslagplaatsen zijn aan drie kanten omgeven door mestdichte wanden van voldoende hoogte die aan dezelfde eisen voldoen als de vloer. De vierde kant is zo aangelegd dat afspoeling van het drain- en regenwater uit die permanente opslagplaats niet mogelijk is;
2° de vloer is zo uitgevoerd dat uitloogwater en afvloeiwater worden opgevangen en verzameld in mestdichte, gesloten opslagruimten;
3° de opslagplaatsen worden zo geplaatst dat geurhinder voor de omgeving wordt voorkomen of beperkt tot de normale burenlast;
4° de opslagplaatsen voor andere vaste meststoffen en de bijbehorende opslagruimten zijn niet voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een verliesput.
```

### flemish-vlarem-ii-1995 p-b1a32f77de84946d0b901a41 (cited by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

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

### flemish-vlarem-ii-1995 p-0edc39d8a4e5a0572b2626ee (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 3. Exploitatie opslagplaatsen
De exploitant onderhoudt en controleert de mestopslagplaatsen regelmatig.
Bij definitieve buitengebruikstelling van een mestopslagplaats wordt die volledig leeggemaakt. Daarbij worden de nodige maatregelen getroffen voor explosiebeveiliging en om van bodem-, oppervlakte- en grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-08f2b25721432773b2510f40 (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 8. In geval uit het onderzoek van de in § 5 bedoelde waarnemingsbuizen of de gelijkwaardige controlevoorzieningen, of uit andere waarnemingen blijkt dat de mestdichtheid van de stallen of mestopslagplaatsen niet meer is verzekerd, treft de exploitant de nodige maatregelen om deze mestdichtheid zo vlug mogelijk te herstellen. De uitvoering van de herstelling dient geattesteerd door een architekt, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur (richting boerderijbouwkunde) of een bio-ingenieur in de landbouwkunde (landelijke genie).
```

### flemish-vlarem-ii-1995 p-9046add945185ef6c345ae03 (cited by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 9. Voorwaarden met betrekking tot bestaande mest­opslagplaat­sen.
1° Onverminderd de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde voorwaarden moeten de bestaande opslagplaatsen voor vaste mest vanaf 1 januari 1998 voldoen aan de bepalingen van artikel 5.9.2.2. § 1, 2 en 4.
2° Onverminderd de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde voorwaarden moeten de bestaande opslagplaatsen voor mengmest vanaf 1 januari 1998 voldoen aan de bepalingen van artikel 5.28.2.3. § 2 b) tot en met f).
```

### flemish-vlarem-ii-1995 p-e4be754619e4d6dc77cb3d6c (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
ART 5.28.4.2. (vanaf 2019-10-01)
Het is verboden een inrichting als bedoeld in artikel 5.28.4.1. te exploiteren die aan een van de volgende voorwaarden voldoet:
1° ze ligt geheel of gedeeltelijk in een waterwingebied, in een beschermingszone I, II of III of in een woongebied;
2° ze ligt op minder dan 100 meter afstand van een woongebied.
Het eerste lid geldt niet voor inrichtingen die al vergund zijn voor de opslag van dierlijke mest (rubriek 28.2 van de indelingslijst) of gedeelten ervan als vermeld in artikel 1.1.
```

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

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

### flemish-vlarel-2010 p-14aee1e494f1d917ca142080 (cited by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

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

### flemish-vlarel-2010 p-e9fe6adf8511efc897f52738 (cited by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-68ecd8b3f86c39cf703d3649 (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

```text
ART. 13/1. (vanaf 2026-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de airco-energiedeskundige, vermeld in artikel 6, 1°, f) :
1° een natuurlijke persoon zijn;
2° voldoen aan minstens een van de voorwaarden, vermeld in bijlage 13, die bij dit besluit is gevoegd;
3° in het bezit zijn van het certificaat van bekwaamheid inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, f), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/4, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/4, § 2, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, f);
4° ...
```

### flemish-vlarel-2010 p-12ac68192c4242feb91982df (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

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

### flemish-vlarel-2010 p-f74e9e4c95cd430f64135d4a (cited by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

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

### flemish-vlarel-2010 p-7fc6019a34d12a819c34a36c (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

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

### flemish-vlarem-ii-1995 p-5c55f993247e4c3872de6dee (context by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART. 6.11.1. (vanaf 2016-09-05)
Met behoud van de toepassing van het Veldwetboek, het Bosdecreet van 13 juni 1990 en het decreet Natuurbehoud van 21 oktober 1997, is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :
1° het maken van vuur in open lucht in bos- en natuurgebieden, als beheermaatregel wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven of als die activiteit als beheermaatregel is opgenomen in een goedgekeurd beheerplan of vergund door het Agentschap voor Natuur en Bos zoals voorzien in het Bosdecreet en het decreet Natuurbehoud;
2° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
3° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van het onderhoud van landschapselementen, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
4° de verbranding in open lucht van plantaardige afvalstoffen als dat vanuit fytosanitair oogpunt noodzakelijk is;
5° het verbranden van droog onbehandeld hout bij het maken van een kampvuur;
6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7° het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 6 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten. Die activiteit mag pas plaatsvinden met schriftelijke toestemming van de toezichthouder;
8° het verbranden van droog brandbaar materiaal, met uitzondering van afvalstoffen, droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven en de activiteit op een afstand van meer dan 100 meter van bewoning plaatsvindt;
9° de verbranding in open lucht, met uitzondering van afvalstoffen, in het kader van blusoefeningen, uitgevoerd door de brandweer van een gemeente, regio of bedrijf of door de civiele bescherming.
```

### flemish-vlarem-ii-1995 p-ba0b0de9b2f5ff9755e3678c (cited by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART 6.12.1. (vanaf 2016-09-05)
Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer.
```

### flemish-vlarem-ii-1995 p-1feb00f985dafda0c2b9a34d (cited by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART 6.12.2. (vanaf 2016-09-05)
De uitvoerder van de werken neemt de nodige maatregelen om stofemissies tijdens bouw-, sloop- en infrastructuurwerken zo laag mogelijk te houden.
```

### flemish-vlarem-ii-1995 p-319024e51a70d8bfa3b292e9 (context by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART 6.12.3. (vanaf 2016-09-05)
De uitvoerder van de werken neemt maatregelen om de stofemissies die afkomstig zijn van breekwerken, zandstralen, polijsten, slijpen, boren, frezen, zagen en slopen, te voorkomen. Daarvoor neemt de uitvoerder van de werken, rekening houdend met de lokale situatie, minstens een van de volgende maatregelen, voor zover ze realiseerbaar zijn rekening houdend met de veiligheidsvoorschriften en met de veiligheid van gebruikers van de openbare weg :
1° de afscherming van de locatie waar de activiteiten worden uitgevoerd, met doeken of zeilen zodat stofverspreiding naar de omgeving wordt voorkomen;
2° de beneveling van de locatie waar de activiteiten worden uitgevoerd;
3° de bevochtiging ter hoogte van de apparatuur die leidt tot stofvorming;
4° het gebruik van een rechtstreekse stofafzuiging op breekhamers, polijstmachines, slijpschijven, boormachines, freesmachines en schuurmachines.
Dit artikel is niet van toepassing op werven waarvan de totale duur van de werken minder dan een dag bedraagt.
```

### flemish-vlarem-ii-1995 p-70c0024b3babbd976ae52dc5 (context by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART 6.12.7. (vanaf 2016-09-05)
De uitvoerder van de werken stelt voor het eigen personeel en het personeel van derden procedures en instructies ter beschikking voor het transport, laden en lossen van stuivende stoffen en voor sloopwerken, breekwerken, zandstralen, polijsten, slijpen, boren, frezen en zagen. Die procedures en instructies bevatten minstens de relevante elementen die worden vermeld in bijlage 6.12.
```

### flemish-vlarem-ii-1995 p-7994c675b60f28b2be8bcd8a (cited by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART 6.12.8. (vanaf 2016-09-05)
De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7.
BIJLAGE 4.4.3. (vanaf 2016-09-05)
Bijlage 4.4.3 Lucht : meetfrequenties
Parameter | meetfrequentie
algemeen (artikel 4.4.4.1.) | SOx, NOx, totaal stof | zie artikel 4.4.4.1.
de volgende stoffen, bij een massastroom van 0,5g/h of meer : | - benzo(a)pyreen - dibenzo(a,h)antraceen - 2-naftylamine - beryllium en zijn verbindingen - chroom VI-verbindingen, - ethyleenimine | maandelijks
de volgende anorganische stoffen, bij een massastroom van 1 g/h of meer : | - cadmium en zijn verbindingen - kwik en zijn verbindingen - thallium en zijn verbindingen | maandelijks
de volgende stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseentrioxide en arseenpentoxide - arseenzuren en hun zouten - 3,3'-dichloorbenzidine - dimethylsulfaat - nikkel (nikkelmetaal, nikkelsulfide en sulfidische ertsen, nikkeloxide en nikkelcarbonaat, nikkeltetracarbonyl) | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseen en zijn verbindingen, met uitzondering van arseenwaterstof - nikkel en zijn verbindingen - seleen en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 10 g/h of meer : | - arseenwaterstof -chloorcyaan - fosgeen - fosforwaterstof | maandelijks
de volgende stoffen, bij een massastroom per stof van 25 g/h of meer : | - acrylonitril - benzeen - 1,3-butadieen - 1-chloor-2,3-epoxypropaan (epichloorhydrine) - 1,2- dibroomethaan - 1,2-epoxypropaan - ethyleenoxide - hydrazine - vinylchloride | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 25 g/h of meer : | - antimoon en zijn verbindingen - lood en zijn verbindingen - chroom en zijn verbindingen - kobalt en zijn verbindingen - gemakkelijk oplosbare cyaniden - gemakkelijk oplosbare fluoriden - koper en zijn verbindingen - mangaan en zijn verbindingen - platina en zijn verbindingen - vanadium en zijn verbindingen - tin en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 50 g/h of meer : | - broom en zijn gasvormige verbindingen - chloorgas - cyaanwaterstof - fluor en zijn gasvormige verbindingen - zwavelwaterstof | maandelijks
de volgende organische stoffen, bij een massastroom per stof van 100 g/h of meer : | - acetaldehyde - acrylzuur - alkylloodverbindingen - aniline - bifenyl - chlooraceetaldehyde - chloorazijnzuur - chloormethaan - a -chloortolueen - 1,2-dichloorbenzeen - 1,2-dichloorethaan - 1,1-dichloorethyleen - dichloorfenolen - di-ethylamine - dimethylamine - 1,4-dioxaan - ethylacrylaat - ethylamine - fenol - formaldehyde - 2-furaldehyde - cresolen - maleïnezuuranhydride - methylacrylaat - 2,4-tolueendi-isocyanaat - mierenzuur - nitrobenzeen -nitrocresolen - nitrofenolen - nitrotoluenen - 2-propenal - pyridine - 1,1,2,2-tetrachloorethaan - tetrachloormethaan - thioalcoholen (mercaptanen) - thio-ethers - o-toluïdine - 1,1,2-trichloorethaan - trichloormethaan - trichloorfenolen - tri-ethylamine - xylenolen (behalve 2,4-xylenol) | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom van 300 g/h of meer : | - gasvormige anorganische chloorverbindingen (met uitzondering van chloorcyanide en chloorgas) | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 2000 g/h of meer : | - azijnzuur - 2-butoxyethanol - butyraldehyde - chloorbenzeen - 2-chloor-1,3-butadieen - 2-chloorpropaan - cyclohexanon - 1,4-dichloorbenzeen - 1,1-dichloorethaan - bis(2-ethylhexyl)ftalaat - N,N-dimethylformamide - 2,6-dimethylheptaan-4-on - 2-ethoxyethanol - ethylbenzeen - furfurylalcohol - 2,2'-iminodiethanol - isopropenylbenzeen - isopropylbenzeen - 2-methoxyethanol - methylacetaat - methylcyclohexanon - methylformiaat - methylmethacrylaat - naftaleen - propionaldehyde - propionzuur - styreen - tetrachloorethyleen - tetrahydrofuraan - tolueen - 1,1,1-trichloorethaan - trichloorethyleen - trimethylbenzeen - vinylacetaat - 2,4-xylenol - xylenen - zwavelkoolstof | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 3000 g/h of meer : | - aceton - alkylalcohol - butanon - butylacetaat - chloorethaan - dibutylether - dichloordifluormethaan - 1,2-dichloorethyleen - dichloormethaan - di-ethylether - di-isopropylether - dimethylether - ethylacetaat - ethyleenglycol - 4-hydroxy-4-methyl-2-pentanon - methylbenzoaat - 4-methyl-2-pentanon - N-methylpyrrolidon - olefinische koolwaterstoffen (behalve 1,3-butadieen) - paraffinische koolwaterstoffen (behalve methaan) - pinenen - trichloorfluormethaan | halfjaarlijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 5000 g/h of meer : | - koolstofmonoxide | maandelijks
de volgende vezelachtige silicaten, bij een afgasstroom van 5000 m3/uur of meer : | de volgende vezelachtige silicaten (asbest) : - actinoliet - amosiet (bruin asbest) - anthofylliet - chrysotiel (wit asbest) - crocidoliet (blauw asbest) - tremoliet | maandelijks
```

### flemish-vlarem-ii-1995 p-880f808d7ad283d5f0e9d0ad (context by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
BIJLAGE 4.5.7.1. (vanaf 2016-09-05)
Grenswaarden voor het gemiddelde niveau van de kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA05,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 10 | toepasselijke waarde + 5 | toepasselijke waarde + 5
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.2. (vanaf 2016-09-05)
Grenswaarden voor het niveau van de hoogste kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA01,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 15 | toepasselijke waarde + 10 | toepasselijke waarde + 10
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.3. (vanaf 2016-09-05)
Code van goede praktijk inzake laad- en losverrichtingen in de dagrand
1. Factoren inzake het menselijke handelen
In wat hierna volgt, wordt een niet-limitatieve lijst van maatregelen weergegeven voor de bestuurder van de vrachtwagen en andere personen.
1° De bestuurder van de vrachtwagen :
a) is op de hoogte van de opbouw van de inrichting als die een invloed heeft op de belevering (toegangswegen, ligging van de laad- en losplaats ...);
b) is op de hoogte van de wettelijke vereisten die op de inrichting en de directe omgeving van toepassing zijn en die een invloed kunnen hebben op de belevering;
c) volgt de vooraf overeengekomen route van en naar de inrichting, alsook op het terrein van de inrichting;
```

### flemish-vlarem-ii-1995 p-4411380cae45dd9afbe2dacc (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
§ 2. De gevalideerde milieuaudit moet door de exploitant gedurende ten minste 5 jaar bewaard worden en ter beschikking gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-7731d5b223eff5621f830f7f (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
ART. 4.2.2.1. (vanaf 2017-02-23)
Het onder deze afdeling bedoelde bedrijfsafvalwater, ongeacht of het in gewone oppervlak-tewateren dan wel in de openbare riolering wordt geloosd, mag binnen de in art. 1.1.2. gegeven omschrijving, geen stoffen bevatten in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, die conform bijlage 2C als gevaarlijke stof zijn te beschouwen of die behoren tot de families en groepen van stoffen vermeld in deze bijlage 2C, noch enige andere stoffen met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, van de flora of de fauna. Hetzelfde geldt eveneens voor de lozing in oppervlaktewateren van stoffen die eutrofiring van de ontvangende wateren kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-7342487f745b6fe9297611e4 (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
ART. 4.2.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-7dd52f5af161c5e386c953b0 (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
4.1.12.5. (20/09/2013 - ...)
[Afdeling 4.1.13. GPBV-installaties (ing. BVR 7 juni 2013, art. 74, I: 1 september 2013)]
4.1.13.1.
4.1.13.1. (02/10/2014 - ...)
4.1.13.2.
4.1.13.2. (02/10/2014 - ...)
4.1.13.3.
4.1.13.3. (02/10/2014 - ...)
4.1.13.4.
4.1.13.4. (02/10/2014 - ...)
4.1.13.5.
4.1.13.5. (02/10/2014 - ...)
HOOFDSTUK 4.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 4.2.1. Toepassingsgebied en algemene bepalingen
4.2.1.1.
4.2.1.1. (08/04/2025 - ...)
4.2.1.2.
4.2.1.2. (08/04/2025 - ...)
4.2.1.3.
4.2.1.3. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-8c6590ee880f7a94eb9e9b61 (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
4.2.1.4.
4.2.1.4. (03/11/2026 - ...)
TUSSENTITEL: LOZING VAN BEDRIJFSAFVALWATER EN KOELWATER
Afdeling 4.2.2. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat
4.2.2.1.
4.2.2.1. (23/02/2017 - ...)
Subafdeling 4.2.2.1. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat in de gewone oppervlaktewateren [... (geschr. BVR 23 december 2011, art. 40, I: 31 maart 2012)]
4.2.2.1.1.
4.2.2.1.1. (31/03/2012 - ...)
Subafdeling 4.2.2.2. [... (opgeh. BVR 23 december 2011, art. 42, I: 31 maart 2012)]
4.2.2.2.1.
4.2.2.2.1. (31/03/2012 - ...)
4.2.2.2.2.
4.2.2.2.2. (31/03/2012 - ...)
Subafdeling 4.2.2.3. [Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering (verv. BVR 23 december 2011, art. 43, I: 31 maart 2012)]
4.2.2.3.1.
4.2.2.3.1. (19/04/2014 - ...)
4.2.2.3.2.
4.2.2.3.2. (01/08/2008 - ...)
4.2.2.3.3.
```

### flemish-vlarem-ii-1995 p-89e4683ae3557a04d5534fc0 (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
4.2.2.3.3. (01/08/2008 - ...)
Afdeling 4.2.3. Lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat
4.2.3.1.
4.2.3.1. (01/01/2019 - ...)
[Afdeling 4.2.3bis. Werking en onderhoud van een koolwaterstofafscheider (ing. BVR 3 mei 2019, art. 18, I: 1 oktober 2019)]
4.2.3bis.1.
4.2.3bis.1. (01/10/2019 - ...)
4.2.3bis.2.
4.2.3bis.2. (01/10/2019 - ...)
4.2.3bis.3.
4.2.3bis.3. (01/10/2019 - ...)
4.2.3bis.4.
4.2.3bis.4. (01/10/2019 - ...)
4.2.3bis.5.
4.2.3bis.5. (01/01/2025 - ...)
Afdeling 4.2.4. Lozing van koelwater
4.2.4.1.
4.2.4.1. (23/02/2017 - ...)
TUSSENTITEL: METINGEN EN CONTROLE BIJ LOZING VAN BEDRIJFSAFVALWATER, BEMALINGSWATER, KOELWATER EN INFLUENT/EFFLUENT VAN WATERZUIVERINGSINSTALLATIES
Afdeling 4.2.5. Metingen en controle
```

### flemish-vlarem-ii-1995 p-6989e4aff26ab555d3b2a62b (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
§ 3. Voor de indelingscriteria die lager liggen dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van titel II van het VLAREM, geldt dat de bedrijven vergunningsplichtig zijn voor deze parameter zodra de concentratie in het afvalwater boven de rapportagegrens ligt. Als de rapportagegrens in de toekomst evolueert tot onder het indelingscriterium, geldt uiteraard het indelingscriterium.
```

### flemish-vlarem-ii-1995 p-fa3cdc80bb33c92285de2833 (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
§ 4. Voor de onderstaande tabel geldt de onderstaande legende:
1° kolommen "Milieukwaliteitsnorm gemiddelde" (JG-MKN): in deze kolommen is de milieukwaliteitsnorm uitgedrukt als jaargemiddelde. Tenzij anders is aangegeven, is die van toepassing op de totale concentratie van alle isomeren;
2° kolommen "Milieukwaliteitsnorm maximum" (MAC-MKN): in deze kolommen is de milieukwaliteitsnorm uitgedrukt als maximaal aanvaardbare concentratie. Als voor de MAC-MKN "niet van toepassing" wordt aangegeven, worden de JG-MKN-waarden verondersteld bescherming te bieden tegen kortdurende verontreinigingspieken in continue lozingen, aangezien die aanzienlijk lager liggen dan de op basis van acute toxiciteit afgeleide waarden. Als voetnoot (D) van toepassing is, betekent dit dat er onvoldoende data beschikbaar waren om een MAC-MKN af te leiden;
3° kolom "Biotanorm": in deze kolom wordt de biotanorm vermeld;
4° kolom "Indelingscriterium GS": de concentratie vanaf wanneer het afvalwater beschouwd moet worden als "bedrijfsafvalwater met gevaarlijke stoffen";
5° kolom "Europese context": daarin wordt aangegeven of de stof genormeerd is vanuit Europa, en wordt vastgelegd wat de prioritaire stoffen zijn en de prioritair gevaarlijke stoffen conform lijst III van bijlage 2C;
6° PS = prioritaire stof: voor deze stoffen moeten conform artikel 1.2.2, eerste lid, 2°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 maatregelen getroffen worden die gericht zijn op progressieve vermindering;
7° PGS = prioritair gevaarlijke stof: daarvoor moeten conform artikel 1.2.2, eerste lid, 2°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 maatregelen getroffen worden met het oog op stopzetting of geleidelijke beëindiging van lozingen, emissies en verliezen;
8° VS = een aantal verontreinigende stoffen: bij de Europese richtlijn Gevaarlijke Stoffen (2006/11/EG - dat is de gecodificeerde versie van de vroegere richtlijn 76/464/EEG) werden indertijd via een aantal dochterrichtlijnen voor achttien parameters milieukwaliteitsnormen opgelegd. Tien van die stoffen zijn opnieuw opgenomen als prioritaire stof en krijgen een nieuwe norm op Europees niveau. De acht overige parameters worden niet aangeduid als prioritaire stof (en vallen dus onder "andere verontreinigende stoffen"); hun bestaande norm is overgenomen in richtlijn 2008/105/EG;
9° () = het volgnummer van de stof of stofgroep, vermeld in de richtlijnen 2008/105/EG en 2013/39/EG en overgenomen in lijst III van bijlage 2C.
10° kolom "CAS-nummer": het nummer van de stof of stofgroep volgens de CAS-nummering (Chemical Abstract Services).
| | | RIVIEREN EN MEREN | OVERGANGSWATER
CAS- nummer | Parameter | Eenheid | Milieu-kwaliteitsnorm gemiddelde (JG-MKN) | Milieu-kwaliteitsnorm maximum (MAC-MKN) | Milieu-kwaliteitsnorm gemiddelde (JG-MKN) | Milieu-kwaliteitsnorm maximum (MAC-MKN) | Biota-norm (µg/kg nat gewicht) | Indelings-criterium GS | Europese Context
gevaarlijke stoffen: organische stoffen
309-00-2 | aldrin | µg/l | Σ = 0,01 | niet van toepassing | Σ = 0,005 | niet van toepassing | | Σ = 0,01 | VS
60-57-1 | dieldrin
72-20-8 | endrin
465-73-6 | isodrin
95-85-2 | 2-amino-4-chloorfenol | µg/l | 10 | niet van toepassing | 10 | niet van toepassing | | 10
2642-71-9 | azinfos-ethyl | µg/l | 0,01 | 0,1 | 0,01 | 0,1 | | 0,01
```

### flemish-vlarem-ii-1995 p-cea91233db06dd29c3064a5c (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
86-50-0 | azinfos-methyl | µg/l | 0,002 | 0,01 | 0,002 | 0,01 | | 0,002
71-43-2 | benzeen | µg/l | 10 | 50 | 8 | 50 | | 10 | PS (4)
92-87-5 | benzidine | µg/l | 0,6 | 6 | 0,6 | 6 | | 0,6
100-44-7 | alfa-chloortolueen (benzylchloride) | µg/l | 1 | 10 | 1 | 10 | | 1
98-87-3 | alfa-alfa-dichloortolueen (benzalchloride) | µg/l | 5 | niet van toepassing | 5 | niet van toepassing | | 5
74070-46-5 | aclonifen | µg/l | 0,12 | 0,12 | 0,012 | 0,012 | | 0,12 | PS (38)
42576-02-3 | bifenox | µg/l | 0,012 | 0,04 | 0,0012 | 0,004 | | 0,012 | PS (39)
28159-98-0 | cybutryne | µg/l | 0,0025 | 0,016 | 0,0025 | 0,016 | | 0,0025 | PS (40)
52315-07-8 | cypermethrin | µg/l | 0,00008 | 0,0006 | 0,000008 | 0,00006 | | 0,00008 | PS (41)
(A) | dioxinen en dioxineachtige verbindingen | µg/l | | | | | 0,0065 (B)(C) | rapportagegrens | PGS (37)
92-52-4 | difenyl | µg/l | 2 | 10 | 2 | 10 | | 2
56-23-5 | koolstoftetra- chloride | µg/l | 12 | niet van toepassing | 12 | niet van toepassing | | 12 | VS
302-17-0 | trichlooracetal-dehyde-hydraat | µg/l | 500 | 5000 | 500 | 5000 | | 500
57-74-9 | cis-chloordaan trans-chloordaan | µg/l | Σ = 0,002 | Σ = 0,04 | Σ = 0,002 | Σ = 0,04 | | Σ = 0,002
79-11-8 | chloorazijnzuur | µg/l | 0,6 | 3 | 0,6 | 3 | | 0,6
95-51-2 | o-chlooraniline | µg/l | Σ = 1 | Σ = 5 | Σ = 1 | Σ = 5 | | Σ = 1
108-42-9 | m-chlooraniline
106-47-8 | p-chlooraniline
108-90-7 | chloorbenzeen | µg/l | 6 | 40 | 6 | 40 | | 6
97-00-7 | 1-chloor-2,4-dinitrobenzeen | µg/l | 5 | 20 | 5 | 20 | | 5
```

### flemish-vlarem-ii-1995 p-7a35ec4dea494716b8d145bf (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
12) | stoffen die een ongunstige invloed uitoefenen op de zuurstofbalans (en die kunnen worden gemeten met behulp van parameters zoals BZV en CZV)
Bijlage 2B LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN GRONDWATER
2B LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN GRONDWATER (EG-richtlijn 2000/60/EG van 23 oktober 2000):
Lijst I - Families en groepen van stoffen
Lijst I omvat de afzonderlijke stoffen van de onderstaande families of groepen van stoffen, met uitzondering van de stoffen die, gezien het geringe risico van toxiciteit, persistentie en bioaccumulatie, niet geschikt voor lijst I worden geacht.
Dergelijke stoffen die, gezien de toxiciteit, de persistentie en de bioaccumulatie, geschikt zijn voor lijst II, moeten op die lijst worden opgenomen.
1. | organische halogeenverbindingen en stoffen waaruit in water dergelijke verbindingen kunnen ontstaan
2. | organische fosforverbindingen
3. | organische tinverbindingen
4. | stoffen die in of via het water een kankerverwekkende, mutagene of teratogene werking hebben
5. | kwik en kwikverbindingen
6. | cadmium en cadmiumverbindingen
7. | minerale oliën en koolwaterstoffen
8. | cyaniden
Lijst II - Families en groepen van stoffen
Lijst II omvat afzonderlijke stoffen en categorieën van stoffen van de onderstaande families en groepen van stoffen die een schadelijke werking op het grondwater zouden kunnen hebben.
1) | De volgende metalloïden en metalen, alsook verbindingen ervan: 1. | zink 2. | koper 3. | nikkel 4. | chroom 5. | lood 6. | selenium 7. | arsenicum 8. | antimoon 9 | molybdeen 10. | titaan 11. | tin 12. | barium 13 | beryllium 14. | borium 15. | uranium 16. | vanadium 17. | kobalt 18. | thallium 19. | tellurium 20. | zilver
2. | biociden en derivaten daarvan, die niet in lijst I vermeld zijn
3. | stoffen met een schadelijke werking op de smaak of de geur van het grondwater, alsook verbindingen waaruit dergelijke stoffen in het water kunnen ontstaan, en die het water ongeschikt voor menselijke consumptie kunnen maken.
4. | organische siliciumverbindingen die toxisch of persistent zijn, en stoffen waaruit dergelijke verbindingen in het water kunnen ontstaan, met uitzondering van de stoffen die biologisch onschadelijk zijn of die in het water snel worden omgezet in onschadelijke stoffen
```

### flemish-vlarem-ii-1995 p-2f86736cd593167aa248f475 (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
5. | anorganische fosforverbindingen en elementair fosfor
6. | fluoriden
7. | ammoniak en nitrieten
Bijlage 2C LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN AQUATISCH MILIEU
BIJLAGE 2C.
LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN AQUATISCH MILIEU
(EG-richtlijn 2000/60/EG van 23 oktober 2000)
Lijst I. Families en groepen van stoffen
Lijst I omvat sommige afzonderlijke stoffen die deel uitmaken van de volgende families en groepen van stoffen die in hoofdzaak moeten worden gekozen op basis van hun toxiciteit, persistentie en bioaccumulatie, met uitzondering van de stoffen die biologisch onschadelijk zijn of die snel worden omgezet in biologisch onschadelijke stoffen:
1) | organische halogeenverbindingen en stoffen die in water dergelijke verbindingen kunnen vormen
2) | organische fosforverbindingen
3) | organische tinverbindingen
4) | stoffen en preparaten, of de afbraakproducten daarvan, waarvan is aangetoond dat ze carcinogene of mutagene eigenschappen hebben, of eigenschappen die in of via het aquatische milieu gevolgen kunnen hebben voor steroïdogene functies, schildklierfuncties, de voortplanting of andere hormonale functies
5) | persistente koolwaterstoffen en persistente en bioaccumuleerbare organische toxische stoffen
6) | cyaniden
7) | metalen en metaalverbindingen
8) | arseen en arseenverbindingen
9) | biociden en gewasbeschermingsmiddelen
10) | stoffen die rechtstreeks of onrechtstreeks schadelijk kunnen zijn voor de gezondheid van de mens, van de flora of de fauna
Lijst II. Bij naam genoemde gevaarlijke stoffen
```

### flemish-vlarem-ii-1995 p-499c57cce53305d51c239173 (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
Lijst II omvat de stoffen, vermeld in artikel 3, in de kolom ‘Parameter’, van bijlage 2.3.1 van titel II van het VLAREM.
Lijst III Lijst van prioritaire stoffen op het gebied van het waterbeleid
Lijst III Lijst van prioritaire stoffen op het gebied van het waterbeleid, ter gedeeltelijke omzetting van richtlijn 2013/39/EU van het Europees Parlement en de Raad van 12 augustus 2013 tot wijziging van Richtlijn 2000/60/EG en Richtlijn 2008/105/EG wat betreft prioritaire stoffen op het gebied van het waterbeleid
LIJST VAN PRIORITAIRE STOFFEN OP HET GEBIED VAN HET WATERBELEID
Nummer | CAS-nummer (1) | EU-nummer (2) | Naam van de prioritaire stof (3) | Aangewezen alsprioritair gevaarlijke stof
(1) | 15972-60-8 | 240-110-8 | alachloor
(2) | 120-12-7 | 204-371-1 | antraceen | X
(3) | 1912-24-9 | 217-617-8 | atrazine
(4) | 71-43-2 | 200-753-7 | benzeen
(5) | n.v.t. | n.v.t. | gebromeerde difenylethers | X (4)
(6) | 7440-43-9 | 231-152-8 | cadmium en cadmiumverbindingen | X
(7) | 85535-84-8 | 287-476-5 | chlooralkanen C 10-13 | X
(8) | 470-90-6 | 207-432-0 | chloorfenvinfos
(9) | 2921-88-2 | 220-864-4 | chloorpyrifos (chloorpyrifosethyl)
(10) | 107-06-2 | 203-458-1 | 1,2-dichloorethaan
(11) | 75-09-2 | 200-838-9 | dichloormethaan
(12) | 117-81-7 | 204-211-0 | di(2-ethylhexyl)ftalaat (DEHP) | X
(13) | 330-54-1 | 206-354-4 | diuron
(14) | 115-29-7 | 204-079-4 | endosulfan | X
(15) | 206-44-0 | 205-912-4 | fluoranteen
```

### flemish-vlarem-ii-1995 p-c4880f4c17af41a37506e2ed (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
(16) | 118-74-1 | 204-273-9 | hexachloorbenzeen | X
(17) | 87-68-3 | 201-765-5 | hexachloorbutadieen | X
(18) | 608-73-1 | 210-168-9 | hexachloorcyclohexaan | X
(19) | 34123-59-6 | 251-835-4 | isoproturon
(20) | 7439-92-1 | 231-100-4 | lood en loodverbindingen
(21) | 7439-97-6 | 231-106-7 | kwik en kwikverbindingen | X
(22) | 91-20-3 | 202-049-5 | naftaleen
(23) | 7440-02-0 | 231-111-4 | nikkel en nikkelverbindingen
(24) | n.v.t. | n.v.t. | nonylfenolen | X (5)
(25) | n.v.t. | n.v.t. | octylfenolen (6)
(26) | 608-93-5 | 210-172-0 | pentachloorbenzeen | X
(27) | 87-86-5 | 201-778-6 | pentachloorfenol
(28) | n.v.t. | n.v.t. | polycyclische aromatische koolwaterstoffen (PAK) (7) | X
(29) | 122-34-9 | 204-535-2 | simazine
(30) | n.v.t. | n.v.t. | tributyltinverbindingen | X (8)
(31) | 12002-48-1 | 234-413-4 | trichloorbenzenen
(32) | 67-66-3 | 200-663-8 | trichloormethaan (chloroform)
(33) | 1582-09-8 | 216-428-8 | trifluraline | X
(34) | 115-32-2 | 204-082-0 | dicofol | X
(35) | 1763-23-1 | 217-179-8 | perfluoroctaansulfonzuur en de derivaten ervan (PFOS) | X
```

### flemish-vlarem-ii-1995 p-4140b83a8ad20e7b1d9dadf6 (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
ART. 2.3.6.2. (vanaf 2019-01-01)
Overeenkomstig de bepalingen van de Richtlijn 91/271/EEG:
- worden de controlegegevens met betrekking tot de naleving van de door dit reglement aan stedelijke water-zuiveringsinstallaties gestelde eisen bewaard en binnen 6 maanden na ontvangst van een verzoek daartoe door de Vlaamse Milieumaatschappij via de geëigende kanalen ter beschikking gesteld van de EU-Commissie;
- wordt door de Vlaamse Milieumaatschappij via de geëigende kanalen aan de EU-Commissie uiterlijk op 1 januari 1996 informatie verstrekt over het programma dat voor de tenuitvoerlegging van de Richtlijn 91/271/EEG inzake de behandeling van stedelijk afvalwater dient opgesteld.
- dient de Vlaamse Milieumaatschappij om de twee jaar een rapport te publiceren over de situatie inzake de afvoer van stedelijk afvalwater en slib in het Vlaamse Gewest. De in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap moet hiertoe aan de Vlaamse Milieumaatschappij de nodige informatie betreffende de afvoer van slib verstrekken. Deze rapporten worden be-schikbaar gehouden voor overmaking aan de Commissie.
- stelt de Vlaamse Milieumaatschappij om de twee jaar het programma voor de behandeling van stedelijk afvalwater voor het Vlaamse Gewest op overeenkomstig de tabellen in Beschikking 93/481/EU. Deze informatie wordt conform artikel 17 van de richtlijn via de geigende kanalen aan de Commissie ter beschikking gesteld telkens uiterlijk op 30 juni en het volgende programma uiterlijk op 30 juni 1996.
- moet de Vlaamse Milieumaatschappij het net voor het meten van de waterkwaliteit van de oppervlaktewateren permanent afstemmen op de lozingen van de zuiveringsinstallaties en op de rechtstreekse lozingen van bedrijven wan-neer mag worden verwacht dat het ontvangende milieu significant zal worden benvloed, en dit indien het lozingen betreft van installaties die tenminste 4.000 i.e. vertegenwoordigen (onder rechtstreekse lozing wordt verstaan elke lo-zing die niet via openbare waterzuiveringssystemen in ontvangende wateren wordt geloosd).
- organiseert de Vlaamse Milieumaatschappij, indien het Vlaams Gewest in kennis wordt gesteld van een nadelige beïnvloeding van wateren die onder de jurisdictie van een Lidstaat van de EU of de bevoegdheid van het Brusselse Hoofdstedelijk Gewest of het Waalse Gewest vallen door lozingen van stedelijk afvalwater uit het Vlaamse Gewest, het nodige overleg om na te gaan om welke lozingen het gaat en welke maatregelen aan de bron moeten worden genomen om de getroffen wateren te beschermen.
- worden alle oppervlaktewateren van het Vlaamse Gewest overeenkomstig art. 5, lid 1 van Richtlijn 91/271/EEG aan-geduid als "kwetsbaar gebied". In het Vlaamse Gewest worden geen "minder kwetsbare gebieden" als bedoeld in art. 6, lid 1 van dezelfde Richtlijn, aangewezen.
- wordt op het gehele grondgebied van het Vlaamse Gewest een minimumpercentage van de vermindering van de totale vracht voor de totaliteit van de openbare waterzuiveringsinstallaties vastgelegd van tenminste 75 % voor de totale fosfor en tenminste 75 % voor de totale stikstof.
- indien de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap gebruik wenst te maken van de uitzonderingsbepaling opgenomen in voetnoot (5) bij bijlage 5.3.1.a. van titel II van het VLAREM, is deze vennootschap gelast op basis van een wetenschappelijke studie aan te tonen dat hiermee op jaarbasis hetzelfde beschermingsniveau wordt verkregen; in dit geval stelt de Vlaamse Mi-lieumaatschappij, via de geëigende kanalen, de Commissie hiervan in kennis.
```

### flemish-vlarem-ii-1995 p-3d112a522461e64f6d17efe1 (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
ART. 4.2.3.1. (vanaf 2019-01-01)
1° Onverminderd de in dit besluit vastgestelde emissiegrenswaarden dient de lozing van gevaarlijke stoffen van bijlage 2C maximaal te worden voorkomen door de toepassing van de beste beschikbare technieken.
2° Voor de lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen van bijlage 2C bevat gelden dezelfde algemene emissiegrenswaarden als in de Afdeling 4.2.2. voorgeschreven voor de lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, behoudens het bepaalde onder 3° hierna.
3° Van de gevaarlijke stoffen als bedoeld in bijlage 2C, mogen in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, enkel die stoffen worden geloosd waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrenswaarden zijn vastgesteld overeenkomstig het bepaalde in art. 2.3.6.1.
Deze emissiegrenswaarden bepalen:
a) de in de lozingen toelaatbare maximumconcentratie van een stof; in geval van verdunning moet de in dit besluit voor bedoelde stof vastgestelde emissiegrenswaarde worden gedeeld door de verdunningsfactor;
b) de in de lozingen toelaatbare maximumhoeveelheid van een stof tijdens een of meer bepaalde perioden; zo nodig kan deze hoeveelheid bovendien worden uitgedrukt in een gewichtseenheid van de verontreinigende stof per eenheid van het element dat kenmerkend is voor de verontreinigende werkzaamheid (bijvoorbeeld gewichtseenheid per grondstof of per eenheid produkt).
c) als het geloosde bedrijfsafvalwater afkomstig is van het gebruik van gewoon oppervlaktewater of van grondwater of van water bestemd voor menselijke consumptie als vermeld in artikel 2.1.2, 32°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, kunnen de emissiegrenswaarden, vermeld in punt a) en b), vermeerderd worden met het gehalte of de hoeveelheid in het opgenomen water, als dat principe vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit bijkomend aan de opgelegde norm.
```

### flemish-vlarem-ii-1995 p-9b5a378b2a2061b2b0f0841c (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
ART. 5.2.1.4. (vanaf 2019-01-01)
```

### flemish-vlarem-ii-1995 p-c39c298723d08d9be2fb5b34 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§ 9. De afwatering van de beëindigde stortvakken gebeurt zo dat het regenwater zonder te worden verontreinigd kan afvloeien of worden weggepompt.
```

### flemish-vlarem-ii-1995 p-2ab328d4b08fb733dae4bd93 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
ART. 5.6.1.3.8. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bedraagt de afstand tussen de houders onderling ten minste 0,5 m en tussen de houders en de binnenwanden van de inkuiping of de onderkant van de dammen ten minste de helft van de hoogte van de houders.
Deze laatste verplichting vervalt:
1° bij opslag van gevaarlijke vloeistoffen in dubbelmantelhouders of houders met ringmantel of een gelijkwaardige afscherming, die er voor zorgt dat eventuele lekvloeistof binnen de inkuiping terechtkomt, of
2° bij opslag van brandbare vloeistoffen met een vlampunt van meer dan 100 °C of extra zware stookolie, ongeacht het vlampunt, en een voldoende viscositeit waardoor de eventuele lekvloeistof binnen de inkuiping terechtkomt.
```

### flemish-vlarem-ii-1995 p-04b9574253140d50a1312347 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
ART. 5.6.2.3.3. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-8a3f2bbbb5eb8d9759824ae6 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
1° | a) | meer dan 0,5 ton tot en met 1 ton | 3
| b) | meer dan 1 ton tot en met 2 ton | 3 | | | | A
2° | meer dan 2 ton | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | 1 | G,M,X | A | M1 | B,S
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
```

### flemish-vlarem-ii-1995 p-44e9973dcf21be4c7b1a2020 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
a) | maximaal 2,5 ha | 2 | | | | O
b) | meer dan 2,5 ha | 1 | | B | M2 | A
2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
a) | maximaal 10 ha | 2 | | | | O
b) | meer dan 10 ha | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
| 2° | meer dan 50.000 l tot en met 5.000.000 l | 2 | | | | A*
| 3° | meer dan 5.000.000 l | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
1° | inrichtingen met maximaal 2 verdeelslangen | 3
2° | overige inrichtingen | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
1° | tot en met 1000 ton | 3 | | | | B
2° | van meer dan 1000 ton tot en met 10.000 ton | 2 | G | | | B
3° | van meer dan 10.000 ton | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
```

### flemish-vlarem-ii-1995 p-38541cd67662003d455be2d0 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
1° | organisch-chemische producten, zoals:
| a) | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | 1 | G,M,X | A | M1 | B,S
| b) | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | 1 | G,M,X | A | M1 | B,S
| c) | zwavelhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| d) | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | 1 | G,M,X | A | M1 | B,S
| e) | fosforhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| f) | halogeenhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| g) | Organometaalverbindingen | 1 | G,M,X | A | M1 | B,S
| h) | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | 1 | G,M,X | A | M1 | B,S
| i) | synthetische rubber | 1 | G,M,X | A | M1 | B,S
| j) | kleurstoffen en pigmenten | 1 | G,M,X | A | M1 | B,S
| k) | tensioactieve stoffen en tensiden | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-1995 p-c010b21e46f8964f1d336461 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§2. ...
```

### flemish-vlarem-ii-1995 p-4618df812c03922a2eee3461 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
ART. 5.6.1.3.17. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-5d2ef5fe76f7d45d0855075e (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-e1961126c2102ffaadb4764c (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-14bb781225c6837ce1709d66 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-8a8d08413bff1aae8efb638f (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-030301d4f9e9ab5b88e93c49 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§6. In afwijking van paragraaf 4, voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-0751baa7d49015bbe83d08cf (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§7. In bestaande tankenparken voor de opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone zijn sinds 1 augustus 1997 waarnemingsbuizen geplaatst overeenkomstig artikel 5.6.1.3.11.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-ccc2a32aaa60b4b0a82f8207 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de milieuvergunning, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:
1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan wordt aan paragraaf 3;
2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-7c562769709e03d36e1ee5c1 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§8. De producten mogen niet buiten de opslagruimte, die daartoe bestemd is, worden opgeslagen. De verplaatsbare lege gecontamineerde recipiënten die gevaarlijke producten hebben bevat, worden opgeslagen op een plaats, die hiervoor voorbehouden is en die duidelijk is aangegeven.
```

### flemish-vlarem-ii-1995 p-1b0bd9ce08a897a0098c7b03 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
ART. 5.6.1.3.18. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-0f953bc9c6a25f629f47bff2 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn, zoals vermeld in artikel 5.6.1.3.17, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-506eade7d1273ebd5b0ea34a (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§4. In afwijking van paragraaf 1, voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-cb9b329b7f66f0dbfae1c07d (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§5. In tankenparken met houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.6.1.3.11 tenzij deze reeds geplaatst zijn op basis van dit besluit.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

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

### flemish-vlarem-ii-1995 p-88ac6cdbf5634a15a1417559 (context by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
Artikel 6.3.0.2, 6.3.0.3 en 6.3.0.4 zijn niet van toepassing bij muziekactiviteiten in openlucht als een toelating is verkregen van het college van burgemeester en schepenen voor die muziekactiviteit als vermeld in artikel 6.7.3, § 3. Die uitzondering geldt alleen voor lichtbronnen die worden gebruikt voor het optreden en, als dat nodig is, voor de testperiodes die nodig zijn om de lichtbronnen voorafgaand aan de muziekactiviteit af te stellen.
De lichtbronnen worden zo afgesteld dat ze maximaal de doelzone voor het podium verlichten en naburige percelen en panden niet aanstralen. Het is verboden het luchtruim met sky-tracers, zoeklichten of vergelijkbare armaturen te verlichten.
```

### flemish-vlarem-ii-1995 p-7031adb5640329e6c78901f1 (cited by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
ART 6.9.1.1bis. (vanaf 2019-10-01)
De gebruiker van de grondwaterwinning neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedstraal van een grondwaterwinning te vermijden.
```

### flemish-vlarem-ii-1995 p-c67e0db8ea46bb7d9310854e (context by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
ART 6.9.1.1ter. (vanaf 2019-10-01)
Het is verboden grondwaterwinningen en boringen, met uitzondering van peilputten, aan te leggen of te gebruiken als deze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones.
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (context by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
ART. 6.9.1.2. (vanaf 2010-03-05)
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht.
BIJLAGE 4.2.5.2.(deel 2) (vanaf 2010-03-05)
Pesticiden
Organochloorpesticiden (OCP)
α-hexachloorcyclohexaan (alpha-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-hexachloorcyclohexaan (ss-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
γ-hexachloorcyclohexaan (gamma-HCH, lindaan) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
δ-hexachloorcyclohexaan (delta-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
aldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
isodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
dieldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endrin | 1000 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
telodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
hexachloorbenzeen (HCB) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloor | 500 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloorepoxide | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
α-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endosulfansulfaat | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-26aca010dd1b4f3d13163a56 (context by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
ART. 5.52.0.1. (vanaf )
Voor inrichtingen, bedoeld onder rubriek 52 van de indelingslijst, worden geen sectorale voorschriften bepaald. De algemene bepalingen (en in het bijzonder de voorschriften van hoofdstuk 4.3.) en eventueel toepasselijke sectorale en bijzondere voorwaarden zijn onverminderd van toepassing.
```

### flemish-vlarem-ii-1995 p-71769b721271d454f9ad3a02 (cited by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
ART. 5.53.1.3. (vanaf )
De exploitant neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedsstraal van een grondwaterwinning te vermijden. Indien door het onttrekken van het grondwater zet-tingsgevoelige gronden, inzonderheid veen en turf, ontwaterd kunnen worden, laat hij op zijn kosten voor de ingebruikname van de grondwaterwinning een plaatsbeschrijving uitvoeren van al de constructies gelegen in zettingsgevoelige gronden die door ontwatering een gevaar zijn voor de stabiliteit van deze constructies binnen de invloedszone. Op deze constructies worden zettingsbakens aangebracht en genivelleerd ten opzichte van een referentiepunt buiten de invloedszone. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-28087a67bb3a6c2f77d3d958 (context by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
ART. 5.53.2.1. (vanaf )
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voor-komen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-807c9b4f2b37d04fbf5e4f9e (context by lk-520fbb18-1918-4184-bf77-6ad9652188d7)

```text
ART. 4.1.5.3. (vanaf 2013-09-20)
Als de zuiveringstechnische voorzieningen van een inrichting wegens storing of enige andere oorzaak uitvallen, of als om enige andere reden de emissie- of immissienormen worden overschreden, brengt de exploitant de toezichthouder daarvan onverwijld op de hoogte.
```

### flemish-vlarem-ii-1995 p-e40ba8319afc6f0d3790d8be (cited by lk-520fbb18-1918-4184-bf77-6ad9652188d7)

```text
ART. 4.1.7.3. (vanaf 2013-09-20)
Verwijderen van gemorste verontreinigende stoffen
Met behoud van de toepassing van afdeling 4.1.12 moeten gemorste, al dan niet verdunde, verontreinigende stoffen verwijderd overeenkomstig de van toepassing zijnde reglementering.
```

### flemish-vlarem-ii-1995 p-32d1b431df1f0da22c14111f (context by lk-520fbb18-1918-4184-bf77-6ad9652188d7)

```text
ART. 4.1.7.4. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-05b7d89811a3d764e95024c0 (context by lk-52a2bd62-f1d5-4e81-936a-6d323361d5db)

```text
2° Meetkamer:
In de nabijheid van de in sub 1° bedoelde meetgoot dient een goed geventileerde, gesloten en gemakkelijk betreedbare meetkamer voorzien die:
a) derwijze is geconstrueerd dat de nodige meet- en monstername-apparatuur erin kan worden opgesteld;
b) afgrendlbaar is;
c) is uitgerust met:
i) stromend water;
ii) tenminste drie tweepolige stopcontacten met aarding voor afname van een elektrische voeding van 220 volt wisselstroom (50 Hz), 15 Ampère;
iii) een kunstmatige verlichting die een lichtsterkte in de meetkamer verzekert van tenminste 200 lux.
3° Meet- en monstername-apparatuur:
a) een debietmeter:
i) die continu een signaal afgeeft dat kan gebruikt worden voor de sturing van de monstername-apparatuur;
ii) waaraan een registratiesysteem is gekoppeld dat naast het ogenblikkelijk debiet eveneens het totaal per uur registreert en 24-uur periodes totaliseert;
iii) waarvan de hoogte-meetelektrode vast is opgesteld in de in sub 1° bedoelde meetput of meetgoot;
iv) die een continu signaal 4-20mA analoog met het geloosde debiet afgeeft, voor aansluiting externe controle-apparatuur;
b) monstername-apparatuur:
i) dat toelaat gedurende tenminste vier dagen autonoom mengmonsters van tenminste 6 liter per dag samen te stellen en dit proportioneel met het debiet van het geloosde afvalwater;
ii) dat de voormelde mengmonsters automatisch plaatst en bewaart in een gekoelde ruimte (maximumtemperatuur 4° C) die afgrendelbaar is;
iii) dat na het beëindigen van de ingestelde monsternamecyclus zichzelf automatisch uitschakelt met uitzondering van het koelsysteem voor de voormelde gekoelde ruimte;
iv) waarbij de aanvoerleiding voor het verzamelen van de monsters in de in sub 1° bedoelde meetput of meetgoot vast is opgesteld, op een zodanige wijze dat zelfs bij zeer laag debiet nog voldoende afvalwater kan overgebracht worden naar de monsternemer; de aanvoerleiding mag voorzien worden van een filter, op voorwaarde dat deze filter derwijze is geconstrueerd dat deeltjes met een diameter kleiner of gelijk aan 2 mm niet tegengehouden worden;
v) dat beveiligd is overeenkomstig het Algemeen Reglement op de Elektrische Installaties (AREI);
```

### flemish-vlarem-ii-1995 p-3e2fb30f90c3006e2632bb96 (cited by lk-52a2bd62-f1d5-4e81-936a-6d323361d5db)

```text
vi) dat bestand is tegen langdurige nullozingen.
C) Controle-inrichting bij gesloten afvoer:
De controle-inrichting omvat in dit geval de volgende onderdelen: een debietmeetsysteem en, als de meting van andere parameters verplicht is, ook meet- en monstername-apparatuur.
Die onderdelen beantwoorden aan de volgende vereisten:
1° debietmeetsysteem:
Behalve waar aangetoond wordt dat het technisch niet mogelijk is, wordt in een inductieve magnetische debietmeter voorzien:
a) waarvan het meetbereik afgestemd is op het geloosde debiet en de watersnelheid voldoet aan de minimale eisen van de fabrikant;
b) die gekalibreerd en gecontroleerd wordt volgens de code van goede praktijk voor installatie, onderhoud en controle van elektromagnetische debietsmeting van afvalwater. Dat houdt een fabriekskalibratie en minimaal een tweejaarlijkse controle in. Bij een monsternamecampagne in het kader van een afvalwaterheffingzijn een jaarlijkse controle en verzegeling vereist. De exploitant houdt een technisch dossier en een logboek per debietsmeter, conform de voormelde code van goede praktijk, ter inzage voor de toezichthouder en de Vlaamse Milieumaatschappij. Dat technisch dossier en logboek moeten uiterlijk op 1 juli 2020 beschikbaar zijn;
c) waarvan de meetfout van de gecontroleerde debietmeter niet meer dan 5% mag bedragen. Als dat wel het geval is, worden er onmiddellijk corrigerende acties ondernomen. Als de meetfout daarna meer dan 5% bedraagt, wordt er overgegaan tot herkalibratie of vervanging;
d) die voorzien is van een kentekenplaatje met de aanduiding van het debiet dat overeenstemt met 20 mA.
Stroomafwaarts van de inductieve magnetische debietmeter moet een monster van het afvalwater genomen kunnen worden.
In de onmiddellijke omgeving van de inductieve meter, binnen een straal van 5 meter, zijn de volgende voorzieningen voorhanden:
a) stromend water
b) tweepolige stopcontacten met aarding voor de afname van een elektrische voeding van 220 volt wisselstroom (50Hz), 15 ampère
c) een kunstmatige verlichting;
2° meet- en monstername-apparatuur:
a) een debietlogger:
1) die continu een signaal afgeeft dat gebruikt kan worden voor de sturing van de monstername-apparatuur;
2) waaraan een registratiesysteem is gekoppeld dat naast het ogenblikkelijke debiet ook het totaal per uur registreert en 24-uur periodes totaliseert;
b) monstername-apparatuur:
```

### flemish-vlarem-ii-1995 p-0a70006077381400491dd36a (cited by lk-52a2bd62-f1d5-4e81-936a-6d323361d5db)

```text
1) die toelaat gedurende ten minste vier dagen autonoom mengmonsters van ten minste 6 liter per dag samen te stellen en dit proportioneel met het debiet van het geloosde afvalwater;
2) die de voormelde mengmonsters automatisch plaatst en bewaart in een gekoelde ruimte (maximumtemperatuur 4 ° C) die afgrendelbaar is;
3) die, nadat de ingestelde monsternamecyclus beëindigd is, zichzelf automatisch uitschakelt, met uitzondering van het koelsysteem voor de voormelde gekoelde ruimte;
4) die beveiligd is overeenkomstig het Algemeen Reglement op de Elektrische Installaties (AREI);
5) die bestand is tegen langdurige nullozingen..
D) FIGUREN EN TABEL:
De figuren en de tabel waarnaar in deze bijlage wordt verwezen, zijn als aanhangsel toegevoegd aan deze bijlage. (niet opgenomen)
BIJLAGE 4.2.5.2.(deel 4) (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-b2073d57f1d0056cee6f823c (context by lk-52a2bd62-f1d5-4e81-936a-6d323361d5db)

```text
§2. Voor de parameters die niet in paragraaf 1 zijn vermeld, worden de volgende methoden toegepast waarbij de meetonzekerheid maximaal 50% bedraagt:
1° de methoden, vermeld in de toepasselijke bepalingen in de wetten, decreten en besluiten die van toepassing zijn in het Vlaamse Gewest;
2° de methoden, vermeld in Belgische normen die uitgegeven zijn door het NBN;
3° de methoden, vermeld in normen die uitgegeven zijn door het Comité Européen de Normalisation (CEN);
4° de methoden, vermeld in normen die uitgegeven zijn door de International Organisation for Standardization (ISO);
5° de methoden van een in die materie onderlegde instelling of erkend laboratorium, die door het referentielaboratorium van het Vlaamse Gewest, vermeld in artikel 4, §1, 36°, van het VLAREL en de afdeling Milieu, bevoegd voor de omgevingsvergunning, geschikt bevonden zijn.
De volgorde, vermeld in het eerste lid, is bepalend. De minister, bevoegd voor het leefmilieu en het waterbeleid, kan het methoden-type als vermeld in het eerste lid, 3° en 4°, bepalen.
```

### flemish-vlarem-ii-1995 p-35bf070b6c2e1ac38e76325c (context by lk-52a2bd62-f1d5-4e81-936a-6d323361d5db)

```text
ART. 4.2.5.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-654eebffec521060ae1db62e (cited by lk-52a2bd62-f1d5-4e81-936a-6d323361d5db)

```text
§ 1. Bedrijfsafvalwater van inrichtingen die een maximum hoeveelheid bedrijfsafvalwater van meer dan 2 m3 per dag of 50 m3 per maand of 500 m3 per jaar lozen, moet worden geloosd via een controle-inrichting die alle waarborgen biedt om de kwaliteit van het werkelijk geloosde afvalwater te controleren en die inzonderheid toelaat gemakkelijk monsters van het geloosde water te nemen.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient deze controle-inrichting vanaf de hierna vermelde debieten bovendien te beantwoorden aan de volgende eisen:
- voor debieten > 2 m3/uur of > 20 m3/dag: de plaatsing van een meetgoot (bij voorkeur) volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen of een andere evenwaardige meetmogelijkheid;
- voor debieten > 50 m3/uur (lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat) of > 100 m3/uur (lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat): de plaatsing van debietsmeet- en bemonsteringsapparatuur volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen.
```

### flemish-vlarem-ii-1995 p-8337f0e2d46dbcbea100eb05 (context by lk-52a2bd62-f1d5-4e81-936a-6d323361d5db)

```text
§ 2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient de in § 1 voorgeschreven bemonsteringsapparatuur steeds in werking te zijn volgens de voorschriften van de constructeur, en in die zin dat er te allen tijde een 24-uur debietsproportioneel mengmonster kan worden genomen, om toe te laten de in art. 4.2.6.1. beschreven controlebemonstering uit te voeren.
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

### flemish-traffic-regulation-government-decree-2024-07-19 p-e2bbb6811dbf33a7c42fe427 (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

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
Dossiernummer : 2024071945
Naar boven
Naar boven
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-6a3ffd3cfd288f888e55db54 (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Titel
2024008489
19 JULI 2024. - Besluit van de Vlaamse Regering tot vaststelling van het Vlaams verkeersreglement(NOTA : Raadpleging van vroegere versies vanaf 20-09-2024 en tekstbijwerking tot 10-07-2026)
Bron: Vlaamse Overheid
Publicatie: 20 september 2024
Nummer: 2024008489
bladzijde: 109326
Dossiernummer: 2024-07-19/45
Inwerkingtreding : 1 september 2026
Deze tekst wijzigt de volgende tekst:
1975120109
1 gearchiveerde versie
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-85e18185c3a0ba600d89bf96 (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
Afdeling 1. - Toepassingsgebied
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5266f9d7f33372debb099edc (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Art. 63. De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister bevoegd voor weggebonden mobiliteit en transport, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-50ca62741d7cd66cc20924e6 (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Art. 60. Het is verboden:
1° de grenswaarden voor het geluidsniveau te overschrijden die zijn vastgesteld in het koninklijk besluit van 15 maart 1968 of het koninklijk besluit van 10 oktober 1974;
2° luchtbezoedelende gassen te verspreiden die de grenswaarden overschrijden die vastgesteld zijn door het koninklijk besluit van 15 maart 1968.
HOOFDSTUK 9. - Slotbepalingen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-2afff791fdb8f0231bc4a29d (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Handtekening
Brussel, 19 juli 2024.
De minister-president van de Vlaamse Regering,
J. JAMBON
De Vlaamse minister van Mobiliteit en Openbare Werken,
L. PEETERS
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-a4b8549961f39363b14fa27b (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Aanhef
Rechtsgrond
Dit besluit is gebaseerd op:
- de wet betreffende de politie over het wegverkeer, gecoördineerd op 16 maart 1968, artikel 1, eerste lid, en artikel 54bis.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 18 oktober 2023.
- Dit ontwerp werd op 3 april 2024 meegedeeld aan de Europese Commissie, met toepassing van artikel 5 van richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad van 9 september 2015 betreffende een informatieprocedure op het gebied van technische voorschriften en regels betreffende de diensten van de informatiemaatschappij.
- De Raad van State heeft advies 75.229/AV/3 gegeven op 6 maart 2024, met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- Het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt gelijktijdig opgeheven door de federale overheid en de gewesten.
- De federale overheid en de gewesten brengen, elk voor wat hun bevoegdheden betreft, een eigen verkeersreglementering tot stand.
- Dit besluit moet worden gelezen in samenhang met het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg. Beide teksten zijn complementair.
Juridisch kader
Dit besluit sluit aan bij de volgende regelgeving:
- Het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Mobiliteit en Openbare Werken.
Na beraadslaging,
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-c12b76eeef1db2c3541c1135 (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
DE VLAAMSE REGERING BESLUIT:
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-6668cd77f0620334ac99112c (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
Afdeling 1. - Toepassingsgebied
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-744580074a94b9e2d2a27771 (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Artikel 1. Dit besluit geldt binnen het Vlaamse Gewest voor het verkeer op de openbare weg en het gebruik ervan.
Spoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit.
Afdeling 2. - Definities
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ef7342bb6ef4a67ffe9c3007 (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Art. 2. In dit besluit wordt verstaan onder:
1° gemeentelijke parkeerkaart: een kaart die de gemeente uitreikt en die de houder ervan recht geeft op een bijzondere parkeerregeling conform een reglement dat de gemeente vaststelt;
2° koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
3° koninklijk besluit van 10 oktober 1974: het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen;
4° koninklijk besluit van 3 juni 2024: het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Met uitzondering van de begrippen, vermeld in het eerste lid, hebben de begrippen in dit besluit de betekenis, vermeld in het koninklijk besluit van 3 juni 2024.
HOOFDSTUK 2. - Bevoegde personen en signaalgevers
Afdeling 1. - Bevoegde personen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-12aea6a5af80fb8c9fb45508 (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Art. 3. Onverminderd de bevoegdheid van andere personen, zijn de volgende personen bevoegd om toezicht uit te oefenen op de naleving van dit besluit:
1° de personeelsleden die zijn aangewezen voor het toezicht op de openbare weg;
2° de wegeninspecteurs, vermeld in artikel 16 van het decreet van 3 mei 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport;
3° de personeelsleden die de Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, aanwijst ;
4° de personeelsleden van het Agentschap voor Natuur en Bos die zijn aangewezen voor het toezicht op de domeinbossen, voor de minder belangrijke openbare wegen die binnen de domeinbossen liggen, vermeld in artikel 12septies, § 2, tweede lid, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, en artikel 4, punt 10, van het Bosdecreet van 13 juni 1990;
5° het personeel van de maatschappijen voor het geregeld openbaar vervoer, die bekleed zijn met een mandaat van gerechtelijke politie, bij de uitoefening van hun dienst;
6° de veldwachters, vermeld in artikel 61 van het Veldwetboek;
7° het personeel dat is aangesteld om de bruggen die in de openbare weg liggen te bedienen en te bewaken, voor het verkeer op die bruggen en in de nabijheid ervan.
In het eerste lid, 4°, wordt verstaan onder Agentschap voor Natuur en Bos: het Agentschap, vermeld in artikel 29, § 1, 4°, van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-c3f1947af061f67c2e1e7d7f (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
- Om de coherentie te waarborgen tussen het federale regelgevende kader en het Vlaams verkeersreglement, en om rechtsonzekerheid te vermijden die zou ontstaan door een uiteenlopende inwerkingtreding, is het aangewezen de datum van inwerkingtreding van het Vlaams verkeersreglement overeenkomstig aan te passen aan het uitstel van de inwerkingtreding van het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg tot 1 juni 2027.
Juridisch kader
Dit besluit sluit aan bij de volgende regelgeving:
- het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Mobiliteit, Openbare Werken, Havens en Sport.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-e76976572aeebbd8240d5fb6 (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
ART 1. (vanaf 2026-07-20)
In artikel 62 van het besluit van de Vlaamse Regering van 19 juli 2024 tot vaststelling van het Vlaams verkeersreglement wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-11487f03f7ac0f1d22812b56 (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
ART 2. (vanaf 2026-07-20)
De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor de weggebonden mobiliteit en het weggebonden transport, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
```

