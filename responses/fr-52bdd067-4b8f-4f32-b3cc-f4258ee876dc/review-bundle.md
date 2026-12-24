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
  "seconds": 12.4,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.3,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 }
]
```

## lk-3acf3b40-cf2b-47a8-a409-188a2384b984

- inputSha256: `e69648203310376214aeed1e980a5575b5045b43abc26aac1147e3c952339cd9`
- dependencyDigests: `{"lk-635c6e28-07d0-43d3-9f7b-3dfae4cc4712": "aa1b44360d83e2c51e40df892f655cf77197502a460034c18cdf0f7d257e7942", "lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7": "6bc568f09f6132ca304fc2625dbfb35ff917df729a186e8e2114948dd3283f58"}`
- passages: flemish-vlarem-ii-1995/p-dc719c6bfb40c75903eb283e (cited), flemish-vlarem-ii-1995/p-9736552cc34ff0af1e12946b (cited), flemish-vlarem-ii-1995/p-3321800c21df08a9860a0152 (cited), flemish-vlarem-ii-1995/p-45df23815e2ad8b4fc5a0050 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995/p-3907a264618b643191ed40f2 (context), flemish-vlarem-ii-1995/p-329b06dbff83aec5966ce0bf (cited), flemish-vlarem-ii-1995/p-66cdd80be9a58f8f4dc226cf (context), flemish-vlarem-ii-1995/p-8e012a4dc4b62d959ec8faaf (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-8b486a81b4353f45c7112551 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-5ed3eab1f78a6f9d3d9c4be5 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-14f6635e243a1d8f5d7f38ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3acf3b40-cf2b-47a8-a409-188a2384b984","kind":"obligation","title":"VLAREM II art. 5.12.0.2 § 2, second sentence, 4° (installations of rubric 12; version from 12 December 2022): for a PCB or PCT transformer that may still be used, draining oil with PCBs and PCTs or removing the outer plates (untanking) is done only by a firm licensed for it, and because of possible residual PCBs or PCTs the transformer is not refilled with ordinary (combustible) oil but, for example, with silicone oil","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"ART. 5.12.0.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"Transformatoren en shuntreactoren"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3321800c21df08a9860a0152","versionStart":"2022-12-12","quote":"§ 1. Onverminderd de bepalingen van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, worden met betrekking tot de transformatoren en shuntreactoren de volgende voorschriften nageleefd:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc719c6bfb40c75903eb283e","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 12 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2.\n1° | ...\n2° | meer dan 1000 kVA | 2 | T"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"§2. De verbodsbepaling, vermeld in §1, 1°, is alleen niet van toepassing op pcb's of pct's bevattende transformatoren die conform artikel 5.2.8.5, §2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, verder mogen worden gebruikt."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"Met behoud van de toepassing van de voorschriften vermeld in paragraaf 1, worden met betrekking tot deze pcb's of pct's bevattende transformatoren bijkomend de volgende voorwaarden nageleefd:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"4° het aflaten van olie met pcb’s en pct’s of het wegnemen van de buitenplaten (zogenaamde ontkuiping) mag uitsluitend gebeuren door een firma die daartoe vergund is; wegens mogelijke residuele pcb's of pct's mag het hervullen niet gebeuren met gewone (brandbare) olie maar wel met bijvoorbeeld siliconenolie;"},{"id":"e10","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-5ed3eab1f78a6f9d3d9c4be5","versionStart":"2019-10-01","quote":"Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."}],"actor":{"text":"The operator of an installation of rubric 12 of the classification list that uses a transformer containing PCBs or PCTs which the § 2 exception keeps in use. The rule is worded impersonally; it also limits who may carry out the work (a firm licensed for it).","evidenceIds":["e2","e4","e8"]},"action":{"text":"Has oil with PCBs and PCTs drained, or the outer plates removed (untanking), only by a firm licensed for it, and does not have the transformer refilled with ordinary (combustible) oil; the article gives silicone oil as an example of an allowed fluid.","evidenceIds":["e9"]},"conditions":[{"text":"Chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1); rubric 12.2 covers the use of transformers with an individual nominal power of more than 1000 kVA (class 2).","evidenceIds":["e4","e6"]},{"text":"Applies without prejudice to the royal decree of 9 July 1986 on substances and preparations containing PCBs and PCTs (not read).","evidenceIds":["e3"]},{"text":"Applies only to transformers containing PCBs or PCTs that the exception of § 2, first sentence, keeps in use: those that may still be used under VLAREMA art. 5.2.8.5 § 2 (stated in lk-635c6e28-07d0-43d3-9f7b-3dfae4cc4712, including that the 31 December 2025 removal date of that paragraph has passed). For them the rules of § 1 continue to apply and the § 2 conditions apply in addition.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Mobile transformers set up on a building site for the actual building, demolition or road works are not classified in rubric 12.2 of the classification list, so this chapter does not reach them through rubric 12.2.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.12.0.2 in its version from 12 December 2022; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1). The classification list is annex 1 of VLAREM II; its archived rubric 12.2 (version from 3 November 2026, quoted from the VLAREM II consolidation) classifies the use of transformers with an individual nominal power of more than 1000 kVA in class 2 (12.2, 2°); 12.2, 1° is shown as \"...\" (no entry) and mobile transformers on a building site for actual building, demolition or road works are not classified in rubric 12.2 (also stated in lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7). Rubric 12 also covers electricity production (12.1) and other installations; whether a transformer forming part of such an installation falls under chapter 5.12 was not established. Transformers of 100 kVA to 1000 kVA, and mobile site transformers of 100 kVA or more, fall under Part 6, chapter 6.13 (art. 6.13.1.1, 1° and 2°), which has its own PCB rules in art. 6.13.2.2 (lk-61918ca0-8c5b-40d3-840a-f1462164a8a3); whether a given transformer is classified was not checked.","Existing installations: apart from the rules inside art. 5.12.0.2 itself (the bund at the first renewal, modification, replacement or relocation of an existing transformer, and § 2, 5° for existing PCB transformers), no transitional article for chapter 5.12 was found in the archived text; arts. 3.2.3.1 to 3.2.3.4 concern existing storage of dangerous products and do not name chapter 5.12. A search is not proof; other transitional rules and running permit conditions stay unknown.","Not archived or read: the royal decree of 9 July 1986 on substances and preparations containing PCBs and PCTs, which applies alongside (art. 5.12.0.2 § 1, opening words). \"Toezichthouder\" is rendered as the supervising officer; who that is for a given installation was not checked.","Grouping: the licensed-firm requirement and the refilling restriction of § 2, 4° are kept together because they bind the same actor on the same trigger (draining or untanking a remaining PCB or PCT transformer), and the refilling restriction applies to the refilling that follows that draining. Which licence the firm needs is not stated in the article and was not checked; silicone oil is an example (\"bijvoorbeeld\"), not a required fluid.","For Flie: relevant only to a company that operates a classified transformer at its own premises; Flie can at most show this rule as advice and must not judge compliance or block a worker. The PCB content of a given transformer is a fact Flie cannot establish.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w6-r2c-fix): atomic successor of lk-2c7c762d-bb23-4f66-bad4-284f64ad022f, split because the blind final review run-lr5-opus-w6-r2b-fin-a raised for the parallel record lk-61918ca0-8c5b-40d3-840a-f1462164a8a3 (art. 6.13.2.2) a MAJOR ATOMICITY finding (the five § 2, 1° to 5° obligations bundled with the ban), which the orchestrator applied to this record of the same structure. This successor holds § 2, second sentence, 4° (draining or untanking by a licensed firm and the refilling restriction) only. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification in the list, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c7c762d-bb23-4f66-bad4-284f64ad022f","evidenceIds":["e8","e9"],"note":"Atomic successor for § 2, second sentence, 4° (draining or untanking by a licensed firm and the refilling restriction)."},{"type":"DEPENDS_ON","target":"lk-635c6e28-07d0-43d3-9f7b-3dfae4cc4712","evidenceIds":["e7","e8"],"note":"The § 2 conditions apply only to the PCB or PCT transformers that the § 2 exception to the ban keeps in use; the ban and its exception are stated in the target."},{"type":"DEPENDS_ON","target":"lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7","evidenceIds":["e4","e5"],"note":"The chapter applies only to installations classified in rubric 12; the rubric 12.2 site exclusion is stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e1","e9","e5","e10"],"note":"Art. 5.12.0.2 applies in the quoted version from 12 December 2022. Annex 1 (classification list), rubric 12.2, is quoted in the version from 3 November 2026; it only helps to describe the scope. Its exclusion of mobile site transformers already stood in the text of 1 October 2019 (decree of 3 May 2019). When the rest of the quoted rubric got its present wording was not checked. An earlier version of the article may have applied before 12 December 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4714f157-0c9f-4baa-be42-487b0cdc76ef

- inputSha256: `aca1762151a813bb07d556132680d6b250c897933fac6e3ffd2c8e6df73fc98c`
- dependencyDigests: `{"lk-2f6c7146-471c-40f7-97d3-829e1a202221": "0ee8812502d371cedeff466303b49ab4f488c20ec250b42fc248fe85cd120a81"}`
- passages: flemish-vlarem-ii-1995/p-9d19fa59be023eef7ca92174 (context), flemish-vlarem-ii-1995/p-bb7fd8af0417ac58b3a1bc5a (cited), flemish-vlarem-ii-1995/p-3f644a2b520c8a7bb52c4c12 (context), flemish-vlarem-ii-1995/p-a1642a97111fc44b1195a540 (cited), flemish-vlarem-ii-1995/p-cae31b858a531cfc312ddef3 (cited), flemish-vlarem-ii-1995/p-a977df353f32fb392cca35ec (context), flemish-vlarem-ii-1995/p-382c93e630ff33f217c011c0 (cited), flemish-vlarem-ii-1995/p-858ab27ae51e32ebd65304e8 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-a98b71a80a05bbbdf036b7f4 (context), flemish-vlarem-ii-1995/p-e2042a097737732c06c73415 (cited), flemish-vlarem-ii-1995/p-09e0b96e0388221e54efb36e (context), flemish-vlarem-ii-1995/p-ee8aba5c441d8fc671e6bfe0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-41d58a8b789f870c35028ca0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-950c195b0d9237e9a5be8319 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-0bbc5a54af37fc82c64a4410 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4714f157-0c9f-4baa-be42-487b0cdc76ef","kind":"obligation","title":"VLAREM II art. 5.17.2.2 § 3 (from 1 June 2015), aerosol stores of rubric 17.1.1: the floor of the store resists the contents of the stored aerosols, keeps the stacked containers stable and has no openings, cavities or gutters except rainwater drains with a hydraulically operated shut-off or equivalent; these requirements also apply within the zone bounded by the safety distances of art. 5.17.2.4","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb7fd8af0417ac58b3a1bc5a","versionStart":"2015-06-01","quote":"§3. De vloer van de opslagplaats is resistent voor de inhoud van de opgeslagen aerosolen en is zo aangelegd dat de stabiliteit van de opslag van de recipiënten verzekerd is."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb7fd8af0417ac58b3a1bc5a","versionStart":"2015-06-01","quote":"De vloer van de opslagplaats mag noch openingen, noch holten of geulen bevatten, tenzij voor de afvoer van hemelwater indien een hydraulisch bediend afvoerslot of gelijkwaardig materieel is voorzien."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb7fd8af0417ac58b3a1bc5a","versionStart":"2015-06-01","quote":"Deze voorschriften gelden eveneens binnen de zone afgebakend door de veiligheidsafstanden, vermeld in artikel 5.17.2.4."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cae31b858a531cfc312ddef3","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op inrichtingen ingedeeld in rubriek 17.1.1 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-382c93e630ff33f217c011c0","versionStart":"2015-06-01","quote":"ART. 5.17.2.2. (vanaf 2015-06-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2042a097737732c06c73415","versionStart":"2015-06-01","quote":"Voor inrichtingen, waarvoor de opslag van aerosolen op 1 juni 2015 vergund was, gelden artikel 5.17.2.3, §3, en 5.17.2.4 vanaf 1 juni 2018."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-382c93e630ff33f217c011c0","versionStart":"2015-06-01","quote":"ART. 5.17.2.2. (vanaf 2015-06-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a1642a97111fc44b1195a540","versionStart":"2015-06-01","quote":"ART. 5.17.2.1. (vanaf 2015-06-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2042a097737732c06c73415","versionStart":"2015-06-01","quote":"ART. 5.17.2.5. (vanaf 2015-06-01)"},{"id":"e12","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-950c195b0d9237e9a5be8319","quote":"Vanaf 1 juni 2015 worden in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, de volgende wijzigingen aangebracht:"}],"actor":{"text":"The operator of an aerosol store classified in rubric 17.1.1 (the paragraph is impersonal or passive; the operator is the addressee by context).","evidenceIds":["e4"]},"action":{"text":"Lay the floor of the store so that it resists the aerosols' contents, keeps the stored containers stable and has no openings, cavities or gutters.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The floor requirements also apply within the zone bounded by the safety distances of art. 5.17.2.4.","evidenceIds":["e3"]},{"text":"Scope: section 5.17.2 applies to installations classified in rubric 17.1.1 (stores of aerosols bearing at least one hazard pictogram, combined net content from 300 l; see lk-2f6c7146-471c-40f7-97d3-829e1a202221).","evidenceIds":["e4"]}],"exceptions":[{"text":"Openings for draining rainwater are allowed if a hydraulically operated drain shut-off or equivalent equipment is provided.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 5.17.2.2 in the version from 1 June 2015.","evidenceIds":["e5"]},{"text":"Existing storage: under art. 3.2.3.3 (version from 5 September 2016), where current permit conditions were less strict on adaptation to the CLP Regulation, existing storage of dangerous products had to meet the stricter rules from 1 June 2016 (art. 5.17.2.2 is not among the provisions deferred to 1 June 2018). Art. 5.17.2.5 defers only art. 5.17.2.3 § 3 and art. 5.17.2.4 for stores permitted on 1 June 2015. All these dates have passed.","evidenceIds":["e6","e7"]}],"limitations":["Force: the Codex Vlaanderen consolidation on 9 December 2026 shows art. 5.17.2.1, 5.17.2.2 and 5.17.2.5 (from 1 June 2015), art. 5.17.2.4 (from 23 February 2017) and annex 5.17.1 (from 1 June 2015) as current, with no later or future version; the Official Gazette decrees behind these versions are not archived. None of the saved amending decrees of 12 September 2025 and 1 October 2026 amends these articles. Annex 1 (rubric 17.1.1) is quoted in the version from 3 November 2026 (version ID 1553166), where the industrial-emissions decree only added code M2 to the class 1 row and removed the annual-report column.","For Flie: at most an advisory note on a depot's material store; no worker-screen rule.","LR5 improvement 2026-12-15: split from the compound record lk-252b781d-e992-47f0-a5d8-201f9ad1a263 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of section 5.17.2 (arts. 5.17.2.1, 5.17.2.2, 5.17.2.4 and 5.17.2.5 and rubric 17.1.1); this record states only the floor requirements (§ 3), now including their extension to the safety-distance zone (reviewer minor finding).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-252b781d-e992-47f0-a5d8-201f9ad1a263","evidenceIds":["e1","e2"],"note":"Floor part of the compound record. e1, e2, e4, e5, e7 repeat the original's e8, e9, e2, e5, e13."},{"type":"DEPENDS_ON","target":"lk-2f6c7146-471c-40f7-97d3-829e1a202221","evidenceIds":["e4"],"note":"The rule binds only stores classified in rubric 17.1.1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e9","e10","e11","e6","e8","e12"],"note":"Arts. 5.17.2.1, 5.17.2.2 and 5.17.2.5 apply in the quoted wording from 1 June 2015, the date on which the decree of 16 May 2014 (art. 260) replaced section 5.17.2. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3). That article is quoted in its version from 5 September 2016, which does not set the start of this rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6

- inputSha256: `c1f755819c9fa79e9fc94d7f3e016dfc8598527b015eead7b9e5fc3c369fabf3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-25e8493e4e545b289fb12986 (context), flemish-vlarem-ii-1995/p-7356460efaa38dfecacfb772 (cited), flemish-vlarem-ii-1995/p-604beb5bd6a2eb30557634d9 (cited), flemish-vlarem-ii-1995/p-7bcf00857e9a1063bbcad063 (cited), flemish-vlarem-ii-1995/p-072c896c429f8d036a3ac8fb (cited), flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (cited), flemish-vlarem-ii-1995/p-f5dddf9c7177d7947f7f4e93 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (cited), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (context), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (cited), flemish-vlarem-ii-1995/p-161658459248d49218d28d1e (context), flemish-vlarem-ii-1995/p-498a0d45f8cdc2a79495e7a4 (cited), flemish-vlarem-ii-1995/p-7c8a1330510a2c9e0910027b (context), flemish-vlarem-ii-1995/p-54ab530d62c66670cbc78c31 (context), flemish-vlarem-ii-1995/p-ff407198d1e846efc2de940c (cited), flemish-vlarem-ii-1995/p-be47f80269f773bfc4a1e855 (context), flemish-vlarem-ii-1995/p-0ecb781c19230a199877200b (context), flemish-vlarem-ii-1995/p-a9a175ff1f42b562d0801121 (cited), flemish-vlarem-ii-1995/p-7c3bfd28b6e85501752bd4d3 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7d2ea3d297fafbea1fd77f9c (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bd8e0cfdf9099161560e276b (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-44f7b0b850bf80cba58b0d57 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-41115bdcce1ec5d14a90605f (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-52c1f0d87a850dffd41d6220 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-4c4816cc0537a910d400a534 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6","kind":"obligation","title":"VLAREM II art. 5.17.3.2.8 (stores of dangerous gases in portable containers, rubric 17.1.2.1; version from 1 June 2015): only heating by liquid, steam or hermetic electric appliances, or heating systems with equivalent safety guarantees, is allowed, and heaters are placed so that they cannot excessively heat the walls of the gas containers","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7356460efaa38dfecacfb772","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.8. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-604beb5bd6a2eb30557634d9","versionStart":"2015-06-01","quote":"§1. Alleen verwarming door middel van vloeistof, stoom of hermetische elektrische apparaten is toegelaten evenals verwarmingssystemen die gelijkwaardige veiligheidswaarborgen bieden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7bcf00857e9a1063bbcad063","versionStart":"2015-06-01","quote":"§2. De verwarmingstoestellen zijn zodanig geplaatst dat zij de wand van de gasrecipiënten niet overmatig kunnen opwarmen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-498a0d45f8cdc2a79495e7a4","versionStart":"2015-06-01","quote":"§1. In geval van stockering van gassen gerangschikt in groep 1, worden, met behoud van de toepassing van artikel 5.17.3.1.2, de elektrische apparaten, vermeld in paragraaf 1 en 2 van artikel 5.17.3.2.8, tot een minimum beperkt."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff407198d1e846efc2de940c","versionStart":"2019-10-01","quote":"De verwarming van de lokalen of van de plaatsen, vermeld in paragraaf 1, mag enkel geschieden door middel van toestellen waarvan de plaatsing en de werking voldoende waarborgen bieden om brand- en ontploffingsgevaar te voorkomen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9a175ff1f42b562d0801121","versionStart":"2019-10-01","quote":"ART. 5.17.3.1.2. (vanaf 2019-10-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7356460efaa38dfecacfb772","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.8. (vanaf 2015-06-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.1 (vanaf 2015-06-01)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45e2fe72ece4511d2dad4896","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.1 (vanaf 2015-06-01)"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"ART. 3.2.3.2. (vanaf 2014-10-04)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-072c896c429f8d036a3ac8fb","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.9. (vanaf 2015-06-01)"},{"id":"e17","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e18","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bd8e0cfdf9099161560e276b","quote":"§2. De verwarming van de lokalen of van de plaatsen, vermeld in paragraaf 1, mag enkel geschieden door middel van toestellen waarvan de plaatsing en de werking voldoende waarborgen bieden om brand- en ontploffingsgevaar te voorkomen."},{"id":"e19","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-52c1f0d87a850dffd41d6220","versionStart":"2019-10-01","quote":"In artikel 5.17.3.1.2, § 3, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"voertuigen\" vervangen door het woord \"motorvoertuigen\"."}],"actor":{"text":"The operator of an installation of rubric 17.1.2.1 (dangerous gases in portable containers) that heats its store.","evidenceIds":["e1","e4","e5"]},"action":{"text":"Heats only by liquid, steam or hermetic electric appliances, or by a heating system with equivalent safety guarantees, and places the heaters so that they cannot excessively heat the container walls.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Where group 1 gases are stored, the electrical appliances referred to in §§ 1 and 2 of this article are kept to a minimum and meet the AREI for a zone 2 (art. 5.17.3.2.9 § 1, stated in its own record).","evidenceIds":["e8"]},{"text":"Where group 1 (GHS02) gases are stored, art. 5.17.3.1.2 § 2 (version from 1 October 2019) also allows heating of the rooms or places only with appliances whose placing and operation give sufficient guarantees against fire and explosion risk.","evidenceIds":["e9"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]},{"text":"Existing storage: where running permit conditions are less strict than the provisions relating to the CLP adaptation, existing storage of dangerous products meets the stricter provisions from 1 June 2016 (art. 3.2.3.3); stricter running conditions stay in force for their duration (art. 3.2.3.2). Whether this applies to a given store was not established.","evidenceIds":["e6","e7"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.17.3.2.8 in its version from 1 June 2015; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: subsection 5.17.3.2 applies to the installations of rubric 17.1.2.1 (art. 5.17.3.2.1) within section 5.17.3, which applies to rubric 17.1.2 (art. 5.17.3.1.1 § 1). Rubric 17.1.2.1 and its class thresholds in VLAREM I were not read; whether a given cylinder store is classified, and in which class, is not established here.","Existing stores: no transitional provision for gas-cylinder stores existing before 1 June 2015 was found in sections 5.17.3.1 and 5.17.3.2. Art. 3.2.3.3 makes existing storage of dangerous products meet the stricter provisions relating to the CLP adaptation from 1 June 2016 where running permit conditions are less strict (no article of subsection 5.17.3.2 is in its 1 June 2018 list), and art. 3.2.3.2 keeps stricter running conditions in force. Whether this article is such a CLP-adaptation provision for a given store, and whether other transitional rules exist, was not established and stays unknown.","Overlap: for rooms or places where group 1 (GHS02) gases are stored, art. 5.17.3.1.2 § 2 (version from 1 October 2019, e9) also governs heating (see conditions); how the two articles combine for a given store was not analysed. 'Equivalent safety guarantees' and 'excessively' are not quantified in the text.","For Flie: a company's depot cylinder store is the operator's installation; Flie can at most show this rule as advice next to the depot record the office keeps (classification, permit reference, expert certificates). Flie must not decide that a store complies or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind initial reviews run-lr5-opus-w6-9248-a and -b): split from the compound record lk-3ddd2dff-ede9-4733-8c31-a435c88180b5, which bundled five separately amendable articles of subsection 5.17.3.2 (arts. 5.17.3.2.2 and 5.17.3.2.5 to 5.17.3.2.8); this record states art. 5.17.3.2.8 only, with its scope and the transitional rules. The original keeps its text and history.","Research package rq-ae972fa64189d2e143722ade5af75d27 (flemish-vlarem-ii-1995), inherited from the original.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3ddd2dff-ede9-4733-8c31-a435c88180b5","evidenceIds":["e1","e2","e3"],"note":"Successor of the compound original for one article, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e11","e12","e13","e16","e6","e14","e15","e10","e17","e18","e19"],"note":"Arts. 5.17.3.1.1, 5.17.3.2.1, 5.17.3.2.8 and 5.17.3.2.9 apply in the quoted wording from 1 June 2015, the date on which the decree of 16 May 2014 (art. 265) replaced section 5.17.3. Art. 5.17.3.1.2 § 2 had the quoted wording in that decree too; its version from 1 October 2019 only changed one word in § 3, 4°. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3). Arts. 3.2.3.2 and 3.2.3.3 only concern existing storage."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4

- inputSha256: `8049cf7d940b7f6180704b94cdf5bfef294262ec48c081e306ad3dca0d769bd9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-baa7246814e9a438595fa3b9 (cited), flemish-vlarem-ii-1995/p-33c317f45e02e0d6680a9861 (cited), flemish-vlarem-ii-1995/p-ecb222233da7a18ecb015523 (context), flemish-vlarem-ii-1995/p-12d5ea81176ccf5cd56f1719 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (cited), flemish-vlarem-ii-1995/p-eaf762d50b8054626a1a598c (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-58d80095f69d3ade95b76b0f (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-318b775b2aa503d04fa0bc85 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-6e4c1f719cad6ac34098fec2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-090402b9f017dd6a114719f9 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bc6b5010c6c7ee9f0b1fbd9f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0cf6c5c187c96d9be2606f9c (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-981413ab8d99dbfcf43acfdd (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-dfcae8c1ac2cec15bba1487f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-9459217f05780092264fd9a3 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-eed427ed5e2544b3dfa33cc1 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7cb7485f37cde7f4bcd2e88d (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-218c7035ec8812b27da51f98 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f5edbf4cf09c958bc445c900 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-77f544353ce16e665b9a8413 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-808ae771f55caffc4c0af464 (context), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (context), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context), flemish-vlarem-ii-1995/p-5d2ef5fe76f7d45d0855075e (context), flemish-vlarem-ii-1995/p-e1961126c2102ffaadb4764c (cited), flemish-vlarem-ii-1995/p-14bb781225c6837ce1709d66 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (context), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4","kind":"obligation","title":"VLAREM II art. 5.6.1.1.5 § 4 (version from 1 June 2015), stores of flammable liquids (rubric 6.4, section 5.6.1): the prohibitions of § 3 (smoking, fire and combustible storage in the zoned places; spark-producing shoes or clothing) are made clear with regulatory safety pictograms, as far as such pictograms exist","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33c317f45e02e0d6680a9861","versionStart":"2015-06-01","quote":"§4. De verbodsbepalingen, vermeld in paragraaf 3, worden verduidelijkt aan de hand van reglementaire veiligheidspictogrammen, voor zover zij beschikbaar zijn."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baa7246814e9a438595fa3b9","versionStart":"2015-06-01","quote":"1° te roken, vuur te maken of brandbare stoffen op te slaan boven of nabij de houders, bij de pompen, de leidingen, de verdeelzuilen, de vulplaatsen en de losplaats voor de tankwagen binnen de grenzen van de gezoneerde plaatsen zoals weergegeven in het zoneringsplan, bepaald volgens het Algemeen Reglement op de Elektrische Installaties;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baa7246814e9a438595fa3b9","versionStart":"2015-06-01","quote":"2° op de plaatsen niet toegankelijk voor het publiek, schoenen of klederen te dragen die aanleiding tot vonkoverslag kunnen geven;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a2fc2b0a87252a938eb9ad4","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.5. (vanaf 2015-06-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e11","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-58d80095f69d3ade95b76b0f","versionId":"1533300","versionStart":"2026-12-12","quote":"Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"},{"id":"e13","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-090402b9f017dd6a114719f9","quote":"wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:"},{"id":"e14","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-981413ab8d99dbfcf43acfdd","quote":"6° in rubriek 6 worden vanaf 1 juni 2015 de volgende wijzigingen aangebracht:"},{"id":"e15","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-dfcae8c1ac2cec15bba1487f","quote":"6.4. | Opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3\n2° | Meer dan 50.000 l tot en met 5.000.000 l | 2 | | | | | A*\n3° | Meer dan 5.000.000 l"},{"id":"e16","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7cb7485f37cde7f4bcd2e88d","quote":"104° “brandbare vloeistoffen”:\nvloeistoffen op basis van etikettering niet gekenmerkt door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C of vloeibare brandstoffen op basis van etikettering niet gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C."},{"id":"e17","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-77f544353ce16e665b9a8413","versionStart":"2026-11-03","quote":"53° in rubriek 6.4, 3°, wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1961126c2102ffaadb4764c","versionStart":"2019-10-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."}],"actor":{"text":"The operator of a rubric 6.4 store (the paragraph is passive; the operator is the addressee by context).","evidenceIds":["e1","e4"]},"action":{"text":"Make the § 3 prohibitions clear with regulatory safety pictograms.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only as far as regulatory safety pictograms are available.","evidenceIds":["e1"]},{"text":"Scope: section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 (art. 5.6.1.1.1 § 1).","evidenceIds":["e4"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C (art. 1.1.2, version from 12 December 2026). Liquid fuels labelled GHS02 are classified under rubric 17.3 instead and follow chapter 5.17.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"Art. 5.6.1.1.1 § 2: short-term storage linked to transport (road, rail, water or air, including loading, unloading and transfer in ports, on quays or at railway yards) is not subject to VLAREM II, except stores there intended for regularly storing such liquids for a short time.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e5"]},{"text":"Existing storage: under art. 3.2.3.3 (version from 5 September 2016), where current permit conditions were less strict on adaptation to the CLP Regulation, existing storage of dangerous products and flammable liquids had to meet the stricter rules from 1 June 2016 (art. 5.6.1.1.5 is not among the provisions deferred to 1 June 2018). Both dates have passed.","evidenceIds":["e12"]}],"quantities":[{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1.","evidenceIds":["e7","e8"]}],"limitations":["Force: Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.1.1 and art. 5.6.1.1.5 in the versions from 1 June 2015 as current, with no later or announced version; the Official Gazette texts of amending decrees were not read. Annex 1 is quoted in the version from 3 November 2026 (Codex article versions 1553163 and 1553166); art. 1.1.2 in the version from 12 December 2026 (version 1533300), which reads the same as the earlier versions for these definitions. The art. 1.1.2 heading names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition for rubric 6.4 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4.","Which rubric a stored fuel falls under depends on its label and flash point, which Flie does not know; whether a particular depot, yard or site store is classified is not concluded here. The federal Codex on well-being at work has its own rules on flammable-liquid stores (see lk-35414f01, lk-6dde8eeb, lk-f80c5fb1); how both apply together was not examined.","Which pictograms are 'regulatory' is not stated in this article; the federal signage rules were not read for this record.","For Flie: none on worker screens.","LR5 improvement 2026-12-15: split from the compound record lk-1c56c10c-1a84-4bcf-b455-712f2840d74d after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of art. 5.6.1.1.5 §§ 2 to 4; this record states only the pictogram duty for the § 3 prohibitions (§ 4). The section scope and its transport exclusion (art. 5.6.1.1.1) and the art. 3.2.3.3 transition were added from the binding text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1c56c10c-1a84-4bcf-b455-712f2840d74d","evidenceIds":["e1"],"note":"Pictogram part of the compound record. e1, e2, e3, e4, e5, e7, e8, e9, e10, e11 repeat the original's e7, e5, e6, e9, e8, e10, e11, e12, e13, e16."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e5","e1","e13","e14","e15","e16","e17","e12","e18","e19","e20","e21"],"note":"Art. 5.6.1.1.5 § 4 applies in the quoted wording from 1 June 2015, the date on which the decree of 16 May 2014 (art. 158) inserted chapter 5.6. That decree already gave rubric 6.4 the same capacity limits (art. 32) and defined flammable liquids with the same flash points (art. 3). Art. 1.1.2 and annex 1 are quoted in later versions (12 December and 3 November 2026); in rubric 6.4 the decree of 1 October 2026 only added the code M2. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3). Not settled: arts. 5.6.1.2.11 § 2 and 5.6.1.3.17 § 2 (tanks from before the cut-off dates in the 1990s) and arts. 5.6.1.2.12 § 1 and 5.6.1.3.18 § 1 (tanks first classified in rubric 6.4 from 1 June 2015) switch off the distance and prohibition rules (\"afstands- en verbodsregels\") for those tanks. The text does not say whether that includes this rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-55534ae7-b580-4699-9eee-cdc696f70be2

- inputSha256: `175e832d23b4e3b51a487fe393ac2e7b20d189adca17fd23cb084a5406c3c4a0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (cited), flemish-vlarem-ii-1995/p-f5dddf9c7177d7947f7f4e93 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (context), flemish-vlarem-ii-1995/p-8a03fb132ad38e2ea968c673 (context), flemish-vlarem-ii-1995/p-8fe9356377841d6e67e8801d (cited), flemish-vlarem-ii-1995/p-60ef837594079c0fe21bc77b (context), flemish-vlarem-ii-1995/p-6e03e56d50c8a497c5ab9568 (context), flemish-vlarem-ii-1995/p-b5d8db85054efe8ad7c1ca11 (cited), flemish-vlarem-ii-1995/p-a0607c44cfb492fa8d2966c4 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-61d820967dd0edbe4959f799 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-a47ca30f97fa288a2a5867a6 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-f219cb895a697ce6b8ba942a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ed79383e643e0786525a6705 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-6b76a5a2028bb28b3cbfcbab (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-a59478ae5af85e992e4151c5 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-55534ae7-b580-4699-9eee-cdc696f70be2","kind":"obligation","title":"VLAREM II art. 5.17.3.2.3 § 4, second sentence (version from 1 June 2015), stores of dangerous gases in portable containers (rubric 17.1.2.1): where the store is in a building or at a place freely accessible to the public, the store or its storage zones are closed off by a fence of non-combustible material at least two metres high, or the containers are kept in lockable metal cages","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8fe9356377841d6e67e8801d","versionStart":"2015-06-01","quote":"Als de opslagplaats zich in een gebouw of op een plaats bevindt dat/die voor het publiek vrij toegankelijk is, wordt deze opslagplaats of de stockeringszones afgesloten met een hekwerk van onbrandbaar materiaal van ten minste twee meter hoogte, of worden de recipiënten opgeslagen in afsluitbare metalen kooien."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b5d8db85054efe8ad7c1ca11","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.3. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e6","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-a47ca30f97fa288a2a5867a6","quote":"14° rubriek 17 wordt vanaf 1 juni 2015 vervangen door wat volgt:"},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-a47ca30f97fa288a2a5867a6","quote":"17.1.2.1. | Opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van deze vermeld in rubriek 48., met een gezamenlijk waterinhoudsvermogen van:"},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-6b76a5a2028bb28b3cbfcbab","versionStart":"2026-11-03","quote":"85° in rubriek 17.1.2.1, 3°, wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"}],"actor":{"text":"The operator of a store of dangerous gases in portable containers classified under rubric 17.1.2.1 (the sentence is worded passively).","evidenceIds":["e1","e3"]},"action":{"text":"Closes the store or its storage zones with a non-combustible fence at least two metres high, or keeps the containers in lockable metal cages.","evidenceIds":["e3"]},"conditions":[{"text":"The store is classified under rubric 17.1.2.1 (dangerous gases in portable containers, excluding the stores of rubric 48).","evidenceIds":["e1","e2"]},{"text":"Applies only where the store is in a building or at a place freely accessible to the public.","evidenceIds":["e3"]}],"quantities":[{"text":"Fence at least 2 m high.","evidenceIds":["e3"]}],"limitations":["LR5 improvement 2026-12-15: split from the compound record lk-8dbdc1a0-bb51-4252-8787-9b54b655f040, which two blind Opus initial reviews (run-lr5-opus-w6-4a7d-a and -b, package lp-4a7da34aa2de597f181fbe70) found to join separately amendable rules; this record states the art. 5.17.3.2.3 § 4, second sentence, fence or cage duty for stores accessible to the public. Quotations re-checked against the archived text. The original keeps its text and history.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows arts. 5.17.3.2.1 to 5.17.3.2.4 in their versions from 1 June 2015 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record. Annex 5.17.1 is cited from its own Codex article version (flemish-vlarem-ii-annex-5-17-1-2015-06-01) and rubric 17.1.2.1 from the annex 1 part for rubrics 16 to 18 in its version from 3 November 2026.","Scope: subsection 5.17.3.2 applies to stores classified under rubric 17.1.2.1 (dangerous gases in portable containers, excluding the stores of rubric 48), which starts at a combined water capacity of 300 l; used containers count, containers connected to mobile appliances do not, and containers connected to fixed appliances do not count where the container or cylinder bank holds less than 300 l (note to the rubric, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae quotes it). The general provisions of subsection 5.17.3.1 and the common provisions of section 5.17.1 also apply and are not stated here. The archived table of contents of subsection 5.17.3.2 lists only arts. 5.17.3.2.1 to 5.17.3.2.11 and no transitional provision for existing stores; whether a transitional rule elsewhere in VLAREM II applies was not researched and is unknown. The environmental permit may set other or additional conditions.","Access to the store is also limited to appointed staff by art. 5.17.3.2.10 (not stated here). What counts as 'freely accessible to the public' is not defined in the text.","Relevance: a contractor's stock of propane, acetylene and oxygen cylinders at a depot can reach the 300 l threshold; whether a particular depot is classified is not concluded here. Flie must not decide that a store complies.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-8dbdc1a0-bb51-4252-8787-9b54b655f040","evidenceIds":["e3"],"note":"Atomic successor: art. 5.17.3.2.3 § 4, second sentence (fence or lockable cages where the public has free access)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e3","e4","e5","e6","e7","e8","e9"],"note":"Art. 5.17.3.2.3 applies in the quoted wording from 1 June 2015, the date on which the decree of 16 May 2014 (art. 265) replaced section 5.17.3. The quoted rubric 17.1.2.1 is printed in the version from 3 November 2026; the decree of 16 May 2014 (art. 32) already gave it the same scope from 1 June 2015, and the decree of 1 October 2026 (art. 41, 85°) only added the code M2. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-558a7d6a-f87d-4295-a95d-6ff805e4655e

- inputSha256: `d17f53490f350a1cca26ec3426eaa7b7c58dfa91de4a1e650c9e761a72960206`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-eaf762d50b8054626a1a598c (context), flemish-vlarem-ii-1995/p-12d5ea81176ccf5cd56f1719 (cited), flemish-vlarem-ii-1995/p-baa7246814e9a438595fa3b9 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-58d80095f69d3ade95b76b0f (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-318b775b2aa503d04fa0bc85 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-6e4c1f719cad6ac34098fec2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-090402b9f017dd6a114719f9 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bc6b5010c6c7ee9f0b1fbd9f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0cf6c5c187c96d9be2606f9c (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-981413ab8d99dbfcf43acfdd (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-dfcae8c1ac2cec15bba1487f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-9459217f05780092264fd9a3 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-eed427ed5e2544b3dfa33cc1 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7cb7485f37cde7f4bcd2e88d (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-218c7035ec8812b27da51f98 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f5edbf4cf09c958bc445c900 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-77f544353ce16e665b9a8413 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-808ae771f55caffc4c0af464 (context), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (context), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context), flemish-vlarem-ii-1995/p-5d2ef5fe76f7d45d0855075e (context), flemish-vlarem-ii-1995/p-e1961126c2102ffaadb4764c (cited), flemish-vlarem-ii-1995/p-14bb781225c6837ce1709d66 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (context), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-558a7d6a-f87d-4295-a95d-6ff805e4655e","kind":"prohibition","title":"VLAREM II art. 5.6.1.1.5 § 2, 1° (version from 1 June 2015), stores of flammable liquids (rubric 6.4, section 5.6.1): in rooms where flammable liquids are stored no work may be done that needs a device with an open flame or one that can produce sparks, except maintenance or repair work with the necessary precautions and written instructions drawn up or endorsed by the prevention adviser or the operator","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12d5ea81176ccf5cd56f1719","versionStart":"2015-06-01","quote":"§2. In de lokalen waar brandbare vloeistoffen worden opgeslagen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12d5ea81176ccf5cd56f1719","versionStart":"2015-06-01","quote":"1° mogen geen werkzaamheden worden verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat hiervoor de nodige voorzorgsmaatregelen zijn getroffen en mits schriftelijke instructies, opgesteld of geviseerd door de preventieadviseur of door de exploitant;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a2fc2b0a87252a938eb9ad4","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.5. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e10","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-58d80095f69d3ade95b76b0f","versionId":"1533300","versionStart":"2026-12-12","quote":"Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"},{"id":"e12","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-090402b9f017dd6a114719f9","quote":"wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:"},{"id":"e13","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-981413ab8d99dbfcf43acfdd","quote":"6° in rubriek 6 worden vanaf 1 juni 2015 de volgende wijzigingen aangebracht:"},{"id":"e14","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-dfcae8c1ac2cec15bba1487f","quote":"6.4. | Opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3\n2° | Meer dan 50.000 l tot en met 5.000.000 l | 2 | | | | | A*\n3° | Meer dan 5.000.000 l"},{"id":"e15","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7cb7485f37cde7f4bcd2e88d","quote":"104° “brandbare vloeistoffen”:\nvloeistoffen op basis van etikettering niet gekenmerkt door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C of vloeibare brandstoffen op basis van etikettering niet gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C."},{"id":"e16","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-77f544353ce16e665b9a8413","versionStart":"2026-11-03","quote":"53° in rubriek 6.4, 3°, wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1961126c2102ffaadb4764c","versionStart":"2019-10-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."}],"actor":{"text":"Anyone carrying out work in a room where flammable liquids are stored in a rubric 6.4 store, including a contractor's workers; the prevention adviser or the operator for the written instructions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do no work that needs a device with an open flame or a device that can produce sparks in the room.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Rooms ('lokalen') where flammable liquids are stored.","evidenceIds":["e1"]},{"text":"Scope: section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 (art. 5.6.1.1.1 § 1).","evidenceIds":["e3"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C (art. 1.1.2, version from 12 December 2026). Liquid fuels labelled GHS02 are classified under rubric 17.3 instead and follow chapter 5.17.","evidenceIds":["e8","e9","e10"]}],"exceptions":[{"text":"Maintenance or repair work is allowed if the necessary precautions are taken and written instructions are drawn up or endorsed by the prevention adviser or by the operator.","evidenceIds":["e2"]},{"text":"Art. 5.6.1.1.1 § 2: short-term storage linked to transport (road, rail, water or air, including loading, unloading and transfer in ports, on quays or at railway yards) is not subject to VLAREM II, except stores there intended for regularly storing such liquids for a short time.","evidenceIds":["e5"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e4"]},{"text":"Existing storage: under art. 3.2.3.3 (version from 5 September 2016), where current permit conditions were less strict on adaptation to the CLP Regulation, existing storage of dangerous products and flammable liquids had to meet the stricter rules from 1 June 2016 (art. 5.6.1.1.5 is not among the provisions deferred to 1 June 2018). Both dates have passed.","evidenceIds":["e11"]}],"quantities":[{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1.","evidenceIds":["e6","e7"]}],"limitations":["Force: Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.1.1 and art. 5.6.1.1.5 in the versions from 1 June 2015 as current, with no later or announced version; the Official Gazette texts of amending decrees were not read. Annex 1 is quoted in the version from 3 November 2026 (Codex article versions 1553163 and 1553166); art. 1.1.2 in the version from 12 December 2026 (version 1533300), which reads the same as the earlier versions for these definitions. The art. 1.1.2 heading names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition for rubric 6.4 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4.","Which rubric a stored fuel falls under depends on its label and flash point, which Flie does not know; whether a particular depot, yard or site store is classified is not concluded here. The federal Codex on well-being at work has its own rules on flammable-liquid stores (see lk-35414f01, lk-6dde8eeb, lk-f80c5fb1); how both apply together was not examined.","Not stated: what the precautions or the written instructions must contain; nothing is inferred.","For Flie: a contractor sent to weld, cut or grind in a client's flammable-liquid store, or at its own depot, needs the written instruction this paragraph names. The office could attach such an instruction to the work order and show it to the assigned worker; Flie must not decide whether the article applies, block a worker or claim compliance.","LR5 improvement 2026-12-15: split from the compound record lk-1c56c10c-1a84-4bcf-b455-712f2840d74d after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of art. 5.6.1.1.5 §§ 2 to 4; this record states only the hot-work ban in storage rooms with its maintenance and repair exception (§ 2, 1°). The section scope and its transport exclusion (art. 5.6.1.1.1) and the art. 3.2.3.3 transition were added from the binding text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1c56c10c-1a84-4bcf-b455-712f2840d74d","evidenceIds":["e2"],"note":"Hot-work part of the compound record. e1, e2, e3, e4, e6, e7, e8, e9, e10 repeat the original's e1, e2, e9, e8, e10, e11, e12, e13, e16."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e4","e1","e12","e13","e14","e15","e16","e11","e17","e18","e19","e20"],"note":"Art. 5.6.1.1.5 § 2, 1° applies in the quoted wording from 1 June 2015, the date on which the decree of 16 May 2014 (art. 158) inserted chapter 5.6. That decree already gave rubric 6.4 the same capacity limits (art. 32) and defined flammable liquids with the same flash points (art. 3). Art. 1.1.2 and annex 1 are quoted in later versions (12 December and 3 November 2026); in rubric 6.4 the decree of 1 October 2026 only added the code M2. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3). Not settled: arts. 5.6.1.2.11 § 2 and 5.6.1.3.17 § 2 (tanks from before the cut-off dates in the 1990s) and arts. 5.6.1.2.12 § 1 and 5.6.1.3.18 § 1 (tanks first classified in rubric 6.4 from 1 June 2015) switch off the distance and prohibition rules (\"afstands- en verbodsregels\") for those tanks. The text does not say whether that includes this rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f

- inputSha256: `a2466ea38d55561465d5f7468911edbb8fbe14592114407ebfc876c156d8959b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8ec21e11a4ba8fa5d05b60e3 (context), flemish-vlarem-ii-1995/p-725efafd3b85f63f3e659451 (cited), flemish-vlarem-ii-1995/p-734d9dc076b33c99e85c211a (cited), flemish-vlarem-ii-1995/p-da3757e6f797170f40884a2f (context), flemish-vlarem-ii-1995/p-3b54b1d97a35ba5f336799e0 (context), flemish-vlarem-ii-1995/p-c5fd880d4397da222221ded9 (cited), flemish-vlarem-ii-1995/p-a636efc2cbda2bce2197cbb0 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (cited), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (cited), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (context), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (cited), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (context), flemish-vlarem-ii-1995/p-435c3cb5be66d57deba089f5 (context), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (cited), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-97db46be26c67626b31370ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2a14804b3619a73ff3d62660 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8790c31227e274e9fea28466 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bc688c7f6579dc8c51b30155 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7dc5d8d52b58cae05b497935 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-23bf2e83a9fc40201d540110 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f","kind":"obligation","title":"VLAREM II art. 5.17.4.2.4 § 5, first subparagraph (version from 1 January 2025), stores of dangerous liquids classified under rubric 17 (section 5.17.4): underground tanks buried directly in the ground are covered with a layer of earth, sand or other suitable inert material at least 50 cm thick","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-725efafd3b85f63f3e659451","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-734d9dc076b33c99e85c211a","versionStart":"2025-01-01","quote":"§1. Houders die rechtstreeks in de grond worden ingegraven"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c5fd880d4397da222221ded9","versionStart":"2025-01-01","quote":"§5. De houders worden met een ten minste 50 cm dikke laag aarde, zand of een ander aangepast inert materiaal bedekt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-99891934c77ec615385ddb73","versionStart":"2025-01-01","quote":"§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-256c0827eccaf30608e03f3f","versionStart":"2015-06-01","quote":"Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-725efafd3b85f63f3e659451","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.4. (vanaf 2025-01-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6672cf9ac46a2a5c0f41392","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.12. (vanaf 2025-01-01)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aacda7fe0e35fb1c8d864038","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.2. (vanaf 2015-06-01)"},{"id":"e15","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2a14804b3619a73ff3d62660","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:"},{"id":"e16","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7dc5d8d52b58cae05b497935","quote":"§5. De houders worden met een ten minste 50 cm dikke laag aarde, zand of een ander aangepast inert materiaal bedekt."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"}],"actor":{"text":"The operator of a store of dangerous liquids classified under rubric 17 with tanks buried directly in the ground (the paragraph is worded passively).","evidenceIds":["e3","e4"]},"action":{"text":"Covers the directly buried tanks with a layer of earth, sand or other suitable inert material at least 50 cm thick.","evidenceIds":["e3"]},"conditions":[{"text":"The installation falls under rubric 17 as far as dangerous solids or liquids are concerned (section 5.17.4 scope); for liquid fuels only pictogram GHS02 is taken into account for the section.","evidenceIds":["e4","e9"]},{"text":"The tanks are buried directly in the ground (art. 5.17.4.2.4); tanks placed in a pit fall under art. 5.17.4.2.5, which has no such cover rule.","evidenceIds":["e1","e2","e3"]},{"text":"A tank replacing an existing tank meets all requirements of the decree except the separation distances.","evidenceIds":["e8"]}],"exceptions":[{"text":"Existing tanks (art. 5.17.4.2.11 §§ 1-2) are exempt from the distance and prohibition rules and from the section's rules on the construction and installation method of the tanks; reading: the 50 cm cover is a rule on the installation method, so the exemption reaches it (not stated in the text).","evidenceIds":["e6"]},{"text":"Underground tanks first classified under rubric 17.2 or 17.3 from 1 June 2015 are likewise exempt from the distance and prohibition rules, separation distances and construction and installation rules; reading: the 50 cm cover is a rule on the installation method, so the exemption reaches it (not stated in the text).","evidenceIds":["e7"]},{"text":"Short-term storage linked to transport, including loading and unloading and transfer between modes in ports, on quays or in rail yards, is not subject to the regulation, unless the store is meant for regular short-term storage there.","evidenceIds":["e5"]}],"quantities":[{"text":"Cover at least 50 cm thick.","evidenceIds":["e3"]}],"limitations":["LR5 improvement 2026-12-15: split from the compound record lk-aec4f73e-f35d-4156-94b4-cc11f86743fa, which two blind Opus initial reviews (run-lr5-opus-w6-4a7d-a and -b, package lp-4a7da34aa2de597f181fbe70) found to join separately amendable rules; this record states the rubric 17 cover duty for directly buried tanks. Quotations re-checked against the archived text. The original keeps its text and history.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows arts. 5.17.4.2.4, 5.17.4.2.5, 5.17.4.2.11 and 5.17.4.2.12 in their versions from 1 January 2025 and arts. 5.17.4.1.1 and 5.17.4.1.2 in their versions from 1 June 2015 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record.","Relevant to groundworks and paving around a classified buried tank; the text does not say who designs the protective floor or what 'sufficient strength' means. Which regime applies to a given depot tank (rubric 6.4 or rubric 17) depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified. The environmental permit may set other or additional conditions.","The classification rows of rubric 17 (17.3 for stores of dangerous liquids) and their exclusions were not re-read for this record.","For private heating-fuel tanks outside classified installations, VLAREM II art. 6.5.3.1 § 3 (version from 1 January 2025) sets a separate rule: the top of the tank lies at least 0.50 m below ground level and loads above it are to be avoided or carried by a sufficiently strong cover; not stated here.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-aec4f73e-f35d-4156-94b4-cc11f86743fa","evidenceIds":["e3"],"note":"Atomic successor: art. 5.17.4.2.4 § 5, first subparagraph (50 cm cover, rubric 17)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e3","e7","e10","e11","e12","e13","e14","e15","e16","e17"],"note":"The cover rule of art. 5.17.4.2.4 § 5 applies in the quoted wording from 1 June 2015, the date on which the decree of 16 May 2014 (art. 271) replaced section 5.17.4. The versions of arts. 5.17.4.2.4, 5.17.4.2.11 and 5.17.4.2.12 from 1 January 2025 did not change this sentence or the quoted exemptions; § 1, quoted only for the scope, was reworded on that date. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3). Art. 5.17.4.2.12 has its own rules for tanks first classified from 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5b00df0b-e1df-42b4-9533-bcb303b5afa2

- inputSha256: `f849a816a3383b778e8257c1165945bd9482c75e706da8b001aceeeeb33403d0`
- dependencyDigests: `{"lk-635c6e28-07d0-43d3-9f7b-3dfae4cc4712": "aa1b44360d83e2c51e40df892f655cf77197502a460034c18cdf0f7d257e7942", "lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7": "6bc568f09f6132ca304fc2625dbfb35ff917df729a186e8e2114948dd3283f58"}`
- passages: flemish-vlarem-ii-1995/p-dc719c6bfb40c75903eb283e (cited), flemish-vlarem-ii-1995/p-9736552cc34ff0af1e12946b (cited), flemish-vlarem-ii-1995/p-3321800c21df08a9860a0152 (cited), flemish-vlarem-ii-1995/p-45df23815e2ad8b4fc5a0050 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995/p-3907a264618b643191ed40f2 (context), flemish-vlarem-ii-1995/p-329b06dbff83aec5966ce0bf (cited), flemish-vlarem-ii-1995/p-66cdd80be9a58f8f4dc226cf (context), flemish-vlarem-ii-1995/p-8e012a4dc4b62d959ec8faaf (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-8b486a81b4353f45c7112551 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-5ed3eab1f78a6f9d3d9c4be5 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-14f6635e243a1d8f5d7f38ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5b00df0b-e1df-42b4-9533-bcb303b5afa2","kind":"obligation","title":"VLAREM II art. 5.12.0.2 § 2, second sentence, 2° (installations of rubric 12; version from 12 December 2022): a PCB or PCT transformer that may still be used is checked regularly for leaks, any leak is sealed immediately and the supervising officer (toezichthouder) is informed of every leak found and of the measures taken","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"ART. 5.12.0.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"Transformatoren en shuntreactoren"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3321800c21df08a9860a0152","versionStart":"2022-12-12","quote":"§ 1. Onverminderd de bepalingen van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, worden met betrekking tot de transformatoren en shuntreactoren de volgende voorschriften nageleefd:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc719c6bfb40c75903eb283e","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 12 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2.\n1° | ...\n2° | meer dan 1000 kVA | 2 | T"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"§2. De verbodsbepaling, vermeld in §1, 1°, is alleen niet van toepassing op pcb's of pct's bevattende transformatoren die conform artikel 5.2.8.5, §2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, verder mogen worden gebruikt."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"Met behoud van de toepassing van de voorschriften vermeld in paragraaf 1, worden met betrekking tot deze pcb's of pct's bevattende transformatoren bijkomend de volgende voorwaarden nageleefd:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"2° de transformatoren worden regelmatig op lekken gecontroleerd; eventuele lekken worden onmiddellijk gedicht; de toezichthouder wordt in kennis gesteld van elk vastgesteld lek en van de getroffen maatregelen;"},{"id":"e10","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-5ed3eab1f78a6f9d3d9c4be5","versionStart":"2019-10-01","quote":"Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."}],"actor":{"text":"The operator of an installation of rubric 12 of the classification list that uses a transformer containing PCBs or PCTs which the § 2 exception keeps in use.","evidenceIds":["e2","e4","e8"]},"action":{"text":"Has the transformer checked regularly for leaks, seals any leak immediately and informs the supervising officer (toezichthouder) of every leak found and of the measures taken.","evidenceIds":["e9"]},"conditions":[{"text":"Chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1); rubric 12.2 covers the use of transformers with an individual nominal power of more than 1000 kVA (class 2).","evidenceIds":["e4","e6"]},{"text":"Applies without prejudice to the royal decree of 9 July 1986 on substances and preparations containing PCBs and PCTs (not read).","evidenceIds":["e3"]},{"text":"Applies only to transformers containing PCBs or PCTs that the exception of § 2, first sentence, keeps in use: those that may still be used under VLAREMA art. 5.2.8.5 § 2 (stated in lk-635c6e28-07d0-43d3-9f7b-3dfae4cc4712, including that the 31 December 2025 removal date of that paragraph has passed). For them the rules of § 1 continue to apply and the § 2 conditions apply in addition.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Mobile transformers set up on a building site for the actual building, demolition or road works are not classified in rubric 12.2 of the classification list, so this chapter does not reach them through rubric 12.2.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.12.0.2 in its version from 12 December 2022; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1). The classification list is annex 1 of VLAREM II; its archived rubric 12.2 (version from 3 November 2026, quoted from the VLAREM II consolidation) classifies the use of transformers with an individual nominal power of more than 1000 kVA in class 2 (12.2, 2°); 12.2, 1° is shown as \"...\" (no entry) and mobile transformers on a building site for actual building, demolition or road works are not classified in rubric 12.2 (also stated in lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7). Rubric 12 also covers electricity production (12.1) and other installations; whether a transformer forming part of such an installation falls under chapter 5.12 was not established. Transformers of 100 kVA to 1000 kVA, and mobile site transformers of 100 kVA or more, fall under Part 6, chapter 6.13 (art. 6.13.1.1, 1° and 2°), which has its own PCB rules in art. 6.13.2.2 (lk-61918ca0-8c5b-40d3-840a-f1462164a8a3); whether a given transformer is classified was not checked.","Existing installations: apart from the rules inside art. 5.12.0.2 itself (the bund at the first renewal, modification, replacement or relocation of an existing transformer, and § 2, 5° for existing PCB transformers), no transitional article for chapter 5.12 was found in the archived text; arts. 3.2.3.1 to 3.2.3.4 concern existing storage of dangerous products and do not name chapter 5.12. A search is not proof; other transitional rules and running permit conditions stay unknown.","Not archived or read: the royal decree of 9 July 1986 on substances and preparations containing PCBs and PCTs, which applies alongside (art. 5.12.0.2 § 1, opening words). \"Toezichthouder\" is rendered as the supervising officer; who that is for a given installation was not checked.","Grouping: the check, the sealing and the notification of § 2, 2° are kept together because they bind the same actor and form one sequence on the same trigger (a leak in a remaining PCB or PCT transformer): the sealing and the notification follow from a leak found. The article sets no interval for \"regularly\" and no form or time limit for the notification; these stay unknown.","For Flie: relevant only to a company that operates a classified transformer at its own premises; Flie can at most show this rule as advice and must not judge compliance or block a worker. The PCB content of a given transformer is a fact Flie cannot establish.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w6-r2c-fix): atomic successor of lk-2c7c762d-bb23-4f66-bad4-284f64ad022f, split because the blind final review run-lr5-opus-w6-r2b-fin-a raised for the parallel record lk-61918ca0-8c5b-40d3-840a-f1462164a8a3 (art. 6.13.2.2) a MAJOR ATOMICITY finding (the five § 2, 1° to 5° obligations bundled with the ban), which the orchestrator applied to this record of the same structure. This successor holds § 2, second sentence, 2° (leak checks, sealing and notification) only. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification in the list, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c7c762d-bb23-4f66-bad4-284f64ad022f","evidenceIds":["e8","e9"],"note":"Atomic successor for § 2, second sentence, 2° (leak checks, sealing and notification)."},{"type":"DEPENDS_ON","target":"lk-635c6e28-07d0-43d3-9f7b-3dfae4cc4712","evidenceIds":["e7","e8"],"note":"The § 2 conditions apply only to the PCB or PCT transformers that the § 2 exception to the ban keeps in use; the ban and its exception are stated in the target."},{"type":"DEPENDS_ON","target":"lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7","evidenceIds":["e4","e5"],"note":"The chapter applies only to installations classified in rubric 12; the rubric 12.2 site exclusion is stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e1","e9","e5","e10"],"note":"Art. 5.12.0.2 applies in the quoted version from 12 December 2022. Annex 1 (classification list), rubric 12.2, is quoted in the version from 3 November 2026; it only helps to describe the scope. Its exclusion of mobile site transformers already stood in the text of 1 October 2019 (decree of 3 May 2019). When the rest of the quoted rubric got its present wording was not checked. An earlier version of the article may have applied before 12 December 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-60951888-07be-4075-89e3-4a1e87cb93d1

- inputSha256: `a6fa7517c5648375c01515f9ebde2fbf55a550d2ce2a5eb0b8b84e3b01fab71f`
- dependencyDigests: `{"lk-2f6c7146-471c-40f7-97d3-829e1a202221": "0ee8812502d371cedeff466303b49ab4f488c20ec250b42fc248fe85cd120a81"}`
- passages: flemish-vlarem-ii-1995/p-bb7fd8af0417ac58b3a1bc5a (context), flemish-vlarem-ii-1995/p-3f644a2b520c8a7bb52c4c12 (cited), flemish-vlarem-ii-1995/p-a98b71a80a05bbbdf036b7f4 (context), flemish-vlarem-ii-1995/p-a1642a97111fc44b1195a540 (cited), flemish-vlarem-ii-1995/p-cae31b858a531cfc312ddef3 (cited), flemish-vlarem-ii-1995/p-a977df353f32fb392cca35ec (context), flemish-vlarem-ii-1995/p-382c93e630ff33f217c011c0 (cited), flemish-vlarem-ii-1995/p-858ab27ae51e32ebd65304e8 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-e2042a097737732c06c73415 (cited), flemish-vlarem-ii-1995/p-09e0b96e0388221e54efb36e (context), flemish-vlarem-ii-1995/p-ee8aba5c441d8fc671e6bfe0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-41d58a8b789f870c35028ca0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-950c195b0d9237e9a5be8319 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-0bbc5a54af37fc82c64a4410 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-60951888-07be-4075-89e3-4a1e87cb93d1","kind":"prohibition","title":"VLAREM II art. 5.17.2.2 § 4 (from 1 June 2015), aerosol stores of rubric 17.1.1: aerosols that can give rise to dangerous reactions when leaking may not be stored together, unless an alternative prevents the leaking products that can react dangerously from coming into contact","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f644a2b520c8a7bb52c4c12","versionStart":"2015-06-01","quote":"§4. Aerosolen, die bij lekken aanleiding kunnen geven tot gevaarlijke reacties, mogen niet samen opgeslagen worden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f644a2b520c8a7bb52c4c12","versionStart":"2015-06-01","quote":"Alternatieven die vermijden dat de lekkende producten, die gevaarlijk met elkaar kunnen reageren, met elkaar in contact kunnen komen, zijn eveneens toegelaten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cae31b858a531cfc312ddef3","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op inrichtingen ingedeeld in rubriek 17.1.1 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-382c93e630ff33f217c011c0","versionStart":"2015-06-01","quote":"ART. 5.17.2.2. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2042a097737732c06c73415","versionStart":"2015-06-01","quote":"Voor inrichtingen, waarvoor de opslag van aerosolen op 1 juni 2015 vergund was, gelden artikel 5.17.2.3, §3, en 5.17.2.4 vanaf 1 juni 2018."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-382c93e630ff33f217c011c0","versionStart":"2015-06-01","quote":"ART. 5.17.2.2. (vanaf 2015-06-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a1642a97111fc44b1195a540","versionStart":"2015-06-01","quote":"ART. 5.17.2.1. (vanaf 2015-06-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2042a097737732c06c73415","versionStart":"2015-06-01","quote":"ART. 5.17.2.5. (vanaf 2015-06-01)"},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-950c195b0d9237e9a5be8319","quote":"Vanaf 1 juni 2015 worden in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, de volgende wijzigingen aangebracht:"}],"actor":{"text":"The operator of an aerosol store classified in rubric 17.1.1 (the paragraph is impersonal or passive; the operator is the addressee by context).","evidenceIds":["e3"]},"action":{"text":"Do not store together aerosols that can give rise to dangerous reactions if they leak.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: section 5.17.2 applies to installations classified in rubric 17.1.1 (stores of aerosols bearing at least one hazard pictogram, combined net content from 300 l; see lk-2f6c7146-471c-40f7-97d3-829e1a202221).","evidenceIds":["e3"]}],"exceptions":[{"text":"Alternatives that prevent leaking products that can react dangerously with each other from coming into contact are also allowed.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 5.17.2.2 in the version from 1 June 2015.","evidenceIds":["e4"]},{"text":"Existing storage: under art. 3.2.3.3 (version from 5 September 2016), where current permit conditions were less strict on adaptation to the CLP Regulation, existing storage of dangerous products had to meet the stricter rules from 1 June 2016 (art. 5.17.2.2 is not among the provisions deferred to 1 June 2018). Art. 5.17.2.5 defers only art. 5.17.2.3 § 3 and art. 5.17.2.4 for stores permitted on 1 June 2015. All these dates have passed.","evidenceIds":["e5","e6"]}],"limitations":["Force: the Codex Vlaanderen consolidation on 9 December 2026 shows art. 5.17.2.1, 5.17.2.2 and 5.17.2.5 (from 1 June 2015), art. 5.17.2.4 (from 23 February 2017) and annex 5.17.1 (from 1 June 2015) as current, with no later or future version; the Official Gazette decrees behind these versions are not archived. None of the saved amending decrees of 12 September 2025 and 1 October 2026 amends these articles. Annex 1 (rubric 17.1.1) is quoted in the version from 3 November 2026 (version ID 1553166), where the industrial-emissions decree only added code M2 to the class 1 row and removed the annual-report column.","Which aerosols react dangerously with each other is not listed; it follows from the products' safety information, which Flie does not hold.","For Flie: at most an advisory note on a depot's material store; no worker-screen rule.","LR5 improvement 2026-12-15: split from the compound record lk-252b781d-e992-47f0-a5d8-201f9ad1a263 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of section 5.17.2 (arts. 5.17.2.1, 5.17.2.2, 5.17.2.4 and 5.17.2.5 and rubric 17.1.1); this record states only the segregation rule with its alternative (§ 4).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-252b781d-e992-47f0-a5d8-201f9ad1a263","evidenceIds":["e1","e2"],"note":"Segregation part of the compound record. e1, e2, e3, e4, e6 repeat the original's e10, e11, e2, e5, e13."},{"type":"DEPENDS_ON","target":"lk-2f6c7146-471c-40f7-97d3-829e1a202221","evidenceIds":["e3"],"note":"The rule binds only stores classified in rubric 17.1.1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e8","e9","e10","e5","e7","e11"],"note":"Arts. 5.17.2.1, 5.17.2.2 and 5.17.2.5 apply in the quoted wording from 1 June 2015, the date on which the decree of 16 May 2014 (art. 260) replaced section 5.17.2. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3). That article is quoted in its version from 5 September 2016, which does not set the start of this rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-631cb25c-08b5-47ba-bf54-a2b19a0963be

- inputSha256: `9b229fbf31ebba0a01e2e90e2cf5e7a064c9b77bd5001213e7d0ccd17d5afb2a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c328e6a1f206d6273ca93e3a (context), flemish-vlarem-ii-1995/p-6d66d3ed0eafc753af596811 (cited), flemish-vlarem-ii-1995/p-6873e88d0acf7e100b44219f (context), flemish-vlarem-ii-1995/p-d9ca4d9dfdc7bdd575149e35 (context), flemish-vlarem-ii-1995/p-18c96ad3ed01c7a7c7d2d13e (cited), flemish-vlarem-ii-1995/p-5288fc32d6655ed378e24459 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-9ef11a901385f0cb4ddd4aab (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-59a9677ba97274751a86571d (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-63f1b29a0f46c0aace1f0f27 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-631cb25c-08b5-47ba-bf54-a2b19a0963be","kind":"prohibition","title":"VLAREM II art. 5.16.8.7, first sentence (compressed natural gas and biomethane refuelling installations of subrubrics 16.9.d and 16.9.e, including non-public ones unless the permit says otherwise): only receptacles that under the applicable law serve as the fuel tank of the engine of natural-gas or biomethane motor vehicles may be filled at the installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d66d3ed0eafc753af596811","versionStart":"2017-02-23","quote":"Deze afdeling is van toepassing op inrichtingen, ingedeeld in rubrieken 16.9.d en 16.9.e van de indelingslijst voor de verdeling van samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd samengeperst biogas.\nTenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt deze afdeling ook voor de aardgasafleverinstallaties die niet voor publiek toegankelijk zijn."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-18c96ad3ed01c7a7c7d2d13e","versionStart":"2019-10-01","quote":"Uitsluitend recipiënten die conform de vigerende wetgeving dienstig zijn als brandstoftank voor de aandrijfmotor van motorvoertuigen op aardgas of tot aardgaskwaliteit opgewaardeerd biogas, mogen worden gevuld in de aardgasafleverinstallatie."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-18c96ad3ed01c7a7c7d2d13e","versionStart":"2019-10-01","quote":"ART. 5.16.8.7. (vanaf 2019-10-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d66d3ed0eafc753af596811","versionStart":"2017-02-23","quote":"ART. 5.16.8.1. (vanaf 2017-02-23)"},{"id":"e5","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-59a9677ba97274751a86571d","versionStart":"2019-10-01","quote":"In artikel 5.16.8.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht:\n1° in het tweede lid wordt het woord \"voertuigen\" vervangen door het woord \"motorvoertuigen\";\n2° in het derde lid wordt het woord \"voertuig\" vervangen door het woord \"motorvoertuig\"."}],"actor":{"text":"The operator (exploitant) of a compressed natural gas or upgraded biogas refuelling installation of subrubric 16.9.d or 16.9.e.","evidenceIds":["e1"]},"action":{"text":"Ensure that only receptacles that legally serve as the fuel tank of the vehicle's engine are filled at the installation.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to installations of subrubrics 16.9.d and 16.9.e for the distribution of compressed natural gas or upgraded biogas; for installations not accessible to the public it applies unless the environmental permit states otherwise (that carve-out concerns only non-public installations).","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data, SHA-256 1acee144…) as plain text; art. 5.16.8.7 is shown '(vanaf 2019-10-01)' and unchanged in the 13 December 2026 copy; art. 5.16.8.1 (scope) '(vanaf 2017-02-23)'. Force on the date of use, later amendments and the authentic Belgian Official Gazette text were not verified. The content of subrubrics 16.9.d and 16.9.e (capacity thresholds) was not checked.","The sentence is in the passive voice and names no actor; the operator is read as the addressee of the section, while the person filling also performs the act. Which receptacles qualify under 'de vigerende wetgeving' (vehicle type-approval rules) was not researched.","LR5 improvement 2026-12-15: split from the compound record lk-07f39584-1aa3-4a6a-bc8c-d08fb0703fd5, which a blind Opus initial review (run-lr5-opus-w5-7e13-b, package lp-7e13db10fde87a2acec790ab) found bundled four independently amendable duties of art. 5.16.8.7; this record states the filling restriction. The permit carve-out of art. 5.16.8.1 is stated once, as a scope condition. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-07f39584-1aa3-4a6a-bc8c-d08fb0703fd5","evidenceIds":["e1"],"note":"Atomic successor: art. 5.16.8.7, first sentence (only vehicle fuel tanks may be filled)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Art. 5.16.8.1 (scope) applies in the quoted version from 23 February 2017. The first sentence of art. 5.16.8.7 had its present wording by then: the article was last amended before 1 October 2019 by the decree of 16 May 2014, and its version from 1 October 2019 only changed the second and third paragraphs (decree of 3 May 2019, art. 132). An earlier version may have applied before 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6920ef08-db52-4e52-8b30-ff63560f004e

- inputSha256: `97272a1703a4d0e5bedb64a0bca47564f913a174119607ac0ebfacd835ae4f58`
- dependencyDigests: `{"lk-d6c12e1c-9674-46c8-829e-599379e9cec3": "f48f53d8d3b47d24103396af5242237bcad1add762d507c0fca40cfbf6e30830"}`
- passages: flemish-vlarem-ii-1995/p-ac30620cb234643a5700ce14 (context), flemish-vlarem-ii-1995/p-7b395f0fd83c866e1c5777d0 (cited), flemish-vlarem-ii-1995/p-b70820741ca5e660a7fa0f68 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d962927103e28698ba772ae8 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c9e0fb7c6da089eb59498de1 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-a2813122220ef653add589ed (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-450bcef7eaa7ec2123293f4e (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d7e58c62cdddecebd16b2acf (context), flemish-vlarem-ii-1995/p-f4cc19b34e925b0d99dc690f (context), flemish-vlarem-ii-1995/p-9779e79e83c4c2b503636ee1 (cited), flemish-vlarem-ii-1995/p-eb67bfe8b0386b47b4a2c57d (context), flemish-environment-technical-update-decree-2011-12-23/p-7b620b88577c79a5845b48a7 (context), flemish-environment-technical-update-decree-2011-12-23/p-09fdad6b2efdec3187c217c4 (cited), flemish-environment-technical-update-decree-2011-12-23/p-573b1b020d5ce8dd72fff94d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6920ef08-db52-4e52-8b30-ff63560f004e","kind":"obligation","title":"VLAREM II art. 5.2.1.8 § 3, second and third sentences (version from 23 February 2017), waste-processing installations of rubric 2 within section 5.2.1: the register and the results or reports of the measurements and analyses required by the permit are kept available for the inspector and OVAM for the whole operating period, and the registers are handed to OVAM when operation ends; not for site installations of rubric 2.2.2 h) (art. 5.2.1.1 § 6)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7b395f0fd83c866e1c5777d0","versionStart":"2017-02-23","quote":"Het register en de resultaten en/of verslagen van de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit voorgeschreven metingen en analyses worden ter beschikking gehouden van de toezichthouder en van de Openbare Vlaamse Afvalstoffenmaatschappij en dat gedurende de volledige periode van de uitbating."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7b395f0fd83c866e1c5777d0","versionStart":"2017-02-23","quote":"Bij het beëindigen van de uitbating worden de registers bezorgd aan de Openbare Vlaamse Afvalstoffenmaatschappij."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-c9e0fb7c6da089eb59498de1","versionId":"1553161","versionStart":"2026-11-03","quote":"afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd;"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9779e79e83c4c2b503636ee1","versionStart":"2017-02-23","quote":"ART. 5.2.1.8. (vanaf 2017-02-23)"},{"id":"e10","sourceId":"flemish-environment-technical-update-decree-2011-12-23","passageId":"p-09fdad6b2efdec3187c217c4","versionStart":"2012-03-31","quote":"h) afvalstoffen afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50 % van de stoffen na behandeling nuttig worden aangewend op de plaats van ontstaan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1 000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf"}],"actor":{"text":"The operator of an installation classified under rubric 2 to which section 5.2.1 applies (the sentences are passive; the operator is the addressee by context).","evidenceIds":["e1","e3"]},"action":{"text":"Keep the register and the results or reports of the measurements and analyses required by the environmental permit available for the inspector and OVAM, and hand the registers to OVAM when operation ends.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: chapter 5.2 of VLAREM II applies to installations in rubric 2 of the classification list (art. 5.2.1.1 § 1); the chapter applies without prejudice to the Materials Decree of 23 December 2011 and its implementing decrees (art. 5.2.1.1 § 2, not quoted).","evidenceIds":["e3"]},{"text":"Measurement results concern only measurements and analyses that the environmental permit prescribes.","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 5.2.1.1 § 6: section 5.2.1, which contains art. 5.2.1.8, does not apply to installations in rubrics 2.2.2 h), 2.3.2 f) and 2.3.3 b). Rubric 2.2.2 h) (class 3) is the storage and mechanical treatment of waste from one specific construction and demolition site or road works, where at least 50% of the material is usefully applied at its place of origin after treatment, the installation operates for no longer than one year and stands within 1,000 m of the road works or on the plot itself or an adjacent plot of the construction and demolition site; rubrics 2.3.2 f) and 2.3.3 b) concern residual liquids from filling and cleaning plant-protection spraying equipment.","evidenceIds":["e4","e5"]},{"text":"Rubric 2 title exceptions (classification list, version from 3 November 2026): the following are part of the collection and transport chain and, unless the annex provides otherwise, are not waste-processing installations: (1) dismantling, cleaving, cutting, pressing or sawing waste at the place of production before any collection, for organised regular removal; (2) temporary storage and sorting of waste at its place of production for organised regular removal, the operating seat or head office counting as the place of production for a producer that works at external locations; (3) temporary storage and sorting at one operating seat of business waste from several operating seats of the same natural or legal person, for organised regular removal, but not for waste managed or produced by waste processors, collectors, dealers or brokers (see lk-d6c12e1c-9674-46c8-829e-599379e9cec3).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Kept for the whole operating period.","evidenceIds":["e1"]},{"text":"Registers handed to OVAM when operation ends; no further deadline is set.","evidenceIds":["e2"]}],"limitations":["Force: the Codex Vlaanderen consolidation compared on 9 December 2026 shows art. 5.2.1.8 in the version from 23 February 2017 and art. 5.2.1.1 in the version from 4 October 2014 as current, with no later or future version. The VLAREM II amending decrees of 12 September 2025 (chemical waste gas), 1 October 2026 (industrial emissions) and 1 October 2026 (air quality), read in full in December 2026, do not amend either article. The 2017 wording of art. 5.2.1.8 comes from art. 251 of the archived Flemish government decree of 27 November 2015 implementing the environmental permit decree (p-2c3f3e424f6d43da933a0a36); the decree behind the 2014 version of art. 5.2.1.1 is not archived.","The content of 'the register' is not defined in this article; it is not stated here and stays unknown.","Existing installations: no transitional provision for art. 5.2.1.8 was identified in section 5.2.1 (art. 5.2.1.1 and art. 5.2.1.9 were read; arts. 5.2.1.2 to 5.2.1.7 were not re-read for this split) or in the archived amending decrees; whether one exists elsewhere is unknown.","For a construction company: an on-site crusher meeting all conditions of rubric 2.2.2 h) is class 3 and outside section 5.2.1, so this article does not bind it; a contractor's yard that only stores and sorts its own waste for organised regular removal is not a rubric 2 installation under the title exceptions; a yard crushing or screening inert waste from other sites is classified under rubric 2.2.2 a) (up to 1,000 m3 class 2, more than 1,000 m3 class 1) and is bound by it. Whether a particular installation meets the conditions is a question of fact for the company and its permit.","For Flie: the register remains the company's own; Flie must not hand anything to OVAM.","LR5 improvement 2026-12-15: split from the compound record lk-120df18c-37da-4568-8a69-ca33f7962ca9 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independent rules of art. 5.2.1.8 §§ 1 to 3; this record states only the register and measurement-result retention and the hand-over of the registers to OVAM at the end of operation (§ 3, second and third sentences). The art. 5.2.1.1 § 6 exclusion of rubric 2.2.2 h) site installations and rubric 2 title exceptions 1 and 3 were added from the binding text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-120df18c-37da-4568-8a69-ca33f7962ca9","evidenceIds":["e1","e2"],"note":"Register part of the compound record. e1, e2, e3, e7 repeat the original's e6, e7, e8, e10."},{"type":"DEPENDS_ON","target":"lk-d6c12e1c-9674-46c8-829e-599379e9cec3","evidenceIds":["e7"],"note":"Whether a store of a company's own waste is a rubric 2 installation at all depends on the rubric 2 title exceptions stated there."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e9","e10"],"note":"Art. 5.2.1.8 applies in the quoted version from 23 February 2017. Annex 1, rubric 2, is quoted in the version from 3 November 2026; it only helps to describe the exceptions. Rubric 2.2.2 h) has existed with the same scope since 31 March 2012 (decree of 23 December 2011, art. 21). When the quoted exceptions in the heading of rubric 2 got their present wording was not checked. An earlier version of the article may have applied before 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a

- inputSha256: `dcb56c5e1e83751b652d988e982f39e1456a47abda46b5f37c0d7de34ae43d65`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8ebfced2e761c6e9bc7b8a58 (context), flemish-vlarem-ii-1995/p-e8448aba6c102db380061212 (cited), flemish-vlarem-ii-1995/p-6944328d13c8ad2c885655ad (context), flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (context), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (cited), flemish-vlarem-ii-1995/p-45297ed4abecc1046b30513c (context), flemish-vlarem-ii-1995/p-8b7ae6217e86f24e31c9bb9a (context), flemish-vlarem-ii-1995/p-22a96af34aa7779253a26a02 (cited), flemish-vlarem-ii-1995/p-43a2c3799b69fe5f7930a825 (context), flemish-vlarem-ii-1995/p-9394f3dcd2d465bc22b58fdc (cited), flemish-vlarem-ii-1995/p-4ce6a96f227813279c4c5d42 (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-4ef0d29e748837a39c610a2c (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-508f6b4595fb33da7d04b83c (cited), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-110d90c4f0db2bec88998a8d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a","kind":"obligation","title":"VLAREM II art. 4.5.4.1 § 4 (existing class 1 or 2 installations, version from 23 February 2017): without prejudice to §§ 1 to 3, the specific indoor noise of existing class 1 or 2 installations that share a wall and/or floor with inhabited rooms is limited so that the guide values of annex 2.2.2 are approached as closely as possible, taking account of art. 4.5.1.1 and using the best available techniques; it is measured in the inhabited rooms with windows and doors closed; unless the permit says otherwise, it had to comply by 1 August 1997; not during the actual construction, demolition or road works (art. 4.5.1.1, § 2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8448aba6c102db380061212","versionStart":"2017-02-23","quote":"§ 4. Onverminderd de bepalingen van § 1, 2 en 3 wordt het specifieke geluid binnenshuis van bestaande inrichtingen van klasse 1 of 2 die een gemene muur en/of vloer hebben met bewoonde vertrekken zodanig beperkt dat de richtwaarden van bijlage 2.2.2 bij dit besluit zo goed mogelijk worden benaderd, rekening houdend met de bepalingen van artikel 4.5.1.1 en met gebruik van de beste beschikbare technieken."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8448aba6c102db380061212","versionStart":"2017-02-23","quote":"Het specifieke geluid van de inrichting wordt gemeten in de bewoonde vertrekken, waarvan vensters en deuren gesloten zijn."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8448aba6c102db380061212","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moet het specifieke geluid van de inrichting aan de bepalingen van deze paragraaf voldoen uiterlijk op 1 augustus 1997."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d9444f521eefa692a5278f7","versionStart":"2022-11-26","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22a96af34aa7779253a26a02","versionStart":"2022-11-26","quote":"ART. 4.5.1.1. (vanaf 2022-11-26)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9394f3dcd2d465bc22b58fdc","versionStart":"2017-02-23","quote":"ART. 4.5.4.1. (vanaf 2017-02-23)"},{"id":"e7","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-508f6b4595fb33da7d04b83c","versionStart":"2017-02-23","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3 en 4.5.4 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."}],"actor":{"text":"The provision is passive ('wordt ... beperkt') and names no actor; the operator of the existing class 1 or 2 installation is the evident addressee, inferred.","evidenceIds":["e1"]},"action":{"text":"Limits the specific indoor noise of the installation so that the annex 2.2.2 guide values are approached as closely as possible, using the best available techniques.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to existing class 1 or 2 installations that share a wall and/or floor with inhabited rooms.","evidenceIds":["e1"]},{"text":"The specific noise of the installation is measured in the inhabited rooms, with windows and doors closed.","evidenceIds":["e2"]}],"exceptions":[{"text":"Art. 4.5.1.1, § 2 (version from 26 November 2022): sections 4.5.2 to 4.5.5 apply unless this decree makes other provisions for certain categories of installations, and not during the actual construction, demolition or road works ('uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken').","evidenceIds":["e4"]},{"text":"The environmental permit may set another compliance date.","evidenceIds":["e3"]}],"timing":[{"text":"Compliance by 1 August 1997 at the latest, unless the permit says otherwise.","evidenceIds":["e3"]}],"limitations":["Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text (flemish-vlarem-ii-1995); the passages carry no version ID. The archived copy lists art. 4.5.4.1 in its version from 23 February 2017 and art. 4.5.1.1 in its version from 26 November 2022, each the only version in that copy. The amending decrees behind these wordings were not read for this record; the wording rests on Codex.","Force check: the later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists the same single versions of art. 4.5.4.1 (from 23 February 2017) and art. 4.5.1.1 (from 26 November 2022), word for word identical; the Official Gazette texts were not read.","Scope: existing classified installations of class 1 or 2 only (section 4.5.4). Whether a company's yard, workshop or crushing installation is class 1 or 2 depends on the classification list (annex 1) and its permit; which works count as 'eigenlijke bouw-, sloop- of wegenwerken' is not concluded.","Annex 2.2.2 (indoor guide values) and art. 4.5.1.1, § 1 were not re-read for this record; the guide values are not stated here.","The remediation-plan procedure of §§ 1 to 3 is a separate record, lk-eeb5571d-c9fe-4113-a95e-64b13acde096.","For Flie: Flie may at most hold the permit, any acoustic study and a remediation-plan deadline as documents and dates the office enters; it must not assess noise compliance.","LR5 improvement 2026-12-23: split from the compound record lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d) found joined the remediation-plan procedure of §§ 1 to 3 with the independent indoor-noise duty of § 4; this record states § 4 (indoor noise), with the scope exclusion of art. 4.5.1.1, § 2 for the actual construction, demolition or road works. Quotations re-read in the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d","evidenceIds":["e1"],"note":"Atomic successor: art. 4.5.4.1 § 4, indoor noise of existing class 1 or 2 installations sharing a wall or floor with inhabited rooms."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e6","e1","e5","e7"],"note":"Art. 4.5.4.1 § 4 applies in the quoted version from 23 February 2017. Art. 4.5.1.1 § 2 contained the exception for construction, demolition and road works from the same date (decree of 10 February 2017, art. 20). It is quoted here in its version from 26 November 2022, which also names section 4.5.5. An earlier version may have applied before 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae

- inputSha256: `f20876e3de62942343af7a22adf79748b46882bf47b9cce287ddf2962cafc51a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (cited), flemish-vlarem-ii-1995/p-f5dddf9c7177d7947f7f4e93 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (context), flemish-vlarem-ii-1995/p-f9c10cae8657cc8bda992cb0 (cited), flemish-vlarem-ii-1995/p-2631623fb3c5a7b09c7133a0 (cited), flemish-vlarem-ii-1995/p-85fb285e0fb4d786b5312277 (cited), flemish-vlarem-ii-1995/p-33beaf826a54583fdf10ff9f (context), flemish-vlarem-ii-1995/p-950dbf47c240ce4bd0e433d0 (cited), flemish-vlarem-ii-1995/p-6e03e56d50c8a497c5ab9568 (cited), flemish-vlarem-ii-1995/p-b5d8db85054efe8ad7c1ca11 (context), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-691f6a9b1154ac250f77b9fa (context), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-e3e01938b5fe3a1c359a0a06 (cited), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-10fad79515353d4647bd3442 (cited), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-ed5043d2ae17b4de0d109a53 (context), flemish-vlarem-ii-1995/p-573066ce750d2ea496e6145b (context), flemish-vlarem-ii-1995/p-8a613ed7a2e04360c2a3b4c6 (cited), flemish-vlarem-ii-1995/p-7c85f0e9aabdb92f84780e21 (context), flemish-vlarem-ii-1995/p-60ef837594079c0fe21bc77b (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-61d820967dd0edbe4959f799 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-a47ca30f97fa288a2a5867a6 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-f219cb895a697ce6b8ba942a (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-413d303d90b835340bfb52eb (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ed79383e643e0786525a6705 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-6b76a5a2028bb28b3cbfcbab (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-a59478ae5af85e992e4151c5 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae","kind":"obligation","title":"VLAREM II art. 5.17.3.2.4 with art. 5.17.3.2.2 and table B of annex 5.17.1 (versions from 1 June 2015), stores of dangerous gases in portable containers (rubric 17.1.2.1): between a storage zone of one gas group and the zones of other groups and the elements listed in annex 5.17.1, the minimum separation distance of table B applies, depending on capacity (bands up to 1,000 l, over 1,000 l up to 5,000 l, over 5,000 l), the largest applicable distance being decisive; the distances may be reduced by a safety screen (masonry at least 18 cm, concrete at least 10 cm or equivalent fire resistance; a tight non-combustible screen suffices for open-air stores up to 10,000 l; at least 2 m high and 0.5 m above the containers) if the distance measured horizontally around the screen still meets the minimum","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2631623fb3c5a7b09c7133a0","versionStart":"2015-06-01","quote":"§1. Tussen een stockeringszone voor gassen gerangschikt in een welbepaalde groep van de groepen, vermeld in artikel 5.17.3.1.1, §4, enerzijds en de stockeringszones voor gassen gerangschikt in andere dan de groepen, vermeld in artikel 5.17.3.1.1, §4, alsmede de elementen, vermeld in bijlage 5.17.1, anderzijds, bestaat een minimale scheidingsafstand, uitgedrukt in m, zoals in bijlage 5.17.1 aangegeven."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2631623fb3c5a7b09c7133a0","versionStart":"2015-06-01","quote":"De te hanteren scheidingsafstand tussen twee elementen is de grootste van de afstanden vermeld in de tabel van bijlage 5.17.1."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-85fb285e0fb4d786b5312277","versionStart":"2015-06-01","quote":"§2. De scheidingsafstanden, vermeld in pargaraaf 1, mogen verminderd worden door de constructie van een veiligheidsscherm,"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-950dbf47c240ce4bd0e433d0","versionStart":"2015-06-01","quote":"§1. Het veiligheidsscherm is ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficiënt heeft. Voor de opslagplaatsen in open lucht tot en met een waterinhoud van 10.000 l volstaat een dicht en onbrandbaar scherm."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6e03e56d50c8a497c5ab9568","versionStart":"2015-06-01","quote":"§2. Het scherm heeft een hoogte van minimaal 2 m en overschrijdt de maximale hoogte van de opgeslagen recipiënten met minimaal 0,5 m."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-e3e01938b5fe3a1c359a0a06","versionId":"1255941","versionStart":"2015-06-01","quote":"B. Scheidingsafstanden voor opslagplaatsen voor gassen in verplaatsbare recipiënten\nAfstand | groep 1 | groep 2 | groep 3 | groep 4\ngroep 1 | - | 5 / 0 ** | 1) 2 / 5 * | 0\ngroep 1 | - | 5 / 0 ** | 2) 5 | 0\ngroep 1 | - | 5 / 0 ** | 3) 7,5 | 0"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-e3e01938b5fe3a1c359a0a06","versionId":"1255941","versionStart":"2015-06-01","quote":"limieten eigendom | 1) 3 | 7,5 | 2 | 2\nlimieten eigendom | 2) 5 | 7,5 | 2 | 2\nlimieten eigendom | 3) 7,5 | 7,5 | 2 | 2"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-10fad79515353d4647bd3442","versionId":"1255941","versionStart":"2015-06-01","quote":"lokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2\nlokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2\nlokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2\nopslag brandbare stoffen | 5 | 5/ 2 ** | 5 | 2\nopslag brandbare vloeistoffen bovengronds | 5 | 5/ 2** | 5 | 2"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-10fad79515353d4647bd3442","versionId":"1255941","versionStart":"2015-06-01","quote":"· de onder 1) vermelde minimumafstand geldt voor opslagcapaciteiten tot maximum 1.000 l;\n· de onder 2) vermelde minimumafstand geldt voor opslagcapaciteiten van meer dan 1.000 l tot en met 5.000 l;\n· de onder 3) vermelde minimumafstand geldt voor opslagcapaciteiten van meer dan 5.000 l."},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-10fad79515353d4647bd3442","versionId":"1255941","versionStart":"2015-06-01","quote":"* de afstand van 2 m geldt voor open opslagplaatsen en de afstand van 5 m geldt voor gesloten opslagplaatsen voor gassen\n** de eerste afstand geldt voor acuut toxische gassen van gevarencategorie 1; de tweede afstand geldt voor de overige gevarencategorieën van groep 2"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a613ed7a2e04360c2a3b4c6","versionStart":"2015-06-01","quote":"1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;\n2° Groep 2: gassen gekenmerkt door gevarenpictogram GHS06;\n3° Groep 3: gassen gekenmerkt door gevarenpictogram GHS03;\n4° Groep 4: de andere gassen, die niet vermeld zijn in groep 1 tot en met groep 3."},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3\n17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T\n17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9c10cae8657cc8bda992cb0","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.4. (vanaf 2015-06-01)"},{"id":"e17","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e18","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-a47ca30f97fa288a2a5867a6","quote":"14° rubriek 17 wordt vanaf 1 juni 2015 vervangen door wat volgt:"},{"id":"e19","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-a47ca30f97fa288a2a5867a6","quote":"17.1.2.1. | Opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van deze vermeld in rubriek 48., met een gezamenlijk waterinhoudsvermogen van:"},{"id":"e20","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-f219cb895a697ce6b8ba942a","quote":"| 1° 300 liter tot en met 1000 liter | 3\n| 2° meer dan 1000 liter tot en met 10.000 liter | 2 | T\n| 3° meer dan 10.000 liter | 1 | T | B"},{"id":"e21","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-6b76a5a2028bb28b3cbfcbab","versionStart":"2026-11-03","quote":"85° in rubriek 17.1.2.1, 3°, wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"}],"actor":{"text":"The operator of a store of dangerous gases in portable containers classified under rubric 17.1.2.1.","evidenceIds":["e1","e3"]},"action":{"text":"Keeps the minimum separation distances of table B of annex 5.17.1 between each storage zone and the zones of other gas groups and the listed elements, or reduces them with a safety screen that meets art. 5.17.3.2.2.","evidenceIds":["e3","e4","e8"]},"conditions":[{"text":"The store is classified under rubric 17.1.2.1 (dangerous gases in portable containers, excluding the stores of rubric 48).","evidenceIds":["e1","e2"]},{"text":"The distance to be applied between two elements is the largest of the distances in the annex table; the distances depend on the storage capacity.","evidenceIds":["e3","e4","e11"]},{"text":"A safety screen is of masonry at least 18 cm thick, concrete at least 10 cm thick or another material of equivalent fire resistance; for open-air stores up to 10,000 l water capacity a tight, non-combustible screen suffices; the screen is at least 2 m high and at least 0.5 m higher than the stored containers.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"The separation distances may be reduced by building a safety screen, provided the distance measured horizontally around the screen still equals or exceeds the minimum.","evidenceIds":["e5"]}],"quantities":[{"text":"Table B of annex 5.17.1 (groups: 1 GHS02, 2 GHS06, 3 GHS03, 4 other; capacity bands per group: 1) up to 1,000 l, 2) over 1,000 l up to 5,000 l, 3) over 5,000 l): group 1 to group 3 2 m (open store) or 5 m (closed store) in band 1, 5 m in band 2, 7.5 m in band 3; group 1 to group 2 5 m for acutely toxic gases of category 1, otherwise 0 m; group 4 0 m from group 1.","evidenceIds":["e8","e11","e12","e13"]},{"text":"Table B, property boundary: group 1 3 / 5 / 7.5 m by band, group 2 7.5 m, groups 3 and 4 2 m; rooms without an open-fire ban: group 1 3 / 5 / 7.5 m, group 2 7.5 m, group 3 5 m, group 4 2 m; combustible materials and above-ground flammable liquids: 5 m for groups 1 and 3, 5 or 2 m for group 2, 2 m for group 4.","evidenceIds":["e9","e10","e12"]},{"text":"Rubric 17.1.2.1 classes by combined water capacity: 300 l up to 1,000 l class 3, over 1,000 l up to 10,000 l class 2, over 10,000 l class 1; used containers count, containers connected to mobile appliances do not, and containers connected to fixed appliances do not count where the container or cylinder bank holds less than 300 l.","evidenceIds":["e14","e15"]}],"limitations":["LR5 improvement 2026-12-15: split from the compound record lk-8dbdc1a0-bb51-4252-8787-9b54b655f040, which two blind Opus initial reviews (run-lr5-opus-w6-4a7d-a and -b, package lp-4a7da34aa2de597f181fbe70) found to join separately amendable rules; this record states the art. 5.17.3.2.4 separation distances with the table B values and the art. 5.17.3.2.2 screen requirements. Quotations re-checked against the archived text. The original keeps its text and history.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows arts. 5.17.3.2.1 to 5.17.3.2.4 in their versions from 1 June 2015 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record. Annex 5.17.1 is cited from its own Codex article version (flemish-vlarem-ii-annex-5-17-1-2015-06-01) and rubric 17.1.2.1 from the annex 1 part for rubrics 16 to 18 in its version from 3 November 2026.","Scope: subsection 5.17.3.2 applies to stores classified under rubric 17.1.2.1 (dangerous gases in portable containers, excluding the stores of rubric 48), which starts at a combined water capacity of 300 l; used containers count, containers connected to mobile appliances do not, and containers connected to fixed appliances do not count where the container or cylinder bank holds less than 300 l (note to the rubric, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae quotes it). The general provisions of subsection 5.17.3.1 and the common provisions of section 5.17.1 also apply and are not stated here. The archived table of contents of subsection 5.17.3.2 lists only arts. 5.17.3.2.1 to 5.17.3.2.11 and no transitional provision for existing stores; whether a transitional rule elsewhere in VLAREM II applies was not researched and is unknown. The environmental permit may set other or additional conditions.","The table B cells are read by the column order of the header row (distance | group 1 | group 2 | group 3 | group 4); the quantity statements are copied unchanged from lk-8dbdc1a0-bb51-4252-8787-9b54b655f040, whose reading both initial reviews confirmed. Rows on GHS02 storage, oxygen, nitrogen, argon and hydrogen tanks were read and not quoted; read the official annex before relying on a distance. Table C (fixed gas tanks) is in lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002. Rubric 17.1.2.1 class 1 now carries code M2 (environmental management system) from 3 November 2026; not stated as a duty here.","Relevance: a contractor's stock of propane, acetylene and oxygen cylinders at a depot can reach the 300 l threshold; whether a particular depot is classified is not concluded here. Flie must not decide that a store complies.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-8dbdc1a0-bb51-4252-8787-9b54b655f040","evidenceIds":["e3"],"note":"Atomic successor: art. 5.17.3.2.4 (separation distances, table B, safety screen per art. 5.17.3.2.2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e3","e8","e16","e17","e18","e19","e20","e21","e22"],"note":"Arts. 5.17.3.2.2 and 5.17.3.2.4 and annex 5.17.1 apply in the quoted wording from 1 June 2015, the date on which the decree of 16 May 2014 (art. 265) replaced section 5.17.3. The quoted rubric 17.1.2.1 is printed in the version from 3 November 2026; the decree of 16 May 2014 (art. 32) already gave it the same scope and capacity limits from 1 June 2015, and the decree of 1 October 2026 (art. 41, 85°) only added the code M2. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4

- inputSha256: `bff850899402dd8962201946602530bebbf507de634ba8c024d6a1d94a33b0c5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-06a6caea1ef42406a007a563 (context), flemish-vlarem-ii-1995/p-25e8493e4e545b289fb12986 (cited), flemish-vlarem-ii-1995/p-7356460efaa38dfecacfb772 (context), flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (cited), flemish-vlarem-ii-1995/p-f5dddf9c7177d7947f7f4e93 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (cited), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (context), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (cited), flemish-vlarem-ii-1995/p-161658459248d49218d28d1e (context), flemish-vlarem-ii-1995/p-7c3bfd28b6e85501752bd4d3 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4","kind":"prohibition","title":"VLAREM II art. 5.17.3.2.7 (stores of dangerous gases in portable containers, rubric 17.1.2.1; version from 1 June 2015): only electricity is allowed for the artificial lighting of the stores","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-25e8493e4e545b289fb12986","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.7. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-25e8493e4e545b289fb12986","versionStart":"2015-06-01","quote":"Voor de kunstmatige verlichting van de opslagplaatsen is alleen elektriciteit toegelaten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-25e8493e4e545b289fb12986","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.7. (vanaf 2015-06-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.1 (vanaf 2015-06-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45e2fe72ece4511d2dad4896","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.1 (vanaf 2015-06-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"ART. 3.2.3.2. (vanaf 2014-10-04)"},{"id":"e12","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"}],"actor":{"text":"The operator of an installation of rubric 17.1.2.1 (dangerous gases in portable containers).","evidenceIds":["e1","e3","e4"]},"action":{"text":"Uses only electric artificial lighting in the stores; no other form of artificial lighting.","evidenceIds":["e2"]},"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]},{"text":"Existing storage: where running permit conditions are less strict than the provisions relating to the CLP adaptation, existing storage of dangerous products meets the stricter provisions from 1 June 2016 (art. 3.2.3.3); stricter running conditions stay in force for their duration (art. 3.2.3.2). Whether this applies to a given store was not established.","evidenceIds":["e5","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.17.3.2.7 in its version from 1 June 2015; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: subsection 5.17.3.2 applies to the installations of rubric 17.1.2.1 (art. 5.17.3.2.1) within section 5.17.3, which applies to rubric 17.1.2 (art. 5.17.3.1.1 § 1). Rubric 17.1.2.1 and its class thresholds in VLAREM I were not read; whether a given cylinder store is classified, and in which class, is not established here.","Existing stores: no transitional provision for gas-cylinder stores existing before 1 June 2015 was found in sections 5.17.3.1 and 5.17.3.2. Art. 3.2.3.3 makes existing storage of dangerous products meet the stricter provisions relating to the CLP adaptation from 1 June 2016 where running permit conditions are less strict (no article of subsection 5.17.3.2 is in its 1 June 2018 list), and art. 3.2.3.2 keeps stricter running conditions in force. Whether this article is such a CLP-adaptation provision for a given store, and whether other transitional rules exist, was not established and stays unknown.","Related, not stated here: art. 5.17.3.1.5 § 1 requires electrical installations, appliances and lighting to meet the Codex on well-being at work and the AREI (explosive-atmosphere rules), and art. 5.17.3.2.9 § 1 limits the electrical appliances of art. 5.17.3.2.8 where group 1 gases are stored; those rules are in other records. Art. 5.17.3.2.7 itself does not mention explosion protection.","For Flie: a company's depot cylinder store is the operator's installation; Flie can at most show this rule as advice next to the depot record the office keeps (classification, permit reference, expert certificates). Flie must not decide that a store complies or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind initial reviews run-lr5-opus-w6-9248-a and -b): split from the compound record lk-3ddd2dff-ede9-4733-8c31-a435c88180b5, which bundled five separately amendable articles of subsection 5.17.3.2 (arts. 5.17.3.2.2 and 5.17.3.2.5 to 5.17.3.2.8); this record states art. 5.17.3.2.7 only, with its scope and the transitional rules. The original keeps its text and history.","Research package rq-ae972fa64189d2e143722ade5af75d27 (flemish-vlarem-ii-1995), inherited from the original.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3ddd2dff-ede9-4733-8c31-a435c88180b5","evidenceIds":["e1","e2"],"note":"Successor of the compound original for one article, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e8","e9","e10","e5","e7","e11","e12"],"note":"Arts. 5.17.3.1.1, 5.17.3.2.1 and 5.17.3.2.7 apply in the quoted wording from 1 June 2015, the date on which the decree of 16 May 2014 (art. 265) replaced section 5.17.3. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3). That article is quoted in its version from 5 September 2016, which does not set the start of this rule. Stricter running conditions stay in force (art. 3.2.3.2)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6d324318-4de9-4259-832a-4f4ec44387b9

- inputSha256: `3ee4e4fc94cd91220625429110d4233cdb8e214a693ebfca08971ec9f591731f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d324318-4de9-4259-832a-4f4ec44387b9","kind":"obligation","title":"VLAREM II annex 5.17.7, points 3.1 and 3.3 (rainwater at loading areas, version from 1 January 2025): rainwater falling on liquid-tight floors is led through a hydrocarbon separator or another suitable collection system and discharged in a controlled way; hydrocarbon separators cannot be used for rainwater polluted with substances other than hydrocarbons, for readily water-soluble hydrocarbons or for hydrocarbons with a density close to that of water, in which cases alternatives for collection are provided, and the annex calls a separator unsuitable with foam extinguishing","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"KWS-afscheiders kunnen niet gebruikt worden voor hemelwater dat met andere stoffen dan koolwaterstoffen verontreinigd is, noch voor goed in water oplosbare koolwaterstoffen of voor koolwaterstoffen waarvan de dichtheid die van water benadert. In die gevallen wordt in alternatieven voor opvang voorzien."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Een koolwaterstofafscheider is ook niet geschikt in combinatie met schuimblussing. Daarvoor is een calamiteitenopvang aangewezen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage."}],"actor":{"text":"Operator of a tank installation with liquid-tight loading floors exposed to rainwater; the annex is worded in the passive and names no addressee.","evidenceIds":["e2"]},"action":{"text":"Leads rainwater from liquid-tight floors through a hydrocarbon separator or another suitable collection system and discharges it in a controlled way, using alternatives where a separator is unsuitable.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies to rainwater falling on the liquid-tight floors.","evidenceIds":["e2"]}],"exceptions":[{"text":"Hydrocarbon separators cannot be used for rainwater polluted with substances other than hydrocarbons, for readily water-soluble hydrocarbons or for hydrocarbons with a density close to that of water; alternatives for collection are then provided.","evidenceIds":["e3"]},{"text":"The annex states that a hydrocarbon separator is not suitable in combination with foam extinguishing and that a calamity collection is indicated for it.","evidenceIds":["e4"]}],"timing":[{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]},{"text":"Point 3.4: hydrocarbon separators comply with the provisions of the annex by 1 January 2028 at the latest; whether that date also governs the choice of collection system in this record was not established.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-a146d5cd91d2821e02763952) lists annex 5.17.7 only as '5.17.7. (01/01/2025 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Art. 4.2.3bis.5 (version from 1 January 2025) requires every hydrocarbon separator within section 4.2.3bis, that is every separator imposed as a condition in the environmental permit (art. 4.2.3bis.1), to comply with annex 5.17.7 (passages p-c6c3d3674378628b99850d9e and p-e0a268e1fb586c12b5a395f2). The unsuitability of separators for other pollutants, soluble hydrocarbons and hydrocarbons with a density close to water (point 3.3, e3) on that basis also reaches permit-imposed separators outside tank installations; whether that route also makes the point 3.1 rainwater routing at loading floors binding outside the tank articles is not established.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","The foam-extinguishing sentence (e4) is worded as explanation ('is aangewezen'), like much of point 3.1; it is stated here as the annex's wording, not as a self-standing duty.","The design, installation, inspection and logbook rules for hydrocarbon separators (point 3.2) are stated in lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-276e879f-643a-4627-91b3-ce215a5e31bc, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec; the discharge itself is also governed by the water-discharge rules, not checked here.","LR5 improvement 2026-12-23: split from the compound record lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states the treatment of rainwater on liquid-tight floors and the unsuitability of separators (points 3.1 and 3.3). Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after a blind Opus initial review (claude-w25-rev-b, package lp-51c60ace0db1c50711a9c272) noted that only the tank articles were named as the route of application, a limitation now cites art. 4.2.3bis.5 and art. 4.2.3bis.1; the stated rule is unchanged.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b","evidenceIds":["e2","e3"],"note":"Atomic successor: rainwater on liquid-tight floors and separator unsuitability (points 3.1 and 3.3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1"],"note":"Start of the quoted version of annex 5.17.7, shown in its own heading (BIJLAGE 5.17.7). An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967

- inputSha256: `2ed638af71f49c7329e93c71a6690bab7fcd6a8f45b95111ce58364fa97a91fb`
- dependencyDigests: `{"lk-d6c12e1c-9674-46c8-829e-599379e9cec3": "f48f53d8d3b47d24103396af5242237bcad1add762d507c0fca40cfbf6e30830"}`
- passages: flemish-vlarem-ii-1995/p-9779e79e83c4c2b503636ee1 (cited), flemish-vlarem-ii-1995/p-eb67bfe8b0386b47b4a2c57d (cited), flemish-vlarem-ii-1995/p-ac30620cb234643a5700ce14 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d962927103e28698ba772ae8 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c9e0fb7c6da089eb59498de1 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-a2813122220ef653add589ed (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-450bcef7eaa7ec2123293f4e (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d7e58c62cdddecebd16b2acf (context), flemish-vlarem-ii-1995/p-f4cc19b34e925b0d99dc690f (context), flemish-environment-technical-update-decree-2011-12-23/p-7b620b88577c79a5845b48a7 (context), flemish-environment-technical-update-decree-2011-12-23/p-09fdad6b2efdec3187c217c4 (cited), flemish-environment-technical-update-decree-2011-12-23/p-573b1b020d5ce8dd72fff94d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967","kind":"deadline","title":"VLAREM II art. 5.2.1.8 § 1, first sentence (version from 23 February 2017), waste-processing installations of rubric 2 within section 5.2.1: the operator notifies the supervising authority by registered letter at least ten days before the planned start of operation; not for site installations of rubric 2.2.2 h) (art. 5.2.1.1 § 6)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eb67bfe8b0386b47b4a2c57d","versionStart":"2017-02-23","quote":"§ 1. De exploitant van de inrichting verwittigt tenminste tien dagen voor de geplande aanvangsdatum van de uitbating van de inrichting met een aangetekend schrijven de toezichthoudende overheid."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-c9e0fb7c6da089eb59498de1","versionId":"1553161","versionStart":"2026-11-03","quote":"afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen;"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd;"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9779e79e83c4c2b503636ee1","versionStart":"2017-02-23","quote":"ART. 5.2.1.8. (vanaf 2017-02-23)"},{"id":"e9","sourceId":"flemish-environment-technical-update-decree-2011-12-23","passageId":"p-09fdad6b2efdec3187c217c4","versionStart":"2012-03-31","quote":"h) afvalstoffen afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50 % van de stoffen na behandeling nuttig worden aangewend op de plaats van ontstaan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1 000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf"}],"actor":{"text":"The operator of an installation classified under rubric 2 to which section 5.2.1 applies.","evidenceIds":["e1","e2"]},"action":{"text":"Notify the supervising authority by registered letter of the planned start date of operation of the installation.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: chapter 5.2 of VLAREM II applies to installations in rubric 2 of the classification list (art. 5.2.1.1 § 1); the chapter applies without prejudice to the Materials Decree of 23 December 2011 and its implementing decrees (art. 5.2.1.1 § 2, not quoted).","evidenceIds":["e2"]}],"exceptions":[{"text":"Art. 5.2.1.1 § 6: section 5.2.1, which contains art. 5.2.1.8, does not apply to installations in rubrics 2.2.2 h), 2.3.2 f) and 2.3.3 b). Rubric 2.2.2 h) (class 3) is the storage and mechanical treatment of waste from one specific construction and demolition site or road works, where at least 50% of the material is usefully applied at its place of origin after treatment, the installation operates for no longer than one year and stands within 1,000 m of the road works or on the plot itself or an adjacent plot of the construction and demolition site; rubrics 2.3.2 f) and 2.3.3 b) concern residual liquids from filling and cleaning plant-protection spraying equipment.","evidenceIds":["e3","e4"]},{"text":"Rubric 2 title exceptions (classification list, version from 3 November 2026): the following are part of the collection and transport chain and, unless the annex provides otherwise, are not waste-processing installations: (1) dismantling, cleaving, cutting, pressing or sawing waste at the place of production before any collection, for organised regular removal; (2) temporary storage and sorting of waste at its place of production for organised regular removal, the operating seat or head office counting as the place of production for a producer that works at external locations; (3) temporary storage and sorting at one operating seat of business waste from several operating seats of the same natural or legal person, for organised regular removal, but not for waste managed or produced by waste processors, collectors, dealers or brokers (see lk-d6c12e1c-9674-46c8-829e-599379e9cec3).","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"At least ten days before the planned start date of operation.","evidenceIds":["e1"]}],"quantities":[{"text":"Ten days.","evidenceIds":["e1"]}],"limitations":["Force: the Codex Vlaanderen consolidation compared on 9 December 2026 shows art. 5.2.1.8 in the version from 23 February 2017 and art. 5.2.1.1 in the version from 4 October 2014 as current, with no later or future version. The VLAREM II amending decrees of 12 September 2025 (chemical waste gas), 1 October 2026 (industrial emissions) and 1 October 2026 (air quality), read in full in December 2026, do not amend either article. The 2017 wording of art. 5.2.1.8 comes from art. 251 of the archived Flemish government decree of 27 November 2015 implementing the environmental permit decree (p-2c3f3e424f6d43da933a0a36); the decree behind the 2014 version of art. 5.2.1.1 is not archived.","Existing installations: no transitional provision for art. 5.2.1.8 was identified in section 5.2.1 (art. 5.2.1.1 and art. 5.2.1.9 were read; arts. 5.2.1.2 to 5.2.1.7 were not re-read for this split) or in the archived amending decrees; whether one exists elsewhere is unknown.","Not stated in the text: what counts as the start of operation for an installation already operating before 23 February 2017, and whether the notification is required again after a change or transfer; both stay unknown.","For a construction company: an on-site crusher meeting all conditions of rubric 2.2.2 h) is class 3 and outside section 5.2.1, so this article does not bind it; a contractor's yard that only stores and sorts its own waste for organised regular removal is not a rubric 2 installation under the title exceptions; a yard crushing or screening inert waste from other sites is classified under rubric 2.2.2 a) (up to 1,000 m3 class 2, more than 1,000 m3 class 1) and is bound by it. Whether a particular installation meets the conditions is a question of fact for the company and its permit.","For Flie: the notification date and its registered-letter proof could be kept as an office document; Flie must not send the notification.","LR5 improvement 2026-12-15: split from the compound record lk-120df18c-37da-4568-8a69-ca33f7962ca9 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independent rules of art. 5.2.1.8 §§ 1 to 3; this record states only the ten-day start notification (§ 1, first sentence). The art. 5.2.1.1 § 6 exclusion of rubric 2.2.2 h) site installations and rubric 2 title exceptions 1 and 3 were added from the binding text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-120df18c-37da-4568-8a69-ca33f7962ca9","evidenceIds":["e1"],"note":"Start-notification part of the compound record. e1, e2, e6 repeat the original's e1, e8, e10."},{"type":"DEPENDS_ON","target":"lk-d6c12e1c-9674-46c8-829e-599379e9cec3","evidenceIds":["e6"],"note":"Whether a store of a company's own waste is a rubric 2 installation at all depends on the rubric 2 title exceptions stated there."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e8","e9"],"note":"Art. 5.2.1.8 applies in the quoted version from 23 February 2017. Annex 1, rubric 2, is quoted in the version from 3 November 2026; it only helps to describe the exceptions. Rubric 2.2.2 h) has existed with the same scope since 31 March 2012 (decree of 23 December 2011, art. 21). When the quoted exceptions in the heading of rubric 2 got their present wording was not checked. An earlier version of the article may have applied before 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac

- inputSha256: `79a124d7bdc3ac40b0594acd6baad0c6550d7df01882e6134f3e490925e50234`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (cited), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-1995/p-2891c03bb3f592263ca93097 (cited), flemish-vlarem-ii-1995/p-753a0f5c3cc660c4dd19e5b3 (cited), flemish-vlarem-ii-1995/p-ba93d4597bab6d768083e3e6 (context), flemish-vlarem-ii-1995/p-58d00983b70148a53179f1fe (context), flemish-vlarem-ii-1995/p-40254d6378318b79cb429433 (cited), flemish-vlarem-ii-1995/p-4ec796e74e46ce39361fe3e8 (context), flemish-vlarem-ii-1995/p-bd7bdf29d1cde1758af8fe6b (cited), flemish-vlarem-ii-1995/p-4ee5bea83819e35782dc601c (cited), flemish-vlarem-ii-1995/p-3fb8fc3fac2e6b16d7f650af (context), flemish-vlarem-ii-1995/p-2baa2427b24a0171c9ae06fb (context), flemish-vlarem-ii-1995/p-8fedee67080b277e8e2714c6 (context), flemish-vlarem-ii-1995/p-4678ae5852dbb869977742f2 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac","kind":"prohibition","title":"VLAREM II art. 5.17.3.3.14 § 1, first subparagraph (version from 1 June 2015), stores of dangerous gases in fixed tanks (rubric 17.1.2.2) holding group 1 or group 2 gases: within the zone bounded by the distances of art. 5.17.3.3.3 it is forbidden to smoke, to enter with burning objects or electronic devices containing ignition sources, to make fire, to use open-flame vaporisers, or to leave wood, shavings or other easily combustible material, dried grass and brush included","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-753a0f5c3cc660c4dd19e5b3","versionStart":"2015-06-01","quote":"§1. Binnen de zone van de opslagplaatsen voor gassen gerangschikt in groep 1 of in groep 2, begrensd door de afstanden, vermeld in artikel 5.17.3.3.3, is het verboden te roken, met brandende voorwerpen of elektronische toestellen die ontstekingsbronnen bevatten, binnen te dringen, vuur te maken, verdampers met blote vlam te gebruiken, hout, houtkrullen en andere gemakkelijk brandbare stoffen, gedroogd gras en struikgewas inbegrepen, te laten liggen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40254d6378318b79cb429433","versionStart":"2017-02-23","quote":"Scheidingsafstanden voor opslagplaatsen van gassen andere dan vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ee5bea83819e35782dc601c","versionStart":"2015-06-01","quote":"binnen de veiligheidszones, begrensd door de afstandsregels tot lokalen zonder open vuurverbod, vermeld in artikel 5.17.3.3.3, betreffende gassen andere dan vloeibaar gemaakte handelspropaan, -butaan of mengsels daarvan in vaste ongekoelde houders, en in artikel 3 van het hogervermelde koninklijk besluit van 21 oktober 1968"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.17. (vanaf 2017-02-23)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40254d6378318b79cb429433","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.3. (vanaf 2017-02-23)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-057439a9494883b3b4b750ab","versionStart":"2014-10-04","quote":"ART. 5.17.3.3.1. (vanaf 2014-10-04)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2891c03bb3f592263ca93097","versionStart":"2015-06-01","quote":"ART. 5.17.3.3.14. (vanaf 2015-06-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bd7bdf29d1cde1758af8fe6b","versionStart":"2015-06-01","quote":"ART. 5.17.3.3.10. (vanaf 2015-06-01)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"Anyone in the zone; the bans are worded impersonally ('is het verboden') and name no addressee.","evidenceIds":["e4"]},"action":{"text":"Does not smoke, enter with burning objects or electronic devices containing ignition sources, make fire, use open-flame vaporisers or leave wood, shavings or other easily combustible material, dried grass and brush included, within the zone.","evidenceIds":["e4"]},"conditions":[{"text":"The store of dangerous gases in fixed tanks is classified under rubric 17.1.2.2; the subsection applies without prejudice to the royal decree of 21 October 1968 on liquefied commercial propane and butane stores. Stores existing on 1 May 1999 are outside the subsection except as art. 5.17.3.3.17 provides, and that article keeps arts. 5.17.3.3.13 to 5.17.3.3.15 applicable to them.","evidenceIds":["e1","e2","e3"]},{"text":"Applies to stores of gases of group 1 or group 2, within the zone bounded by the distances of art. 5.17.3.3.3; for liquefied commercial propane and butane that article sets no distances and the electrical safety zones refer to art. 3 of the royal decree of 21 October 1968.","evidenceIds":["e4","e6","e7"]}],"limitations":["LR5 improvement 2026-12-15: split from lk-a63b3653-cb2f-4e85-bcc5-c66b33cdef5e, which a blind Opus final review (run-lr5-opus-w6-4a7d2-fin-b, package lp-736e249a788275ade0eead15) found to join two rules of art. 5.17.3.3.14 § 1 with different actors: the impersonal zone bans of the first subparagraph and the signage of the smoking and open-fire bans with regulatory pictograms in the second subparagraph. Quotations re-checked against the archived text.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows arts. 5.17.3.3.13 to 5.17.3.3.15 in their versions from 1 June 2015, art. 5.17.3.3.1 in its version from 4 October 2014 and art. 5.17.3.3.17 in its version from 23 February 2017 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record.","Scope: subsection 5.17.3.3 applies to stores of dangerous gases in fixed tanks classified under rubric 17.1.2.2 (art. 5.17.3.3.1 § 1); the rubric (annex 1, p-eebc543041c06a7aaa448dce) excludes stores of pressure vessels that are part of compressors and buffer vessels, and its classes were not restated here. The subsection does not apply to stores existing on 1 May 1999 except as art. 5.17.3.3.17 provides (§ 2); art. 5.17.3.3.17 names arts. 5.17.3.3.13, 5.17.3.3.14 and 5.17.3.3.15 among the provisions such existing stores must meet, so the existing-store rule is not an exemption from them. The general provisions of subsection 5.17.3.1 and the common provisions of section 5.17.1 also apply and are not stated here. The environmental permit may set other or additional conditions.","The zone is bounded by the distances of art. 5.17.3.3.3, which sets distances only for gases other than liquefied commercial propane and butane in fixed unrefrigerated tanks (lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002); for LPG, art. 5.17.3.3.10 § 1, 1° points to art. 3 of the royal decree of 21 October 1968 (lk-0d248a2a-d1b9-4868-b39b-107d4dcc7081), whose force in Flanders is disputed (Justel records its repeal for the Flemish Community from 1 January 1993; Council of State judgment no. 52.260 of 16 March 1995 annulled the repealing VLAREM II decree of 7 January 1992, and its publication is not shown). Reading A: the 1968 decree and its zone apply; reading B: they do not, or not fully. The archived sources do not settle this; the company's administrator, after consulting its own advisor, provides the value the company applies, and until then the size of the zone for LPG is unknown here (open question Q-1b9e957f-df6d-4612-8d9b-2cb628dfbbb0).","The signage of the smoking and open-fire bans with regulatory pictograms (§ 1, second subparagraph) is a separate record (lk-c71244b4-84f3-418c-a0e9-118b689d62fa).","Whether 'electronic devices containing ignition sources' includes ordinary mobile phones was not determined.","Relevance: where a contractor operates a fixed gas tank (for example propane) at a depot or site, and for its workers near a customer's tank. For Flie: an office-entered safety note on a site or address with a tank, shown with the work order, is advice only and never blocks check-in.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a63b3653-cb2f-4e85-bcc5-c66b33cdef5e","evidenceIds":["e4"],"note":"Atomic successor: art. 5.17.3.3.14 § 1, first subparagraph (zone bans)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e8","e9","e10","e11","e12","e13"],"note":"Latest start date of the versions printed in the Codex Vlaanderen text: arts. 5.17.3.3.3 and 5.17.3.3.17; the ban itself (art. 5.17.3.3.14) is printed in its version from 1 June 2015. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only later: the distances of art. 5.17.3.3.3, which bound the zone, from 1 June 2018 and the rest from 1 June 2016 (art. 3.2.3.3). Whether this rule was stricter than the earlier conditions of a given store was not determined. An earlier version may have applied before 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-dc719c6bfb40c75903eb283e (cited by lk-3acf3b40-cf2b-47a8-a409-188a2384b984, lk-5b00df0b-e1df-42b4-9533-bcb303b5afa2)

```text
ART. 5.12.0.1. (vanaf 2022-11-26)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 12 van de indelingslijst.
De elektrische installaties en toestellen in de inrichting beantwoorden aan de bepalingen van de codex over het welzijn op het werk en van het Algemeen Reglement op de Elektrische Installaties (AREI).
```

### flemish-vlarem-ii-1995 p-9736552cc34ff0af1e12946b (cited by lk-3acf3b40-cf2b-47a8-a409-188a2384b984, lk-5b00df0b-e1df-42b4-9533-bcb303b5afa2)

```text
ART. 5.12.0.2. (vanaf 2022-12-12)
Transformatoren en shuntreactoren
```

### flemish-vlarem-ii-1995 p-3321800c21df08a9860a0152 (cited by lk-3acf3b40-cf2b-47a8-a409-188a2384b984, lk-5b00df0b-e1df-42b4-9533-bcb303b5afa2)

```text
§ 1. Onverminderd de bepalingen van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, worden met betrekking tot de transformatoren en shuntreactoren de volgende voorschriften nageleefd:
1° transformatoren die polychloorbifenylen (PCB's) of polychloorterfenylen (PCT's) bevatten, zoals askareltransfor-matoren, zijn verboden;
2° de transformatoren en shuntreactoren zijn beschermd tegen het binnendringen van regenwater of grondwater;
3° de bouwelementen van het lokaal waarin de transformator is geplaatst, voldoen aan al de volgende eisen:
a) de wanden hebben een brandwerendheid van EI 60, behalve de scheidingswanden die aan de buitenlucht grenzen, de vloeren en de plafonds of daken;
b) de binnendeuren en vensters hebben een brandwerendheid van EI1 30 en zijn voorzien van een automatisch sluitingsmechanisme waarbij ze niet geblokkeerd mogen worden in open stand;
4° de nodige maatregelen zijn getroffen om bodem- en grondwaterverontreiniging te voorkomen; daartoe wordt onder de transformatoren en shuntreactoren een vloeistofdichte inkuiping voorzien die bij lek de diëlektrische vloeistof opvangt. Wanneer het gaat om een bestaande transformator dient voormelde inkuiping aangebracht bij een eerste vernieuwing, wijziging, vervanging of verplaatsing van de transformator.
De verplichting, vermeld in het eerste lid, 3°, is niet van toepassing op transformatoren die in de openlucht of in gesloten metalen kasten opgesteld zijn.
```

### flemish-vlarem-ii-1995 p-45df23815e2ad8b4fc5a0050 (cited by lk-3acf3b40-cf2b-47a8-a409-188a2384b984, lk-5b00df0b-e1df-42b4-9533-bcb303b5afa2)

```text
§2. De verbodsbepaling, vermeld in §1, 1°, is alleen niet van toepassing op pcb's of pct's bevattende transformatoren die conform artikel 5.2.8.5, §2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, verder mogen worden gebruikt. Met behoud van de toepassing van de voorschriften vermeld in paragraaf 1, worden met betrekking tot deze pcb's of pct's bevattende transformatoren bijkomend de volgende voorwaarden nageleefd:
1° de transformatoren worden uitsluitend opgesteld in de openlucht of in een brandvrij lokaal dat daarvoor bestemd is. In dat lokaal worden geen transformatoren opgesteld die geen pcb's of pct's bevatten, tenzij in een brandweerstandbiedende scheiding tussen de verschillende transformatoren met een brandwerendheid EI1 30 is voorzien. Op de buitenwand van de toegangsdeur(en) tot het voormelde lokaal en in dat lokaal zelf wordt met letters van ten minste acht centimeter hoogte duidelijk leesbaar de volgende tekst aangebracht: "Opgelet: pcb-houdende transfo". De voormelde tekst mag worden vervangen door de reglementaire pictogrammen, die ter zake gelden. Het voormelde lokaal wordt verlucht via een verluchtingsrooster met een brandwerendheid EI60. In de gesloten elektriciteitslokalen mogen alternatieve maatregelen worden getroffen op voorwaarde dat die gelijkwaardige veiligheidswaarborgen bieden;
2° de transformatoren worden regelmatig op lekken gecontroleerd; eventuele lekken worden onmiddellijk gedicht; de toezichthouder wordt in kennis gesteld van elk vastgesteld lek en van de getroffen maatregelen;
3° alle met pcb's of pct's verontreinigde materialen, met inbegrip van poetsvodden, werkkledij, en dergelijke, worden afgevoerd naar een inrichting voor de verwijdering van gevaarlijke afvalstoffen;
4° het aflaten van olie met pcb’s en pct’s of het wegnemen van de buitenplaten (zogenaamde ontkuiping) mag uitsluitend gebeuren door een firma die daartoe vergund is; wegens mogelijke residuele pcb's of pct's mag het hervullen niet gebeuren met gewone (brandbare) olie maar wel met bijvoorbeeld siliconenolie;
5° met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen met betrekking tot pcb’s gelden met betrekking tot de bestaande tranformatoren die pcb's bevatten bijkomend de volgende voorwaarden:
1° het bijvullen van transformatoren met pcb's is verboden;
2° het onderhoud van transformatoren die pcb's bevatten, mag, totdat ze conform het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen met betrekking tot PCB’s gereinigd worden, buiten gebruik worden gesteld of verwijderd worden, uitsluitend worden voortgezet indien het doel daarvan is ervoor te zorgen dat de PCB's die deze apparaten bevatten, voldoen aan de technische normen of specificaties inzake diëlektrische kwaliteit, mits de transformatoren in goede staat zijn en geen lekken vertonen.
```

### flemish-vlarem-ii-1995 p-7bbafd93063866bf37a58586 (context by lk-3acf3b40-cf2b-47a8-a409-188a2384b984, lk-5b00df0b-e1df-42b4-9533-bcb303b5afa2)

```text
ART 5.9.11.3. (vanaf 2022-11-26)
Het gebruik van bedrijfseigen kippenmest als brandstof is toegestaan als aan de bepalingen uit de EU-Verordening nr. 592/2014 is voldaan en de vrijkomende energie steeds nuttig kan worden toegepast. In afwijking van artikel 5.9.11.2 dient niet voldaan te worden aan de bepalingen vermeld in artikel 5.28.3.5.1.
```

### flemish-vlarem-ii-1995 p-3907a264618b643191ed40f2 (context by lk-3acf3b40-cf2b-47a8-a409-188a2384b984, lk-5b00df0b-e1df-42b4-9533-bcb303b5afa2)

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

### flemish-vlarem-ii-1995 p-329b06dbff83aec5966ce0bf (cited by lk-3acf3b40-cf2b-47a8-a409-188a2384b984, lk-5b00df0b-e1df-42b4-9533-bcb303b5afa2)

```text
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
12. | Elektriciteit
12.1. | Elektriciteitsproductie niet in rubriek 20.1.5 en 20.1.6 bedoelde inrichtingen voor elektriciteitsproductie uitgezonderd de aspecten die betrekking hebben op de kernbrandstofcyclus: uitzonderingen: - elektriciteitsproductie op basis van zonne-energie is niet ingedeeld - verplaatsbare elektriciteitsproductiegroepen tijdelijk ingezet voor de elektrische voeding van werktuigen, toestellen en installaties gebruikt bij de uitvoering van de eigenlijke bouw-, sloop- of wegeniswerken en verplaatsbare elektrische noodgroepen zijn niet ingedeeld in rubriek 12.1. - noodstroomgroepen met een elektrisch schijnbaar vermogen van minder dan 400 kVA die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn, zijn niet ingedeeld in deze rubriek. De exploitant van die installaties registreert de uren waarin ze in bedrijf zijn opmerking: Voor noodstroomgroepen met minder dan 500 bedrijfsuren per kalenderjaar, moet het elektrisch (schijnbaar) vermogen maar voor 50 % in rekening worden gebracht voor het bepalen van het totaal elektrisch (schijnbaar) vermogen.
12.1.1. | Inrichtingen die wisselspanning opwekken, met een geïnstalleerd totaal elektrisch schijnbaar vermogen van:
| 1° | a) 150 kVA tot en met 800 kVA als de inrichting volledig gelegen is in een industriegebied | 3 | | | | O
| b) 150 kVA tot en met 200 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 3 | | | | O
2° | a) meer dan 800 kVA tot en met 10.000 kVA als de inrichting volledig gelegen is in een industriegebied | 2 | T | | | A
b) Meer dan 200 kVA tot en met 10.000 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 2 | T | | | A
3° | meer dan 10.000 kVA | 1 | M,T | A | M2 | B
12.1.2. | inrichtingen die gelijkspanning opwekken, met een geïnstalleerd totaal elektrisch vermogen van:
| 1° | a) 150 kW tot en met 800 kW als de inrichting volledig gelegen is in een industriegebied | 3 | | | | O
b) 150 kW tot en met 200 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 3 | | | | O
2° | a) meer dan 800 kW tot en met 10.000 kW als de inrichting volledig gelegen is in een industriegebied | 2 | T | | | A
| b) Meer dan 200 kW tot en met 10.000 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 2 | T | | | A
| 3° | meer dan 10.000 kW | 1 | M,T | A | M2 | B
12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2.
1° | ...
2° | meer dan 1000 kVA | 2 | T
```

### flemish-vlarem-ii-1995 p-66cdd80be9a58f8f4dc226cf (context by lk-3acf3b40-cf2b-47a8-a409-188a2384b984, lk-5b00df0b-e1df-42b4-9533-bcb303b5afa2)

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

### flemish-vlarem-ii-1995 p-8e012a4dc4b62d959ec8faaf (context by lk-3acf3b40-cf2b-47a8-a409-188a2384b984, lk-5b00df0b-e1df-42b4-9533-bcb303b5afa2)

```text
ART. 5.12.0.3. (vanaf 2022-12-12)
...
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-8b486a81b4353f45c7112551 (context by lk-3acf3b40-cf2b-47a8-a409-188a2384b984, lk-5b00df0b-e1df-42b4-9533-bcb303b5afa2; excerpt; retrieve the complete passage with source.passages)

```text
17.3.6 | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07, met een gezamenlijke opslagcapaciteit van: 1° a) 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied b) 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
15.5.2.k | opslagplaatsen voor brandgevaarlijke vloeistoffen, op basis van etikettering gekenmerkt door het gevarenpictogram GHS02 1) voor gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen met een vlampunt ≥ 55 ° C die behoren tot de ontvlambare vloeistoffen van gevarencategorie 3, met een gezamenlijke opslagcapaciteit van 100 kg tot en met 20 ton 2) voor de overige andere ontvlambare vloeistoffen van gevarencategorie 3 dan de ontvlambare vloeistoffen, vermeld in punt 1, met een gezamenlijke opslagcapaciteit van 100 kg tot en met 10 ton 3) voor ontvlambare vloeistoffen van gevarencategorie 1 en 2, met een gezamenlijke opslagcapaciteit van 50 kg tot en met 2 ton in verplaatsbare recipiënten | 17.3.2.1.1 | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 ° C met een gezamenlijke opslagcapaciteit van: 1° b) 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a
17.3.2.1.2 | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van: 1° 100 kg tot en met 10 ton
17.3.2.2 | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van: 1° 50 kg tot en met 2 ton
15.5.2.l | opslagplaatsen voor brandbare vloeistoffen met een totaal inhoudsvermogen van 200 liter tot en met 50.000 liter | 6.4 | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van: 1° 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt
15.5.2.m | opslagplaatsen voor voor het aquatisch milieu gevaarlijke vloeistoffen en vaste stoffen, op basis van etikettering gekenmerkt door het gevarenpictogram GHS09 met een opslagcapaciteit van meer dan 100 kg tot en met 2000 kg | 17.3.8 | vloeistoffen en vaste stoffen die gevaarlijk zijn voor het aquatisch milieu opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS09, met een gezamenlijke opslagcapaciteit van: 1° 100 kg tot en met 2 ton
15.5.2.n | opslagplaatsen voor op lange termijn gezondheidsgevaarlijke vloeistoffen en vaste stoffen, op basis van etikettering gekenmerkt door het gevarenpictogram GHS08 met een gezamenlijke opslagcapaciteit van 100 kg tot en met 2000 kg als ze volledig of gedeeltelijk gelegen zijn in ander gebied dan industriegebied, respectievelijk van 100 kg tot en met 20.000 kg als ze volledig gelegen zijn in industriegebied | 17.3.7 | vloeistoffen en vaste stoffen die op lange termijn gevaarlijk zijn voor de gezondheid opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS08, met een gezamenlijke opslagcapaciteit van: 1° a) 100 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied b) 100 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
15.5.2.o | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeistoffen, zoals vermeld in punt k, 1, bestemd voor de voeding van de erop geïnstalleerde motor(en), met maximaal 1 verdeelslang | 6.5 | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en): 1° inrichtingen met maximaal 2 verdeelslangen
15.5.2.p | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen in verpakkingen van maximaal 30 liter of 30 kg als de maximale opslag begrepen is tussen 50 kg of 50 liter en 5000 kg of 5000 liter | 17.4 | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l
15.5.2.r | installaties voor het mechanisch behandelen van metalen met een geïnstalleerde totale drijfkracht van 5 kW tot en met 100 kW als ze volledig of gedeeltelijk gelegen zijn in ander gebied dan industriegebied, respectievelijk van 5 kW tot en met 200 kW als ze volledig gelegen zijn in industriegebied | 29.5.2 | andere smederijen dan de smederijen, vermeld in rubriek 29.5.1, en inrichtingen voor het mechanisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van: 1° a) 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied b) 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
15.5.2.s | installaties voor het ontvetten van metalen of voorwerpen uit metaal [...] met een totaal inhoudsvermogen van de baden en spoelbaden of van de opvangrecipiënten voor de opvang van de gebuikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden] van 10 liter tot en met 300 liter als ze volledig of gedeeltelijk gelegen zijn in ander gebied dan industriegebied, respectievelijk van 10 liter tot en met 1000 liter als ze volledig gelegen zijn in industriegebied | 29.5.5 | oppervlaktebehandeling, met inbegrip van ontvetting van metalen door middel van een elektrolytisch of chemisch procedé, als de
[... 6590 more characters]
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-5ed3eab1f78a6f9d3d9c4be5 (cited by lk-3acf3b40-cf2b-47a8-a409-188a2384b984, lk-5b00df0b-e1df-42b4-9533-bcb303b5afa2; excerpt; retrieve the complete passage with source.passages)

```text
[... 10558 characters before]
ektriciteitsproductiegroepen tijdelijk ingezet voor de elektrische voeding van werktuigen, toestellen en installaties gebruikt bij de uitvoering van de eigenlijke bouw-, sloop- of wegeniswerken en verplaatsbare elektrische noodgroepen zijn niet ingedeeld in rubriek 12.1. - de inrichtingen voor elektriciteitsproductie, vallend onder de toepassing van rubriek 15.5 en rubriek 19.8, zijn niet ingedeeld in rubriek 12.1. opmerking: Voor noodstroomgroepen met minder dan 500 bedrijfsuren per kalenderjaar, moet het elektrisch (schijnbaar) vermogen maar voor 50% in rekening worden gebracht voor het bepalen van het totaal elektrisch (schijnbaar) vermogen. 1.1° inrichtingen die wisselspanning opwekken, met een geïnstalleerd totaal elektrisch schijnbaar vermogen van: a) 150 kVA tot en met 800 kVA als de inrichting volledig gelegen is in een industriegebied b) 150 kVA tot en met 200 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt 2.1° inrichtingen die gelijkspanning opwekken, met een geïnstalleerd totaal elektrisch vermogen van: a) 150 kW tot en met 800 kW als de inrichting volledig gelegen is in een industriegebied b) 150 kW tot en met 200 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
19.8. 2°. d) | elektrische transformatoren met een individueel nominaal vermogen van 100 kVA tot en met 1.000 kVA | 12.2 | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2. De transformatoren, vallend onder de toepassing van rubriek 15.5 en rubriek 19.8, zijn niet ingedeeld in rubriek 12.2 1° 100 kVA tot en met 1.000 kVA
19.8. 2°. e) | vaste inrichtingen voor het laden van elektrische accumulatoren door middel van toestellen met een geïnstalleerd totaal vermogen van meer dan 10 kW | 12.3 | accumulatoren (gebruik van): De accumulatoren die vallen onder de toepassing van rubriek 15.5 en rubriek 19.8, zijn niet ingedeeld in deze rubriek 12.3. 2° vaste inrichtingen voor het laden van accumulatoren door middel van toestellen met een geïnstalleerd totaal vermogen van meer dan 10 kW
19.8. 2°. f) | vast opgestelde elektrische batterijen waarvan het product van het vermogen, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000 | 12.3 | accumulatoren (gebruik van): De accumulatoren die vallen onder de toepassing van rubriek 15.5 en rubriek 19.8, zijn niet ingedeeld in deze rubriek 12.3. 1° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000
19.8. 2°. g) | al dan niet overdekte ruimten waarin 3 tot en met 25 autovoertuigen of aanhangwagens worden gestald die geen personenwagens zijn | 15.1 | Al dan niet overdekte andere ruimte dan de ruimte, vermeld in rubriek 15.5 en 19.8, waarin de volgende voertuigen gestald worden 1° 3 tot en met 25 autovoertuigen of aanhangwagens, die geen personenwagens zijn
19.8. 2°. h) | luchtcompressoren en a
[... 3664 characters after]
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-14f6635e243a1d8f5d7f38ad (context by lk-3acf3b40-cf2b-47a8-a409-188a2384b984, lk-5b00df0b-e1df-42b4-9533-bcb303b5afa2; excerpt; retrieve the complete passage with source.passages)

```text
19.8. 2°. k) | opslagplaatsen voor brandgevaarlijke vloeistoffen, op basis van etikettering gekenmerkt door het gevarenpictogram GHS02 1) voor gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen met een vlampunt ≥ 55 ° C die behoren tot de ontvlambare vloeistoffen van gevarencategorie 3, met een gezamenlijke opslagcapaciteit van 100 kg tot en met 20 ton 2) voor de overige andere ontvlambare vloeistoffen van gevarencategorie 3 dan de ontvlambare vloeistoffen, vermeld in punt 1, met een gezamenlijke opslagcapaciteit van 100 kg tot en met 10 ton 3) voor ontvlambare vloeistoffen van gevarencategorie 1 en 2, met een gezamenlijke opslagcapaciteit van 50 kg tot en met 2 ton in verplaatsbare recipiënten | 17.3.2.1.1 | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 ° C met een gezamenlijke opslagcapaciteit van: 1° b) 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a
17.3.2.1.2 | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van: 1° 100 kg tot en met 10 ton
17.3.2.2 | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van: 1° 50 kg tot en met 2 ton
19.8. 2°. l) | opslagplaatsen voor brandbare vloeistoffen met een totaal inhoudsvermogen van 200 liter tot en met 50.000 liter | 6.4 | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van: 1° 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt
19.8. 2°. m) | opslagplaatsen voor vloeistoffen en vaste stoffen die gevaarlijk zijn voor het aquatisch milieu, op basis van etikettering gekenmerkt door het gevarenpictogram GHS09, met een opslagcapaciteit van meer dan 100 kg tot en met 2000 kg | 17.3.8 | vloeistoffen en vaste stoffen die gevaarlijk zijn voor het aquatisch milieu opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS09, met een gezamenlijke opslagcapaciteit van: 1° 100 kg tot en met 2 ton
19.8. 2°. n) | opslagplaatsen voor vloeistoffen en vaste stoffen die op lange termijn een gevaar inhouden voor de gezondheid, op basis van etikettering gekenmerkt door het gevarenpictogram GHS08 ( ), met een gezamenlijke opslagcapaciteit van 100 kg tot en met 2000 kg als ze volledig of gedeeltelijk gelegen zijn in ander gebied dan industriegebied, respectievelijk van 100 kg tot en met 20.000 kg als ze volledig gelegen zijn in industriegebied | 17.3.7 | vloeistoffen en vaste stoffen die op lange termijn gevaarlijk zijn voor de gezondheid opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS08 ( ), met een gezamenlijke opslagcapaciteit van: 1° a) 100 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied b) 100 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
19.8. 2°. o) | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeistoffen als vermeld in punt k, 1, bestemd voor de voeding van de erop geïnstalleerde motor(en), met maximaal 1 verdeelslang | 6.5 | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en): 1° inrichtingen met maximaal 2 verdeelslangen
19.8. 2°. p) | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen in verpakkingen van maximaal 30 liter of 30 kg voor zover de maximale opslag begrepen is tussen 50 kg of 50 liter en 5000 kg of 5000 liter | 17.4 | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l
19.8. 2°. r) | inrichtingen voor het behandelen van kunststoffen en het vervaardigen van voorwerpen uit kunststoffen, met uitzondering van de extrusie en het opschuimen van kunststofprofielen, met een geïnstalleerde totale drijfkracht van 5 kW tot en met 100 kW als ze volledig of gedeeltelijk gelegen zijn in een ander gebied dan industriegebied, respectievelijk van 5 kW tot en met 200 kW als ze volledig gelegen zijn in industriegebied | 23.2 | inrichtingen voor het behandelen van kunststoffen en het vervaardigen van voorwerpen uit kunststoffen, met uitzondering van de inrichtingen, vermeld in rubriek 41, met een geïnstalleerde totale drijfkracht van: opmerkingen: De inrichtingen voor het behandelen van kunststoffen en het vervaardigen van voorwerpen uit kunststoffen die vallen onder de toepassing van rubriek 19.8, zijn niet ingedeeld in deze rubriek. [...] 1° a) 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied b) 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
19.8. 2°. s) | opslag van kunststoffen en van voorwerpen uit kunststoffen, met een maximumcapaciteit van: 1) meer dan 10 ton tot en met 200 ton in een lokaal of meer dan 100 ton tot en met 800 ton in openlucht, als de inrichting volledig is gelegen in een industriegebied 2) meer dan 10 ton tot en met 20 ton in een lokaal of meer dan 100 ton tot en met 200 ton in openlucht, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 23.3 | opslag van kunststoffen en van voorwerpen uit kunststoffen, met uitzondering van de opslag, vermeld in rubriek 41 en 48, met een capaciteit van: opmerking: opslag van kunststoffen en
[... 4852 more characters]
```

### flemish-vlarem-ii-1995 p-9d19fa59be023eef7ca92174 (context by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef)

```text
§2. De opslagplaats mag niet ingericht zijn in een kelderverdieping, noch onder noch boven bewoonde lokalen of lokalen met permanente bezetting.
```

### flemish-vlarem-ii-1995 p-bb7fd8af0417ac58b3a1bc5a (cited by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-60951888-07be-4075-89e3-4a1e87cb93d1)

```text
§3. De vloer van de opslagplaats is resistent voor de inhoud van de opgeslagen aerosolen en is zo aangelegd dat de stabiliteit van de opslag van de recipiënten verzekerd is. De vloer van de opslagplaats mag noch openingen, noch holten of geulen bevatten, tenzij voor de afvoer van hemelwater indien een hydraulisch bediend afvoerslot of gelijkwaardig materieel is voorzien. Deze voorschriften gelden eveneens binnen de zone afgebakend door de veiligheidsafstanden, vermeld in artikel 5.17.2.4.
```

### flemish-vlarem-ii-1995 p-3f644a2b520c8a7bb52c4c12 (cited by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-60951888-07be-4075-89e3-4a1e87cb93d1)

```text
§4. Aerosolen, die bij lekken aanleiding kunnen geven tot gevaarlijke reacties, mogen niet samen opgeslagen worden. Alternatieven die vermijden dat de lekkende producten, die gevaarlijk met elkaar kunnen reageren, met elkaar in contact kunnen komen, zijn eveneens toegelaten.
```

### flemish-vlarem-ii-1995 p-a1642a97111fc44b1195a540 (cited by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-60951888-07be-4075-89e3-4a1e87cb93d1)

```text
ART. 5.17.2.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-cae31b858a531cfc312ddef3 (cited by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-60951888-07be-4075-89e3-4a1e87cb93d1)

```text
§1. Deze afdeling is van toepassing op inrichtingen ingedeeld in rubriek 17.1.1 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a977df353f32fb392cca35ec (context by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-60951888-07be-4075-89e3-4a1e87cb93d1)

```text
§2. Voor de toepassing van deze afdeling worden de aerosolen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° Groep 1: aerosolen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: aerosolen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: aerosolen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere niet in groep 1 tot en met groep 3 bedoelde aerosolen.
```

### flemish-vlarem-ii-1995 p-382c93e630ff33f217c011c0 (cited by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-60951888-07be-4075-89e3-4a1e87cb93d1)

```text
ART. 5.17.2.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-858ab27ae51e32ebd65304e8 (context by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-60951888-07be-4075-89e3-4a1e87cb93d1)

```text
§1. De opslag van aerosolen gebeurt beschermd van de zon en wordt niet blootgesteld aan temperaturen boven 50 °C.
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e, lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f, lk-60951888-07be-4075-89e3-4a1e87cb93d1, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e, lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f, lk-60951888-07be-4075-89e3-4a1e87cb93d1, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e, lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f, lk-60951888-07be-4075-89e3-4a1e87cb93d1, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-a98b71a80a05bbbdf036b7f4 (context by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-60951888-07be-4075-89e3-4a1e87cb93d1)

```text
§5. De opslagplaats is ontoegankelijk voor onbevoegden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-e2042a097737732c06c73415 (cited by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-60951888-07be-4075-89e3-4a1e87cb93d1)

```text
ART. 5.17.2.5. (vanaf 2015-06-01)
Voor inrichtingen, waarvoor de opslag van aerosolen op 1 juni 2015 vergund was, gelden artikel 5.17.2.3, §3, en 5.17.2.4 vanaf 1 juni 2018.
```

### flemish-vlarem-ii-1995 p-09e0b96e0388221e54efb36e (context by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-60951888-07be-4075-89e3-4a1e87cb93d1)

```text
ART. 5.17.2.6. (vanaf 2015-06-01)
...
```

### flemish-vlarem-ii-1995 p-ee8aba5c441d8fc671e6bfe0 (context by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-60951888-07be-4075-89e3-4a1e87cb93d1)

```text
ART. 5.17.1.21. (vanaf 2015-06-01)
...
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-41d58a8b789f870c35028ca0 (context by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-60951888-07be-4075-89e3-4a1e87cb93d1)

```text
ART. 259. (vanaf )
In artikel 5.17.1.16, §1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, wordt de zin “Deze plaats of dit lokaal zijn voorzien van pictogrammen volgens het Algemeen Reglement voor de arbeidsbescherming die wijzen op het brandgevaar.” vervangen door de zin “Die plaats of dat lokaal is voorzien van reglementaire pictogrammen die wijzen op het brandgevaar.”.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-950c195b0d9237e9a5be8319 (cited by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-60951888-07be-4075-89e3-4a1e87cb93d1)

```text
ART. 260. (vanaf )
Vanaf 1 juni 2015 worden in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° het opschrift van afdeling 5.17.2 wordt vervangen door wat volgt:
“Afdeling 5.17.2. Opslagplaatsen voor aerosolen”;
2° artikel 5.17.2.1 tot en met 5.17.2.5 worden vervangen door wat volgt:
“Art. 5.17.2.1. §1. Deze afdeling is van toepassing op inrichtingen ingedeeld in rubriek 17.1.1 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0bbc5a54af37fc82c64a4410 (context by lk-4714f157-0c9f-4baa-be42-487b0cdc76ef, lk-60951888-07be-4075-89e3-4a1e87cb93d1)

```text
§2. Voor de toepassing van deze afdeling worden de aerosolen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:
1° Groep 1: aerosolen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: aerosolen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: aerosolen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere niet in groep 1 tot en met groep 3 bedoelde aerosolen.
```

### flemish-vlarem-ii-1995 p-25e8493e4e545b289fb12986 (cited by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4)

```text
ART. 5.17.3.2.7. (vanaf 2015-06-01)
Verlichting<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Voor de kunstmatige verlichting van de opslagplaatsen is alleen elektriciteit toegelaten.
```

### flemish-vlarem-ii-1995 p-7356460efaa38dfecacfb772 (cited by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4)

```text
ART. 5.17.3.2.8. (vanaf 2015-06-01)
Verwarming<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-604beb5bd6a2eb30557634d9 (cited by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6)

```text
§1. Alleen verwarming door middel van vloeistof, stoom of hermetische elektrische apparaten is toegelaten evenals verwarmingssystemen die gelijkwaardige veiligheidswaarborgen bieden.
```

### flemish-vlarem-ii-1995 p-7bcf00857e9a1063bbcad063 (cited by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6)

```text
§2. De verwarmingstoestellen zijn zodanig geplaatst dat zij de wand van de gasrecipiënten niet overmatig kunnen opwarmen.
```

### flemish-vlarem-ii-1995 p-072c896c429f8d036a3ac8fb (cited by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6)

```text
ART. 5.17.3.2.9. (vanaf 2015-06-01)
Elektriciteit - Rook- en vuurverbod<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-0431ce45c05a7db852e35005 (context by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4)

```text
§5. Voor de vergunningsplichtige en meldingsplichtige installaties die op 1 januari 2009 vergund respectievelijk gemeld zijn waarvoor volgens de op 1 januari 2008 bestaande regeling in deze afdeling geen attest van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist was, wordt het onderzoek, vermeld in deze afdeling, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal uitgevoerd uiterlijk op 1 januari 2011.
Voor bovenvermelde installaties, die bovendien niet voldoen aan de in deze afdeling opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstesten de veiligheidsvoorzieningen van drukapparaten, worden deze voorschriften vervangen door volgende bepalingen: met het oog op het eerste onderzoek bezorgt de exploitant van de installatie aan de erkende milieudeskundige alle documenten die het mogelijk kunnen maken over de veiligheid van de installatie te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de installatie en tot elke andere controle die hij nodig acht.
De op 1 januari 2009 lopende attesten van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen die volgens de op 1 januari 2008 bestaande regeling in deze afdeling vereist waren, blijven geldig tot op de datum die in het attest is vermeld; is er in het attest geen datum vermeld dan blijft het attest van kracht volgens de op 1 januari 2008 bestaande regeling voor de geldigheidsduur van het attest.
```

### flemish-vlarem-ii-1995 p-43d3c03c2e9667feaa40563a (cited by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4)

```text
ART. 5.17.3.2.1 (vanaf 2015-06-01)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-f5dddf9c7177d7947f7f4e93 (context by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4)

```text
ART. 5.17.3.2.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-45e2fe72ece4511d2dad4896 (cited by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4)

```text
ART. 5.17.3.1.1 (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b460ef8515fb95841eac9c23 (cited by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4)

```text
§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-24498dd82d79576fcd226467 (context by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4)

```text
§2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen, gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3, vermeld in paragraaf 4:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de vaste reservoirs op de plaats, aangeduid in de melding of vergunningsaanvraag;
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-9c53f5c95fcfaf584dbafa82 (context by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4)

```text
ART. 3.2.3.1. (vanaf 2014-10-04)
Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:
1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of
2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of
3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-f306875d92221782b826f12f (cited by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4)

```text
ART. 3.2.3.2. (vanaf 2014-10-04)
De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden.
```

### flemish-vlarem-ii-1995 p-161658459248d49218d28d1e (context by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4)

```text
ART. 3.2.3.4. (vanaf 2014-10-04)
De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten.
Deze besluiten worden door de exploitant ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-498a0d45f8cdc2a79495e7a4 (cited by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6)

```text
§1. In geval van stockering van gassen gerangschikt in groep 1, worden, met behoud van de toepassing van artikel 5.17.3.1.2, de elektrische apparaten, vermeld in paragraaf 1 en 2 van artikel 5.17.3.2.8, tot een minimum beperkt. Zij beantwoorden aan de voorschriften van het Algemeen Reglement op de Elektrische Installatie voor een zone 2.
```

### flemish-vlarem-ii-1995 p-7c8a1330510a2c9e0910027b (context by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6)

```text
§2. In open en gesloten opslagplaatsen alsmede in de zones die begrensd zijn door de scheidingsafstanden of de schermen, vermeld in artikel 5.17.3.2.4, is het verboden te roken, vuur te maken of gebruik te maken van toestellen met onbeschermd vuur of onbeschermde vlam, andere ontvlambare vaste stoffen van gevarencategorie 1 of 2, ontvlambare vloeistoffen van gevarencategorie 1, 2 of 3, of brandbare stoffen op te stapelen, voor zover er zich recipiënten in deze opslagplaats bevinden.
```

### flemish-vlarem-ii-1995 p-54ab530d62c66670cbc78c31 (context by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6)

```text
§1. In de lokalen of op de plaatsen waar gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) geproduceerd, opgeslagen of behandeld worden, worden de nodige maatregelen getroffen om de vorming van gevaarlijke elektrostatische ladingen te voorkomen.
```

### flemish-vlarem-ii-1995 p-ff407198d1e846efc2de940c (cited by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6)

```text
§2. De verwarming van de lokalen of van de plaatsen, vermeld in paragraaf 1, mag enkel geschieden door middel van toestellen waarvan de plaatsing en de werking voldoende waarborgen bieden om brand- en ontploffingsgevaar te voorkomen. Verwarmingstoestellen zijn zo geplaatst dat zij de wand van opgeslagen gasrecipiënten niet overmatig kunnen opwarmen.
```

### flemish-vlarem-ii-1995 p-be47f80269f773bfc4a1e855 (context by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6)

```text
§3. In de lokalen of de op de plaatsen, vermeld in paragraaf 1:
1° is het verboden vuur te maken en gebruik te maken van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- en constructiedoeleinden op voorwaarde dat de door de exploitant of zijn aangestelde vastgestelde voorzorgsmaatregelen zijn genomen. Wanneer gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) effectief aanwezig zijn, dient het gehalte aan brandbaar gas in de werkzone onder de grens van één vijfde van de laagste ontvlambaarheidsgrens te blijven. Dit gehalte moet tijdens de uitvoering van de werken voortdurend gecontroleerd worden;
2° is het verboden te roken; dit rookverbod is aangegeven op de buitenwand van de toegangsdeuren en binnen de lokalen; dit rookverbod dient niet aangegeven als het lokaal of de plaats gelegen is binnen een grotere rookvrije zone; het rookverbod is dan aangegeven bij alle toegangen tot de rookvrije zone;
3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van niet-brandbare materialen;
4° is het verboden met motorvoertuigen binnen te rijden, tenzij noodzakelijk voorladen en lossen, onderhoud of constructie en op voorwaarde dat de voorzorgsmaatregelen, die zijn vastgesteld door de exploitant of zijn aangestelde, zijn genomen;
5° is de opslag van brandbare stoffen verboden binnen de 5 m van de productie/opslag/behandeling van de gassen gekenmerkt door gevarenpictogram GHS02 (groep 1);
6° zijn, behalve wanneer het gaat om samengeperste gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) lichter dan lucht, rioleringsputten of aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking verzekerd is.
De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), het verbod tot roken en het verbod vuur te maken worden aangegeven via duidelijk zichtbare pictogrammen, die zijn vastgesteld bij het koninklijk besluit van 17 juni 1997.
```

### flemish-vlarem-ii-1995 p-0ecb781c19230a199877200b (context by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6)

```text
ART. 5.17.1.4. (vanaf 2019-10-01)
De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties (AREI), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
Met behoud van de toepassing van de reglementaire bepalingen worden de elektrische installaties in zones waar gevaar voor brand en ontploffing door de toevallige aanwezigheid van een ontplofbaar mengsel bestaat, ontworpen en uitgevoerd volgens de vereisten van een zoneringsplan.
Voor installaties waarop het AREI nog niet van toepassing is, worden de zones ingedeeld overeenkomstig artikel 105 van het AREI.
```

### flemish-vlarem-ii-1995 p-a9a175ff1f42b562d0801121 (cited by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6)

```text
ART. 5.17.3.1.2. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-7c3bfd28b6e85501752bd4d3 (context by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4)

```text
ART. 5.17.2.12. (vanaf 2015-06-01)
...
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-57aff57559f73a3e2e3e0faf (context by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4)

```text
ART. 264. (vanaf )
In artikel 5.17.2.12 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008, 17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° paragraaf 2 wordt vervangen door wat volgt:
“§2. Na een vakkundige herstelling mag de houder pas opnieuw in gebruik worden genomen als die een geslaagde dichtheidsbeproeving als vermeld in artikel 5.17.2.8, heeft ondergaan en er een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of een bevoegd deskundige, of, voor de opslag van P3- of P4-producten die bestemd zijn voor de verwarming van gebouwen door een erkend stookolietechnicus. Daaruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen te worden.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bcd0a58f981c3076044fcd07 (cited by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4)

```text
ART. 265. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:
“Afdeling 5.17.3. Opslagplaatsen voor gevaarlijke gassen
Subafdeling 5.17.3.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-be6b66204a952020300ca1ab (context by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6, lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae, lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4)

```text
Art. 5.17.3.1.1. §1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7d2ea3d297fafbea1fd77f9c (context by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6)

```text
Art. 5.17.3.1.2. §1. In de lokalen of op de plaatsen waar gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) geproduceerd, opgeslagen of behandeld worden, worden de nodige maatregelen getroffen om de vorming van gevaarlijke elektrostatische ladingen te voorkomen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bd8e0cfdf9099161560e276b (cited by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6)

```text
§2. De verwarming van de lokalen of van de plaatsen, vermeld in paragraaf 1, mag enkel geschieden door middel van toestellen waarvan de plaatsing en de werking voldoende waarborgen bieden om brand- en ontploffingsgevaar te voorkomen. Verwarmingstoestellen zijn zo geplaatst dat zij de wand van opgeslagen gasrecipiënten niet overmatig kunnen opwarmen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-44f7b0b850bf80cba58b0d57 (context by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6)

```text
§3. In de lokalen of de op de plaatsen, vermeld in paragraaf 1:
1° is het verboden vuur te maken en gebruik te maken van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- en constructiedoeleinden op voorwaarde dat de door de exploitant of zijn aangestelde vastgestelde voorzorgsmaatregelen zijn genomen. Wanneer gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) effectief aanwezig zijn, dient het gehalte aan brandbaar gas in de werkzone onder de grens van één vijfde van de laagste ontvlambaarheidsgrens te blijven. Dit gehalte moet tijdens de uitvoering van de werken voortdurend gecontroleerd worden;
2° is het verboden te roken; dit rookverbod is aangegeven op de buitenwand van de toegangsdeuren en binnen de lokalen; dit rookverbod dient niet aangegeven als het lokaal of de plaats gelegen is binnen een grotere rookvrije zone; het rookverbod is dan aangegeven bij alle toegangen tot de rookvrije zone;
3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van niet-brandbare materialen;
4° is het verboden met voertuigen binnen te rijden, tenzij noodzakelijk voorladen en lossen, onderhoud of constructie en op voorwaarde dat de voorzorgsmaatregelen, die zijn vastgesteld door de exploitant of zijn aangestelde, zijn genomen;
5° is de opslag van brandbare stoffen verboden binnen de 5 m van de productie/opslag/behandeling van de gassen gekenmerkt door gevarenpictogram GHS02 (groep 1);
6° zijn, behalve wanneer het gaat om samengeperste gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) lichter dan lucht, rioleringsputten of aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking verzekerd is.
De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), het verbod tot roken en het verbod vuur te maken worden aangegeven via duidelijk zichtbare pictogrammen, die zijn vastgesteld bij het koninklijk besluit van 17 juni 1997.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-41115bdcce1ec5d14a90605f (context by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6)

```text
Artikel 5.17.1.4 van hetzelfde besluit, opgeheven door het besluit van de Vlaamse Regering van 16 mei 2014, wordt opnieuw opgenomen in de volgende lezing:
"Art. 5.17.1.4. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties (AREI), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
Met behoud van de toepassing van de reglementaire bepalingen worden de elektrische installaties in zones waar gevaar voor brand en ontploffing door de toevallige aanwezigheid van een ontplofbaar mengsel bestaat, ontworpen en uitgevoerd volgens de vereisten van een zoneringsplan.
Voor installaties waarop het AREI nog niet van toepassing is, worden de zones ingedeeld overeenkomstig artikel 105 van het AREI.".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-52c1f0d87a850dffd41d6220 (cited by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6)

```text
ART 135. (vanaf 2019-10-01)
In artikel 5.17.3.1.2, § 3, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "voertuigen" vervangen door het woord "motorvoertuigen".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-4c4816cc0537a910d400a534 (context by lk-4ff7b7eb-a45c-45e7-8e3d-b59dbb8de3c6)

```text
ART 136. (vanaf 2019-10-01)
In artikel 5.17.4.1.3, § 1, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt de zinsnede "gevaarlijke vloeistoffen van groep 3" vervangen door de zinsnede "andere dan gevaarlijke vloeistoffen van groep 1 en 2".
```

### flemish-vlarem-ii-1995 p-baa7246814e9a438595fa3b9 (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
§3. Het is verboden:
1° te roken, vuur te maken of brandbare stoffen op te slaan boven of nabij de houders, bij de pompen, de leidingen, de verdeelzuilen, de vulplaatsen en de losplaats voor de tankwagen binnen de grenzen van de gezoneerde plaatsen zoals weergegeven in het zoneringsplan, bepaald volgens het Algemeen Reglement op de Elektrische Installaties;
2° op de plaatsen niet toegankelijk voor het publiek, schoenen of klederen te dragen die aanleiding tot vonkoverslag kunnen geven;
```

### flemish-vlarem-ii-1995 p-33c317f45e02e0d6680a9861 (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4)

```text
§4. De verbodsbepalingen, vermeld in paragraaf 3, worden verduidelijkt aan de hand van reglementaire veiligheidspictogrammen, voor zover zij beschikbaar zijn.
```

### flemish-vlarem-ii-1995 p-ecb222233da7a18ecb015523 (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4)

```text
ART. 5.6.1.1.6. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-12d5ea81176ccf5cd56f1719 (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
§2. In de lokalen waar brandbare vloeistoffen worden opgeslagen:
1° mogen geen werkzaamheden worden verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat hiervoor de nodige voorzorgsmaatregelen zijn getroffen en mits schriftelijke instructies, opgesteld of geviseerd door de preventieadviseur of door de exploitant;
2° is het verboden te roken; dit rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen de lokalen aangeplakt; de verplichting tot het aanbrengen van het voorgeschreven pictogram "rookverbod" is niet van toepassing als dit pictogram is aangebracht bij de ingang van het bedrijf en als dit vuur- en rookverbod geldt voor het hele bedrijf;
3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van onbrandbare of zelfdovende materialen.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-eaf762d50b8054626a1a598c (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
§1. De verwarming van de lokalen waar brandbare vloeistoffen worden opgeslagen, mag enkel geschieden door middel van toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om brandrisico te voorkomen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
7.11. | | a) | | | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | zwavelhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | fosforhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | f) | | | halogeenhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | g) | | | Organometaalverbindingen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | h) | | | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | i) | | | synthetische rubber | | | 1 | G,M,X | A | M1 | B,S
7.11. | | j) | | | kleurstoffen en pigmenten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | k) | | | tensioactieve stoffen en tensiden | | | 1 | G,M,X | A | M1 | B,S
7.11. | 2° | anorganisch-chemische producten, zoals:
7.11. | | a) | | | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | 3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 4° | farmaceutische producten met inbegrip van tussenproducten | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 5° | explosieven | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-58d80095f69d3ade95b76b0f (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-318b775b2aa503d04fa0bc85 (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-6e4c1f719cad6ac34098fec2 (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
ART. 157. (vanaf )
In artikel 5.5.1.7 van hetzelfde besluit worden vanaf 1 juni 2015 de woorden “ontvlambare stoffen of producten” vervangen door de woorden “producten gekenmerkt door het gevarenpictogram GHS02 volgens de CLP-verordening”. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-090402b9f017dd6a114719f9 (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
ART. 158. (vanaf )
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 januari 2014, wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:
“Hoofdstuk 5.6. Brandstoffen en brandbare vloeistoffen
Afdeling 5.6.1. Brandbare vloeistoffen
Subafdeling 5.6.1.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bc6b5010c6c7ee9f0b1fbd9f (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
Art. 5.6.1.1.1. §1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0cf6c5c187c96d9be2606f9c (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
j) in rubriek 2.2.2, f), 2°, wordt in de kolom “Vlarebo” de letter “B” vervangen door de letter “A”;
k) in rubriek 2.2.2.g), 1°, wordt in de kolom “Vlarebo” de letter “A” opgeheven;
l) in rubriek 2.2.2, g), 2°, wordt in de vijfde kolom “Coördinator” de letter “A” ingevoegd”;
m) in rubriek 2.2.3, tweede lid, wordt het woord “toepassing” vervangen door het woord “aanwending”;
n) in rubriek 2.2.3, a), 3°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
o) in rubriek 2.2.3, b), 2°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
p) in rubriek 2.2.3, b), 3°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
q) in rubriek 2.2.3, c), 1°, worden in de kolom “bemerkingen” de letters “O” en “T” opgeheven;
r) in rubriek 2.2.3, c), 2°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
s) in rubriek 2.2.3, c), 3°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
t) in rubriek 2.2.3, e), wordt in de kolom “Vlarebo” de letter “O” opgeheven;
u) in rubriek 2.2.3, f), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
v) rubriek 2.2.4 wordt vervangen door wat volgt:
“
2.2.4. | Dierlijke bijproducten die worden beschouwd als afvalstoffen zoals vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Voor de toepassing van deze rubriek gelden de bepalingen conform de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011. Voor dierlijke bijproducten, andere dan afvalstoffen: zie inzonderheid rubriek 45.18. Het composteren en vergisten van dierlijk afval valt onder de toepassing van rubriek 2.2.3. De verwijdering van krengen van gezelschapsdieren door begraving valt onder de toepassing van de rubriek 2.3.12. De verwijdering van dierlijk afval door verbranding valt onder de toepassing van de rubriek 2.3.4. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag valt onder de toepassing van de rubriek 2.4.7. De bewerking en verwerking van dierlijke mest vallen onder de toepassing van de rubriek 28.3. 1° op- en overslag van dierlijke bijproducten 2° Opslag en activiteiten van a) categorie 3-materiaal b) categorie 2-materiaal c) categorie 1-materiaal | 2 2 1 1 | G,O,T,A G,O,T,A G,M,O,T G,M,O,T | N N B A | P P | J J | A A A A
”;
w) in rubriek 2.2.5, e), 1°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
x) in rubriek 2.2.5, f), 1°, wordt in de kolom “Vlarebo” de letter “A” opgeheven;
y) in rubriek 2.3 wordt de zin “Het verbranden en meeverbranden van afvalstoffen al of niet met terugwinning van energie en/of stoffen, alsook het reinigen van recipiënten door uitbranden, zijn gerangschikt onder deze rubriek 2.3.” vervangen door de zin “Het verbranden en meeverbranden van afvalstoffen alsook het reinigen van recipiënten door uitbranden zijn ingedeeld onder deze rubriek 2.3., ook als die handeling als een nuttige toepassing (terugwinning van energie en/of stoffen) wordt beschouwd.”;
z) in rubriek 2.3.3, a), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-981413ab8d99dbfcf43acfdd (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
aa) in rubriek 2.3.4 wordt het tweede lid vervangen door wat volgt:
“Uitzondering:
De volgende activiteiten zijn niet ingedeeld:
1. het verbranden van de hierna vernoemde stoffen in toestellen, voor de verwarming van woonverblijven en werkplaatsen, in sfeerverwarmers en gelijksoortige toestellen met een nominaal thermisch vermogen van maximaal 300 kW: onbehandeld houtafval met een watergehalte van maximaal 20%, uitgezonderd zaagsel, krullen, schaafsel, stof en spanen;
2. het maken van vuur in open lucht indien nodig bij het beheer van bossen, als beheersmaatregel, als fytosanitaire maatregel of als onderdeel van een wetenschappelijk experiment, in overeenstemming met de bepalingen van het Bosdecreet van 13 juni 1990;
3. het maken van vuur in open lucht in natuurgebieden, als beheermaatregel, wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als fytosanitaire maatregel;
4. de verbranding in open lucht van plantaardige afvalstoffen afkomstig van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als dat vanuit fytosanitair oogpunt noodzakelijk is;
5. het verbranden van droog onbehandeld hout bij het maken van een open vuur;
6. het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7. het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 7 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten;
8. het verbranden van droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen.”;
bb) in rubriek 2.3.4.1, g), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
cc) in rubriek 2.3.4.1, i), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
4° in de rubrieken 3.4 en 3.6.3 wordt tussen het eerste lid en punt 1° telkens een lid ingevoegd, dat luidt als volgt:
“opmerking: indien het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van titel II van het VLAREM, wordt voor deze parameter de rapportagegrens gehanteerd.”;
5° in rubriek 4.1.1 wordt in de kolom “Vlarebo” de letter “O” opgeheven;
6° in rubriek 6 worden vanaf 1 juni 2015 de volgende wijzigingen aangebracht:
a) in de hoofding wordt het woord “Brandstoffen” vervangen door de woorden “Brandstoffen en brandbare vloeistoffen”;
b) in rubriek 6.2 wordt de zinsnede “(gebieden bepaald volgens de begrippen van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen)” vervangen door de zinnen “De gebieden, vermeld in deze rubriek, betreffen de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning.”;
c) er worden een rubriek 6.4 en 6.5 toegevoegd, die luiden als volgt:
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-dfcae8c1ac2cec15bba1487f (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
“
6.4. | Opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
2° | Meer dan 50.000 l tot en met 5.000.000 l | 2 | | | | | A*
3° | Meer dan 5.000.000 l | 1 | | B | | | B*
6.5. | Brandstofverdeelinstallaties voor motorvoertuigen, zijnde installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen bestemd voor de voeding van de erop geïnstalleerde motor(en):
1° | Inrichtingen voor de verdeling van vloeistoffen, vermeld in rubriek 17.3.2.1.1. of 6.4., met maximaal 1 verdeelslang | 3
2° | Inrichtingen voor de verdeling van vloeistoffen, vermeld in rubriek 17.3.2.1., 17.3.2.2. of 6.4., met maximaal 2 verdeelslangen waarmee uitsluitend eigen bedrijfsvoertuigen worden bevoorraad | 2
3° | Overige inrichtingen | 1 | | B | | | B
“;
7° in rubriek 9 worden de volgende wijzigingen aangebracht:
a) onder het opschrift “Dieren” worden de volgende zinnen toegevoegd:
“De gebieden, vermeld in deze rubriek, betreffen de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder “woongebied met landelijk karakter” de subcategorie van gebiedsaanduiding “gebied voor wonen en landbouw” verstaan.”;
b) de zinsnede “(gebieden bepaald volgens de begrippen van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen)” wordt telkens opgeheven;
c) in rubriek 9.4 worden de volgende wijzigingen aangebracht:
i) het opschrift wordt vervangen door wat volgt:
“Zoogdieren, andere dan vermeld onder de rubrieken 9.2.2°, a) en e), 9.6., 9.7., 9.8. en 9.9.”;
ii) in punt 3 wordt het woord “inheemse” telkens opgeheven en worden de woorden “paarden, koeien, runderen” vervangen door de woorden “paarden en runderachtigen”;
d) in rubriek 9.5 worden de volgende wijzigingen aangebracht:
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9459217f05780092264fd9a3 (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
i) het woord “inheemse” wordt opgeheven;
ii) aan rubriek 9.5 worden de volgende rijen toegevoegd:
“
| d) een gemengde inrichting die reeds valt onder punt a), b), of c), met onder andere als onderdeel een intensieve pluimveehouderij met meer dan 40.000 plaatsen voor pluimvee | 1 | X | N | | J,R
| e) een gemengde inrichting die reeds valt onder punt a), b), of c), met onder andere als onderdeel intensieve varkenshouderij met meer dan: 1° 2.000 plaatsen voor mestvarkens van meer dan 30 kg 2° 750 plaatsen voor zeugen | 1 | X | N | | J, R
”;
e) in rubriek 9.6 worden tussen het woord “rubrieken” en de bepaling “9.7” de woorden “9.2.2°, a) en e), en” ingevoegd;
f) in rubriek 9.7 wordt het woord “inheemse” opgeheven en worden tussen het woord “rubrieken” en de woorden “9.8 en 9.9” de woorden “9.2.2°, a), en e),” ingevoegd;
g) in rubriek 9.8 wordt het woord “Pelsdieren” vervangen door de woorden “Pelsdieren, andere dan deze vermeld onder rubrieken 9.2.2.2°, a) en e)”;
h) rubriek 9.10 wordt opgeheven;
8° in de rubriek 10.1.2°, a), 10.1.2°, b), 10.1.3°, a), 10.1.3°, b), 10.2.2°, a), 10.2.2°, b), 10.2.3°, a), 10.2.3°, b), 10.3.1° en 10.3.2°, wordt in de kolom “Vlarebo” de letter “O” telkens opgeheven;
9° in de rubriek 11 worden de volgende wijzigingen aangebracht:
a) in de rubrieken 11.1.1°, a), 11.1.1°, b), en 11.2.1°, a), wordt in de kolom “Vlarebo” de letter “O” telkens opgeheven;
b) in de rubriek 11.2.1°, b), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
10° in de rubriek 12.1 worden de volgende wijzigingen aangebracht:
a) in de eerste zin wordt de zinsnede “niet in rubrieken 20.1.5, 20.1.6 en 43.2” vervangen door de zinsnede “niet in rubrieken 20.1.5. en 20.1.6.”;
b) in de rubrieken 12.1.1°, a), en 12.1.1°, b), wordt in de kolom “Vlarebo” de letter “O” opgeheven;
11° in de rubrieken 13.2.2°, a), 13.2.2°, b), 13.2.3°, a), 13.2.3°, b), en 13.3 wordt in de kolom “Vlarebo” de letter “O” opgeheven;
12° in de rubriek 15.5 worden de volgende wijzigingen aangebracht:
a) tussen het opschrift “STANDAARDGARAGES EN CAROSSERIEBEDRIJVEN” en de woorden “Garages en/of carrosseriebedrijven die:” worden vanaf 1 juni 2015 de volgende zinnen ingevoegd:
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-eed427ed5e2544b3dfa33cc1 (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
het verdrag betreffende de grensoverschrijdende gevolgen van industriële ongevallen, ondertekend in Helsinki op 17 maart 1992;
93° “afdeling, bevoegd voor milieueffectrapportering”:
de afdeling Milieu-, Natuur- en Energiebeleid van het Departement, zoals thans bepaald met toepassing van artikel 10 van het besluit van de Vlaamse Regering van 10 oktober 2003 tot regeling van de delegatie van beslissingsbevoegdheden aan de hoofden van de departementen van de Vlaamse ministeries;
94° “ARBIS”:
koninklijk besluit van 20 juli 2001 houdende algemeen reglement op de bescherming van de bevolking, van de werknemers en het leefmilieu tegen het gevaar van de ioniserende stralingen.”;
95° “ingrijpende renovatie”:
renovatie waarvan de kosten hoger liggen dan 50 % van de investeringskosten voor een nieuwe vergelijkbare eenheid;
96° “kwalitatieve warmte-krachtkoppeling”:
warmte-krachtkoppeling die voldoet aan de voorwaarden voor kwalitatieve warmte-krachtkoppeling, gesteld in bijlage I bij het Energiebesluit van 19 november 2010;
97° “kosten-batenanalyse”:
een financieel-economische vergelijking tussen een installatie zonder benutting van restwarmte of aanwending van kwalitatieve warmtekrachtkoppeling en een gelijkwaardige installatie waarin restwarmte nuttig wordt gebruikt of die uitgebaat wordt als kwalitatieve warmtekrachtkoppeling, zoals beschreven in punt F19 van bijlage 4.B;
98° “aardgasopslag”:
de vaste drukhouders die dienst doen als buffer voor de opslag van aardgas of tot aardgaskwaliteit opgewaardeerd biogas, alsook de vaste drukhouders die dienst doen als aflaatreservoirs voor het aardgas of tot aardgaskwaliteit opgewaardeerd biogas bij aardgasafleverinstallaties;
99° “aardgasaflevereenheden (homecompressors)”:
traagvullende inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, zonder aardgasopslag, bestaande uit één compressor en een of meerdere afleverslang(en);
100° “aardgasafleverinstallaties”:
inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, andere dan aardgasaflevereenheden, bestaande uit een of meerdere compressor(en), een eventuele aardgasopslag, en één of meerdere aflevertoestellen;”;
3° er worden vanaf 1 juni 2015 een punt 101° tot en met 108° toegevoegd, die luiden als volgt:
101° ”CLP-verordening“:
verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 en haar wijzigingen;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7cb7485f37cde7f4bcd2e88d (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
102° “gevaarlijke producten”:
stoffen en mengsels als vermeld in artikel 3 van de CLP-verordening
103° “gevaarlijke gassen”:
samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
104° “brandbare vloeistoffen”:
vloeistoffen op basis van etikettering niet gekenmerkt door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C of vloeibare brandstoffen op basis van etikettering niet gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C.
105° “gevarenklasse”:
de aard van het fysische, gezondheids- of milieugevaar volgens de CLP-verordening;
106° “gevarencategorie”:
onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria volgens de CLP-verordening;
107° “gevarenpictogram”:
grafische voorstelling bestaande uit een symbool en andere grafische elementen zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het betrokken gevaar te verstrekken volgens de CLP-verordening;
108° "opslagplaats":
de ruimten of plaatsen in gebouwen, ondergronds of in open lucht, waarin de in dit reglement bedoelde gevaarlijke producten in vaste houders of in verplaatsbare recipiënten zijn opgeslagen in een hoeveelheid die het dagverbruik (24 uur) overschrijdt; hierbij wordt verstaan onder:
a) “vaste houders”: houders welke worden gevuld of bijgevuld op de plaats van gebruik;
b) “verplaatsbare recipiënten”: houders welke worden gevuld of bijgevuld op een plaats andere dan de plaats van gebruik;
worden niet als opslagplaats beschouwd:
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan en de pompen en buffervaten, gekoppeld aan de productie;
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-218c7035ec8812b27da51f98 (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
d) geïntegreerde brandstoftanks bij vast opgestelde motoren zoals bij aggregaten, pompen, noodgeneratoren, en dergelijke, met een maximale waterinhoud van 1000 l.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-f5edbf4cf09c958bc445c900 (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
| 1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | 3
| 2. | […]
| 3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 bij dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent. Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
| | 1° | tot en met 5 m3/h:
| | a) | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | 3
| | b) | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | 2 | M,T
| | 2° | van meer dan 5 m3/h tot en met 50 m3/h | 2 | M,T | | | A
| | 3° | van meer dan 50 m3/h | 1 | M | A | M2 | B
| 4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
| | 1° | […]
| | 2° | van meer dan 20 tot 500 inwonerequivalenten | 2 | M,T
| | 3° | met een capaciteit van 500 tot 100.000 inwonerequivalenten | 1 | M | A | M2 | O
| | 4° | met een capaciteit van 100.000 inwonerequivalenten of meer | 1 | M | A | M1 | A
| 5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | 3
| 6. 7. | […] een zelfstandige, geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer van de activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | 1 | M,X | A | M1 | A,S
”;
44° in rubriek 4.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
45° in rubriek 4.3, a), 3°, b), 3°, en c), 3°, wordt in kolom 6 de letter “P” opgeheven;
46° in rubriek 4.6, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M1”;
47° rubriek 5.1 wordt vervangen door wat volgt:
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-77f544353ce16e665b9a8413 (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
“
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | 1 | G,M | A | M2 | B
”;
48° rubriek 5.4 wordt opgeheven;
49° in rubriek 5.5 wordt in kolom 6 de letter “P” vervangen door de code “M1”;
50° in rubriek 6.1, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
51° in rubriek 6.2, 1°, b) en 2°, b), wordt aan kolom 6 de code “M2” toegevoegd;
52° rubriek 6.3 wordt opgeheven;
53° in rubriek 6.4, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
54° in de titel van rubriek 7 wordt de zinsnede “en 20.4” opgeheven;
55° rubriek 7.1 wordt vervangen door wat volgt:
“
7.1. | inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van: distillatie extractie solvatie menging met een jaarcapaciteit:
| 1° | tot en met 1000 ton | 3 | | | | B
| 2° | van meer dan 1000 ton tot en met 10.000 ton | 2 | G | | | B
| 3° | van meer dan 10.000 ton | 1 | G,M | A | M2 | B
”;
56° rubriek 7.2 tot en met 7.10 worden opgeheven;
57° in rubriek 7.11 wordt in kolom 6 de letter “P” telkens vervangen door de code “M1”;
58° rubriek 7.12 wordt opgeheven;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-808ae771f55caffc4c0af464 (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
59° in rubriek 7.13, 1° tot en met 4°, wordt aan kolom 6 de code “M1” toegevoegd;
60° in rubriek 7.14 wordt aan kolom 6 de code “M1” toegevoegd;
61° in rubriek 9.1, 1. wordt aan kolom 6 de code “M2” toegevoegd;
62° in rubriek 9.3, 1, d), wordt in kolom 5 de letter “N” opgeheven;
63° in rubriek 9.4, 1, d), 1° en 2°, wordt in kolom 5 de letter “N” opgeheven;
64° in rubriek 9.5, d) 1° tot en met 3°, wordt in kolom 5 de letter “N” opgeheven;
65° in rubriek 10.1, 3°, a) en b), wordt in kolom 6 de letter “E” opgeheven;
66° in rubriek 10.2, 3°, a) en b), wordt in kolom 6 de letter “E” opgeheven;
67° rubriek 10.3 wordt opgeheven;
68° in rubriek 11.1, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
69° in rubriek 12.1.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
70° in rubriek 12.1.2, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
71° in rubriek 12.4, 3°, a) en b), wordt in kolom 6 de letter “E” vervangen door de code “M2”;
72° er wordt een rubriek 12.6 toegevoegd, die luidt als volgt:
“
12.6. | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
| 1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 2
| 2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | | B | M2 | O
| 3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | M,X | A | M1 | O,S
”;
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging en de klasse.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Brandbare vloeistoffen | 3 | 1 augustus 1998 | 1 augustus 2000
In afwachting van dit algemeen onderzoek mogen de houders in werking worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek overeenkomstig artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.6.1.2.8 en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f246dbecdaaa85efcb04bbb9 (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing.
Het algemeen onderzoek als vermeld in artikel 5.6.1.2.8, §2 wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.2.8. en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-f9634dd5049db60a734833dd (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2.
```

### flemish-vlarem-ii-1995 p-5d2ef5fe76f7d45d0855075e (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-e1961126c2102ffaadb4764c (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-14bb781225c6837ce1709d66 (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-1b0bd9ce08a897a0098c7b03 (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
ART. 5.6.1.3.18. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (cited by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (context by lk-5397a8f6-f72c-4bb4-af76-12d57ccd4ba4, lk-558a7d6a-f87d-4295-a95d-6ff805e4655e)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (context by lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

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

### flemish-vlarem-ii-1995 p-8a03fb132ad38e2ea968c673 (context by lk-55534ae7-b580-4699-9eee-cdc696f70be2)

```text
§3. De lege recipiënten worden binnen hun respectieve stockeringszones opgeslagen op een hiervoor voorbehouden plaats die als dusdanig duidelijk is aangegeven.
```

### flemish-vlarem-ii-1995 p-8fe9356377841d6e67e8801d (cited by lk-55534ae7-b580-4699-9eee-cdc696f70be2)

```text
§4. De stockeringszones worden aangegeven door middel van wanden, veiligheidsschermen, markeringen op de grond, kettingen of vaste afbakeningen op 1 m hoogte. Als de opslagplaats zich in een gebouw of op een plaats bevindt dat/die voor het publiek vrij toegankelijk is, wordt deze opslagplaats of de stockeringszones afgesloten met een hekwerk van onbrandbaar materiaal van ten minste twee meter hoogte, of worden de recipiënten opgeslagen in afsluitbare metalen kooien.
```

### flemish-vlarem-ii-1995 p-60ef837594079c0fe21bc77b (context by lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
§5. In de opslagplaatsen en in de zones die begrensd zijn door de veiligheidsafstanden en de schermen, vermeld in artikel 5.17.3.2.4, is het verboden enige overtappingsoperatie uit te voeren.
```

### flemish-vlarem-ii-1995 p-6e03e56d50c8a497c5ab9568 (cited by lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
§2. Het scherm heeft een hoogte van minimaal 2 m en overschrijdt de maximale hoogte van de opgeslagen recipiënten met minimaal 0,5 m.
```

### flemish-vlarem-ii-1995 p-b5d8db85054efe8ad7c1ca11 (cited by lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
ART. 5.17.3.2.3. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-a0607c44cfb492fa8d2966c4 (context by lk-55534ae7-b580-4699-9eee-cdc696f70be2)

```text
§1. Als er in de inrichting gassen gerangschikt in verschillende groepen, vermeld in artikel 5.17.3.1.1, §4, worden opgeslagen, wordt de opslagplaats verdeeld in verschillende stockeringszones, waarbij in elke stockeringszone enkel gassen gerangschikt in eenzelfde groep mogen worden gestockeerd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Tussen deze verschillende stockeringszones bestaan minimum de afstanden, vermeld in artikel 5.17.3.2.4.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-61d820967dd0edbe4959f799 (context by lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
“;
e) vanaf 1 juni 2015 wordt in punt 2° het punt q) opgeheven;
f) vanaf 1 juni 2015 worden in punt 2°, v), de woorden “samengeperste, vloeibaar gemaakte of in oplossing gehouden” vervangen door het woord “gevaarlijke”;
13° in de rubriek 16 worden de volgende wijzigingen aangebracht:
a) de hoofding “Gassen” wordt vanaf 1 juni 2015 vervangen door de hoofding “Behandelen van gassen”;
b) de rubriek 16.4 wordt vanaf 1 juni 2015 vervangen door wat volgt:
“
16.4. | Inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van deze vermeld in rubriek 16.9., met:
1° | gevaarlijke gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | 1 | | B | | J
2° | andere dan gevaarlijke gassen, vermeld in punt 1° | 2
Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meerdere van de gevarenpictogrammen GHS01 t.e.m. GHS09, als etiketteringselement op het etiket, of b) het voorkomen van een of meerdere van de gevarenpictogrammen GHS01 t.e.m. GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
“;
c) de rubriek 16.7 wordt vanaf 1 juni 2015 opgeheven;
d) de rubriek 16.8 wordt vanaf 1 juni 2015 opgeheven;
e) rubriek 16.9 wordt vervangen door wat volgt:
“
Rubriek | Omschrijving en Subrubrieken | Klasse | Bemer- kingen | Coördi- nator | Audit | Jaar- verslag | Vlarebo
16.9. | Aardgas:
a) | inrichting voor de bovengrondse opslag of overslag van aardgas met een opslagcapaciteit:
1° | tot en met 1000 m³ | 3
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-a47ca30f97fa288a2a5867a6 (cited by lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
2° | van meer dan 1000 m³ tot en met 10.000 m³ | 2 | A
3° | van meer dan 10.000 m³ | 1 | | A | E
b) | Ondergrondse aangelegde opslagplaatsen van aardgas | 1 | E,N | A | E | J
c) | Niet voor publiek toegankelijke aardgasaflevereenheden ("home compressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | 3
d) | Niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met. 3.000 l | 2A
e) | Inrichtingen voor de bevoorrading van motorvoertuigen met aardgas, andere dan deze vermeld in rubriek 16.9, c), en 16.9, d) | 1 | | B
f) | Commerciële winning van aardgas wanneer de gewonnen hoeveelheid meer dan 500.000 m³ aardgas per dag bedraagt | 1 | E,N | A | E | J
g) | Winning van andere dan in rubriek 16.9, f) vermelde gasvormige koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | E | J
“;
f) in de rubriek 16.12.2 wordt in de kolom “Jaarverslag” de letter “J” toegevoegd;
14° rubriek 17 wordt vanaf 1 juni 2015 vervangen door wat volgt:
“
17. | Gevaarlijke producten Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd, de stoffen en mengsels zoals bedoeld in de CLP-verordening. Als uitzondering hierop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht echter steeds onder deze rubriek. Deze aerosolen worden alleen ingedeeld in rubriek 17.1.1. en in voorkomend geval ook in rubriek 17.2. Met uitzondering van rubriek 17.2. vallen onder de toepassing van deze rubriek alleen die gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn van een gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van één of meerdere van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket, of b) het voorkomen van één of meerdere van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Uitgesloten van deze rubriek zijn de opslagplaatsen die vallen onder een van de volgende rubrieken: 1) rubriek 15.5. 2) rubriek 19.8. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door meerdere gevarenpictogrammen, geldt in rubriek 17.3. een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02 worden ingedeeld in rubriek 6.4. in plaats van in rubriek 17.3. De gebieden, vermeld in deze rubriek, betreffen de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet vervallen verkavelingsvergunning. Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder “industriegebied” de categorie van gebiedsaanduiding “bedrijvigheid” verstaan, met uitzondering van de volgende gebiedsaanduidingen die onder deze categorie vallen: - | specifiek regionaal bedrijventerrein voor kantoren; - | specifiek regionaal bedrijventerrein voor kleinhandel; - | buffer voor bedrijventerreinen
17.1. | Opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | Opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van deze vermeld in rubriek 48., met een gezamenlijke netto inhoud van:
| | 1° 300 liter tot en met 3000 liter | 3
| | 2° meer dan 3000 liter tot en met 30.000 liter | 2 | T
| | 3° meer dan 30.000 liter | 1 | T | B
17.1.2. | Opslagplaatsen voor gevaarlijke gassen met uitzondering van de opslagplaatsen vermeld in rubriek 17.1.1.
17.1.2.1. | Opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van deze vermeld in rubriek 48., met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten dienen te worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen worden eveneens niet meegeteld, wanneer het waterinhoudsvermogen van het recipiënt of van de aangeschakelde flessenbatterij minder dan 300 liter bedraagt
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f219cb895a697ce6b8ba942a (cited by lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
| 1° 300 liter tot en met 1000 liter | 3
| 2° meer dan 1000 liter tot en met 10.000 liter | 2 | T
| 3° meer dan 10.000 liter | 1 | T | B
| 17.1.2.2. | Opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd deze van drukvaten deeluitmakend van compressoren en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
| | 1° tot en met 3000 liter | 3
| | 2° van meer dan 3000 liter tot en met 10.000 liter | 2 | T
| | 3° van meer dan 10.000 liter | 1 | T | B
17.2. | Inrichtingen met risico’s voor zware ongevallen waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 actueel?betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken):
| 17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 6, delen 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel als vermeld in noot 4 bij bijlage 6, deel 1 en deel 2 noot: lagedrempelinrichting | 1 | G | A | P | J | B
| 17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 6, delen 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel als vermeld in noot 4 bij bijlage 6, deel 1 en deel 2 noot: hogedrempelinrichting | 1 | G | A | P | J | B
17.3. | Opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van deze vermeld in rubriek 17.1., 17.4. en rubriek 48. Opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Deze titel geeft een eerste indicatie van de draagwijdte van de subrubriek maar moet steeds nader gespecificeerd worden aan de hand van het betrokken gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | Ontploffingsgevaarlijke vloeistoffen en vaste stoffen. Opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering gekenmerkt door het gevarenpictogram GHS01 ( ) met een gezamenlijke opslagcapaciteit van:
| | 1° 10 kg tot en met 100 kg | 3
| | 2° meer dan 100 kg tot en met 1 ton | 2 | | | | | A
| | 3° meer dan 1 ton | 1 | G | B | P | J | B
17.3.2. | Brandgevaarlijke vloeistoffen en vaste stoffen. Opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering gekenmerkt door het gevarenpictogram GHS02 ( )
| 17.3.2.1. | Ontvlambare vloeistoffen van gevarencategorie 3
| | 17.3.2.1.1. Gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
| | 1° a) 5 ton tot en met 20 ton als de inrichting behoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
| | b) 100 kg tot en met 20 ton voor andere inrichtingen dan vermeld in punt a | 3
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ed79383e643e0786525a6705 (context by lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
80° rubriek 16.9 wordt vervangen door wat volgt:
“
16.9. | aardgas:
| a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
| | 1° | tot en met 1000 m³ | 3
| | 2° | van meer dan 1000 m³ tot en met 10.000 m³ | 2
| | 3° | van meer dan 10.000 m³ | 1 | | A | M2
| b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | 1 | E,N | A | M2
| c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | 3
| d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | 2
| e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2
”;
81° in rubriek 16.10 wordt in kolom 6 de letter “E” vervangen door de code “M2”;
82° in rubriek 16.11 wordt aan kolom 6 de code “M1” toegevoegd;
83° rubriek 16.12 wordt vervangen door wat volgt:
“
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
| 1° | koolstofdioxidestromen afvangen | 1 | N | A | M2
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-6b76a5a2028bb28b3cbfcbab (cited by lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
| 2° | koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | 1 | M,N,X | A | M1
| 3° | broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | 1 | N,Yk | A | M1
”;
84° in rubriek 17.1.1, 3° wordt aan kolom 6 de code “M2” toegevoegd;
85° in rubriek 17.1.2.1, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
86° in rubriek 17.1.2.2, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
87° in rubriek 17.2.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
88° in rubriek 17.2.2 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
89° in rubriek 17.3.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
90° in rubriek 17.3.2.1.1, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
91° in rubriek 17.3.2.1.2, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
92° in rubriek 17.3.2.2, 3°, a) tot en met c), wordt aan kolom 6 de code “M2” toegevoegd;
93° in rubriek 17.3.2.3, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
94° in rubriek 17.3.3, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
95° in rubriek 17.3.4, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
96° in rubriek 17.3.5, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
97° in rubriek 17.3.6, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
98° in rubriek 17.3.7, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
99° in rubriek 17.3.8, 3°, wordt in kolom 6 de letter “E” vervangen door de code “M2”;
100° in rubriek 18.1, 2°, wordt aan kolom 6 de code “M2” toegevoegd;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-a59478ae5af85e992e4151c5 (context by lk-55534ae7-b580-4699-9eee-cdc696f70be2, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
101° in rubriek 18.2, 2°, wordt aan kolom 6 de code “M2” toegevoegd;
102° in rubriek 18.4 wordt aan kolom 6 de code “M2” toegevoegd;
103° in rubriek 18.5 wordt aan kolom 6 de code “M1” toegevoegd;
104° in rubriek 18.6 wordt aan kolom 6 de code “M1” toegevoegd;
105° er wordt een rubriek 18.8 toegevoegd, die luidt als volgt:
“
18.8. | Winning, waaronder behandeling ter plaatse, zoals vergruizen, zeven, verrijking en veredeling, van de volgende ertsen op industriële schaal:
| 1° bauxiet, chroom, kobalt, koper, goud, ijzer, lood, lithium, mangaan, nikkel, palladium, platina, tin, wolfraam en zink | 1 | N,M,X | A | M1 | O,S
| 2° overige ertsen | 1 | N | A | M2 | O
”;
106° in rubriek 19.1, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
107° in rubriek 19.2, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
108° rubriek 19.4, 3°, wordt opgeheven;
109° in rubriek 19.4, 4°, wordt in kolom 6 de letter “P” vervangen door de code “M1”;
110° in rubriek 19.5, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
111° rubriek 19.7 wordt opgeheven;
112° in rubriek 19.9 wordt aan kolom 4 de letter “E” toegevoegd en wordt in kolom 6 de letter “P” vervangen door de code “M1”;
113° rubriek 20.1 wordt vervangen door wat volgt:
“
20.1. | energie-industrie (zie ook rubriek 6)
```

### flemish-vlarem-ii-1995 p-8ec21e11a4ba8fa5d05b60e3 (context by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen aangebracht :
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen vloeistof;
3° de gevarenpictogrammen;
4° het waterinhoudsvermogen van de houder.
De aanduidingen moeten duidelijk leesbaar zijn.
Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-725efafd3b85f63f3e659451 (cited by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
ART. 5.17.4.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-734d9dc076b33c99e85c211a (cited by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-da3757e6f797170f40884a2f (context by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l als deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
Het lekdetectiesysteem voor houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3.
```

### flemish-vlarem-ii-1995 p-3b54b1d97a35ba5f336799e0 (context by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-c5fd880d4397da222221ded9 (cited by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
§5. De houders worden met een ten minste 50 cm dikke laag aarde, zand of een ander aangepast inert materiaal bedekt.
Er worden maatregelen getroffen om de doorgang van motorvoertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-a636efc2cbda2bce2197cbb0 (context by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
ART. 5.17.4.2.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (cited by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (cited by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (context by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-8de4c898266316b00a8a4a4b (context by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-477abe92d5c5e8c01d510586 (cited by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-3db6330df5d8a3ab65656449 (context by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging, de aard van de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | Binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2002 | 1 januari 2003
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.2.8 en 5.17.4.2.9.
In afwijking van het eerste en derde lid, worden voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, van de indelingslijst en bestemd zijn voor de verwarming van gebouwen, het algemeen onderzoek en het corrosiviteitsonderzoek of in vervanging de controlemethode zoals beschreven in artikel 5.17.4.2.8,§3, een eerste maal uitgevoerd vóór 1 augustus 2002.
```

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (cited by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-80a4ef91bec1c10aedb66767 (cited by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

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

### flemish-vlarem-ii-1995 p-6c1a2b01b90144ea99275acf (context by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-435c3cb5be66d57deba089f5 (context by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-99891934c77ec615385ddb73 (cited by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (context by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (cited by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1c168efe819523938ba2b3a0 (context by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-97db46be26c67626b31370ac (context by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
ART. 270. (vanaf )
In artikel 5.17.3.20 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008,17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° in paragraaf 2 wordt het woord “indien” vervangen door het woord “nadat”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, worden de woorden “en gevuld met zand, schuim of een gelijkwaardig inert materiaal” opgeheven;
4° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen getroffen te worden voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en de voorkoming van bodem- en grondwaterverontreiniging.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-2a14804b3619a73ff3d62660 (cited by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
ART. 271. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:
“Afdeling 5.17.4. Gevaarlijke vaste stoffen en vloeistoffen
Subafdeling 5.17.4.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8790c31227e274e9fea28466 (context by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
Art. 5.17.4.1.1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bc688c7f6579dc8c51b30155 (context by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7dc5d8d52b58cae05b497935 (cited by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
§5. De houders worden met een ten minste 50 cm dikke laag aarde, zand of een ander aangepast inert materiaal bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-23bf2e83a9fc40201d540110 (context by lk-57c2dea0-9b94-479c-b9d7-76c8df163f2f)

```text
Art. 5.17.4.2.5. §1. De opslag in houders geplaatst in een groeve is alleen toegelaten in:
1° enkel- of dubbelwandige metalen houders die vervaardigd zijn volgens bijlage 5.17.2;
2° houders uit gewapende thermohardende kunststoffen die vervaardigd zijn volgens bijlage 5.17.2;
3° houders uit roestvrij staal die vervaardigd zijn overeenkomstig een code van goede praktijk die aanvaard is door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige;
4° een opslagsysteem dat naar voorkoming van bodem- of grondwaterverontreiniging toe dezelfde waarborgen biedt als voormelde houders; dit opslagsysteem wordt aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder; een kopie van het attest wordt door de exploitant bezorgd aan de afdeling,bevoegd voor milieuvergunningen.
```

### flemish-vlarem-ii-1995 p-c328e6a1f206d6273ca93e3a (context by lk-631cb25c-08b5-47ba-bf54-a2b19a0963be)

```text
§ 3. Controle en periodiek onderzoek
1° De in § 1 bedoelde sproeiinstallatie met haar toebehoren wordt tenminste om de maand op de goede werking getest door de exploitant of een door hem aangestelde deskundige. De testresultaten worden genoteerd in een notitieboek dat ter beschikking wordt gehouden van de toezichthouder alsmede van de erkende milieudeskundige belast met de in sub 2° vermelde controles.
2° De goede werking van de sproeiinstallatie met haar toebehoren wordt vóór de ingebruikname en vervolgens tenmin-ste jaarlijks gecontroleerd door een milieudeskundige in de discipline toestellen onder druk.
De erkende milieudeskundige stelt met betrekking tot elke uitgevoerde controle een verslag op waarin hij tenminste vermeldt:
a) de gedetailleerde opgave van de gedane nazichten, onderzoeken en beproevingen, welke hijzelf uitgevoerd heeft alsmede van de hierbij gedane vaststellingen;
b) het ondubbelzinnige besluit dat de sproei-installatie al of niet:
- voldoet aan onderhavige voorschriften alsmede aan alle andere eisen die de goede en veilige werking van de sproei-installatie moeten waarborgen;
- een conceptiefout of enig ander zichtbaar gebrek vertoont dat de goede werking van de sproei-installatie zou kunnen schaden.
3° Het vulcentrum mag slechts worden in gebruik genomen, respectievelijk verder worden geëxploiteerd, indien:
a) uit de sub 1° en sub 2° bedoelde onderzoeks- en controleresultaten blijkt dat de goede en veilige werking van de sproei-installatie is gewaarborgd;
b) de nodige maatregelen zijn getroffen om de vastgestelde tekorten binnen de in het controleverslag gestelde termijn te verhelpen en mits de nodige voorzorgsmaatregelen zijn getroffen om ondertussen dezelfde veiligheidseisen verder te waarborgen.
```

### flemish-vlarem-ii-1995 p-6d66d3ed0eafc753af596811 (cited by lk-631cb25c-08b5-47ba-bf54-a2b19a0963be)

```text
ART. 5.16.8.1. (vanaf 2017-02-23)
Deze afdeling is van toepassing op inrichtingen, ingedeeld in rubrieken 16.9.d en 16.9.e van de indelingslijst voor de verdeling van samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd samengeperst biogas.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt deze afdeling ook voor de aardgasafleverinstallaties die niet voor publiek toegankelijk zijn.
```

### flemish-vlarem-ii-1995 p-6873e88d0acf7e100b44219f (context by lk-631cb25c-08b5-47ba-bf54-a2b19a0963be)

```text
ART. 5.16.8.5. (vanaf 2017-02-23)
Afstandsregels
```

### flemish-vlarem-ii-1995 p-d9ca4d9dfdc7bdd575149e35 (context by lk-631cb25c-08b5-47ba-bf54-a2b19a0963be)

```text
§ 6. De tankzuil is uitgerust met een verdeelslang die :
1° een losbreekkoppeling heeft;
2° niet langer is dan 5 m en waarvan het buigzame deel bestaat uit één stuk;
3° een barstdruk heeft van minimaal 800 bar;
4° indien noodzakelijk voorzien is van een corrosiebestendige bewapening;
5° uitgerust is met een vulpistool dat :
a) pas na het aankoppelen aan de vulaansluiting van het motorvoertuig geopend kan worden;
b) bij het loskoppelen onmiddellijk en automatisch sluit;
c) alleen ontkoppeld kan worden als de overdruk in de koppeling volledig gereduceerd is. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het gas daarvoor automatisch afgelaten naar een aflaatreservoir om het bij een volgende tankbeurt te recupereren. Het aflaatreservoir wordt op onderdruk gebracht voor het tanken start. Als de elektrische voeding uitvalt, wordt het gas automatisch afgelaten naar het aflaatreservoir, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-18c96ad3ed01c7a7c7d2d13e (cited by lk-631cb25c-08b5-47ba-bf54-a2b19a0963be)

```text
ART. 5.16.8.7. (vanaf 2019-10-01)
Exploitatie van de aardgasafleverinstallatie
Uitsluitend recipiënten die conform de vigerende wetgeving dienstig zijn als brandstoftank voor de aandrijfmotor van motorvoertuigen op aardgas of tot aardgaskwaliteit opgewaardeerd biogas, mogen worden gevuld in de aardgasafleverinstallatie.
In de aardgasafleverinstallatie worden duidelijke instructies met pictogrammen, inbegrepen de aanduiding dat de tankzuil alleen bestemd is voor de bevoorrading van geschikte motorvoertuigen op aardgas of tot aardgaskwaliteit opgewaardeerd biogas, goed zichtbaar opgehangen voor de verbruiker.
Een motorvoertuig wordt pas bevoorraad als zijn motor stilgelegd is. De bepalingen van deze paragraaf worden duidelijk zichtbaar opgehangen.
De exploitant voorziet in een noodplan dat wordt afgestemd met de gemeentelijke veiligheidscel. Op de aardgasafleverinstallatie worden duidelijk de instructies van het noodplan voor de gebruiker opgehangen.
```

### flemish-vlarem-ii-1995 p-5288fc32d6655ed378e24459 (context by lk-631cb25c-08b5-47ba-bf54-a2b19a0963be)

```text
ART 5.16.9.1 (vanaf 2019-10-01)
Deze afdeling is van toepassing op inrichtingen, ingedeeld in rubriek 16.4, 1° van de indelingslijst voor de bevoorrading van motorvoertuigen met waterstof.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt deze afdeling ook voor de waterstofafleverinstallaties die niet voor publiek toegankelijk zijn.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-9ef11a901385f0cb4ddd4aab (context by lk-631cb25c-08b5-47ba-bf54-a2b19a0963be)

```text
ART 131. (vanaf 2019-10-01)
In artikel 5.16.8.3, eerste lid, en artikel 5.16.8.4, § 3, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt het woord "voertuig" vervangen door het woord "motorvoertuig".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-59a9677ba97274751a86571d (cited by lk-631cb25c-08b5-47ba-bf54-a2b19a0963be)

```text
ART 132. (vanaf 2019-10-01)
In artikel 5.16.8.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht:
1° in het tweede lid wordt het woord "voertuigen" vervangen door het woord "motorvoertuigen";
2° in het derde lid wordt het woord "voertuig" vervangen door het woord "motorvoertuig".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-63f1b29a0f46c0aace1f0f27 (context by lk-631cb25c-08b5-47ba-bf54-a2b19a0963be)

```text
ART 133. (vanaf 2019-10-01)
Aan hoofdstuk 5.16 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering 10 februari 2017, wordt een afdeling 5.16.9, die bestaat uit artikel 5.16.9.1 en artikel 5.16.9.2, toegevoegd, die luidt als volgt:
"Afdeling 5.16.9. Inrichtingen voor de bevoorrading van motorvoertuigen met waterstof
```

### flemish-vlarem-ii-1995 p-ac30620cb234643a5700ce14 (context by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
§ 2. De exploitant is ertoe gehouden een voldoende verzekering aan te gaan inzake burgerlijke aansprakelijkheid.
```

### flemish-vlarem-ii-1995 p-7b395f0fd83c866e1c5777d0 (cited by lk-6920ef08-db52-4e52-8b30-ff63560f004e)

```text
§ 3. Een afschrift van alle vergunningen waarover de inrichting beschikt en het goedgekeurde werkplan, worden, tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, in de inrichting ter beschikking gehouden van de toezichthouder. Het register en de resultaten en/of verslagen van de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit voorgeschreven metingen en analyses worden ter beschikking gehouden van de toezichthouder en van de Openbare Vlaamse Afvalstoffenmaatschappij en dat gedurende de volledige periode van de uitbating. Bij het beëindigen van de uitbating worden de registers bezorgd aan de Openbare Vlaamse Afvalstoffenmaatschappij.
```

### flemish-vlarem-ii-1995 p-b70820741ca5e660a7fa0f68 (context by lk-6920ef08-db52-4e52-8b30-ff63560f004e)

```text
ART. 5.2.1.9. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (context by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-a6f6c27e7fe7fd740188e995 (context by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
§5. Dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, worden verzameld, behandeld en afgevoerd overeenkomstig de voorschriften van verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-5df3a91da09e0d979d427f31 (cited by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-829ca3649e674234ee115dee (context by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
ART. 5.2.2.3ter.1. (vanaf 2014-10-04)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.3, e), 2.2.3, f), 2.3.3,a) en 2.3.7,d) van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d962927103e28698ba772ae8 (context by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
| e) | | 4° | | | | | meer dan 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 1 | O,T | N | | B
2.2.2. | opslag en mechanische behandeling van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen. Het is onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven. Het persen van papier, karton, textiel, kunststoffen, rubber en metaal in een perscontainer op de plaats van inzameling (containerpark) van die afvalstoffen wordt in deze context niet beschouwd als een behandeling van afvalstoffen.
2.2.2. | a) | | inerte afvalstoffen, met een opslagcapaciteit van:
2.2.2. | a) | | 1° | | | | | maximaal 1000 m3 | | | | | | 2 | O,T | | | A
2.2.2. | a) | | 2° | | | | | meer dan 1000 m3 | | | | | | 1 | O,T | B | M2 | A
2.2.2. | b) | | niet-gevaarlijke afvalstoffen uit 2.2.1.c, met een opslagcapaciteit van:
2.2.2. | b) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | b) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | c) | | niet-gevaarlijk schroot, met een opslagcapaciteit van:
2.2.2. | c) | | 1° | | | | | maximaal 10 ton | | | | | | 3 | | | | O
2.2.2. | c) | | 2° | | | | | meer dan 10 ton tot en met 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | c) | | 3° | | | | | meer dan 100 ton tot en met 500 ton | | | | | | 2 | O,T | B | | B
2.2.2. | | | 4° | | | | | meer dan 500 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | d) | | voertuigwrakken met een opslagcapaciteit van:
2.2.2. | d) | | | | | | | uitzonderingen:
2.2.2. | d) | | | | | | | 1° | | | | | ...
2.2.2. | d) | | | | | | | 2° | | | | | In afwijking van de algemeen geldende uitzondering, vermeld in rubriekstitel 2, is het demonteren, klieven, knippen, persen of zagen van voertuigwrakken op de plaats van de productie ingedeeld in deze rubriek 2.2.2.d).
2.2.2. | d) | | 1° | | | | | a)maximaal 25 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 3 | | | | O
2.2.2. | d) | | 1° | | | | | b) maximaal 5 ton voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 3 | | | | O
2.2.2. | d) | | 2° | | | | | a) meer dan 25 ton tot maximaal 100 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 2 | O,T | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c9e0fb7c6da089eb59498de1 (cited by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
2.2.2. | d) | | 2° | | | | | b) meer dan 5 ton tot maximaal 100 ton voertuigwrakken die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 2 | O,T | | | A
2.2.2. | d) | | 3° | | | | | meer dan 100 ton voertuigwrakken die al dan niet vloeistoffen of andere gevaarlijke onderdelen bevatten (afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten zijn alleen afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen. | | | | | | 1 | O,T | B | M2 | B
2.2.2. | e) | | scheepssloperijen en andere sloperijen dan de sloperijen, vermeld in c) en d) | | | | | | | | | | | 1 | O,T | B | M2 | B
2.2.2. | f) | | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
2.2.2. | f) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | f) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | A
2.2.2. | g) | | andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2.2.2. | g) | | 1° | | | | | maximaal 1 ton | | | | | | 2 | O,T
2.2.2. | g) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | O,T | A | M2 | B
| h) | | afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | | | | | | | | | | | 3
2.2.3. | opslag en biologische behandeling van: plantaardig materiaal dat vrijkomt bij een particulier of op een boerderij en dat wordt gecomposteerd bij respectievelijk die particulier of op die boerderij, is geen afvalstof als de geproduceerde compost uitsluitend bestemd is voor gebruik op de eigen percelen
2.2.3. | a) | | compostering van uitsluitend groenafval met:
2.2.3. | a) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ | | | | | | 3
2.2.3. | a) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | O,T | N
2.2.3. | a) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | b) | | compostering van groente-, fruit- en tuinafval (gft-afval) met:
2.2.3. | b) | | 1° | | | | | opslag- of composteerruimte, inclusief wijkcompostering, compostpaviljoen en dergelijke, van maximaal 25 m³ | | | | | | 3
2.2.3. | b) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | b) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | c) | | compostering van organisch-biologische bedrijfsafvalstoffen:
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-a2813122220ef653add589ed (context by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
2.2.3. | c) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ met uitsluitend bedrijfseigen uitgangsmateriaal | | | | | | 3
2.2.3. | c) | | 2° | | | | | andere opslag- of composteerruimte dan de opslag- en composteerruimte, vermeld in 1°, van maximaal 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | d) | | opslag en voorbehandeling van maaisel in afwachting van een nuttige toepassing met een opslagcapaciteit:
2.2.3. | d) | | 1° | | | | | tot en met 1000 m³ | | | | | | 3
2.2.3. | d) | | 2° | | | | | meer dan 1000 m³ | | | | | | 2 | O,T
2.2.3. | e) | | vergistingsinstallatie van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | | | maximaal 25 m3 | | | | | 2 | G,M,O,T, | B
2.2.3. | | | 2° | | | | | | meer dan 25 m3 | | | | | 1 | G,M,O,T | B | M2
2.2.3. | f) | | andere biologische behandelingsinstallaties van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | maximaal 25 m3 | | | | | | | 2 | G,M,O,T | B
2.2.3. | | | 2° | | | | meer dan 25 m3 | | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | g) | | biologische behandeling van gevaarlijke afvalstoffen | | | | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.4. | Dierlijke bijproducten worden beschouwd als afvalstoffen zoals vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Voor de toepassing van deze rubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011. Voor andere dierlijke bijproducten dan afvalstoffen: zie inzonderheid rubriek 45.18. Het composteren en vergisten van dierlijk afval valt onder de toepassing van rubriek 2.2.3. De verwijdering van krengen van gezelschapsdieren door begraving valt onder de toepassing van rubriek 2.3.12. De verwijdering van dierlijk afval door verbranding valt onder de toepassing van rubriek 2.3.4. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag valt onder de toepassing van rubriek 2.4.7. De bewerking en verwerking van dierlijke mest vallen onder de toepassing van de rubriek 28.3.
2.2.4. | 1° | | op- en overslag van dierlijke bijproducten | | | | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | 2° | | opslag en activiteiten van:
2.2.4. | | | a) | | | categorie 3-materiaal | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | | | b) | | | categorie 2-materiaal | | | | | | | | 1 | G,M,O,T | B | M2 | A
2.2.4. | | | c) | | | categorie 1-materiaal | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.5. | opslag en fysisch-chemische behandeling, al of niet in combinatie met een mechanische behandeling, van: Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, reduceren, regenereren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.3.2. uitzondering: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins,nabezinktanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-450bcef7eaa7ec2123293f4e (cited by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967; excerpt; retrieve the complete passage with source.passages)

```text
[... 1446 characters before]
e activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld. Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties). Gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen als gevaarlijke afvalstoffen zijn gedefinieerd. Niet-gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen niet als gevaarlijke afvalstoffen zijn gedefinieerd. Voor de begrippen verwijdering en nuttige toepassing gelden de definities van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan: 1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen; 2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd; 3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars. Deze uitzondering geldt ook niet voor dierlijke bijproducten die beheerd of geproduceerd worden door verwerkers van dierlijke bijproducten, maar is wel van toepassing voor dierlijke bijproducten die beheerd of geproduceerd worden door inzamelaars, handelaars of makelaars van dierlijke bijproducten; 4. de voorlopige opslag en het sorteren van afvalstoffen in het kader van de aanvaardingsplicht, de terugnameplicht of de vrijwillige terugname van lege verpakkingen of afgedankte goederen, bij de eindverkoper, tussenhandelaar, producent of invoerder van de goederen als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen; dit geldt eveneens voor wie in opdracht van de eindverkoper, tussenhandelaar, producent of invoerder instaat voor de levering van de goederen; 5. de op- en overslag van afval in gesloten containers, inclusief tankcontainers en cubitainers, in functie van multimodaal vervoer; 6. de opslag van afgedankte draagbare batterijen, zoals gedefinieerd in het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), op een inzamelpunt waar alleen eindgebruikers ze kunnen inleveren als dat gekoppeld is aan educatieve acties inzake preventies; 7. hergebruikcentra voor EEA waar uitsluitend afgedankte EEA die een visuele voorselectie op herbruikbaarheid hebben ondergaan, worden opgeslagen, gesorteerd, getest en, als dat nodig is, worden gereinigd of hersteld; 8. de opslag van heel kl
[... 4037 characters after]
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d7e58c62cdddecebd16b2acf (context by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
2.1.2. | d) | | | 2° meer dan 100 ton | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.2. | e) | | | meer dan 1 ton asbesthoudend afval (afval waarvan het totaalgehalte aan asbestvezels groter is dan het bepaalde in artikel 2.3.2.1, § 1, 5°, van het VLAREMA), bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.2. | f) | | | meer dan 1 ton afvalstoffen, bestaande uit al dan niet een combinatie van gemengde afvalstoffen, zoals bepaald in rubriek 2.1.1.b), mengsels van afvalstoffen, zoals bepaald in rubriek 2.1.1.b), en gevaarlijke afvalstoffen | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.3. | tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Bijbehorende beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek.
2.1.3. | 1° | | | | met een capaciteit van maximaal 10.000 m³ | | | | | | | | | 2 | O | N | | O
2.1.3. | 2° | | | | met een capaciteit van meer dan 10.000 m³ | | | | | | | | | 1 | O | N | | A
2.2. | opslag en nuttige toepassing van afvalstoffen Alle inrichtingen onder 2.2 zijn inrichtingen waarin handelingen gebeuren waardoor nuttige toepassing van het merendeel van de afvalstoffen mogelijk wordt. Het verbranden en meeverbranden van afvalstoffen, alsook het reinigen van recipiënten door uitbranden, zijn ingedeeld onder rubriek 2.3, ook als die handeling als een nuttige toepassing (terugwinning van energie of stoffen) wordt beschouwd.
2.2.1. | opslag en sortering van: Sorteren is de afvalstoffen manueel of met lichte gereedschappen soort bij soort voegen. Als het sorteren deel is van andere ingedeelde handelingen op afvalstoffen, valt 2.2.1 weg.
2.2.1. | a) | | inerte afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.1. | b) | | selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (recyclagepark) Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen. | | | | | | | | | | | 2 | O,T | | | A
2.2.1. | c) | | niet-gevaarlijke afvalstoffen, bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw- en sloopafval, met een opslagcapaciteit van (het betreft inrichtingen waar twee of meer afvalstromen van elkaar worden gescheiden)
| | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
| | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | B
| d) | | andere niet-gevaarlijke afvalstoffen, met een opslagcapaciteit van (het betreft inrichtingen die gericht zijn op het sorteren van één specifieke afvalstroom):
| d) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
| d) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | A
| e) | | gevaarlijke afvalstoffen, uitgezonderd de inrichtingen, vermeld in subrubriek 2.2.1, b), met een opslagcapaciteit van:
| e) | | 1° | | | | | maximaal 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 2 | O,T
| e) | | 2° | | | | | maximaal 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 2 | O,T
| e) | | 3° | | | | | meer dan 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 1 | O,T | A | M2 | B
```

### flemish-vlarem-ii-1995 p-f4cc19b34e925b0d99dc690f (context by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
§ 4. Bij overtreding van de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit overeenkomstig dit artikel opgelegde bijzondere voorwaarden kan de vergunningverlenende overheid, op advies van de afdeling Milieu, bevoegd voor de omgevingsvergunning voor inrichtingen van de 1ste klasse en van de afdeling Milieu, bevoegd voor de omgevingsvergunning en de gemeentelijke milieuambtenaar voor inrichtingen van de 2de klasse, een saneringsplan ter uitvoering opleggen overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit.
```

### flemish-vlarem-ii-1995 p-9779e79e83c4c2b503636ee1 (cited by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
ART. 5.2.1.8. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-eb67bfe8b0386b47b4a2c57d (cited by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
§ 1. De exploitant van de inrichting verwittigt tenminste tien dagen voor de geplande aanvangsdatum van de uitbating van de inrichting met een aangetekend schrijven de toezichthoudende overheid. Nieuwe inrichtingen of installaties mogen niet in gebruik worden genomen vooraleer de toezichthoudende overheid de inrichting of installatie heeft geïnspecteerd en zich ervan heeft vergewist dat aan de opgelegde milieuvoorwaarden wordt voldaan. Indien de toezichthouder vaststelt dat de naleving van de milieuvoorwaarden onvoldoende verzekerd is, kan hij de aanvang van de uitbating doen uitstellen.
```

### flemish-environment-technical-update-decree-2011-12-23 p-7b620b88577c79a5845b48a7 (context by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
Artikel 71 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 12 januari 1999, wordt vervangen door wat volgt :
« Art. 71. Overeenkomstig artikel 44 van het decreet van 28 juni 1985 betreffende de milieuvergunning, blijven vergunningen voor de exploitatie, de lozing van afvalwaters, de verwerking van afvalstoffen of voor de bescherming van grondwater, verleend vóór de inwerkingtreding van dit besluit, geldig voor de in het vergunningsbesluit bepaalde vergunningstermijn, tenzij deze vergunningstermijn verstrijkt na 1 september 2016. In dat laatste geval en bij onbeperkte vergunningstermijn vervallen deze vergunningen uiterlijk 1 september 2016.
Vergunningen verleend met toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer blijven geldig voor de vastgestelde termijn tot ten hoogste twintig jaar te rekenen vanaf 1 januari 1999. Ongeacht de vergunningstermijn, bepaald in het vergunningsbesluit, is de vergunning voor de verandering van een inrichting, verleend krachtens artikel 16, 27 of 43 van het decreet, geldig voor dezelfde vergunningstermijn als de termijn van de vergunning, vermeld in het eerste lid. In afwijking hiervan behoudt de vergunning voor de verandering van de inrichting haar oorspronkelijke vergunningstermijn indien in het vergunningsbesluit werd bepaald dat die termijn eerder verstrijkt dan de vergunningstermijn die op dat ogenblik gold voor de inrichting waarvoor de verandering toegelaten is.
Deze bepalingen laten het verval van de vergunning, vermeld in artikel 28 van het decreet, onverkort bestaan. ».
```

### flemish-environment-technical-update-decree-2011-12-23 p-09fdad6b2efdec3187c217c4 (cited by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
ART. 21. (vanaf 2012-03-31)
In bijlage 1 van het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning het laatst gewijzigd bij het besluit van de Vlaamse Regering van 14 januari 2011, worden de volgende wijzigingen aangebracht :
1° in de inleiding wordt de zinsnede « A = inrichting van klasse 2 waarvoor de in artikel 20, § 1 van titel I van het VLAREM bedoelde overheidsorganen » vervangen door de zinsnede « A = inrichting van klasse 2 waarvoor de overheidsorganen, vermeld in artikel 20, § 1, 1° en 2°, van titel I van het VLAREM, »;
2° in rubriek 2.1.3 wordt in de kolom bemerkingen de letter « N » telkens opgeheven;
3° aan rubriek 2.2.2 wordt een punt h) toegevoegd, dat luidt als volgt :
| h) afvalstoffen afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50 % van de stoffen na behandeling nuttig worden aangewend op de plaats van ontstaan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1 000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | 3
4° in rubriek 2.2.3, b), 1°, worden in de kolom bemerkingen de letters « O,T » opgeheven;
5° in rubriek 2.2.3 wordt punt c) wordt vervangen door wat volgt :
| c) compostering van organisch-biologische bedrijfsafvalstoffen
| 1° opslag en/of composteerruimte van maximaal 25 m3 uitsluitend bedrijfseigen uitgangsmateriaal | 3 | O,T
| 2° opslag en/of composteerruimte, andere dan deze bedoeld onder 1°, van maximaal 2 000 m3 | 2 | A,M,O,T | N | | | O
| 3° opslag en/of composteerruimte van meer dan 2 000 m3 | 1 | G,M,O,T | B | E | J | O
6° in rubriek 2.3.6, met uitzondering van punt c), 4), wordt in de kolom bemerkingen de letter « N » telkens opgeheven;
7° in rubriek 2.3.8, D4 tot en met D6, D8 tot en met D11 en D13 tot en met D16 wordt in de kolom bemerkingen de letter « N » telkens opgeheven;
8° in rubriek 2.3.9 wordt in de kolom bemerkingen de letter « N » telkens opgeheven;
9° in rubriek 2.3.10 wordt in de kolom bemerkingen de letter « N » opgeheven;
10° aan rubriek 2.3 wordt een subrubriek 2.3.12 toegevoegd, die luidt als volgt :
2.3.12 | Dierenbegraafplaatsen | 2 | O, W | N
11° in rubriek 3, opmerkingen, 2, b), wordt de zinsnede « voor zover de biologische afbreekbare organische belasting van dit afvalwater niet meer bedraagt dan 20 inwonersequivalenten » vervangen door de zinsnede « voor zover die niet meer bedraagt dan 600 m3/jaar »;
12° in rubriek 3, opmerkingen, 2, wordt punt g) opgeheven;
```

### flemish-environment-technical-update-decree-2011-12-23 p-573b1b020d5ce8dd72fff94d (context by lk-6920ef08-db52-4e52-8b30-ff63560f004e, lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967)

```text
13° in rubriek 3, opmerkingen, 3, wordt punt c) opgeheven;
14° in rubriek 3.2 wordt de zinsnede « met een biologisch afbreekbare organische belasting van meer dan 20 inwonersequivalenten » vervangen door de zinsnede « met een debiet van meer dan 600 m3/jaar »;
15° in rubriek 3.2 wordt punt 1° opgeheven;
16° in rubriek 3.6, 1, wordt de zinsnede « met een biologisch afbreekbare organische belasting van meer dan 20 inwonersequivalenten » vervangen door de zinsnede « met een debiet van meer dan 600 m3/jaar »;
17° in rubriek 3.6, 4, wordt punt 1° opgeheven;
18° rubriek 5.3 wordt vervangen door wat volgt :
5.3. | Opslagplaatsen, met uitzondering van deze bedoeld onder rubrieken 17 en 48, voor biociden van :
| 1° a) meer dan 0,5 ton tot en met 1 ton | 3
| b) Meer dan 1 ton tot en met 2 ton | 3 | | | | | A
| 2° meer dan 2 ton | 2 | G, T | | | | A
19° in rubriek 9.2 wordt in de kolom bemerkingen de letter « G » telkens opgeheven;
20° in rubriek 9.2, 2, wordt punt e) vervangen door wat volgt :
| e) alle hierna (*) vermelde uitheemse zoogdieren :
| 1° vanaf 20 tot en met 100 dieren | 3
| 2° van meer dan 100 dieren | 2 | | N
| (*) • Cynomys ludovicianus (zwartstaartprairiehond) • Tamias sibiricus (Aziatische gestreepte grondeekhoorn) • Tamias striatus (oostelijke wangzakeekhoorn) • Cricetulus barbarensis (Chinese dwerghamster) • Mesocricetus auratus (goudhamster) • Phodopus campbelli (Campbell's dwerghamster) • Phodopus roborovskii (Roborovskidwerghamster) • Phodopus sungorus (Dzjoengaarse dwerghamster) • Gerbillus spec. (echte renmuizen) • Meriones spec. (woestijnmuizen) • Acomys spec. (stekelmuizen) • Mus minutoides (Afrikaanse dwergmuis) • Chinchilla lanigera (chinchilla - kweekvormen) • Cavia porcellus (cavia) • Dolichotis patagonum (mara) • Octodon degus (degoe)
21° in rubriek 9.8 en rubriek 9.9 wordt in de kolom bemerkingen de letter « G » telkens opgeheven;
22° in rubriek 12.1 wordt punt 1° vervangen door wat volgt :
1° | a) 100 kW tot en met 300 kW, wanneer de inrichting behoort bij een noodgroep en volledig is gelegen in een industriegebied | 3 | | | | | O
| b) 100 kW tot en met 300 kW voor de andere dan de sub a) bedoelde gevallen | 2 | T | | | | O
```

### flemish-vlarem-ii-1995 p-8ebfced2e761c6e9bc7b8a58 (context by lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a)

```text
§ 3. Indien het volledige akoestische onderzoek, bedoeld in § 1, uitwijst dat het specifieke geluid in open licht voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden met minder dan 10 dB(A) overschrijdt, kan de vergunningverlenende overheid, op advies van de afdeling Milieu, bevoegd voor de omgevingsvergunning voor de inrichtingen van de 1ste klasse en van de afdeling Milieu, bevoegd voor de omgevingsvergunning en van de bevoegde gemeentelijke milieudienst voor inrichtingen van de 2de klasse, een saneringsplan ter uitvoering opleggen overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit.
```

### flemish-vlarem-ii-1995 p-e8448aba6c102db380061212 (cited by lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a)

```text
§ 4. Onverminderd de bepalingen van § 1, 2 en 3 wordt het specifieke geluid binnenshuis van bestaande inrichtingen van klasse 1 of 2 die een gemene muur en/of vloer hebben met bewoonde vertrekken zodanig beperkt dat de richtwaarden van bijlage 2.2.2 bij dit besluit zo goed mogelijk worden benaderd, rekening houdend met de bepalingen van artikel 4.5.1.1 en met gebruik van de beste beschikbare technieken.
Het specifieke geluid van de inrichting wordt gemeten in de bewoonde vertrekken, waarvan vensters en deuren gesloten zijn.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moet het specifieke geluid van de inrichting aan de bepalingen van deze paragraaf voldoen uiterlijk op 1 augustus 1997.
```

### flemish-vlarem-ii-1995 p-6944328d13c8ad2c885655ad (context by lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a)

```text
§ 5. Als het geluid in open lucht van een inrichting een incidenteel, fluctuerend, intermitterend of impulsachtig karakter vertoont, dan worden de in bijlage 4.5.5 bij dit besluit aangegeven richtwaarden toegepast op de toepasselijke waarde. De toepasselijke waarde is de in bijlage 4.5.4 bij dit besluit aangegeven richtwaarde voor de verschillende gebieden.
```

### flemish-vlarem-ii-1995 p-0b061f507b0a41faca9eaf0c (context by lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a)

```text
§ 1. De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken. Naargelang van de omstandigheden en op basis van de technologisch verantwoorde mogelijkheden volgens de beste beschikbare tech-nieken wordt hierbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie en/of -absorptie en/of -afscherming.
```

### flemish-vlarem-ii-1995 p-6d9444f521eefa692a5278f7 (cited by lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a)

```text
§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken.
```

### flemish-vlarem-ii-1995 p-45297ed4abecc1046b30513c (context by lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a)

```text
ART 4.5.7.0.1. (vanaf 2022-11-26)
Deze afdeling is van toepassing op de laad- en losverrichtingen met vrachtwagens bij inrichtingen die cumulatief aan de volgende voorwaarden voldoen :
1° de inrichting valt onder categorie 47.11 van het referentiekader voor de productie en de verspreiding van statistieken met betrekking tot economische activiteiten in Europa (NACE 2008). Deze categorie wordt omschreven als detailhandel in niet-gespecialiseerde winkels waarbij voedings- en genotsmiddelen overheersen;
2° de inrichting omvat een activiteit als vermeld in rubriek 16.3.2 van de indelingslijst;
3° de inrichting is uitgerust met een bedrijfseigen laad- en losplaats. Een bedrijfseigen laad- en losplaats is een specifieke plaats binnen de perceelsgrenzen van de inrichting die ingericht is voor het laden en lossen van goederen.
```

### flemish-vlarem-ii-1995 p-8b7ae6217e86f24e31c9bb9a (context by lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a)

```text
§ 3. De in de §§ 1 en 2 bedoelde milieu­audit vindt plaats op kosten van de exploi­tant. (ing. B.V.R. 26 juni 1996, art. 9, I: 3 juli 1996)]
```

### flemish-vlarem-ii-1995 p-22a96af34aa7779253a26a02 (cited by lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a)

```text
ART. 4.5.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-43a2c3799b69fe5f7930a825 (context by lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a)

```text
Artikel 4.4.7.2.4 tot en met 4.4.7.2.9 zijn, tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, van toepassing op inrichtingen die een van de volgende kenmerken vertonen :
1° een opslagcapaciteit voor stuivende stoffen van meer dan 5 000 m2 grondoppervlakte;
2° een over de drie voorgaande kalenderjaren gemiddelde overslaghoeveelheid van stuivende stoffen van meer dan 70.000 ton per jaar;
3° een in het komende kalenderjaar verwachte overslaghoeveelheid van stuivende stoffen van meer dan 70 000 ton per jaar.
```

### flemish-vlarem-ii-1995 p-9394f3dcd2d465bc22b58fdc (cited by lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a)

```text
ART. 4.5.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-4ce6a96f227813279c4c5d42 (context by lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a)

```text
§ 1. Indien volgens een beperkt akoestisch onderzoek een door de inrichting veroorzaakte overschrijding van de in bijlage 4.5.4, 4.5.5 en/of bijlage 2.2.2 bij dit besluit bepaalde richtwaarden wordt vastgesteld, kan de toezichthouder de exploitant(en) verplichten tot uitvoering van een volledig akoestisch onderzoek en dit op kosten van de exploitant(en).
Dit volledige akoestische onderzoek wordt uitgevoerd overeenkomstig bijlage 4.5.2 bij dit besluit en bepaalt de bijdrage van de inrichting of, in voorkomend geval, van elke inrichting tot voormelde overschrijding.
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-4ef0d29e748837a39c610a2c (context by lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a)

```text
ART 19. (vanaf 2017-02-23)
In artikel 4.4.7.2.10, § 2, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 januari 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-508f6b4595fb33da7d04b83c (cited by lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a)

```text
ART 20. (vanaf 2017-02-23)
In artikel 4.5.1.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 januari 1999, wordt paragraaf 2 vervangen door wat volgt :
" § 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3 en 4.5.4 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken.".
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-110d90c4f0db2bec88998a8d (context by lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a)

```text
ART 21. (vanaf 2017-02-23)
In artikel 5.2.2.8.6, § 3, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 7 maart 2008, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-vlarem-ii-1995 p-f9c10cae8657cc8bda992cb0 (cited by lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
ART. 5.17.3.2.4. (vanaf 2015-06-01)
Scheidingsafstanden voor open en gesloten opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-2631623fb3c5a7b09c7133a0 (cited by lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
§1. Tussen een stockeringszone voor gassen gerangschikt in een welbepaalde groep van de groepen, vermeld in artikel 5.17.3.1.1, §4, enerzijds en de stockeringszones voor gassen gerangschikt in andere dan de groepen, vermeld in artikel 5.17.3.1.1, §4, alsmede de elementen, vermeld in bijlage 5.17.1, anderzijds, bestaat een minimale scheidingsafstand, uitgedrukt in m, zoals in bijlage 5.17.1 aangegeven. Afhankelijk van de opslagcapaciteit gelden overeenkomstig deze bijlage verschillende scheidingsafstanden.
De te hanteren scheidingsafstand tussen twee elementen is de grootste van de afstanden vermeld in de tabel van bijlage 5.17.1. (bijvoorbeeld 600 l gas gekenmerkt door gevarenpictogram GHS02 van groep 1 ten opzichte van 3000 l gas gekenmerkt door gevarenpictogram GHS03 van groep 3 geven twee meter scheidingsafstand voor groep 1 ten opzichte van groep 3 en tevens vijf meter voor groep 3 ten opzichte van groep 1; de in acht te nemen minimumafstand is in dit geval dus vijf meter).
```

### flemish-vlarem-ii-1995 p-85fb285e0fb4d786b5312277 (cited by lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
§2. De scheidingsafstanden, vermeld in pargaraaf 1, mogen verminderd worden door de constructie van een veiligheidsscherm, op voorwaarde dat de afstand, die horizontaal omheen dit scherm wordt gemeten, tussen de beschouwde stockeringszone en voornoemde zones en elementen, gelijk is aan of meer bedraagt dan de in minimale scheidingsafstanden, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-33beaf826a54583fdf10ff9f (context by lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
ART. 5.17.3.2.5. (vanaf 2015-06-01)
Bouw van de open opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-950dbf47c240ce4bd0e433d0 (cited by lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
§1. Het veiligheidsscherm is ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficiënt heeft. Voor de opslagplaatsen in open lucht tot en met een waterinhoud van 10.000 l volstaat een dicht en onbrandbaar scherm.
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-691f6a9b1154ac250f77b9fa (context by lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
§2. Alle aangeduide scheidingsafstanden zijn uitgedrukt in meter.
A. Scheidingsafstanden voor opslagplaatsen voor aerosolen
Afstand | groep 1 | groep 2 | groep 3 | groep 4
limieten eigendom | 1) 3 | 7,5 | 2 | 2
limieten eigendom | 2) 5 | 7,5 | 2 | 2
limieten eigendom | 3) 7,5 | 7,5 | 2 | 2
lokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2
opslag brandbare stoffen | 5 | 5/2* | 5 | 0
opslag brandbare vloeistoffen bovengronds | 5 | 5/2* | 5 | 0
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 bovengronds | 7,5 | 7,5/2* | 7,5 | 0
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 ondergronds | 2 | 0 | 2 | 0
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS03 bovengronds | 7,5 | 0 | 0 | 0
Opslag van gevaarlijke gassen in verplaatsbare recipiënten | 2 | 2 | 2 | 2
tank vloeibare zuurstof | 1) 5 | 2 | 2 | 2
tank vloeibare zuurstof | 2) 7,5 | 2 | 2 | 2
tank vloeibare zuurstof | 3) 7,5 | 2 | 2 | 2
tank vloeibare stikstof of argon | 2 | 2 | 2 | 2
tank vloeibare waterstof | 1) 5 | 7,5/2* | 7,5 | 2
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-e3e01938b5fe3a1c359a0a06 (cited by lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
tank vloeibare waterstof | 2) 7,5 | 7,5/2* | 7,5 | 2
tank vloeibare waterstof | 3) 7,5 | 7,5/2* | 7,5 | 2
· de onder 1) vermelde minimumafstand geldt voor opslagcapaciteiten tot en met 3.000 l;
· de onder 2) vermelde minimumafstand geldt voor opslagcapaciteiten van meer dan 3.000 l tot en met 10.000 l;
· de onder 3) vermelde minimumafstand geldt voor opslagcapaciteiten van meer dan 10.000 l.
De voormelde opslagcapaciteiten betreffen de netto-inhouden van de aerosolen van de groep of de subgroep en niet van het totaal van de opgeslagen aerosolen.
* de eerste afstand geldt voor acuut toxische gassen van gevarencategorie 1; de tweede afstand geldt voor de overige gevarencategorieën van groep 2
B. Scheidingsafstanden voor opslagplaatsen voor gassen in verplaatsbare recipiënten
Afstand | groep 1 | groep 2 | groep 3 | groep 4
groep 1 | - | 5 / 0 ** | 1) 2 / 5 * | 0
groep 1 | - | 5 / 0 ** | 2) 5 | 0
groep 1 | - | 5 / 0 ** | 3) 7,5 | 0
groep 2 | 5 / 0 ** | - | 0 | 0
groep 3 | 1) 2 / 5 * | 0 | - | 0
groep 3 | 2) 5 | 0 | - | 0
groep 3 | 3) 7,5 | 0 | - | 0
groep 4 | 0 | 0 | 0 | -
limieten eigendom | 1) 3 | 7,5 | 2 | 2
limieten eigendom | 2) 5 | 7,5 | 2 | 2
limieten eigendom | 3) 7,5 | 7,5 | 2 | 2
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-10fad79515353d4647bd3442 (cited by lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
lokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2
opslag brandbare stoffen | 5 | 5/ 2 ** | 5 | 2
opslag brandbare vloeistoffen bovengronds | 5 | 5/ 2** | 5 | 2
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02bovengronds | 7,5 | 7,5/ 2** | 7,5 | 2
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 ondergronds | 2 | 0 | 0 | 0
tank vloeibare zuurstof | 1) 5 | 2 | 2 | 2
tank vloeibare zuurstof | 2) 7,5 | 2 | 2 | 2
tank vloeibare zuurstof | 3) 7,5 | 2 | 2 | 2
tank vloeibare stikstof of argon | 2 | 2 | 2 | 2
tank vloeibare waterstof | 1) 5 | 7,5/ 2** | 7,5 | 2
tank vloeibare waterstof | 2) 7,5 | 7,5/ 2** | 7,5 | 2
tank vloeibare waterstof | 3) 7,5 | 7,5/ 2** | 7,5 | 2
· de onder 1) vermelde minimumafstand geldt voor opslagcapaciteiten tot maximum 1.000 l;
· de onder 2) vermelde minimumafstand geldt voor opslagcapaciteiten van meer dan 1.000 l tot en met 5.000 l;
· de onder 3) vermelde minimumafstand geldt voor opslagcapaciteiten van meer dan 5.000 l.
De voormelde opslagcapaciteiten betreffen de inhouden van de gasrecipienten van de groep of de subgroep en niet van het totaal van de opgeslagen gasrecipienten
* de afstand van 2 m geldt voor open opslagplaatsen en de afstand van 5 m geldt voor gesloten opslagplaatsen voor gassen
** de eerste afstand geldt voor acuut toxische gassen van gevarencategorie 1; de tweede afstand geldt voor de overige gevarencategorieën van groep 2
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-ed5043d2ae17b4de0d109a53 (context by lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
C. Scheidingsafstanden voor opslagplaatsen voor vaste, ongekoelde gasreservoirs, andere dan voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan
Afstand | groep 1 | groep 2 | groep 3 | groep 4
groep 1 | - | 0 | 1) 5 | 0
groep 1 | - | 0 | 2) 5 | 0
groep 1 | - | 0 | 3) 7,5 | 0
groep 2 | 0 | - | 0 | 0
groep 3 | 1) 5 | 0 | - | 0
groep 3 | 2) 5 | 0 | - | 0
groep 3 | 3) 7,5 | 0 | - | 0
groep 4 | 0 | 0 | 0 | -
limieten eigendom | 1) 3 | 7,5 | 2 | 2
limieten eigendom | 2) 5 | 7,5 | 2 | 2
limieten eigendom | 3) 7,5 | 7,5 | 2 | 2
lokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2
opslag brandbare stoffen | 5 | 2 | 5 | 2
opslag brandbare vloeistoffen bovengronds | 5 | 2 | 5 | 2
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 bovengronds | 7,5 | 2 | 7,5 | 2
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02ondergronds | 2 | 0 | 0 | 0
```

### flemish-vlarem-ii-1995 p-573066ce750d2ea496e6145b (context by lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
§3. De volgende voorschriften worden met betrekking tot de opslag van gassen in acht genomen:
1° de gassen mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen;
2° de nodige voorzorgsmaatregelen worden getroffen om te vermijden dat gassen met elkaar of met andere stoffen in contact komen waarbij ofwel:
a) gevaarlijke chemische reacties kunnen plaatsvinden;
b) gassen met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
c) gassen samen ontploffingen of branden kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-8a613ed7a2e04360c2a3b4c6 (cited by lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
§4. Voor de toepassing van deze afdeling worden de gevaarlijke gassen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:
1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: gassen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: gassen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere gassen, die niet vermeld zijn in groep 1 tot en met groep 3.
```

### flemish-vlarem-ii-1995 p-7c85f0e9aabdb92f84780e21 (context by lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
ART. 5.17.3.1.3. (vanaf 2015-06-01)
De voorschriften, vermeld in deze afdeling, inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming blijven de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-413d303d90b835340bfb52eb (context by lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae)

```text
| | 2° meer dan 20 ton tot en met 500 ton | 2 | | | | | A*
| | 3° meer dan 500 ton | 1 | | B | | | B*
| | 17.3.2.1.2. Overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
| | 1° 100 kg tot en met 10 ton | 3
| | 2° meer dan 10 ton tot en met 200 ton | 2 | | | | | A
| | 3° meer dan 200 ton | 1 | | B | | | B
| 17.3.2.2. | Ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
| | 1° a) 50 kg tot en met 2 ton, als de inrichting volledig is gelegen in industriegebied | 3
| | b) 50 kg tot en met 1 ton, als de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied | 3
| | 2°
| | a) meer dan 2 ton tot en met 50 ton, wanneer de inrichting volledig is gelegen in industriegebied b) meer dan 1 ton tot en met 50 ton, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied | 2 2 | | | | | A* A*
| | 3° meer dan 50 ton | 1 | | B | | | B*
| 17.3.2.3. | Overige brandgevaarlijke vloeistoffen en vaste stoffen niet vermeld in rubriek 17.3.2.1. en 17.3.2.2. met een gezamenlijke opslagcapaciteit van:
| | 1° a) 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied b) 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied | 3 3
| | 2° a) meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied b) meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied | 2 2 | | | | | A* A*
| | 3° meer dan 50 ton | 1 | | B | | | B*
17.3.3. | Oxiderende vloeistoffen en vaste stoffen. Opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering gekenmerkt door het gevarenpictogram GHS03 ( ) met een gezamenlijke opslagcapaciteit van:
| 1°
| a) 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | 3
| b) 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied | 3
```

### flemish-vlarem-ii-1995 p-06a6caea1ef42406a007a563 (context by lk-6cae08b9-956e-4fab-a251-ef0fc36b81d4)

```text
§5. De gesloten opslagplaatsen zijn zodanig opgevat dat een doelmatige verluchting verzekerd is. Openingen die een verbinding met de buitenlucht geven, zijn zowel kort bij de vloer als in het bovenste gedeelte van elk afzonderlijk compartiment van de opslagplaats aangebracht. Deze openingen zijn voorzien van onbrandbaar traliewerk of rooster. De plaats en grootte van de openingen dienen in functie van de opslagcapaciteit oordeelkundig bepaald.
```

### flemish-vlarem-ii-1995 p-e3c10cc98e4a645217a341a4 (context by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
De plaats van de peilputten alsook de kenmerken ervan (diepte, aard van de bodem enzovoort) worden vermeld op een plan dat ter beschikking blijft in de inrichting. Het lekdetectietoestel met kwantitatieve registratie moet in principe het verschil tussen het toevallige morsen van het opgeslagen product (afnemende concentratie na een piek) en een lek in de houder (stijgende concentratie) kunnen aanduiden. Om de herkomst van een lek zo goed mogelijk te kunnen lokaliseren, moeten de peilputten oordeelkundig rond elke houder worden aangebracht.
5.2. Lekdetectie in het grondwater
Als de grondwaterstand ongeveer gelijk is aan of hoger is dan de bodem van de uitgraving, zullen eventuele lekken van het opgeslagen product opgespoord kunnen worden aan de oppervlakte van de grondwatertafel.
Het grondwaterlekdetectiesysteem bestaat uit een peilbuis en een lekdetectiesysteem. De diameter van de peilbuis varieert van 50 tot 100 millimeter en de diepte in de laagste grondwatertafel bedraagt enkele tientallen centimeters.
Het zeefgedeelte van de peilbuis reikt van de bodem tot enkele tientallen centimeters boven de grondwatertafel.
Eventuele lekken van het product dat in de houder aanwezig is, zullen zich op de grondwatertafel verzamelen en afdrijven naar de peilbuis. Een lek dat in de peilbuis aanwezig is, kan automatisch of manueel worden gedetecteerd. Alleen een automatische detectie voldoet.
Het ontwerp, de constructie en het plaatsen van een grondwaterlekdetectiesysteem kan herleid worden tot de volgende zes stappen:
1° het bodemonderzoek van de opslagplaats;
2° de keuze van het monitorsysteem;
3° het ontwerp van het monitornetwerk;
4° de bouw en het plaatsen van de peilbuis;
5° de werking en het onderhoud van het monitorsysteem;
6° de interpretatie van de monitorgegevens.
Bij het verloop van die stappen moet rekening worden gehouden met de volgende opmerkingen:
1° het grondwaterlekdetectiesysteem is aangewezen als de grondwatertafel minstens de uitgraving evenaart. De peilbuis wordt geplaatst in de aanvulzone van de uitgraving. Het systeem is minder geschikt bij een te diepe grondwatertafel wegens het risico op een te grote lekverspreiding en een te lange detectietijd. Een te hoge stand van de grondwatertafel kan anderzijds het indringen in de peilbuis verhinderen. Het indringen van verontreinigingen in de peilbuis kan verhinderd worden door het afsluiten met een schroefdeksel. De hydraulische geleidbaarheid van het opvulmateriaal tussen de houder en de peilbuis moet groter zijn dan 0,01 centimeter/seconde (EPA) zodat een eventueel lek zo snel mogelijk de peilbuis bereikt. Peilbuizen worden bij voorkeur aangebracht in de richting van de grondwaterstroming. Als de stromingsrichting niet bekend is, worden peilbuizen aangebracht aan de vier zijden van de opslaghouder;
2° keuze van de sensor: de sensor wordt aangepast aan het opgeslagen product. De volgende principes (EPA) kunnen toegepast worden in het meetsysteem:
a) meetsystemen die steunen op het verschil in dichtheid tussen het grondwater en de lekvloeistof;
b) meetsystemen met een element waarvan de eigenschappen (bijvoorbeeld weerstand) veranderen door het lek;
c) systemen die het verschil meten in thermische geleidbaarheid;
3° omvang van het netwerk: het aantal peilputten wordt bepaald op basis van de hydrogeologische gegevens van de opslagplaats en van het aantal houders. Er moet rekening worden gehouden met vreemde bronnen en met bestaande ingegraven leidingen die een gemakkelijke weg kunnen vormen voor lekken;
```

### flemish-vlarem-ii-1995 p-54ff44ac08f26944db24fb6e (cited by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
4° constructie en plaatsing: de meest geschikte materialen voor een peilbuis zijn roestvast staal of PVC (EPA). De binnendiameter varieert tussen 50 en 100 millimeter.
De afmetingen van de filteropeningen moeten gekozen worden op basis van het opvulmateriaal (0,2 - 3,0 millimeter). De lengte van de filter wordt bepaald op basis van de hoogste en de laagste stand van de grondwatertafel. De filterbuis wordt omringd door aangepast proper poreus materiaal;
5° boven de filter wordt een dichte ringvormige stop aangebracht tussen de wand van de boorholte en de peilbuis. Voor die stop komen bentoniet of cement in aanmerking. De ruimte boven de ringvormige stop wordt verder tot aan de grondoppervlakte aangevuld met bentoniet. Bovenaan kan nog een beschermd deksel uit staal of pvc aangebracht worden om mechanische beschadiging te voorkomen;
6° werking en onderhoud: een regelmatig onderhoud van het monitorsysteem is noodzakelijk om vals alarm of gebrekkige werking te voorkomen. De ijking moet verricht worden door de constructeur in aanwezigheid van de erkende milieudeskundige;
7° interpretatie van de meetresultaten: vals alarm kan veroorzaakt worden door defecten in het netwerk, door verontreiniging die afkomstig is van het morsen bij overslag, door vroegere lekken of door lekken die afkomstig zijn van andere opslagplaatsen.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op lekdetectiesystemen die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen lekdetectiesystemen die vóór 1 januari 2025 gebouwd zijn, met uitzondering van de bepalingen rond het akoestische of visuele signaal, aan de bepalingen van bijlage 5.17.3, zoals van toepassing vóór 1 januari 2025.
Lekdetectiesystemen die gebouwd zijn vóór 1 januari 2025, die alleen een akoestisch of alleen een visueel signaal geven, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch en een visueel signaal, conform deze bijlage.
In afwijking van het vorige lid mogen lekdetectiesystemen bij particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die alleen een akoestisch of alleen een visueel signaal geven verder ingezet worden tot en met 31 december 2035. Uiterlijk 1 januari 2036 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch én een visueel signaal, conform deze bijlage.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
BIJLAGE 5.17.7. (vanaf 2025-01-01)
Bijlage 5.17.7. Bouw en controle van een systeem om overvulling te voorkomen; KWS-afscheiders en andere opvangsystemen
1. Algemeen
Veel verontreinigingen door gevaarlijke vloeistoffen of brandbare vloeistoffen worden veroorzaakt door morsen bij het vullen van houders. Om dat te voorkomen, bevat de reglementering algemene voorzorgsmaatregelen, zoals de verplichting dat de vuloperatie moet gebeuren onder het toezicht van de exploitant of zijn aangestelde.
Bij het vullen van houders kan verontreiniging ontstaan ten gevolge van onder andere:
1° een foutieve of onzorgvuldige aansluiting van de bevoorradende leiding, met morsen van gevaarlijke vloeistoffen of brandbare vloeistoffen als gevolg;
2° de overvulling van de houder;
3° het lekken van pompen of aansluitingen;
4° het falen van pompen of leidingen.
```

### flemish-vlarem-ii-1995 p-4f8b3198ac9d0c083b26ed41 (context by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
Door een geschikt systeem tegen overvulling aan te brengen op een houder, zal de vuloperatie tijdig gestopt kunnen worden, zodat het overvullen uitgesloten wordt. Er wordt benadrukt dat het systeem tegen overvulling een noodsysteem is dat menselijke fouten beperkt. Het systeem tegen overvulling mag geen systeem zijn om maximale vulling van de houder te verkrijgen. Bijgevolg zal bij een correcte vuloperatie het systeem tegen overvulling niet geactiveerd worden.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw van alle systemen tegen overvulling voor de opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, moet voor deze bijlage gebruikgemaakt worden van bijlage 5.17.2 en de volgorde die daarin vermeld wordt.
Het verkrijgen van een prototypekeuring ontslaat niet van andere wettelijke verplichtingen.
De bovenvermelde systemen moeten zodanig ontworpen en afgestemd worden dat een controle van de goede werking van de installatie mogelijk is vóór het starten van de vuloperatie.
Gezien het brand- en ontploffingsgevaar moet het systeem tegen overvulling voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
De maximale vullingsgraad (dat is de nuttige inhoud) van de houder wordt bepaald door de constructiecode die van toepassing is of die opgegeven is in de verklaring van conformiteit van de in serie gebouwde houder of in het verslag van de deskundige van het onderzoek van de afzonderlijk gebouwde houder.
Om overvulling te voorkomen, voorziet de reglementering in de plaatsing van een systeem tegen overvulling dat ingesteld moet worden op maximaal 95% van het nominale waterinhoudsvermogen als het gaat om een waarschuwingssysteem dat een akoestisch signaal geeft, of op maximaal 98% van het nominale waterinhoudsvermogen als het gaat om een beveiligingssysteem dat automatisch de vloeistoftoevoer zal afsluiten, als de houder de maximale vullingsgraad bereikt heeft.
Het nominale waterinhoudsvermogen van een houder is de berekende theoretische totale inhoud. Als het gaat om een houder met een conisch of bol dak, mag de inhoud van het dak niet meegerekend worden voor de bepaling van het nominale waterinhoudsvermogen tegenover dewelke de nuttige inhoud berekend moet worden.
Daarnaast moet rekening gehouden worden met het feit dat de nuttige inhoud of het nominale waterinhoudsvermogen om constructieredenen of normvereisten gelimiteerd kan zijn, onder andere om de volgende redenen:
1° de hoogte van de lekdetectieruimte bij dubbelwandige houders: in sommige gevallen is de hoogte van de buitenwand lager dan de hoogte van de binnenwand en is de houder dus niet volledig dubbelwandig;
2° de houder is voorzien van een overloop;
3° de norm laat maar een maximale vullingsgraad van 95% toe;
4° de sterkteberekening laat maar een lagere vulling toe.
Er moet ook rekening gehouden worden met de maximaal vergunde hoeveelheden en het nominale waterinhoudsvermogen, zoals opgenomen en toegestaan in de omgevingsvergunning.
Voor het vullen mag beginnen, moet de maximaal toegelaten toe te voegen hoeveelheid vloeistof van een houder voorafgaandelijk bepaald worden aan de hand van een geschikt niveaumetingssysteem en de eventueel bijbehorende peiltabel. Bijgevolg moet het vloeistofniveau in de houder beschikbaar zijn ter hoogte van de vulzone.
Een systeem tegen overvulling en een peilmeting zijn twee aparte, van elkaar onafhankelijke systemen.
De goede werking van het systeem tegen overvulling wordt jaarlijks getest door de exploitant of zijn aangestelde.
De controle van de goede werking van het systeem tegen overvulling maakt deel uit van het periodieke onderzoek door de erkende milieudeskundige, de bevoegde deskundige of de erkende technicus.
```

### flemish-vlarem-ii-1995 p-9f032c885f5f4c0eaf3a4c3f (context by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
originele einddatum prototypekeuring:
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging: van … tot …
geldigheidsgebied verlenging:
datum uitbreiding: van … tot …
geldigheidsgebied uitbreiding:
datum wijziging: van … tot …
geldigheidsgebied wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat het systeem tegen overvulling, gebouwd en onderzocht in de werkplaats in … (adres), conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- hoofdstuk 5.17;
- hoofdstuk 6.5;
- bijlage 5.17.7.
( *Schrap wat niet van toepassing is.)
De constructeur (met titel ondergetekende) De deskundige (handtekening)
Bijlagen: gebruikshandleiding met inbouw-, gebruiks- en onderhoudsaanwijzingen.
2.6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025.
Houders die gebouwd zijn vóór 1 januari 2025, met alleen een alarmfluit als systeem tegen overvulling, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 is de alarmfluit vervangen door een systeem tegen overvulling conform deze bijlage.
```

### flemish-vlarem-ii-1995 p-9ed01e47fe7b27bb9dc23111 (cited by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
In afwijking van het vorige lid mogen particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die gebouwd zijn vóór 1 januari 2025 verder gebruikmaken van louter een alarmfluit tot en met 31 december 2035.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
3. KWS-afscheiders en andere opvangsystemen
3.1. Algemeen
Omdat zelfs met al die voorzorgsmaatregelen lekincidenten niet uit te sluiten zijn, voorziet de reglementering in specifieke maatregelen om eventuele lekken zo goed mogelijk op te vangen en te verzamelen. Het meest geschikte middel daarvoor is al de verlaadoperaties (vullen van de houders, vullen van de tankwagens en bevoorrading bij de verdeelpompen) alleen te laten plaatsvinden op een vloeistofdichte standplaats. De vloeistofdichtheid kan verkregen worden door een kunststoffolie, een kleilaag of een evenwaardige afdichting onder de rijvloer aan te brengen. Een evenwaardige afdichting kan ook verwezenlijkt worden door de voegen tussen de tegels van de rijvloer vloeistofdicht te maken of door gebruik te maken van vloeistofdichte beton, vloeistofdichte asfalt of vloeistofdichte resistente coating. In beide gevallen moet in de nodige hellingen of greppels worden voorzien, zodat alle gemorste vloeistoffen afvloeien naar een opvangsysteem.
De opgevangen vloeistoffen worden verwijderd overeenkomstig de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen.
Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd. Tijdens de verlading worden rechtstreekse verbindingen met de openbare riolering voor afvoer van hemelwater of met oppervlaktewater afgesloten. Een koolwaterstofafscheider kan daarbij ook beschouwd worden als een ‘opvangsysteem’, met doorgaans voldoende capaciteit bij zones met beperkt risico. Bij grotere risico’s (bijvoorbeeld vullen van de tankwagen) is een uitgebreider opvangsysteem aangewezen, zoals een calamiteitenopvang. Een koolwaterstofafscheider is ook niet geschikt in combinatie met schuimblussing. Daarvoor is een calamiteitenopvang aangewezen.
Een calamiteitenopvang kan de volledige tankinhoud van de tankwagen of -wagon (tijdelijk) opvangen, hetzij in een afgelegen opvangvoorziening die zich niet in de vul- en loszone bevindt, hetzij door de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening.
De afgelegen opvangvoorziening is zo gedimensioneerd dat er geen overloop van vloeistof mogelijk is bij eventuele aankomst in de voorziening. De aanleg en de helling van de grond rondom de tankwagen of -wagon is zo dat lekkages van gevaarlijke of brandbare vloeistoffen alleen in de richting van de afgelegen opvangvoorziening geleid worden. Het traject van de accidentele stroom tussen de tankwagen of -wagon en de afgelegen opvangvoorziening kruist niet met een zone met open vuur en onderbreekt de toegangswegen tot de tanks niet.
Een andere manier om vloeistoffen op te vangen bij calamiteiten zoals een fatale tankbreuk is de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening. Dat kan door rond de los- of laadplaats in de nodige hellingen te voorzien of door een put aan te brengen onder de verlaadplaats van de tankwagen. Dat systeem bespaart plaats en kan om die reden interessanter zijn dan de afgelegen opvangvoorziening. Daarbij moet er wel bijzondere aandacht zijn voor het brandrisico en het risico op ongewenste chemische reacties.
In beide gevallen van calamiteitenopvang moeten het ruimtebeslag en de kostprijs afgewogen worden tegen het risico dat de volledige inhoud van de tankwagen vrijkomt. Het risico kan worden beperkt door onder andere preventieve maatregelen. In bepaalde gevallen waarbij zeer frequent grote hoeveelheden verladen worden (bijvoorbeeld installaties voor het vullen van tankwagens of - wagons bij op- en overslagbedrijven), en afhankelijk van de gevaareigenschappen van het product, kan het nodig zijn in een calamiteitenopvang voor de volledige inhoud van de tankwagen of -wagon te voorzien.
Bij overdekte vul- en loszones, waar geen hemelwater op de vloeistofdichte pistes kan komen, kan de capaciteit van het opvangsysteem beperkt worden.
3.2. KWS-afscheiders
Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders.
Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten.
3.2.1 Nominale afmeting van een KWS-afscheider
Om de goede werking van de KWS-afscheider te kunnen garanderen, wordt die aangepast aan de situatie waarin de KWS-afscheider gebruikt wordt. Als die te klein wordt gebouwd, zal er een risico op vervuiling van oppervlaktewateren of de riolering bestaan. Om die reden wordt rekening gehouden met een aantal parameters bij de berekening van de noodzakelijke nominale afmeting, zoals de hoeveelheid regen, het debiet van het effluent, de densiteit van de koolwaterstoffen en de aanwezigheid van substanties die de afscheiding kunnen vertragen (bijvoorbeeld detergent van een carwash).
Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar.
3.2.2. Installatie van een KWS-afscheider
```

### flemish-vlarem-ii-1995 p-4be669dc62386a80440ae33e (cited by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
Naast een correcte nominale afmeting is ook een correcte installatie van het grootste belang. De installatievoorschriften van de producent worden gerespecteerd.
Bij de installatie wordt ook rekening gehouden met het volgende:
1° het ondergrondse leidingwerk waardoor water loopt dat potentieel vervuild is met gevaarlijke vloeistoffen, voldoet aan de eisen van dit besluit;
2° aangezien KWS-afscheiders veelal enkelwandig zijn, worden ze conform de geldende normering binnen de daarin vastgelegde termijnen inwendig onderzocht op lekdichtheid en goede werking van de onderdelen. De installatie is zo geconstrueerd dat die onderzoeken uitgevoerd kunnen worden;
3° er wordt in een afname-/controlepunt voorzien waar op elk moment een monster van het effluent genomen kan worden;
4° KWS-afscheiders zijn uitgerust met een alarmsysteem.
3.2.3. Inspectie van een KWS-afscheider
De inspectie van de KWS-afscheider gebeurt overeenkomstig artikel 4.2.3.bis.4. en volgens de termijnen voor periodieke controles van dit besluit.
De enkelwandige KWS-afscheiders ondergaan minstens om de zes jaar tijdens het beperkte onderzoek een inwendig onderzoek door een deskundige om hun algemene toestand en lekdichtheid te controleren conform een code van goede praktijk. Dubbelwandige KWS-afscheiders die voorzien zijn van een sonore lekdetectie, een automatische afsluiter en een alarmsysteem, zijn vrijgesteld van dat inwendige onderzoek.
De exploitant registreert alle onderhoud en tussentijdse controles op de goede werking van de onderdelen (coalescentiefilter, afsluiter en dergelijke). Er wordt een logboek aangelegd waarin de reinigingsdata van de KWS-afscheider worden opgenomen, alsook de resultaten van de effluentmetingen ter hoogte van het afnamepunt.
De resultaten van die controles worden opgenomen in de verslagen van periodieke keuring.
De exploitant houdt de berekening van de nominale afmeting en de CE- prestatieverklaring ter beschikking van de deskundige die de indienststellingskeuring van de installatie uitvoert.
3.3. Andere opvangsystemen
KWS-afscheiders kunnen niet gebruikt worden voor hemelwater dat met andere stoffen dan koolwaterstoffen verontreinigd is, noch voor goed in water oplosbare koolwaterstoffen of voor koolwaterstoffen waarvan de dichtheid die van water benadert. In die gevallen wordt in alternatieven voor opvang voorzien.
Tijdens de verlaadoperatie is er geen rechtstreekse verbinding met de openbare riolering voor de afvoer van hemelwater of met oppervlaktewateren. De vloeistofdichte piste is voorzien van greppels, hellingen of opstaande randen voor opvang of afvoer van lekvloeistoffen. Alternatieven voor opvang op de piste zelf kunnen zijn: een piste die verbonden is met een calamiteitenopvang of de interne waterzuivering. Als de piste rechtstreeks in verbinding staat met de openbare riolering voor afvoer van hemelwater of met oppervlaktewateren, wordt die verbinding afgesloten vooraleer wordt gestart met de vuloperatie, zodat lekvloeistoffen niet in de riolering kunnen terechtkomen. Via een sluitkraan wordt de afvoer naar de riolering afgesloten ofwel automatisch, ofwel manueel met de nodige instructies om te verzekeren dat de lekvloeistoffen opgevangen worden.
Na het voltooien van de vuloperatie mag de afsluitkraan niet automatisch opnieuw geopend worden, maar alleen manueel, na controle op de aanwezigheid van vervuiling.
3.4 Overgangsbepaling
Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage.
```

### flemish-vlarem-ii-1995 p-e4620d838f664fc18710ea44 (context by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
ART 5.2.2.5bis.4. (vanaf 2025-06-02)
Afgedankte batterijen worden opgeslagen en verwerkt conform artikel 70, lid 1 tot en met lid 3, artikel 71, lid 1 tot en met lid 3, en bijlage XII van verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG.
Voor de opslag en verwerking van afgedankte lithiumbatterijen neemt de exploitant gepaste voorzorgs- en veiligheidsmaatregelen om de afgedankte batterijen te beschermen tegen blootstelling aan overmatige hitte, water, breken of andere fysieke schade, en om de risico’s op verhitting en brand te beheersen. De voorzorgs- en veiligheidsmaatregelen voldoen aan al de volgende voorwaarden:
1° ze zijn afgestemd op de activiteit;
2° ze zijn opgesteld in overleg met de hulpverleningszone of een onafhankelijke expert;
3° ze zijn minstens in overeenstemming met de voorschriften voor opslag en verwerking, vermeld in bijlage XII, deel A, van de voormelde verordening.
De voorzorgs- en veiligheidsmaatregelen, vermeld in het tweede lid, en de contactgegevens van de hulpverleningszone of de onafhankelijke expert, vermeld in het tweede lid, 2°, worden als document gevoegd bij het werkplan, vermeld in artikel 5.2.1.3 van dit besluit. Het document ligt ter inzage van de toezichthouder, en wordt geactualiseerd in geval van wijzigingen.
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (cited by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (cited by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (cited by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-fe78480dc4a2bd4933e81a44 (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.2. (vanaf 2015-06-01)
Inrichting opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-5e6c12d37dc06a8a44cb0ee7 (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.16. (vanaf 2017-02-23)
Inbedrijfstelling van de opslagplaatsen
De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-5aaf83faa9b0096411424869 (cited by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.17. (vanaf 2017-02-23)
Bestaande opslagplaatsen
De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:
1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige; deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht, tenzij de houder reeds bij de bouw door een erkend milieudeskundige werd nagezien en voorzien is van de voormelde letter E gevolgd door de datum van de proef en de ijkstempel van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;
2° het onderzoek, vermeld in punt 1°, omvat:
a) het nazicht van de naleving van de voorschriften van dit besluit en van de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
b) het nazien van de veiligheidstoestellen;
c) het onderzoek van de houder om zich ervan te verzekeren dat hij voldoende veiligheidswaarborgen biedt;
3° met het oog op dat eerste onderzoek bezorgt de eigenaar van de houder aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen alle documenten die het mogelijk kunnen maken over de veiligheid van de houders te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de houder en tot elke andere controle die hij nodig acht; ter gelegenheid van dat onderzoek stelt de milieudeskundige een verslag op met zijn vaststellingen betreffende de naleving van de reglementaire voorschriften en van de opgelegde voorwaarden; hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;
4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-a1634b1c944b114de6e20a7b (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.4.1.4. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-2891c03bb3f592263ca93097 (cited by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.14. (vanaf 2015-06-01)
Bescherming tegen brand<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-753a0f5c3cc660c4dd19e5b3 (cited by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§1. Binnen de zone van de opslagplaatsen voor gassen gerangschikt in groep 1 of in groep 2, begrensd door de afstanden, vermeld in artikel 5.17.3.3.3, is het verboden te roken, met brandende voorwerpen of elektronische toestellen die ontstekingsbronnen bevatten, binnen te dringen, vuur te maken, verdampers met blote vlam te gebruiken, hout, houtkrullen en andere gemakkelijk brandbare stoffen, gedroogd gras en struikgewas inbegrepen, te laten liggen.
Het rookverbod en het verbod vuur of open vlam te gebruiken wordt op de houders of in de nabijheid ervan in overeenstemming met de reglementair voorgeschreven pictogrammen aangeduid.
```

### flemish-vlarem-ii-1995 p-ba93d4597bab6d768083e3e6 (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§2. In de zone, vermeld in paragraaf 1, is de aanwezigheid van rioleringsputten of van aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking in alle omstandigheden verzekerd is.
```

### flemish-vlarem-ii-1995 p-58d00983b70148a53179f1fe (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald overeenkomstig paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, bepaald in het attest.
```

### flemish-vlarem-ii-1995 p-40254d6378318b79cb429433 (cited by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.3. (vanaf 2017-02-23)
Scheidingsafstanden voor opslagplaatsen van gassen andere dan vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders
```

### flemish-vlarem-ii-1995 p-4ec796e74e46ce39361fe3e8 (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§1. Tussen een vast opgestelde houder voor gassen gerangschikt in een welbepaalde groep van de groepen, vermeld in artikel 5.17.3.1.1, §4. enerzijds en de opslagplaatsen voor gassen gerangschikt in andere van de groepen, vermeld in artikel 5.17.3.1.1, §4, alsmede elementen, vermeld in bijlage 5.17.1, anderzijds, bestaat een minimale scheidingsafstand, uitgedrukt in m, vermeld in de tabel in bijlage 5.17.1.
Afhankelijk van de opslagcapaciteit gelden overeenkomstig bijlage 5.17.1 verschillende scheidingsafstanden.
De scheidingsafstand tussen twee elementen die te hanteren is, is de grootste van de afstanden aangegeven in de tabel.
```

### flemish-vlarem-ii-1995 p-bd7bdf29d1cde1758af8fe6b (cited by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.10. (vanaf 2015-06-01)
De elektrische installatie
```

### flemish-vlarem-ii-1995 p-4ee5bea83819e35782dc601c (cited by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§1. Met behoud van de toepassing van het Algemeen Reglement op de Elektrische Installaties zijn de volgende voorschriften van toepassing op de elektrische installaties voor opslagplaatsen van gassen behorende tot groep 1:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° binnen de veiligheidszones, begrensd door de afstandsregels tot lokalen zonder open vuurverbod, vermeld in artikel 5.17.3.3.3, betreffende gassen andere dan vloeibaar gemaakte handelspropaan, -butaan of mengsels daarvan in vaste ongekoelde houders, en in artikel 3 van het hogervermelde koninklijk besluit van 21 oktober 1968, wordt het aantal elektrische apparaten beperkt tot het hoogst nodige minimum; enkel laagspanningsstroom is er toegelaten; ontladingslampen van de categorieën A en B zijn evenwel toegelaten;
2° voor de voeding van de motoren met een minimum vermogen van 100 pk mag de voedingsspanning tussen de fazen 3000 Volt bedragen, onder volgende voorwaarden:
a) de hele installatie is gepantserd;
b) de dispersieweerstand van de aarding bedraagt maximum 1 Ohm;
3° een buiten de in punt 1° vermelde ruimten geplaatste schakelaar, die alle polen uitschakelt, moet het mogelijk maken de installatie volledig af te zonderen;
4° de hele elektrische installatie of elk onderdeel van de installatie mag slechts dienen voor het bedienen of beschermen van de elektrische toestellen gebruikt in bedoelde installaties;
5° de wijze van beveiliging van de elektrische toestellen voor opslagplaatsen voor handelsbutaan, -propaan en mengsels daarvan moet zijn:
a) hetzij de intrinsieke veiligheid, bepaald in de norm NBN 683;
b) hetzij de ontploffingsvaste omhulsels bepaald in de norm NBN 286;
c) hetzij de omhulsels met inwendige overdruk, bepaald in de norm NBN 716;
d) hetzij de zandvulling;
6° de elektrische toestellen mogen slechts gebruikt worden binnen de perken van de toepassing waarvoor ze werden vervaardigd;
7° de enige toegelaten montages voor de elektrische leidingen zijn de volgende:
a) de montage onder TIAF buizen, bepaald in de norm NBN 45;
b) de kabels met minerale isolatie, bepaald in de norm NBN 693;
c) de kabels waarvan de isolering beschermd is door een waterdichte geaarde bewapening;
d) de gepantserde soepele geaarde kabels.
e) elke andere uitvoering die conform is aan het Algemeen Reglement op de Elektrische Installaties en die door een milieudeskundige in de discipline elektrische installatiesis goedgekeurd.
```

### flemish-vlarem-ii-1995 p-3fb8fc3fac2e6b16d7f650af (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§2. Iedere andere montage of toestel dan deze vermeld in paragraaf 1, is toegelaten als ze dezelfde waarborgen inzake hermetische dichtheid en mechanische weerstand biedt.
```

### flemish-vlarem-ii-1995 p-2baa2427b24a0171c9ae06fb (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.2.11. (vanaf 2015-06-01)
Verplaatsbare recipiënten<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting.
```

### flemish-vlarem-ii-1995 p-8fedee67080b277e8e2714c6 (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.13. (vanaf 2015-06-01)
Afsluiting van houders voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders
De pompen en de houders worden omringd door een stevige en onbrandbare afsluiting. De toegang binnen deze afsluiting is verboden aan elke persoon die er door zijn dienst niet geroepen is. Het toegangsverbod wordt op zichtbare wijze op de afsluiting vermeld.
Wat de houders met een inhoudsvermogen kleiner of gelijk aan 3000 liter bovengronds of 5000 liter ondergronds betreft, mag deze afsluiting afgeschaft worden, op voorwaarde dat de bijhorigheden behalve magnetische inhoudmeter en veiligheidsklep, die zouden kunnen lekken, van een beschermingskap voorzien zijn.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-4678ae5852dbb869977742f2 (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.7. (vanaf 2015-06-01)
Attest van goedkeuring<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
De milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen stelt een attest van goedkeuring op dat de door de constructeur verstrekte documenten, de gedetailleerde opgave van de controles, nazichten, onderzoeken en beproevingen, welke hij zelf uitgevoerd heeft, vermeldt.
In het attest van goedkeuring besluit de erkende milieudeskundige zonder dubbelzinnigheid dat de houder al of niet in overeenstemming is met de voorschriften van een code van goede praktijk in functie van het in de houder op te slagen gas.
```

